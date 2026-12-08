# Project 2: A RAG System That Cites Its Sources

Build the Class 8 pipeline on your own documents, and attach a retrieval scorecard.

- **Type:** weekly build project. Peer-reviewed in the class group, with instructor spot-checks.
- **Due:** before Class 9. Class 9 starts from your scorecard and improves retrieval one technique at a time,
  so a project without a scorecard leaves you nothing to improve in that class.
- **Time:** three to five hours, most of it on the eval set and reading failures.

## What you start from

- The corpus and 20 questions you prepared after Class 7.
- `rag.py` from this folder. Copy it into your project and change only what you need: the corpus folder, the chunker
  if your documents have no `##` headings, and the prompt.

## Requirements

### 1. Corpus
- At least 10 real documents you are allowed to use (your own notes, public policies, open government documents,
  course handouts with permission). No personal data about real people.
- Each document has metadata: at least an id, a language and a status or date.
- If your documents are not Markdown, convert them to text first. Say how in your scorecard.

### 2. Eval set (`questions.jsonl`, same format as Class 8)
- At least 20 questions, each with `evidence` (exact sentences copied from your documents) and `facts`.
- At least 2 questions that need two facts from two different places.
- At least 3 questions your documents cannot answer.
- If your users write in Bangla or Banglish, at least 5 questions in those languages.
- You write the questions and evidence yourself. Never let a model write your eval set.

### 3. Pipeline
- Retrieve, augment, generate, with a strict JSON schema: `found`, `answer`, `citations`.
- The prompt lives in `prompts/rag_v1.md`, and every later version is a new file.
- Every run saves traces that include the retrieved chunks.

### 4. Retrieval scorecard
- Hit rate, recall@k and MRR at k = 1, 3 and 5, measured without calling the model.
- One sentence on what the table tells you about the k you chose.

### 5. End-to-end results
- Outcome counts: correct, abstained, wrong or incomplete, format errors, and unanswerable questions handled.
- The grid: evidence in context (complete, partial, miss) against what the model did.
- Cost per correct answer.

### 6. Read every failure
- For each failure, one line: retrieval failure or generation failure, and why.
- Read every answer, including the ones graded correct, and report how often you agreed with the automatic grade.
  Name any case where it was wrong.

### 7. One generation fix
- One change to the prompt, aimed at your biggest generation failure, with the diff.
- Re-run all questions. List what was fixed and what broke. Repeat any question that changed at least three times.
- List your retrieval failures under "For Class 9". Do not try to fix them yet.

## What to submit

A `project2/` folder in your course repository containing:

- your notebook, run, with outputs visible
- your corpus (or, if it is large or cannot be shared, a link and a description)
- `questions.jsonl`, `prompts/`, and your `traces/` folder (traces contain no keys, and reviewers need them)
- `SCORECARD.md`, written from `SCORECARD_TEMPLATE.md`

Post the link in the class group. **Never commit `.env`.**

## Peer review

Review two classmates' projects before Class 9. For each item, answer yes or no, with one sentence when the answer is no.

1. Does the notebook run from a fresh clone, with only a `.env` added?
2. Were the questions and evidence written by the student, with evidence copied exactly from the documents?
3. Are there questions the documents cannot answer, and does the system say "I don't know" to them?
4. Is the retrieval scorecard there, at k = 1, 3 and 5, measured without the model?
5. Do traces include the retrieved chunks?
6. Is every failure labelled as retrieval or generation, with a reason you agree with?
7. Did the student check the automatic grader against their own reading?
8. Is the prompt change a single change, with a diff, and a full re-run?
9. Are regressions reported, not just improvements?
10. Pick one correct answer and check its citation yourself. Does the cited chunk support it?

## What loses the most credit

- An eval set of only easy questions, or written by a model
- No unanswerable questions
- Reporting only the end-to-end score, with no retrieval scorecard
- Fixing retrieval failures with prompt changes, or the other way round
- Hiding a regression
