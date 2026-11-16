import os, sys, json, re
from dotenv import load_dotenv
from groq import Groq
load_dotenv(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".env"))
c = Groq(api_key=os.getenv("GROQ_API_KEY") or os.getenv("Grok_API_KEY"), max_retries=10)
M = "openai/gpt-oss-20b"
n = int(sys.argv[1]); cats = [int(x) for x in sys.argv[2].split(",")]
rule = lambda i: f"Policy rule {i}: customers may return item category {i} within {i%14+1} days with receipt."
text = " ".join(rule(i) for i in range(n))
path = "probe_hard.json"
res = json.load(open(path)) if os.path.exists(path) else []
for k in cats:
    r = c.chat.completions.create(model=M, reasoning_effort="low", max_tokens=400, temperature=0,
        messages=[{"role": "system", "content": "You are a support agent for ShopBD. " + text},
                  {"role": "user", "content": f"What is the return window for category {k}? Reply with the number of days only."}])
    ans = (r.choices[0].message.content or "").strip(); m = re.search(r"\d+", ans); got = int(m.group()) if m else None
    res.append({"n": n, "cat": k, "want": k % 14 + 1, "got": got, "prompt_tokens": r.usage.prompt_tokens})
    print(n, k, k % 14 + 1, got, r.usage.prompt_tokens, flush=True)
json.dump(res, open(path, "w"), indent=1)
