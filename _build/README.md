# _build: source for the course materials

Instructor-only. Students never need this folder.

| Folder | What it builds |
|---|---|
| `class1/gen.js`, `class2/gen.js`, `class3/gen.js` | The slide decks (pptxgenjs) |
| `class1/make_notebook.py`, `class3/make_notebook.py` | The lab notebooks |
| `class1/run_notebook.py`, `class3/run_notebook.py` | Run a notebook end to end and save outputs |

## Rebuild a deck

    ./build_deck.sh 3

Needs Node and LibreOffice. Writes the .pptx and .pdf into `../Class3/`.

## Rebuild and re-run a notebook

    python3 class3/make_notebook.py
    python3 class3/run_notebook.py

Needs the packages in `../Class3/requirements.txt` plus `nbformat nbclient ipykernel`,
and your `.env` in the course folder.

The Class 2 answer key is NOT here. It lives in the second-brain folder, so this
folder can be shared without leaking solutions.
