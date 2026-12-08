# Project 2 Scorecard

Copy this file to `SCORECARD.md` and fill in every section with your own numbers.

## 1. Corpus
- Documents (how many, what they are, where they came from, why you are allowed to use them):
- Languages:
- Chunking method, and average chunk length in characters:
- Embedding model:

## 2. Eval set
- Questions: total / multi-fact / unanswerable / Bangla or Banglish

## 3. Retrieval scorecard (no model calls)

| k | hit rate | recall@k | MRR |
|---|---|---|---|
| 1 | | | |
| 3 | | | |
| 5 | | | |

What this tells me about my choice of k:

## 4. End-to-end results (prompt v1, k = ...)

| outcome | count |
|---|---|
| correct (of answerable) | |
| abstained | |
| wrong or incomplete | |
| format errors | |
| unanswerable handled correctly | |
| cost per correct answer | |

Grid (evidence in context against what the model did):

| evidence | correct | abstained | wrong or incomplete | format error |
|---|---|---|---|---|
| complete | | | | |
| partial | | | | |
| miss | | | | |

## 5. Failures

| id | retrieval or generation | what happened |
|---|---|---|
| | | |

Automatic grade against my reading: agreed on ... of ... Cases where the grader was wrong:

## 6. Generation fix
- The change, and why:
- Diff:
- Fixed:
- Broke:
- Repeats of changed questions:

## 7. For Class 9 (retrieval failures to fix next)
-
