# Class 3: Model Internals and Model Selection

## What is in this folder

- `Class3.ipynb`: the lab notebook (run, with outputs, so you can see what to expect)
- `requirements.txt`: what to install
- `AI-Engineering-MasterClass-Class-3.pdf`: the slides

## Setup (5 minutes)

Your `.env` file with `GROQ_API_KEY=...` can stay in the course folder above this one.
The notebook looks in this folder and the folders above it.

Use the same virtual environment as Class 1. Type each line separately.

**Windows (PowerShell)**

    .venv\Scripts\python -m pip install -r Class3\requirements.txt

**macOS / Linux**

    .venv/bin/python -m pip install -r Class3/requirements.txt

Then open `Class3.ipynb` in VS Code and select the `.venv` kernel.

The first run downloads a 30 MB embedding model and a small tokeniser file.
The whole notebook costs a fraction of a cent on the free Groq tier.

## Your numbers will differ slightly

Models are sampled and providers update them. If your numbers are close to the
slides but not identical, that is expected. It is the reason we measure.

## Before Class 4

Push the notebook with outputs and `class3_results.json`. Add a README with three lines:

1. Your own Bangla token tax: the sentence you tested and the multiplier on two tokenisers.
2. The model you would choose for a Bangla customer-support bot, and the numbers behind it.
3. One task you would add to the evaluation, and why it would change the decision.
