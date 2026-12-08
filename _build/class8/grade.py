import json,re
BN_DIGITS=str.maketrans("০১২৩৪৫৬৭৮৯","0123456789")
def norm(s): return s.translate(BN_DIGITS).lower().replace("‑","-").replace("’","'")
def has_bangla(s): return bool(re.search("[ঀ-৿]", s))
Q={q['id']:q for q in map(json.loads,open('questions.jsonl',encoding='utf-8'))}
def grade(t):
    q=Q[t['id']]; o=t['output']; ctx=[r['text'] for r in t['retrieved']]
    found_ev=[e for e in q['evidence'] if any(e in c for c in ctx)]
    retr = "n/a" if not q['answerable'] else ("complete" if len(found_ev)==len(q['evidence']) else "partial" if found_ev else "miss")
    lang_ok = (has_bangla(o['answer']) if q['lang']!='en' else not has_bangla(o['answer'])) if o['answer'] else None
    if o['found'] is None: out="format error"
    elif not q['answerable']: out="abstained (correct)" if o['found'] is False else "answered (hallucinated)"
    elif o['found'] is False: out="abstained"
    else: out="correct" if all(any(norm(v) in norm(o['answer']) for v in f) for f in q['facts']) else "wrong or incomplete"
    rel=[i+1 for i,c in enumerate(ctx) if any(e in c for e in q['evidence'])]
    cites_ok = bool(set(o['citations']) & set(rel)) if out=="correct" else None
    return dict(id=t['id'],lang=q['lang'],retrieval=retr,outcome=out,lang_ok=lang_ok,cites_ok=cites_ok)
