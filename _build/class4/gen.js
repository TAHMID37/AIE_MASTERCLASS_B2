const pptxgen = require('pptxgenjs');
const p = new pptxgen();
p.layout = 'LAYOUT_WIDE';
p.author = 'Tahmid Rahman'; p.company = 'AI with Tahmid';
p.title = 'AI Engineering MasterClass - Class 4: Generation Control and Production Prompting';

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
function foot(s,n,d){s.addText('AI Engineering MasterClass  ·  Class 4',{x:M,y:6.92,w:7,h:0.28,fontFace:FT,fontSize:10,color:d?FMU:MU,isTextBox:true,margin:0});
  s.addText(n+' / '+N,{x:11.5,y:6.92,w:1.18,h:0.28,fontFace:FT,fontSize:10,color:d?FMU:MU,align:'right',isTextBox:true,margin:0});}
function card(s,x,y,w,h,f,b){s.addShape(p.ShapeType.roundRect,{x,y,w,h,fill:{color:f},line:{color:b,width:1},rectRadius:0.08});}
function tx(s,t,o){s.addText(t,Object.assign({fontFace:FT,isTextBox:true,margin:0,valign:'top'},o));}
function code(s,t,x,y,w,h,fs){card(s,x,y,w,h,DEEP,NAVY2);tx(s,t,{x:x+0.3,y:y+0.2,w:w-0.5,h:h-0.3,fontFace:MONO,fontSize:fs||12.5,color:GREEN,lineSpacing:(fs||12.5)*1.45});}
let s;

/* 1 TITLE */
s=p.addSlide(); s.background={color:NAVY};
s.addImage({path:'logo.png',x:M,y:0.6,w:0.85,h:0.76});
tx(s,'AI ENGINEERING MASTERCLASS  ·  CLASS 4 OF 20',{x:M,y:2.0,w:CW,h:0.3,fontSize:13,bold:true,charSpacing:3,color:LB});
tx(s,'Generation Control &\nProduction Prompting',{x:M,y:2.5,w:11.4,h:1.9,fontSize:42,bold:true,color:W,lineSpacing:52});
tx(s,'Turning a chatbot that usually works into a component your code can trust.',{x:M,y:4.6,w:10.6,h:0.8,fontSize:16,color:'BBD3E6',lineSpacing:24});
tx(s,'Tahmid Rahman  ·  AI Lead Engineer & Consultant  ·  aiwithtahmid.com',{x:M,y:6.8,w:CW,h:0.35,fontSize:12,color:DMU});
s.addNotes('Open with a question: who has built something with an LLM that worked in the demo and broke when someone else used it? That gap is today.');

/* 2 RECAP */
s=light('Last week, this week','WHERE WE ARE');
[[M,'Class 3','What a model reads, how it picks the next token, and how to choose one with numbers.',LINE,W],
 [6.95,'Class 4','How to control what comes out, so that code, not a human, can read it and act on it.',BLUE,TINT]]
.forEach(([x,t,d,b,f])=>{card(s,x,1.75,5.73,1.4,f,b);
  tx(s,t,{x:x+0.35,y:1.93,w:5.0,h:0.35,fontSize:15,bold:true,color:BLUED});
  tx(s,d,{x:x+0.35,y:2.33,w:5.05,h:0.75,fontSize:14,color:INK,lineSpacing:20});});
tx(s,'You leave today able to',{x:M,y:3.45,w:CW,h:0.4,fontSize:17,bold:true,color:NAVY});
[['Set the controls, and dodge their traps','temperature, max_tokens, stop, seed'],
 ['Get data, not text','Strict schemas, validated with Pydantic, retried on failure'],
 ['Let a model use your functions safely','The tool-calling loop, with your code as gatekeeper'],
 ['Treat prompts as code','Versioned files, tested against a fixed set of cases']]
.forEach(([t,d],i)=>{const x=M+(i%2)*6.3, y=4.0+Math.floor(i/2)*1.1;
  s.addShape(p.ShapeType.ellipse,{x,y:y+0.06,w:0.22,h:0.22,fill:{color:BLUE},line:{color:BLUE}});
  tx(s,t,{x:x+0.4,y,w:5.5,h:0.35,fontSize:15,bold:true,color:INK});
  tx(s,d,{x:x+0.4,y:y+0.38,w:5.5,h:0.35,fontSize:13,color:MU});});
foot(s,2,false);
s.addNotes('One running example all class: a support bot for an online shop in Bangladesh, in English and Bangla. It continues from the Class 3 support message.');

/* 3 AGENDA */
s=dark('Today, in ninety minutes','AGENDA');
[['0:00','The controls on every call, and their traps','10 min',false],
 ['0:10','From text to data: structured outputs','15 min',false],
 ['0:25','Tool calling: the model asks, your code decides','10 min',false],
 ['0:35','Prompts are code','10 min',false],
 ['0:45','Lab: build the support bot, test two prompt versions','25 min',true],
 ['1:10','Homework, then open Q and A','20 min',false]]
.forEach(([t,l,d,b],i)=>{const y=1.8+i*0.72;
  tx(s,t,{x:M,y,w:1.0,h:0.4,fontFace:MONO,fontSize:15,bold:true,color:LB});
  tx(s,l,{x:M+1.25,y,w:9.0,h:0.4,fontSize:17,bold:b,color:b?W:'D7E4EF'});
  tx(s,d,{x:10.6,y,w:2.08,h:0.4,fontSize:13,color:DMU,align:'right'});});
tx(s,'Every measured result in this deck comes from the Class 4 notebook, run against Groq on 9 November 2026. Your results will be close.',{x:M,y:6.25,w:11.6,h:0.5,fontSize:13,italic:true,color:DMU});
foot(s,3,true);
s.addNotes('The lab is where it all comes together. Laptops open from minute 45.');

/* 4 DEMO VS PRODUCTION */
s=light('The demo works. Production is different.','WHY THIS CLASS');
s.addTable([
  [{text:'',options:{fill:{color:BG}}},{text:'Demo',options:{bold:true,color:W,fill:{color:MU}}},{text:'Production',options:{bold:true,color:W,fill:{color:BLUED}}}],
  [{text:'Who reads the output',options:{bold:true}},{text:'You, a human'},{text:'Your code',options:{bold:true,color:BLUED}}],
  [{text:'How many requests',options:{bold:true}},{text:'Ten, while you watch'},{text:'100,000 a day, while you sleep'}],
  [{text:'A strange answer',options:{bold:true}},{text:'You shrug and retry'},{text:'A ticket goes to the wrong team'}],
  [{text:'Changing the prompt',options:{bold:true}},{text:'Edit and eyeball'},{text:'Edit, test, then ship'}]
],{x:M,y:1.8,w:CW,colW:[3.2,4.2,4.63],fontFace:FT,fontSize:15,color:INK,fill:{color:W},border:{type:'solid',color:LINE,pt:1},rowH:0.62,valign:'middle',margin:[4,12,4,12]});
card(s,M,5.25,CW,1.25,NAVY,NAVY);
tx(s,'Once code reads the output, "usually right" is a bug. Everything today turns a model\'s answer into something a program can depend on.',{x:M+0.35,y:5.42,w:11.3,h:0.95,fontSize:16,bold:true,color:W,lineSpacing:23});
foot(s,4,false);
s.addNotes('This is the framing for the whole class. Keep coming back to it: who reads this output, a person or a program?');

/* 5 CONTROLS */
s=dark('The controls on every call','GENERATION CONTROL');
s.addTable([
  [{text:'Control',options:{bold:true,color:W,fill:{color:BLUED}}},{text:'What it does',options:{bold:true,color:W,fill:{color:BLUED}}},{text:'The trap',options:{bold:true,color:W,fill:{color:BLUED}}}],
  [{text:'temperature',options:{fontFace:MONO,color:LB,bold:true}},{text:'How adventurous the next-token pick is',options:{color:SOFT}},{text:'High is not reproducible. Near 0 for anything code reads',options:{color:AML}}],
  [{text:'max_tokens',options:{fontFace:MONO,color:LB,bold:true}},{text:'Hard ceiling on output, thinking included',options:{color:SOFT}},{text:'Too low on a reasoning model: empty answer, full price (Class 1)',options:{color:AML}}],
  [{text:'stop',options:{fontFace:MONO,color:LB,bold:true}},{text:'Ends generation when a string appears',options:{color:SOFT}},{text:'On reasoning models it can fire inside the hidden thinking',options:{color:AML}}],
  [{text:'seed',options:{fontFace:MONO,color:LB,bold:true}},{text:'Asks for the same random choices each run',options:{color:SOFT}},{text:'Best effort only. Never a guarantee',options:{color:AML}}]
],{x:M,y:1.8,w:CW,colW:[2.2,4.6,5.23],fontFace:FT,fontSize:14,fill:{color:CARD},border:{type:'solid',color:NAVY2,pt:1},rowH:[0.5,0.75,0.75,0.75,0.75],valign:'middle',margin:[4,12,4,12]});
tx(s,'Two of these traps are easy to miss, even for experienced engineers. Next two slides.',{x:M,y:5.8,w:11.6,h:0.5,fontSize:14,italic:true,color:DMU});
foot(s,5,true);
s.addNotes('temperature and max_tokens were covered in Classes 1 and 3; move quickly. The new ones are stop and seed.');

/* 6 STOP TRAP */
s=light('Trap: a stop sequence on a reasoning model','GENERATION CONTROL');
tx(s,'Prompt: "List three Bangladeshi cities, then the word END, then three more."   stop = ["END"]',{x:M,y:1.7,w:CW,h:0.4,fontSize:13.5,italic:true,color:MU});
card(s,M,2.25,5.73,2.5,TINT,BLUE);
tx(s,'qwen3.8-27b',{x:M+0.35,y:2.42,w:5,h:0.4,fontSize:18,bold:true,color:BLUED});
tx(s,'Dhaka\nChattogram\nSylhet',{x:M+0.35,y:2.95,w:5,h:1.2,fontFace:MONO,fontSize:16,color:INK,lineSpacing:24});
tx(s,'Stopped exactly where asked.',{x:M+0.35,y:4.2,w:5,h:0.35,fontSize:13,color:MU});
card(s,6.95,2.25,5.73,2.5,AMT,AM);
tx(s,'gpt-oss-20b',{x:7.3,y:2.42,w:5,h:0.4,fontSize:18,bold:true,color:AM});
tx(s,'""   (empty)',{x:7.3,y:2.95,w:5,h:0.5,fontFace:MONO,fontSize:20,bold:true,color:AM});
tx(s,'49 output tokens billed. Zero delivered.',{x:7.3,y:3.6,w:5,h:0.4,fontSize:14,bold:true,color:INK});
tx(s,'It planned its answer in hidden thinking, wrote "END" while planning, and the stop fired there.',{x:7.3,y:4.0,w:5.1,h:0.7,fontSize:12.5,color:MU,lineSpacing:17});
card(s,M,5.05,CW,1.4,NAVY,NAVY);
tx(s,'Rule: do not use stop sequences with reasoning models. Control the format with a schema instead, which is the next section.',{x:M+0.35,y:5.25,w:11.3,h:1.0,fontSize:16,bold:true,color:W,lineSpacing:23});
foot(s,6,false);
s.addNotes('This is the same family of bug as Class 1, where the model spent its whole budget thinking. Reasoning models have a hidden phase, and controls apply to it too.');

/* 7 SEED */
s=dark('Trap: a seed is a request, not a promise','GENERATION CONTROL');
tx(s,'"Invent a name for a Dhaka tea stall."   temperature 1.2, four runs each',{x:M,y:1.7,w:CW,h:0.4,fontSize:13.5,italic:true,color:DMU});
card(s,M,2.25,5.73,2.6,CARD,BLUE);
tx(s,'seed = 42',{x:M+0.35,y:2.42,w:5,h:0.4,fontFace:MONO,fontSize:17,bold:true,color:LB});
tx(s,'Sundar Bazar Chai Spot\nSundar Bazar Chai\nSundar Bazar Chai\nSundar Bazar Chai',{x:M+0.35,y:2.95,w:5,h:1.7,fontFace:MONO,fontSize:14.5,color:W,lineSpacing:22});
card(s,6.95,2.25,5.73,2.6,CARD,NAVY2);
tx(s,'no seed',{x:7.3,y:2.42,w:5,h:0.4,fontFace:MONO,fontSize:17,bold:true,color:SOFT});
tx(s,'Shib Shashant Tea House\nBengal Tea Kotha\nTea-Bazar Dhaka\nChaPavilion Dhaka',{x:7.3,y:2.95,w:5,h:1.7,fontFace:MONO,fontSize:14.5,color:SOFT,lineSpacing:22});
tx(s,'Three of four identical, one drifted. Providers call seeds "best effort".',{x:M,y:5.1,w:11.6,h:0.4,fontSize:16,bold:true,color:LB});
tx(s,'Use a seed to make bugs easier to reproduce. If an answer must be identical every time, a receipt, a legal summary, store it once. Do not regenerate it.',{x:M,y:5.6,w:11.6,h:0.8,fontSize:14,color:SOFT,lineSpacing:20});
foot(s,7,true);
s.addNotes('Ask: what in your future product must never change between two views? Those things are stored, not generated.');

/* 8 SECTION */
s=p.addSlide(); s.background={color:BLUED};
tx(s,'PART 2',{x:M,y:1.9,w:CW,h:0.3,fontSize:13,bold:true,charSpacing:3,color:LB});
tx(s,'From text to data',{x:M,y:2.4,w:11.4,h:1.0,fontSize:42,bold:true,color:W});
tx(s,'Your code cannot route a ticket on a sentence. It needs an order ID, a label from a fixed list, and a number. Three ways to get there, and only one is reliable.',{x:M,y:3.7,w:11.0,h:1.4,fontSize:19,color:'C9E0F2',lineSpacing:27});
s.addNotes('Transition. The rest of the hour is about getting data you can trust.');

/* 9 ASK NICELY */
s=light('"Please reply in JSON" is not a contract','STRUCTURED OUTPUTS');
tx(s,'Same instruction, two messages, one after the other. Both parsed. Look at the values.',{x:M,y:1.7,w:CW,h:0.4,fontSize:14,color:INK});
code(s,'English message:\n{"order_id": "A1234", "issue": "Order not received after 5 days",\n "urgency": 4, "language": "English"}\n\nBangla message:\n{"order_id": "A1234", "issue": "Order not received after 3 days",\n "urgency": 4, "language": "Bengali"}',M,2.25,7.6,3.05,13);
card(s,8.55,2.25,4.13,3.05,AMT,AM);
tx(s,'What went wrong',{x:8.85,y:2.42,w:3.6,h:0.4,fontSize:16,bold:true,color:AM});
tx(s,'issue: a whole sentence, different every time\n\nlanguage: "English" and "Bengali", not a code your system knows\n\nAnd sometimes json.loads throws, because the model wrapped it in a ```json fence.',{x:8.85,y:2.9,w:3.65,h:2.3,fontSize:13,color:INK,lineSpacing:18});
card(s,M,5.55,CW,0.95,NAVY,NAVY);
tx(s,'At 100,000 messages a day, every way it can go wrong, it will.',{x:M+0.35,y:5.78,w:11.3,h:0.5,fontSize:17,bold:true,color:W});
foot(s,9,false);
s.addNotes('A parse failure is the obvious bug. Values that parse but mean nothing are the dangerous one, because nothing crashes.');

/* 10 LADDER */
s=dark('Three levels of structure','STRUCTURED OUTPUTS');
[['1','Ask nicely','"Reply in JSON with these keys."','Might not parse. Values are whatever it likes.',AM],
 ['2','JSON mode','response_format = json_object','Always valid JSON. Keys and values still whatever it likes.',AML],
 ['3','Strict schema','response_format = json_schema, strict','Valid JSON, your keys, your labels, your types. Every time.',LB]]
.forEach(([n,t,c,d,col],i)=>{const y=1.85+i*1.35;card(s,M,y,CW,1.15,CARD,i===2?BLUE:NAVY2);
  tx(s,n,{x:M+0.3,y:y+0.22,w:0.6,h:0.6,fontSize:30,bold:true,color:col});
  tx(s,t,{x:M+1.0,y:y+0.18,w:3.0,h:0.4,fontSize:18,bold:true,color:W});
  tx(s,c,{x:M+1.0,y:y+0.62,w:4.2,h:0.35,fontFace:MONO,fontSize:11.5,color:DMU});
  tx(s,d,{x:M+5.4,y:y+0.32,w:6.3,h:0.6,fontSize:14.5,color:i===2?W:SOFT,lineSpacing:20});});
tx(s,'Measured on the Bangla message:  JSON mode gave  issue  as a Bangla phrase meaning "delivery delay".  Strict schema gave  issue: "late_delivery".',{x:M,y:5.95,w:11.6,h:0.7,fontSize:13,color:LB,lineSpacing:19});
foot(s,10,true);
s.addNotes('Strict mode works because the provider constrains generation: tokens that would break the schema cannot be picked. That is a guarantee from the decoder, not a polite request.');

/* 11 SCHEMA */
s=light('The schema is the contract','STRUCTURED OUTPUTS');
code(s,'TICKET_SCHEMA = {\n  "type": "object",\n  "properties": {\n    "order_id": {"type": ["string", "null"]},\n    "issue":    {"type": "string",\n                 "enum": ["late_delivery", "wrong_item",\n                          "refund", "payment", "other"]},\n    "urgency":  {"type": "integer", "minimum": 1, "maximum": 5},\n    "language": {"type": "string", "enum": ["bn", "en", "mixed"]}\n  },\n  "required": ["order_id", "issue", "urgency", "language"],\n  "additionalProperties": False\n}',M,1.75,7.3,4.75,12);
[['enum','The only labels allowed. Your database and your routing rules expect exactly these.'],
 ['integer, 1 to 5','A number your code can sort and threshold. Never "high", or the same word in Bangla.'],
 ['null allowed','"No order ID" is a valid answer. Without this, models invent one.'],
 ['additionalProperties: false','No surprise keys.']]
.forEach(([t,d],i)=>{const y=1.75+i*1.2;
  tx(s,t,{x:8.25,y,w:4.4,h:0.35,fontFace:MONO,fontSize:13.5,bold:true,color:BLUED});
  tx(s,d,{x:8.25,y:y+0.38,w:4.4,h:0.75,fontSize:13,color:INK,lineSpacing:18});});
foot(s,11,false);
s.addNotes('The null point matters more than it looks: if order_id is required and must be a string, a model faced with no order ID will make one up. Allowing null is allowing honesty.');

/* 12 PYDANTIC */
s=dark('Never trust, always validate','STRUCTURED OUTPUTS');
code(s,'class Ticket(BaseModel):\n    order_id: Optional[str]\n    issue: Literal["late_delivery", "wrong_item",\n                   "refund", "payment", "other"]\n    urgency: int = Field(ge=1, le=5)\n    language: Literal["bn", "en", "mixed"]',M,1.75,6.4,2.55,12.5);
card(s,M,4.5,6.4,1.95,DEEP,AM);
tx(s,'THE JSON-MODE ANSWER, CHECKED',{x:M+0.3,y:4.65,w:6,h:0.3,fontSize:11,bold:true,charSpacing:2,color:AML});
tx(s,'REJECTED (1 problem)\nissue -> Input should be \'late_delivery\', \'wrong_item\',\n         \'refund\', \'payment\' or \'other\'',{x:M+0.3,y:5.05,w:6,h:1.3,fontFace:MONO,fontSize:12.5,color:W,lineSpacing:18});
tx(s,'The production pattern',{x:7.4,y:1.8,w:5.3,h:0.4,fontSize:17,bold:true,color:LB});
[['Validate','Every answer, in your code, even with a strict schema.'],['Retry once, with the error','Send the model its own validation error and ask again.'],['Fail safely','Still invalid? A human gets the ticket. Never guess.']]
.forEach(([t,d],i)=>{const y=2.35+i*1.3;
  s.addShape(p.ShapeType.roundRect,{x:7.4,y,w:0.5,h:0.5,fill:{color:i===2?AM:BLUE},line:{color:i===2?AM:BLUE},rectRadius:0.1});
  tx(s,String(i+1),{x:7.4,y:y+0.09,w:0.5,h:0.35,fontSize:16,bold:true,color:W,align:'center'});
  tx(s,t,{x:8.1,y:y-0.02,w:4.5,h:0.4,fontSize:15,bold:true,color:W});
  tx(s,d,{x:8.1,y:y+0.38,w:4.5,h:0.7,fontSize:13,color:SOFT,lineSpacing:18});});
foot(s,12,true);
s.addNotes('Why validate if the schema is strict? Providers have bugs, schemas change between versions, and some models only support JSON mode. Validation is cheap insurance. OWASP lists improper output handling among the top risks for LLM applications.');

/* 13 TOOL CALLING */
s=light('Tool calling: the model asks, your code decides','TOOL CALLING');
const flow=[['Customer','"Where is my order A1234?"',W,LINE],['Model','asks: get_order_status\n{"order_id": "A1234"}',TINT,BLUE],['Your code','checks the ID,\nqueries the database',NAVY,NAVY],['Model','writes the reply from\nthe real result',TINT,BLUE],['Customer','"In transit with Pathao,\narriving 12 November"',W,LINE]];
flow.forEach(([t,d,f,b],i)=>{const x=M+i*2.42;
  s.addShape(p.ShapeType.roundRect,{x,y:1.85,w:2.15,h:1.65,fill:{color:f},line:{color:b,width:1},rectRadius:0.08});
  tx(s,t,{x:x+0.1,y:2.0,w:1.95,h:0.35,fontSize:14.5,bold:true,color:f===NAVY?W:BLUED,align:'center'});
  tx(s,d,{x:x+0.1,y:2.42,w:1.95,h:1.0,fontSize:11.5,color:f===NAVY?SOFT:INK,align:'center',lineSpacing:16,fontFace:i===1?MONO:FT});
  if(i<4)s.addShape(p.ShapeType.rightArrow,{x:x+2.17,y:2.5,w:0.23,h:0.3,fill:{color:BLUE},line:{color:BLUE}});});
card(s,M,3.85,5.73,2.6,W,LINE);
tx(s,'What you give the model',{x:M+0.35,y:4.02,w:5,h:0.35,fontSize:15,bold:true,color:BLUED});
tx(s,'A description of each function: its name, what it does, and the arguments it takes, as a schema. That is all. The model never sees your code or your database.',{x:M+0.35,y:4.45,w:5.05,h:1.9,fontSize:13.5,color:INK,lineSpacing:20});
card(s,6.95,3.85,5.73,2.6,AMT,AM);
tx(s,'What you never give it',{x:7.3,y:4.02,w:5,h:0.35,fontSize:15,bold:true,color:AM});
tx(s,'The power to run anything. The model only asks. Your code checks the request, runs it or refuses, and hands back the result. You stay in control of every action.',{x:7.3,y:4.45,w:5.05,h:1.9,fontSize:13.5,color:INK,lineSpacing:20});
foot(s,13,false);
s.addNotes('This is the most important idea for the rest of the course. Agents in Classes 12 to 16 are this loop, repeated. Security in Class 17 is about what your code does in the middle box.');

/* 14 LOOP MEASURED */
s=dark('The loop, run for real','TOOL CALLING');
[['Where is my order A1234?','get_order_status("A1234")  ->  in transit, Pathao, 12 November','"Your order A1234 is currently in transit with Pathao. It should arrive by 12 November."',false],
 ['আমার অর্ডার B7781 কোথায়?','get_order_status("B7781")  ->  delivered, 6 November','"আপনার অর্ডার B7781 ইতিমধ্যেই ৬ নভেম্বর তারিখে সফলভাবে পৌঁছে গেছে।"',true],
 ['Check order Z99 for me','get_order_status("Z99")  ->  REFUSED: invalid order id format','"The order ID Z99 doesn\'t match the required format... one capital letter followed by four digits."',false]]
.forEach(([q,c,a,bn],i)=>{const y=1.8+i*1.55;card(s,M,y,CW,1.38,CARD,i===2?AM:NAVY2);
  tx(s,q,{x:M+0.3,y:y+0.14,w:11.4,h:0.35,fontSize:15,bold:true,color:W,fontFace:bn?BN:FT});
  tx(s,c,{x:M+0.3,y:y+0.53,w:11.4,h:0.3,fontFace:MONO,fontSize:12,color:i===2?AML:LB});
  tx(s,a,{x:M+0.3,y:y+0.88,w:11.4,h:0.4,fontSize:12.5,italic:true,color:SOFT,fontFace:bn?BN:FT});});
tx(s,'Z99 was refused by your function, not by the model. The model never touched the database.',{x:M,y:6.5,w:11.6,h:0.35,fontSize:13.5,bold:true,color:AML});
foot(s,14,true);
s.addNotes('Point at the middle line of each card: that is what the model asked for. The facts in each answer came from your function, not from the model\'s memory.');

/* 15 TOOL RULES */
s=light('Five rules for tools','TOOL CALLING');
[['Validate every argument','Treat what the model asks for like user input from a stranger. Check formats, ranges, ownership.'],
 ['Read before write','Start with tools that only look things up. A tool that refunds or deletes needs extra checks.'],
 ['Cap the loop','A maximum number of turns. Without one, a confused model can call tools forever, on your bill.'],
 ['Log every call','What was asked, with which arguments, and what came back. You will need it the day something goes wrong.'],
 ['A human for the irreversible','Money, deletions, messages to customers: the model proposes, a person approves.']]
.forEach(([t,d],i)=>{const y=1.75+i*0.93;
  s.addShape(p.ShapeType.roundRect,{x:M,y,w:0.52,h:0.52,fill:{color:i===4?AM:BLUE},line:{color:i===4?AM:BLUE},rectRadius:0.1});
  tx(s,String(i+1),{x:M,y:y+0.09,w:0.52,h:0.35,fontSize:17,bold:true,color:W,align:'center'});
  tx(s,t,{x:M+0.8,y:y-0.02,w:4.0,h:0.4,fontSize:16,bold:true,color:INK});
  tx(s,d,{x:M+4.9,y:y+0.02,w:7.1,h:0.75,fontSize:13.5,color:MU,lineSpacing:19});});
tx(s,'OWASP lists "excessive agency", tools with more power than they need, among the top ten risks for LLM applications. Class 17 goes deep.',{x:M,y:6.45,w:CW,h:0.4,fontSize:12.5,italic:true,color:MU});
foot(s,15,false);
s.addNotes('Homework exercise 2 is rule 2 in practice: a refund tool that only accepts delivered orders.');

/* 16 VAGUE INSTRUCTION */
s=dark('A vague instruction is a suggestion','PRODUCTION PROMPTING');
card(s,M,1.8,5.73,3.0,CARD,AM);
tx(s,'BEFORE',{x:M+0.35,y:1.98,w:3,h:0.3,fontSize:11,bold:true,charSpacing:2,color:AML});
tx(s,'"Answer in the customer\'s language."',{x:M+0.35,y:2.35,w:5.1,h:0.6,fontSize:15,bold:true,color:W});
tx(s,'Customer wrote: "Where is my order A1234?"',{x:M+0.35,y:3.1,w:5.1,h:0.35,fontSize:13,color:SOFT});
tx(s,'Bot replied: অর্ডার A1234 বর্তমানে ট্রানজিটে আছে...',{x:M+0.35,y:3.5,w:5.1,h:0.4,fontSize:13,color:AML,fontFace:BN});
tx(s,'Probably because the prompt also mentions Bangladesh.',{x:M+0.35,y:4.05,w:5.1,h:0.6,fontSize:12.5,italic:true,color:DMU});
card(s,6.95,1.8,5.73,3.0,CARD,BLUE);
tx(s,'AFTER',{x:7.3,y:1.98,w:3,h:0.3,fontSize:11,bold:true,charSpacing:2,color:LB});
tx(s,'"Reply in the same language the customer used in their last message: English if they wrote English, Bangla if they wrote Bangla."',{x:7.3,y:2.35,w:5.1,h:1.2,fontSize:14,bold:true,color:W,lineSpacing:20});
tx(s,'Bot replied: "Your order A1234 is currently in transit..."',{x:7.3,y:3.75,w:5.1,h:0.6,fontSize:13,color:LB});
tx(s,'Models fill gaps with guesses. Precise instructions leave fewer gaps. And you only found this gap because you tested in both languages.',{x:M,y:5.15,w:11.6,h:0.9,fontSize:16,bold:true,color:LB,lineSpacing:23});
foot(s,16,true);
s.addNotes('This happened while building the notebook. It is the perfect bridge to prompts as code: a one-line change fixed it, and a test caught it.');

/* 17 PROMPTS ARE CODE */
s=light('Prompts are code','PRODUCTION PROMPTING');
card(s,M,1.75,5.2,4.7,DEEP,NAVY2);
tx(s,'class4/\n├── Class4.ipynb\n└── prompts/\n    ├── triage_v1.md\n    ├── triage_v2.md\n    └── triage_v3.md   ← your homework',{x:M+0.3,y:1.95,w:4.7,h:2.4,fontFace:MONO,fontSize:13.5,color:GREEN,lineSpacing:21});
tx(s,'In files, in git, reviewed in diffs, like any other code. Never pasted inline where nobody can see what changed.',{x:M+0.3,y:4.55,w:4.65,h:1.7,fontSize:13,color:SOFT,lineSpacing:19});
tx(s,'Anatomy of the v2 prompt',{x:6.2,y:1.75,w:6.4,h:0.4,fontSize:17,bold:true,color:NAVY});
[['Role and context','Support triage for an online shop in Bangladesh, English and Bangla.'],
 ['Definitions','What each label means, in one line each.'],
 ['Shop policy','Rules no model can guess: a broken item is wrong_item; a rider asking for cash is payment.'],
 ['Edge-case rules','Bangla digits in order numbers; null when there is no ID.'],
 ['One example','A Bangla message and its correct answer.']]
.forEach(([t,d],i)=>{const y=2.3+i*0.83;card(s,6.2,y,6.48,0.72,i===2?TINT:W,i===2?BLUE:LINE);
  tx(s,t,{x:6.45,y:y+0.12,w:2.2,h:0.5,fontSize:13.5,bold:true,color:BLUED});
  tx(s,d,{x:8.7,y:y+0.1,w:3.85,h:0.6,fontSize:12,color:INK,lineSpacing:16});});
foot(s,17,false);
s.addNotes('The output format is not in the prompt at all: the strict schema carries it. The schema is part of the prompt.');

/* 18 TEST RESULTS */
s=dark('Test prompt versions like code','PRODUCTION PROMPTING');
tx(s,'14 messages with known answers: 8 general, 6 decided by shop policy. gpt-oss-20b, strict schema, temperature 0.',{x:M,y:1.7,w:CW,h:0.4,fontSize:13.5,italic:true,color:DMU});
[[M,'v1','11 / 14','One line of instructions. The schema\'s label list did most of the work.',NAVY2,SOFT],[6.95,'v2','13 / 14','Definitions, shop policy, edge-case rules, one example.',BLUE,LB]]
.forEach(([x,t,sc,d,b,c])=>{card(s,x,2.25,5.73,1.9,CARD,b);
  tx(s,t,{x:x+0.35,y:2.42,w:1.2,h:0.5,fontFace:MONO,fontSize:22,bold:true,color:c});
  tx(s,sc,{x:x+1.6,y:2.36,w:3.8,h:0.7,fontSize:34,bold:true,color:W});
  tx(s,d,{x:x+0.35,y:3.2,w:5.05,h:0.8,fontSize:13,color:SOFT,lineSpacing:18});});
tx(s,'What v1 got wrong, all policy cases:',{x:M,y:4.45,w:CW,h:0.35,fontSize:14,bold:true,color:W});
tx(s,'"The phone arrived with a cracked screen. Please send a new one."      v1: other        policy says: wrong_item\n"Order N5050 came damaged, the box was crushed."                       v1: other        policy says: wrong_item\n"When will the refund for order m4040 reach my bKash?"                 v1: m4040        policy says: M4040',{x:M,y:4.85,w:11.8,h:1.2,fontFace:MONO,fontSize:11.5,color:SOFT,lineSpacing:19});
tx(s,'v2 fixed all three. No model can guess your policy: it has to be written down, then tested.',{x:M,y:6.25,w:11.6,h:0.4,fontSize:14.5,bold:true,color:LB});
foot(s,18,true);
s.addNotes('Stop here and ask: why did v1 do so well on the general cases? Because the allowed labels in the schema already told it a lot. Prompts and schemas work together.');

/* 19 REGRESSION */
s=light('...and v2 broke something v1 got right','PRODUCTION PROMPTING');
card(s,M,1.8,CW,1.5,AMT,AM);
tx(s,'অর্ডার নম্বর ৪৫৬৭, ভুল সাইজ পাঠিয়েছেন।',{x:M+0.35,y:1.98,w:7,h:0.45,fontFace:BN,fontSize:18,bold:true,color:INK});
tx(s,'"Order number 4567, you sent the wrong size."      v1: wrong_item, 4567  ✓       v2: wrong_item, null  ✗',{x:M+0.35,y:2.6,w:11.3,h:0.5,fontSize:14,color:INK});
[['Why',"v2 added the rule \"order IDs are one capital letter and four digits\". This ID has no letter, so v2 decided it was not an ID and returned null. One new rule silently broke an old case."],
 ['The name for it','A regression: a change that fixes one thing and breaks another. Just as common in prompts as in code, and just as invisible unless you test everything.'],
 ['The workflow','Change the prompt file. Run the whole test set. Commit only if the score held or improved. Exactly what you did with code in Class 2.']]
.forEach(([t,d],i)=>{const x=M+i*4.14;card(s,x,3.6,3.74,2.85,W,i===2?BLUE:LINE);
  tx(s,t,{x:x+0.3,y:3.78,w:3.2,h:0.4,fontSize:16,bold:true,color:BLUED});
  tx(s,d,{x:x+0.3,y:4.25,w:3.2,h:2.1,fontSize:13,color:INK,lineSpacing:19});});
foot(s,19,false);
s.addNotes('This happened on two separate runs while building the notebook, so it is stable. It is also the homework: write v3 that passes all fourteen. Hint: older orders use four digits and no letter.');

/* 20 LAB INTRO */
s=p.addSlide(); s.background={color:BLUED};
tx(s,'LAB  ·  25 MINUTES',{x:M,y:1.5,w:CW,h:0.3,fontSize:13,bold:true,charSpacing:3,color:LB});
tx(s,'Build the support bot',{x:M,y:2.0,w:11.4,h:0.9,fontSize:40,bold:true,color:W});
tx(s,'Open Class4.ipynb from the Class4 folder, so it can find the prompts folder. You will hit every trap from today on purpose, then fix it.',{x:M,y:3.2,w:11.0,h:1.2,fontSize:18,color:'C9E0F2',lineSpacing:26});
tx(s,'Whole notebook: about 50 API calls, about a quarter of a cent.',{x:M,y:4.65,w:11.0,h:0.5,fontSize:19,bold:true,color:W});
tx(s,'Windows:  .venv\\Scripts\\python -m pip install -r Class4\\requirements.txt\nmacOS:    .venv/bin/python -m pip install -r Class4/requirements.txt',{x:M,y:5.45,w:11.6,h:0.8,fontFace:MONO,fontSize:14,color:'C9E0F2',lineSpacing:22});
s.addNotes('Only one new package this week: pydantic. Everything else is already installed from earlier classes.');

/* 21 LAB STEPS */
s=dark('The notebook, step by step','LAB');
[['1','The controls','stop on two models; seed vs no seed'],
 ['2','Ask nicely','Watch the values drift'],
 ['3','JSON mode, then strict','Then Pydantic, then retry with the error'],
 ['4','Tool calling','The full loop, in English and Bangla, with a refusal'],
 ['5','Prompts as code','v1 vs v2 on fourteen cases, and the regression']]
.forEach(([n,t,d],i)=>{const x=M+(i%2)*6.3, y=1.8+Math.floor(i/2)*1.3;
  s.addShape(p.ShapeType.roundRect,{x,y,w:0.55,h:0.55,fill:{color:i===4?AM:BLUE},line:{color:i===4?AM:BLUE},rectRadius:0.1});
  tx(s,n,{x,y:y+0.1,w:0.55,h:0.35,fontSize:18,bold:true,color:W,align:'center'});
  tx(s,t,{x:x+0.8,y:y-0.02,w:5,h:0.4,fontSize:17,bold:true,color:W});
  tx(s,d,{x:x+0.8,y:y+0.42,w:5.1,h:0.5,fontSize:13.5,color:SOFT});});
tx(s,'In class: Steps 3 to 5. Steps 1 and 2 take five minutes at home.',{x:M,y:5.85,w:11.6,h:0.5,fontSize:14,bold:true,color:AML});
foot(s,21,true);
s.addNotes('If time is short, run Step 5 live on the projector: the v1 vs v2 table and the regression is the moment of the class.');

/* 22 HOMEWORK */
s=p.addSlide(); s.background={color:NAVY};
s.addImage({path:'logo.png',x:M,y:0.55,w:0.72,h:0.65});
tx(s,'BEFORE THE NEXT CLASS',{x:M,y:1.6,w:CW,h:0.3,fontSize:12,bold:true,charSpacing:3,color:BLUE});
tx(s,'Your fourth assignment',{x:M,y:2.0,w:CW,h:0.6,fontSize:32,bold:true,color:W});
card(s,M,2.8,CW,1.75,CARD,BLUE);
tx(s,'1. Write prompts/triage_v3.md that passes all fourteen cases, then add one new case and fix it without breaking any other.\n2. Add a request_refund tool that only accepts delivered orders: show one call it accepts and one it refuses.\n3. Push the notebook, your three prompt files and class4_results.json.',{x:M+0.4,y:2.98,w:11.2,h:1.5,fontSize:15.5,color:W,lineSpacing:24});
[[M,'Next class','Class 5: Context Engineering. Context rot, compaction, caching, and what each one costs.'],
 [6.95,'The one thing to remember','If code reads the output, "usually right" is a bug. Constrain it, validate it, test it.']]
.forEach(([x,t,d])=>{tx(s,t,{x,y:4.85,w:5.7,h:0.35,fontSize:14,bold:true,color:LB});
  tx(s,d,{x,y:5.25,w:5.7,h:1.2,fontSize:16,color:SOFT,lineSpacing:23});});
tx(s,'Tahmid Rahman  ·  aiwithtahmid.com  ·  Questions now, or in the group',{x:M,y:6.8,w:CW,h:0.35,fontSize:12,color:DMU});
s.addNotes('For v3 the hint is on slide 19: older orders have four-digit IDs with no letter. The best submissions will also add a test case that v3 initially failed.');

/* 23 SOURCES */
s=light('Sources','READ FURTHER');
const src=[
 'All measured results: the Class 4 notebook, run against Groq\'s API on 9 November 2026 (gpt-oss-20b and qwen3.8-27b)',
 'Groq API documentation: structured outputs (response_format json_object and json_schema), tool use, reasoning models',
 'JSON Schema specification: json-schema.org',
 'Pydantic documentation, version 2: models, Literal types, field constraints, validation errors',
 'OWASP Top 10 for LLM Applications, 2025: LLM05 Improper Output Handling and LLM06 Excessive Agency',
 'Class 1 (thinking tokens and max_tokens) and Class 2 (tests before you ship) of this course'];
tx(s,src.map(x=>'•  '+x).join('\n'),{x:M,y:1.6,w:CW,h:5.0,fontSize:13.5,color:INK,lineSpacing:26});
foot(s,23,false);
s.addNotes('The OWASP list is worth ten minutes of reading before Class 17.');

p.writeFile({fileName:'AI-Engineering-MasterClass-Class-4.pptx'}).then(f=>console.log('written',f));
