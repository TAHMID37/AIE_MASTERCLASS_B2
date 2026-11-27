# Lab 1: Evaluation and Error Analysis

**Assessed. One of three labs in the course (Classes 6, 11 and 16).**
**Submit before Class 7 starts.**

## The task

Take one LLM tool, build an evaluation set for it, measure it, find out *why* it fails, fix the biggest
cause, and prove the fix helped without breaking anything else.

This is the same loop you ran in `Class6.ipynb`, applied to a tool of your own.

## Choose your tool

Pick one. Each must return **structured output** (Class 4), so you can score it automatically.

| Option | What the tool does |
|---|---|
| A. Extend the triage tool | Use `lab1.py` as it is, but write a **new** eval set for a different shop or service you know (a pharmacy, a bus-ticket service, a university helpdesk). New labels, new policy, new messages. |
| B. A Bangla FAQ classifier | Route student or customer questions in Bangla and English to one of at least five departments. |
| C. An extractor | Pull fields out of messy text: receipts, job posts, product listings, SMS notifications. At least four fields. |
| D. Your own idea | Any tool with structured output. Check it with the instructor in the group before you start. |

## Requirements

**1. The tool**
- Runs on the free Groq tier. Uses a strict schema, and validates every output.
- The prompt lives in a file: `prompts/<name>_v1.md`, then v2 and so on.

**2. The eval set: at least 40 examples**
- Saved as `eval_set.jsonl`, one example per line, with an `id`, the input, the expected output, and a `note`.
- **At least 10 examples in Bangla or Banglish.**
- Every label or field value appears several times. Include deliberately hard cases, and say in `note` why
  each one is hard.
- **You write the expected answers yourself.** You may use a model to suggest test *inputs*, but never to write
  the labels: that would measure the model against itself.

**3. Measurement**
- Run the full set and save every trace (`run_eval` in `lab1.py` does this).
- Report: overall score, at least one **slice** (for example by language), and cost per correct answer.
- A confusion matrix if your tool assigns labels.

**4. Error analysis**
- Read **every** failure. Write one note per failure in your own words (open coding).
- Group the notes into at least two categories (axial coding) and count them.
- For each category: one example, and your best explanation of the root cause.

**5. One improvement**
- Make **one** change aimed at your biggest category. Show the diff.
- Re-run the **whole** set. Report what it fixed and what it broke.
- Re-run any case that changed its answer at least three times, to check whether the change is real or noise.

## What to submit

A folder in your course GitHub repository, `lab1/`, containing:

- your notebook, run, with outputs visible
- `eval_set.jsonl`
- every prompt version in `prompts/`
- `REPORT.md`, written from `REPORT_TEMPLATE.md`

Post the link to the folder in the class group. Do not commit your `.env` file.

## How it is marked (100 marks)

| Area | Marks | Full marks means |
|---|---|---|
| **Tool** | 10 | Runs from a fresh clone; strict schema; prompt in a versioned file. |
| **Eval set** | 25 | 40 or more examples (5). Real coverage of labels, languages and hard cases (10). Labels written by you, with useful notes (10). |
| **Measurement** | 15 | Overall score, at least one slice, cost per correct answer; traces saved (15). |
| **Error analysis** | 25 | Every failure read and noted (5). Categories with counts (10). An example and a root cause for each category (10). |
| **Improvement** | 20 | One change aimed at the biggest category, with the diff (5). Full before/after run (10). Regressions listed, and changed cases repeated at least three times (5). |
| **Report** | 5 | Clear, honest and short. Says what you would fix next. |

**What loses marks fastest:** labels written by a model; reporting only the score that went up; changing
several things at once; an eval set of only easy cases.

**What is rewarded:** honesty. A report that says "v2 scored lower than v1, and here is why" can earn full marks.
A report that hides a regression cannot.

## Time

About three to four hours outside class. The tool runs in minutes on the free tier; most of the time goes into
writing good examples and reading failures, which is the point.
