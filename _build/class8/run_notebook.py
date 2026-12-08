import os
import nbformat, os
from nbclient import NotebookClient
d=os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "Class-8"))
p=d+"/Class8.ipynb"
nb=nbformat.read(p,as_version=4)
NotebookClient(nb,timeout=300,kernel_name="python3",resources={"metadata":{"path":d}},allow_errors=True).execute()
nbformat.write(nb,p)
err=0
for i,c in enumerate(nb.cells):
    for o in c.get("outputs",[]):
        if o.output_type=="error": err+=1; print("ERR cell",i,o.ename,str(o.evalue)[:200])
print("errors:",err)
