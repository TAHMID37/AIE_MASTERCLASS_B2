const pptxgen = require('pptxgenjs');
const p = new pptxgen();
p.layout = 'LAYOUT_WIDE';
p.author = 'Tahmid Rahman'; p.company = 'AI with Tahmid';
p.title = 'AI Engineering MasterClass - Class 5: Context Engineering';

const NAVY='0E2233', NAVY2='16344C', DEEP='0A1825', BLUE='2F7BBC', BLUED='1E5C93',
      LB='7CB6E4', BG='FBFBF8', TINT='EAF2FA', INK='1C2B36', MU='5D7084',
      AM='C77A17', AML='E8B567', AMT='FDF4E5', LINE='D9E2EA', DMU='9DBBD3', W='FFFFFF',
      CARD='16293B', FMU='5C7A94', SOFT='C6D6E4', GREEN='A8D5A8';
const FT='Arial', MONO='Courier New', BN='Nirmala UI';
const M=0.65, CW=12.03, N=24;

function dark(t,e){const s=p.addSlide();s.background={color:NAVY};
  if(e)s.addText(e,{x:M,y:0.5,w:CW,h:0.28,fontFace:FT,fontSize:11,bold:true,charSpacing:3,color:BLUE,isTextBox:true,margin:0});
  s.addText(t,{x:M,y:e?0.82:0.6,w:CW,h:0.7,fontFace:FT,fontSize:28,bold:true,color:W,isTextBox:true,margin:0});return s;}
function light(t,e){const s=p.addSlide();s.background={color:BG};
  if(e)s.addText(e,{x:M,y:0.5,w:CW,h:0.28,fontFace:FT,fontSize:11,bold:true,charSpacing:3,color:BLUE,isTextBox:true,margin:0});
  s.addText(t,{x:M,y:e?0.82:0.6,w:CW,h:0.7,fontFace:FT,fontSize:28,bold:true,color:NAVY,isTextBox:true,margin:0});return s;}
function foot(s,n,d){s.addText('AI Engineering MasterClass  ·  Class 5',{x:M,y:6.92,w:7,h:0.28,fontFace:FT,fontSize:10,color:d?FMU:MU,isTextBox:true,margin:0});
  s.addText(n+' / '+N,{x:11.5,y:6.92,w:1.18,h:0.28,fontFace:FT,fontSize:10,color:d?FMU:MU,align:'right',isTextBox:true,margin:0});}
function card(s,x,y,w,h,f,b){s.addShape(p.ShapeType.roundRect,{x,y,w,h,fill:{color:f},line:{color:b,width:1},rectRadius:0.08});}
function tx(s,t,o){s.addText(t,Object.assign({fontFace:FT,isTextBox:true,margin:0,valign:'top'},o));}
function code(s,t,x,y,w,h,fs){card(s,x,y,w,h,DEEP,NAVY2);tx(s,t,{x:x+0.3,y:y+0.2,w:w-0.5,h:h-0.3,fontFace:MONO,fontSize:fs||12.5,color:GREEN,lineSpacing:(fs||12.5)*1.45});}
let s;

/* 1 TITLE */
s=p.addSlide(); s.background={color:NAVY};
s.addImage({path:'logo.png',x:M,y:0.6,w:0.85,h:0.76});
tx(s,'AI ENGINEERING MASTERCLASS  ·  CLASS 5 OF 20',{x:M,y:2.0,w:CW,h:0.3,fontSize:13,bold:true,charSpacing:3,color:LB});
tx(s,'Context Engineering',{x:M,y:2.5,w:11.4,h:1.0,fontSize:44,bold:true,color:W});
tx(s,'The model knows only what you send it, on every single call. Deciding what to send, what to leave out, and in what order, is the job.',{x:M,y:3.75,w:10.6,h:1.0,fontSize:17,color:'BBD3E6',lineSpacing:25});
tx(s,'Tahmid Rahman  ·  AI Lead Engineer & Consultant  ·  aiwithtahmid.com',{x:M,y:6.8,w:CW,h:0.35,fontSize:12,color:DMU});
s.addNotes('Open with: how does ChatGPT remember what you said ten messages ago? Most of the room will say memory. The answer, which drives this whole class, is that it does not. It resends everything.');

/* 2 RECAP */
s=light('Last week, this week','WHERE WE ARE');
[[M,'Class 4','Controlling what comes out: strict schemas, validation, tools, prompts as tested code.',LINE,W],
 [6.95,'Class 5','Controlling what goes in: every token the model sees, why it costs what it costs, and what to cut.',BLUE,TINT]]
.forEach(([x,t,d,b,f])=>{card(s,x,1.75,5.73,1.4,f,b);
  tx(s,t,{x:x+0.35,y:1.93,w:5.0,h:0.35,fontSize:15,bold:true,color:BLUED});
  tx(s,d,{x:x+0.35,y:2.33,w:5.05,h:0.75,fontSize:14,color:INK,lineSpacing:20});});
tx(s,'You leave today able to',{x:M,y:3.45,w:CW,h:0.4,fontSize:17,bold:true,color:NAVY});
[['Explain why chat gets dearer every turn','The model remembers nothing; history is resent'],
 ['Keep bad information out','A stale document changed our model\'s answer'],
 ['Compact a long conversation safely','Structured notes kept every fact; summaries did not'],
 ['Build context inside a budget','Priorities in code, in cache-friendly order']]
.forEach(([t,d],i)=>{const x=M+(i%2)*6.3, y=4.0+Math.floor(i/2)*1.1;
  s.addShape(p.ShapeType.ellipse,{x,y:y+0.06,w:0.22,h:0.22,fill:{color:BLUE},line:{color:BLUE}});
  tx(s,t,{x:x+0.4,y,w:5.5,h:0.35,fontSize:15,bold:true,color:INK});
  tx(s,d,{x:x+0.4,y:y+0.38,w:5.5,h:0.35,fontSize:13,color:MU});});
foot(s,2,false);
s.addNotes('Same support bot as Class 4, so students already know the domain. Today we look at everything we feed it.');

/* 3 AGENDA */
s=dark('Today, in ninety minutes','AGENDA');
[['0:00','The model remembers nothing, and what that costs','12 min',false],
 ['0:12','What goes in: hygiene, stale documents, context rot','13 min',false],
 ['0:25','Compaction: keeping long conversations small','10 min',false],
 ['0:35','Caching and the context budget','10 min',false],
 ['0:45','Lab: measure it, compact it, budget it','25 min',true],
 ['1:10','Homework, then open Q and A','20 min',false]]
.forEach(([t,l,d,b],i)=>{const y=1.8+i*0.72;
  tx(s,t,{x:M,y,w:1.0,h:0.4,fontFace:MONO,fontSize:15,bold:true,color:LB});
  tx(s,l,{x:M+1.25,y,w:9.0,h:0.4,fontSize:17,bold:b,color:b?W:'D7E4EF'});
  tx(s,d,{x:10.6,y,w:2.08,h:0.4,fontSize:13,color:DMU,align:'right'});});
tx(s,'Every measured result in this deck comes from the Class 5 notebook, run against Groq on 15 November 2026.',{x:M,y:6.25,w:11.6,h:0.5,fontSize:13,italic:true,color:DMU});
foot(s,3,true);
s.addNotes('Context engineering is the term practitioners settled on in 2025 for what used to be called prompt engineering, because the prompt is only one part of what the model sees.');

/* 4 STATELESS */
s=light('The model remembers nothing','THE CORE FACT');
[[M,'Call 2: no history sent','"What is my name and order number?"','"I\'m sorry, but I don\'t have access to personal details. Could you please provide your order number..."','102 input tokens',AM,AMT],
 [6.95,'Call 3: history sent','Same question, plus the earlier turns','"Your name is Rahim and your order number is A1234."','143 input tokens',BLUE,TINT]]
.forEach(([x,t,q,a,tok,c,f])=>{card(s,x,1.75,5.73,3.3,f,c);
  tx(s,t,{x:x+0.35,y:1.92,w:5,h:0.4,fontSize:17,bold:true,color:c===AM?AM:BLUED});
  tx(s,q,{x:x+0.35,y:2.4,w:5.05,h:0.4,fontSize:13,color:MU});
  tx(s,a,{x:x+0.35,y:2.9,w:5.05,h:1.3,fontSize:14.5,italic:true,color:INK,lineSpacing:20});
  tx(s,tok,{x:x+0.35,y:4.45,w:5,h:0.35,fontSize:14,bold:true,color:c===AM?AM:BLUED});});
card(s,M,5.3,CW,1.2,NAVY,NAVY);
tx(s,'Every chatbot that "remembers" you is resending the whole conversation, every single time. Everything else in this class follows from that.',{x:M+0.35,y:5.47,w:11.3,h:0.9,fontSize:16,bold:true,color:W,lineSpacing:23});
foot(s,4,false);
s.addNotes('Call 1, not shown, was the customer giving their name. Call 2 was a separate request without it. The model is a function: same input, similar output, no state between calls.');

/* 5 RESEND */
s=dark('Every turn resends everything','THE CORE FACT');
tx(s,'A real six-turn support chat, sent the way every chatbot does it. Input tokens per call:',{x:M,y:1.7,w:CW,h:0.4,fontSize:14,color:DMU});
const turns=[127,195,256,312,348,392];
turns.forEach((v,i)=>{const x=M+0.4+i*1.95, h=v/392*3.0;
  s.addShape(p.ShapeType.rect,{x,y:5.35-h,w:1.3,h,fill:{color:i===5?BLUE:BLUED},line:{color:i===5?BLUE:BLUED}});
  tx(s,String(v),{x,y:5.0-h,w:1.3,h:0.3,fontSize:15,bold:true,color:W,align:'center'});
  tx(s,'turn '+(i+1),{x,y:5.45,w:1.3,h:0.3,fontSize:12.5,color:DMU,align:'center'});});
tx(s,'1,630 input tokens for six short messages. Each turn carries every turn before it.',{x:M,y:6.1,w:11.6,h:0.4,fontSize:16,bold:true,color:LB});
foot(s,5,true);
s.addNotes('Point at turn 6: it costs three times turn 1, for a question of the same length. The customer did not ask anything harder. They just kept talking.');

/* 6 QUADRATIC */
s=light('A chat twice as long costs about four times as much','THE CORE FACT');
s.addChart(p.ChartType.line,[
  {name:'Total input tokens so far',labels:['5','10','20','30','40'],values:[1003,3077,10437,22080,38007]},
  {name:'Input tokens in that one call',labels:['5','10','20','30','40'],values:[286,500,929,1357,1785]}],
  {x:M,y:1.7,w:7.6,h:4.75,chartColors:[BLUED,LB],lineSize:3,lineDataSymbol:'circle',lineDataSymbolSize:7,
   catAxisTitle:'turn',showCatAxisTitle:true,catAxisTitleFontSize:11,catAxisLabelFontSize:11,valAxisLabelFontSize:10,
   valAxisLabelFormatCode:'#,##0',valGridLine:{color:LINE,size:0.5},showLegend:true,legendPos:'b',legendFontSize:11,
   showValue:false});
card(s,8.55,1.75,4.13,4.7,W,LINE);
tx(s,'PROJECTED FROM OUR REAL CHAT',{x:8.8,y:1.92,w:3.7,h:0.3,fontSize:11,bold:true,charSpacing:2,color:BLUED});
tx(s,'turn 10       3,077 tokens\nturn 20      10,437 tokens\nturn 40      38,007 tokens',{x:8.8,y:2.35,w:3.7,h:1.2,fontFace:MONO,fontSize:14,color:INK,lineSpacing:22});
tx(s,'Twice the turns, more than three times the tokens. Each call grows in a straight line; the total grows like a square.',{x:8.8,y:3.75,w:3.65,h:1.4,fontSize:13.5,color:MU,lineSpacing:19});
tx(s,'Counted with the same tokeniser the API bills, so it costs nothing to project.',{x:8.8,y:5.3,w:3.65,h:0.9,fontSize:12,italic:true,color:MU,lineSpacing:17});
foot(s,6,false);
s.addNotes('From turn 20 to 40, the total goes from about 10 thousand to 38 thousand: nearly four times. This is why long chats are expensive, and why compaction exists.');

/* 7 REAL WINDOW */
s=dark('The window on the box is not the window you have','THE CORE FACT');
[[M,'131,072','tokens of context','What the model card says gpt-oss-20b can read in one call.',NAVY2,SOFT],
 [4.79,'8,000','tokens per minute','What Groq\'s free tier lets you send, read from the API\'s own headers this week.',AM,AML],
 [8.93,'≈ 5 min','for one customer','Our projected 40-turn chat sends 38,007 tokens: five minutes of the free tier.',BLUE,LB]]
.forEach(([x,n,u,d,b,c])=>{card(s,x,1.8,3.74,3.1,CARD,b);
  tx(s,n,{x:x+0.3,y:1.98,w:3.2,h:0.8,fontSize:38,bold:true,color:c});
  tx(s,u,{x:x+0.3,y:2.8,w:3.2,h:0.35,fontSize:14,bold:true,color:W});
  tx(s,d,{x:x+0.3,y:3.3,w:3.2,h:1.4,fontSize:13,color:SOFT,lineSpacing:19});});
tx(s,'Until you pay, the rate limit is your real context window. And from Class 3: the same chat in Bangla hits it 1.3 to 1.9 times sooner.',{x:M,y:5.25,w:11.6,h:0.9,fontSize:16,bold:true,color:LB,lineSpacing:23});
foot(s,7,true);
s.addNotes('Every model on Groq\'s free tier had the same 8,000-token-per-minute limit when we checked. Students should know their constraint before they design anything.');

/* 8 SECTION */
s=p.addSlide(); s.background={color:BLUED};
tx(s,'PART 2',{x:M,y:1.9,w:CW,h:0.3,fontSize:13,bold:true,charSpacing:3,color:LB});
tx(s,'What goes in',{x:M,y:2.4,w:11.4,h:1.0,fontSize:42,bold:true,color:W});
tx(s,'The model cannot tell good context from bad. It uses what you give it, confidently. Quality of context beats quantity, every time.',{x:M,y:3.7,w:11.0,h:1.4,fontSize:19,color:'C9E0F2',lineSpacing:27});
s.addNotes('Transition from cost to quality.');

/* 9 ANATOMY */
s=light('Anatomy of a context','WHAT GOES IN');
const layers=[['System prompt and policy','Who the bot is, the rules, the tone','stable'],['Tool definitions','What it is allowed to ask for (Class 4)','stable'],['Examples','One or two worked answers','stable'],['Customer notes','Facts about this customer, structured','per customer'],['Retrieved documents','The pages relevant to this question (Classes 7 to 11)','per question'],['Recent turns','The last few messages, word for word','per turn'],['The new question','What the customer just asked','per turn']];
layers.forEach(([t,d,k],i)=>{const y=1.72+i*0.68, f=i<3?TINT:(i<5?W:AMT), b=i<3?BLUE:(i<5?LINE:AM);
  card(s,M,y,8.3,0.6,f,b);
  tx(s,t,{x:M+0.3,y:y+0.14,w:3.2,h:0.35,fontSize:14,bold:true,color:INK});
  tx(s,d,{x:M+3.6,y:y+0.15,w:4.6,h:0.35,fontSize:12.5,color:MU});
  tx(s,k,{x:M+8.45,y:y+0.15,w:1.6,h:0.35,fontSize:12,bold:true,color:i<3?BLUED:(i<5?MU:AM)});});
card(s,10.4,1.72,2.28,4.65,NAVY,NAVY);
tx(s,'Top to bottom: what changes least, to what changes most.\n\nThat order matters for caching. More on that soon.',{x:10.6,y:1.95,w:1.9,h:4.2,fontSize:13,color:W,lineSpacing:20});
foot(s,9,false);
s.addNotes('Every one of these is a choice. The rest of the class is about making each choice deliberately.');

/* 10 STALE */
s=dark('The model believes whatever you give it','WHAT GOES IN');
tx(s,'"A customer bought headphones 10 days ago. Can they still return them?"   Correct answer: No, 7 days.',{x:M,y:1.7,w:CW,h:0.4,fontSize:13.5,italic:true,color:DMU});
s.addTable([
  [{text:'What was in the context',options:{bold:true,color:W,fill:{color:BLUED}}},{text:'gpt-oss-20b answered',options:{bold:true,color:W,fill:{color:BLUED}}}],
  [{text:'Current policy (7 days) only',options:{color:W}},{text:'No, 7 days.',options:{color:GREEN,bold:true}}],
  [{text:'Stale policy (30 days) only',options:{color:W}},{text:'Yes, 30 days.   confident, and wrong',options:{color:AML,bold:true}}],
  [{text:'Stale first, current last',options:{color:W}},{text:'No, 7 days.',options:{color:GREEN,bold:true}}],
  [{text:'Current first, stale last',options:{color:W}},{text:'No, 30 days.   wrong, and contradicts itself',options:{color:AML,bold:true}}]
],{x:M,y:2.25,w:CW,colW:[5.5,6.53],fontFace:FT,fontSize:15,fill:{color:CARD},border:{type:'solid',color:NAVY2,pt:1},rowH:0.62,valign:'middle',margin:[4,14,4,14]});
tx(s,'Neither document had a date. When both were present, the one that came last won.',{x:M,y:5.6,w:11.6,h:0.4,fontSize:16,bold:true,color:LB});
tx(s,'Same result on two separate runs. With dates added to the documents, the model picked the newer one.',{x:M,y:6.1,w:11.6,h:0.4,fontSize:13,color:DMU});
foot(s,10,true);
s.addNotes('"No, 30 days" is the dangerous one: it reads as confident and authoritative, and it is wrong in a way that would cost the shop a return it does not owe, or anger a customer.');

/* 11 HYGIENE */
s=light('Context hygiene is your job, not the model\'s','WHAT GOES IN');
[['Remove what is superseded','When a policy changes, delete the old one. Adding the new one next to it is how you get the last row of the previous slide.'],
 ['Date and version everything','"Updated October 2026" let the model choose correctly. Without dates, order decided the answer.'],
 ['Keep competing answers out','If the context holds a competing answer, assume it will sometimes win. Filter before you send.']]
.forEach(([t,d],i)=>{const x=M+i*4.14;card(s,x,1.8,3.74,3.1,W,i===0?BLUE:LINE);
  tx(s,String(i+1),{x:x+0.3,y:1.95,w:0.5,h:0.5,fontSize:26,bold:true,color:BLUE});
  tx(s,t,{x:x+0.3,y:2.55,w:3.2,h:0.7,fontSize:16,bold:true,color:INK,lineSpacing:21});
  tx(s,d,{x:x+0.3,y:3.3,w:3.2,h:1.5,fontSize:13,color:MU,lineSpacing:19});});
card(s,M,5.2,CW,1.25,NAVY,NAVY);
tx(s,'This becomes critical in Classes 7 to 11, where your code retrieves documents automatically. A search that returns last year\'s policy is a bug, even if the model handles it perfectly.',{x:M+0.35,y:5.37,w:11.3,h:0.95,fontSize:15,bold:true,color:W,lineSpacing:22});
foot(s,11,false);
s.addNotes('Ask the room: where in your university or office are there two versions of the same document? That is your future RAG bug.');

/* 12 CONTEXT ROT RESEARCH */
s=dark('Context rot: longer is not free','WHAT GOES IN');
[[M,'Context Rot','Chroma, July 2025','Tested 18 models. Performance fell as input length grew, well inside their windows. It fell faster when the context held distractors similar to the answer.',BLUE],
 [6.95,'Lost in the Middle','Liu and colleagues, 2023','Facts placed in the middle of a long context were found less often than facts at the start or the end.',NAVY2]]
.forEach(([x,t,a,d,b])=>{card(s,x,1.8,5.73,3.0,CARD,b);
  tx(s,t,{x:x+0.35,y:1.98,w:5,h:0.45,fontSize:20,bold:true,color:W});
  tx(s,a,{x:x+0.35,y:2.48,w:5,h:0.35,fontSize:13,color:LB});
  tx(s,d,{x:x+0.35,y:3.0,w:5.05,h:1.7,fontSize:14,color:SOFT,lineSpacing:20});});
tx(s,'A bigger window means the model can accept more text. It does not mean it uses all of it equally well.',{x:M,y:5.15,w:11.6,h:0.9,fontSize:17,bold:true,color:LB,lineSpacing:24});
foot(s,12,true);
s.addNotes('Both are readable by students. The Chroma report has interactive charts; worth showing one if there is time.');

/* 13 OUR ROT TEST */
s=light('What we measured on the free tier','WHAT GOES IN');
s.addTable([
  [{text:'Products in the table',options:{bold:true,color:W,fill:{color:BLUED}}},{text:'Prompt tokens',options:{bold:true,color:W,fill:{color:BLUED},align:'right'}},{text:'Correct',options:{bold:true,color:W,fill:{color:BLUED},align:'right'}}],
  [{text:'50'},{text:'651',options:{align:'right'}},{text:'5 / 5',options:{align:'right',bold:true,color:BLUED}}],
  [{text:'200'},{text:'2,301',options:{align:'right'}},{text:'5 / 5',options:{align:'right',bold:true,color:BLUED}}],
  [{text:'400'},{text:'4,501',options:{align:'right'}},{text:'5 / 5',options:{align:'right',bold:true,color:BLUED}}],
  [{text:'650'},{text:'7,251',options:{align:'right'}},{text:'4 / 4',options:{align:'right',bold:true,color:BLUED}}]
],{x:M,y:1.75,w:6.6,colW:[2.8,1.9,1.9],fontFace:FT,fontSize:15,color:INK,fill:{color:W},border:{type:'solid',color:LINE,pt:1},rowH:0.55,valign:'middle',margin:[4,12,4,12]});
tx(s,'gpt-oss-20b, looking up one product in a table of similar ones.',{x:M,y:4.6,w:6.6,h:0.4,fontSize:12.5,italic:true,color:MU});
card(s,7.6,1.75,5.08,3.25,AMT,AM);
tx(s,'The honest result',{x:7.9,y:1.92,w:4.6,h:0.4,fontSize:16,bold:true,color:AM});
tx(s,'Perfect, up to the free tier\'s limit. In a separate test with 400 near-identical policy rules, about 7,700 tokens, the same model was wrong one time in three.',{x:7.9,y:2.4,w:4.55,h:2.4,fontSize:14,color:INK,lineSpacing:20});
card(s,M,5.25,CW,1.2,NAVY,NAVY);
tx(s,'The rule is not "short is always better". It is: put in what the task needs, and nothing that competes with it.',{x:M+0.35,y:5.43,w:11.3,h:0.9,fontSize:16,bold:true,color:W,lineSpacing:23});
foot(s,13,false);
s.addNotes('We did not stage a failure. At the lengths a free tier allows, a capable model mostly copes with simple lookups. Rot bites at tens of thousands of tokens, and with distractors. Students can run the slow test at home: it takes about five minutes because of the rate limit.');

/* 14 COMPACTION */
s=dark('Compaction: two ways to shrink a long chat','COMPACTION');
[[M,'Summary','Ask the model to summarise the old turns in a few sentences, and send that instead.','Small and fixed in size. But it is free text: you cannot check what it kept.',NAVY2,SOFT],
 [6.95,'Structured notes','Ask the model to extract the facts that matter into a fixed shape, Class 4\'s strict schema, and update it each time.','Grows a little each time. But every fact is a separate, checkable item.',BLUE,LB]]
.forEach(([x,t,d,v,b,c])=>{card(s,x,1.8,5.73,3.3,CARD,b);
  tx(s,t,{x:x+0.35,y:1.98,w:5,h:0.45,fontSize:21,bold:true,color:c});
  tx(s,d,{x:x+0.35,y:2.6,w:5.05,h:1.2,fontSize:14,color:W,lineSpacing:20});
  tx(s,v,{x:x+0.35,y:3.95,w:5.05,h:1.0,fontSize:13.5,color:c===LB?LB:AML,lineSpacing:19});});
tx(s,'We tested both on a support chat in three parts, compacting after each part, the way a real bot does over a long conversation.',{x:M,y:5.45,w:11.6,h:0.9,fontSize:15,color:DMU,lineSpacing:21});
foot(s,14,true);
s.addNotes('The three parts: delivery details and refund preference; adding items with a discount code; a complaint about a different order with a phone number.');

/* 15 COMPACTION RESULTS */
s=light('Repeated summaries forget','COMPACTION');
s.addTable([
  [{text:'After part',options:{bold:true,color:W,fill:{color:BLUED}}},{text:'Two-sentence summary keeps',options:{bold:true,color:W,fill:{color:BLUED}}},{text:'Structured notes keep',options:{bold:true,color:W,fill:{color:BLUED}}}],
  [{text:'1',options:{bold:true,align:'center'}},{text:'address, after 6pm, bKash refund'},{text:'address, after 6pm, bKash refund',options:{color:BLUED,bold:true}}],
  [{text:'2',options:{bold:true,align:'center'}},{text:'bKash refund only',options:{color:AM,bold:true}},{text:'all of those, plus the discount code',options:{color:BLUED,bold:true}}],
  [{text:'3',options:{bold:true,align:'center'}},{text:'bKash refund, phone number, second order',options:{color:AM}},{text:'all six facts',options:{color:BLUED,bold:true}}]
],{x:M,y:1.75,w:CW,colW:[1.5,5.2,5.33],fontFace:FT,fontSize:15,color:INK,fill:{color:W},border:{type:'solid',color:LINE,pt:1},rowH:0.62,valign:'middle',margin:[4,12,4,12]});
[[M,'Lost for good','The delivery address and the 6pm window vanished at part 2 and never came back. The courier arrives at lunchtime, at an address nobody wrote down.',AM,AMT],
 [6.95,'The price of keeping it','Notes grew from 47 to 131 tokens. The summary stayed near 50 to 70. Eighty tokens is cheap insurance for an address.',BLUE,TINT]]
.forEach(([x,t,d,c,f])=>{card(s,x,4.45,5.73,2.0,f,c);
  tx(s,t,{x:x+0.35,y:4.62,w:5,h:0.4,fontSize:16,bold:true,color:c===AM?AM:BLUED});
  tx(s,d,{x:x+0.35,y:5.08,w:5.05,h:1.3,fontSize:13.5,color:INK,lineSpacing:19});});
foot(s,15,false);
s.addNotes('Same result on two runs. The summary was not bad: each round it squeezed old and new into two sentences, so old facts got pushed out. That is what summaries do.');

/* 16 WHAT TO KEEP */
s=dark('What to keep, and in what form','COMPACTION');
[['Facts the customer told you','Addresses, preferences, IDs, promises you made','Structured notes. Never summarised away.',BLUE,LB],
 ['Chit-chat and resolved questions','"Do you have it in blue?" "Yes."','Summarise in a line, or drop.',NAVY2,SOFT],
 ['The last few turns','What was just said','Word for word. The next answer depends on it.',AM,AML]]
.forEach(([t,e,r,b,c],i)=>{const y=1.85+i*1.45;card(s,M,y,CW,1.25,CARD,b);
  tx(s,t,{x:M+0.35,y:y+0.18,w:4.6,h:0.4,fontSize:17,bold:true,color:W});
  tx(s,e,{x:M+0.35,y:y+0.65,w:4.6,h:0.4,fontSize:13,italic:true,color:DMU});
  tx(s,r,{x:M+5.3,y:y+0.38,w:6.4,h:0.5,fontSize:16,bold:true,color:c});});
tx(s,'Compaction is not "make it shorter". It is deciding what must survive, and storing that in a form you can check.',{x:M,y:6.25,w:11.6,h:0.5,fontSize:15,bold:true,color:LB});
foot(s,16,true);
s.addNotes('This is the slide that turns a technique into a design decision. Ask students to name one more thing in each row for a bot they would build.');

/* 17 CACHING */
s=light('Caching: pay less for what does not change','CACHING AND BUDGET');
s.addTable([
  [{text:'Model',options:{bold:true,color:W,fill:{color:BLUED}}},{text:'Input, per million',options:{bold:true,color:W,fill:{color:BLUED},align:'right'}},{text:'Cached input',options:{bold:true,color:W,fill:{color:BLUED},align:'right'}}],
  [{text:'gpt-oss-20b'},{text:'$0.075',options:{align:'right'}},{text:'$0.0375',options:{align:'right',bold:true,color:BLUED}}],
  [{text:'gpt-oss-120b'},{text:'$0.15',options:{align:'right'}},{text:'$0.075',options:{align:'right',bold:true,color:BLUED}}],
  [{text:'qwen3.8-27b'},{text:'$0.80',options:{align:'right'}},{text:'$0.40',options:{align:'right',bold:true,color:BLUED}}]
],{x:M,y:1.75,w:6.6,colW:[2.6,2.0,2.0],fontFace:FT,fontSize:15,color:INK,fill:{color:W},border:{type:'solid',color:LINE,pt:1},rowH:0.55,valign:'middle',margin:[4,12,4,12]});
tx(s,'Groq\'s own price list: cached input is half price on all three.',{x:M,y:4.05,w:6.6,h:0.4,fontSize:12.5,italic:true,color:MU});
card(s,7.6,1.75,5.08,3.05,NAVY,NAVY);
tx(s,'A support bot, per month',{x:7.9,y:1.92,w:4.6,h:0.4,fontSize:15,bold:true,color:LB});
tx(s,'3,000-token system prompt, 100,000 questions a day, gpt-oss-20b, input only:',{x:7.9,y:2.35,w:4.55,h:0.8,fontSize:12.5,color:SOFT,lineSpacing:17});
tx(s,'no caching      $708.75\nprefix cached   $371.25',{x:7.9,y:3.2,w:4.55,h:0.9,fontFace:MONO,fontSize:16,bold:true,color:W,lineSpacing:24});
card(s,M,5.1,CW,1.35,AMT,AM);
tx(s,'An honest note: Groq\'s free tier did not report cache hits in our tests, so we could not measure savings here. The prices are real, and the rule on the next slide costs nothing to follow.',{x:M+0.35,y:5.27,w:11.3,h:1.05,fontSize:14,color:INK,lineSpacing:20});
foot(s,17,false);
s.addNotes('Caching means the provider reuses the work it did on an identical prompt prefix. It only works if the beginning of the prompt is exactly the same, byte for byte.');

/* 18 ORDER */
s=dark('Order decides whether caching works','CACHING AND BUDGET');
[[M,'Cache-friendly',['System prompt, policy, tools, examples','Customer notes','Recent turns','The new question'],BLUE,LB,'Same beginning on every call, so the provider reuses it.'],
 [6.95,'Cache-breaking',['Today\'s date and time','System prompt, policy, tools','Customer notes','The new question'],AM,AML,'A timestamp at the top makes every call start differently. Nothing is ever cached.']]
.forEach(([x,t,items,b,c,d])=>{card(s,x,1.8,5.73,4.1,CARD,b);
  tx(s,t,{x:x+0.35,y:1.98,w:5,h:0.45,fontSize:19,bold:true,color:c});
  items.forEach((it,i)=>{const y=2.6+i*0.6;card(s,x+0.35,y,5.0,0.5,i===0&&b===AM?DEEP:NAVY2,i===0&&b===AM?AM:NAVY2);
    tx(s,it,{x:x+0.55,y:y+0.11,w:4.7,h:0.3,fontSize:13.5,color:W});});
  tx(s,d,{x:x+0.35,y:5.05,w:5.05,h:0.8,fontSize:13,color:SOFT,lineSpacing:18});});
tx(s,'Rule: stable things first, changing things last. If you need the date, put it near the end.',{x:M,y:6.2,w:11.6,h:0.45,fontSize:16,bold:true,color:LB});
foot(s,18,true);
s.addNotes('This is the same order as the anatomy slide. Good context design and good caching turn out to be the same thing.');

/* 19 BUDGET */
s=light('A context budget, in code','CACHING AND BUDGET');
code(s,'def build_context(q, system, notes, history, docs, budget):\n    fixed = [system, notes]               # always kept\n    room  = budget - count(fixed) - count(q)\n    turns = newest_first(history, room)   # recent turns next\n    docs  = fill(docs, room_left)         # docs only if room\n    return fixed + docs + turns + [q]     # stable first',M,1.75,7.0,2.9,12);
card(s,M,4.85,7.0,1.6,TINT,BLUE);
tx(s,'Measured at budget = 500 tokens',{x:M+0.35,y:5.0,w:6.4,h:0.35,fontSize:14,bold:true,color:BLUED});
tx(s,'kept 12 of 12 turns, 0 of 13 documents, 486 tokens',{x:M+0.35,y:5.42,w:6.4,h:0.35,fontFace:MONO,fontSize:13,color:INK});
tx(s,'Documents went first; the customer\'s facts never did.',{x:M+0.35,y:5.85,w:6.4,h:0.4,fontSize:13,color:MU});
card(s,7.95,1.75,4.73,4.7,NAVY,NAVY);
tx(s,'The answer, inside the budget',{x:8.25,y:1.92,w:4.2,h:0.4,fontSize:15,bold:true,color:LB});
tx(s,'"Delivery: Friday, after 6 pm, to House 12, Road 5, Dhanmondi.\n\nRefund: if needed, it will be sent to your bKash account."',{x:8.25,y:2.45,w:4.2,h:2.3,fontSize:14.5,italic:true,color:W,lineSpacing:21});
tx(s,'Every fact that matters survived, because the notes are never dropped. Priorities in code, not hope.',{x:8.25,y:4.9,w:4.2,h:1.3,fontSize:13,color:SOFT,lineSpacing:19});
foot(s,19,false);
s.addNotes('In the lab, students try budgets of 300 and 1,500 and watch what gets dropped first.');

/* 20 FIVE RULES */
s=dark('Context engineering in five rules','SUMMARY');
[['The model remembers nothing','Every call starts from zero. History is resent, and paid for, every turn.'],
 ['Every token costs, every turn','Long chats grow like a square. On the free tier, the rate limit is your real window.'],
 ['What is in beats how much','A stale document changed a correct answer. Remove it; date the rest.'],
 ['Keep facts structured','Summaries forget. Notes in a fixed shape keep every fact, and you can check them.'],
 ['Stable first, changing last','Good for caching, good for reasoning about what is in there.']]
.forEach(([t,d],i)=>{const y=1.8+i*0.93;
  s.addShape(p.ShapeType.roundRect,{x:M,y,w:0.52,h:0.52,fill:{color:BLUE},line:{color:BLUE},rectRadius:0.1});
  tx(s,String(i+1),{x:M,y:y+0.09,w:0.52,h:0.35,fontSize:17,bold:true,color:W,align:'center'});
  tx(s,t,{x:M+0.8,y:y-0.02,w:4.3,h:0.4,fontSize:16,bold:true,color:W});
  tx(s,d,{x:M+5.2,y:y+0.02,w:6.8,h:0.75,fontSize:13.5,color:SOFT,lineSpacing:19});});
foot(s,20,true);
s.addNotes('If students remember one slide, make it this one.');

/* 21 LAB INTRO */
s=p.addSlide(); s.background={color:BLUED};
tx(s,'LAB  ·  25 MINUTES',{x:M,y:1.5,w:CW,h:0.3,fontSize:13,bold:true,charSpacing:3,color:LB});
tx(s,'Measure it, compact it, budget it',{x:M,y:2.0,w:11.4,h:0.9,fontSize:38,bold:true,color:W});
tx(s,'Open Class5.ipynb. Some cells pause for a few seconds: that is the free tier\'s per-minute limit, and it is part of the lesson.',{x:M,y:3.2,w:11.0,h:1.2,fontSize:18,color:'C9E0F2',lineSpacing:26});
tx(s,'Whole notebook: about 20 API calls, under a tenth of a cent.',{x:M,y:4.65,w:11.0,h:0.5,fontSize:19,bold:true,color:W});
tx(s,'Windows:  .venv\\Scripts\\python -m pip install -r Class-5\\requirements.txt\nmacOS:    .venv/bin/python -m pip install -r Class-5/requirements.txt',{x:M,y:5.45,w:11.6,h:0.8,fontFace:MONO,fontSize:14,color:'C9E0F2',lineSpacing:22});
s.addNotes('No new packages beyond earlier classes: tiktoken came in Class 3.');

/* 22 LAB STEPS */
s=dark('The notebook, step by step','LAB');
[['1','The model remembers nothing','Three calls, with and without history'],
 ['2','Every turn resends everything','Real six-turn chat, then a 40-turn projection'],
 ['3','What is in beats how much','Stale vs current policy, both orders'],
 ['4','Context rot','Our measurements; a slow test to run at home'],
 ['5','Compaction','Summary vs structured notes, three rounds'],
 ['6','Caching','Real cached prices, and the ordering rule'],
 ['7','A context budget','Build context inside 500 tokens, then try others']]
.forEach(([n,t,d],i)=>{const x=M+(i%2)*6.3, y=1.75+Math.floor(i/2)*1.12;
  s.addShape(p.ShapeType.roundRect,{x,y,w:0.52,h:0.52,fill:{color:(i===2||i===4)?AM:BLUE},line:{color:(i===2||i===4)?AM:BLUE},rectRadius:0.1});
  tx(s,n,{x,y:y+0.09,w:0.52,h:0.35,fontSize:17,bold:true,color:W,align:'center'});
  tx(s,t,{x:x+0.75,y:y-0.03,w:5.2,h:0.4,fontSize:16,bold:true,color:W});
  tx(s,d,{x:x+0.75,y:y+0.38,w:5.2,h:0.45,fontSize:13,color:SOFT});});
tx(s,'In class, discuss Steps 3 and 5 out loud.',{x:M,y:6.35,w:11.6,h:0.4,fontSize:14,bold:true,color:AML});
foot(s,22,true);
s.addNotes('Steps 3 and 5 are where students see a model confidently wrong because of what was, or was not, in its context.');

/* 23 HOMEWORK */
s=p.addSlide(); s.background={color:NAVY};
s.addImage({path:'logo.png',x:M,y:0.55,w:0.72,h:0.65});
tx(s,'BEFORE THE NEXT CLASS',{x:M,y:1.6,w:CW,h:0.3,fontSize:12,bold:true,charSpacing:3,color:BLUE});
tx(s,'Your fifth assignment',{x:M,y:2.0,w:CW,h:0.6,fontSize:32,bold:true,color:W});
card(s,M,2.8,CW,1.75,CARD,BLUE);
tx(s,'1. Run the compaction test on your own five-part conversation, in Bangla. Which strategy kept more, and at what token cost?\n2. Make build_context drop a document when a newer one on the same topic exists.\n3. Push the notebook and class5_results.json, with one sentence on what you would keep, summarise and drop.',{x:M+0.4,y:2.98,w:11.2,h:1.5,fontSize:15,color:W,lineSpacing:23});
[[M,'Next class','Class 6: Lab 1, Evaluation and Error Analysis. Your first assessed lab: ship a tool, build its eval set, read real failures.'],
 [6.95,'The one thing to remember','The model knows only what you send. Send what the task needs, keep the facts that matter, and nothing that competes.']]
.forEach(([x,t,d])=>{tx(s,t,{x,y:4.85,w:5.7,h:0.35,fontSize:14,bold:true,color:LB});
  tx(s,d,{x,y:5.25,w:5.7,h:1.3,fontSize:15.5,color:SOFT,lineSpacing:22});});
tx(s,'Tahmid Rahman  ·  aiwithtahmid.com  ·  Questions now, or in the group',{x:M,y:6.8,w:CW,h:0.35,fontSize:12,color:DMU});
s.addNotes('Class 6 is the first assessed lab. Remind students the Class 2 to 5 skills all come together there.');

/* 24 SOURCES */
s=light('Sources','READ FURTHER');
const src=[
 'All measured results: the Class 5 notebook and test runs, against Groq\'s API on 15 November 2026 (gpt-oss-20b, qwen3.8-27b)',
 'Hong, Troynikov and Huber, "Context Rot: How Increasing Input Tokens Impacts LLM Performance", Chroma technical report, July 2025',
 'Liu et al., "Lost in the Middle: How Language Models Use Long Contexts", 2023 (published in TACL, 2024)',
 'Anthropic Engineering, "Effective context engineering for AI agents", September 2025',
 'Groq documentation: rate limits, and the models endpoint pricing (including cached input)',
 'Class 3 (tokens and the Bangla token tax) and Class 4 (strict schemas) of this course'];
tx(s,src.map(x=>'•  '+x).join('\n'),{x:M,y:1.6,w:CW,h:5.0,fontSize:13.5,color:INK,lineSpacing:26});
foot(s,24,false);
s.addNotes('The Anthropic piece is the clearest short read on the topic for practitioners.');

p.writeFile({fileName:'AI-Engineering-MasterClass-Class-5.pptx'}).then(f=>console.log('written',f));
