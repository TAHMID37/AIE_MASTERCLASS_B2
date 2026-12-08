import json, glob, os, re, time, sys
import numpy as np
C7 = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "Class-7")
def load_docs():
    docs=[]
    for f in sorted(glob.glob(os.path.join(C7,"helpcentre","*.md"))):
        raw=open(f,encoding="utf-8").read()
        _, fm, body = raw.split("---\n",2)
        meta=dict(l.split(": ",1) for l in fm.strip().splitlines())
        meta["text"]=body.strip(); docs.append(meta)
    return docs
def fixed(doc,size=250,overlap=0):
    t=doc["text"]; step=size-overlap
    return [t[i:i+size] for i in range(0,max(len(t)-overlap,1),step)]
def by_section(doc):
    lines=doc["text"].splitlines(); title=lines[0].lstrip("# ").strip()
    out=[]; cur=None
    for l in lines[1:]:
        if l.startswith("## "):
            if cur: out.append(cur)
            cur=f"{title} > {l[3:].strip()}\n"
        elif cur is not None and l.strip(): cur+=l.strip()+" "
    if cur: out.append(cur)
    return [c.strip() for c in out]
STRATS={"fixed 250":lambda d:fixed(d,250,0),"fixed 250, overlap 50":lambda d:fixed(d,250,50),"by section":by_section}
Q=[json.loads(l) for l in open(os.path.join(C7,"questions.jsonl"),encoding="utf-8")]
def norm(v): return v/np.linalg.norm(v,axis=1,keepdims=True)
def get_model(name):
    if name.startswith("minishlab"):
        from model2vec import StaticModel; m=StaticModel.from_pretrained(name); return lambda xs: norm(np.asarray(m.encode(xs)))
    from fastembed import TextEmbedding; m=TextEmbedding(name); return lambda xs: norm(np.array(list(m.embed(xs))))
docs=load_docs()
for mname in sys.argv[1:]:
    emb=get_model(mname)
    for sname,fn in STRATS.items():
        chunks=[(d["id"],c) for d in docs for c in fn(d)]
        t=time.time(); V=emb([c for _,c in chunks]); te=time.time()-t
        QV=emb([q["question"] for q in Q])
        S=QV@V.T
        res={"en":[0,0,0],"bn":[0,0,0],"mixed":[0,0,0]}; chars=0
        for i,q in enumerate(Q):
            top=np.argsort(-S[i])[:3]
            hit=[q["evidence"] in chunks[j][1] for j in top]
            r=res[q["lang"]]; r[0]+=hit[0]; r[1]+=any(hit); r[2]+=1
            chars+=sum(len(chunks[j][1]) for j in top)
        h1=sum(r[0] for r in res.values()); h3=sum(r[1] for r in res.values())
        print(f"{mname.split('/')[-1]:40} {sname:22} n={len(chunks):3} hit@1 {h1:2}/30 hit@3 {h3:2}/30  en {res['en'][1]}/12 bn {res['bn'][1]}/10 mx {res['mixed'][1]}/8  chars/q {chars/30:.0f} embed {te:.2f}s")
