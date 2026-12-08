# Class 7: Embeddings, Semantic Search and Vector Databases

Search by meaning, built from scratch, then on a real vector database. No API key needed today.

## What is in this folder

| File | What it is |
|---|---|
| `Class7.ipynb` | The class notebook: cosine by hand, a NumPy vector store, chunking and model comparisons, FAISS indexes, Qdrant |
| `helpcentre/` | 11 help articles for ShopBD, the fictional shop from Classes 4 to 6 (7 English, 4 Bangla, 1 of them an archived old policy) |
| `questions.jsonl` | 30 test questions (12 English, 10 Bangla, 8 Banglish), each with the exact sentence that answers it |
| `class7_results.json` | The numbers from our run, used in the slides |
| `AI-Engineering-MasterClass-Class-7.pdf` | The slides |

## Setup

Same virtual environment as before. Python 3.10 to 3.13 is safest for these packages.

**Windows (PowerShell)**

    .venv\Scripts\python -m pip install -r Class-7\requirements.txt

**macOS / Linux**

    .venv/bin/python -m pip install -r Class-7/requirements.txt

Open `Class7.ipynb` from inside the `Class-7` folder, so it can find `helpcentre/` and `questions.jsonl`.

## Downloads on the first run

The notebook downloads three embedding models once, then works offline:

| Model | Size | Used for |
|---|---|---|
| `minishlab/potion-base-8M` | 30 MB | The English model from Class 3 (already cached if you ran Class 3) |
| `minishlab/potion-multilingual-128M` | 512 MB | The main model today: 101 languages, including Bangla |
| `paraphrase-multilingual-MiniLM-L12-v2` | 220 MB | Optional comparison in Step 6. Skip that cell if you are short on data |

Download them on good Wi-Fi before class if you can: run the Setup cell and the first cells of Steps 1, 2 and 6.

## Folders the notebook creates

`qdrant_db/`, `tiny_store/` and `models_cache/` are created when you run the notebook. They are in `.gitignore`;
do not commit them.

## Before Class 8

Choose your Project 2 corpus (at least 10 documents) and write 20 questions with their evidence sentences,
in the same format as `questions.jsonl`. Details are in the last section of the notebook.
