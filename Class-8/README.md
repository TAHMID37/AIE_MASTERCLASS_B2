# Class 8: RAG End to End, and How to Measure It

Retrieve, augment, generate: a support assistant that cites its sources, measured properly. Project 2 starts here.

## What is in this folder

| File | What it is |
|---|---|
| `Class8.ipynb` | The class notebook: the loop, retrieval metrics, grading, retrieval versus generation failures, three prompt versions |
| `rag.py` | The pipeline: Class 7 retrieval, prompt assembly, Groq generation with a strict schema, traces. **Your Project 2 starting point** |
| `prompts/` | `rag_v1.md`, `rag_v2.md` (language rule), `rag_v3.md` (JSON rule). Each changes one thing |
| `helpcentre/` | The ShopBD help centre from Class 7 |
| `questions.jsonl` | 36 questions: the 30 from Class 7, 3 that need two facts, 3 the help centre cannot answer |
| `PROJECT2_BRIEF.md` | **Project 2: requirements, submission, peer-review checklist** |
| `SCORECARD_TEMPLATE.md` | The scorecard you hand in with Project 2 |
| `class8_results.json` | The numbers from our run, used in the slides |
| `AI-Engineering-MasterClass-Class-8.pdf` | The slides |

## Setup

Same virtual environment and `.env` as before (your Groq key). Python 3.10 to 3.13 is safest.

**Windows (PowerShell)**

    .venv\Scripts\python -m pip install -r Class-8\requirements.txt

**macOS / Linux**

    .venv/bin/python -m pip install -r Class-8/requirements.txt

Open `Class8.ipynb` from inside the `Class-8` folder. The embedding model is the one from Class 7 (512 MB); if you ran
Class 7 it is already downloaded.

## Expect a short wait

Each full run of 36 questions takes two to three minutes on the free tier. The notebook runs four of them, plus a few
repeats, so allow about fifteen minutes the first time. Traces are saved to `traces/` as they arrive, so an interrupted
run continues where it stopped and a re-run costs nothing. `traces/` is not committed: everyone generates their own,
and your numbers will be close to ours, not identical.

## Before Class 9

Project 2, as described in `PROJECT2_BRIEF.md`.
