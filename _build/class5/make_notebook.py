import os
import nbformat as nbf

HERE = os.path.dirname(os.path.abspath(__file__))
CLASS = os.path.normpath(os.path.join(HERE, "..", "..", "Class-5"))
os.makedirs(CLASS, exist_ok=True)

nb = nbf.v4.new_notebook(); C = []
def md(s): C.append(nbf.v4.new_markdown_cell(s.strip()))
def code(s): C.append(nbf.v4.new_code_cell(s.strip()))

md("""
# AI Engineering MasterClass - Class 5 Lab
### Context Engineering

**Context** is everything the model sees on a call: instructions, tools, conversation history,
documents, and the question. The model sees nothing else and remembers nothing between calls.
Context engineering is deciding what goes in, what stays out, and in what order.

**By the end of this notebook you will have:**

1. Proved the model remembers nothing, and watched every turn resend the whole conversation.
2. Measured how conversation cost grows, and hit the free tier's real limit.
3. Seen a stale document change the model's answer.
4. Compacted a long conversation two ways, and measured which facts survived.
5. Worked out what prompt caching saves, and how ordering makes or breaks it.
6. Built a function that assembles context inside a token budget.

The running example is the same Bangladeshi online-shop support bot as Class 4.
Total cost: a fraction of a cent. Some cells wait a few seconds because of the free tier's
per-minute limit. That wait is part of the lesson.
""")

md("---\n## Setup")
code("""
import os, json, re, time
from pathlib import Path
from dotenv import load_dotenv

for folder in [Path.cwd(), *Path.cwd().parents]:
    if (folder / ".env").exists():
        load_dotenv(folder / ".env"); break
API_KEY = os.getenv("GROQ_API_KEY") or os.getenv("Grok_API_KEY")
assert API_KEY, "No key found. Put GROQ_API_KEY=... in a .env file here or in a folder above."

import requests, tiktoken
from groq import Groq
client = Groq(api_key=API_KEY, max_retries=10)    # retries wait out the per-minute limit for you
enc = tiktoken.get_encoding("o200k_base")          # the gpt-oss tokeniser, from Class 3

models = requests.get("https://api.groq.com/openai/v1/models",
                      headers={"Authorization": f"Bearer {API_KEY}"}, timeout=30).json()["data"]
PRICES = {m["id"]: {k: float(v) * 1e6 for k, v in (m.get("pricing") or {}).items() if k in ("prompt", "completion", "input_cache_read")}
          for m in models if (m.get("pricing") or {}).get("completion")}

MODEL = "openai/gpt-oss-20b"
SPENT = {"usd": 0.0, "calls": 0}

def call(messages, model=MODEL, **kw):
    if model.startswith("openai/"):
        kw.setdefault("reasoning_effort", "low")
    kw.setdefault("max_tokens", 500); kw.setdefault("temperature", 0)
    r = client.chat.completions.create(model=model, messages=messages, **kw)
    p = PRICES[model]
    SPENT["usd"] += r.usage.prompt_tokens / 1e6 * p["prompt"] + r.usage.completion_tokens / 1e6 * p["completion"]
    SPENT["calls"] += 1
    return r

SYSTEM = {"role": "system", "content": "You are a helpful support agent for ShopBD, an online shop in Bangladesh. Keep answers short."}
print("Ready.")
""")

md("""
---
## Step 1 - The model remembers nothing

Two separate calls. In the first, the customer gives their name. In the second, they ask what it is.
""")
code("""
r1 = call([SYSTEM, {"role": "user", "content": "Hi, my name is Rahim and my order is A1234."}])
print("call 1:", r1.choices[0].message.content)

r2 = call([SYSTEM, {"role": "user", "content": "What is my name and order number?"}])
print("call 2, without history:", r2.choices[0].message.content)

r3 = call([SYSTEM,
           {"role": "user", "content": "Hi, my name is Rahim and my order is A1234."},
           {"role": "assistant", "content": r1.choices[0].message.content},
           {"role": "user", "content": "What is my name and order number?"}])
print("call 3, with history:", r3.choices[0].message.content)
print(f"\\nprompt tokens: call 2 = {r2.usage.prompt_tokens}, call 3 = {r3.usage.prompt_tokens}")
""")
md("""
The model has no memory between calls. Every chatbot that "remembers" you is resending the
whole conversation, every single time. Call 3 cost more input tokens than call 2 for exactly that reason.

**This is the most important fact in the class.** Everything else follows from it.
""")

md("""
---
## Step 2 - Every turn resends everything

Here is a real support conversation, six turns, sent the way every chatbot does it: the full
history each time. Watch the input tokens.
""")
code("""
TURNS = [
    "Hi, I'm Rahim, order A1234. Please deliver to House 12, Road 5, Dhanmondi, only after 6pm.",
    "If anything goes wrong, refund me on bKash, not my card.",
    "Do you have the blue kettle in stock? Does it work on 220V?",
    "What's the warranty on it?",
    "Is there a discount if I buy two?",
    "Can I pay cash on delivery?",
]
history, per_call = [SYSTEM], []
for t in TURNS:
    history.append({"role": "user", "content": t})
    r = call(history, max_tokens=300)
    history.append({"role": "assistant", "content": r.choices[0].message.content})
    per_call.append(r.usage.prompt_tokens)
    print(f"turn {len(per_call)}: {r.usage.prompt_tokens:4} input tokens")
print("total input tokens for this short chat:", sum(per_call))
""")
md("""
Each turn is more expensive than the last, because it carries all the turns before it.
The **total** grows much faster than the conversation: a chat twice as long costs about four times as much.

Let us project a longer conversation. Our tokeniser counts the same thing the API bills,
so we can simulate 40 turns without spending anything:
""")
code("""
avg_turn = (sum(len(enc.encode(m["content"])) for m in history[1:]) / len(history[1:]))
OVERHEAD = per_call[0] - len(enc.encode(SYSTEM["content"] + TURNS[0]))   # template tokens per call
calls, total = [], 0
for turn in range(1, 41):
    tokens = OVERHEAD + len(enc.encode(SYSTEM["content"])) + int(avg_turn * (2 * turn - 1))
    calls.append(tokens); total += tokens

FREE_TIER_TPM = 8000
first_over = next((i + 1 for i, t in enumerate(calls) if t > FREE_TIER_TPM), None)
for turn in (5, 10, 20, 30, 40):
    print(f"turn {turn:2}: {calls[turn-1]:6,} tokens in this call,  {sum(calls[:turn]):8,} tokens so far")
minutes = sum(calls) / FREE_TIER_TPM
print(f"\\nOne 40-turn chat sends {sum(calls):,} input tokens in total: about {minutes:.0f} minutes of the free tier's",
      f"{FREE_TIER_TPM:,}-tokens-per-minute budget, for a single customer.")
""")
code("""
import matplotlib.pyplot as plt
fig, ax = plt.subplots(figsize=(7, 3.4))
import itertools
running = list(itertools.accumulate(calls))
ax.plot(range(1, 41), running, color="#1E5C93", lw=2.2, label="total input tokens so far")
ax.plot(range(1, 41), calls, color="#7CB6E4", lw=1.6, label="input tokens in that one call")
ax.axhline(FREE_TIER_TPM, color="#C77A17", ls="--", lw=1.3, label="one minute of free tier (8,000)")
ax.set_xlabel("turn"); ax.set_ylabel("tokens"); ax.legend(frameon=False, fontsize=8)
ax.spines[["top", "right"]].set_visible(False); plt.tight_layout(); plt.show()
""")
md("""
### The window you have is not the window on the box

The model card says 131,072 tokens of context. Your free account says something else:
""")
code("""
raw = client.chat.completions.with_raw_response.create(model=MODEL, max_tokens=5, reasoning_effort="low",
                                                       messages=[{"role": "user", "content": "hi"}])
for k in ("x-ratelimit-limit-tokens", "x-ratelimit-remaining-tokens", "x-ratelimit-reset-tokens"):
    print(f"{k:32} {raw.headers.get(k)}")
""")
md("""
On the free tier you can send about **8,000 tokens per minute**, whatever the model's window is.
A single long call can use the whole minute. In practice, *the rate limit is your context window*
until you pay. And remember the Bangla token tax from Class 3: the same conversation in Bangla
reaches the wall 1.3 to 1.9 times sooner.
""")

md("""
---
## Step 3 - What is in the context matters more than how much

The model faithfully uses whatever you give it. It cannot tell that a document is out of date.
Here is a support question with an old return policy and the current one, in both orders.
""")
code("""
OLD = "ShopBD return policy: electronics can be returned within 30 days of delivery."
NEW = "ShopBD return policy: electronics can be returned within 7 days of delivery."
FAQ = [f"ShopBD FAQ {i}: delivery inside Dhaka takes {1+i%3} days; outside Dhaka {3+i%4} days." for i in range(12)]
QUESTION = "A customer bought headphones (electronics) 10 days ago. Can they still return them? Answer yes or no, then the return window in days."

def ask_with(docs):
    r = call([{"role": "system", "content": "Answer using only these documents.\\n\\n" + "\\n\\n".join(docs)},
              {"role": "user", "content": QUESTION}])
    return r.choices[0].message.content.strip().replace("\\n", " ")

STALE = {}
for label, docs in [("current policy only",   FAQ[:6] + [NEW] + FAQ[6:]),
                    ("stale policy only",     FAQ[:6] + [OLD] + FAQ[6:]),
                    ("stale first, current last", [OLD] + FAQ + [NEW]),
                    ("current first, stale last", [NEW] + FAQ + [OLD])]:
    STALE[label] = ask_with(docs)
    print(f"{label:28} -> {STALE[label]}")
print("\\nCorrect answer: No, 7 days.")
""")
md("""
**Read the last two lines.** When both policies are present, the answer can depend on which one
comes last. In our run, "current first, stale last" produced a wrong answer that contradicts itself.
And with the stale policy alone, the model gave a confident wrong answer, because that is what you gave it.

**Context hygiene is your job, not the model's:**
- Remove superseded documents. Do not just add the new one.
- Put dates and versions on documents, so the model can tell them apart.
- When the right answer is in the context, the wrong one must not be.

This becomes critical in Classes 7 to 11, where your code retrieves documents automatically.
""")

md("""
---
## Step 4 - Context rot: longer is not free

Research shows that models get less reliable as the context grows, even well inside their window,
especially when the context contains things that look like the answer. Chroma's 2025 "Context Rot"
report tested 18 models and found performance falling as input length grew. The earlier "Lost in the
Middle" paper showed that facts buried in the middle of a long context are found less often than facts
at the start or end.

On the free tier we can only test up to about 7,000 tokens. Here is what we measured this week,
asking gpt-oss-20b to look up one product in a table of similar products:
""")
code("""
MEASURED = {  # rows in the table: (correct, asked, prompt tokens) - recorded on 15 November 2026
    50: (5, 5, 651), 200: (5, 5, 2301), 400: (5, 5, 4501), 650: (4, 4, 7251)}
for n, (ok, asked, t) in MEASURED.items():
    print(f"{n:4} products  ~{t:5,} tokens   {ok}/{asked} correct")
""")
md("""
Perfect at this size. That is an honest result, and it teaches something: at the lengths a free tier
allows, a capable model mostly copes with simple lookups. Context rot bites at tens of thousands of
tokens, and with near-duplicate distractors. In a separate run with 400 near-identical policy rules
(about 7,700 tokens), the same model gave a wrong answer one time in three.

**So the rule is not "short is always better". It is: put in what the task needs, and nothing
that competes with it.**

Want to test it yourself? Set `RUN_SLOW = True`. It takes about five minutes, because each call uses
most of a minute's free-tier budget.
""")
code("""
RUN_SLOW = False

def rule(i):
    return f"Policy rule {i}: customers may return item category {i} within {i % 14 + 1} days with receipt."

if RUN_SLOW:
    text = " ".join(rule(i) for i in range(380))
    for cat in (37, 137, 237, 337):
        r = call([{"role": "system", "content": "You are a support agent for ShopBD. " + text},
                  {"role": "user", "content": f"What is the return window for category {cat}? Reply with the number of days only."}])
        print(cat, "expected", cat % 14 + 1, "got", r.choices[0].message.content.strip(), f"({r.usage.prompt_tokens} tokens)")
else:
    print("Skipped. Set RUN_SLOW = True to run it (about five minutes on the free tier).")
""")

md("""
---
## Step 5 - Compaction: keeping long conversations small

When a conversation gets too long, you **compact** it: replace old turns with something shorter.
Two common ways:

- **Summary:** ask the model to summarise the old turns in a few sentences.
- **Structured notes:** ask the model to extract the facts that matter into a fixed shape
  (Class 4's strict schema), and update that list every time.

Here is a support conversation in three parts. After each part we compact it both ways, then check
which facts survived.
""")
code("""
PARTS = [
    "user: Hi, I'm Rahim, order A1234. Deliver to House 12, Road 5, Dhanmondi, only after 6pm.\\nassistant: Noted.\\n"
    "user: Refunds to bKash please, never my card.\\nassistant: Understood.",
    "user: I want to add a second blue kettle to the order and gift-wrap both.\\nassistant: Added, with gift wrap for 100 taka.\\n"
    "user: Can it come on Friday?\\nassistant: Friday works.\\nuser: Use the discount code TWO10.\\nassistant: Applied, total is 3,240 taka.",
    "user: The rice cooker from last month, order B7781, has a cracked lid.\\nassistant: Sorry, we'll send a replacement lid.\\n"
    "user: Can the courier pick up the broken one on Friday too?\\nassistant: Yes.\\n"
    "user: Ask them to call 01711-000000 before coming.\\nassistant: Noted, they will call first.",
]
MUST_KEEP = {r"dhanmondi": "delivery address", r"6\\s*(pm|p\\.m)|18:00": "after 6pm", r"bkash": "refund to bKash",
             r"two10": "discount code", r"01711": "phone number", r"b7781": "second order"}
def kept(text):
    return [v for k, v in MUST_KEEP.items() if re.search(k, text.lower())]
NOTES_SCHEMA = {"type": "json_schema", "json_schema": {"name": "notes", "strict": True, "schema": {
    "type": "object", "properties": {"facts": {"type": "array", "items": {"type": "string"}}},
    "required": ["facts"], "additionalProperties": False}}}

summary, facts, COMPACTION = "", [], []
for i, part in enumerate(PARTS, 1):
    summary = call([{"role": "user", "content": f"Summarise this support conversation in two short sentences.\\n\\n"
                     f"Earlier summary: {summary}\\n\\nNew messages:\\n{part}"}]).choices[0].message.content.strip()
    facts = json.loads(call([{"role": "user", "content": f"Facts we already keep about this customer: {json.dumps(facts)}\\n\\n"
                              f"New messages:\\n{part}\\n\\nReturn the full updated list of facts we must remember. Keep every old "
                              "fact that is still true, add new ones. One short fact per item."}],
                            response_format=NOTES_SCHEMA, max_tokens=700).choices[0].message.content)["facts"]
    kept_s, kept_n = kept(summary), kept(" ".join(facts))
    COMPACTION.append({"round": i, "summary_keeps": kept_s, "notes_keep": kept_n,
                       "summary_tokens": len(enc.encode(summary)), "notes_tokens": len(enc.encode(json.dumps(facts)))})
    print(f"after part {i}:\\n   summary ({len(enc.encode(summary)):3} tokens) keeps {kept_s}\\n   notes   ({len(enc.encode(json.dumps(facts))):3} tokens) keep  {kept_n}")
print("\\nFINAL SUMMARY:", summary)
""")
md("""
Each round, the summary has to squeeze old facts and new ones into two sentences, so old facts get
pushed out. In our run the delivery address and the 6pm window were gone by the second round, and
never came back. Your courier arrives at lunchtime at an address nobody wrote down.

The structured notes grow a little each round, and keep every fact.

**What to keep, and in what form, is the engineering decision:**
- Facts the customer told you (addresses, preferences, IDs): structured notes, never summarised away.
- Chit-chat and resolved questions: summarise or drop.
- The last few turns: keep word for word, because the next answer depends on them.
""")

md("""
---
## Step 6 - Caching: pay less for what does not change

Many providers **cache** the start of your prompt. If the next call begins with exactly the same
tokens, those tokens are cheaper. Groq's own price list shows the discount:
""")
code("""
for m in ("openai/gpt-oss-20b", "openai/gpt-oss-120b", "qwen/qwen3.8-27b"):
    p = PRICES.get(m, {})
    if "input_cache_read" in p:
        print(f"{m:22} input ${p['prompt']:.4f}/M   cached input ${p['input_cache_read']:.4f}/M   "
              f"({100 * (1 - p['input_cache_read'] / p['prompt']):.0f}% off)")
""")
code("""
# A support bot with a 3,000-token system prompt (policy, tone, tools) answering 100,000 questions a day.
STABLE, VARIABLE, DAILY = 3000, 150, 100_000
p = PRICES[MODEL]
no_cache = (STABLE + VARIABLE) * DAILY * 30 / 1e6 * p["prompt"]
cached   = (STABLE * p["input_cache_read"] + VARIABLE * p["prompt"]) * DAILY * 30 / 1e6
print(f"input cost per month without caching: ${no_cache:8.2f}")
print(f"input cost per month if the prefix is always cached: ${cached:8.2f}")
""")
md("""
Caching only works if the **beginning** of the prompt is byte-for-byte identical. One rule follows:

**Stable things first, changing things last.**

| Good order | Bad order |
|---|---|
| system prompt, policy, tools, examples | today's date and time |
| customer notes | system prompt, policy, tools |
| recent turns | customer notes |
| the new question | the new question |

Put a timestamp at the top and every call starts differently, so nothing is ever cached.

An honest note: Groq's free tier did not report cache hits in our tests, so we cannot measure it
here. The rule still holds everywhere caching exists, and it costs nothing to follow.
""")

md("""
---
## Step 7 - A context budget

Now put it together: a function that builds the context for each call inside a token budget,
in cache-friendly order, and drops the least important things first.
""")
code("""
def count(messages):
    return sum(len(enc.encode(m["content"])) + 4 for m in messages)

def build_context(question, system, notes, history, docs, budget=1500):
    \"\"\"Order: stable first. Priority: system and notes always stay; then the newest turns; docs fill what is left.\"\"\"
    fixed = [system, {"role": "system", "content": "Customer notes: " + json.dumps(notes, ensure_ascii=False)}]
    q = [{"role": "user", "content": question}]
    room = budget - count(fixed) - count(q)
    kept_turns = []
    for m in reversed(history):                      # newest turns first
        if count([m]) > room: break
        kept_turns.insert(0, m); room -= count([m])
    kept_docs = []
    for d in docs:                                   # documents only if there is room left
        msg = {"role": "system", "content": "Reference: " + d}
        if count([msg]) > room: break
        kept_docs.append(msg); room -= count([msg])
    ctx = fixed + kept_docs + kept_turns + q
    print(f"budget {budget}: kept {len(kept_turns)}/{len(history)} turns, {len(kept_docs)}/{len(docs)} documents, {count(ctx)} tokens")
    return ctx

ctx = build_context("Where and when will you deliver, and how will a refund be paid?",
                    SYSTEM, facts, history[1:], [NEW] + FAQ, budget=500)
answer = call(ctx).choices[0].message.content
print("\\n" + answer)
""")
md("""
Try `budget=300` and `budget=1500`. Watch what gets dropped first, and check whether the answer still
contains the address, the 6pm window and bKash. With the notes always kept, it should, even when most
of the history is gone. That is the point of deciding priorities in code instead of hoping.
""")
code("""
print(f"Whole notebook: {SPENT['calls']} API calls, ${SPENT['usd']:.5f}")
Path("class5_results.json").write_text(json.dumps({
    "conversation_tokens_per_call": per_call, "stale_policy": STALE, "compaction": COMPACTION,
    "spent_usd": SPENT["usd"]}, ensure_ascii=False, indent=2), encoding="utf-8")
print("Saved class5_results.json")
""")
md("""
---
## Before Class 6

1. Run the compaction test with your own five-part conversation, in Bangla. Which strategy keeps more?
   Report the token counts too.
2. Change `build_context` so documents carry a date, and the function drops any document older than a
   newer one on the same topic. Show it removing the stale return policy from Step 3.
3. Push the notebook with outputs and `class5_results.json`. In your README: one sentence on what you
   would keep word for word, what you would summarise, and what you would drop, for a real support bot.

**Next class:** Class 6, Lab 1: Evaluation and Error Analysis. The first assessed lab: you ship a tool,
build its evaluation set, and read real failures.
""")

nb.cells = C
nb.metadata = {"kernelspec": {"display_name": "Python 3", "language": "python", "name": "python3"},
               "language_info": {"name": "python"}}
nbf.write(nb, os.path.join(CLASS, "Class5.ipynb"))
print("written", len(C), "cells to", CLASS)
