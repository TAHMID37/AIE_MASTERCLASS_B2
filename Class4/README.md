# Class 4: Generation Control and Production Prompting

## What is in this folder

- `Class4.ipynb`: the lab notebook (already run, so you can see what to expect)
- `prompts/triage_v1.md`, `prompts/triage_v2.md`: prompts kept as files, versioned like code
- `requirements.txt`: what to install
- `AI-Engineering-MasterClass-Class-4.pdf`: the slides

## Setup (3 minutes)

Use the same virtual environment and `.env` as before. Type each line separately.

**Windows (PowerShell)**

    .venv\Scripts\python -m pip install -r Class4\requirements.txt

**macOS / Linux**

    .venv/bin/python -m pip install -r Class4/requirements.txt

Open `Class4.ipynb` in VS Code, select the `.venv` kernel, and run it from the `Class4` folder
so it can find the `prompts` folder. The whole notebook costs a fraction of a cent.

## Before Class 5

1. Write `prompts/triage_v3.md` that passes all fourteen test cases, then add one new case and
   fix it without breaking any other.
2. Add a `request_refund(order_id, reason)` tool that only accepts delivered orders.
3. Push the notebook with outputs, your three prompt files and `class4_results.json`.
