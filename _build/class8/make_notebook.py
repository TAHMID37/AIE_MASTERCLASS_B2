import os
import nbformat as nbf
HERE = os.path.dirname(os.path.abspath(__file__))
CLASS = os.path.normpath(os.path.join(HERE, "..", "..", "Class-8"))
nb = nbf.v4.new_notebook(); C = []
def md(s): C.append(nbf.v4.new_markdown_cell(s.strip()))
def code(s): C.append(nbf.v4.new_code_cell(s.strip()))

md("""
# AI Engineering MasterClass - Class 8
### RAG End to End, and How to Measure It

Class 7 found the right paragraph. Today we hand it to a model and get a cited answer back:

> **retrieve** the best chunks → **augment** the prompt with them, numbered → **generate** an answer that cites them

Then the part most RAG tutorials skip: **measuring it**, and telling a **retrieval failure** from a
**generation failure**. They need opposite fixes, and confusing them wastes days.

1. The loop, one question at a time
2. Retrieval metrics that matter: hit rate, recall@k, MRR
3. Run the whole pipeline over 36 questions, keeping traces
4. Grade the answers, then check the grader
5. Retrieval failure or generation failure?
6. The citation trap
7. A retrieval "fix" that is not one
8. Generation fixes, one change at a time
9. The RAG failure checklist
10. Project 2

**Free tier:** each question is one call of about 600 tokens. A full run of 36 questions takes two to three
minutes at 8,000 tokens per minute. Traces are saved as they arrive, so an interrupted run continues where it stopped.
""")

md("---\n## Setup")
code("""
import json, collections, re
import numpy as np
import matplotlib.pyplot as plt
import rag                         # retrieval, prompt assembly, generation and traces: open rag.py and read it

QUESTIONS = rag.load_jsonl("questions.jsonl")
Q = {q["id"]: q for q in QUESTIONS}
index = rag.Index(rag.load_docs())
CURRENT = {"status": "current"}    # the Class 7 lesson: never retrieve the archived policy
R = {}                             # everything we measure, saved at the end
print("chunks:", len(index.chunks), "  questions:", len(QUESTIONS),
      dict(collections.Counter(q["lang"] for q in QUESTIONS)), "  model:", rag.MODEL)
""")
md("""
The 36 questions are the 30 from Class 7, plus:
- **3 that need two facts from two places** (Q31 to Q33), so *recall* matters, not just "did anything relevant come back"
- **3 the help centre cannot answer** (Q34 to Q36). The right behaviour is to say so. A RAG system that answers
  everything is a RAG system that makes things up.

Each answerable question has `evidence` (the exact sentences that answer it) and `facts` (what a correct answer must
contain, with accepted spellings in English and Bangla).
""")
code("""
for qid in ["Q01", "Q31", "Q35"]:
    print(json.dumps(Q[qid], ensure_ascii=False, indent=1), "\\n")
""")

md("""
---
## Step 1 - The loop, one question at a time

**Retrieve** with the Class 7 setup. **Augment**: number each chunk so the model can cite it. **Generate** with a
versioned prompt (`prompts/rag_v1.md`) and a strict JSON schema: `found`, `answer`, `citations`.
""")
code("""
q = Q["Q05"]
chunks = index.search(q["question"], k=3, where=CURRENT)
print("RETRIEVE")
for c in chunks:
    print(f"  [{c['rank']}] {c['score']:.2f}  {c['chunk_id']}")

print("\\nAUGMENT: the message the model receives\\n")
print(rag.build_user_message(q["question"], chunks))
""")
code("""
print(open("prompts/rag_v1.md", encoding="utf-8").read())
result = rag.generate(q["question"], chunks, open("prompts/rag_v1.md", encoding="utf-8").read())
print("GENERATE:", json.dumps(result["output"], ensure_ascii=False))
print(f"tokens in {result['in_tokens']}, out {result['out_tokens']}, cost ${result['cost']:.6f}")
""")
md("""
Three things make this a RAG answer rather than a chatbot answer: the facts come **only** from the sources, every fact
**points to** a source you can show the customer, and when the sources do not answer, the model says **"I don't know"**
(`found: false`) instead of guessing.
""")

md("""
---
## Step 2 - Retrieval metrics that matter

Measure retrieval **on its own**, before any model is called. It is free, fast, and tells you the ceiling: the model
cannot cite a paragraph it never received.

| metric | question it answers | for one question |
|---|---|---|
| **hit rate@k** | did *anything* relevant come back? | 1 if any evidence is in the top k, else 0 |
| **recall@k** | did *everything* needed come back? | evidence sentences found ÷ evidence sentences needed |
| **MRR** | how high was the first relevant chunk? | 1 ÷ rank of the first relevant chunk (0 if none) |

Worked example: a question needs 2 sentences. The top 3 chunks hold one of them, at rank 2.
Hit = 1, recall@3 = 1/2 = 0.5, reciprocal rank = 1/2 = 0.5. Average each over all questions.
""")
code("""
ANSWERABLE = [q for q in QUESTIONS if q["answerable"]]

def retrieval_scores(questions, k, where=CURRENT):
    hit = recall = rr = 0.0
    for q in questions:
        top = index.search(q["question"], k=k, where=where)
        found = [e for e in q["evidence"] if any(e in c["text"] for c in top)]
        hit += bool(found)
        recall += len(found) / len(q["evidence"])
        rr += next((1 / c["rank"] for c in top if any(e in c["text"] for e in q["evidence"])), 0)
    n = len(questions)
    return {"k": k, "hit": round(hit / n, 3), "recall": round(recall / n, 3), "mrr": round(rr / n, 3)}

R["retrieval"] = [retrieval_scores(ANSWERABLE, k) for k in (1, 3, 5, 10)]
print(f"{len(ANSWERABLE)} answerable questions\\n\\n  k   hit rate   recall@k   MRR")
for s in R["retrieval"]:
    print(f"{s['k']:3}   {s['hit']:8.3f}   {s['recall']:8.3f}   {s['mrr']:.3f}")
""")
code("""
ks = [s["k"] for s in R["retrieval"]]
plt.figure(figsize=(7, 3.4))
for m, c in [("hit", "#7FA7C9"), ("recall", "#1F5F99"), ("mrr", "#E0A040")]:
    plt.plot(ks, [s[m] for s in R["retrieval"]], marker="o", label=m, color=c)
plt.xticks(ks); plt.ylim(0.5, 1.0); plt.xlabel("k (chunks retrieved)"); plt.legend()
plt.title("Retrieval quality as k grows"); plt.grid(alpha=0.3); plt.tight_layout(); plt.show()
""")
md("""
Read the table before spending money. Going from k = 3 to k = 5 **adds nothing**: recall stays the same. Five chunks would
cost more tokens per question and give the model more irrelevant text to be confused by. Step 7 shows what that does.
""")

md("""
---
## Step 3 - Run the whole pipeline, keeping traces

`rag.run()` retrieves, augments and generates for every question and saves a trace line per question in
`traces/v1_k3.jsonl`, including **what was retrieved**. Without the retrieved chunks in the trace, you cannot tell
later whether a bad answer came from bad retrieval or a bad model.
""")
code("""
v1 = rag.run("v1_k3", QUESTIONS, index, prompt_version="v1", k=3, where=CURRENT)
t = v1[0]
print(json.dumps({k: t[k] for k in ["id", "output", "in_tokens", "out_tokens", "cost", "seconds", "attempts"]}, ensure_ascii=False, indent=1))
print("retrieved:", [r["chunk_id"] for r in t["retrieved"]])
""")

md("""
---
## Step 4 - Grade the answers, then check the grader

Four automatic checks per trace:

- **Outcome.** Answerable questions: `correct` if every fact is in the answer, `abstained` if `found` is false,
  `wrong or incomplete` otherwise. Unanswerable questions: `abstained (correct)` or `answered (hallucinated)`.
  A reply that broke the JSON schema is a `format error`.
- **Retrieval** for that trace: `complete` (all evidence was in the context), `partial`, or `miss`.
- **Language:** Bangla and Banglish questions should get Bangla script back; English questions, English.
- **Citations:** for correct answers, does at least one cited number point to a chunk that holds the evidence?
""")
code("""
BN_DIGITS = str.maketrans("০১২৩৪৫৬৭৮৯", "0123456789")
def norm(s): return s.translate(BN_DIGITS).lower().replace("\\u2011", "-").replace("\\u2019", "'")
def has_bangla(s): return bool(re.search("[\\u0980-\\u09FF]", s))

def grade(t):
    q, o = Q[t["id"]], t["output"]
    context = [r["text"] for r in t["retrieved"]]
    found_ev = [e for e in q["evidence"] if any(e in c for c in context)]
    retrieval = "n/a" if not q["answerable"] else \\
        "complete" if len(found_ev) == len(q["evidence"]) else "partial" if found_ev else "miss"
    if o["found"] is None:
        outcome = "format error"
    elif not q["answerable"]:
        outcome = "abstained (correct)" if o["found"] is False else "answered (hallucinated)"
    elif o["found"] is False:
        outcome = "abstained"
    else:
        ok = all(any(norm(v) in norm(o["answer"]) for v in fact) for fact in q["facts"])
        outcome = "correct" if ok else "wrong or incomplete"
    lang_ok = None if not o["answer"] else (has_bangla(o["answer"]) if q["lang"] != "en" else not has_bangla(o["answer"]))
    relevant = [i + 1 for i, c in enumerate(context) if any(e in c for e in q["evidence"])]
    cites_ok = bool(set(o["citations"]) & set(relevant)) if outcome == "correct" else None
    return {"id": t["id"], "lang": q["lang"], "retrieval": retrieval, "outcome": outcome,
            "lang_ok": lang_ok, "cites_ok": cites_ok, "answer": o["answer"]}

def summary(traces, name):
    G = [grade(t) for t in traces]
    c = collections.Counter(g["outcome"] for g in G)
    s = {"name": name, "correct": c["correct"], "answerable": len(ANSWERABLE),
         "abstained": c["abstained"], "wrong": c["wrong or incomplete"], "format_errors": c["format error"],
         "unanswerable_ok": c["abstained (correct)"], "hallucinated": c["answered (hallucinated)"],
         "wrong_language": sum(g["lang_ok"] is False for g in G),
         "cites_ok": sum(g["cites_ok"] is True for g in G),
         "tokens": sum(t["in_tokens"] + t["out_tokens"] for t in traces),
         "cost": round(sum(t["cost"] for t in traces), 6)}
    s["cost_per_correct"] = round(s["cost"] / max(s["correct"], 1), 7)
    return G, s

G1, S1 = summary(v1, "v1, k=3")
print(json.dumps(S1, indent=1))
""")
md("""
**Never trust a grader you have not checked** (Class 6, and Shankar and colleagues' "who validates the validators").
Read every answer next to its grade. Our reading of this run agreed with the automatic grade on all 36. On the v3 run later
it disagreed once: the fact check marked an answer correct that also added a claim the sources do not make
("Express is available only on weekdays"; the source only says "not on Fridays"). A fact check finds missing facts. It does
not find invented extra ones. Class 10 builds a judge for that.
""")
code("""
for g in G1:
    flag = "" if g["outcome"] in ("correct", "abstained (correct)") else "   <---"
    lang = "" if g["lang_ok"] is not False else "  [wrong language]"
    print(f"{g['id']} {g['outcome']:20} retrieval={g['retrieval']:8}{lang}{flag}\\n      {g['answer'][:120]}")
""")

md("""
---
## Step 5 - Retrieval failure or generation failure?

This is the debugging skill. Put every answerable question in a grid: **was the evidence in the context?** against
**what did the model do?**
""")
code("""
def grid(G):
    rows, cols = ["complete", "partial", "miss"], ["correct", "abstained", "wrong or incomplete", "format error"]
    cell = collections.Counter((g["retrieval"], g["outcome"]) for g in G if g["retrieval"] != "n/a")
    print(f"{'evidence in context':22}" + "".join(f"{c:>22}" for c in cols))
    for r in rows:
        print(f"{r:22}" + "".join(f"{cell[(r, c)]:>22}" for c in cols))
    return {f"{r}|{c}": cell[(r, c)] for r in rows for c in cols}

R["grid_v1"] = grid(G1)
""")
md("""
How to read the grid:

| evidence was... | and the model... | it is a | fix it in |
|---|---|---|---|
| complete | answered wrongly, or broke format | **generation failure** | the prompt, the schema, the model |
| complete | abstained | **generation failure** (too cautious) | the prompt |
| partial or missing | abstained | **retrieval failure**, handled safely | retrieval (Class 9) |
| partial or missing | answered anyway | **retrieval failure that became a made-up or incomplete answer** | retrieval first, then teach the model to abstain |

And the language check sits on top: **7 replies in the wrong language**, 4 answers with full evidence and 3 "I don't know"
replies, all in English to Bangla or Banglish questions. That is the biggest generation failure in v1, and no retrieval
change can fix it.
""")
code("""
for g in G1:
    if g["retrieval"] != "complete" and g["retrieval"] != "n/a":
        t = next(t for t in v1 if t["id"] == g["id"])
        print(f"{g['id']} [{g['lang']}] {Q[g['id']]['question']}")
        print(f"     retrieval {g['retrieval']}: got {[r['chunk_id'] for r in t['retrieved']]}")
        print(f"     model {g['outcome']}: {g['answer'][:110]}\\n")
R["wrong_language_v1"] = [g["id"] for g in G1 if g["lang_ok"] is False]
print("wrong language:", R["wrong_language_v1"])
""")

md("""
---
## Step 6 - The citation trap

Citations make an answer *checkable*. They do not make it *true*. Turn off the `status = current` filter from Class 7 and ask Q03:
""")
code("""
trap = rag.run("v3_k3_nofilter", [Q["Q03"], Q["Q27"]], index, prompt_version="v3", k=3, where=None)[0]
for r in trap["retrieved"]:
    print(f"  [{r['rank']}] {r['chunk_id']:16} {r['status']}")
print("\\nanswer:", trap["output"]["answer"], "   citations:", trap["output"]["citations"])
R["trap"] = {"answer": trap["output"]["answer"], "citations": trap["output"]["citations"],
             "cited_chunk": trap["retrieved"][trap["output"]["citations"][0] - 1]["chunk_id"] if trap["output"]["citations"] else None}
""")
md("""
A confident answer, with a citation, pointing at a real ShopBD document: **30 days**. The current policy says 7.
The model did exactly its job, faithfully using the source it was given. (It also answered an English question in
Bangla, which our filtered v3 run did not do: one more thing a trace shows and a score hides.) The failure happened earlier, in retrieval.
This is why the checklist starts with the data, and why a cited answer still needs an eval set.
""")

md("""
---
## Step 7 - A retrieval "fix" that is not one

A common reflex: "give the model more context". Step 2 already said k = 5 adds no recall. Here is what it does end to end:
""")
code("""
v1_k5 = rag.run("v1_k5", QUESTIONS, index, prompt_version="v1", k=5, where=CURRENT)
G5, S5 = summary(v1_k5, "v1, k=5")
for s in (S1, S5):
    print(f"{s['name']:8} correct {s['correct']}/{s['answerable']}   wrong language {s['wrong_language']}   "
          f"format errors {s['format_errors']}   tokens {s['tokens']:,}")
g27 = next(g for g in G5 if g["id"] == "Q27")
print("\\nQ27 with k=5:", g27["outcome"], "->", g27["answer"])
""")
md("""
Same number correct, **more tokens**, more answers in the wrong language, and on Q27 the extra chunks turned a safe
"I don't know" into an answer that invents a complaint deadline. More context is not free, and it is not neutral.
**Measure retrieval first, then decide k.** We stay at k = 3.
""")

md("""
---
## Step 8 - Generation fixes, one change at a time

The biggest generation failure is the language. One change (Class 6): make the language rule explicit.
""")
code("""
import difflib
def diff(a, b):
    A = open(f"prompts/rag_{a}.md", encoding="utf-8").read().splitlines()
    B = open(f"prompts/rag_{b}.md", encoding="utf-8").read().splitlines()
    print("\\n".join(l for l in difflib.unified_diff(A, B, a, b, lineterm="", n=0) if not l.startswith(("---", "+++", "@@"))))
diff("v1", "v2")
v2 = rag.run("v2_k3", QUESTIONS, index, prompt_version="v2", k=3, where=CURRENT)
G2, S2 = summary(v2, "v2, k=3")
print(f"\\nv2: correct {S2['correct']}/{S2['answerable']}  wrong language {S2['wrong_language']}  format errors {S2['format_errors']}")
print("format errors on:", [g["id"] for g in G2 if g["outcome"] == "format error"])
""")
md("""
The language problem is gone, and **a new one appeared**: five Bangla answers came back as plain text instead of JSON,
so Groq rejected them, even after three tries. The model wrote a correct Bangla answer and forgot the format. A fix in one
place broke another, exactly as in Class 6. Second change, aimed at that:
""")
code("""
diff("v2", "v3")
v3 = rag.run("v3_k3", QUESTIONS, index, prompt_version="v3", k=3, where=CURRENT)
G3, S3 = summary(v3, "v3, k=3")
print()
for s in (S1, S2, S3):
    print(f"{s['name']:8} correct {s['correct']}/{s['answerable']}   wrong language {s['wrong_language']}   format errors {s['format_errors']}"
          f"   unanswerable handled {s['unanswerable_ok']}/3   cost per correct ${s['cost_per_correct']:.6f}")
R["versions"] = [S1, S5, S2, S3]
""")
md("Now print what changed between v1 and v3, case by case:")
code("""
o1, o3 = {g["id"]: g for g in G1}, {g["id"]: g for g in G3}
for qid in Q:
    a, b = o1[qid], o3[qid]
    if a["outcome"] != b["outcome"] or a["lang_ok"] != b["lang_ok"]:
        print(f"{qid}: {a['outcome']:20} lang_ok={str(a['lang_ok']):5} -> {b['outcome']:20} lang_ok={b['lang_ok']}")
""")
md("""
Q27 moved the wrong way: in v1 the model said "I don't know" (its retrieval had missed); in v3 it answers from an unrelated
chunk. Real, or noise? Repeat it (Class 6):
""")
code("""
R["q27_repeats"] = {}
for v in ("v1", "v2", "v3"):
    runs = rag.repeat(Q["Q27"], index, v, n=4, where=CURRENT)
    R["q27_repeats"][v] = [t["output"]["found"] for t in runs]
    print(v, "found =", R["q27_repeats"][v])
""")
md("""
Four out of four each way, so it is real, and it arrived with **v3**, the JSON line, not with v2. Our guess: a firm instruction
to always return a full JSON answer nudges the model away from abstaining. That is a hypothesis, not a proven cause. Your turn
(below) is to write v4 and test it.

**The bigger lesson:** Q20, Q23 and Q27 are retrieval misses. No prompt will make the model find text it never received.
The best a prompt can do is make it say "I don't know". The real fix is retrieval: Class 9.
""")

md("""
---
## Step 9 - The RAG failure checklist

Work through it in order when an answer is wrong. Each step needs the trace.

1. **Is the answer in your documents at all?** If not, the right answer is "I don't know". Check that it says so.
2. **Is it current?** Archived, duplicate or conflicting documents? Filter with metadata (Class 7).
3. **Did chunking keep it whole?** Is the answer split across two chunks, or cut from its heading? (Class 7)
4. **Was it retrieved?** Look at the retrieved chunks in the trace. Measure hit rate, recall@k and MRR on your eval set.
5. **Was it ranked high enough to fit in k?** If it is at rank 6 and k = 3, raise k, or improve ranking (Class 9).
6. **Was all of it retrieved?** For questions that need two facts, check recall, not just hit rate.
7. **Did the model use it?** Evidence in the context, wrong answer: a generation failure. Prompt, schema or model.
8. **Did it follow the rules?** Language, format, length, citations pointing at the right chunk.
9. **Did it add anything?** Facts not in any source. A fact check will not catch these; reading will.
10. **Did your change break something else?** Re-run everything, print fixed and broken, repeat what changed.
""")

md("""
---
## Your turn

1. **Write `prompts/rag_v4.md`**: one change, aimed at getting Q27 back to "I don't know" without breaking the JSON fix. Run it
   (cell below), compare with v3, and repeat Q27 four times.
2. **Project 2**: read `PROJECT2_BRIEF.md`. You build this same pipeline on the corpus and questions you prepared after Class 7.
""")
code("""
import os
if os.path.exists("prompts/rag_v4.md"):
    v4 = rag.run("v4_k3", QUESTIONS, index, prompt_version="v4", k=3, where=CURRENT)
    G4, S4 = summary(v4, "v4, k=3")
    print(json.dumps(S4, indent=1))
    print("Q27 x4:", [t["output"]["found"] for t in rag.repeat(Q["Q27"], index, "v4", n=4, where=CURRENT)])
else:
    print("Create prompts/rag_v4.md first (copy rag_v3.md and make one change).")
""")
code("""
with open("class8_results.json", "w", encoding="utf-8") as f:
    json.dump(R, f, ensure_ascii=False, indent=1)
print("saved class8_results.json")
""")

nb["cells"] = C
nb.metadata["kernelspec"] = {"name": "python3", "display_name": "Python 3", "language": "python"}
nbf.write(nb, os.path.join(CLASS, "Class8.ipynb"))
print("cells:", len(C))
