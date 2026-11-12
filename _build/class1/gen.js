const pptxgen = require('pptxgenjs');
const p = new pptxgen();
p.layout='LAYOUT_WIDE';
p.author='Tahmid Rahman'; p.company='AI with Tahmid';
p.title='AI Engineering MasterClass — Class 1';

const NAVY='0E2233', NAVY2='16344C', DEEP='0A1825', BLUE='2F7BBC', BLUED='1E5C93',
      LB='7CB6E4', BG='FBFBF8', TINT='EAF2FA', INK='1C2B36', MU='5D7084',
      AM='C77A17', LINE='D9E2EA', DMU='9DBBD3', W='FFFFFF', CARD='16293B', FMU='5C7A94';
const FT='Arial', MONO='Courier New';
const M=0.65, CW=12.03, N=20;

function dark(t,e){const s=p.addSlide();s.background={color:NAVY};
  if(e)s.addText(e,{x:M,y:0.5,w:CW,h:0.28,fontFace:FT,fontSize:11,bold:true,charSpacing:3,color:BLUE,isTextBox:true,margin:0});
  s.addText(t,{x:M,y:e?0.82:0.6,w:CW,h:0.7,fontFace:FT,fontSize:28,bold:true,color:W,isTextBox:true,margin:0});return s;}
function light(t,e){const s=p.addSlide();s.background={color:BG};
  if(e)s.addText(e,{x:M,y:0.5,w:CW,h:0.28,fontFace:FT,fontSize:11,bold:true,charSpacing:3,color:BLUE,isTextBox:true,margin:0});
  s.addText(t,{x:M,y:e?0.82:0.6,w:CW,h:0.7,fontFace:FT,fontSize:28,bold:true,color:NAVY,isTextBox:true,margin:0});return s;}
function foot(s,n,d){s.addText('AI Engineering MasterClass  ·  Class 1',{x:M,y:6.92,w:7,h:0.28,fontFace:FT,fontSize:10,color:d?FMU:MU,isTextBox:true,margin:0});
  s.addText(n+' / '+N,{x:11.5,y:6.92,w:1.18,h:0.28,fontFace:FT,fontSize:10,color:d?FMU:MU,align:'right',isTextBox:true,margin:0});}
function card(s,x,y,w,h,f,b){s.addShape(p.ShapeType.roundRect,{x,y,w,h,fill:{color:f},line:{color:b,width:1},rectRadius:0.08});}
let s;

/* 1 TITLE */
s=p.addSlide(); s.background={color:NAVY};
s.addImage({path:'logo.png',x:M,y:0.6,w:0.85,h:0.76});
s.addText('AI ENGINEERING MASTERCLASS  ·  CLASS 1 OF 20',{x:M,y:2.1,w:CW,h:0.3,fontFace:FT,fontSize:13,bold:true,charSpacing:3,color:LB,isTextBox:true,margin:0});
s.addText('Welcome.\nLet us start building.',{x:M,y:2.6,w:11.4,h:1.9,fontFace:FT,fontSize:42,bold:true,color:W,lineSpacing:52,isTextBox:true,margin:0});
s.addText('Ten weeks. Twenty classes. Today you leave with a working, cost-metered LLM call and an environment ready for all of them.',{x:M,y:4.7,w:10.6,h:0.8,fontFace:FT,fontSize:16,color:'BBD3E6',lineSpacing:24,isTextBox:true,margin:0});
s.addText('Tahmid Rahman  ·  AI Lead Engineer & Consultant  ·  aiwithtahmid.com',{x:M,y:6.8,w:CW,h:0.35,fontFace:FT,fontSize:12,color:DMU,isTextBox:true,margin:0});
s.addNotes('Start on time. Welcome them, one sentence about yourself, no life story. The promise on this slide is the contract for the day: they leave with something that runs.');

/* 2 WHY YOU ARE HERE */
s=light('Two things that are true at the same time','WHY YOU ARE HERE');
[[M,'#1',BLUED,'Fastest-growing job title in the world this year: AI Engineer','LinkedIn Jobs on the Rise, January 2026'],
 [6.95,'−20%',AM,'Fall in developer jobs for people aged 22 to 25 since 2022','Stanford AI Index, reported April 2026']]
.forEach(([x,b,c,h,src])=>{
  card(s,x,1.75,5.73,2.7,W,LINE);
  s.addText(b,{x:x+0.42,y:1.98,w:4.9,h:0.85,fontFace:FT,fontSize:48,bold:true,color:c,isTextBox:true,margin:0});
  s.addText(h,{x:x+0.42,y:2.95,w:4.9,h:0.85,fontFace:FT,fontSize:16,bold:true,color:INK,lineSpacing:23,isTextBox:true,margin:0});
  s.addText(src,{x:x+0.42,y:3.95,w:4.9,h:0.4,fontFace:FT,fontSize:11,color:MU,isTextBox:true,margin:0});
});
card(s,M,4.75,CW,1.6,TINT,BLUE);
s.addText('The work that is shrinking is boilerplate. The work that is growing is judgement: choosing systems, deciding what "working" means, owning cost, reliability and security.',{x:M+0.45,y:5.0,w:11.1,h:0.65,fontFace:FT,fontSize:17,color:INK,lineSpacing:24,isTextBox:true,margin:0});
s.addText('That second half is what this course teaches. Writing Python is table stakes now, not a differentiator.',{x:M+0.45,y:5.72,w:11.1,h:0.4,fontFace:FT,fontSize:17,bold:true,color:BLUED,isTextBox:true,margin:0});
foot(s,2,false);
s.addNotes('Open with the left number, pause, then the right number. Do not resolve it immediately. Let the room sit with the tension for a beat, then read the blue box.');

/* 3 AGENDA */
s=dark('Today, in ninety minutes','AGENDA');
[['0:00','Why you are here','5 min'],
 ['0:05','What you will learn, and how this course works','20 min'],
 ['0:25','The 2026 model landscape, and how to read it','15 min'],
 ['0:40','Live build: your first cost-metered LLM call','25 min'],
 ['1:05','Assignment and next class','5 min'],
 ['1:10','Open Q and A','20 min']].forEach(([t,d,m],i)=>{
  const y=2.0+i*0.72;
  s.addText(t,{x:M,y,w:1.0,h:0.45,fontFace:MONO,fontSize:16,bold:true,color:LB,isTextBox:true,margin:0});
  s.addText(d,{x:M+1.2,y,w:8.8,h:0.45,fontFace:FT,fontSize:17,color:i===3?W:'D6E3EE',bold:i===3,isTextBox:true,margin:0});
  s.addText(m,{x:10.4,y,w:2.28,h:0.45,fontFace:FT,fontSize:14,color:FMU,align:'right',isTextBox:true,margin:0});
});
s.addText('Every class has this shape: a short concept, then a long build. Nobody watches slides for ninety minutes.',{x:M,y:6.35,w:11.4,h:0.4,fontFace:FT,fontSize:14,color:DMU,italic:true,isTextBox:true,margin:0});
foot(s,3,true);
s.addNotes('Point at the 25-minute build block and say that is the shape of all twenty classes. It sets the expectation that they bring a laptop and use it.');

/* 4 WHAT YOU ARE PAID TO DECIDE */
s=light('You are not paid to train models','WHAT YOU WILL LEARN');
s.addText('You are paid to decide:',{x:M,y:1.7,w:CW,h:0.4,fontFace:FT,fontSize:19,bold:true,color:BLUED,isTextBox:true,margin:0});
[['Which model, at what cost','and whether the cheap one is good enough'],
 ['What goes into the context','and, harder, what stays out of it'],
 ['Whether the output is actually good','measured, not eyeballed'],
 ['What happens when it is wrong','because it will be'],
 ['What the system is allowed to do','and whose authority it acts with']].forEach(([a,b],i)=>{
  const y=2.25+i*0.8;
  s.addShape(p.ShapeType.ellipse,{x:M,y:y+0.07,w:0.28,h:0.28,fill:{color:BLUE}});
  s.addText(a,{x:M+0.52,y,w:5.3,h:0.42,fontFace:FT,fontSize:17,bold:true,color:NAVY,isTextBox:true,margin:0});
  s.addText(b,{x:6.1,y:y+0.03,w:6.5,h:0.42,fontFace:FT,fontSize:15,color:MU,isTextBox:true,margin:0});
});
s.addText('Each of those five is a module of this course. Here is the whole map.',{x:M,y:6.35,w:CW,h:0.4,fontFace:FT,fontSize:16,bold:true,color:BLUED,isTextBox:true,margin:0});
foot(s,4,false);
s.addNotes('This is the answer to "what is an AI engineer" and it is better than a definition. Say the last line as the handover into the course map.');

/* 5 THE PATH */
s=dark('Four modules, four things you can do','THE PATH');
[['01','Classes 1-6','Foundations','Control a model, engineer its context, and prove it works with numbers'],
 ['02','Classes 7-11','Your data','Make it answer from your documents, and measure whether it answered well'],
 ['03','Classes 12-16','Agents','Make it take actions in real systems through tools and MCP'],
 ['04','Classes 17-20','Production','Make it safe, observable, cheap, and live on a public URL']]
.forEach(([n,c,t,d],i)=>{
  const y=1.85+i*1.2;
  card(s,M,y,CW,1.05,CARD,NAVY2);
  s.addText(n,{x:M+0.35,y:y+0.28,w:0.6,h:0.45,fontFace:FT,fontSize:22,bold:true,color:BLUE,isTextBox:true,margin:0});
  s.addText(t,{x:M+1.15,y:y+0.14,w:2.6,h:0.42,fontFace:FT,fontSize:19,bold:true,color:W,isTextBox:true,margin:0});
  s.addText(c,{x:M+1.15,y:y+0.58,w:2.6,h:0.35,fontFace:FT,fontSize:13,color:LB,isTextBox:true,margin:0});
  s.addText(d,{x:M+4.0,y:y+0.3,w:7.6,h:0.5,fontFace:FT,fontSize:16,color:'C6D6E4',isTextBox:true,margin:0});
});
foot(s,5,true);
s.addNotes('Read only the right-hand column out loud. Those four sentences are the course. Everything else is detail they will get in the syllabus PDF.');

/* 6 CLASSES 1-11 */
s=light('Classes 1 to 11','THE FULL MAP  ·  MODULES 1 AND 2');
const c1=[[1,'AI Engineering in 2026 and the Model Landscape','Today. The landscape, reading a model card, your first metered call',0],
 [2,'AI IDE Mastery and Agentic Coding','Cursor, Antigravity, Claude Code, and reviewing what an agent writes',0],
 [3,'Model Internals and Model Selection','Tokens, embeddings, attention, and the Bangla token tax',0],
 [4,'Generation Control and Production Prompting','Structured outputs, tool calling, prompts as versioned files',0],
 [5,'Context Engineering','Context rot, compaction, caching, and what it costs',0],
 [6,'Lab 1: Evaluation and Error Analysis','Ship a tool, build an eval set, read traces by hand',1],
 [7,'Embeddings, Semantic Search and Vector Databases','A vector store in fifty lines, then a real database',0],
 [8,'RAG Fundamentals and Measurement','Retrieve, augment, generate, and score the retrieval',1],
 [9,'Advanced Retrieval and GraphRAG','Hybrid search, rerankers, knowledge graphs, agentic search',0],
 [10,'Document AI, Bangla and LLM-as-Judge','Messy PDFs, OCR, and a judge you have calibrated',0],
 [11,'Lab 2: Domain Knowledge Assistant','Ingestion through evaluation, inside a cost budget',1]];
c1.forEach(([n,t,d,lab],i)=>{
  const y=1.62+i*0.44;
  s.addShape(p.ShapeType.roundRect,{x:M,y:y+0.02,w:0.42,h:0.3,fill:{color:lab?BLUED:TINT},rectRadius:0.06});
  s.addText(String(n),{x:M,y:y+0.05,w:0.42,h:0.25,fontFace:FT,fontSize:12,bold:true,color:lab?W:BLUED,align:'center',isTextBox:true,margin:0});
  s.addText(t,{x:M+0.6,y,w:5.5,h:0.35,fontFace:FT,fontSize:13.5,bold:true,color:NAVY,isTextBox:true,margin:0});
  s.addText(d,{x:6.4,y:y+0.02,w:6.2,h:0.35,fontFace:FT,fontSize:12,color:MU,isTextBox:true,margin:0});
});
s.addText('Dark numbers are assessed labs. You hand in working code and the report that proves it works.',{x:M,y:6.5,w:CW,h:0.35,fontFace:FT,fontSize:13,color:MU,italic:true,isTextBox:true,margin:0});
foot(s,6,false);
s.addNotes('Do not read all eleven. Point at Class 2 (the IDE class, which surprises people), Class 6 (the first lab) and Class 9 (GraphRAG). Say the rest is in the syllabus they have.');

/* 7 CLASSES 12-20 */
s=light('Classes 12 to 20','THE FULL MAP  ·  MODULES 3 AND 4');
const c2=[[12,'AI Agents and Tool Design','The loop in forty lines, then tools the model can recover from',0],
 [13,'Agent Frameworks, Memory and Long-Horizon Work','SDKs, sessions, checkpoints, and agents that remember you',0],
 [14,'Model Context Protocol (MCP)','Use servers you did not write, then publish your own',1],
 [15,'Multi-Agent Systems and Computer Use','Orchestration, browser agents, and when multi-agent fails',0],
 [16,'Lab 3: Production Agent','A database, voice or workflow agent, scored on its trajectory',1],
 [17,'AI Security, Guardrails and Reliability','Prompt injection, the lethal trifecta, sandboxing, guardrails',0],
 [18,'Observability, Serving and Cost Optimisation','Tracing, quantisation, caching, routing, and halving your bill',0],
 [19,'Deployment and Fine-Tuning Decisions','FastAPI, Docker, spend caps, and when fine-tuning actually pays',0],
 [20,'Capstone Demo Day and Career','Present, get assessed, and position yourself for the job',1]];
c2.forEach(([n,t,d,lab],i)=>{
  const y=1.68+i*0.52;
  s.addShape(p.ShapeType.roundRect,{x:M,y:y+0.03,w:0.42,h:0.32,fill:{color:lab?BLUED:TINT},rectRadius:0.06});
  s.addText(String(n),{x:M,y:y+0.07,w:0.42,h:0.26,fontFace:FT,fontSize:12,bold:true,color:lab?W:BLUED,align:'center',isTextBox:true,margin:0});
  s.addText(t,{x:M+0.6,y,w:5.5,h:0.38,fontFace:FT,fontSize:13.5,bold:true,color:NAVY,isTextBox:true,margin:0});
  s.addText(d,{x:6.4,y:y+0.03,w:6.2,h:0.38,fontFace:FT,fontSize:12,color:MU,isTextBox:true,margin:0});
});
s.addText('By Class 20 every one of these has produced something in your repository.',{x:M,y:6.45,w:CW,h:0.35,fontFace:FT,fontSize:13,color:MU,italic:true,isTextBox:true,margin:0});
foot(s,7,false);
s.addNotes('Point at Class 17. Security is the one most courses skip entirely and the one employers ask about. That single slide reference does a lot of selling.');

/* 8 WHAT YOU WILL HAVE BUILT */
s=dark('Six things you can show an employer','WHAT YOU WILL HAVE BUILT');
[['Class 6','An evaluated LLM tool','shipped with the eval suite that proves it behaves'],
 ['Class 8','A citing RAG system','retrieval over real documents, with a measured scorecard'],
 ['Class 11','A Bangla document assistant','ingestion through evaluation, inside a cost budget'],
 ['Class 14','A published MCP server','infrastructure other people’s agents can use'],
 ['Class 16','An agent that does a real job','scored on how it got there, not just the answer'],
 ['Class 20','Your capstone','deployed publicly, secured, traced and cost-optimised']]
.forEach(([c,t,d],i)=>{
  const x=i<3?M:6.95, y=1.8+(i%3)*1.6;
  card(s,x,y,5.73,1.42,CARD,i===5?BLUE:NAVY2);
  s.addText(c,{x:x+0.33,y:y+0.17,w:5.05,h:0.3,fontFace:FT,fontSize:11,bold:true,charSpacing:2,color:LB,isTextBox:true,margin:0});
  s.addText(t,{x:x+0.33,y:y+0.5,w:5.05,h:0.35,fontFace:FT,fontSize:16,bold:true,color:W,isTextBox:true,margin:0});
  s.addText(d,{x:x+0.33,y:y+0.88,w:5.05,h:0.4,fontFace:FT,fontSize:12.5,color:'A9C2D6',isTextBox:true,margin:0});
});
foot(s,8,true);
s.addNotes('This is the slide that answers "what do I get out of this". Portfolio evidence is what this audience is short of. Linger here longer than you want to.');

/* 9 ASSESSMENT */
s=light('How you are assessed','HOW THIS COURSE WORKS');
[['Every week','A build assignment, reviewed by your pair, with my spot-checks'],
 ['Classes 6, 11, 16','Three assessed labs, marked on working code and its evaluation report'],
 ['Class 20','Capstone, presented on Demo Day and marked against a published rubric'],
 ['Certificate','Awarded on the capstone. Attendance alone does not earn one']]
.forEach(([k,v],i)=>{
  const y=1.85+i*1.12;
  card(s,M,y,CW,0.95,i===3?TINT:W,i===3?BLUE:LINE);
  s.addText(k,{x:M+0.35,y:y+0.28,w:2.9,h:0.4,fontFace:FT,fontSize:16,bold:true,color:i===3?BLUED:NAVY,isTextBox:true,margin:0});
  s.addText(v,{x:M+3.5,y:y+0.26,w:8.1,h:0.45,fontFace:FT,fontSize:15,color:i===3?INK:MU,isTextBox:true,margin:0});
});
s.addText('You are paired in week one. Your pair reviews your code, you review theirs.',{x:M,y:6.45,w:CW,h:0.4,fontFace:FT,fontSize:15,color:INK,isTextBox:true,margin:0});
foot(s,9,false);
s.addNotes('Be blunt about the certificate on day one. It prevents a difficult conversation in week ten and it raises the seriousness of the room immediately.');

/* 10 COSTS NOTHING */
s=dark('This course costs you nothing to run','HOW THIS COURSE WORKS');
s.addText('Every class is designed against free provider tiers, open-weight models you host yourself, and free cloud notebooks. There is no paid API or cloud spend at any point in the twenty classes.',{x:M,y:1.8,w:11.4,h:1.0,fontFace:FT,fontSize:18,color:W,lineSpacing:27,isTextBox:true,margin:0});
[[M,'What you need','A laptop\nBasic Python\nFree accounts, set up today'],
 [4.79,'What you do not need','A GPU\nA paid API key\nAny machine learning background'],
 [8.93,'What that costs me','Designing every lab to fit inside free limits. That constraint is part of the course.']]
.forEach(([x,t,d])=>{
  card(s,x,3.1,3.74,2.5,CARD,NAVY2);
  s.addText(t,{x:x+0.32,y:3.35,w:3.1,h:0.4,fontFace:FT,fontSize:16,bold:true,color:LB,isTextBox:true,margin:0});
  s.addText(d,{x:x+0.32,y:3.85,w:3.1,h:1.5,fontFace:FT,fontSize:14,color:'C6D6E4',lineSpacing:21,isTextBox:true,margin:0});
});
s.addText('If a class would ever need paid access, it gets redesigned around a smaller local model instead.',{x:M,y:5.9,w:11.4,h:0.4,fontFace:FT,fontSize:14,color:DMU,italic:true,isTextBox:true,margin:0});
foot(s,10,true);
s.addNotes('This matters more to this audience than anything else in the deck. Say it plainly: nobody will hit a paywall in week six.');

/* 11 YOUR WEEK */
s=light('Your week, every week','HOW TO GET THROUGH THIS COURSE');
[[M,'1','In class','You build along, on your own machine. Watching is not learning. If your code does not run, say so in the room.'],
 [4.79,'2','Between classes','Two to three hours on the extension assignment. This is where the learning actually happens.'],
 [8.93,'3','With your pair','You review their code, they review yours. You will learn as much from reading as from writing.']]
.forEach(([x,n,t,d])=>{
  card(s,x,1.8,3.74,3.0,W,LINE);
  s.addText(n,{x:x+0.33,y:2.05,w:0.5,h:0.4,fontFace:FT,fontSize:20,bold:true,color:BLUE,isTextBox:true,margin:0});
  s.addText(t,{x:x+0.33,y:2.55,w:3.08,h:0.4,fontFace:FT,fontSize:19,bold:true,color:NAVY,isTextBox:true,margin:0});
  s.addText(d,{x:x+0.33,y:3.08,w:3.08,h:1.6,fontFace:FT,fontSize:14,color:MU,lineSpacing:20,isTextBox:true,margin:0});
});
card(s,M,5.1,CW,1.25,TINT,BLUE);
s.addText('The one rule: never stay stuck for more than a day.',{x:M+0.45,y:5.3,w:11.1,h:0.4,fontFace:FT,fontSize:18,bold:true,color:BLUED,isTextBox:true,margin:0});
s.addText('Ask the group first, then your pair, then me. Being stuck quietly for a week is the only way to fall behind in this course.',{x:M+0.45,y:5.75,w:11.1,h:0.45,fontFace:FT,fontSize:15,color:INK,isTextBox:true,margin:0});
foot(s,11,false);
s.addNotes('This is the slide that decides your completion rate. Say the one rule twice. Most beginners who drop out do so because they were stuck and embarrassed, not because the material was too hard.');

/* 12 THREE FAMILIES */
s=light('Three families of model, three reasons to pick one','THE 2026 LANDSCAPE');
[[M,'Frontier','Closed weights, used through an API','Best capability per call. You pay per token and cannot see inside.','Pick when the task is hard and volume is low'],
 [4.79,'Open-weight','Downloadable, run anywhere','Near-frontier on many tasks now. Free to run on your own machine.','Pick for volume, privacy, or zero marginal cost'],
 [8.93,'Reasoning','Spends compute before answering','Thinks in tokens you pay for. The budget is a dial you control.','Pick for multi-step problems, not for extraction']]
.forEach(([x,t,sub,d,when])=>{
  card(s,x,1.8,3.74,3.95,W,LINE);
  s.addText(t,{x:x+0.33,y:2.03,w:3.08,h:0.45,fontFace:FT,fontSize:21,bold:true,color:BLUED,isTextBox:true,margin:0});
  s.addText(sub,{x:x+0.33,y:2.53,w:3.08,h:0.4,fontFace:FT,fontSize:13,color:MU,isTextBox:true,margin:0});
  s.addText(d,{x:x+0.33,y:3.05,w:3.08,h:1.5,fontFace:FT,fontSize:14,color:INK,lineSpacing:20,isTextBox:true,margin:0});
  s.addText(when,{x:x+0.33,y:4.7,w:3.08,h:0.9,fontFace:FT,fontSize:13,bold:true,color:AM,lineSpacing:18,isTextBox:true,margin:0});
});
s.addText('Model names change every few months. The three families, and the reasons to choose between them, do not.',{x:M,y:6.1,w:CW,h:0.4,fontFace:FT,fontSize:15,bold:true,color:BLUED,isTextBox:true,margin:0});
foot(s,12,false);
s.addNotes('No model names on this slide, deliberately. Name the current ones out loud if asked, but keeping them off the deck stops it going stale between batches.');

/* 13 REASONING */
s=dark('Reasoning models and thinking budgets','THE 2026 LANDSCAPE');
s.addText('The model generates hidden tokens working the problem out before it answers you. You are billed for those tokens.',{x:M,y:1.8,w:11.4,h:0.8,fontFace:FT,fontSize:18,color:W,lineSpacing:26,isTextBox:true,margin:0});
[[M,'It earns its cost','Multi-step problems\nCode that must compile\nAnything needing verification\nAmbiguous instructions',BLUE,LB],
 [6.95,'It burns money','Structured extraction\nClassification\nFormatting and rewriting\nAnything you could regex',AM,'E8B567']]
.forEach(([x,t,d,bc,tc])=>{
  card(s,x,2.68,5.73,2.0,CARD,bc);
  s.addText(t,{x:x+0.35,y:2.86,w:5.0,h:0.4,fontFace:FT,fontSize:17,bold:true,color:tc,isTextBox:true,margin:0});
  s.addText(d,{x:x+0.35,y:3.3,w:5.0,h:1.4,fontFace:FT,fontSize:14,color:'C6D6E4',lineSpacing:20,isTextBox:true,margin:0});
});
card(s,M,4.85,CW,1.35,DEEP,AM);
s.addText('MEASURED IN TODAY\'S BUILD  ·  same model, same prompt, same 300-token ceiling',{x:M+0.35,y:5.0,w:11.3,h:0.3,fontFace:FT,fontSize:11,bold:true,charSpacing:2,color:'E8B567',isTextBox:true,margin:0});
s.addText('effort=low     126 tokens     answered         $0.000044\neffort=high    300 tokens     EMPTY ANSWER     $0.000096',{x:M+0.35,y:5.38,w:11.3,h:0.72,fontFace:MONO,fontSize:13,color:W,lineSpacing:19,isTextBox:true,margin:0});
s.addText('Twice the price to return nothing at all. The budget is a dial, not a switch.',{x:M,y:6.38,w:11.4,h:0.4,fontFace:FT,fontSize:16,bold:true,color:LB,isTextBox:true,margin:0});
foot(s,13,true);
s.addNotes('Run the three-effort cell from the notebook live if you have time. The high-effort row returning an empty string at double the price is the moment this lands. Connect it to the spend guard you build in forty minutes.');

/* 14 MODEL CARD */
s=light('How to read a model card','THE SKILL, NOT THE SNAPSHOT');
[[M,'Look for','Context window, in and out\nModalities it accepts\nKnowledge cutoff\nTool and structured-output support\nLicence, for open weights\nWhich evals, on what data',BLUE,BLUED],
 [6.95,'Ignore','"Most capable model ever"\nA benchmark with no baseline\nA chart with no axis labels\nComparisons against last year\nAnything without a number',AM,AM]]
.forEach(([x,t,d,bc,tc])=>{
  card(s,x,1.8,5.73,3.95,W,bc);
  s.addText(t,{x:x+0.38,y:2.05,w:4.9,h:0.45,fontFace:FT,fontSize:20,bold:true,color:tc,isTextBox:true,margin:0});
  s.addText(d,{x:x+0.38,y:2.63,w:4.9,h:2.85,fontFace:FT,fontSize:15,color:INK,lineSpacing:24,isTextBox:true,margin:0});
});
s.addText('We are about to open a real one together. Bring it up on your own screen as I do.',{x:M,y:6.1,w:CW,h:0.4,fontFace:FT,fontSize:16,bold:true,color:BLUED,isTextBox:true,margin:0});
foot(s,14,false);
s.addNotes('Do this live. Any current frontier model card, shared screen, read against this list. Five minutes. It is the most transferable thing in the first half of the class.');

/* 15 PRICING */
s=light('How to read a pricing page: three numbers','THE SKILL, NOT THE SNAPSHOT');
[[M,'Input','What you send','Cheapest of the three'],
 [4.79,'Output','What it sends back','Usually 3 to 5 times input'],
 [8.93,'Cached input','What you resend','Often about a tenth of input']]
.forEach(([x,t,sub,note])=>{
  card(s,x,1.78,3.74,1.72,W,LINE);
  s.addText(t,{x:x+0.33,y:1.97,w:3.08,h:0.4,fontFace:FT,fontSize:20,bold:true,color:BLUED,isTextBox:true,margin:0});
  s.addText(sub,{x:x+0.33,y:2.44,w:3.08,h:0.35,fontFace:FT,fontSize:14,color:INK,isTextBox:true,margin:0});
  s.addText(note,{x:x+0.33,y:2.83,w:3.08,h:0.4,fontFace:FT,fontSize:13,color:MU,isTextBox:true,margin:0});
});
card(s,M,3.8,CW,2.0,NAVY,NAVY);
s.addText('Worked example  ·  example rates of $3 per M in, $15 per M out',{x:M+0.4,y:4.0,w:11.2,h:0.35,fontFace:FT,fontSize:13,bold:true,color:LB,isTextBox:true,margin:0});
s.addText('2,000-token prompt + 500-token answer, run 1,000 times',{x:M+0.4,y:4.4,w:11.2,h:0.35,fontFace:FT,fontSize:16,color:W,isTextBox:true,margin:0});
s.addText('in:  2,000 × 1,000 = 2M tokens  →  $6.00          out:  500 × 1,000 = 0.5M tokens  →  $7.50          total  $13.50',{x:M+0.4,y:4.85,w:11.2,h:0.4,fontFace:FT,fontSize:14,color:'C6D6E4',isTextBox:true,margin:0});
s.addText('Output is a third of the tokens and more than half the bill. Answer length is a cost decision.',{x:M+0.4,y:5.3,w:11.2,h:0.4,fontFace:FT,fontSize:14,bold:true,color:LB,isTextBox:true,margin:0});
s.addText('Thinking tokens bill as output. These rates are an example, not a quote. In the build we pull the live price list straight from the API, which is the only version that is never stale.',{x:M,y:6.05,w:CW,h:0.4,fontFace:FT,fontSize:14,color:MU,italic:true,isTextBox:true,margin:0});
foot(s,15,false);
s.addNotes('Do the arithmetic on screen, slowly. Most of the room has never multiplied this out and the result surprises them every time.');

/* 16 BUILD INTRO */
s=p.addSlide(); s.background={color:BLUED};
s.addText('LIVE BUILD  ·  25 MINUTES',{x:M,y:1.6,w:CW,h:0.3,fontFace:FT,fontSize:13,bold:true,charSpacing:3,color:LB,isTextBox:true,margin:0});
s.addText('Your first LLM call, with a cost counter and a hard spending cap',{x:M,y:2.1,w:11.4,h:1.6,fontFace:FT,fontSize:36,bold:true,color:W,lineSpacing:46,isTextBox:true,margin:0});
s.addText('By the end of this block your script answers a question, prints the tokens it used and what they cost, and refuses to run at all if the call would push you past your budget.',{x:M,y:4.0,w:11.0,h:1.0,fontFace:FT,fontSize:18,color:'C9E0F2',lineSpacing:26,isTextBox:true,margin:0});
s.addText('Everyone gets this working before we move on. Raise your hand early, not at the end.',{x:M,y:5.3,w:11.0,h:0.5,fontFace:FT,fontSize:16,bold:true,color:W,isTextBox:true,margin:0});
s.addNotes('Say why this is the very first thing you build: a cost guard on day one means nobody is afraid to experiment for the next nineteen classes. Fear of the bill is what stops beginners practising.');

/* 17 BUILD 1 */
s=dark('Step 1  ·  Accounts, environment, repo','LIVE BUILD');
[['1','Create your free Groq account and key','Groq, with a q. It serves open-weight models fast, on a free tier. Not Grok, the xAI model.'],
 ['2','Create the project and virtual environment','One folder for the whole course. You use it in all twenty classes.'],
 ['3','Keys in a .env file, never in code','And .env in .gitignore before your first commit.'],
 ['4','Initialise the repository and push','This repo becomes your portfolio by Class 20.']]
.forEach(([n,t,d],i)=>{
  const y=1.9+i*1.14;
  s.addShape(p.ShapeType.roundRect,{x:M,y,w:0.5,h:0.5,fill:{color:BLUE},rectRadius:0.1});
  s.addText(n,{x:M,y:y+0.08,w:0.5,h:0.35,fontFace:FT,fontSize:17,bold:true,color:W,align:'center',isTextBox:true,margin:0});
  s.addText(t,{x:M+0.78,y,w:11.2,h:0.4,fontFace:FT,fontSize:18,bold:true,color:W,isTextBox:true,margin:0});
  s.addText(d,{x:M+0.78,y:y+0.46,w:11.2,h:0.45,fontFace:FT,fontSize:14,color:DMU,isTextBox:true,margin:0});
});
s.addText('Groq keys start with gsk_ and talk to api.groq.com. Grok keys start with xai-. Read the prefix, not the brand you remember.',{x:M,y:6.33,w:11.4,h:0.4,fontFace:MONO,fontSize:13,color:'E8B567',isTextBox:true,margin:0});
foot(s,17,true);
s.addNotes('Hard-stop this step at ten minutes. Anyone still broken pairs with a working neighbour and shares a screen. The Groq versus Grok confusion will happen in the room, so get ahead of it here: it costs people an afternoon.');

/* 18 BUILD 2 */
s=dark('Step 2  ·  Call, count, cost','LIVE BUILD');
s.addText('Three things every call in this course will report back.',{x:M,y:1.8,w:11.4,h:0.4,fontFace:FT,fontSize:16,color:DMU,isTextBox:true,margin:0});
card(s,M,2.4,CW,2.45,DEEP,NAVY2);
s.addText('r = client.chat.completions.create(model=MODEL, max_tokens=512, messages=[...])\n\nu    = r.usage\ncost = u.prompt_tokens/1e6*RATE_IN + u.completion_tokens/1e6*RATE_OUT\nspend.total += cost\n\nprint(f"{u.prompt_tokens} in  {u.completion_tokens} out  ${cost:.8f}")',
 {x:M+0.4,y:2.65,w:11.2,h:2.0,fontFace:MONO,fontSize:14,color:'A8D5A8',lineSpacing:21,isTextBox:true,margin:0});
card(s,M,5.05,5.73,1.35,DEEP,BLUE);
s.addText('What it actually printed',{x:M+0.33,y:5.22,w:5.05,h:0.35,fontFace:FT,fontSize:15,bold:true,color:LB,isTextBox:true,margin:0});
s.addText('103 in  130 out  $0.00004672',{x:M+0.33,y:5.62,w:5.05,h:0.35,fontFace:MONO,fontSize:14,color:W,isTextBox:true,margin:0});
s.addText('Tokens are the unit. Not words, not characters.',{x:M+0.33,y:6.0,w:5.05,h:0.3,fontFace:FT,fontSize:12,color:'C6D6E4',isTextBox:true,margin:0});
card(s,6.95,5.05,5.73,1.35,CARD,AM);
s.addText('Now multiply it',{x:7.28,y:5.22,w:5.05,h:0.35,fontFace:FT,fontSize:15,bold:true,color:'E8B567',isTextBox:true,margin:0});
s.addText('1,000 → $0.05      1,000,000 → $46.72',{x:7.28,y:5.62,w:5.05,h:0.35,fontFace:MONO,fontSize:13,color:W,isTextBox:true,margin:0});
s.addText('A tiny number times a user base is a real bill.',{x:7.28,y:6.0,w:5.05,h:0.3,fontFace:FT,fontSize:12,color:'C6D6E4',isTextBox:true,margin:0});
foot(s,18,true);
s.addNotes('Type this live, do not paste. They need to see the usage object come back from a real response. The two numbers on this slide are from an actual run of the Class 1 notebook, so if their output is in the same range they know they are correct. Then do the multiplication on screen.');

/* 19 BUILD 3 */
s=dark('Step 3  ·  The guard that refuses to spend','LIVE BUILD');
s.addText('A cost counter tells you what you spent. A guard stops you spending it. Estimate before the call, not after.',{x:M,y:1.8,w:11.4,h:0.5,fontFace:FT,fontSize:17,color:W,isTextBox:true,margin:0});
card(s,M,2.5,CW,2.5,DEEP,BLUE);
s.addText('BUDGET = 0.05          # dollars, for the whole session\n\ndef guarded_call(messages, max_out, model=MODEL):\n    est = estimate_cost(messages, max_out, *rates(model))\n    if spend.total + est > BUDGET:\n        raise RuntimeError(f"Refused. {spend.total:.6f} + {est:.6f} > {BUDGET}")\n    r = client.chat.completions.create(...)\n    return r, r.choices[0].finish_reason        # always read this',
 {x:M+0.4,y:2.75,w:11.2,h:2.1,fontFace:MONO,fontSize:13,color:'A8D5A8',lineSpacing:20,isTextBox:true,margin:0});
[[M,'Set the cap twice',"In code, as above, and as a hard limit in the provider dashboard. Code you can edit by accident at 2am; the dashboard limit you cannot.",BLUE,LB],
 [6.95,"finish_reason == 'length'","Means you cut the answer off and paid in full for it. On a reasoning model you can get an empty string back. It is never an error, so you must check.",AM,'E8B567']]
.forEach(([x,t,d,bc,tc])=>{
  card(s,x,5.22,5.73,1.42,CARD,bc);
  s.addText(t,{x:x+0.33,y:5.38,w:5.05,h:0.35,fontFace:FT,fontSize:15,bold:true,color:tc,isTextBox:true,margin:0});
  s.addText(d,{x:x+0.33,y:5.76,w:5.05,h:0.82,fontFace:FT,fontSize:12,color:'C6D6E4',lineSpacing:17,isTextBox:true,margin:0});
});
foot(s,19,true);
s.addNotes('Demonstrate the failure. Set BUDGET tiny, run it, let it raise in front of them. Watching it refuse is what makes them trust it. Then point at the right-hand card and tie it back to the reasoning slide: the empty answer they saw earlier is exactly this.');

/* 20 CLOSE */
s=p.addSlide(); s.background={color:NAVY};
s.addImage({path:'logo.png',x:M,y:0.55,w:0.72,h:0.65});
s.addText('BEFORE THE NEXT CLASS',{x:M,y:1.6,w:CW,h:0.3,fontFace:FT,fontSize:12,bold:true,charSpacing:3,color:BLUE,isTextBox:true,margin:0});
s.addText('Your first assignment',{x:M,y:2.0,w:CW,h:0.6,fontFace:FT,fontSize:32,bold:true,color:W,isTextBox:true,margin:0});
card(s,M,2.8,CW,1.75,CARD,BLUE);
s.addText('Run the same prompt against three models. Push the notebook with your outputs visible, class1_results.json, and a three-line README: which model you would put in production, what it costs per thousand requests, and why you rejected the other two.',
 {x:M+0.4,y:3.02,w:11.2,h:1.35,fontFace:FT,fontSize:17,color:W,lineSpacing:26,isTextBox:true,margin:0});
[[M,'Next class','Class 2: AI IDE Mastery. Cursor, Antigravity and agentic coding. Come with your repo working.'],
 [6.95,'The one thing to remember','The README is the marked part. Anyone can run three calls. The judgement is the deliverable.']]
.forEach(([x,t,d])=>{
  s.addText(t,{x,y:4.85,w:5.7,h:0.35,fontFace:FT,fontSize:14,bold:true,color:LB,isTextBox:true,margin:0});
  s.addText(d,{x,y:5.25,w:5.7,h:1.0,fontFace:FT,fontSize:16,color:'C6D6E4',lineSpacing:23,isTextBox:true,margin:0});
});
s.addText('Tahmid Rahman  ·  aiwithtahmid.com  ·  Questions now, or in the group',{x:M,y:6.8,w:CW,h:0.35,fontFace:FT,fontSize:12,color:DMU,isTextBox:true,margin:0});
s.addNotes('Read the assignment out loud and confirm everyone has pushed something before they leave. The first assignment sets the completion rate for the whole course.');

p.writeFile({fileName:'AI-Engineering-MasterClass-Class-1.pptx'}).then(f=>console.log('written',f));
