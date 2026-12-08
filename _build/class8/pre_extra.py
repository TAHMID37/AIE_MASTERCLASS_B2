import sys, os
C8 = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "Class-8"))
sys.path.insert(0, C8)
import rag
Q = {q["id"]: q for q in rag.load_jsonl(os.path.join(C8, "questions.jsonl"))}
idx = rag.Index(rag.load_docs())
rag.run("v3_k3_nofilter", [Q["Q03"], Q["Q27"]], idx, prompt_version="v3", k=3, where=None)
for v in ("v1", "v2", "v3"):
    r = rag.repeat(Q["Q27"], idx, v, n=4, where={"status": "current"})
    print(v, [t["output"]["found"] for t in r])
