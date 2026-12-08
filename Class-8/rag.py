"""Class 8 RAG pipeline: retrieve, augment, generate, and keep a trace of every step.

Read this file. It is the starting point for Project 2.
  - Retrieval is exactly the Class 7 setup: by-section chunks, potion-multilingual-128M, a NumPy index.
  - Generation is Groq's free tier with a strict JSON schema (Class 4) and a versioned prompt (prompts/).
  - run() saves one trace per question and resumes if interrupted (Class 6).
"""
import os, json, time, glob, warnings
warnings.filterwarnings("ignore", message="IProgress not found")
from pathlib import Path

os.environ.setdefault("HF_HUB_DISABLE_PROGRESS_BARS", "1")
os.environ.setdefault("HF_HUB_VERBOSITY", "error")
import numpy as np
import requests
from dotenv import load_dotenv
from groq import Groq, BadRequestError
from model2vec import StaticModel

HERE = Path(__file__).resolve().parent
for folder in [HERE, *HERE.parents]:
    if (folder / ".env").exists():
        load_dotenv(folder / ".env"); break
API_KEY = os.getenv("GROQ_API_KEY") or os.getenv("Grok_API_KEY")
assert API_KEY, "No key found. Put GROQ_API_KEY=... in a .env file in the course folder."

client = Groq(api_key=API_KEY, max_retries=10)     # waits out the free tier's per-minute limit
MODEL = "openai/gpt-oss-20b"
_models = requests.get("https://api.groq.com/openai/v1/models",
                       headers={"Authorization": f"Bearer {API_KEY}"}, timeout=30).json()["data"]
PRICES = {m["id"]: (float(m["pricing"]["prompt"]) * 1e6, float(m["pricing"]["completion"]) * 1e6)
          for m in _models if (m.get("pricing") or {}).get("completion")}


# ---------------------------------------------------------------- 1. RETRIEVE (Class 7)
_embedder = StaticModel.from_pretrained("minishlab/potion-multilingual-128M")

def embed(texts):
    v = np.asarray(_embedder.encode(list(texts)), dtype="float32")
    return v / np.linalg.norm(v, axis=1, keepdims=True)

def load_docs(folder=HERE / "helpcentre"):
    docs = []
    for path in sorted(glob.glob(os.path.join(folder, "*.md"))):
        raw = open(path, encoding="utf-8").read().replace("\r\n", "\n")
        _, header, body = raw.split("---\n", 2)
        meta = dict(line.split(": ", 1) for line in header.strip().splitlines())
        docs.append({**meta, "text": body.strip()})
    return docs

def by_section(doc):
    """One chunk per '##' section, with the article title and heading in front."""
    lines = doc["text"].splitlines()
    title = lines[0].lstrip("# ").strip()
    chunks, current = [], None
    for line in lines[1:]:
        if line.startswith("## "):
            if current: chunks.append(current.strip())
            current = f"{title} > {line[3:].strip()}\n"
        elif current is not None and line.strip():
            current += line.strip() + " "
    if current: chunks.append(current.strip())
    return chunks

class Index:
    def __init__(self, docs):
        self.chunks = []
        for d in docs:
            meta = {k: v for k, v in d.items() if k != "text"}
            for i, text in enumerate(by_section(d)):
                self.chunks.append({**meta, "chunk_id": f"{d['id']}#{i}", "text": text})
        self.vectors = embed([c["text"] for c in self.chunks])

    def search(self, query, k=3, where=None):
        scores = self.vectors @ embed([query])[0]
        if where:
            keep = np.array([all(c.get(f) == v for f, v in where.items()) for c in self.chunks])
            scores = np.where(keep, scores, -np.inf)
        top = [i for i in np.argsort(-scores)[:k] if scores[i] > -np.inf]
        return [{**self.chunks[i], "score": round(float(scores[i]), 3), "rank": r + 1} for r, i in enumerate(top)]


# ---------------------------------------------------------------- 2. AUGMENT
def build_user_message(question, chunks):
    """Number every retrieved chunk, so the model can cite it as [1], [2], ..."""
    sources = "\n\n".join(f"[{c['rank']}] {c['text']}" for c in chunks)
    return f"Sources:\n\n{sources}\n\nCustomer question: {question}"

SCHEMA = {"type": "json_schema", "json_schema": {"name": "answer", "strict": True, "schema": {
    "type": "object",
    "properties": {
        "found":     {"type": "boolean"},
        "answer":    {"type": "string"},
        "citations": {"type": "array", "items": {"type": "integer"}},
    },
    "required": ["found", "answer", "citations"], "additionalProperties": False}}}


# ---------------------------------------------------------------- 3. GENERATE
def generate(question, chunks, system_prompt, model=MODEL, attempts=3):
    """Ask the model for a cited answer. Groq checks the JSON against the schema and rejects
    invalid output (error code json_validate_failed). We retry, and record how many tries it took."""
    t0 = time.time()
    for attempt in range(1, attempts + 1):
        try:
            r = client.chat.completions.create(
                model=model, temperature=0, max_tokens=800, response_format=SCHEMA,
                reasoning_effort="low" if model.startswith("openai/") else None,
                messages=[{"role": "system", "content": system_prompt},
                          {"role": "user", "content": build_user_message(question, chunks)}])
            break
        except BadRequestError as e:
            if "json_validate_failed" not in str(e) or attempt == attempts:
                # Rejected replies do not report token usage, so their cost is missing from our totals.
                return {"output": {"found": None, "answer": "", "citations": []}, "error": str(e)[:300],
                        "attempts": attempt, "finish": "error", "in_tokens": 0, "out_tokens": 0,
                        "cost": 0.0, "seconds": round(time.time() - t0, 2)}
    p_in, p_out = PRICES[model]
    return {"output": json.loads(r.choices[0].message.content), "finish": r.choices[0].finish_reason,
            "attempts": attempt, "in_tokens": r.usage.prompt_tokens, "out_tokens": r.usage.completion_tokens,
            "cost": r.usage.prompt_tokens / 1e6 * p_in + r.usage.completion_tokens / 1e6 * p_out,
            "seconds": round(time.time() - t0, 2)}


# ---------------------------------------------------------------- the whole loop, with traces
def load_jsonl(path):
    p = Path(path)
    return [json.loads(l) for l in p.read_text(encoding="utf-8").splitlines() if l.strip()] if p.exists() else []

def run(name, questions, index, prompt_version="v1", k=3, where=None, model=MODEL, trace_dir=HERE / "traces"):
    """Retrieve, augment and generate for every question. One trace line per question.

    The trace keeps what was retrieved as well as what was answered: without both, you cannot tell
    a retrieval failure from a generation failure.
    """
    trace_dir = Path(trace_dir); trace_dir.mkdir(exist_ok=True)
    path = trace_dir / f"{name}.jsonl"
    done = {t["id"] for t in load_jsonl(path)}
    system_prompt = (HERE / "prompts" / f"rag_{prompt_version}.md").read_text(encoding="utf-8")
    todo = [q for q in questions if q["id"] not in done]
    with path.open("a", encoding="utf-8") as f:
        for i, q in enumerate(todo, 1):
            chunks = index.search(q["question"], k=k, where=where)
            t = generate(q["question"], chunks, system_prompt, model)
            t.update({"id": q["id"], "name": name, "prompt": prompt_version, "k": k, "where": where, "model": model,
                      "retrieved": [{"rank": c["rank"], "chunk_id": c["chunk_id"], "score": c["score"],
                                     "status": c["status"], "text": c["text"]} for c in chunks]})
            f.write(json.dumps(t, ensure_ascii=False) + "\n"); f.flush()
            print(f"\r{name}: {len(done) + i}/{len(questions)} traced", end="", flush=True)
    print(f"\r{name}: {len(questions)}/{len(questions)} traced ({len(todo)} new calls)")
    by_id = {t["id"]: t for t in load_jsonl(path)}
    return [by_id[q["id"]] for q in questions]


def repeat(question, index, prompt_version, n=4, k=3, where=None, model=MODEL, trace_dir=HERE / "traces"):
    """Ask the same question n times (temperature 0) to check whether a change is real or noise (Class 6).
    Results are cached in traces/repeats.jsonl, so re-running costs nothing."""
    path = Path(trace_dir) / "repeats.jsonl"; path.parent.mkdir(exist_ok=True)
    key = lambda i: f"{question['id']}|{prompt_version}|k{k}|{where}|{i}"
    cached = {t["key"]: t for t in load_jsonl(path)}
    system_prompt = (HERE / "prompts" / f"rag_{prompt_version}.md").read_text(encoding="utf-8")
    out = []
    with path.open("a", encoding="utf-8") as f:
        for i in range(n):
            if key(i) not in cached:
                chunks = index.search(question["question"], k=k, where=where)
                t = generate(question["question"], chunks, system_prompt, model); t["key"] = key(i)
                f.write(json.dumps(t, ensure_ascii=False) + "\n"); f.flush(); cached[key(i)] = t
            out.append(cached[key(i)])
    return out
