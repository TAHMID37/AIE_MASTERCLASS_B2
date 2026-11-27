"""Lab 1 helpers: the tool under test, a trace logger, and scoring.

Read this file. You will copy and adapt it for your own tool in the assessed part of the lab.
"""
import os, json, time
from pathlib import Path
from collections import Counter, defaultdict

from dotenv import load_dotenv
from groq import Groq
import requests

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

LABELS = ["late_delivery", "wrong_item", "refund", "payment", "other"]
STRICT = {"type": "json_schema", "json_schema": {"name": "ticket", "strict": True, "schema": {
    "type": "object",
    "properties": {
        "order_id": {"type": ["string", "null"]},
        "issue":    {"type": "string", "enum": LABELS},
        "urgency":  {"type": "integer", "minimum": 1, "maximum": 5},
        "language": {"type": "string", "enum": ["bn", "en", "mixed"]},
    },
    "required": ["order_id", "issue", "urgency", "language"], "additionalProperties": False}}}


# ---------------------------------------------------------------- the tool under test
def triage(message, system_prompt, model=MODEL):
    """The tool: one support message in, one structured ticket out. Same as Class 4."""
    t0 = time.time()
    r = client.chat.completions.create(
        model=model, temperature=0, max_tokens=600, response_format=STRICT,
        reasoning_effort="low" if model.startswith("openai/") else None,
        messages=[{"role": "system", "content": system_prompt}, {"role": "user", "content": message}])
    p_in, p_out = PRICES[model]
    out = json.loads(r.choices[0].message.content)
    return {"output": out, "finish": r.choices[0].finish_reason,
            "in_tokens": r.usage.prompt_tokens, "out_tokens": r.usage.completion_tokens,
            "cost": r.usage.prompt_tokens / 1e6 * p_in + r.usage.completion_tokens / 1e6 * p_out,
            "seconds": round(time.time() - t0, 2)}


# ---------------------------------------------------------------- data and traces
def load_jsonl(path):
    p = Path(path)
    return [json.loads(l) for l in p.read_text(encoding="utf-8").splitlines() if l.strip()] if p.exists() else []

def run_eval(version, examples, model=MODEL, trace_dir=HERE / "traces"):
    """Run the tool on every example and save one trace line per call.

    Traces are appended as they arrive, so if the run stops halfway (rate limit, Wi-Fi), running
    it again continues where it left off instead of paying twice.
    """
    trace_dir = Path(trace_dir); trace_dir.mkdir(exist_ok=True)
    path = trace_dir / f"{version}.jsonl"
    done = {t["id"] for t in load_jsonl(path)}
    prompt = (HERE / "prompts" / f"triage_{version}.md").read_text(encoding="utf-8")
    todo = [e for e in examples if e["id"] not in done]
    with path.open("a", encoding="utf-8") as f:
        for i, e in enumerate(todo, 1):
            t = triage(e["message"], prompt, model)
            t.update({"id": e["id"], "version": version, "model": model})
            f.write(json.dumps(t, ensure_ascii=False) + "\n"); f.flush()
            print(f"\r{version}: {len(done) + i}/{len(examples)} traced", end="", flush=True)
    print(f"\r{version}: {len(examples)}/{len(examples)} traced ({len(todo)} new calls)")
    by_id = {t["id"]: t for t in load_jsonl(path)}
    return [by_id[e["id"]] for e in examples]


# ---------------------------------------------------------------- scoring
def normalise_id(x):
    return (x or "").strip().lstrip("#") or None

def score(example, trace):
    got = trace["output"]
    issue_ok = got["issue"] == example["issue"]
    id_ok = normalise_id(got["order_id"]) == example["order_id"]
    return {"id": example["id"], "lang": example["lang"], "message": example["message"],
            "want_issue": example["issue"], "got_issue": got["issue"],
            "want_id": example["order_id"], "got_id": normalise_id(got["order_id"]),
            "issue_ok": issue_ok, "id_ok": id_ok, "correct": issue_ok and id_ok,
            "note": example.get("note", ""), "cost": trace["cost"], "seconds": trace["seconds"]}

def summary(rows, label=""):
    n = len(rows); ok = sum(r["correct"] for r in rows)
    cost = sum(r["cost"] for r in rows)
    print(f"{label:8} {ok}/{n} fully correct ({100*ok/n:.0f}%)   issue {sum(r['issue_ok'] for r in rows)}/{n}   "
          f"order ID {sum(r['id_ok'] for r in rows)}/{n}   cost ${cost:.5f}   "
          f"cost per correct answer ${cost/max(ok,1):.6f}")
    return ok

def by_slice(rows, key="lang"):
    groups = defaultdict(list)
    for r in rows: groups[r[key]].append(r)
    for k, rs in sorted(groups.items()):
        ok = sum(r["correct"] for r in rs)
        print(f"   {key}={k:6} {ok}/{len(rs)} correct ({100*ok/len(rs):.0f}%)")

def confusion(rows):
    m = Counter((r["want_issue"], r["got_issue"]) for r in rows)
    print(f"{'expected / got':16}" + "".join(f"{l[:10]:>11}" for l in LABELS))
    for w in LABELS:
        print(f"{w:16}" + "".join(f"{(m[(w, g)] or '.'):>11}" for g in LABELS))
