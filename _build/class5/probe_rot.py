import os, sys, json, random, time, re
from dotenv import load_dotenv
from groq import Groq
load_dotenv(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".env"))
c = Groq(api_key=os.getenv("GROQ_API_KEY") or os.getenv("Grok_API_KEY"), max_retries=10)
M = "openai/gpt-oss-20b"
n = int(sys.argv[1]); qs = [int(x) for x in sys.argv[2].split(",")]
FRACS = (0.05, 0.3, 0.5, 0.7, 0.95)
random.seed(7)
rows = {f"P{1000+i}": random.randint(1, 30) for i in range(n)}
text = "\n".join(f"Product {k}: return window {v} days" for k, v in rows.items())
keys = list(rows)
path = "probe_rot.json"
res = json.load(open(path)) if os.path.exists(path) else []
for qi in qs:
    k = keys[int(n * FRACS[qi])]
    r = c.chat.completions.create(model=M, reasoning_effort="low", max_tokens=400, temperature=0,
        messages=[{"role": "system", "content": "You answer questions using only this policy table.\n\n" + text},
                  {"role": "user", "content": f"What is the return window for product {k}? Reply with the number of days only."}])
    ans = (r.choices[0].message.content or "").strip(); m = re.search(r"\d+", ans)
    got = int(m.group()) if m else None
    res.append({"n": n, "pos": FRACS[qi], "key": k, "want": rows[k], "got": got, "prompt_tokens": r.usage.prompt_tokens})
    print(n, FRACS[qi], k, rows[k], got, r.usage.prompt_tokens, flush=True)
json.dump(res, open(path, "w"), indent=1)
