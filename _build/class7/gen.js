const pptxgen = require('pptxgenjs');
const p = new pptxgen();
p.layout = 'LAYOUT_WIDE';
p.author = 'Tahmid Rahman'; p.company = 'AI with Tahmid';
p.title = 'AI Engineering MasterClass - Class 7: Embeddings, Semantic Search and Vector Databases';

const NAVY='0E2233', NAVY2='16344C', DEEP='0A1825', BLUE='2F7BBC', BLUED='1E5C93',
      LB='7CB6E4', BG='FBFBF8', TINT='EAF2FA', INK='1C2B36', MU='5D7084',
      AM='C77A17', AML='E8B567', AMT='FDF4E5', LINE='D9E2EA', DMU='9DBBD3', W='FFFFFF',
      CARD='16293B', FMU='5C7A94', SOFT='C6D6E4', GREEN='A8D5A8';
const FT='Arial', MONO='Courier New', BN='Nirmala UI';
const M=0.65, CW=12.03, N=23;

function dark(t,e){const s=p.addSlide();s.background={color:NAVY};
  if(e)s.addText(e,{x:M,y:0.5,w:CW,h:0.28,fontFace:FT,fontSize:11,bold:true,charSpacing:3,color:BLUE,isTextBox:true,margin:0});
  s.addText(t,{x:M,y:e?0.82:0.6,w:CW,h:0.7,fontFace:FT,fontSize:28,bold:true,color:W,isTextBox:true,margin:0});return s;}
function light(t,e){const s=p.addSlide();s.background={color:BG};
  if(e)s.addText(e,{x:M,y:0.5,w:CW,h:0.28,fontFace:FT,fontSize:11,bold:true,charSpacing:3,color:BLUE,isTextBox:true,margin:0});
  s.addText(t,{x:M,y:e?0.82:0.6,w:CW,h:0.7,fontFace:FT,fontSize:28,bold:true,color:NAVY,isTextBox:true,margin:0});return s;}
function foot(s,n,d){s.addText('AI Engineering MasterClass  ·  Class 7',{x:M,y:6.92,w:7,h:0.28,fontFace:FT,fontSize:10,color:d?FMU:MU,isTextBox:true,margin:0});
  s.addText(n+' / '+N,{x:11.5,y:6.92,w:1.18,h:0.28,fontFace:FT,fontSize:10,color:d?FMU:MU,align:'right',isTextBox:true,margin:0});}
function card(s,x,y,w,h,f,b){s.addShape(p.ShapeType.roundRect,{x,y,w,h,fill:{color:f},line:{color:b,width:1},rectRadius:0.08});}
function tx(s,t,o){s.addText(t,Object.assign({fontFace:FT,isTextBox:true,margin:0,valign:'top'},o));}
function code(s,t,x,y,w,h,fs){card(s,x,y,w,h,DEEP,NAVY2);tx(s,t,{x:x+0.3,y:y+0.2,w:w-0.5,h:h-0.3,fontFace:MONO,fontSize:fs||12.5,color:GREEN,lineSpacing:(fs||12.5)*1.45});}
let s;
const R=require('../../Class-7/class7_results.json');
const CH=R.chunking, MD=R.models, IX=R.indexes;
const f3=x=>x.toFixed(3), pct=(a,b)=>Math.round(100*a/b);

/* 1 TITLE */
s=p.addSlide(); s.background={color:NAVY};
s.addImage({path:'logo.png',x:M,y:0.6,w:0.85,h:0.76});
tx(s,'AI ENGINEERING MASTERCLASS  ·  CLASS 7 OF 20  ·  MODULE 2: YOUR DATA',{x:M,y:2.0,w:CW,h:0.3,fontSize:13,bold:true,charSpacing:3,color:LB});
tx(s,'Embeddings, Semantic Search\n& Vector Databases',{x:M,y:2.5,w:11.6,h:1.9,fontSize:40,bold:true,color:W,lineSpacing:50});
tx(s,'Search by meaning, built from scratch in NumPy, then on a real database. Measured in English, Bangla and Banglish.',{x:M,y:4.6,w:10.8,h:0.8,fontSize:16,color:'BBD3E6',lineSpacing:24});
tx(s,'Tahmid Rahman  ·  AI Lead Engineer & Consultant  ·  aiwithtahmid.com',{x:M,y:6.8,w:CW,h:0.35,fontSize:12,color:DMU});
s.addNotes('No API key today. Everything runs on the laptop. Remind students to have downloaded the two main models before class.');

/* 2 WHERE WE ARE */
s=light('Module 2 starts: your own data','WHERE WE ARE');
[['Class 3','You turned text into numbers. The English model failed on Bangla.'],['Classes 4 to 6','You controlled the model, managed context, and learned to measure.'],['Class 7 (today)','Find the right piece of your data, by meaning, at scale.'],['Class 8','Hand what you found to the model: RAG, with citations. Project 2.']]
.forEach(([t,d],i)=>{const x=M+i*3.03;card(s,x,1.8,2.82,2.0,i===2?TINT:W,i===2?BLUE:LINE);
  tx(s,t,{x:x+0.25,y:1.97,w:2.4,h:0.35,fontSize:15,bold:true,color:i===2?BLUED:NAVY});
  tx(s,d,{x:x+0.25,y:2.42,w:2.4,h:1.3,fontSize:13,color:INK,lineSpacing:18});});
card(s,M,4.1,CW,1.25,NAVY,NAVY);
tx(s,'A RAG system is only as good as what it retrieves. If the right paragraph never comes back, no model, however large, can answer correctly.',{x:M+0.35,y:4.27,w:11.3,h:0.95,fontSize:16,bold:true,color:W,lineSpacing:23});
tx(s,'Today has no API calls at all. Every number in this deck comes from the Class 7 notebook, run on '+R.date+', on a laptop CPU.',{x:M,y:5.7,w:CW,h:0.6,fontSize:13.5,italic:true,color:MU,lineSpacing:19});
foot(s,2,false);
s.addNotes('Frame the whole of Module 2: retrieval first, generation second. Class 8 depends on today.');

/* 3 AGENDA */
s=dark('Today, in ninety minutes','AGENDA');
[['0:00','Meaning as numbers: cosine similarity by hand','10 min',false],
 ['0:10','A vector store in under forty lines, and its first trap','12 min',false],
 ['0:22','Chunking: the biggest quality lever, measured','15 min',true],
 ['0:37','Choosing an embedding model, and reading the misses','13 min',false],
 ['0:50','Indexes at scale: flat, IVF, HNSW, quantised','12 min',false],
 ['1:02','A real vector database, filters, and how to choose','13 min',false],
 ['1:15','Open Q and A','15 min',false]]
.forEach(([t,l,d,b],i)=>{const y=1.75+i*0.66;
  tx(s,t,{x:M,y,w:1.0,h:0.4,fontFace:MONO,fontSize:15,bold:true,color:LB});
  tx(s,l,{x:M+1.25,y,w:9.0,h:0.4,fontSize:17,bold:b,color:b?W:'D7E4EF'});
  tx(s,d,{x:10.6,y,w:2.08,h:0.4,fontSize:13,color:DMU,align:'right'});});
tx(s,'If you only remember one section, make it chunking.',{x:M,y:6.5,w:11.6,h:0.35,fontSize:13,italic:true,color:DMU});
foot(s,3,true);

/* 4 WHY */
s=light('Keyword search finds words. Customers use different words.','WHY SEMANTIC SEARCH');
[[M,'Keyword search','Question: "How do I reset my password?"\n\nThe help article says "I forgot my login password". Apart from "password", the words are different. A Bangla question shares no words at all.',AM,AMT],
 [6.95,'Semantic search','Turn every text into an embedding: a list of numbers where similar meaning gives similar numbers.\n\nThen search for the nearest numbers, whatever the words.',BLUE,TINT]]
.forEach(([x,t,d,c,f])=>{card(s,x,1.8,5.73,3.2,f,c);
  tx(s,t,{x:x+0.35,y:1.98,w:5,h:0.45,fontSize:19,bold:true,color:c===AM?AM:BLUED});
  tx(s,d,{x:x+0.35,y:2.6,w:5.05,h:2.3,fontSize:14,color:INK,lineSpacing:20});});
card(s,M,5.3,CW,1.15,NAVY,NAVY);
tx(s,'Class 9 brings keyword search back and combines both. Today is about doing meaning-based search properly.',{x:M+0.35,y:5.47,w:11.3,h:0.85,fontSize:15.5,color:W,lineSpacing:22});
foot(s,4,false);

/* 5 COSINE */
s=dark('Cosine similarity, by hand','STEP 1');
code(s,'"refund"      [2, 1, 0]\n"money back"  [3, 1, 1]\n"cricket"     [0, 0, 4]\n\ndot product   2×3 + 1×1 + 0×1 = 7\nlength a      √5  = 2.236\nlength b      √11 = 3.317\n\ncosine        7 ÷ (2.236 × 3.317) = 0.944',M,1.75,6.6,4.4,14);
[['1 = same direction','Same meaning. 0 = unrelated. "refund" vs "cricket" scores exactly 0.'],
 ['The trick every database uses','Scale every vector to length 1 when you store it. Then cosine is just a dot product: very fast.'],
 ['Real models','Same maths, more numbers. Today\'s model makes 256 numbers per text.']]
.forEach(([t,d],i)=>{const y=1.75+i*1.5;card(s,7.55,y,5.13,1.35,CARD,NAVY2);
  tx(s,t,{x:7.85,y:y+0.15,w:4.6,h:0.35,fontSize:15,bold:true,color:LB});
  tx(s,d,{x:7.85,y:y+0.55,w:4.65,h:0.75,fontSize:13,color:SOFT,lineSpacing:18});});
foot(s,5,true);
s.addNotes('Do the arithmetic on the board. Ask the room for refund vs cricket before revealing 0.');

/* 6 CLASS 3 FIXED */
s=light('The Class 3 failure, fixed','STEP 2');
tx(s,'Question in Bangla: "আমি আমার পাসওয়ার্ড ভুলে গেছি" (I forgot my password). Documents in English.',{x:M,y:1.7,w:CW,h:0.4,fontSize:14.5,color:INK,fontFace:BN});
[[M,'English model (Class 3)','potion-base-8M, 30 MB',[['0.06','What time does the shop open?'],['-0.01','The cricket match was exciting'],['-0.04','I forgot my login password'],['-0.04','Can I change my account password?']],AM,AMT],
 [6.95,'Multilingual model','potion-multilingual-128M, 512 MB',[['0.60','I forgot my login password'],['0.38','Can I change my account password?'],['0.05','What time does the shop open?'],['-0.09','The cricket match was exciting']],BLUE,TINT]]
.forEach(([x,t,sub,rows,c,f])=>{card(s,x,2.3,5.73,3.0,f,c);
  tx(s,t,{x:x+0.35,y:2.45,w:5,h:0.4,fontSize:17,bold:true,color:c===AM?AM:BLUED});
  tx(s,sub,{x:x+0.35,y:2.85,w:5,h:0.3,fontSize:12,color:MU});
  rows.forEach(([sc,d],j)=>{tx(s,sc,{x:x+0.35,y:3.3+j*0.45,w:0.8,h:0.35,fontFace:MONO,fontSize:14,bold:true,color:c===AM?AM:BLUED,align:'right'});
    tx(s,d,{x:x+1.35,y:3.3+j*0.45,w:4.2,h:0.35,fontSize:13.5,color:INK});});});
card(s,M,5.55,CW,0.9,NAVY,NAVY);
tx(s,'Cross-lingual search: a Bangla question finds an English answer. The model was distilled from bge-m3 and trained on 101 languages, Bangla included.',{x:M+0.35,y:5.68,w:11.3,h:0.7,fontSize:14,color:W,lineSpacing:20});
foot(s,6,false);
s.addNotes('Same documents and question as Class 3 Step 4. The only change is the model.');

/* 7 DATA */
s=dark('The test bed: a real help centre','STEP 3');
[['11 articles','ShopBD, the shop from Classes 4 to 6. 7 English, 4 Bangla. Each has metadata: language, category, status, date.'],
 ['1 trap','returns_2025 is the old policy, archived: 30 days to return electronics. The current policy says 7.'],
 ['30 questions','12 English, 10 Bangla, 8 Banglish. Each comes with the exact sentence that answers it.']]
.forEach(([t,d],i)=>{const x=M+i*4.14;card(s,x,1.8,3.74,2.3,CARD,i===1?AM:NAVY2);
  tx(s,t,{x:x+0.3,y:1.97,w:3.2,h:0.45,fontSize:20,bold:true,color:i===1?AML:LB});
  tx(s,d,{x:x+0.3,y:2.5,w:3.2,h:1.5,fontSize:13,color:SOFT,lineSpacing:18});});
card(s,M,4.4,CW,2.05,NAVY2,BLUE);
tx(s,'How we score today',{x:M+0.35,y:4.57,w:6,h:0.35,fontSize:15,bold:true,color:LB});
tx(s,'A search hits if the answer sentence is inside one of the chunks it returns.\nhit@1: the answer was in the first chunk.   hit@3: somewhere in the top three.\nClass 8 turns this into proper retrieval metrics: recall@k, MRR and hit rate.',{x:M+0.35,y:5.0,w:11.3,h:1.35,fontSize:14,color:W,lineSpacing:21});
foot(s,7,true);
s.addNotes('Writing the evidence sentence for each question is what makes measurement automatic. Students do the same for Project 2.');

/* 8 STORE */
s=dark('A vector store in under forty lines','STEP 4');
code(s,'def search(self, query, k=3, where=None):\n    scores = self.vectors @ self.embed_fn([query])[0]\n    if where:   # metadata filter\n        keep = np.array([all(m.get(f) == v\n                 for f, v in where.items())\n                 for m in self.metas])\n        scores = np.where(keep, scores, -np.inf)\n    top = np.argsort(-scores)[:k]\n    return [(scores[i], self.texts[i], self.metas[i])\n            for i in top]',M,1.75,7.4,4.3,13);
[['Store','add(): embed the texts, stack the rows, keep text and metadata alongside.'],
 ['Search and filter','One matrix multiplication scores every chunk at once.'],
 ['Save and load','np.save for the vectors, JSON for the text and metadata.']]
.forEach(([t,d],i)=>{const y=1.75+i*1.45;card(s,8.35,y,4.33,1.3,CARD,NAVY2);
  tx(s,t,{x:8.65,y:y+0.15,w:3.8,h:0.35,fontSize:15,bold:true,color:LB});
  tx(s,d,{x:8.65,y:y+0.55,w:3.85,h:0.7,fontSize:12.5,color:SOFT,lineSpacing:17});});
tx(s,'There is no magic in a vector database. Only speed, persistence and convenience.',{x:M,y:6.25,w:11.6,h:0.4,fontSize:14,italic:true,color:DMU});
foot(s,8,true);

/* 9 TRAP */
s=light('Its first answer was the old policy','STEP 4');
tx(s,'"How many days do I have to return a phone?"',{x:M,y:1.7,w:CW,h:0.4,fontSize:16,bold:true,color:INK});
[[M,'No filter',[['0.57','returns_2025 (archived): 30 days',true],['0.53','returns (current): 7 days',false],['0.51','account: changing your phone number',false]],AM,AMT],
 [6.95,'where status = "current"',[['0.53','returns (current): 7 days',false],['0.51','account: changing your phone number',false],['0.46','refunds: when the refund starts',false]],BLUE,TINT]]
.forEach(([x,t,rows,c,f])=>{card(s,x,2.25,5.73,2.5,f,c);
  tx(s,t,{x:x+0.35,y:2.4,w:5,h:0.4,fontFace:c===BLUE?MONO:FT,fontSize:16,bold:true,color:c===AM?AM:BLUED});
  rows.forEach(([sc,d,bad],j)=>{tx(s,sc,{x:x+0.35,y:3.0+j*0.5,w:0.7,h:0.35,fontFace:MONO,fontSize:14,bold:true,color:bad?AM:BLUED});
    tx(s,d,{x:x+1.15,y:3.0+j*0.5,w:4.4,h:0.35,fontSize:13.5,bold:bad,color:INK});});});
card(s,M,5.0,CW,1.45,NAVY,NAVY);
tx(s,'Search did its job: the old policy means the same thing as the question. Embeddings measure meaning, not truth or freshness. The fix is not a better model. It is metadata.',{x:M+0.35,y:5.17,w:11.3,h:1.1,fontSize:15.5,bold:true,color:W,lineSpacing:22});
foot(s,9,false);
s.addNotes('This is the Class 5 stale-context problem, now inside retrieval. Ask: what would a support bot have told the customer?');

/* 10 SECTION */
s=p.addSlide(); s.background={color:BLUED};
tx(s,'STEP 5',{x:M,y:1.9,w:CW,h:0.3,fontSize:13,bold:true,charSpacing:3,color:LB});
tx(s,'Chunking',{x:M,y:2.4,w:11.4,h:1.0,fontSize:42,bold:true,color:W});
tx(s,'Before anything is embedded, documents are cut into pieces. Where you cut decides what can ever be found.',{x:M,y:3.7,w:11.0,h:1.4,fontSize:19,color:'C9E0F2',lineSpacing:27});

/* 11 STRATEGIES */
s=light('Three ways to cut the same articles','STEP 5');
[['fixed 250','Every 250 characters, wherever that lands.'],['fixed 250, overlap 50','Every 250 characters, each chunk repeating the last 50 of the one before.'],['by section','At the ## headings, with the article title and heading in front.']]
.forEach(([t,d],i)=>{const x=M+i*4.14;card(s,x,1.8,3.74,1.6,i===2?TINT:W,i===2?BLUE:LINE);
  tx(s,t,{x:x+0.3,y:1.95,w:3.2,h:0.35,fontFace:MONO,fontSize:15,bold:true,color:i===2?BLUED:NAVY});
  tx(s,d,{x:x+0.3,y:2.4,w:3.2,h:0.9,fontSize:13,color:MU,lineSpacing:18});});
code(s,'|... ## How long it takes to reach you b|\n|Kash and Nagad refunds arrive within 3 working days ...\n ... If you paid cash on delivery, we cannot gi|\n|ve cash back. We send the refund to a bKash ...',M,3.65,CW,1.6,13);
tx(s,'What "fixed 250" did to the refunds article: cut mid-word, and the heading is left in the previous chunk.',{x:M,y:5.4,w:CW,h:0.35,fontSize:13.5,color:MU});
card(s,M,5.85,CW,0.65,AMT,AM);
tx(s,'Answers cut in half, so no chunk holds the whole sentence:   fixed 250: '+R.broken['fixed 250']+' of 30     overlap: '+R.broken['fixed 250, overlap 50']+'     by section: '+R.broken['by section'],{x:M+0.35,y:5.99,w:11.3,h:0.4,fontSize:14,bold:true,color:AM});
foot(s,11,false);
s.addNotes('Our sections average about 220 characters, so all three strategies make chunks of almost the same size. The difference is where the cuts fall.');

/* 12 CHUNK RESULTS */
s=light('Same model, same size, different cuts','STEP 5');
const cn=Object.keys(CH);
s.addChart(p.ChartType.bar,[{name:'hit@1',labels:cn,values:cn.map(n=>CH[n].hit1)},{name:'hit@3',labels:cn,values:cn.map(n=>CH[n].hit3)}],
 {x:M,y:1.7,w:7.0,h:4.7,barDir:'col',barGrouping:'clustered',chartColors:['7FA7C9','1F5F99'],valAxisMaxVal:30,valAxisMinVal:0,valAxisMajorUnit:5,
  showValue:true,dataLabelFontSize:12,dataLabelColor:INK,catAxisLabelFontSize:12,valAxisLabelFontSize:11,showLegend:true,legendPos:'b',legendFontSize:12,
  valAxisTitle:'questions answered (of 30)',showValAxisTitle:true,valAxisTitleFontSize:11,catAxisLabelColor:INK,valGridLine:{color:'E3E9EF',size:0.5}});
const bs=CH['by section'], fx=CH['fixed 250'];
card(s,8.0,1.75,4.68,2.35,TINT,BLUE);
tx(s,'By section wins',{x:8.3,y:1.9,w:4.1,h:0.35,fontSize:16,bold:true,color:BLUED});
tx(s,'hit@1: '+bs.hit1+' vs '+fx.hit1+' for fixed\nhit@3: '+bs.hit3+' vs '+fx.hit3+'\nText sent on per question: '+bs.chars+' vs '+fx.chars+' characters',{x:8.3,y:2.35,w:4.2,h:1.6,fontSize:14,color:INK,lineSpacing:22});
card(s,8.0,4.3,4.68,2.15,AMT,AM);
tx(s,'Sample size (Class 6)',{x:8.3,y:4.45,w:4.1,h:0.35,fontSize:15,bold:true,color:AM});
tx(s,'30 questions: a gap of one or two is noise. This gap is bigger. On your own data, measure; do not assume.',{x:8.3,y:4.88,w:4.15,h:1.5,fontSize:13.5,color:INK,lineSpacing:19});
foot(s,12,false);
s.addNotes('Overlap rescues the answers that fixed-size chunking cut in half, at the cost of more chunks to store and embed.');

/* 13 MODELS */
s=light('Choosing an embedding model','STEP 6');
const mn=Object.keys(MD), langs=[['en','English',12],['bn','Bangla',10],['mixed','Banglish',8]];
s.addChart(p.ChartType.bar,mn.map(n=>({name:n,labels:langs.map(l=>l[1]+' ('+l[2]+')'),values:langs.map(l=>pct(MD[n].by_lang[l[0]][0],l[2]))})),
 {x:M,y:1.7,w:7.0,h:4.7,barDir:'col',barGrouping:'clustered',chartColors:['B9C7D4','1F5F99','E0A040'],valAxisMaxVal:100,valAxisMinVal:0,valAxisMajorUnit:20,
  showValue:true,dataLabelFontSize:10,dataLabelColor:INK,dataLabelFormatCode:'0"%"',catAxisLabelFontSize:12,valAxisLabelFontSize:11,showLegend:true,legendPos:'b',legendFontSize:11,
  valAxisTitle:'hit@3, % of questions',showValAxisTitle:true,valAxisTitleFontSize:11,catAxisLabelColor:INK,valGridLine:{color:'E3E9EF',size:0.5}});
const sm=MD['Multilingual static (128M)'], ml=MD['Multilingual MiniLM'], en8=MD['English static (8M)'];
s.addTable([
  [{text:'model',options:{bold:true,color:W,fill:{color:BLUED}}},{text:'hit@3',options:{bold:true,color:W,fill:{color:BLUED},align:'center'}},{text:'embed 48 chunks',options:{bold:true,color:W,fill:{color:BLUED},align:'center'}}],
  ['English static, 30 MB',{text:en8.hit3+'/30',options:{align:'center'}},{text:en8.embed_ms+' ms',options:{align:'center'}}],
  [{text:'Multilingual static, 512 MB',options:{bold:true}},{text:sm.hit3+'/30',options:{align:'center',bold:true}},{text:sm.embed_ms+' ms',options:{align:'center',bold:true}}],
  ['Multilingual MiniLM, 220 MB',{text:ml.hit3+'/30',options:{align:'center'}},{text:Math.round(ml.embed_ms)+' ms',options:{align:'center'}}]
],{x:8.0,y:1.75,w:4.68,colW:[2.38,0.9,1.4],fontFace:FT,fontSize:12,color:INK,fill:{color:W},border:{type:'solid',color:LINE,pt:1},rowH:0.45,valign:'middle',margin:[3,6,3,6]});
card(s,8.0,4.0,4.68,2.45,TINT,BLUE);
tx(s,'What to take from it',{x:8.3,y:4.12,w:4.1,h:0.35,fontSize:15,bold:true,color:BLUED});
tx(s,'Language support decides first. "Transformer" did not mean better here: the static model won and was about '+Math.round(ml.embed_ms/sm.embed_ms)+' times faster. Another corpus could flip it, so test on yours.',{x:8.3,y:4.52,w:4.15,h:1.85,fontSize:13,color:INK,lineSpacing:18});
foot(s,13,false);
s.addNotes('Static models look up one stored vector per token and average them. Transformers read the whole sentence. Timings are from one laptop CPU and will differ on yours; the ratio is what matters.');

/* 14 MISSES */
s=dark('Read the misses','STEP 7');
tx(s,'Best setup (multilingual static, by section) still misses '+R.misses.length+' of 30 in its top three.',{x:M,y:1.7,w:CW,h:0.35,fontSize:14,italic:true,color:DMU});
const MS={Q20:'কার্ডে পেমেন্ট করলে রিফান্ড আসতে কত দিন লাগে?',Q23:'order cancel korte chai, ekhono ship hoy nai',Q27:'parcel late hocche, kobe complain korbo?'};
const MW={Q20:'answer only exists in English (refunds); search returned Bangla articles',Q23:'answer is in Bangla script; search returned English refunds and delivery',Q27:'answer is in Bangla script; search returned English returns and delivery'};
R.misses.forEach((m,i)=>{const y=2.2+i*0.95;card(s,M,y,CW,0.82,CARD,m.lang==='mixed'?AM:NAVY2);
  tx(s,m.id,{x:M+0.25,y:y+0.22,w:0.8,h:0.35,fontFace:MONO,fontSize:14,bold:true,color:LB});
  tx(s,m.question,{x:M+1.15,y:y+0.1,w:6.2,h:0.35,fontSize:13.5,color:W,fontFace:m.lang==='bn'?BN:FT});
  tx(s,MW[m.id]||'',{x:M+1.15,y:y+0.45,w:10.6,h:0.3,fontSize:11.5,color:m.lang==='mixed'?AML:SOFT});});
[['Banglish question, Bangla answer','Romanised Bangla shares no script with Bangla text. To the model they are strangers.'],['Bangla question, English answer','Cross-lingual works, but a Bangla question is pulled towards Bangla articles.']]
.forEach(([t,d],i)=>{const x=M+i*6.3;tx(s,t,{x,y:5.2,w:5.7,h:0.35,fontSize:15,bold:true,color:LB});
  tx(s,d,{x,y:5.6,w:5.7,h:0.8,fontSize:13,color:SOFT,lineSpacing:18});});
foot(s,14,true);
s.addNotes('Neither category is fixed by a bigger index or another database. Fixes come in Class 9: rewriting or translating the question, and hybrid search.');

/* 15 INDEXES EXPLAINED */
s=light('Four ways to find the nearest vectors','STEP 8');
[['Flat','Compare with every vector. Exact. Cost grows with every vector you add.','what our NumPy store does'],
 ['IVF','Group vectors into lists. Search only the nearest few lists.','dial: nprobe, lists searched'],
 ['HNSW','A graph of neighbours. Walk it towards the answer.','dial: efSearch, how wide you look'],
 ['Quantised','Store each number in fewer bits. Smaller, slightly less accurate.','8-bit, or product quantisation']]
.forEach(([t,d,k],i)=>{const x=M+i*3.03;card(s,x,1.8,2.82,3.0,i===2?TINT:W,i===2?BLUE:LINE);
  tx(s,t,{x:x+0.25,y:1.97,w:2.4,h:0.45,fontSize:20,bold:true,color:i===2?BLUED:NAVY});
  tx(s,d,{x:x+0.25,y:2.55,w:2.4,h:1.4,fontSize:13.5,color:INK,lineSpacing:19});
  tx(s,k,{x:x+0.25,y:4.1,w:2.4,h:0.55,fontSize:12,italic:true,color:MU,lineSpacing:16});});
card(s,M,5.1,CW,1.35,NAVY,NAVY);
tx(s,'The test: 100,000 real 256-number vectors taken from the multilingual model\'s own vocabulary table, 500 test questions, one CPU thread. Recall@10 = of the true 10 nearest, how many were found.',{x:M+0.35,y:5.25,w:11.3,h:1.1,fontSize:14,color:W,lineSpacing:20});
foot(s,15,false);
s.addNotes('Real vectors avoid downloading a big dataset. HNSW is the default index in Qdrant and pgvector.');

/* 16 INDEX RESULTS */
s=dark('100,000 vectors: speed against accuracy','STEP 8');
const hdr=['index','setting','recall@10','ms per query','memory MB'].map((t,i)=>({text:t,options:{bold:true,color:W,fill:{color:BLUED},align:i>1?'center':'left'}}));
s.addTable([hdr].concat(IX.map(r=>{const hl=r.index.startsWith('HNSW')&&r.setting==='efSearch 64', bad=r.recall<0.7;
  return [{text:r.index,options:{bold:true,color:W}},{text:r.setting,options:{color:SOFT}},{text:f3(r.recall),options:{align:'center',bold:true,color:bad?AML:(hl?GREEN:LB)}},{text:r.ms.toFixed(3),options:{align:'center',color:SOFT}},{text:r.mb.toFixed(1),options:{align:'center',color:SOFT}}];})),
 {x:M,y:1.7,w:8.1,colW:[2.8,1.45,1.3,1.35,1.2],fontFace:FT,fontSize:12,fill:{color:CARD},border:{type:'solid',color:NAVY2,pt:1},rowH:0.43,valign:'middle',margin:[3,8,3,8]});
const fl=IX[0], h64=IX.find(r=>r.setting==='efSearch 64'), sq=IX.find(r=>r.index.startsWith('Scalar')), pq=IX.find(r=>r.index.startsWith('Product'));
[['Flat is still fast','Exact, at '+fl.ms.toFixed(2)+' ms per query. Most projects in this course never need more.'],
 ['HNSW: the usual choice','recall '+f3(h64.recall)+' at '+h64.ms.toFixed(2)+' ms, but more memory than flat ('+h64.mb.toFixed(0)+' vs '+fl.mb.toFixed(0)+' MB).'],
 ['Quantise for memory','8-bit: a quarter of the memory, recall '+f3(sq.recall)+', and slower here. 32-byte PQ: recall '+f3(pq.recall)+'.']]
.forEach(([t,d],i)=>{const y=1.7+i*1.55;card(s,9.0,y,3.68,1.4,CARD,i===2?AM:NAVY2);
  tx(s,t,{x:9.25,y:y+0.12,w:3.2,h:0.35,fontSize:14.5,bold:true,color:i===2?AML:LB});
  tx(s,d,{x:9.25,y:y+0.5,w:3.25,h:0.85,fontSize:12,color:SOFT,lineSpacing:16});});
foot(s,16,true);
s.addNotes('Timings come from one laptop and will differ on yours. Recall numbers are the same on every machine.');

/* 17 WHEN */
s=light('When does the index start to matter?','STEP 8');
s.addTable([
  [{text:'vectors',options:{bold:true,color:W,fill:{color:BLUED}}},{text:'256 numbers each',options:{bold:true,color:W,fill:{color:BLUED},align:'center'}},{text:'1,024 numbers each',options:{bold:true,color:W,fill:{color:BLUED},align:'center'}}],
  ['100,000',{text:'0.10 GB',options:{align:'center'}},{text:'0.41 GB',options:{align:'center'}}],
  ['1,000,000',{text:'1.02 GB',options:{align:'center'}},{text:'4.10 GB',options:{align:'center'}}],
  ['10,000,000',{text:'10.24 GB',options:{align:'center'}},{text:'40.96 GB',options:{align:'center'}}]
],{x:M,y:1.8,w:6.6,colW:[2.0,2.3,2.3],fontFace:FT,fontSize:15,color:INK,fill:{color:W},border:{type:'solid',color:LINE,pt:1},rowH:0.6,valign:'middle',margin:[4,10,4,10]});
tx(s,'Memory for a flat index = vectors × numbers × 4 bytes',{x:M,y:4.4,w:6.6,h:0.35,fontSize:13,italic:true,color:MU});
card(s,7.6,1.8,5.08,2.9,TINT,BLUE);
tx(s,'A rule of thumb',{x:7.9,y:1.95,w:4.5,h:0.35,fontSize:16,bold:true,color:BLUED});
tx(s,'Thousands of chunks: flat, in memory.\nHundreds of thousands: flat still works; HNSW if latency matters.\nMillions: HNSW, and quantise when memory runs out.',{x:7.9,y:2.4,w:4.55,h:2.2,fontSize:14,color:INK,lineSpacing:22});
card(s,M,5.0,CW,1.45,NAVY,NAVY);
tx(s,'A typical student project (a few hundred documents) makes a few thousand chunks. Spend your effort on chunking and the embedding model, not on index tuning.',{x:M+0.35,y:5.17,w:11.3,h:1.1,fontSize:15.5,bold:true,color:W,lineSpacing:22});
foot(s,17,false);

/* 18 QDRANT */
s=dark('A real vector database: Qdrant','STEP 9');
code(s,'from qdrant_client import QdrantClient, models\n\nclient = QdrantClient(path="qdrant_db")\n# server: QdrantClient(url="http://localhost:6333")\n\nclient.create_collection("helpcentre",\n    vectors_config=models.VectorParams(\n        size=256, distance=models.Distance.COSINE))\nclient.upsert("helpcentre", points=points)\nclient.query_points("helpcentre", query=vec,\n    query_filter=flt, limit=3)',M,1.75,7.4,4.4,12.5);
[['What a database adds','Data that survives restarts, fast filtered search, updates and deletes, an index that scales, one server for many apps.'],
 ['Local mode','The full client, storing in a folder. No server to install.'],
 ['Free in the cloud','Qdrant Cloud free cluster: 1 GB RAM, no credit card. Suspended after a week idle.']]
.forEach(([t,d],i)=>{const y=1.75+i*1.5;card(s,8.35,y,4.33,1.35,CARD,NAVY2);
  tx(s,t,{x:8.65,y:y+0.13,w:3.8,h:0.35,fontSize:14.5,bold:true,color:LB});
  tx(s,d,{x:8.65,y:y+0.5,w:3.85,h:0.85,fontSize:12,color:SOFT,lineSpacing:16});});
foot(s,18,true);
s.addNotes('Same results as the NumPy store on the archived-policy question, and the same filter fixes it. One line changes to move from laptop to server.');

/* 19 FILTERS */
s=light('What filters can and cannot do','STEP 9');
card(s,M,1.8,5.73,2.7,TINT,BLUE);
tx(s,'Can: enforce facts you are sure of',{x:M+0.35,y:1.95,w:5.1,h:0.4,fontSize:16,bold:true,color:BLUED});
tx(s,'status = current removed the archived policy.\n\nAlso good: product, customer, permissions, date. A filter is a hard rule: only matching chunks can come back.',{x:M+0.35,y:2.45,w:5.05,h:1.95,fontSize:13.5,color:INK,lineSpacing:19});
card(s,6.95,1.8,5.73,2.7,AMT,AM);
tx(s,'Cannot: fix a model that does not understand',{x:7.3,y:1.95,w:5.1,h:0.4,fontSize:16,bold:true,color:AM});
tx(s,'Q27 (Banglish), filtered to Bangla articles: still wrong. Top scores fell to about 0.1, close to unrelated.\n\nA filter only chooses among candidates. It also hides answers: lang = bn makes Q20 impossible.',{x:7.3,y:2.45,w:5.05,h:1.95,fontSize:13.5,color:INK,lineSpacing:19});
card(s,M,4.75,CW,1.7,NAVY,NAVY);
tx(s,'A trap to know about',{x:M+0.35,y:4.9,w:6,h:0.35,fontSize:15,bold:true,color:LB});
tx(s,'pgvector\'s README: with approximate indexes, filtering is applied after the index scan, so a strict filter can return fewer rows than you asked for. Version 0.8 added iterative scans to help. Whatever you use, test filters on real data.',{x:M+0.35,y:5.3,w:11.3,h:1.05,fontSize:13.5,color:W,lineSpacing:19});
foot(s,19,false);
s.addNotes('Be honest that the language filter experiment failed. It is the most useful result on this slide.');

/* 20 CHOOSE */
s=dark('How to choose','STEP 10');
s.addTable([
  ['','what it is','choose it when','watch out for'].map(t=>({text:t,options:{bold:true,color:W,fill:{color:BLUED}}})),
  ...[['NumPy / flat','an array in memory','under ~100k chunks, learning','no persistence or filters unless you add them'],
      ['FAISS','index library (Meta)','raw speed, control over the index','not a database: no metadata store'],
      ['Chroma','embedded database','quick local apps, notebooks','check how it scales for your data'],
      ['Qdrant','vector database (Rust)','filters matter; one API, laptop to production','another service to run'],
      ['pgvector','Postgres extension','you already use Postgres','filtered approximate search needs tuning']]
   .map(r=>r.map((t,i)=>({text:t,options:{color:i===0?W:SOFT,bold:i===0}})))
],{x:M,y:1.75,w:CW,colW:[1.9,2.6,3.9,3.63],fontFace:FT,fontSize:13,fill:{color:CARD},border:{type:'solid',color:NAVY2,pt:1},rowH:0.62,valign:'middle',margin:[4,10,4,10]});
tx(s,'Start with whatever keeps your data in one place. Chunks and the embedding model matter far more than the database brand.',{x:M,y:5.85,w:11.6,h:0.7,fontSize:15,bold:true,color:AML,lineSpacing:21});
foot(s,20,true);

/* 21 RULES */
s=dark('Seven rules for retrieval','SUMMARY');
[['Measure with evidence sentences','Every test question carries the sentence that answers it'],
 ['Chunk at the document\'s structure','Keep the heading with the text it describes'],
 ['Choose the model on your languages','Test Bangla and Banglish, not only English'],
 ['Use metadata for facts','Status, date, owner: filters, not embeddings'],
 ['Read your misses','Know what retrieval cannot find before you build on it'],
 ['Start flat','Reach for HNSW and quantisation when size demands it'],
 ['Keep data in one place','The database brand matters least']]
.forEach(([t,d],i)=>{const y=1.72+i*0.7;
  s.addShape(p.ShapeType.roundRect,{x:M,y,w:0.48,h:0.48,fill:{color:BLUE},line:{color:BLUE},rectRadius:0.1});
  tx(s,String(i+1),{x:M,y:y+0.08,w:0.48,h:0.33,fontSize:15,bold:true,color:W,align:'center'});
  tx(s,t,{x:M+0.75,y:y+0.07,w:4.6,h:0.35,fontSize:15,bold:true,color:W});
  tx(s,d,{x:M+5.5,y:y+0.09,w:6.5,h:0.35,fontSize:13.5,color:SOFT});});
foot(s,21,true);

/* 22 CLOSE */
s=p.addSlide(); s.background={color:NAVY};
s.addImage({path:'logo.png',x:M,y:0.55,w:0.72,h:0.65});
tx(s,'BEFORE THE NEXT CLASS',{x:M,y:1.6,w:CW,h:0.3,fontSize:12,bold:true,charSpacing:3,color:BLUE});
tx(s,'Choose your Project 2 corpus',{x:M,y:2.0,w:CW,h:0.6,fontSize:32,bold:true,color:W});
card(s,M,2.8,CW,1.6,CARD,BLUE);
tx(s,'At least 10 real documents you are allowed to use, in English, Bangla or both. Write 20 questions, each with the exact sentence that answers it, in the format of questions.jsonl. That file becomes your retrieval scorecard.',{x:M+0.4,y:3.0,w:11.2,h:1.3,fontSize:16.5,color:W,lineSpacing:25});
[[M,'Next class','Class 8: RAG end to end, and how to measure it. Project 2: a RAG system that cites its sources, with a retrieval scorecard.'],
 [6.95,'The one thing to remember','Where you cut your documents decides what can ever be found. Measure it.']]
.forEach(([x,t,d])=>{tx(s,t,{x,y:4.7,w:5.7,h:0.35,fontSize:14,bold:true,color:LB});
  tx(s,d,{x,y:5.1,w:5.7,h:1.3,fontSize:15.5,color:SOFT,lineSpacing:22});});
tx(s,'Tahmid Rahman  ·  aiwithtahmid.com  ·  Questions now, or in the group',{x:M,y:6.8,w:CW,h:0.35,fontSize:12,color:DMU});
s.addNotes('Also in the notebook: add a document and two questions, and plot hit@3 against chunk size.');

/* 23 SOURCES */
s=light('Sources','READ FURTHER');
const src=[
 'All measured results: the Class 7 notebook, run on '+R.date+' (CPU only, no API calls)',
 'MinishLab, potion-multilingual-128M model card (Hugging Face): distilled from BAAI/bge-m3, 101 languages, 256 dimensions',
 'FAISS (Meta): IndexFlatIP, IndexIVFFlat, IndexHNSWFlat, IndexScalarQuantizer, IndexPQ',
 'Qdrant documentation: Python client local mode; Qdrant Cloud, creating a free cluster',
 'pgvector README (v0.8.0): HNSW and IVFFlat indexes, filtering and iterative index scans',
 'Classes 3 (embeddings, the Bangla failure), 5 (stale context) and 6 (error analysis) of this course'];
tx(s,src.map(x=>'•  '+x).join('\n'),{x:M,y:1.6,w:CW,h:5.0,fontSize:13.5,color:INK,lineSpacing:27});
foot(s,23,false);

p.writeFile({fileName:'AI-Engineering-MasterClass-Class-7.pptx'}).then(f=>console.log('written',f));
