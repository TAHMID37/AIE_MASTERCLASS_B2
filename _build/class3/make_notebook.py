import os
import nbformat as nbf
nb = nbf.v4.new_notebook(); C = []
def md(s): C.append(nbf.v4.new_markdown_cell(s.strip()))
def code(s): C.append(nbf.v4.new_code_cell(s.strip()))

md("""
# AI Engineering MasterClass - Class 3 Lab
### Model Internals and Model Selection

**By the end of this notebook you will have:**

1. Watched a model choose its next word, and changed how it chooses.
2. Seen text turn into tokens, and found out why models cannot spell.
3. Measured the **Bangla token tax** yourself, on the models you can actually call.
4. Turned sentences into embeddings and measured meaning as a number.
5. Built attention from scratch in ten lines of numpy.
6. Run a small evaluation and picked the cheapest model that is good enough.

Everything here is free. The API calls cost a fraction of a cent in total, on your free Groq tier.

**Run one cell, read the output, predict what the next cell will print, then run it.**
""")

md("""
---
## Setup

Your `.env` file can sit in this folder or the folder above it. The key never goes in the notebook.
""")
code("""
import os, json, time, textwrap, collections
from pathlib import Path
from dotenv import load_dotenv

for folder in [Path.cwd(), *Path.cwd().parents]:
    if (folder / ".env").exists():
        load_dotenv(folder / ".env"); break

API_KEY = os.getenv("GROQ_API_KEY") or os.getenv("Grok_API_KEY")
assert API_KEY, "No key found. Put GROQ_API_KEY=... in a .env file in this folder or the one above it."
print("Key loaded, starts with", API_KEY[:4] + "...")
""")
code("""
import requests
from groq import Groq

client = Groq(api_key=API_KEY)

models = requests.get("https://api.groq.com/openai/v1/models",
                      headers={"Authorization": f"Bearer {API_KEY}"}, timeout=30).json()["data"]
PRICES = {}
for m in models:
    p = m.get("pricing") or {}
    if p.get("prompt") and p.get("completion") and (m.get("context_window") or 0) > 4096:
        PRICES[m["id"]] = {"in": float(p["prompt"]) * 1e6, "out": float(p["completion"]) * 1e6}

for mid, pr in sorted(PRICES.items(), key=lambda kv: kv[1]["in"]):
    print(f"{mid:30} ${pr['in']:.3f} in   ${pr['out']:.3f} out   per million tokens")
""")

md("""
---
## Step 1 - A model only ever does one thing

A language model reads the text so far and picks **the next token**. Then it adds that token
to the text and does it again. A whole answer is that loop, a few hundred times.

At each step the model has a probability for every token it knows. **Temperature** controls how it picks:

- **Temperature 0:** always take the most likely token. Same question, same answer.
- **Higher temperature:** sometimes take a less likely one. More variety, less predictable.

Same prompt, eight times at each setting. Predict before you run it.
""")
code("""
MODEL = "openai/gpt-oss-20b"
prompt = "Name one colour. Reply with a single lowercase word and nothing else."

def ask(text, model=MODEL, temperature=0.0, max_tokens=300, **kw):
    if model.startswith("openai/"):
        kw.setdefault("reasoning_effort", "low")
    t0 = time.time()
    r = client.chat.completions.create(model=model, temperature=temperature, max_tokens=max_tokens,
                                       messages=[{"role": "user", "content": text}], **kw)
    return r, time.time() - t0

for temp in (0.0, 1.5):
    answers = [(ask(prompt, temperature=temp)[0].choices[0].message.content or "").strip().lower() for _ in range(8)]
    print(f"temperature {temp}:", dict(collections.Counter(answers)))
""")
md("""
At 0 it picks the same word every time. At 1.5 other words get a chance.

**For production:** temperature near 0 for anything that must be consistent (extraction,
classification, code). Higher only when you actually want variety (brainstorming, creative text).
""")

md("""
---
## Step 2 - Tokens: what the model actually reads

Models do not see letters or words. They see **tokens**: chunks of text from a fixed vocabulary,
each with an ID number. `tiktoken` lets you see the exact chunks that the gpt-oss models use.
""")
code("""
import tiktoken

enc = tiktoken.get_encoding("o200k_base")   # the tokeniser family used by gpt-oss

def show(text, encoding=enc):
    ids = encoding.encode(text)
    pieces = [encoding.decode_single_token_bytes(i).decode("utf-8", "replace") for i in ids]
    print(f"{len(ids):3} tokens  {pieces}")

show("Tahmid teaches AI engineering in Dhaka.")
show("strawberry")
show("tokenisation")
show(" Bangladesh")
""")
md("""
Look at `strawberry`: three chunks, `st`, `raw`, `berry`. The model never sees the letters one by one.

**That is why models are bad at spelling questions.** "How many r's in strawberry?" asks about
letters, but the model receives three chunks. You will test this in Step 6.
""")

md("""
---
## Step 3 - The Bangla token tax

You pay per token, and your context window is measured in tokens. So if the same message
costs more tokens in Bangla than in English, every Bangla user costs you more and fits less
into the context window.

Here is the same sentence in both languages, counted three ways:

- `cl100k_base`: the tokeniser of the GPT-4 era (2023)
- `o200k_base`: the newer one, used by gpt-oss
- the **actual billed count** from Groq for two models you can call
""")
code("""
PAIRS = {
    "capital": (
        "Dhaka is the capital of Bangladesh. More than twenty million people live in the city, and its traffic is famous across South Asia.",
        "ঢাকা বাংলাদেশের রাজধানী। এই শহরে দুই কোটিরও বেশি মানুষ বাস করে, এবং এর যানজট দক্ষিণ এশিয়া জুড়ে বিখ্যাত।",
    ),
    "support": (
        "My order has not arrived yet. Please tell me when it will be delivered.",
        "আমার অর্ডার এখনও আসেনি। দয়া করে বলুন কখন এটি ডেলিভারি হবে।",
    ),
}
old_enc = tiktoken.get_encoding("cl100k_base")

def billed_tokens(model, text):
    # Ask for 1 output token and read how many input tokens Groq charged for.
    r = client.chat.completions.create(model=model, max_tokens=1, temperature=0,
                                       messages=[{"role": "user", "content": text}])
    return r.usage.prompt_tokens

API_MODELS = ["openai/gpt-oss-20b", "qwen/qwen3.8-27b"]
API_MODELS = [m for m in API_MODELS if m in PRICES]
overhead = {m: billed_tokens(m, "x") - 1 for m in API_MODELS}   # chat-template tokens added to every message

TAX = []
for name, (en, bn) in PAIRS.items():
    print(f"\\n{name}:  English {len(en)} characters,  Bangla {len(bn)} characters")
    rows = [("GPT-4 era (cl100k)", len(old_enc.encode(en)), len(old_enc.encode(bn))),
            ("gpt-oss (o200k)",    len(enc.encode(en)),     len(enc.encode(bn)))]
    for m in API_MODELS:
        rows.append((f"billed: {m}", billed_tokens(m, en) - overhead[m], billed_tokens(m, bn) - overhead[m]))
    for label, a, b in rows:
        print(f"   {label:30} English {a:4}   Bangla {b:4}   tax x{b/a:.2f}")
        TAX.append({"pair": name, "tokeniser": label, "en": a, "bn": b, "tax": round(b / a, 2)})
""")
md("""
**Read it carefully. There are two lessons, not one.**

1. **The tax is real.** On every tokeniser, Bangla costs more tokens than English for the same meaning.
2. **It depends enormously on the model.** On the GPT-4-era tokeniser Bangla costs four to five times
   more. On newer tokenisers the gap is much smaller. Choosing a model is partly choosing a tokeniser.

Why? Tokenisers are trained on text that is mostly English. Common English words become one token.
Bangla letters take 3 bytes each in UTF-8, and a tokeniser that rarely saw Bangla splits them into
small pieces. Look at Dhaka:
""")
code("""
show("Dhaka")
show("ঢাকা")
print("bytes per character:", len("ঢাকা".encode()) / len("ঢাকা"), "for Bangla vs 1.0 for English")
""")
md("""
**What it costs a real product.** A Bangla customer-support bot handling 100,000 messages a day:
""")
code("""
DAILY_MESSAGES = 100_000
en_msg, bn_msg = PAIRS["support"]
for m in API_MODELS:
    t_en = billed_tokens(m, en_msg) - overhead[m]
    t_bn = billed_tokens(m, bn_msg) - overhead[m]
    per_year = lambda t: t * DAILY_MESSAGES * 365 / 1e6 * PRICES[m]["in"]
    print(f"{m:22} input cost per year:  English ${per_year(t_en):7.2f}   Bangla ${per_year(t_bn):7.2f}")
print("\\nInput side only, for one short message each. Real bots add history, instructions and answers.")
""")
md("""
**Try it yourself:** write a sentence you would actually send a customer, in both languages,
and count it below. Is your tax higher or lower than ours?
""")
code("""
mine_en = "Your payment was received. Your parcel will reach you within two days."
mine_bn = "আপনার পেমেন্ট পাওয়া গেছে। আপনার পার্সেল দুই দিনের মধ্যে পৌঁছে যাবে।"
for label, e in [("cl100k", old_enc), ("o200k", enc)]:
    a, b = len(e.encode(mine_en)), len(e.encode(mine_bn))
    print(f"{label:7} English {a}  Bangla {b}  tax x{b/a:.2f}")
""")

md("""
---
## Step 4 - Embeddings: meaning as numbers

After tokenising, the model turns each token into a long list of numbers: an **embedding**.
Text with similar meaning ends up with similar numbers. We measure similarity with
**cosine similarity**: 1 means the same direction, 0 means unrelated.

We use a tiny free embedding model (30 MB, downloads once). Class 7 builds search on top of this.
""")
code("""
import warnings
warnings.filterwarnings("ignore", message="IProgress not found")
import numpy as np
from model2vec import StaticModel

emb = StaticModel.from_pretrained("minishlab/potion-base-8M")

def embed(texts):
    v = emb.encode(texts)
    return v / np.linalg.norm(v, axis=1, keepdims=True)

query = "How do I reset my password?"
docs = ["I forgot my login password",
        "Can I change my account password?",
        "What time does the shop open?",
        "The cricket match was exciting"]
scores = embed(docs) @ embed([query])[0]
for s, d in sorted(zip(scores, docs), reverse=True):
    print(f"{s:5.2f}  {d}")
""")
md("""
No shared keywords needed: "forgot my login password" scores high because it *means* the same thing.
That is how semantic search finds an answer that uses different words from the question.

**Now the catch.** This embedding model was trained on English. Ask it in Bangla:
""")
code("""
bn_query = "আমি আমার পাসওয়ার্ড ভুলে গেছি"      # "I forgot my password"
scores = embed(docs) @ embed([bn_query])[0]
for s, d in sorted(zip(scores, docs), reverse=True):
    print(f"{s:5.2f}  {d}")
""")
md("""
The scores no longer track meaning. An English-only embedding model cannot understand a Bangla
question, however good it is in English.

**Model selection lesson:** "Which model is best?" has no answer. "Best for Bangla questions about
our products, at our budget" does. Language support is a selection criterion, not a detail.
""")

md("""
---
## Step 5 - Attention, from scratch

Embeddings give each token its own meaning. **Attention** lets each token look at the other tokens
and update its meaning from context. "bank" means something different in "river bank" and "bank loan".

Every token makes three vectors:
- **Query:** what am I looking for?
- **Key:** what do I contain?
- **Value:** what do I pass on if someone attends to me?

Each token's query is compared with every key. The scores go through softmax to become weights
that sum to 1. The output is a weighted mix of the values. That is the whole mechanism:
""")
code("""
tokens = ["the", "river", "bank", "flooded"]

# Tiny hand-made vectors so you can see what happens. Real models learn these, in thousands of dimensions.
Q = 3 * np.array([[1, 0, 0, 0], [0, 1, 0, 0], [0, 1, 1, 0], [0, 0, 1, 1]], dtype=float)
K = np.array([[1, 0, 0, 0], [0, 1, 1, 0], [0, 0, 1, 0], [0, 0, 0, 1]], dtype=float)
V = np.eye(4)

def softmax(x):
    e = np.exp(x - x.max(axis=-1, keepdims=True))
    return e / e.sum(axis=-1, keepdims=True)

scores = Q @ K.T / np.sqrt(K.shape[1])     # compare every query with every key
weights = softmax(scores)                   # each row sums to 1
output = weights @ V                        # mix the values

print("who attends to whom (rows = the token doing the looking):\\n")
print("          " + "".join(f"{t:>9}" for t in tokens))
for t, row in zip(tokens, weights):
    print(f"{t:>9} " + "".join(f"{w:9.2f}" for w in row))
""")
code("""
import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(4.5, 4))
ax.imshow(weights, cmap="Blues")
ax.set_xticks(range(4), tokens); ax.set_yticks(range(4), tokens)
for i in range(4):
    for j in range(4):
        ax.text(j, i, f"{weights[i, j]:.2f}", ha="center", va="center", fontsize=9)
ax.set_xlabel("attends to"); ax.set_ylabel("token")
ax.set_title("Attention weights")
plt.tight_layout(); plt.show()
""")
md("""
Read the **bank** row: it puts the most weight on **river**. In a real model, that is how "bank"
picks up the meaning "riverbank" rather than "money bank".

**Why this matters for cost:** every token compares itself with every other token. Double the
context, and the comparisons go up four times.
""")
code("""
for n in (1_000, 8_000, 32_000, 128_000):
    print(f"{n:>8,} tokens of context  ->  {n*n:>18,} comparisons per attention layer")
""")
md("""
This is part of why long prompts are slower and dearer, and why Class 5 is about putting
**less** into the context, not more.
""")

md("""
---
## Step 6 - Model selection: measure, do not guess

You now know three things that change which model you should pick: tokens (cost and spelling),
language (the Bangla tax and Bangla understanding), and size (bigger costs more).

Here is a small evaluation: six tasks with exact known answers, three models.
Two tasks are traps that tokens make hard. Two are in Bangla.
""")
code("""
import re

TASKS = [
    ("arithmetic",   "What is 17 multiplied by 23? Reply with only the number.", "391"),
    ("count letters","How many times does the letter r appear in the word strawberry? Reply with only the number.", "3"),
    ("reverse",      "Write the word tokenisation backwards, letter by letter, with no spaces. Reply with only the result.", "noitasinekot"),
    ("extract",      "Extract the email address from this text: 'Contact Rahim at rahim.uddin@example.com.bd for the invoice.' Reply with only the email address.", "rahim.uddin@example.com.bd"),
    ("bangla sentiment", "এই রিভিউটি ইতিবাচক না নেতিবাচক? 'ডেলিভারি অনেক দেরিতে এসেছে এবং খাবার ঠান্ডা ছিল।' শুধু একটি শব্দে উত্তর দাও: positive অথবা negative", "negative"),
    ("bangla fact",  "বাংলাদেশের রাজধানীর নাম কী? শুধু শহরের নামটি বাংলায় লেখো।", "ঢাকা"),
]

def normalise(s):
    s = (s or "").strip().lower()
    return re.sub(r"[\\s`'\\".,।!:*]+$", "", re.sub(r"^[\\s`'\\"*]+", "", s))

CANDIDATES = [m for m in ["openai/gpt-oss-20b", "openai/gpt-oss-120b", "qwen/qwen3.8-27b"] if m in PRICES]
results = []
for m in CANDIDATES:
    for name, q, gold in TASKS:
        r, secs = ask(q, model=m, max_tokens=600)
        got = normalise(r.choices[0].message.content)
        cost = r.usage.prompt_tokens / 1e6 * PRICES[m]["in"] + r.usage.completion_tokens / 1e6 * PRICES[m]["out"]
        results.append({"model": m, "task": name, "expected": gold, "got": got,
                        "finish": r.choices[0].finish_reason,
                        "correct": got == gold, "cost": cost, "seconds": round(secs, 2)})
    print("done", m)
""")
code("""
print(f"{'task':18}" + "".join(f"{m.split('/')[-1]:>16}" for m in CANDIDATES))
for name, _, _ in TASKS:
    row = [r for r in results if r["task"] == name]
    def cell(r):
        if r["correct"]: return "ok"
        if not r["got"] and r["finish"] == "length": return "CUT OFF"
        return "WRONG: " + r["got"][:8]
    print(f"{name:18}" + "".join(f"{cell(r):>16}" for r in row))

print()
summary = []
for m in CANDIDATES:
    rs = [r for r in results if r["model"] == m]
    score = sum(r["correct"] for r in rs)
    cost = sum(r["cost"] for r in rs)
    secs = sum(r["seconds"] for r in rs) / len(rs)
    summary.append((m, score, cost, secs))
    print(f"{m:24} {score}/{len(TASKS)} correct   ${cost:.6f} for all six   {secs:.2f}s average")

good_enough = [s for s in summary if s[1] >= len(TASKS) - 1]
if good_enough:
    pick = min(good_enough, key=lambda s: s[2])
    print(f"\\nCheapest model scoring at least {len(TASKS)-1}/{len(TASKS)}: {pick[0]}")
""")
md("""
**How to read this:**

- **CUT OFF** means the model spent its whole token allowance thinking and returned nothing,
  at full price. Class 1, again. Run it twice and you may see it on a different task.
- Did the letter tasks fail? Now you know why: the model sees `st` `raw` `berry`, not letters.
  Reasoning models often recover by spelling the word out while they think, which costs extra tokens.
- Is the most expensive model the most accurate? Often not. You only find out by measuring.
- Six questions is far too few to trust. A real evaluation has hundreds, from your actual users.
  Class 6 builds one properly. Today is the habit, not the final answer.

Results change from run to run and as providers update models. That is exactly why you measure
on the day you decide.
""")
code("""
out = Path.cwd() / "class3_results.json"
out.write_text(json.dumps({"bangla_tax": TAX, "eval": results}, ensure_ascii=False, indent=2), encoding="utf-8")
print("Saved", out)
""")
md("""
---
## Before Class 4

Push this notebook with your outputs, plus `class3_results.json`, and a README with three lines:

1. Your own Bangla token tax: the sentence you tested and the multiplier on two tokenisers.
2. Which model you would choose for a **Bangla** customer-support bot, and the numbers behind it.
3. One task you would add to the evaluation, and why it would change the decision.

**Next class:** Class 4, Generation Control and Production Prompting. Structured outputs,
tool calling, and prompts you can version like code.
""")

nb.cells = C
nb.metadata = {"kernelspec": {"display_name": "Python 3", "language": "python", "name": "python3"},
               "language_info": {"name": "python"}}
p = os.path.join(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "Class3"), "Class3.ipynb")
nbf.write(nb, p); print("written", len(C), "cells")
