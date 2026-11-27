import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "Class-6"))
import lab1
ex = lab1.load_jsonl(lab1.HERE / "eval_set.jsonl")
lab1.run_eval(sys.argv[1], ex)
