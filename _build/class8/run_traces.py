import sys, os
C8 = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "Class-8"))
sys.path.insert(0, C8)
import rag
Q = rag.load_jsonl(os.path.join(C8, "questions.jsonl"))
idx = rag.Index(rag.load_docs())
name = sys.argv[1]
cfg = {"v1_k3": dict(k=3, where={"status": "current"}),
       "v1_k5": dict(k=5, where={"status": "current"}),
       "v2_k3": dict(k=3, where={"status": "current"}, prompt_version="v2"),
       "v3_k3": dict(k=3, where={"status": "current"}, prompt_version="v3")}[name]
rag.run(name, Q, idx, **cfg)
