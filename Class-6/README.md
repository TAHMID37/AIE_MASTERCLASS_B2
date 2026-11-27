# Class 6: Lab 1, Evaluation and Error Analysis

The first assessed lab.

## What is in this folder

| File | What it is |
|---|---|
| `Class6.ipynb` | The guided lab: evaluate the Class 4 triage tool, find and fix its biggest failure |
| `lab1.py` | The tool, a trace logger and scoring helpers. Read it, then copy it for your own tool |
| `eval_set.jsonl` | 40 labelled support messages: 14 English, 14 Bangla, 12 Banglish |
| `prompts/` | `triage_v2.md` (from Class 4) and `triage_v3.md` (one fix) |
| `LAB1_BRIEF.md` | **The assessed task, requirements and marking rubric** |
| `REPORT_TEMPLATE.md` | The report you hand in |
| `AI-Engineering-MasterClass-Class-6.pdf` | The slides |

## Setup

Same virtual environment and `.env` as before.

**Windows (PowerShell)**

    .venv\Scripts\python -m pip install -r Class-6\requirements.txt

**macOS / Linux**

    .venv/bin/python -m pip install -r Class-6/requirements.txt

Open `Class6.ipynb` from inside the `Class-6` folder, so it can find `lab1.py`, the eval set and the prompts.

## Expect a short wait

Running the tool over all 40 examples takes two to three minutes on the free tier (8,000 tokens per minute).
Traces are saved to `traces/` as they arrive, so an interrupted run continues where it stopped. The `traces/`
folder is not committed: everyone generates their own.

## Submit

Before Class 7: your `lab1/` folder, as described in `LAB1_BRIEF.md`.
