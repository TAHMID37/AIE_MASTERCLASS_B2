import os
import nbformat as nbf

HERE = os.path.dirname(os.path.abspath(__file__))
CLASS = os.path.normpath(os.path.join(HERE, "..", "..", "Class-7"))
nb = nbf.v4.new_notebook(); C = []
def md(s): C.append(nbf.v4.new_markdown_cell(s.strip()))
def code(s): C.append(nbf.v4.new_code_cell(s.strip()))

md("""
# AI Engineering MasterClass - Class 7
### Embeddings, Semantic Search and Vector Databases

In Class 3 you turned sentences into numbers and watched an English-only model fail on Bangla.
Today you build search on top of those numbers, properly:

1. Cosine similarity, calculated by hand
2. Fixing the Class 3 Bangla failure with a multilingual model
3. A real knowledge base: the ShopBD help centre, in English and Bangla
4. A working vector store in under forty lines of NumPy, with metadata filters
5. **Chunking: the biggest quality lever**, three strategies measured against each other
6. Choosing an embedding model, measured on Bangla, English and Banglish
7. Reading the misses (the Class 6 habit)
8. Indexes at scale: flat, IVF, HNSW and quantised, with real recall and speed
9. A real vector database: Qdrant
10. How to choose a vector database

**No API key today.** Everything runs on your laptop. The first run downloads two embedding models
(about 30 MB and 512 MB) and one optional model (220 MB). After that, everything is offline.

**How we measure today:** each of our 30 test questions comes with the exact sentence that answers it.
A search **hits** if that sentence is inside one of the chunks it returns. *hit@3* means "the answer was
somewhere in the top 3 chunks". Class 8 turns this into proper retrieval metrics.
""")

md("---\n## Setup")
code("""
import os
os.environ["HF_HUB_DISABLE_PROGRESS_BARS"] = "1"     # quieter downloads
os.environ["HF_HUB_VERBOSITY"] = "error"
import json, glob, time, collections, warnings
warnings.filterwarnings("ignore")
import numpy as np
import matplotlib.pyplot as plt
from model2vec import StaticModel

def unit(v):
    \"\"\"Scale every vector to length 1, so cosine similarity becomes a plain dot product.\"\"\"
    v = np.asarray(v, dtype="float32")
    return v / np.linalg.norm(v, axis=-1, keepdims=True)

R = {}   # every number we measure today, saved at the end
print("ready")
""")

md("""
---
## Step 1 - Cosine similarity by hand

An embedding is a list of numbers. Real ones have hundreds of numbers; to see the idea, use three.
Imagine a model gave us these:

| text | embedding |
|---|---|
| "refund" | [2, 1, 0] |
| "money back" | [3, 1, 1] |
| "cricket" | [0, 0, 4] |

**Cosine similarity** = (dot product) ÷ (length of a × length of b).

For "refund" and "money back":
- dot product = 2×3 + 1×1 + 0×1 = **7**
- length of a = √(2² + 1² + 0²) = √5 = **2.236**
- length of b = √(3² + 1² + 1²) = √11 = **3.317**
- cosine = 7 ÷ (2.236 × 3.317) = 7 ÷ 7.416 = **0.944**

Work out "refund" and "cricket" on paper before you run the cell.
""")
code("""
refund, money_back, cricket = [2, 1, 0], [3, 1, 1], [0, 0, 4]

def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    len_a = sum(x * x for x in a) ** 0.5
    len_b = sum(y * y for y in b) ** 0.5
    return dot / (len_a * len_b)

print(f"refund vs money back: {cosine(refund, money_back):.3f}")
print(f"refund vs cricket:    {cosine(refund, cricket):.3f}")

# The trick every vector database uses: scale each vector to length 1 once, at storage time.
# After that, cosine similarity is just the dot product, which computers do extremely fast.
print(f"same answer, the fast way: {unit(refund) @ unit(money_back):.3f}")
""")

md("""
1 means the same direction (same meaning), 0 means unrelated, negative means opposite.
Now a real model. `potion-multilingual-128M` was distilled from BAAI's bge-m3 and trained on 101 languages,
including Bangla. It makes 256 numbers per text.
""")
code("""
multi = StaticModel.from_pretrained("minishlab/potion-multilingual-128M")   # 512 MB, downloads once

def embed(texts, model=multi):
    return unit(model.encode(list(texts)))

v = embed(["Where is my parcel?"])[0]
print("numbers per text:", v.shape[0])
print("the first six:   ", v[:6].round(3))
print("length:          ", round(float(np.linalg.norm(v)), 3))
""")

md("""
---
## Step 2 - The Class 3 failure, fixed

In Class 3 the English model `potion-base-8M` could not understand "I forgot my password" in Bangla.
Same documents, same question, two models:
""")
code("""
english = StaticModel.from_pretrained("minishlab/potion-base-8M")    # the Class 3 model, 30 MB

docs = ["I forgot my login password",
        "Can I change my account password?",
        "What time does the shop open?",
        "The cricket match was exciting"]
bn_query = "আমি আমার পাসওয়ার্ড ভুলে গেছি"        # "I forgot my password"

for name, model in [("English model (Class 3)", english), ("Multilingual model", multi)]:
    scores = embed(docs, model) @ embed([bn_query], model)[0]
    print(name)
    for s, d in sorted(zip(scores, docs), reverse=True):
        print(f"   {s:5.2f}  {d}")
""")
md("""
The multilingual model puts both password sentences on top, although the question is in Bangla and the
documents are in English. That is **cross-lingual search**: a Bangla question can find an English answer.
Keep that in mind: Step 7 shows where it still breaks.
""")

md("""
---
## Step 3 - A real knowledge base

`helpcentre/` holds 11 help articles for **ShopBD**, the fictional online shop from Classes 4 to 6:
7 in English and 4 in Bangla. Each file starts with **metadata** (language, category, status, date)
between `---` lines. One article, `returns_2025`, is an **old policy** kept in the archive. Watch it.

`questions.jsonl` holds 30 customer questions: 12 English, 10 Bangla, 8 Banglish. Each has the
article and the exact sentence that answers it.
""")
code("""
def load_docs(folder="helpcentre"):
    docs = []
    for path in sorted(glob.glob(os.path.join(folder, "*.md"))):
        raw = open(path, encoding="utf-8").read().replace("\\r\\n", "\\n")
        _, header, body = raw.split("---\\n", 2)
        meta = dict(line.split(": ", 1) for line in header.strip().splitlines())
        docs.append({**meta, "text": body.strip()})
    return docs

DOCS = load_docs()
for d in DOCS:
    print(f"{d['id']:21} {d['lang']}  {d['category']:9} {d['status']:8} {d['updated']}  {len(d['text']):5} chars")

QUESTIONS = [json.loads(line) for line in open("questions.jsonl", encoding="utf-8")]
print("\\nquestions:", dict(collections.Counter(q["lang"] for q in QUESTIONS)))
for q in QUESTIONS[2], QUESTIONS[14], QUESTIONS[26]:
    print(f"  {q['id']} [{q['lang']}] {q['question']}\\n      answer is in '{q['doc']}': \\"{q['evidence']}\\"")
""")

md("""
---
## Step 4 - A vector store in under forty lines

A vector database does four things: **store** vectors with their text and metadata, **search** by meaning,
**filter** by metadata, and **save** to disk. Here is all four in plain NumPy. Read every line: there is no magic
in a vector database, only speed and convenience.

For now, each section of an article (a `##` heading and its text) becomes one **chunk**. Step 5 asks
whether that was a good choice.
""")
code("""
class TinyVectorStore:
    \"\"\"Store texts as vectors, search by meaning, filter by metadata, save and load.\"\"\"

    def __init__(self, embed_fn):
        self.embed_fn = embed_fn
        self.vectors = None            # one row per chunk, every row has length 1
        self.texts, self.metas = [], []

    def add(self, texts, metas):
        new = self.embed_fn(texts)
        self.vectors = new if self.vectors is None else np.vstack([self.vectors, new])
        self.texts += list(texts)
        self.metas += list(metas)

    def search(self, query, k=3, where=None):
        scores = self.vectors @ self.embed_fn([query])[0]       # cosine, because rows have length 1
        if where:                                                # metadata filter: hide rows that do not match
            keep = np.array([all(m.get(f) == v for f, v in where.items()) for m in self.metas])
            scores = np.where(keep, scores, -np.inf)
        top = np.argsort(-scores)[:k]
        return [(float(scores[i]), self.texts[i], self.metas[i]) for i in top if scores[i] > -np.inf]

    def save(self, folder):
        os.makedirs(folder, exist_ok=True)
        np.save(os.path.join(folder, "vectors.npy"), self.vectors)
        with open(os.path.join(folder, "data.json"), "w", encoding="utf-8") as f:
            json.dump({"texts": self.texts, "metas": self.metas}, f, ensure_ascii=False)

    @classmethod
    def load(cls, folder, embed_fn):
        store = cls(embed_fn)
        store.vectors = np.load(os.path.join(folder, "vectors.npy"))
        with open(os.path.join(folder, "data.json"), encoding="utf-8") as f:
            data = json.load(f)
        store.texts, store.metas = data["texts"], data["metas"]
        return store
""")
code("""
def by_section(doc):
    \"\"\"One chunk per '##' section, with the article title and heading in front.\"\"\"
    lines = doc["text"].splitlines()
    title = lines[0].lstrip("# ").strip()
    chunks, current = [], None
    for line in lines[1:]:
        if line.startswith("## "):
            if current: chunks.append(current.strip())
            current = f"{title} > {line[3:].strip()}\\n"
        elif current is not None and line.strip():
            current += line.strip() + " "
    if current: chunks.append(current.strip())
    return chunks

store = TinyVectorStore(embed)
for d in DOCS:
    meta = {k: v for k, v in d.items() if k != "text"}
    sections = by_section(d)
    store.add(sections, [meta] * len(sections))
print("chunks stored:", len(store.texts), "  matrix shape:", store.vectors.shape)

def show(results):
    for score, text, meta in results:
        print(f"   {score:.2f}  [{meta['id']}, {meta['status']}]  {text[:85]!r}")

question = "How many days do I have to return a phone?"
print("\\n" + question)
show(store.search(question))
""")
md("""
**The top answer is the archived 2025 policy: 30 days.** The current policy says 7. Search found text that
*means* the same thing as the question, which is exactly what it was asked to do. It has no idea which
policy is current. Embeddings measure meaning, not truth or freshness. (This is the Class 5 stale-context
problem again, now inside retrieval.)

The fix is not a better model. It is **metadata**:
""")
code("""
print(question, "   (only current articles)")
show(store.search(question, where={"status": "current"}))

store.save("tiny_store")
again = TinyVectorStore.load("tiny_store", embed)
print("\\nsaved and loaded:", len(again.texts), "chunks, same top answer:",
      again.search(question, where={"status": "current"})[0][2]["id"])
R["archived_first"] = store.search(question)[0][2]["id"] == "returns_2025"
""")

md("""
---
## Step 5 - Chunking: the biggest quality lever

Before anything is embedded, documents are cut into **chunks**. Three common ways:

| strategy | how it cuts |
|---|---|
| **fixed 250** | every 250 characters, wherever that lands |
| **fixed 250, overlap 50** | every 250 characters, each chunk repeating the last 50 of the one before |
| **by section** | at the `##` headings, with the article title and heading in front |

Our sections average about 220 characters, so all three make chunks of almost the same size.
Any difference you see comes from **where** the cuts fall, not how big the chunks are.
""")
code("""
def fixed_chunks(text, size=250, overlap=0):
    step = size - overlap
    return [text[i:i + size] for i in range(0, max(len(text) - overlap, 1), step)]

STRATEGIES = {
    "fixed 250":             lambda d: fixed_chunks(d["text"], 250, 0),
    "fixed 250, overlap 50": lambda d: fixed_chunks(d["text"], 250, 50),
    "by section":            by_section,
}

refunds = next(d for d in DOCS if d["id"] == "refunds")
print("What 'fixed 250' does to the refunds article (first three chunks):\\n")
for c in STRATEGIES["fixed 250"](refunds)[:3]:
    print("|" + c.replace("\\n", " ") + "|\\n")
""")
md("""
Look at the cuts: mid-sentence, sometimes mid-word, and the chunk loses the heading that said what it was about.
How many of our 30 answers does each strategy cut in half, so that **no** chunk contains the whole answer?
""")
code("""
for name, fn in STRATEGIES.items():
    chunks = [c for d in DOCS for c in fn(d)]
    broken = [q["id"] for q in QUESTIONS if not any(q["evidence"] in c for c in chunks)]
    print(f"{name:22} {len(chunks):3} chunks   answers cut in half: {len(broken):2}  {broken}")
    R.setdefault("broken", {})[name] = len(broken)
""")
code("""
def evaluate(chunk_fn, embed_fn, k=3):
    \"\"\"Chunk every article, embed, run all 30 questions, record whether the answer came back.\"\"\"
    chunks = [(d["id"], c) for d in DOCS for c in chunk_fn(d)]
    V = embed_fn([c for _, c in chunks])
    Q = embed_fn([q["question"] for q in QUESTIONS])
    rows = []
    for q, scores in zip(QUESTIONS, Q @ V.T):
        top = np.argsort(-scores)[:k]
        hits = [q["evidence"] in chunks[j][1] for j in top]
        rows.append({"id": q["id"], "lang": q["lang"], "question": q["question"],
                     "hit1": hits[0], "hit3": any(hits),
                     "chars": sum(len(chunks[j][1]) for j in top),
                     "top": [chunks[j][0] for j in top]})
    return rows

def report(rows):
    n = len(rows)
    by = {l: (sum(r["hit3"] for r in rows if r["lang"] == l), sum(r["lang"] == l for r in rows))
          for l in ("en", "bn", "mixed")}
    return {"hit1": sum(r["hit1"] for r in rows), "hit3": sum(r["hit3"] for r in rows), "n": n,
            "chars": round(sum(r["chars"] for r in rows) / n), "by_lang": by}

print(f"{'strategy':22} {'hit@1':>7} {'hit@3':>7}   English  Bangla  Banglish   chars sent per question")
R["chunking"] = {}
for name, fn in STRATEGIES.items():
    s = report(evaluate(fn, embed))
    R["chunking"][name] = s
    b = s["by_lang"]
    print(f"{name:22} {s['hit1']:3}/30  {s['hit3']:3}/30    {b['en'][0]:2}/12   {b['bn'][0]:2}/10    {b['mixed'][0]:2}/8      {s['chars']}")
""")
code("""
names = list(R["chunking"])
x = np.arange(len(names))
plt.figure(figsize=(8, 3.6))
plt.bar(x - 0.2, [R["chunking"][n]["hit1"] for n in names], 0.4, label="hit@1", color="#7FA7C9")
plt.bar(x + 0.2, [R["chunking"][n]["hit3"] for n in names], 0.4, label="hit@3", color="#1F5F99")
plt.xticks(x, names); plt.ylim(0, 30); plt.ylabel("questions answered (of 30)")
plt.title("Same model, same chunk size, different cuts"); plt.legend(); plt.tight_layout(); plt.show()
""")
md("""
Same model, same size of chunk, same amount of text sent on. Only the cut points changed.
Cutting at the document's own structure, and keeping the heading, wins clearly, at **hit@1** most of all.

**Be honest about the sample size (Class 6):** with 30 questions, a difference of one or two is noise.
The gap here is bigger than that, but on your own data, measure, do not assume.

Overlap helps fixed-size chunking because an answer cut at one boundary survives whole in the next chunk.
It costs more chunks to store and embed.
""")

md("""
---
## Step 6 - Choosing an embedding model

Same chunks (by section), three models:

| model | type | download |
|---|---|---|
| `potion-base-8M` | static, English only (Class 3) | 30 MB |
| `potion-multilingual-128M` | static, 101 languages | 512 MB |
| `paraphrase-multilingual-MiniLM-L12-v2` | small transformer, multilingual | 220 MB |

A **static** model looks up a stored vector for each token and averages them: very fast, no context.
A **transformer** model reads the whole sentence, so it can use context, and is much slower.
The third model runs through `fastembed`. If you are short on disk or data, skip that cell.
""")
code("""
from fastembed import TextEmbedding
minilm = TextEmbedding("sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2", cache_dir="models_cache")

MODELS = {
    "English static (8M)":         lambda xs: embed(xs, english),
    "Multilingual static (128M)":  embed,
    "Multilingual MiniLM":         lambda xs: unit(np.array(list(minilm.embed(list(xs))))),
}
section_texts = [c for d in DOCS for c in by_section(d)]
R["models"] = {}
print(f"{'model':28} {'hit@1':>7} {'hit@3':>7}   English  Bangla  Banglish   time to embed {len(section_texts)} chunks")
for name, fn in MODELS.items():
    fn(["warm up"])
    t = time.perf_counter(); fn(section_texts); secs = time.perf_counter() - t
    s = report(evaluate(by_section, fn)); s["embed_ms"] = round(secs * 1000, 1)
    R["models"][name] = s
    b = s["by_lang"]
    print(f"{name:28} {s['hit1']:3}/30  {s['hit3']:3}/30    {b['en'][0]:2}/12   {b['bn'][0]:2}/10    {b['mixed'][0]:2}/8      {s['embed_ms']:7.1f} ms")
""")
code("""
langs = [("en", "English", 12), ("bn", "Bangla", 10), ("mixed", "Banglish", 8)]
names = list(R["models"]); x = np.arange(len(langs)); w = 0.26
colours = ["#B9C7D4", "#1F5F99", "#E0A040"]
plt.figure(figsize=(8, 3.6))
for i, n in enumerate(names):
    plt.bar(x + (i - 1) * w, [100 * R["models"][n]["by_lang"][l][0] / t for l, _, t in langs], w, label=n, color=colours[i])
plt.xticks(x, [f"{lab} ({t})" for _, lab, t in langs]); plt.ylabel("hit@3, % of questions"); plt.ylim(0, 105)
plt.title("Which model finds the answer, by language of the question"); plt.legend(fontsize=8); plt.tight_layout(); plt.show()
""")
md("""
What to take from this:

- **Language support decides first.** The English-only model was the weakest overall here.
- **"Transformer" does not mean "better" for your data.** On our questions the static multilingual model
  matched or beat MiniLM, and embedded the corpus many times faster. On a different corpus the order could flip.
  That is why you test on *your* questions, as in Class 3's model bake-off.
- **Banglish is the hardest case for every model.** Romanised Bangla shares no script with Bangla documents.

We keep `potion-multilingual-128M` for the rest of the class.
""")

md("""
---
## Step 7 - Read the misses

The Class 6 habit: a score tells you how often, reading tells you why. Our best setup
(multilingual static model, by-section chunks) still misses some questions in its top 3:
""")
code("""
best = evaluate(by_section, embed)
misses = [r for r in best if not r["hit3"]]
for r in misses:
    q = next(q for q in QUESTIONS if q["id"] == r["id"])
    print(f"{r['id']} [{r['lang']}] {r['question']}")
    print(f"     answer is in: {q['doc']}    search returned: {r['top']}\\n")
R["misses"] = [{"id": r["id"], "lang": r["lang"], "question": r["question"], "top": r["top"]} for r in misses]
""")
md("""
Two categories:

1. **Banglish question, Bangla answer.** "parcel late hocche" is Bangla written in English letters. The
   answer is written in Bangla script. To the model these share almost nothing, so English articles that
   contain "parcel" and "cancel" win instead.
2. **Bangla question, English answer.** Cross-lingual search works (Step 2), but a Bangla question is
   pulled towards Bangla articles, and here the answer only exists in English.

Neither is fixed by a bigger index or a different database. Fixes we will build later: rewriting or translating
the question before searching (Class 9), combining keyword and meaning search (Class 9), and writing the help
centre in both languages. For now: **know your misses before you build on top of them.**
""")

md("""
---
## Step 8 - Indexes at scale: flat, IVF, HNSW, quantised

`TinyVectorStore` compares the question with **every** vector. That is a **flat** (exact) index.
How far does that go? To find out we need many vectors. Downloading a big dataset would take a while, so we use
real ones we already have: the multilingual model stores a learned 256-number vector for each of its
500,000 tokens. We take 100,000 of them as "documents" and 500 others as "questions".

Each index is scored on:
- **recall@10**: of the true 10 nearest neighbours (from flat search), how many did it find?
- **query time**, averaged over 500 questions, on one CPU thread
- **memory**

This cell takes about a minute.
""")
code("""
import faiss
faiss.omp_set_num_threads(1)              # one thread, so timings are comparable between laptops

table = np.asarray(multi.embedding, dtype="float32")
order = np.random.default_rng(7).permutation(len(table))
X = unit(table[order[:100_000]]); Qs = unit(table[order[100_000:100_500]])
D, K = X.shape[1], 10
print("vectors:", X.shape, "  questions:", Qs.shape)

flat = faiss.IndexFlatIP(D); flat.add(X)
t = time.perf_counter(); _, truth = flat.search(Qs, K); flat_ms = (time.perf_counter() - t) / len(Qs) * 1000

def measure(index):
    t = time.perf_counter(); _, found = index.search(Qs, K); ms = (time.perf_counter() - t) / len(Qs) * 1000
    recall = np.mean([len(set(found[i]) & set(truth[i])) / K for i in range(len(Qs))])
    return recall, ms

def mb(index): return len(faiss.serialize_index(index)) / 1e6

rows = [("Flat (exact)", "", 1.0, flat_ms, mb(flat), 0.0)]

t = time.perf_counter()
ivf = faiss.IndexIVFFlat(faiss.IndexFlatIP(D), D, 1024, faiss.METRIC_INNER_PRODUCT); ivf.train(X); ivf.add(X)
build = time.perf_counter() - t
for nprobe in (1, 8, 32):
    ivf.nprobe = nprobe; r, ms = measure(ivf); rows.append(("IVF, 1024 lists", f"nprobe {nprobe}", r, ms, mb(ivf), build))

t = time.perf_counter()
hnsw = faiss.IndexHNSWFlat(D, 32, faiss.METRIC_INNER_PRODUCT); hnsw.add(X)
build = time.perf_counter() - t
for ef in (16, 64, 256):
    hnsw.hnsw.efSearch = ef; r, ms = measure(hnsw); rows.append(("HNSW, M=32", f"efSearch {ef}", r, ms, mb(hnsw), build))

t = time.perf_counter()
sq = faiss.IndexScalarQuantizer(D, faiss.ScalarQuantizer.QT_8bit, faiss.METRIC_INNER_PRODUCT); sq.train(X); sq.add(X)
build = time.perf_counter() - t; r, ms = measure(sq); rows.append(("Scalar quantised, 8-bit", "", r, ms, mb(sq), build))

t = time.perf_counter()
pq = faiss.IndexPQ(D, 32, 8, faiss.METRIC_INNER_PRODUCT); pq.train(X); pq.add(X)
build = time.perf_counter() - t; r, ms = measure(pq); rows.append(("Product quantised, 32 bytes", "", r, ms, mb(pq), build))

print(f"\\n{'index':28} {'setting':13} {'recall@10':>9} {'ms/query':>9} {'memory MB':>10} {'build s':>8}")
for name, setting, r, ms, m, b in rows:
    print(f"{name:28} {setting:13} {r:9.3f} {ms:9.3f} {m:10.1f} {b:8.1f}")
R["indexes"] = [dict(zip(["index", "setting", "recall", "ms", "mb", "build_s"], [n, s, round(float(r), 3), round(ms, 3), round(m, 1), round(b, 1)]))
                for n, s, r, ms, m, b in rows]
""")
code("""
plt.figure(figsize=(8, 4))
for name, setting, r, ms, m, b in rows:
    c = "#1F5F99" if name.startswith("HNSW") else "#E0A040" if name.startswith("IVF") else "#555555"
    plt.scatter(ms, r, s=60, color=c)
    plt.annotate(f"{name.split(',')[0]} {setting}".strip(), (ms, r), textcoords="offset points", xytext=(6, -3), fontsize=8)
plt.xscale("log"); plt.xlabel("milliseconds per query (log scale)"); plt.ylabel("recall@10")
plt.title("100,000 vectors: speed against accuracy"); plt.grid(alpha=0.3); plt.tight_layout(); plt.show()
""")
md("""
How to read it:

- **Flat** is exact, and at 100,000 vectors it still answers in under a millisecond per question.
  Most student projects and many real products never need anything else.
- **IVF** groups vectors into 1,024 lists and only searches the closest few. `nprobe` is the dial:
  more lists searched means better recall and slower queries.
- **HNSW** builds a graph you can walk towards the answer. High recall at low latency, but it uses
  *more* memory than flat and took the longest to build here. It is the default index in Qdrant, pgvector and most others.
- **Quantised** indexes store each number in fewer bits. 8-bit keeps recall high at a quarter of the memory.
  Product quantisation squeezes each vector into 32 bytes, and recall drops sharply. Here the 8-bit index was
  even *slower* than flat: memory, not speed, is the reason to quantise.

**When does this matter?** Memory for a flat index is vectors × dimensions × 4 bytes:
""")
code("""
for n in (100_000, 1_000_000, 10_000_000):
    for d in (256, 1024):
        print(f"{n:>11,} vectors x {d:4} numbers = {n * d * 4 / 1e9:6.2f} GB")
""")

md("""
---
## Step 9 - A real vector database: Qdrant

Our NumPy store works, but a database adds what a product needs: data that survives restarts, filtered
search that stays fast, updates and deletes, an index that scales, and a server many apps can share.

We use **Qdrant** in *local mode*: the full client, storing data in a folder, with no server to install.
The same code talks to a Qdrant server (Docker) or Qdrant Cloud's free cluster (1 GB RAM, no credit card)
by changing one line.
""")
code("""
from qdrant_client import QdrantClient, models

if "client" in globals(): client.close()                 # lets you re-run this cell safely
client = QdrantClient(path="qdrant_db")                   # server: QdrantClient(url="http://localhost:6333")

if client.collection_exists("helpcentre"):
    client.delete_collection("helpcentre")
client.create_collection("helpcentre",
    vectors_config=models.VectorParams(size=256, distance=models.Distance.COSINE))

points = []
for d in DOCS:
    meta = {k: v for k, v in d.items() if k != "text"}
    for chunk in by_section(d):
        points.append(models.PointStruct(id=len(points), vector=embed([chunk])[0].tolist(),
                                         payload={**meta, "text": chunk}))
client.upsert("helpcentre", points=points)
print("stored:", client.count("helpcentre").count, "chunks")

def ask(question, k=3, **filters):
    flt = None
    if filters:
        flt = models.Filter(must=[models.FieldCondition(key=f, match=models.MatchValue(value=v))
                                  for f, v in filters.items()])
    hits = client.query_points("helpcentre", query=embed([question])[0].tolist(),
                               query_filter=flt, limit=k).points
    print(question, filters or "")
    for h in hits:
        print(f"   {h.score:.2f}  [{h.payload['id']}, {h.payload['status']}]  {h.payload['text'][:80]!r}")
    return hits

ask("How many days do I have to return a phone?")
ask("How many days do I have to return a phone?", status="current");
""")
md("""
Same result as our NumPy store, and the same lesson: the filter, not the model, keeps the old policy out.

Can a filter rescue one of the Step 7 misses? The app often knows the customer's language. Q27 is a Banglish
question whose answer is in a Bangla article. Restrict the search to Bangla articles and see:
""")
code("""
q27 = next(q for q in QUESTIONS if q["id"] == "Q27")
a = ask(q27["question"])
b = ask(q27["question"], lang="bn")
R["q27_without_filter"] = any(q27["evidence"] in h.payload["text"] for h in a)
R["q27_with_lang_filter"] = any(q27["evidence"] in h.payload["text"] for h in b)
print("\\nanswer found without filter:", R["q27_without_filter"], "   with lang filter:", R["q27_with_lang_filter"])
""")
md("""
**It does not help.** Look at the scores with the filter: about 0.1, close to "unrelated". A filter can only choose
*among* the candidates; it cannot make the model understand the question. The model cannot read Banglish, so every
Bangla article looks equally far away. The fix has to change the question or the model (Class 9), not the filter.

A filter is also a hard rule that can hide the right answer: filtering to Bangla would make Q20 impossible, because its
answer only exists in English. Use filters for facts you are sure of (status, product, customer, permissions), not as a
patch for weak embeddings.

**A trap to know about:** some databases search the index first and filter afterwards. pgvector's README warns that
with approximate indexes, filtering happens *after* the index scan, so a strict filter can return fewer results than you
asked for (pgvector 0.8 added iterative scans to help). Qdrant designs its index to filter during the search. Test your
filters with real data.
""")

md("""
---
## Step 10 - How to choose

| | what it is | choose it when | watch out for |
|---|---|---|---|
| **NumPy / flat** | an array in memory | under ~100k chunks, prototypes, learning | no persistence or filtering unless you add it |
| **FAISS** | a library of indexes (Meta) | you need raw speed and control over the index | not a database: no metadata store, updates are awkward |
| **Chroma** | embedded database, easy API | quick local apps, notebooks | check how it scales for your data size |
| **Qdrant** | vector database (Rust), local, server or cloud | filtering matters, you want one API from laptop to production | another service to run in production |
| **pgvector** | Postgres extension | you already use Postgres: one database for everything | filtered search with approximate indexes needs tuning |

The honest answer for most projects in this course: **start with whatever keeps your data in one place.**
The quality of your chunks and your embedding model matters far more than the database brand.
""")

md("""
---
## Your turn (before Class 8)

1. **Add a document.** Write a short ShopBD article in `helpcentre/` (for example, gift cards), add two questions
   to `questions.jsonl` with their evidence, and re-run Steps 5 and 6. Did the scores move?
2. **Change the chunk size.** Try `fixed_chunks` at 500 characters, and at 120. Plot hit@3 against chunk size.
3. **Prepare for Project 2.** Class 8 builds a RAG system that cites its sources. Choose your corpus now:
   at least 10 real documents you are allowed to use, in English, Bangla or both. Write 20 questions with the exact
   sentence that answers each one, exactly like `questions.jsonl`. That file becomes your retrieval scorecard.
""")
code("""
R["date"] = time.strftime("%Y-%m-%d")
with open("class7_results.json", "w", encoding="utf-8") as f:
    json.dump(R, f, ensure_ascii=False, indent=1)
client.close()
print("saved class7_results.json")
""")

nb["cells"] = C
nb.metadata["kernelspec"] = {"name": "python3", "display_name": "Python 3", "language": "python"}
nbf.write(nb, os.path.join(CLASS, "Class7.ipynb"))
print("cells:", len(C))
