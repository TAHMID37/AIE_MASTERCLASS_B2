import os
import nbformat as nbf

HERE = os.path.dirname(os.path.abspath(__file__))
CLASS = os.path.normpath(os.path.join(HERE, "..", "..", "Class-6"))
nb = nbf.v4.new_notebook(); C = []
def md(s): C.append(nbf.v4.new_markdown_cell(s.strip()))
def code(s): C.append(nbf.v4.new_code_cell(s.strip()))

md("""
# AI Engineering MasterClass - Class 6
### Lab 1: Evaluation and Error Analysis

This is the first **assessed** lab. Today has two halves:

1. **Guided (this notebook):** we evaluate the support-ticket tool from Class 4 together, find its
   failures, fix the biggest one, and check we did not break anything else.
2. **Assessed (`LAB1_BRIEF.md`):** you do the same for a tool of your own, and write it up with
   `REPORT_TEMPLATE.md`.

**The loop you will learn:**

> build an eval set → run the tool and keep traces → measure → read every failure →
> group failures into categories → fix the biggest category → re-run everything → repeat

Everything runs on the free tier. A full run of the tool over the eval set takes two to three minutes,
because of the 8,000-tokens-per-minute limit from Class 5. Traces are saved as they arrive, so if a run
stops halfway, running the cell again continues where it left off.
""")

md("---\n## Setup")
code("""
import json, collections
import lab1                      # the tool, the trace logger and the scoring helpers: open lab1.py and read it
print("model:", lab1.MODEL)
""")

md("""
---
## Step 1 - Look at your data first

Before running anything, read the eval set. Forty support messages, each with the answer a careful human
would give, and a note on why the tricky ones are tricky.
""")
code("""
EXAMPLES = lab1.load_jsonl("eval_set.jsonl")
print(len(EXAMPLES), "examples")
print("by language:", dict(collections.Counter(e["lang"] for e in EXAMPLES)))
print("by label:   ", dict(collections.Counter(e["issue"] for e in EXAMPLES)))
print()
shown = EXAMPLES[:3] + [e for e in EXAMPLES[3:] if e["note"]][:5]
for e in shown:
    print(f'{e["id"]} [{e["lang"]:5}] {e["issue"]:13} {str(e["order_id"]):6} | {e["message"][:60]}' + (f'   <- {e["note"]}' if e["note"] else ""))
""")
md("""
**How this set was built, and how you should build yours:**

- **Coverage before size.** Every label appears at least seven times, in all three languages.
- **The hard cases on purpose.** Shop-policy cases from Class 4, order numbers in Bangla digits, two orders
  in one message, sarcasm, questions with no order ID. A set of only easy cases tells you nothing.
- **Labels written by a human, with a reason.** The `note` column records *why* the answer is what it is.
  When you and a teammate disagree on a label, that disagreement is a finding: your label definition is unclear.
- **Never let a model write your labels.** You would be measuring the model against itself.
""")

md("""
---
## Step 2 - Run the tool and keep traces

A **trace** is the full record of one call: input, output, tokens, cost, time. You keep every one,
because error analysis means reading them.
""")
code("""
traces_v2 = lab1.run_eval("v2", EXAMPLES)
print(json.dumps(traces_v2[15], ensure_ascii=False, indent=1))
""")

md("""
---
## Step 3 - Measure

One number is never enough. Look at the total, then at **slices** (here, language), then at
**which labels get confused with which**.
""")
code("""
rows_v2 = [lab1.score(e, t) for e, t in zip(EXAMPLES, traces_v2)]
lab1.summary(rows_v2, "v2")
lab1.by_slice(rows_v2, "lang")
print()
lab1.confusion(rows_v2)
""")
md("""
Read the confusion matrix: rows are the right answer, columns are what the tool said. Everything off the
diagonal is a mistake. Notice that "fully correct" needs the issue **and** the order ID right: a ticket with
the right label and no order number still sends a human hunting.

**Cost per correct answer** is the number that matters to a business, not cost per call.
""")

md("""
---
## Step 4 - Error analysis: read every failure

This is the most important step, and the one beginners skip. Hamel Husain and Shreya Shankar describe it in
three moves:

1. **Open coding:** read each failure and write a short note in your own words. What went wrong?
2. **Axial coding:** group the notes into categories.
3. **Count:** how many failures in each category? Fix the biggest one first.

Start by reading them all:
""")
code("""
FAILS = [r for r in rows_v2 if not r["correct"]]
for r in FAILS:
    print(f'{r["id"]} [{r["lang"]}]  wanted {r["want_issue"]}/{r["want_id"]}   got {r["got_issue"]}/{r["got_id"]}')
    print(f'      "{r["message"]}"')
""")
md("""
**Open coding.** Here are the notes we wrote for our run. Read the failures above yourself first, and
see whether you agree. (If your run failed on different cases, write your own notes: that is the exercise.)
""")
code("""
NOTES = {   # one honest sentence per failure, in plain words
    "T12": "two order IDs in one message; it picked the wrong problem for the one that matters",
    "T14": "a cancellation request was labelled refund; our 'other' definition does not mention cancelling",
    "T16": "order number in Bangla digits with no letter was returned as null",
    "T24": "order number in Bangla digits with no letter was returned as null",
    "T33": "order number in Bangla digits with no letter was returned as null",
}
for r in FAILS:
    print(f'{r["id"]}: {NOTES.get(r["id"], "(write your note)")}')
""")
md("**Axial coding and counting.** Group the notes into categories, then count:")
code("""
CATEGORY = {
    "T12": "two orders in one message",
    "T14": "label definition unclear",
    "T16": "older Bangla-digit order ID dropped",
    "T24": "older Bangla-digit order ID dropped",
    "T33": "older Bangla-digit order ID dropped",
}
counts = collections.Counter(CATEGORY.get(r["id"], "uncategorised") for r in FAILS)
for cat, n in counts.most_common():
    print(f"{n}  {cat}")
""")
md("""
The biggest category is the same regression you met in Class 4: the rule "order IDs are one capital letter
and four digits" makes the model throw away older order numbers that have no letter. It costs three of the
five failures, and all three are Bangla messages.

Three failures out of forty does not sound like much. But it means every Bangla customer with an older
order gets a ticket with no order number, which is a whole group of real customers, not a rounding error.
""")

md("""
---
## Step 5 - Fix the biggest category, then re-run everything

**One change at a time.** If you change three things and the score moves, you will not know which change did it.
Here is the entire difference between v2 and v3:
""")
code("""
import difflib
v2 = open("prompts/triage_v2.md", encoding="utf-8").read().splitlines()
v3 = open("prompts/triage_v3.md", encoding="utf-8").read().splitlines()
print("\\n".join(difflib.unified_diff(v2, v3, "triage_v2.md", "triage_v3.md", lineterm="", n=0)))
""")
code("""
traces_v3 = lab1.run_eval("v3", EXAMPLES)
rows_v3 = [lab1.score(e, t) for e, t in zip(EXAMPLES, traces_v3)]
lab1.summary(rows_v2, "v2")
lab1.summary(rows_v3, "v3")
lab1.by_slice(rows_v3, "lang")

fixed = [b["id"] for a, b in zip(rows_v2, rows_v3) if not a["correct"] and b["correct"]]
broke = [b["id"] for a, b in zip(rows_v2, rows_v3) if a["correct"] and not b["correct"]]
print("\\nfixed by v3:     ", fixed)
print("broken by v3:    ", broke, "  <- regressions: read these before celebrating")
""")
md("""
Always print **both** lists. A score can go up while something that used to work quietly breaks.
""")

md("""
---
## Step 6 - Is that regression real, or noise?

In our run, v3 fixed the three Bangla-digit cases and "broke" one we never touched:
*"Cash on delivery ki available Chittagong e?"* moved from `other` to `payment`.

Before you call something a regression, run it several times. Temperature 0 is the most predictable
setting, but it is not a guarantee of the same answer.
""")
code("""
BORDERLINE = "Cash on delivery ki available Chittagong e?"
FLAKY = {}
for v in ("v2", "v3"):
    prompt = open(f"prompts/triage_{v}.md", encoding="utf-8").read()
    FLAKY[v] = [lab1.triage(BORDERLINE, prompt)["output"]["issue"] for _ in range(5)]
    print(v, collections.Counter(FLAKY[v]))
""")
md("""
In our runs, v2 answered `other` every time. v3 answered `payment` most of the time, and in one earlier
run it flipped between `payment` and `other` across five tries, at temperature 0. So the regression is real,
and it can also be unstable. Two lessons:

1. **A prompt change can move cases it never mentions.** We only edited an order-ID rule.
2. **Borderline cases are a symptom.** The real cause is a label definition that does not say where a question
   about payment *options* belongs. The same root cause explains T14, the cancellation labelled as refund.

So the next fix is not about IDs at all. It is about definitions.
""")

md("""
---
## Step 7 - Your turn: write v4

Create `prompts/triage_v4.md` from v3 with **one** change: make the label definitions say clearly that
cancelling or changing an order is `other`, and that questions about how to pay are `other`, while `payment`
is only for problems with money already paid. Then run the cell below.
""")
code("""
from pathlib import Path
if Path("prompts/triage_v4.md").exists():
    rows_v4 = [lab1.score(e, t) for e, t in zip(EXAMPLES, lab1.run_eval("v4", EXAMPLES))]
    lab1.summary(rows_v3, "v3"); lab1.summary(rows_v4, "v4")
    print("fixed:", [b["id"] for a, b in zip(rows_v3, rows_v4) if not a["correct"] and b["correct"]])
    print("broke:", [b["id"] for a, b in zip(rows_v3, rows_v4) if a["correct"] and not b["correct"]])
else:
    print("Create prompts/triage_v4.md first, then run this cell again.")
""")
md("""
What will you do about T12, two orders in one message? There is no single right answer. A rule in the prompt,
a schema that allows a list of orders, or sending such messages to a human are all defensible. Pick one and
say why in your report.
""")

md("---\n## Save")
code("""
Path("class6_results.json").write_text(json.dumps({
    "v2": {"correct": sum(r["correct"] for r in rows_v2), "of": len(rows_v2), "failures": [r["id"] for r in FAILS]},
    "v3": {"correct": sum(r["correct"] for r in rows_v3), "of": len(rows_v3), "fixed": fixed, "broke": broke},
    "categories": dict(counts), "borderline_repeats": FLAKY}, ensure_ascii=False, indent=2), encoding="utf-8")
print("Saved class6_results.json")
""")
md("""
---
## Now the assessed part

Open **`LAB1_BRIEF.md`**. You will run this exact loop on a tool of your own, with your own eval set, and write
it up in **`REPORT_TEMPLATE.md`**. Copy `lab1.py` and adapt it: the trace logger and the scoring functions work
for any tool that returns structured output.

**Next class:** Class 7, Embeddings, Semantic Search and Vector Databases.
""")

nb.cells = C
nb.metadata = {"kernelspec": {"display_name": "Python 3", "language": "python", "name": "python3"},
               "language_info": {"name": "python"}}
nbf.write(nb, os.path.join(CLASS, "Class6.ipynb")); print("written", len(C), "cells")
