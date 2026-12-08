const pptxgen = require('pptxgenjs');
const p = new pptxgen();
p.layout = 'LAYOUT_WIDE';
p.author = 'Tahmid Rahman'; p.company = 'AI with Tahmid';
p.title = 'AI Engineering MasterClass - Class 8: RAG End to End, and How to Measure It';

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
function foot(s,n,d){s.addText('AI Engineering MasterClass  ·  Class 8',{x:M,y:6.92,w:7,h:0.28,fontFace:FT,fontSize:10,color:d?FMU:MU,isTextBox:true,margin:0});
  s.addText(n+' / '+N,{x:11.5,y:6.92,w:1.18,h:0.28,fontFace:FT,fontSize:10,color:d?FMU:MU,align:'right',isTextBox:true,margin:0});}
function card(s,x,y,w,h,f,b){s.addShape(p.ShapeType.roundRect,{x,y,w,h,fill:{color:f},line:{color:b,width:1},rectRadius:0.08});}
function tx(s,t,o){s.addText(t,Object.assign({fontFace:FT,isTextBox:true,margin:0,valign:'top'},o));}
function code(s,t,x,y,w,h,fs){card(s,x,y,w,h,DEEP,NAVY2);tx(s,t,{x:x+0.3,y:y+0.2,w:w-0.5,h:h-0.3,fontFace:MONO,fontSize:fs||12.5,color:GREEN,lineSpacing:(fs||12.5)*1.45});}
let s;
const R=require('../../Class-8/class8_results.json');
const [S1,S5,S2,S3]=R.versions, RT=R.retrieval, GR=R.grid_v1;
const rk=k=>RT.find(r=>r.k===k);

/* 1 TITLE */
s=p.addSlide(); s.background={color:NAVY};
s.addImage({path:'logo.png',x:M,y:0.6,w:0.85,h:0.76});
tx(s,'AI ENGINEERING MASTERCLASS  ·  CLASS 8 OF 20  ·  PROJECT 2',{x:M,y:2.0,w:CW,h:0.3,fontSize:13,bold:true,charSpacing:3,color:LB});
tx(s,'RAG End to End,\nand How to Measure It',{x:M,y:2.5,w:11.6,h:1.9,fontSize:40,bold:true,color:W,lineSpacing:50});
tx(s,'Retrieve, augment, generate, with citations. Then the skill most people never learn: telling a retrieval failure from a generation failure.',{x:M,y:4.6,w:10.8,h:0.8,fontSize:16,color:'BBD3E6',lineSpacing:24});
tx(s,'Tahmid Rahman  ·  AI Lead Engineer & Consultant  ·  aiwithtahmid.com',{x:M,y:6.8,w:CW,h:0.35,fontSize:12,color:DMU});

/* 2 WHERE */
s=light('From finding to answering','WHERE WE ARE');
[['Class 7','Find the right paragraph: chunking, embeddings, filters. Measured with hit@3.'],['Class 8 (today)','Hand it to a model, get a cited answer, and measure both halves separately.'],['Class 9','Improve retrieval one technique at a time, starting from your Project 2 scorecard.']]
.forEach(([t,d],i)=>{const x=M+i*4.14;card(s,x,1.8,3.74,2.0,i===1?TINT:W,i===1?BLUE:LINE);
  tx(s,t,{x:x+0.3,y:1.97,w:3.2,h:0.35,fontSize:16,bold:true,color:i===1?BLUED:NAVY});
  tx(s,d,{x:x+0.3,y:2.45,w:3.2,h:1.25,fontSize:13.5,color:INK,lineSpacing:19});});
card(s,M,4.1,CW,1.3,NAVY,NAVY);
tx(s,'A bad RAG answer has two possible causes, and they need opposite fixes. Most teams change the prompt when retrieval was the problem, or change the database when the prompt was.',{x:M+0.35,y:4.27,w:11.3,h:1.0,fontSize:15.5,bold:true,color:W,lineSpacing:22});
tx(s,'Every number in this deck comes from the Class 8 notebook and its traces: gpt-oss-20b on Groq\'s free tier, about 600 tokens per question.',{x:M,y:5.75,w:CW,h:0.6,fontSize:13.5,italic:true,color:MU,lineSpacing:19});
foot(s,2,false);

/* 3 AGENDA */
s=dark('Today, in ninety minutes','AGENDA');
[['0:00','The loop: retrieve, augment, generate, cite','10 min',false],
 ['0:10','Retrieval metrics: hit rate, recall@k, MRR','12 min',false],
 ['0:22','Grade the answers, and check the grader','10 min',false],
 ['0:32','Retrieval failure or generation failure?','15 min',true],
 ['0:47','Fixes: one that is not, and two that are','15 min',false],
 ['1:02','The failure checklist, and Project 2','13 min',false],
 ['1:15','Open Q and A','15 min',false]]
.forEach(([t,l,d,b],i)=>{const y=1.75+i*0.66;
  tx(s,t,{x:M,y,w:1.0,h:0.4,fontFace:MONO,fontSize:15,bold:true,color:LB});
  tx(s,l,{x:M+1.25,y,w:9.0,h:0.4,fontSize:17,bold:b,color:b?W:'D7E4EF'});
  tx(s,d,{x:10.6,y,w:2.08,h:0.4,fontSize:13,color:DMU,align:'right'});});
foot(s,3,true);

/* 4 LOOP */
s=dark('The loop','STEP 1');
[['Retrieve','Class 7 setup: by-section chunks, multilingual embeddings, status = current. Top 3.'],['Augment','Number each chunk [1] [2] [3] and put them in the message with the question.'],['Generate','Versioned prompt plus strict JSON schema: found, answer, citations.']]
.forEach(([t,d],i)=>{const x=M+i*4.14;
  s.addShape(p.ShapeType.roundRect,{x,y:1.8,w:3.6,h:2.0,fill:{color:i===2?BLUE:NAVY2},line:{color:i===2?LB:BLUED,width:1},rectRadius:0.08});
  tx(s,t,{x:x+0.3,y:1.97,w:3.0,h:0.45,fontSize:20,bold:true,color:W});
  tx(s,d,{x:x+0.3,y:2.5,w:3.05,h:1.2,fontSize:13,color:SOFT,lineSpacing:18});
  if(i<2)s.addShape(p.ShapeType.rightArrow,{x:x+3.68,y:2.6,w:0.38,h:0.4,fill:{color:LB},line:{color:LB}});});
tx(s,'Three rules make it RAG, not a chatbot',{x:M,y:4.2,w:CW,h:0.4,fontSize:16,bold:true,color:LB});
[['Only the sources','Every fact must come from the numbered chunks.'],['Point to them','Each answer lists the chunks it used, so a person can check.'],['Say "I don\'t know"','found = false when the sources do not answer.']]
.forEach(([t,d],i)=>{const x=M+i*4.14;card(s,x,4.7,3.74,1.7,CARD,i===2?AM:NAVY2);
  tx(s,t,{x:x+0.3,y:4.85,w:3.2,h:0.35,fontSize:15,bold:true,color:i===2?AML:W});
  tx(s,d,{x:x+0.3,y:5.3,w:3.2,h:1.0,fontSize:13,color:SOFT,lineSpacing:18});});
foot(s,4,true);

/* 5 MESSAGE */
s=dark('What the model actually receives','STEP 1');
code(s,'Sources:\n\n[1] Refunds > When the refund starts\nYour refund starts after the returned item reaches\nour warehouse and passes a quality check. ...\n\n[2] Refunds > How long it takes to reach you\nbKash and Nagad refunds arrive within 3 working\ndays of approval. ...\n\n[3] Refunds > Refund not received ...\n\nCustomer question: When will my bKash refund arrive?',M,1.75,7.3,4.6,12.5);
code(s,'{\n  "found": true,\n  "answer": "Your bKash refund should\n     arrive within 3 working days\n     after the refund is approved.",\n  "citations": [2]\n}',8.2,1.75,4.48,2.9,12.5);
card(s,8.2,4.85,4.48,1.5,CARD,NAVY2);
tx(s,'The heading travels with each chunk (Class 7), so the model and the reader both know where a fact came from.',{x:8.45,y:5.0,w:4.0,h:1.25,fontSize:12.5,color:SOFT,lineSpacing:17});
foot(s,5,true);

/* 6 TEST SET */
s=light('The test set: 36 questions','STEP 1');
[['30','from Class 7','12 English, 10 Bangla, 8 Banglish, one answer each',BLUE,W],['3','need two facts','from two different places: recall matters, not just a hit',BLUE,W],['3','cannot be answered','second-hand phones, gift cards, student discounts',AM,AMT]]
.forEach(([n,t,d,c,f],i)=>{const x=M+i*4.14;card(s,x,1.8,3.74,2.2,f,c===AM?AM:LINE);
  tx(s,n,{x:x+0.3,y:1.95,w:1.2,h:0.7,fontSize:36,bold:true,color:c===AM?AM:BLUED});
  tx(s,t,{x:x+1.4,y:2.12,w:2.2,h:0.4,fontSize:16,bold:true,color:INK});
  tx(s,d,{x:x+0.3,y:2.85,w:3.2,h:1.0,fontSize:13,color:MU,lineSpacing:18});});
code(s,'{"id": "Q31", "question": "How much does delivery to Sylhet cost,\n  and how long does it take?", "answerable": true,\n "evidence": ["Delivery outside Dhaka costs 120 Tk",\n              "Orders to other districts take 3 to 6 days"],\n "facts": [["120"], ["3"], ["6"]]}',M,4.3,8.0,2.15,12);
card(s,8.9,4.3,3.78,2.15,NAVY,NAVY);
tx(s,'A system that answers everything is a system that makes things up. The unanswerable three test that.',{x:9.15,y:4.47,w:3.3,h:1.85,fontSize:13.5,bold:true,color:W,lineSpacing:19});
foot(s,6,false);

/* 7 METRICS */
s=light('Retrieval metrics that matter','STEP 2');
[['Hit rate@k','Did anything relevant come back?','1 if any evidence is in the top k'],['Recall@k','Did everything needed come back?','evidence found ÷ evidence needed'],['MRR','How high was the first relevant chunk?','1 ÷ its rank, 0 if none']]
.forEach(([t,qn,f],i)=>{const x=M+i*4.14;card(s,x,1.8,3.74,2.2,i===1?TINT:W,i===1?BLUE:LINE);
  tx(s,t,{x:x+0.3,y:1.95,w:3.2,h:0.45,fontSize:19,bold:true,color:i===1?BLUED:NAVY});
  tx(s,qn,{x:x+0.3,y:2.5,w:3.2,h:0.6,fontSize:14,color:INK,lineSpacing:19});
  tx(s,f,{x:x+0.3,y:3.25,w:3.2,h:0.6,fontFace:MONO,fontSize:12,color:MU,lineSpacing:16});});
card(s,M,4.3,CW,2.15,NAVY,NAVY);
tx(s,'Worked example',{x:M+0.35,y:4.45,w:6,h:0.35,fontSize:15,bold:true,color:LB});
tx(s,'A question needs 2 sentences. The top 3 chunks hold one of them, at rank 2.\nHit = 1.   Recall@3 = 1 ÷ 2 = 0.5.   Reciprocal rank = 1 ÷ 2 = 0.5.   Average each over all questions.\nMeasure these without calling the model: free, fast, and the ceiling for everything after.',{x:M+0.35,y:4.88,w:11.3,h:1.45,fontSize:14,color:W,lineSpacing:22});
foot(s,7,false);

/* 8 SCORECARD */
s=light('Our retrieval scorecard','STEP 2');
s.addTable([
  ['k','hit rate','recall@k','MRR'].map(t=>({text:t,options:{bold:true,color:W,fill:{color:BLUED},align:'center'}})),
  ...RT.map(r=>[String(r.k),r.hit.toFixed(3),r.recall.toFixed(3),r.mrr.toFixed(3)].map((t,j)=>({text:t,options:{align:'center',bold:j===0||r.k===3,color:(r.k===5)?AM:INK,fill:{color:r.k===3?TINT:W}}})))
],{x:M,y:1.8,w:6.4,colW:[1.0,1.8,1.8,1.8],fontFace:FT,fontSize:16,border:{type:'solid',color:LINE,pt:1},rowH:0.6,valign:'middle'});
tx(s,'33 answerable questions, status = current, no model calls.',{x:M,y:4.95,w:6.4,h:0.35,fontSize:12.5,italic:true,color:MU});
card(s,7.4,1.8,5.28,2.4,AMT,AM);
tx(s,'k = 3 to k = 5 adds nothing',{x:7.7,y:1.95,w:4.7,h:0.4,fontSize:17,bold:true,color:AM});
tx(s,'Recall stays at '+rk(3).recall.toFixed(3)+'. Two more chunks would cost tokens on every question and bring only irrelevant text. Step 7 shows what that does to answers.',{x:7.7,y:2.45,w:4.75,h:1.6,fontSize:14,color:INK,lineSpacing:20});
card(s,7.4,4.4,5.28,2.05,NAVY,NAVY);
tx(s,'The ceiling',{x:7.7,y:4.55,w:4.7,h:0.35,fontSize:15,bold:true,color:LB});
tx(s,'At k = 3, '+Math.round(rk(3).hit*33)+' of 33 questions get any evidence into the context. The model cannot cite what it never received.',{x:7.7,y:4.95,w:4.75,h:1.4,fontSize:14,color:W,lineSpacing:20});
foot(s,8,false);

/* 9 SECTION */
s=p.addSlide(); s.background={color:BLUED};
tx(s,'STEPS 3 TO 5',{x:M,y:1.9,w:CW,h:0.3,fontSize:13,bold:true,charSpacing:3,color:LB});
tx(s,'Measure it end to end',{x:M,y:2.4,w:11.4,h:1.0,fontSize:42,bold:true,color:W});
tx(s,'Run all 36 questions, keep a trace of what was retrieved and what was answered, grade every answer, then ask of each failure: which half broke?',{x:M,y:3.7,w:11.0,h:1.4,fontSize:19,color:'C9E0F2',lineSpacing:27});

/* 10 V1 RESULTS */
s=light('Version 1: the first full run','STEP 4');
[[M,S1.correct+' / '+S1.answerable,'answerable questions correct','every required fact in the answer',BLUE],[4.79,S1.unanswerable_ok+' / 3','unanswerable handled','said "I don\'t know", made nothing up',BLUE],[8.93,String(S1.wrong_language),'answers in the wrong language','Bangla questions answered in English',AM]]
.forEach(([x,n,u,d,c])=>{card(s,x,1.8,3.74,1.95,W,c);
  tx(s,n,{x:x+0.3,y:1.95,w:3.2,h:0.7,fontSize:32,bold:true,color:c===AM?AM:BLUED});
  tx(s,u,{x:x+0.3,y:2.7,w:3.3,h:0.35,fontSize:14,bold:true,color:INK});
  tx(s,d,{x:x+0.3,y:3.1,w:3.3,h:0.5,fontSize:12.5,color:MU});});
s.addTable([
  ['abstained','wrong or incomplete','format errors','correct answers citing the right chunk','cost per correct answer'].map(t=>({text:t,options:{bold:true,color:W,fill:{color:BLUED},align:'center'}})),
  [String(S1.abstained),String(S1.wrong),String(S1.format_errors),S1.cites_ok+' / '+S1.correct,'$'+S1.cost_per_correct.toFixed(6)].map(t=>({text:t,options:{align:'center',fontSize:18,bold:true,color:NAVY}}))
],{x:M,y:4.05,w:CW,colW:[2.0,2.4,2.0,3.2,2.43],fontFace:FT,fontSize:12.5,fill:{color:W},border:{type:'solid',color:LINE,pt:1},rowH:[0.6,0.7],valign:'middle'});
tx(s,'Format error: the model wrote a correct Bangla answer as plain text, Groq rejected it as invalid JSON, three times in a row.',{x:M,y:5.65,w:CW,h:0.7,fontSize:13.5,color:MU,lineSpacing:19});
foot(s,10,false);

/* 11 GRADER */
s=dark('Check the grader before you trust it','STEP 4');
[['The automatic grade','Outcome from found and the facts list. Retrieval from evidence in the context. Language from the script. Citations against the chunks that hold the evidence.'],
 ['Then read every answer','v1: our reading agreed with the automatic grade on all 36.\nv3: it disagreed once.']]
.forEach(([t,d],i)=>{const x=M+i*6.3;card(s,x,1.8,5.73,2.3,CARD,NAVY2);
  tx(s,t,{x:x+0.35,y:1.97,w:5,h:0.4,fontSize:16,bold:true,color:LB});
  tx(s,d,{x:x+0.35,y:2.45,w:5.05,h:1.55,fontSize:13.5,color:SOFT,lineSpacing:19});});
card(s,M,4.4,CW,2.05,NAVY2,AM);
tx(s,'The one it missed',{x:M+0.35,y:4.55,w:6,h:0.35,fontSize:15,bold:true,color:AML});
tx(s,'"Express ... is available only on weekdays." The source says only "not available on Fridays". Every required fact was present, so the fact check passed it. A fact check finds missing facts. It cannot find invented extra ones. Class 10 builds a judge for that.',{x:M+0.35,y:4.95,w:11.3,h:1.4,fontSize:14,color:W,lineSpacing:20});
foot(s,11,true);
s.addNotes('Callback to Class 6 and to Shankar et al., "Who Validates the Validators?": criteria are discovered by reading outputs.');

/* 12 GRID */
s=light('Retrieval failure or generation failure?','STEP 5');
const cols=['correct','abstained','wrong or incomplete','format error'], rows=['complete','partial','miss'];
s.addTable([
  [{text:'evidence in context ↓   model did →',options:{bold:true,color:W,fill:{color:BLUED}}}].concat(cols.map(c=>({text:c,options:{bold:true,color:W,fill:{color:BLUED},align:'center'}}))),
  ...rows.map(r=>[{text:r,options:{bold:true}}].concat(cols.map(c=>{const v=GR[r+'|'+c];const good=r==='complete'&&c==='correct';
     return {text:String(v),options:{align:'center',bold:v>0,fontSize:20,color:v===0?'B0BCC8':(good?BLUED:AM),fill:{color:good?TINT:(v>0?AMT:W)}}};})))
],{x:M,y:1.8,w:CW,colW:[3.6,2.0,2.0,2.4,2.03],fontFace:FT,fontSize:14,color:INK,border:{type:'solid',color:LINE,pt:1},rowH:0.7,valign:'middle'});
card(s,M,4.85,5.73,1.6,TINT,BLUE);
tx(s,'Top row, not correct = generation',{x:M+0.3,y:4.98,w:5.2,h:0.35,fontSize:14.5,bold:true,color:BLUED});
tx(s,'The evidence was there. Fix the prompt, the schema or the model. On top: 7 replies in the wrong language, whatever retrieval did.',{x:M+0.3,y:5.38,w:5.2,h:1.0,fontSize:13,color:INK,lineSpacing:18});
card(s,6.95,4.85,5.73,1.6,AMT,AM);
tx(s,'Bottom rows = retrieval',{x:7.25,y:4.98,w:5.2,h:0.35,fontSize:14.5,bold:true,color:AM});
tx(s,'The evidence never arrived. No prompt can fix that. Abstaining is the safe outcome; answering anyway is the dangerous one.',{x:7.25,y:5.38,w:5.2,h:1.0,fontSize:13,color:INK,lineSpacing:18});
foot(s,12,false);

/* 13 FAILURES */
s=dark('The v1 failures, by cause','STEP 5');
const RF=[['Q20','bn','miss','abstained','answer only in English; Bangla articles retrieved'],['Q27','mixed','miss','abstained','Banglish question, Bangla answer (Class 7)'],['Q23','mixed','miss','incomplete','got the refund rule, not how to cancel'],['Q32','en','partial','incomplete','return charge found, refund time not retrieved'],['Q33','bn','partial','incomplete','full refund found, bKash time not retrieved']];
tx(s,'RETRIEVAL',{x:M,y:1.7,w:5,h:0.3,fontSize:12,bold:true,charSpacing:2,color:AML});
RF.forEach(([id,l,r,o,w],i)=>{const y=2.05+i*0.62;
  tx(s,id,{x:M,y,w:0.7,h:0.35,fontFace:MONO,fontSize:13.5,bold:true,color:LB});
  tx(s,r+' → '+o,{x:M+0.8,y,w:2.6,h:0.35,fontSize:13,bold:true,color:W});
  tx(s,w,{x:M+3.45,y,w:4.5,h:0.35,fontSize:12.5,color:SOFT});});
tx(s,'GENERATION: THE BIGGEST CATEGORY',{x:M,y:5.2,w:5,h:0.3,fontSize:12,bold:true,charSpacing:2,color:LB});
tx(s,'Wrong language, 7: '+R.wrong_language_v1.join(', ')+' (4 answers, 3 "I don\'t know" replies, all in English).   Format error: Q21 (evidence in context).',{x:M,y:5.55,w:11.6,h:0.4,fontSize:13.5,color:W});
card(s,8.6,2.0,4.08,2.9,CARD,AM);
tx(s,'Note Q23',{x:8.85,y:2.15,w:3.6,h:0.35,fontSize:14.5,bold:true,color:AML});
tx(s,'Its answer is true, cited, and in the right language. It answers a different question. Only reading the trace shows that.',{x:8.85,y:2.55,w:3.65,h:2.2,fontSize:13,color:SOFT,lineSpacing:18});
foot(s,13,true);

/* 14 TRAP */
s=light('The citation trap','STEP 6');
tx(s,'Remove the status = current filter and ask Q03: "How many days do I have to return a phone?"',{x:M,y:1.7,w:CW,h:0.4,fontSize:14.5,color:INK});
card(s,M,2.3,5.73,2.5,AMT,AM);
tx(s,'Retrieved',{x:M+0.35,y:2.45,w:5,h:0.35,fontSize:15,bold:true,color:AM});
tx(s,'[1] returns_2025#0   archived\n[2] returns#0        current\n[3] account#2        current',{x:M+0.35,y:2.9,w:5,h:1.2,fontFace:MONO,fontSize:14,color:INK,lineSpacing:22});
card(s,6.95,2.3,5.73,2.5,W,LINE);
tx(s,'Answered, with a citation',{x:7.3,y:2.45,w:5,h:0.35,fontSize:15,bold:true,color:NAVY});
tx(s,R.trap.answer,{x:7.3,y:2.95,w:5.1,h:0.6,fontSize:16,color:INK,fontFace:BN});
tx(s,'"You can return the phone within 30 days."  citations: ['+R.trap.citations.join(', ')+'] → '+R.trap.cited_chunk,{x:7.3,y:3.65,w:5.1,h:0.9,fontSize:13,color:MU,lineSpacing:18});
card(s,M,5.05,CW,1.4,NAVY,NAVY);
tx(s,'Citations make an answer checkable, not true. The model was faithful to the source it got. The failure was in retrieval. (It also answered an English question in Bangla: one more thing only the trace shows.)',{x:M+0.35,y:5.2,w:11.3,h:1.1,fontSize:14.5,bold:true,color:W,lineSpacing:21});
foot(s,14,false);

/* 15 K5 */
s=dark('A retrieval "fix" that is not one: k = 5','STEP 7');
s.addTable([
  ['','correct','wrong language','tokens for 36 questions'].map(t=>({text:t,options:{bold:true,color:W,fill:{color:BLUED},align:'center'}})),
  ...[S1,S5].map((v,i)=>[{text:i?'k = 5':'k = 3',options:{bold:true,color:W}},{text:v.correct+' / 33',options:{align:'center',color:LB,bold:true}},{text:String(v.wrong_language),options:{align:'center',color:i?AML:LB,bold:true}},{text:v.tokens.toLocaleString('en-AU'),options:{align:'center',color:i?AML:LB,bold:true}}])
],{x:M,y:1.75,w:7.4,colW:[1.4,1.8,2.0,2.2],fontFace:FT,fontSize:15,fill:{color:CARD},border:{type:'solid',color:NAVY2,pt:1},rowH:0.62,valign:'middle'});
card(s,8.35,1.75,4.33,1.86,CARD,AM);
tx(s,'+'+Math.round(100*(S5.tokens/S1.tokens-1))+'% tokens, nothing gained',{x:8.6,y:1.9,w:3.9,h:0.35,fontSize:15,bold:true,color:AML});
tx(s,'Exactly what the retrieval scorecard predicted: recall did not move.',{x:8.6,y:2.35,w:3.85,h:1.1,fontSize:13,color:SOFT,lineSpacing:18});
card(s,M,3.95,CW,2.5,NAVY2,AM);
tx(s,'Q27 with k = 5',{x:M+0.35,y:4.1,w:6,h:0.35,fontSize:15,bold:true,color:AML});
tx(s,'At k = 3 the model said "I don\'t know". With two more irrelevant chunks it answered: check tracking, and if the parcel has not come in 3 to 6 days, complain "within 8 hours". Nothing in the help centre says 8 hours. More context is not free, and it is not neutral.',{x:M+0.35,y:4.55,w:11.3,h:1.75,fontSize:14.5,color:W,lineSpacing:21});
foot(s,15,true);

/* 16 V2 */
s=dark('Generation fix 1: the language rule','STEP 8');
code(s,'- Reply in the language of the question: English for\n  English, Bangla script for Bangla or Banglish.\n\n+ Language: if the question contains Bangla script, or is\n+ Bangla written in English letters (Banglish, for example\n+ "amar parcel kothay?"), write the whole answer in Bangla\n+ script, even when the sources are in English.\n+ Otherwise answer in English.',M,1.75,7.6,3.4,12.5);
[['Fixed','Wrong language: '+S1.wrong_language+' → '+S2.wrong_language],['Broke','Format errors: '+S1.format_errors+' → '+S2.format_errors+'. Correct answers: '+S1.correct+' → '+S2.correct]]
.forEach(([t,d],i)=>{const y=1.75+i*1.75;card(s,8.55,y,4.13,1.6,CARD,i?AM:NAVY2);
  tx(s,t,{x:8.85,y:y+0.17,w:3.6,h:0.35,fontSize:16,bold:true,color:i?AML:LB});
  tx(s,d,{x:8.85,y:y+0.6,w:3.6,h:0.9,fontSize:14,color:W,lineSpacing:19});});
tx(s,'The example in the rule is not one of our test questions. Our first draft used Q23\'s own words as the example. That leaks the test into the prompt, so we threw that run away.',{x:M,y:5.45,w:11.6,h:0.9,fontSize:13.5,color:DMU,lineSpacing:19});
foot(s,16,true);
s.addNotes('Five Bangla answers came back as plain text and were rejected as invalid JSON. Same pattern as Q21 in v1, now five times.');

/* 17 V3 */
s=light('Generation fix 2: the JSON rule','STEP 8');
code(s,'+ Your whole reply must be a single JSON object with the\n+ fields found, answer and citations, never plain text.',M,1.75,CW,1.0,13);
s.addTable([
  ['version','correct','wrong language','format errors','unanswerable handled','cost per correct'].map(t=>({text:t,options:{bold:true,color:W,fill:{color:BLUED},align:'center'}})),
  ...[['v1',S1],['v2: language rule',S2],['v3: + JSON rule',S3]].map(([n,v],i)=>[{text:n,options:{bold:true}},{text:v.correct+' / 33',options:{align:'center',bold:i===2}},{text:String(v.wrong_language),options:{align:'center'}},{text:String(v.format_errors),options:{align:'center',color:v.format_errors>1?AM:INK,bold:v.format_errors>1}},{text:v.unanswerable_ok+' / 3',options:{align:'center'}},{text:'$'+v.cost_per_correct.toFixed(6),options:{align:'center'}}].map(c=>({text:c.text,options:Object.assign({fill:{color:i===2?TINT:W}},c.options)})))
],{x:M,y:3.0,w:CW,colW:[2.6,1.6,1.8,1.7,2.3,2.03],fontFace:FT,fontSize:14,color:INK,border:{type:'solid',color:LINE,pt:1},rowH:0.55,valign:'middle'});
tx(s,'Same model, same retrieval, two lines of prompt. Every change re-ran all 36 questions.',{x:M,y:5.4,w:CW,h:0.4,fontSize:13.5,italic:true,color:MU});
tx(s,'The remaining 2 wrong-language answers: Q20 (an English "I don\'t know") and Q24 (Banglish in Latin letters).',{x:M,y:5.85,w:CW,h:0.5,fontSize:13.5,color:INK});
foot(s,17,false);

/* 18 Q27 */
s=dark('The regression nobody asked for','STEP 8');
tx(s,'Q27, "parcel late hocche, kobe complain korbo?", asked four times at temperature 0. Retrieval misses it every time.',{x:M,y:1.7,w:CW,h:0.4,fontSize:14,color:DMU});
[['v1',R.q27_repeats.v1],['v2',R.q27_repeats.v2],['v3',R.q27_repeats.v3]].forEach(([v,a],i)=>{const x=M+i*4.14;const ans=a.every(z=>z===true);
  card(s,x,2.3,3.74,1.8,CARD,ans?AM:NAVY2);
  tx(s,v,{x:x+0.3,y:2.45,w:1,h:0.4,fontFace:MONO,fontSize:18,bold:true,color:ans?AML:LB});
  tx(s,a.map(z=>z?'answers':'I don\'t know').join('\n'),{x:x+1.3,y:2.45,w:2.3,h:1.5,fontSize:13,color:W,lineSpacing:18});});
[['Real, not noise','4 out of 4 each way. It arrived with the JSON line in v3, not with the language rule.'],['Our guess, not a proof','A firm "always return a full answer object" may nudge the model away from abstaining. Testing that is v4, your turn.'],['The bigger lesson','Q20, Q23, Q27 are retrieval misses. A prompt can at best make the model say "I don\'t know". The fix is retrieval: Class 9.']]
.forEach(([t,d],i)=>{const x=M+i*4.14;
  tx(s,t,{x,y:4.45,w:3.74,h:0.4,fontSize:15,bold:true,color:LB});
  tx(s,d,{x,y:4.9,w:3.74,h:1.5,fontSize:13,color:SOFT,lineSpacing:18});});
foot(s,18,true);

/* 19 CHECKLIST */
s=light('The RAG failure checklist','STEP 9');
const CK=[['Is the answer in your documents?','If not, check it says "I don\'t know"'],['Is it current?','Archived or conflicting documents: filter'],['Did chunking keep it whole?','Split answers, lost headings'],['Was it retrieved?','Read the trace; hit rate, recall, MRR'],['Was it ranked inside k?','Rank 6 with k = 3 never arrives'],['Was all of it retrieved?','Two-fact questions: check recall'],['Did the model use it?','Evidence present, wrong answer: generation'],['Did it follow the rules?','Language, format, citations'],['Did it add anything?','Invented facts: read, a fact check misses them'],['Did your fix break something?','Re-run all, list fixed and broken, repeat']];
CK.forEach(([t,d],i)=>{const col=i<5?0:1, r=i%5, x=M+col*6.3, y=1.75+r*0.93;
  s.addShape(p.ShapeType.roundRect,{x,y,w:0.48,h:0.48,fill:{color:i<6?AM:BLUE},line:{color:i<6?AM:BLUE},rectRadius:0.1});
  tx(s,String(i+1),{x,y:y+0.08,w:0.48,h:0.33,fontSize:14,bold:true,color:W,align:'center'});
  tx(s,t,{x:x+0.7,y:y-0.02,w:5.2,h:0.35,fontSize:14.5,bold:true,color:INK});
  tx(s,d,{x:x+0.7,y:y+0.36,w:5.2,h:0.35,fontSize:12.5,color:MU});});
tx(s,'Amber: data and retrieval.   Blue: generation and process.   Work through them in order, with the trace open.',{x:M,y:6.45,w:CW,h:0.35,fontSize:12.5,italic:true,color:MU});
foot(s,19,false);

/* 20 PROJECT 2 */
s=light('Project 2: your own RAG system','PROJECT 2');
tx(s,'The Class 8 pipeline on the corpus and questions you prepared after Class 7. Full brief: PROJECT2_BRIEF.md.',{x:M,y:1.7,w:CW,h:0.4,fontSize:14.5,color:INK});
[['Corpus','10+ real documents you may use, with metadata'],['Eval set','20+ questions with evidence; 2+ two-fact; 3+ unanswerable'],['Scorecard','Hit rate, recall@k, MRR at k = 1, 3, 5, no model calls'],['End to end','Outcomes, the grid, cost per correct answer'],['Every failure','Labelled retrieval or generation; grader checked by reading'],['One fix','A prompt change with diff, full re-run, regressions listed']]
.forEach(([t,d],i)=>{const x=M+(i%3)*4.14, y=2.3+Math.floor(i/3)*1.55;card(s,x,y,3.74,1.38,W,LINE);
  tx(s,t,{x:x+0.3,y:y+0.15,w:3.2,h:0.35,fontSize:15.5,bold:true,color:BLUED});
  tx(s,d,{x:x+0.3,y:y+0.58,w:3.2,h:0.75,fontSize:12.5,color:INK,lineSpacing:17});});
card(s,M,5.55,CW,0.9,TINT,BLUE);
tx(s,'Due before Class 9. Peer-reviewed: you review two classmates against a 10-question checklist. Class 9 starts from your scorecard.',{x:M+0.35,y:5.7,w:11.3,h:0.65,fontSize:14,bold:true,color:BLUED,lineSpacing:19});
foot(s,20,false);

/* 21 RULES */
s=dark('Seven rules for RAG','SUMMARY');
[['Score retrieval on its own','Before any model call: hit rate, recall@k, MRR'],
 ['Trace what was retrieved','Without it you cannot tell which half failed'],
 ['Test what it cannot answer','"I don\'t know" is a feature you must measure'],
 ['Put each failure in the grid','Retrieval or generation, then fix that half'],
 ['Do not buy context blindly','k = 5 cost 22% more and invented a deadline'],
 ['Check your grader by reading','A fact check misses invented extras'],
 ['One change, then re-run all','v2 fixed 7 and broke 4; v3 broke Q27']]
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
tx(s,'Project 2, with its scorecard',{x:M,y:2.0,w:CW,h:0.6,fontSize:32,bold:true,color:W});
card(s,M,2.8,CW,1.6,CARD,BLUE);
tx(s,'Build the pipeline on your corpus, fill in SCORECARD_TEMPLATE.md, review two classmates. In the notebook, try v4: get Q27 back to "I don\'t know" without breaking the JSON fix.',{x:M+0.4,y:3.0,w:11.2,h:1.3,fontSize:16.5,color:W,lineSpacing:25});
[[M,'Next class','Class 9: Advanced retrieval. Hybrid search, rerankers, query rewriting and GraphRAG, each measured against your Project 2 scorecard.'],
 [6.95,'The one thing to remember','Before you fix a RAG answer, find out which half broke. Retrieval and generation need opposite fixes.']]
.forEach(([x,t,d])=>{tx(s,t,{x,y:4.7,w:5.7,h:0.35,fontSize:14,bold:true,color:LB});
  tx(s,d,{x,y:5.1,w:5.7,h:1.3,fontSize:15.5,color:SOFT,lineSpacing:22});});
tx(s,'Tahmid Rahman  ·  aiwithtahmid.com  ·  Questions now, or in the group',{x:M,y:6.8,w:CW,h:0.35,fontSize:12,color:DMU});

/* 23 SOURCES */
s=light('Sources','READ FURTHER');
const src=[
 'All measured results: the Class 8 notebook and traces, gpt-oss-20b on Groq\'s free tier, with Class 7 retrieval (CPU only)',
 'Lewis et al., "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks", NeurIPS 2020 (arXiv 2005.11401)',
 'Shankar et al., "Who Validates the Validators? Aligning LLM-Assisted Evaluation of LLM Outputs with Human Preferences", UIST 2024 (arXiv 2404.12272)',
 'Hamel Husain and Shreya Shankar, evals FAQ on error analysis, 2025 (hamel.dev)',
 'Classes 4 (strict schemas, versioned prompts), 6 (error analysis) and 7 (retrieval) of this course'];
tx(s,src.map(x=>'•  '+x).join('\n'),{x:M,y:1.6,w:CW,h:5.0,fontSize:13.5,color:INK,lineSpacing:27});
foot(s,23,false);

p.writeFile({fileName:'AI-Engineering-MasterClass-Class-8.pptx'}).then(f=>console.log('written',f));
