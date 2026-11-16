# Class 5: Context Engineering

## What is in this folder

- `Class5.ipynb`: the lab notebook (already run, so you can see what to expect)
- `requirements.txt`: what to install
- `AI-Engineering-MasterClass-Class-5.pdf`: the slides

## Setup (3 minutes)

Same virtual environment and `.env` as before. Type each line separately.

**Windows (PowerShell)**

    .venv\Scripts\python -m pip install -r Class-5\requirements.txt

**macOS / Linux**

    .venv/bin/python -m pip install -r Class-5/requirements.txt

Open `Class5.ipynb` in VS Code and select the `.venv` kernel.

## It will pause sometimes

The free Groq tier allows about 8,000 tokens per minute. Some cells wait a few seconds for the
limit to reset. That is not a bug: it is one of the lessons. The whole notebook costs well under
a tenth of a cent.

## Before Class 6

1. Run the compaction test with your own five-part conversation, in Bangla, and compare strategies.
2. Make `build_context` drop a document when a newer one on the same topic exists.
3. Push the notebook with outputs and `class5_results.json`, plus one sentence on what you would keep
   word for word, summarise, and drop for a real support bot.
