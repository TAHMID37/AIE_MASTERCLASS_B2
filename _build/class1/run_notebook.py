import os
import nbformat, sys
from nbclient import NotebookClient
p = os.path.join(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."), "Class1.ipynb")
nb = nbformat.read(p, as_version=4)
c = NotebookClient(nb, timeout=180, kernel_name="python3", resources={"metadata": {"path": os.path.dirname(p)}}, allow_errors=True)
c.execute()
nbformat.write(nb, p)
err = 0
for i, cell in enumerate(nb.cells):
    if cell.cell_type != "code": continue
    for o in cell.get("outputs", []):
        if o.output_type == "error":
            err += 1
            print(f"### CELL {i} ERROR: {o.ename}: {o.evalue}")
print("executed. error cells:", err)
