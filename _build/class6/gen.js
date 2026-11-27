const pptxgen = require('pptxgenjs');
const p = new pptxgen();
p.layout = 'LAYOUT_WIDE';
p.author = 'Tahmid Rahman'; p.company = 'AI with Tahmid';
p.title = 'AI Engineering MasterClass - Class 6: Lab 1, Evaluation and Error Analysis';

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
function foot(s,n,d){s.addText('AI Engineering MasterClass  ·  Class 6',{x:M,y:6.92,w:7,h:0.28,fontFace:FT,fontSize:10,color:d?FMU:MU,isTextBox:true,margin:0});
  s.addText(n+' / '+N,{x:11.5,y:6.92,w:1.18,h:0.28,fontFace:FT,fontSize:10,color:d?FMU:MU,align:'right',isTextBox:true,margin:0});}
function card(s,x,y,w,h,f,b){s.addShape(p.ShapeType.roundRect,{x,y,w,h,fill:{color:f},line:{color:b,width:1},rectRadius:0.08});}
function tx(s,t,o){s.addText(t,Object.assign({fontFace:FT,isTextBox:true,margin:0,valign:'top'},o));}
function code(s,t,x,y,w,h,fs){card(s,x,y,w,h,DEEP,NAVY2);tx(s,t,{x:x+0.3,y:y+0.2,w:w-0.5,h:h-0.3,fontFace:MONO,fontSize:fs||12.5,color:GREEN,lineSpacing:(fs||12.5)*1.45});}
let s;

/* 1 TITLE */
s=p.addSlide(); s.background={color:NAVY};
s.addImage({path:'logo.png',x:M,y:0.6,w:0.85,h:0.76});
tx(s,'AI ENGINEERING MASTERCLASS  ·  CLASS 6 OF 20  ·  ASSESSED LAB 1',{x:M,y:2.0,w:CW,h:0.3,fontSize:13,bold:true,charSpacing:3,color:LB});
tx(s,'Evaluation &\nError Analysis',{x:M,y:2.5,w:11.4,h:1.9,fontSize:42,bold:true,color:W,lineSpacing:52});
tx(s,'Find out why your tool fails, fix the biggest cause, and prove the fix helped without breaking anything else.',{x:M,y:4.6,w:10.6,h:0.8,fontSize:16,color:'BBD3E6',lineSpacing:24});
tx(s,'Tahmid Rahman  ·  AI Lead Engineer & Consultant  ·  aiwithtahmid.com',{x:M,y:6.8,w:CW,h:0.35,fontSize:12,color:DMU});
s.addNotes('Say up front that this is the first assessed lab. The brief and rubric are in the folder. Today has a guided half and an assessed half.');

/* 2 WHERE WE ARE */
s=light('Five classes of building. Now we measure.','WHERE WE ARE');
[['Class 1','Cost and spend guards'],['Class 2','Agents, plans, tests'],['Class 3','Tokens and model choice'],['Class 4','Schemas, tools, versioned prompts'],['Class 5','What goes into context']]
.forEach(([t,d],i)=>{const x=M+i*2.42;card(s,x,1.8,2.2,1.35,W,LINE);
  tx(s,t,{x:x+0.2,y:1.95,w:1.9,h:0.35,fontSize:14,bold:true,color:BLUED});
  tx(s,d,{x:x+0.2,y:2.35,w:1.9,h:0.7,fontSize:12.5,color:INK,lineSpacing:17});});
card(s,M,3.45,CW,1.3,TINT,BLUE);
tx(s,'Class 6: you can build a tool. Can you prove it works, find out exactly where it does not, and make it better without making it worse?',{x:M+0.35,y:3.62,w:11.3,h:1.0,fontSize:16,bold:true,color:BLUED,lineSpacing:23});
[[M,'Guided half','This notebook: evaluate the Class 4 triage tool together, find its failures, fix the biggest, check for regressions.'],
 [6.95,'Assessed half','LAB1_BRIEF.md: do the same for a tool of your own. Due before Class 7, marked out of 100.']]
.forEach(([x,t,d])=>{card(s,x,5.0,5.73,1.45,W,LINE);
  tx(s,t,{x:x+0.35,y:5.15,w:5,h:0.35,fontSize:15,bold:true,color:NAVY});
  tx(s,d,{x:x+0.35,y:5.55,w:5.05,h:0.8,fontSize:13,color:MU,lineSpacing:18});});
foot(s,2,false);
s.addNotes('Every earlier class touched this: the Class 2 tests, the Class 3 six-task eval, the Class 4 prompt test. Today it becomes a method.');

/* 3 AGENDA */
s=dark('Today, in ninety minutes','AGENDA');
[['0:00','Why "it looks good" is not a result','8 min',false],
 ['0:08','Building an eval set, keeping traces, measuring','12 min',false],
 ['0:20','Error analysis: the step everyone skips','15 min',false],
 ['0:35','Guided lab: v2, v3, and a regression','25 min',true],
 ['1:00','Your lab: the brief, the rubric, start building','15 min',true],
 ['1:15','Open Q and A','15 min',false]]
.forEach(([t,l,d,b],i)=>{const y=1.8+i*0.72;
  tx(s,t,{x:M,y,w:1.0,h:0.4,fontFace:MONO,fontSize:15,bold:true,color:LB});
  tx(s,l,{x:M+1.25,y,w:9.0,h:0.4,fontSize:17,bold:b,color:b?W:'D7E4EF'});
  tx(s,d,{x:10.6,y,w:2.08,h:0.4,fontSize:13,color:DMU,align:'right'});});
tx(s,'Every result in this deck comes from the Class 6 notebook, run on 19 November 2026. Your runs will be close.',{x:M,y:6.25,w:11.6,h:0.5,fontSize:13,italic:true,color:DMU});
foot(s,3,true);
s.addNotes('More lab time than usual: forty minutes hands-on. Keep the teaching tight.');

/* 4 VIBES */
s=light('"It looks good" is not a result','WHY EVALUATE');
[[M,'Trying it by hand','You type five messages you thought of. They work. You ship.','You tested what you expected. Users send what you did not.',AM,AMT],
 [6.95,'An eval set','Forty messages chosen to cover every label, every language, and the hard cases, with answers written in advance.','The Class 4 tool scored 35 out of 40. Five real failures, found before any customer met them.',BLUE,TINT]]
.forEach(([x,t,d,v,c,f])=>{card(s,x,1.8,5.73,3.3,f,c);
  tx(s,t,{x:x+0.35,y:1.98,w:5,h:0.45,fontSize:19,bold:true,color:c===AM?AM:BLUED});
  tx(s,d,{x:x+0.35,y:2.6,w:5.05,h:1.2,fontSize:14,color:INK,lineSpacing:20});
  tx(s,v,{x:x+0.35,y:3.95,w:5.05,h:1.0,fontSize:14,bold:true,color:c===AM?AM:BLUED,lineSpacing:20});});
card(s,M,5.35,CW,1.1,NAVY,NAVY);
tx(s,'An eval set is to an LLM tool what tests were to the code in Class 2: the only way to know, rather than hope.',{x:M+0.35,y:5.52,w:11.3,h:0.8,fontSize:16,bold:true,color:W,lineSpacing:22});
foot(s,4,false);
s.addNotes('Ask: who tested their Class 4 homework with more than ten messages? Usually nobody. That is normal, and it is what today fixes.');

/* 5 THE LOOP */
s=dark('The evaluation loop','WHY EVALUATE');
const steps=[['Build','an eval set'],['Run','and keep traces'],['Measure','totals and slices'],['Read','every failure'],['Group','into categories'],['Fix','the biggest one'],['Re-run','everything']];
steps.forEach(([t,d],i)=>{const x=M+i*1.73;
  s.addShape(p.ShapeType.roundRect,{x,y:2.2,w:1.5,h:1.5,fill:{color:(i===3||i===4)?BLUE:NAVY2},line:{color:(i===3||i===4)?LB:BLUED,width:1},rectRadius:0.08});
  tx(s,t,{x:x+0.05,y:2.45,w:1.4,h:0.4,fontSize:16,bold:true,color:W,align:'center'});
  tx(s,d,{x:x+0.1,y:2.95,w:1.3,h:0.6,fontSize:11.5,color:SOFT,align:'center',lineSpacing:15});
  if(i<6)s.addShape(p.ShapeType.rightArrow,{x:x+1.51,y:2.8,w:0.2,h:0.28,fill:{color:LB},line:{color:LB}});});
tx(s,'↻ then again, with the next category',{x:6.0,y:3.85,w:6.68,h:0.3,fontSize:12.5,color:DMU,align:'right'});
card(s,M,4.5,CW,1.9,CARD,AM);
tx(s,'The two highlighted steps are where the learning is.',{x:M+0.35,y:4.68,w:11.3,h:0.4,fontSize:16,bold:true,color:AML});
tx(s,'Most people build a set, run it, see a score, and start changing the prompt at random. Reading the failures and grouping them tells you which change to make, and why.',{x:M+0.35,y:5.15,w:11.3,h:1.1,fontSize:14,color:SOFT,lineSpacing:20});
foot(s,5,true);
s.addNotes('Keep this slide visible while you run the guided lab. Point at each step as you reach it in the notebook.');

/* 6 EVAL SET */
s=light('Building an eval set','STEP 1');
card(s,M,1.75,5.3,4.7,W,LINE);
tx(s,'Our set: 40 support messages',{x:M+0.35,y:1.92,w:4.8,h:0.4,fontSize:16,bold:true,color:BLUED});
tx(s,'English    14\nBangla     14\nBanglish   12\n\nlate_delivery 10   wrong_item 9\nrefund 7   payment 7   other 7',{x:M+0.35,y:2.45,w:4.8,h:2.2,fontFace:MONO,fontSize:14,color:INK,lineSpacing:21});
tx(s,'Hard cases on purpose: shop-policy cases, order numbers in Bangla digits, two orders in one message, sarcasm, no order ID.',{x:M+0.35,y:4.85,w:4.75,h:1.4,fontSize:13,color:MU,lineSpacing:18});
[['Coverage before size','Every label, every language, several times each. Forty well-chosen beats four hundred easy.'],
 ['Hard cases on purpose','A set of easy cases tells you nothing. Write down why each hard one is hard.'],
 ['Labels written by a human','When two people disagree on a label, that is a finding: your definition is unclear.'],
 ['Never let a model label','It would be marking its own exam.']]
.forEach(([t,d],i)=>{const y=1.75+i*1.18;card(s,6.2,y,6.48,1.05,i===3?AMT:TINT,i===3?AM:BLUE);
  tx(s,t,{x:6.5,y:y+0.13,w:5.9,h:0.35,fontSize:15,bold:true,color:i===3?AM:BLUED});
  tx(s,d,{x:6.5,y:y+0.5,w:5.95,h:0.5,fontSize:12.5,color:INK,lineSpacing:16});});
foot(s,6,false);
s.addNotes('The point about label disagreements comes from Shankar and colleagues: people discover what their criteria really are by grading real outputs. Expect your definitions to change while you label.');

/* 7 TRACES */
s=dark('Keep a trace of every call','STEP 2');
code(s,'{\n "id": "T16",\n "output": {"order_id": null, "issue": "wrong_item",\n            "urgency": 3, "language": "bn"},\n "finish": "stop",\n "in_tokens": 531, "out_tokens": 140,\n "cost": 0.0000818,\n "seconds": 1.67,\n "version": "v2", "model": "openai/gpt-oss-20b"\n}',M,1.75,7.0,4.3,13);
[['Why keep them','Error analysis means reading them. You cannot read what you did not save.'],
 ['Saved as they arrive','If the run stops halfway, run it again and it continues. You never pay twice.'],
 ['Spot the bug already','The message said ৪৫৬৭. The trace says order_id: null. That is a failure, waiting to be read.']]
.forEach(([t,d],i)=>{const y=1.75+i*1.45;card(s,7.95,y,4.73,1.3,CARD,i===2?AM:NAVY2);
  tx(s,t,{x:8.25,y:y+0.15,w:4.2,h:0.35,fontSize:15,bold:true,color:i===2?AML:LB});
  tx(s,d,{x:8.25,y:y+0.55,w:4.25,h:0.7,fontSize:12.5,color:SOFT,lineSpacing:17});});
foot(s,7,true);
s.addNotes('This is a real trace from our run. lab1.py writes one line like this per call into traces/v2.jsonl.');

/* 8 MEASURE */
s=light('Measure: one number is never enough','STEP 3');
[[M,'35 / 40','fully correct (88%)','Issue and order ID both right',BLUE],[4.79,'38 / 40','issue label right','The label alone looks better',NAVY2],[8.93,'37 / 40','order ID right','Three tickets with no order number',AM]]
.forEach(([x,n,u,d,c])=>{card(s,x,1.8,3.74,1.9,W,c===NAVY2?LINE:c);
  tx(s,n,{x:x+0.3,y:1.95,w:3.2,h:0.7,fontSize:32,bold:true,color:c===AM?AM:(c===BLUE?BLUED:NAVY)});
  tx(s,u,{x:x+0.3,y:2.7,w:3.2,h:0.35,fontSize:14,bold:true,color:INK});
  tx(s,d,{x:x+0.3,y:3.1,w:3.2,h:0.5,fontSize:12.5,color:MU});});
tx(s,'By language (a slice)',{x:M,y:4.0,w:5,h:0.35,fontSize:15,bold:true,color:NAVY});
tx(s,'English    12 / 14\nBangla     12 / 14\nBanglish   11 / 12',{x:M,y:4.45,w:5,h:1.2,fontFace:MONO,fontSize:15,color:INK,lineSpacing:22});
card(s,6.95,4.0,5.73,2.45,NAVY,NAVY);
tx(s,'Cost per correct answer',{x:7.3,y:4.17,w:5,h:0.35,fontSize:15,bold:true,color:LB});
tx(s,'$0.000076',{x:7.3,y:4.6,w:5,h:0.7,fontSize:30,bold:true,color:W});
tx(s,'The number a business cares about. Cost per call hides the calls that were wasted on wrong answers.',{x:7.3,y:5.4,w:5.05,h:0.9,fontSize:12.5,color:SOFT,lineSpacing:17});
foot(s,8,false);
s.addNotes('Slices look even here, but the failures are not evenly spread: three of five are Bangla-digit order numbers. The slice hides that; reading the failures shows it.');

/* 9 CONFUSION */
s=dark('Which labels get confused with which','STEP 3');
const L=['late_delivery','wrong_item','refund','payment','other'];
const Mx=[[9,1,0,0,0],[0,9,0,0,0],[0,0,7,0,0],[0,0,0,7,0],[0,0,1,0,6]];
tx(s,'expected  ↓     got  →',{x:M,y:1.75,w:3,h:0.3,fontSize:11.5,color:DMU});
L.forEach((l,j)=>tx(s,l,{x:M+2.3+j*1.45,y:2.1,w:1.4,h:0.3,fontFace:MONO,fontSize:11,color:LB,align:'center'}));
Mx.forEach((row,i)=>{const y=2.5+i*0.62;
  tx(s,L[i],{x:M,y:y+0.13,w:2.2,h:0.35,fontFace:MONO,fontSize:12,color:LB,align:'right'});
  row.forEach((v,j)=>{const diag=i===j, f=diag?BLUED:(v?AM:CARD);
    s.addShape(p.ShapeType.rect,{x:M+2.3+j*1.45,y,w:1.4,h:0.56,fill:{color:f},line:{color:NAVY,width:1}});
    tx(s,v?String(v):'·',{x:M+2.3+j*1.45,y:y+0.12,w:1.4,h:0.35,fontSize:15,bold:true,color:W,align:'center'});});});
card(s,M+9.75,2.1,2.28,3.6,CARD,AM);
tx(s,'Off the diagonal = a mistake.\n\nOne late delivery called wrong_item.\n\nOne "other" called refund.',{x:M+9.95,y:2.3,w:1.95,h:3.3,fontSize:12.5,color:W,lineSpacing:18});
tx(s,'Version v2, 40 messages. The matrix shows label mistakes only: the three missing order IDs do not appear here at all. Always look at more than one view.',{x:M,y:5.85,w:11.6,h:0.7,fontSize:13.5,color:LB,lineSpacing:19});
foot(s,9,true);
s.addNotes('The point at the bottom matters: the biggest failure category is invisible in the confusion matrix, because the labels were right.');

/* 10 SECTION */
s=p.addSlide(); s.background={color:BLUED};
tx(s,'STEP 4',{x:M,y:1.9,w:CW,h:0.3,fontSize:13,bold:true,charSpacing:3,color:LB});
tx(s,'Error analysis',{x:M,y:2.4,w:11.4,h:1.0,fontSize:42,bold:true,color:W});
tx(s,'The step everyone skips, and the one that tells you what to do next. A score tells you how often you fail. Reading the failures tells you why.',{x:M,y:3.7,w:11.0,h:1.4,fontSize:19,color:'C9E0F2',lineSpacing:27});
s.addNotes('Slow down here. This is the skill that separates people who improve their tools from people who poke at prompts.');

/* 11 THREE MOVES */
s=light('Error analysis in three moves','STEP 4');
[['1','Open coding','Read each failure. Write one plain sentence about what went wrong, in your own words. No categories yet.'],
 ['2','Axial coding','Group the notes into categories. Husain and Shankar call this the most important step.'],
 ['3','Count','How many failures in each category? Fix the biggest first.']]
.forEach(([n,t,d],i)=>{const x=M+i*4.14;card(s,x,1.8,3.74,2.9,i===1?TINT:W,i===1?BLUE:LINE);
  tx(s,n,{x:x+0.3,y:1.95,w:0.6,h:0.6,fontSize:30,bold:true,color:BLUE});
  tx(s,t,{x:x+0.3,y:2.6,w:3.2,h:0.4,fontSize:18,bold:true,color:INK});
  tx(s,d,{x:x+0.3,y:3.1,w:3.2,h:1.5,fontSize:13.5,color:MU,lineSpacing:19});});
card(s,M,5.0,CW,1.45,NAVY,NAVY);
tx(s,'How many to read?',{x:M+0.35,y:5.15,w:4,h:0.35,fontSize:15,bold:true,color:LB});
tx(s,'Read at least 30 traces yourself before trusting any shortcut. Stop when new failures stop showing you anything new. With 40 examples, read all of them.',{x:M+0.35,y:5.55,w:11.3,h:0.8,fontSize:14,color:W,lineSpacing:20});
foot(s,11,false);
s.addNotes('Source: Hamel Husain and Shreya Shankar\'s evals FAQ, 2025. When starting out, note the first thing that went wrong in each trace: early mistakes cause later ones.');

/* 12 FIVE FAILURES */
s=dark('Our five failures, read one by one','STEP 4');
const F=[['T12','I ordered two things: S1001 arrived fine, but S1002 never came.','wanted late_delivery, got wrong_item',false],
 ['T14','Please cancel order U4040 before it ships.','wanted other, got refund',false],
 ['T16','অর্ডার নম্বর ৪৫৬৭, ভুল সাইজ পাঠিয়েছেন।','order ID 4567 came back null',true],
 ['T24','অর্ডার নম্বর ৮৮২১ এখনো পৌঁছায়নি, দশ দিন হয়ে গেল!','order ID 8821 came back null',true],
 ['T33','order no ৫৫৫৫ ekhono ashe nai','order ID 5555 came back null',true]];
F.forEach(([id,m,w,bn],i)=>{const y=1.75+i*0.95;card(s,M,y,CW,0.82,CARD,i>=2?AM:NAVY2);
  tx(s,id,{x:M+0.25,y:y+0.22,w:0.8,h:0.35,fontFace:MONO,fontSize:14,bold:true,color:LB});
  tx(s,m,{x:M+1.15,y:y+0.2,w:7.0,h:0.4,fontSize:13.5,color:W,fontFace:bn?BN:FT});
  tx(s,w,{x:M+8.3,y:y+0.23,w:3.6,h:0.35,fontSize:12.5,color:i>=2?AML:SOFT});});
tx(s,'Before the next slide: what would you call each one?',{x:M,y:6.55,w:11.6,h:0.35,fontSize:14,italic:true,color:DMU});
foot(s,12,true);
s.addNotes('Do this as a room exercise. Give them one minute to write their own note for each failure, then compare with the next slide.');

/* 13 CATEGORIES */
s=light('Grouped and counted','STEP 4');
[['3','Older Bangla-digit order ID dropped','T16, T24, T33',AM,AMT],['1','Two orders in one message','T12',BLUE,W],['1','Label definition unclear','T14: cancelling is not in the "other" definition',BLUE,W]]
.forEach(([n,t,d,c,f],i)=>{const y=1.8+i*1.25;card(s,M,y,CW,1.08,f,c===AM?AM:LINE);
  tx(s,n,{x:M+0.35,y:y+0.18,w:0.9,h:0.7,fontSize:36,bold:true,color:c===AM?AM:BLUED});
  tx(s,t,{x:M+1.4,y:y+0.15,w:6.5,h:0.4,fontSize:17,bold:true,color:INK});
  tx(s,d,{x:M+1.4,y:y+0.58,w:10.3,h:0.4,fontSize:13,color:MU});});
card(s,M,5.65,CW,0.85,NAVY,NAVY);
tx(s,'The biggest category is the Class 4 regression, still here. Every Bangla customer with an older order gets a ticket with no order number.',{x:M+0.35,y:5.78,w:11.3,h:0.6,fontSize:14.5,bold:true,color:W,lineSpacing:20});
foot(s,13,false);
s.addNotes('Three out of forty sounds small. It is a whole group of real customers, all of them Bangla speakers with older orders. That is why we fix it first.');

/* 14 FIX ONE THING */
s=dark('Fix the biggest category: one change','STEP 5');
code(s,'- Order IDs are always one capital letter and four digits:\n  write a1234 as A1234.\n\n+ Most order IDs are one capital letter and four digits:\n+ write a1234 as A1234.\n+ Older orders have IDs of four digits and no letter, for\n+ example 4567. These are valid order IDs: return them as\n+ digits, converting Bangla digits to English digits.',M,1.75,7.6,3.9,13);
[['One change at a time','Change three things and the score moves: which change did it? You will never know.'],
 ['Aimed at a category','Not "make the prompt better". This exact sentence caused three failures.']]
.forEach(([t,d],i)=>{const y=1.75+i*1.95;card(s,8.55,y,4.13,1.8,CARD,NAVY2);
  tx(s,t,{x:8.85,y:y+0.17,w:3.6,h:0.35,fontSize:15,bold:true,color:LB});
  tx(s,d,{x:8.85,y:y+0.6,w:3.6,h:1.1,fontSize:13,color:SOFT,lineSpacing:18});});
tx(s,'prompts/triage_v2.md  →  prompts/triage_v3.md. The whole diff, nothing else changed.',{x:M,y:5.95,w:11.6,h:0.4,fontSize:13.5,color:DMU});
foot(s,14,true);
s.addNotes('Show the real diff from the notebook cell. Students should see that the fix is tiny and targeted.');

/* 15 V3 RESULT */
s=light('Re-run everything: fixed three, broke one','STEP 5');
[[M,'v2','35 / 40','Bangla 12 / 14',NAVY2,MU],[4.79,'v3','37 / 40','Bangla 14 / 14, order IDs 40 / 40',BLUE,BLUED]]
.forEach(([x,v,sc,d,b,c])=>{card(s,x,1.8,3.74,1.9,W,b===BLUE?BLUE:LINE);
  tx(s,v,{x:x+0.3,y:1.95,w:1,h:0.4,fontFace:MONO,fontSize:18,bold:true,color:c});
  tx(s,sc,{x:x+0.3,y:2.4,w:3.2,h:0.7,fontSize:32,bold:true,color:NAVY});
  tx(s,d,{x:x+0.3,y:3.15,w:3.3,h:0.4,fontSize:12.5,color:MU});});
card(s,8.93,1.8,3.75,1.9,TINT,BLUE);
tx(s,'Fixed',{x:9.2,y:1.95,w:3.2,h:0.35,fontSize:15,bold:true,color:BLUED});
tx(s,'T16, T24, T33\nall three Bangla-digit IDs',{x:9.2,y:2.4,w:3.3,h:1.0,fontSize:14,color:INK,lineSpacing:20});
card(s,M,4.0,CW,2.45,AMT,AM);
tx(s,'Broken by v3',{x:M+0.35,y:4.17,w:5,h:0.4,fontSize:16,bold:true,color:AM});
tx(s,'T37   "Cash on delivery ki available Chittagong e?"   other  →  payment',{x:M+0.35,y:4.65,w:11.3,h:0.4,fontSize:15,color:INK});
tx(s,'We only changed an order-ID rule. This message has no order ID at all. A score that went up still hid a case that went wrong. Always print both lists: fixed and broken.',{x:M+0.35,y:5.2,w:11.3,h:1.1,fontSize:14,color:INK,lineSpacing:20});
foot(s,15,false);
s.addNotes('This is the most important moment in the guided lab. Ask the room: is this regression real, or could it be luck? Then go to the next slide.');

/* 16 REAL OR NOISE */
s=dark('Is that regression real, or noise?','STEP 6');
tx(s,'The same message, run five times on each version, at temperature 0',{x:M,y:1.7,w:CW,h:0.35,fontSize:13.5,italic:true,color:DMU});
[[M,'v2','other  other  other  other  other','Stable.',NAVY2,SOFT],[6.95,'v3','payment in most runs; one earlier run flipped 3 payment, 2 other','Real, and sometimes unstable.',AM,AML]]
.forEach(([x,v,r,d,b,c])=>{card(s,x,2.2,5.73,2.2,CARD,b);
  tx(s,v,{x:x+0.35,y:2.38,w:2,h:0.4,fontFace:MONO,fontSize:18,bold:true,color:c});
  tx(s,r,{x:x+0.35,y:2.9,w:5.05,h:0.9,fontFace:MONO,fontSize:13.5,color:W,lineSpacing:20});
  tx(s,d,{x:x+0.35,y:3.85,w:5,h:0.4,fontSize:14,bold:true,color:c});});
[['A change moves cases it never mentions','We edited an order-ID rule; a payment-options question moved.'],
 ['Temperature 0 is not a guarantee','Repeat any case that changed, at least three times, before you decide.'],
 ['The real cause: a vague definition','Nothing says where a question about how to pay belongs. Same cause as T14.']]
.forEach(([t,d],i)=>{const x=M+i*4.14;
  tx(s,t,{x,y:4.7,w:3.74,h:0.7,fontSize:14.5,bold:true,color:LB,lineSpacing:19});
  tx(s,d,{x,y:5.45,w:3.74,h:1.0,fontSize:12.5,color:SOFT,lineSpacing:17});});
foot(s,16,true);
s.addNotes('Tell them honestly: on the run saved in the notebook, v3 said payment five out of five. On an earlier run it flipped three to two. Both are true, and both are why you repeat borderline cases.');

/* 17 NEXT */
s=light('What we would fix next','STEP 7');
card(s,M,1.8,5.73,3.2,TINT,BLUE);
tx(s,'v4: the label definitions (your turn)',{x:M+0.35,y:1.97,w:5.1,h:0.4,fontSize:16,bold:true,color:BLUED});
tx(s,'One change: say clearly that cancelling or changing an order is other, and that questions about how to pay are other. payment is only for problems with money already paid.\n\nShould fix T14 and T37. Then check what it breaks.',{x:M+0.35,y:2.45,w:5.05,h:2.4,fontSize:13.5,color:INK,lineSpacing:19});
card(s,6.95,1.8,5.73,3.2,W,LINE);
tx(s,'T12: two orders in one message',{x:7.3,y:1.97,w:5.1,h:0.4,fontSize:16,bold:true,color:NAVY});
tx(s,'No single right answer:\n\n• a rule in the prompt\n• a schema that allows a list of orders\n• send these messages to a human\n\nPick one and defend it in your report.',{x:7.3,y:2.45,w:5.05,h:2.4,fontSize:13.5,color:INK,lineSpacing:19});
card(s,M,5.25,CW,1.2,NAVY,NAVY);
tx(s,'Sending a hard case to a human is a legitimate engineering decision. Not every failure should be fixed in the prompt.',{x:M+0.35,y:5.42,w:11.3,h:0.9,fontSize:15.5,bold:true,color:W,lineSpacing:22});
foot(s,17,false);
s.addNotes('v4 is the last notebook step. Give them ten minutes in class to try it.');

/* 18 RULES */
s=dark('Seven rules for evaluation','SUMMARY');
[['Coverage before size','Every label, language and hard case, several times'],
 ['You write the labels','Never a model; disagreements reveal unclear definitions'],
 ['Keep every trace','You cannot analyse what you did not save'],
 ['Read every failure','Open coding, then categories, then counts'],
 ['One change at a time','Aimed at the biggest category'],
 ['Re-run everything','Print what was fixed and what broke'],
 ['Repeat what changed','Three runs or more, before you decide it is real']]
.forEach(([t,d],i)=>{const y=1.72+i*0.7;
  s.addShape(p.ShapeType.roundRect,{x:M,y,w:0.48,h:0.48,fill:{color:BLUE},line:{color:BLUE},rectRadius:0.1});
  tx(s,String(i+1),{x:M,y:y+0.08,w:0.48,h:0.33,fontSize:15,bold:true,color:W,align:'center'});
  tx(s,t,{x:M+0.75,y:y+0.07,w:4.0,h:0.35,fontSize:15,bold:true,color:W});
  tx(s,d,{x:M+4.9,y:y+0.09,w:7.1,h:0.35,fontSize:13.5,color:SOFT});});
foot(s,18,true);
s.addNotes('These seven rules are exactly what the rubric rewards.');

/* 19 BRIEF */
s=light('Lab 1: the assessed task','YOUR LAB');
tx(s,'Run the whole loop on a tool of your own. Full brief: LAB1_BRIEF.md in the Class-6 folder.',{x:M,y:1.7,w:CW,h:0.4,fontSize:14.5,color:INK});
[['A','Extend the triage tool','A new eval set for a different service you know: a pharmacy, bus tickets, a university helpdesk.'],
 ['B','A Bangla FAQ classifier','Route questions in Bangla and English to at least five departments.'],
 ['C','An extractor','Pull four or more fields out of messy text: receipts, job posts, SMS.'],
 ['D','Your own idea','Any tool with structured output. Check with the instructor first.']]
.forEach(([n,t,d],i)=>{const x=M+(i%2)*6.3, y=2.3+Math.floor(i/2)*1.55;card(s,x,y,5.73,1.38,W,LINE);
  tx(s,n,{x:x+0.3,y:y+0.22,w:0.6,h:0.6,fontSize:26,bold:true,color:BLUE});
  tx(s,t,{x:x+0.95,y:y+0.17,w:4.6,h:0.35,fontSize:15.5,bold:true,color:INK});
  tx(s,d,{x:x+0.95,y:y+0.58,w:4.6,h:0.75,fontSize:12.5,color:MU,lineSpacing:17});});
card(s,M,5.5,CW,0.95,TINT,BLUE);
tx(s,'At least 40 examples, at least 10 in Bangla or Banglish, labels written by you, every failure read, one targeted fix, a full re-run.',{x:M+0.35,y:5.67,w:11.3,h:0.65,fontSize:14,bold:true,color:BLUED,lineSpacing:19});
foot(s,19,false);
s.addNotes('Option A is the safest for students who are less confident: lab1.py works as it is, and the work is in the eval set.');

/* 20 RUBRIC */
s=dark('How it is marked: 100 marks','YOUR LAB');
s.addTable([
  [{text:'Area',options:{bold:true,color:W,fill:{color:BLUED}}},{text:'Marks',options:{bold:true,color:W,fill:{color:BLUED},align:'center'}},{text:'Full marks means',options:{bold:true,color:W,fill:{color:BLUED}}}],
  [{text:'Tool',options:{bold:true,color:W}},{text:'10',options:{color:LB,bold:true,align:'center'}},{text:'Runs from a fresh clone; strict schema; prompt in a versioned file',options:{color:SOFT}}],
  [{text:'Eval set',options:{bold:true,color:W}},{text:'25',options:{color:LB,bold:true,align:'center'}},{text:'40+ examples; real coverage and hard cases; labels by you, with notes',options:{color:SOFT}}],
  [{text:'Measurement',options:{bold:true,color:W}},{text:'15',options:{color:LB,bold:true,align:'center'}},{text:'Overall score, at least one slice, cost per correct answer, traces saved',options:{color:SOFT}}],
  [{text:'Error analysis',options:{bold:true,color:W}},{text:'25',options:{color:LB,bold:true,align:'center'}},{text:'Every failure noted; categories with counts; example and root cause each',options:{color:SOFT}}],
  [{text:'Improvement',options:{bold:true,color:W}},{text:'20',options:{color:LB,bold:true,align:'center'}},{text:'One targeted change with diff; full re-run; regressions listed and repeated',options:{color:SOFT}}],
  [{text:'Report',options:{bold:true,color:W}},{text:'5',options:{color:LB,bold:true,align:'center'}},{text:'Clear, honest, short; says what you would fix next',options:{color:SOFT}}]
],{x:M,y:1.75,w:CW,colW:[2.4,1.2,8.43],fontFace:FT,fontSize:14,fill:{color:CARD},border:{type:'solid',color:NAVY2,pt:1},rowH:0.58,valign:'middle',margin:[4,12,4,12]});
tx(s,'Honesty is rewarded: "v2 scored lower than v1, and here is why" can earn full marks. Hiding a regression cannot.',{x:M,y:6.0,w:11.6,h:0.6,fontSize:14,bold:true,color:AML,lineSpacing:19});
foot(s,20,true);
s.addNotes('Read the last line aloud. Students expect to be marked on the final score. They are marked on the method.');

/* 21 SUBMIT */
s=light('What to hand in, and what loses marks','YOUR LAB');
card(s,M,1.8,5.73,3.3,W,LINE);
tx(s,'Submit before Class 7',{x:M+0.35,y:1.97,w:5,h:0.4,fontSize:16,bold:true,color:BLUED});
tx(s,'A lab1/ folder in your course repository:\n\n• your notebook, run, outputs visible\n• eval_set.jsonl\n• every prompt version in prompts/\n• REPORT.md, from REPORT_TEMPLATE.md\n\nPost the link in the class group. Never commit .env.',{x:M+0.35,y:2.45,w:5.1,h:2.6,fontSize:13.5,color:INK,lineSpacing:19});
card(s,6.95,1.8,5.73,3.3,AMT,AM);
tx(s,'Loses marks fastest',{x:7.3,y:1.97,w:5,h:0.4,fontSize:16,bold:true,color:AM});
tx(s,'• labels written by a model\n• reporting only the score that went up\n• changing several things at once\n• an eval set of only easy cases\n• a notebook that does not run from a fresh clone',{x:7.3,y:2.45,w:5.1,h:2.6,fontSize:13.5,color:INK,lineSpacing:21});
card(s,M,5.35,CW,1.1,NAVY,NAVY);
tx(s,'Time: three to four hours. The tool runs in minutes. Most of the time goes into writing good examples and reading failures, which is the point.',{x:M+0.35,y:5.52,w:11.3,h:0.8,fontSize:14.5,color:W,lineSpacing:20});
foot(s,21,false);
s.addNotes('Spend the last fifteen minutes of class helping students choose a tool option and write their first five examples.');

/* 22 CLOSE */
s=p.addSlide(); s.background={color:NAVY};
s.addImage({path:'logo.png',x:M,y:0.55,w:0.72,h:0.65});
tx(s,'BEFORE THE NEXT CLASS',{x:M,y:1.6,w:CW,h:0.3,fontSize:12,bold:true,charSpacing:3,color:BLUE});
tx(s,'Lab 1, due before Class 7',{x:M,y:2.0,w:CW,h:0.6,fontSize:32,bold:true,color:W});
card(s,M,2.8,CW,1.6,CARD,BLUE);
tx(s,'Finish v4 in the guided notebook. Then choose your tool, write your 40 examples, and run the loop. Everything you need is in Class-6: LAB1_BRIEF.md, REPORT_TEMPLATE.md and lab1.py.',{x:M+0.4,y:3.0,w:11.2,h:1.3,fontSize:16.5,color:W,lineSpacing:25});
[[M,'Next class','Class 7: Embeddings, Semantic Search and Vector Databases. A vector store in fifty lines, then a real database.'],
 [6.95,'The one thing to remember','A score tells you how often you fail. Reading the failures tells you why, and what to fix first.']]
.forEach(([x,t,d])=>{tx(s,t,{x,y:4.7,w:5.7,h:0.35,fontSize:14,bold:true,color:LB});
  tx(s,d,{x,y:5.1,w:5.7,h:1.3,fontSize:15.5,color:SOFT,lineSpacing:22});});
tx(s,'Tahmid Rahman  ·  aiwithtahmid.com  ·  Questions now, or in the group',{x:M,y:6.8,w:CW,h:0.35,fontSize:12,color:DMU});
s.addNotes('Class 7 uses embeddings from Class 3 again, at scale. Students who struggled with Class 3 Step 4 should rerun it before next class.');

/* 23 SOURCES */
s=light('Sources','READ FURTHER');
const src=[
 'All measured results: the Class 6 notebook and trace runs, against Groq\'s API on 19 November 2026 (gpt-oss-20b)',
 'Hamel Husain and Shreya Shankar, "Why is error analysis so important in LLM evals, and how is it performed?", Evals FAQ, June 2025 (hamel.dev)',
 'Shankar et al., "Who Validates the Validators? Aligning LLM-Assisted Evaluation of LLM Outputs with Human Preferences", UIST 2024 (arXiv 2404.12272)',
 'Class 2 (tests before you ship) and Class 4 (strict schemas, versioned prompts, the order-ID regression) of this course'];
tx(s,src.map(x=>'•  '+x).join('\n'),{x:M,y:1.6,w:CW,h:5.0,fontSize:13.5,color:INK,lineSpacing:27});
foot(s,23,false);
s.addNotes('The Husain and Shankar FAQ is short and practical; recommend it to every student before they start their lab.');

p.writeFile({fileName:'AI-Engineering-MasterClass-Class-6.pptx'}).then(f=>console.log('written',f));
