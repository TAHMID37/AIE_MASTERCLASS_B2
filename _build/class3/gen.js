const pptxgen = require('pptxgenjs');
const p = new pptxgen();
p.layout = 'LAYOUT_WIDE';
p.author = 'Tahmid Rahman'; p.company = 'AI with Tahmid';
p.title = 'AI Engineering MasterClass - Class 3: Model Internals and Model Selection';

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
function foot(s,n,d){s.addText('AI Engineering MasterClass  ·  Class 3',{x:M,y:6.92,w:7,h:0.28,fontFace:FT,fontSize:10,color:d?FMU:MU,isTextBox:true,margin:0});
  s.addText(n+' / '+N,{x:11.5,y:6.92,w:1.18,h:0.28,fontFace:FT,fontSize:10,color:d?FMU:MU,align:'right',isTextBox:true,margin:0});}
function card(s,x,y,w,h,f,b){s.addShape(p.ShapeType.roundRect,{x,y,w,h,fill:{color:f},line:{color:b,width:1},rectRadius:0.08});}
function tx(s,t,o){s.addText(t,Object.assign({fontFace:FT,isTextBox:true,margin:0,valign:'top'},o));}
function chips(s,pieces,x,y,opt){ // token chips
  let cx=x; const h=opt.h||0.5, fs=opt.fs||16, font=opt.font||MONO;
  pieces.forEach((t,i)=>{const w=Math.max(0.45,(t.length*fs*0.0105)+0.3);
    s.addShape(p.ShapeType.roundRect,{x:cx,y,w,h,fill:{color:opt.fills[i%opt.fills.length]},line:{color:opt.line||LINE,width:1},rectRadius:0.06});
    tx(s,t.replace(/ /g,'·'),{x:cx,y:y+(h-0.32)/2,w,h:0.34,fontFace:font,fontSize:fs,color:opt.color||INK,align:'center'});
    cx+=w+0.08;});
  return cx;}
let s;

/* 1 TITLE */
s=p.addSlide(); s.background={color:NAVY};
s.addImage({path:'logo.png',x:M,y:0.6,w:0.85,h:0.76});
tx(s,'AI ENGINEERING MASTERCLASS  ·  CLASS 3 OF 20',{x:M,y:2.0,w:CW,h:0.3,fontSize:13,bold:true,charSpacing:3,color:LB});
tx(s,'Model Internals &\nModel Selection',{x:M,y:2.5,w:11.4,h:1.9,fontSize:42,bold:true,color:W,lineSpacing:52});
tx(s,'What happens between your prompt and the answer, and how to choose a model with numbers instead of hype.',{x:M,y:4.6,w:10.6,h:0.8,fontSize:16,color:'BBD3E6',lineSpacing:24});
tx(s,'Tahmid Rahman  ·  AI Lead Engineer & Consultant  ·  aiwithtahmid.com',{x:M,y:6.8,w:CW,h:0.35,fontSize:12,color:DMU});
s.addNotes('Ask the room: which model is the best? Collect three answers. Tell them that by the end of class they will see that the question has no answer until you say for what, in which language, and at what price.');

/* 2 RECAP */
s=light('Last week, this week','WHERE WE ARE');
[[M,'Class 2','You directed an agent: plan, constrain, verify, review every diff.',LINE,W],
 [6.95,'Class 3','You open the model up: what it reads, how it decides, and how to choose one for a real product.',BLUE,TINT]]
.forEach(([x,t,d,b,f])=>{card(s,x,1.75,5.73,1.4,f,b);
  tx(s,t,{x:x+0.35,y:1.93,w:5.0,h:0.35,fontSize:15,bold:true,color:BLUED});
  tx(s,d,{x:x+0.35,y:2.33,w:5.05,h:0.75,fontSize:14,color:INK,lineSpacing:20});});
tx(s,'You leave today able to',{x:M,y:3.45,w:CW,h:0.4,fontSize:17,bold:true,color:NAVY});
[['Explain the next-token loop','And what temperature actually changes.'],
 ['Read text the way a model does','Tokens, and why models cannot spell.'],
 ['Measure the Bangla token tax','On the models you can call, with your own sentences.'],
 ['Pick a model with evidence','A small eval, scored on accuracy, cost and speed.']]
.forEach(([t,d],i)=>{const x=M+(i%2)*6.3, y=4.0+Math.floor(i/2)*1.1;
  s.addShape(p.ShapeType.ellipse,{x,y:y+0.06,w:0.22,h:0.22,fill:{color:BLUE},line:{color:BLUE}});
  tx(s,t,{x:x+0.4,y,w:5.5,h:0.35,fontSize:15,bold:true,color:INK});
  tx(s,d,{x:x+0.4,y:y+0.38,w:5.5,h:0.35,fontSize:13,color:MU});});
foot(s,2,false);
s.addNotes('Bridge: last week the agent did the typing. Every agent sits on top of a model, and today we look inside it. Knowing how it works is how you predict where it will fail.');

/* 3 AGENDA */
s=dark('Today, in ninety minutes','AGENDA');
[['0:00','The one thing a model does','10 min',false],
 ['0:10','Tokens, and the Bangla token tax','20 min',false],
 ['0:30','Embeddings, attention, and the whole model in one picture','15 min',false],
 ['0:45','Lab: measure it yourself, then choose a model','25 min',true],
 ['1:10','Homework, then open Q and A','20 min',false]]
.forEach(([t,l,d,b],i)=>{const y=1.85+i*0.82;
  tx(s,t,{x:M,y,w:1.0,h:0.4,fontFace:MONO,fontSize:15,bold:true,color:LB});
  tx(s,l,{x:M+1.25,y,w:9.0,h:0.4,fontSize:17,bold:b,color:b?W:'D7E4EF'});
  tx(s,d,{x:10.6,y,w:2.08,h:0.4,fontSize:13,color:DMU,align:'right'});});
tx(s,'Every measured number in this deck comes from running the Class 3 notebook against real models this week. You will reproduce them yourself.',{x:M,y:6.05,w:11.6,h:0.6,fontSize:13,italic:true,color:DMU,lineSpacing:19});
foot(s,3,true);
s.addNotes('Stress that nothing here is from a blog post. If their numbers differ from the slides, that is a lesson too: models change, so you measure on the day you decide.');

/* 4 NEXT TOKEN */
s=dark('A model does one thing: predict the next token','THE CORE LOOP');
const loop=['Text so far','Model','A probability for every token','Pick one','Add it to the text'];
loop.forEach((t,i)=>{const x=M+i*2.42;
  s.addShape(p.ShapeType.roundRect,{x,y:1.85,w:2.1,h:1.0,fill:{color:i===1?BLUE:NAVY2},line:{color:i===1?LB:BLUED,width:1},rectRadius:0.08});
  tx(s,t,{x:x+0.1,y:2.08,w:1.9,h:0.6,fontSize:13.5,bold:true,color:W,align:'center',valign:'middle'});
  if(i<4)s.addShape(p.ShapeType.rightArrow,{x:x+2.13,y:2.2,w:0.26,h:0.3,fill:{color:LB},line:{color:LB}});});
tx(s,'repeat, a few hundred times, until it picks a "stop" token',{x:6.5,y:2.95,w:6.18,h:0.3,fontSize:12,color:DMU,align:'right'});
card(s,M,3.5,CW,2.55,CARD,NAVY2);
tx(s,'"The capital of Bangladesh is ..."   next-token probabilities (illustrative)',{x:M+0.35,y:3.65,w:11,h:0.3,fontSize:12,bold:true,color:LB});
[['Dhaka',0.92],['a',0.03],['the',0.02],['located',0.01],['everything else',0.02]].forEach(([t,v],i)=>{const y=4.1+i*0.36;
  tx(s,t,{x:M+0.35,y,w:2.2,h:0.3,fontFace:MONO,fontSize:13,color:W});
  s.addShape(p.ShapeType.rect,{x:M+2.7,y:y+0.04,w:Math.max(0.05,v*8.2),h:0.22,fill:{color:i===0?BLUE:BLUED},line:{color:i===0?BLUE:BLUED}});
  tx(s,v.toFixed(2),{x:M+2.8+Math.max(0.05,v*8.2),y,w:0.8,h:0.3,fontSize:12,color:SOFT});});
tx(s,'Everything a model writes, from a one-word answer to a whole program, is this loop. There is no separate "thinking" machinery: reasoning models just generate more tokens before the answer.',{x:M,y:6.2,w:11.6,h:0.6,fontSize:13.5,color:LB,lineSpacing:19});
foot(s,4,true);
s.addNotes('The bar chart is illustrative: Groq does not return token probabilities for these models, so we show the shape, then measure the behaviour on the next slide by sampling. The thinking point ties back to Class 1, where thinking tokens were billed as output.');

/* 5 TEMPERATURE */
s=light('Temperature: how the next token gets picked','THE CORE LOOP');
tx(s,'Same prompt, eight times each: "Name one colour. Reply with a single lowercase word."   gpt-oss-20b, measured this week',{x:M,y:1.7,w:CW,h:0.4,fontSize:13,italic:true,color:MU});
[[M,'Temperature 0','Always take the most likely token.',[['blue',8]],BLUE,TINT],
 [6.95,'Temperature 1.5','Sometimes take a less likely one.',[['blue',3],['red',3],['sky',1],['violet',1]],AM,AMT]]
.forEach(([x,t,d,counts,c,f])=>{card(s,x,2.2,5.73,2.9,f,c);
  tx(s,t,{x:x+0.35,y:2.38,w:5,h:0.4,fontSize:20,bold:true,color:c===AM?AM:BLUED});
  tx(s,d,{x:x+0.35,y:2.85,w:5,h:0.35,fontSize:13.5,color:MU});
  counts.forEach(([w,n],i)=>{const y=3.4+i*0.4;
    tx(s,w,{x:x+0.35,y,w:1.3,h:0.32,fontFace:MONO,fontSize:14,color:INK});
    s.addShape(p.ShapeType.rect,{x:x+1.7,y:y+0.05,w:n*0.42,h:0.24,fill:{color:c},line:{color:c}});
    tx(s,'×'+n,{x:x+1.8+n*0.42,y,w:0.6,h:0.32,fontSize:13,color:INK});});});
card(s,M,5.35,CW,1.2,NAVY,NAVY);
tx(s,'Rule for production',{x:M+0.35,y:5.5,w:5,h:0.35,fontSize:15,bold:true,color:LB});
tx(s,'Near 0 for anything that must be consistent: extraction, classification, code. Higher only when you want variety, like brainstorming.',{x:M+0.35,y:5.88,w:11.3,h:0.5,fontSize:14,color:W});
foot(s,5,false);
s.addNotes('Run this live from the notebook if time allows. Their high-temperature counts will differ from these. That is the point: high temperature is not reproducible.');

/* 6 TOKENS */
s=light('Tokens: what the model actually reads','TOKENS');
tx(s,'Models never see letters or words. They see chunks from a fixed vocabulary, each with an ID number.',{x:M,y:1.7,w:CW,h:0.4,fontSize:15,color:INK});
tx(s,'"Tahmid teaches AI engineering in Dhaka."   9 tokens',{x:M,y:2.35,w:CW,h:0.3,fontSize:12,bold:true,color:BLUED});
chips(s,['Tah','mid',' teaches',' AI',' engineering',' in',' Dh','aka','.'],M,2.75,{fills:[TINT,'F1F5F9'],fs:15});
[['"strawberry"','3 tokens',['st','raw','berry']],['"tokenisation"','2 tokens',['token','isation']],['" Bangladesh"','1 token',[' Bangladesh']]]
.forEach(([w,n,pc],i)=>{const y=3.7+i*0.85;
  tx(s,w,{x:M,y:y+0.1,w:2.4,h:0.35,fontFace:MONO,fontSize:15,color:INK});
  tx(s,n,{x:M+2.45,y:y+0.12,w:1.3,h:0.35,fontSize:13,color:MU});
  chips(s,pc,M+3.8,y,{fills:[AMT],line:AML,fs:15});});
tx(s,'gpt-oss tokeniser (o200k), measured with tiktoken. The dot · marks a space. Your name and your city get split; " Bangladesh" is one chunk because it is common in English text.',{x:M,y:6.25,w:CW,h:0.55,fontSize:12,italic:true,color:MU,lineSpacing:17});
foot(s,6,false);
s.addNotes('Ask: why is "Tahmid" two tokens but " Bangladesh" one? Because tokenisers learn their vocabulary from huge piles of text, and "Bangladesh" appears far more often than any single person\'s name.');

/* 7 WHY TOKENS MATTER */
s=dark('Why tokens matter to an engineer','TOKENS');
[['You pay per token','Every price page is per million tokens. Class 1 again: tokens in, tokens out, both billed.'],
 ['Limits are in tokens','A 128,000-token context window holds fewer Bangla words than English words. You will see why in a moment.'],
 ['Models cannot spell','They receive "st raw berry", not letters. Reversing "tokenisation" failed on two of our three models.']]
.forEach(([t,d],i)=>{const x=M+i*4.14;card(s,x,1.8,3.74,2.5,CARD,i===2?AM:NAVY2);
  tx(s,t,{x:x+0.3,y:1.98,w:3.2,h:0.4,fontSize:17,bold:true,color:i===2?AML:LB});
  tx(s,d,{x:x+0.3,y:2.48,w:3.2,h:1.7,fontSize:13.5,color:SOFT,lineSpacing:20});});
card(s,M,4.6,CW,1.75,DEEP,AM);
tx(s,'WHAT ACTUALLY CAME BACK',{x:M+0.35,y:4.75,w:6,h:0.3,fontSize:11,bold:true,charSpacing:2,color:AML});
tx(s,'gpt-oss-120b    noitasinekot     correct\nqwen3.8-27b     noitaciznot      wrong, drifted towards "tokenization"\ngpt-oss-20b     (empty)          spent all 600 tokens thinking, cut off',{x:M+0.35,y:5.1,w:11.3,h:1.15,fontFace:MONO,fontSize:13.5,color:W,lineSpacing:21});
foot(s,7,true);
s.addNotes('The 20b result is Class 1 all over again: a reasoning model burned its whole allowance thinking and returned nothing, at full price. On another run it returned a wrong answer quickly instead. Run-to-run variation is real.');

/* 8 BANGLA TAX CHART */
s=light('The Bangla token tax, measured','THE BANGLA TOKEN TAX');
tx(s,'How many times more tokens Bangla needs than English for the same sentence',{x:M,y:1.65,w:7.5,h:0.35,fontSize:14,color:INK});
s.addChart(p.ChartType.bar,[
  {name:'Dhaka sentence',labels:['GPT-4 era (cl100k)','gpt-oss (o200k)','Qwen 3.8, billed by Groq'],values:[4.71,1.30,1.61]},
  {name:'Support message',labels:['GPT-4 era (cl100k)','gpt-oss (o200k)','Qwen 3.8, billed by Groq'],values:[4.62,1.44,1.88]}],
  {x:M,y:2.05,w:7.4,h:4.4,barDir:'col',barGrouping:'clustered',chartColors:[BLUED,LB],
   catAxisLabelFontSize:11,catAxisLabelColor:INK,valAxisLabelFontSize:10,valAxisLabelColor:MU,valAxisMinVal:0,valAxisMaxVal:5,valAxisMajorUnit:1,
   valGridLine:{color:LINE,size:0.5},catGridLine:{style:'none'},showValue:true,dataLabelFontSize:11,dataLabelColor:INK,dataLabelFormatCode:'0.0"×"',
   showLegend:true,legendPos:'b',legendFontSize:11,legendColor:INK});
card(s,8.35,1.75,4.33,4.7,W,LINE);
tx(s,'THE SUPPORT MESSAGE',{x:8.6,y:1.92,w:3.9,h:0.3,fontSize:11,bold:true,charSpacing:2,color:BLUED});
tx(s,'My order has not arrived yet. Please tell me when it will be delivered.',{x:8.6,y:2.3,w:3.85,h:0.8,fontSize:13,color:INK,lineSpacing:18});
tx(s,'আমার অর্ডার এখনও আসেনি। দয়া করে বলুন কখন এটি ডেলিভারি হবে।',{x:8.6,y:3.15,w:3.85,h:0.85,fontFace:BN,fontSize:14,color:INK,lineSpacing:21});
tx(s,'English 71 characters, 16 tokens\nBangla 59 characters, 23 to 74 tokens\n\nFewer characters in Bangla, yet more tokens on every tokeniser.',{x:8.6,y:4.15,w:3.85,h:2.1,fontSize:12.5,color:MU,lineSpacing:18});
foot(s,8,false);
s.addNotes('Read the English and Bangla aloud. Then the bars. Students usually assume Bangla is shorter, so it should be cheaper. It has fewer characters and still costs more tokens on every tokeniser we tried.');

/* 9 TWO LESSONS */
s=dark('Two lessons, not one','THE BANGLA TOKEN TAX');
[['1','The tax is real','On every tokeniser we measured, Bangla needs more tokens than English for the same meaning. More tokens means more money, slower answers, and less room in the context window.',BLUE],
 ['2','It depends hugely on the model','From 4.7× on the GPT-4-era tokeniser down to 1.3× on gpt-oss. Newer tokenisers learned far more Bangla. Choosing a model is partly choosing a tokeniser.',AM]]
.forEach(([n,t,d,c],i)=>{const x=M+i*6.3;card(s,x,1.8,5.73,3.0,CARD,c);
  tx(s,n,{x:x+0.35,y:1.98,w:0.6,h:0.6,fontSize:34,bold:true,color:c===AM?AML:LB});
  tx(s,t,{x:x+1.05,y:2.08,w:4.4,h:0.45,fontSize:19,bold:true,color:W});
  tx(s,d,{x:x+0.35,y:2.8,w:5.05,h:1.9,fontSize:14,color:SOFT,lineSpacing:21});});
card(s,M,5.05,CW,1.45,DEEP,NAVY2);
tx(s,'So when someone quotes "the Bangla token tax" as one scary number, ask: on which tokeniser? Measure it on the model you will actually use, with sentences your users actually send.',{x:M+0.35,y:5.22,w:11.3,h:1.1,fontSize:15,bold:true,color:LB,lineSpacing:22});
foot(s,9,true);
s.addNotes('Research from 2023 (Petrov and colleagues, NeurIPS) documented large gaps between languages on the tokenisers of that era. Our 4.7× on cl100k matches that story. The new part is how much smaller it has become on newer tokenisers. Get the room to say it back: measure, do not quote.');

/* 10 WHY */
s=light('Why it happens','THE BANGLA TOKEN TAX');
[[M,'Tokenisers learn from text','Their vocabulary is built from training data that is mostly English. Common English words get their own token. Rarer scripts get chopped up.'],
 [4.79,'Bangla is heavier in bytes','In UTF-8 every Bangla character is 3 bytes; English letters are 1. A tokeniser that rarely saw Bangla falls back to small byte pieces.'],
 [8.93,'Even the city name splits','" Bangladesh" is a single token. ঢাকা, Dhaka in Bangla, is two: the first letter alone, then the rest.']]
.forEach(([x,t,d],i)=>{card(s,x,1.75,3.74,2.75,W,i===2?BLUE:LINE);
  tx(s,t,{x:x+0.3,y:1.93,w:3.2,h:0.4,fontSize:16,bold:true,color:BLUED});
  tx(s,d,{x:x+0.3,y:2.45,w:3.2,h:1.95,fontSize:13.5,color:INK,lineSpacing:20});});
tx(s,'o200k tokeniser:',{x:M,y:4.95,w:2.2,h:0.35,fontSize:13,bold:true,color:MU});
tx(s,'" Bangladesh"',{x:M,y:5.45,w:2.2,h:0.4,fontFace:MONO,fontSize:15,color:INK});
chips(s,[' Bangladesh'],M+2.4,5.4,{fills:[TINT],fs:15});
tx(s,'"ঢাকা"',{x:6.6,y:5.45,w:1.4,h:0.4,fontFace:BN,fontSize:16,color:INK});
chips(s,['ঢ','াকা'],8.1,5.4,{fills:[AMT],line:AML,fs:16,font:BN});
tx(s,'1 token',{x:M+4.6,y:5.5,w:1.2,h:0.35,fontSize:13,color:MU});
tx(s,'2 tokens, split inside the word',{x:9.7,y:5.5,w:3,h:0.35,fontSize:13,color:MU});
foot(s,10,false);
s.addNotes('Show the bytes-per-character line from the notebook: 3.0 for Bangla, 1.0 for English. That is the mechanical root of the tax.');

/* 11 COST */
s=dark('What the tax costs a real product','THE BANGLA TOKEN TAX');
tx(s,'A customer-support bot: 100,000 messages a day, one year, input side only, live Groq prices',{x:M,y:1.7,w:CW,h:0.35,fontSize:13,italic:true,color:DMU});
s.addTable([
  [{text:'Model',options:{bold:true,color:W,fill:{color:BLUED}}},{text:'English',options:{bold:true,color:W,fill:{color:BLUED},align:'right'}},{text:'Bangla',options:{bold:true,color:W,fill:{color:BLUED},align:'right'}},{text:'Bangla tax',options:{bold:true,color:W,fill:{color:BLUED},align:'right'}}],
  [{text:'gpt-oss-20b',options:{bold:true,color:W}},{text:'$43.80',options:{color:SOFT,align:'right'}},{text:'$62.96',options:{color:SOFT,align:'right'}},{text:'1.44×',options:{color:LB,align:'right'}}],
  [{text:'qwen3.8-27b',options:{bold:true,color:W}},{text:'$467.20',options:{color:SOFT,align:'right'}},{text:'$876.00',options:{color:AML,bold:true,align:'right'}},{text:'1.88×',options:{color:AML,align:'right'}}]
],{x:M,y:2.25,w:7.6,colW:[2.6,1.65,1.65,1.7],fontFace:FT,fontSize:15,fill:{color:CARD},border:{type:'solid',color:NAVY2,pt:1},rowH:0.6,valign:'middle',margin:[4,12,4,12]});
card(s,8.65,2.25,4.03,3.15,DEEP,AM);
tx(s,'20×',{x:8.95,y:2.4,w:3.5,h:0.9,fontSize:48,bold:true,color:AML});
tx(s,'Bangla on the dear model costs twenty times English on the cheap one: $876 against $43.80.',{x:8.95,y:3.35,w:3.5,h:1.9,fontSize:14,color:W,lineSpacing:20});
tx(s,'The model choice multiplies cost by ten. The language multiplies it again. They compound.',{x:M,y:4.35,w:7.6,h:0.8,fontSize:16,bold:true,color:LB,lineSpacing:22});
tx(s,'These are small numbers because the message is short. A real bot sends instructions, history and an answer every time, which multiplies everything by tens or hundreds.',{x:M,y:5.6,w:11.6,h:0.7,fontSize:13,color:DMU,lineSpacing:19});
foot(s,11,true);
s.addNotes('Do the 20x on the board: 876 divided by 43.80. Then remind them this is the input side of one short message. Real systems are much bigger, so these decisions decide whether a Bangla product is affordable at all.');

/* 12 EMBEDDINGS */
s=light('Embeddings: meaning as numbers','EMBEDDINGS');
tx(s,'Each piece of text becomes a long list of numbers. Similar meaning, similar numbers. Cosine similarity measures it: 1 is identical, 0 is unrelated.',{x:M,y:1.7,w:CW,h:0.65,fontSize:14.5,color:INK,lineSpacing:21});
card(s,M,2.55,CW,3.1,W,LINE);
tx(s,'Question:  "How do I reset my password?"',{x:M+0.35,y:2.72,w:11,h:0.35,fontSize:15,bold:true,color:BLUED});
[['Can I change my account password?',0.72],['I forgot my login password',0.66],['What time does the shop open?',0.30],['The cricket match was exciting',-0.01]]
.forEach(([t,v],i)=>{const y=3.25+i*0.55;
  tx(s,t,{x:M+0.35,y,w:4.6,h:0.35,fontSize:14,color:INK});
  if(v>0)s.addShape(p.ShapeType.rect,{x:M+5.1,y:y+0.06,w:v*6.5,h:0.26,fill:{color:i<2?BLUE:LB},line:{color:i<2?BLUE:LB}});
  tx(s,v.toFixed(2),{x:M+5.2+Math.max(0,v)*6.5,y,w:0.9,h:0.35,fontSize:14,bold:true,color:INK});});
tx(s,'"forgot my login password" shares almost no words with the question, and still scores high. That is how semantic search finds answers phrased differently from the question. Class 7 builds on it.',{x:M,y:5.85,w:CW,h:0.8,fontSize:13.5,color:MU,lineSpacing:19});
foot(s,12,false);
s.addNotes('A tiny free model, 30 MB, potion-base-8M. Real systems use bigger ones, but the idea is identical.');

/* 13 EMBEDDINGS BANGLA */
s=dark('Same model, asked in Bangla','EMBEDDINGS');
tx(s,'Question:  "আমি আমার পাসওয়ার্ড ভুলে গেছি"   (I forgot my password)',{x:M,y:1.75,w:CW,h:0.45,fontFace:BN,fontSize:17,bold:true,color:W});
[['What time does the shop open?',0.06],['The cricket match was exciting',-0.01],['I forgot my login password',-0.04],['Can I change my account password?',-0.04]]
.forEach(([t,v],i)=>{const y=2.5+i*0.55;
  tx(s,t,{x:M,y,w:4.8,h:0.35,fontSize:14.5,color:SOFT});
  tx(s,v.toFixed(2),{x:M+5.0,y,w:0.9,h:0.35,fontSize:15,bold:true,color:i>=2?AML:W});});
card(s,7.0,2.4,5.68,2.3,CARD,AM);
tx(s,'The two password answers came last.',{x:7.3,y:2.58,w:5.1,h:0.4,fontSize:16,bold:true,color:AML});
tx(s,'This embedding model was trained on English. To it, the Bangla question is noise, so every score sits near zero and the ranking means nothing.',{x:7.3,y:3.05,w:5.1,h:1.5,fontSize:14,color:W,lineSpacing:20});
card(s,M,5.05,CW,1.45,DEEP,BLUE);
tx(s,'"Which model is best?" has no answer. "Best for Bangla questions about our products, at our budget" does. Language support is a selection criterion, not a detail you check later.',{x:M+0.35,y:5.22,w:11.3,h:1.1,fontSize:15,bold:true,color:LB,lineSpacing:22});
foot(s,13,true);
s.addNotes('Multilingual embedding models exist that handle Bangla; the free one we use for Bangla is about 500 MB, which is why it is homework, not class. The point is that you only discover this by testing in Bangla.');

/* 14 ATTENTION */
s=light('Attention: every token looks at the others','ATTENTION');
tx(s,'"bank" means different things in "river bank" and "bank loan". Attention is how a token picks up meaning from its context.',{x:M,y:1.7,w:CW,h:0.65,fontSize:14.5,color:INK,lineSpacing:21});
[['Query','What am I looking for?'],['Key','What do I contain?'],['Value','What I pass on if you pick me']]
.forEach(([t,d],i)=>{const y=2.55+i*0.95;card(s,M,y,4.7,0.8,i===0?TINT:W,i===0?BLUE:LINE);
  tx(s,t,{x:M+0.3,y:y+0.13,w:1.3,h:0.35,fontSize:16,bold:true,color:BLUED});
  tx(s,d,{x:M+1.6,y:y+0.16,w:3.0,h:0.5,fontSize:13,color:INK});});
tx(s,'Each query is compared with every key. Softmax turns the scores into weights that add up to 1. The output is a weighted mix of the values.',{x:M,y:5.5,w:4.7,h:1.1,fontSize:12.5,color:MU,lineSpacing:18});
const tk=['the','river','bank','flooded'], wt=[[0.60,0.13,0.13,0.13],[0.13,0.60,0.13,0.13],[0.04,0.76,0.17,0.04],[0.07,0.31,0.31,0.31]];
tx(s,'Attention weights from the notebook (rows look at columns)',{x:5.85,y:2.5,w:6.8,h:0.3,fontSize:12,bold:true,color:BLUED});
tk.forEach((t,j)=>tx(s,t,{x:7.35+j*1.3,y:2.9,w:1.25,h:0.3,fontFace:MONO,fontSize:12.5,color:MU,align:'center'}));
wt.forEach((row,i)=>{const y=3.3+i*0.68;
  tx(s,tk[i],{x:5.85,y:y+0.17,w:1.4,h:0.35,fontFace:MONO,fontSize:13.5,bold:i===2,color:INK,align:'right'});
  row.forEach((v,j)=>{const shade=v>0.5?BLUED:(v>0.25?BLUE:(v>0.12?'A9CBEA':'E3EEF8'));
    s.addShape(p.ShapeType.rect,{x:7.35+j*1.3,y,w:1.25,h:0.62,fill:{color:shade},line:{color:W,width:1}});
    tx(s,v.toFixed(2),{x:7.35+j*1.3,y:y+0.17,w:1.25,h:0.3,fontSize:13,bold:true,color:v>0.25?W:INK,align:'center'});});});
tx(s,'"bank" puts 0.76 of its attention on "river". In a real model, that is how it becomes a riverbank, not a money bank.',{x:5.85,y:6.1,w:6.83,h:0.6,fontSize:12.5,color:INK,lineSpacing:18});
foot(s,14,false);
s.addNotes('The vectors are hand-made so the effect is visible; real models learn them, in thousands of dimensions, across dozens of layers with many attention heads each. The mechanism is exactly these few lines of numpy.');

/* 15 ATTENTION COST */
s=dark('Attention cost grows with the square of the context','ATTENTION');
s.addTable([
  [{text:'Tokens of context',options:{bold:true,color:W,fill:{color:BLUED}}},{text:'Comparisons per attention layer',options:{bold:true,color:W,fill:{color:BLUED},align:'right'}}],
  [{text:'1,000',options:{color:W}},{text:'1,000,000',options:{color:SOFT,align:'right'}}],
  [{text:'8,000',options:{color:W}},{text:'64,000,000',options:{color:SOFT,align:'right'}}],
  [{text:'32,000',options:{color:W}},{text:'1,024,000,000',options:{color:SOFT,align:'right'}}],
  [{text:'128,000',options:{color:AML,bold:true}},{text:'16,384,000,000',options:{color:AML,bold:true,align:'right'}}]
],{x:M,y:1.8,w:7.2,colW:[2.7,4.5],fontFace:FT,fontSize:15,fill:{color:CARD},border:{type:'solid',color:NAVY2,pt:1},rowH:0.58,valign:'middle',margin:[4,12,4,12]});
card(s,8.3,1.8,4.38,2.9,DEEP,AM);
tx(s,'2× context',{x:8.6,y:2.0,w:3.8,h:0.5,fontSize:26,bold:true,color:W});
tx(s,'= 4× comparisons',{x:8.6,y:2.55,w:3.8,h:0.5,fontSize:26,bold:true,color:AML});
tx(s,'Every token compares itself with every other token.',{x:8.6,y:3.3,w:3.8,h:1.2,fontSize:14,color:SOFT,lineSpacing:20});
tx(s,'Modern models use clever engineering to soften this, but you still pay for every token you send, and long prompts are still slower. That is why Class 5 is about putting less into the context, not more. The Bangla tax makes this worse: the same conversation fills the window faster.',{x:M,y:5.05,w:11.6,h:1.2,fontSize:14,color:LB,lineSpacing:21});
foot(s,15,true);
s.addNotes('Keep this intuitive. The exact compute depends on the architecture, but the lesson that long context is expensive and slow holds everywhere.');

/* 16 WHOLE MODEL */
s=light('The whole model in one picture','PUTTING IT TOGETHER');
const pipe=[['Text','"The capital of..."'],['Tokeniser','text to token IDs'],['Embeddings','IDs to vectors'],['Layers × N','attention + feed-forward'],['Probabilities','one per vocabulary token'],['Sampling','temperature picks one']];
pipe.forEach(([t,d],i)=>{const x=M+i*2.02;
  s.addShape(p.ShapeType.roundRect,{x,y:2.0,w:1.75,h:1.55,fill:{color:i===3?NAVY:(i===0?W:TINT)},line:{color:i===3?NAVY:BLUE,width:1},rectRadius:0.08});
  tx(s,t,{x:x+0.08,y:2.18,w:1.6,h:0.4,fontSize:14.5,bold:true,color:i===3?W:BLUED,align:'center'});
  tx(s,d,{x:x+0.1,y:2.65,w:1.55,h:0.8,fontSize:11.5,color:i===3?SOFT:INK,align:'center',lineSpacing:15});
  if(i<5)s.addShape(p.ShapeType.rightArrow,{x:x+1.77,y:2.6,w:0.23,h:0.3,fill:{color:BLUE},line:{color:BLUE}});});
s.addShape(p.ShapeType.line,{x:M+11.0,y:3.65,w:0,h:0.5,line:{color:BLUE,width:1.5,dashType:'dash'}});
s.addShape(p.ShapeType.line,{x:M+0.88,y:4.15,w:10.12,h:0,line:{color:BLUE,width:1.5,dashType:'dash'}});
s.addShape(p.ShapeType.line,{x:M+0.88,y:3.65,w:0,h:0.5,line:{color:BLUE,width:1.5,dashType:'dash',endArrowType:'triangle'},flipV:true});
tx(s,'the new token is added to the text, and the loop runs again',{x:M+2,y:4.25,w:8,h:0.3,fontSize:12,italic:true,color:MU,align:'center'});
[['Tokeniser','Decides your cost and how well your language fits. You saw this today.'],
 ['Layers','Where the knowledge lives: billions of learned numbers called parameters.'],
 ['Sampling','The one dial you control on every call: temperature.']]
.forEach(([t,d],i)=>{const x=M+i*4.14;card(s,x,4.85,3.74,1.55,W,LINE);
  tx(s,t,{x:x+0.3,y:5.0,w:3.2,h:0.35,fontSize:15,bold:true,color:BLUED});
  tx(s,d,{x:x+0.3,y:5.4,w:3.2,h:0.9,fontSize:13,color:INK,lineSpacing:18});});
foot(s,16,false);
s.addNotes('This is the slide to photograph. Walk left to right once, slowly, and point at which part each earlier slide was about.');

/* 17 PARAMETERS */
s=dark('Parameters, size, and open weights','PUTTING IT TOGETHER');
[['gpt-oss-20b','21B parameters in total','3.6B active per token','$0.075 in / $0.30 out'],
 ['gpt-oss-120b','117B parameters in total','5.1B active per token','$0.15 in / $0.60 out']]
.forEach(([n,a,b,c],i)=>{const x=M+i*4.14;card(s,x,1.8,3.74,2.55,CARD,i===1?BLUE:NAVY2);
  tx(s,n,{x:x+0.3,y:1.98,w:3.2,h:0.4,fontSize:18,bold:true,color:i===1?LB:W});
  tx(s,a,{x:x+0.3,y:2.55,w:3.2,h:0.35,fontSize:14,color:SOFT});
  tx(s,b,{x:x+0.3,y:2.95,w:3.2,h:0.35,fontSize:14,bold:true,color:AML});
  tx(s,c,{x:x+0.3,y:3.55,w:3.2,h:0.35,fontSize:13,color:DMU});});
card(s,8.93,1.8,3.75,2.55,DEEP,AM);
tx(s,'Mixture of experts',{x:9.2,y:1.98,w:3.3,h:0.4,fontSize:16,bold:true,color:AML});
tx(s,'The model is split into many "experts". Each token only runs through a few. Big model, small bill per token.',{x:9.2,y:2.45,w:3.3,h:1.8,fontSize:13,color:W,lineSpacing:19});
[['Parameters','The learned numbers inside the layers. More usually means more knowledge, and more cost to run.'],
 ['Open weights','Download gpt-oss under the Apache 2.0 licence and run it yourself, and your data never leaves your machine.'],
 ['Closed models','Only reachable through a company\'s API. Often stronger, but you send them your data and pay their price.']]
.forEach(([t,d],i)=>{const x=M+i*4.14;
  tx(s,t,{x,y:4.7,w:3.74,h:0.35,fontSize:15,bold:true,color:LB});
  tx(s,d,{x,y:5.1,w:3.74,h:1.2,fontSize:13,color:SOFT,lineSpacing:19});});
foot(s,17,true);
s.addNotes('gpt-oss was released by OpenAI in August 2025 under Apache 2.0. The active-parameter numbers explain why the 120b model is only about twice the price of the 20b, not six times. Open weights come back in Classes 18 and 19 when we serve models ourselves.');

/* 18 SELECTION QUESTIONS */
s=light('Choosing a model: six questions, in order','MODEL SELECTION');
[['1','What does "good enough" mean?','Write the bar down before you test: the tasks, and the score that passes.'],
 ['2','Which language?','Test in the language your users write. Bangla can change the winner.'],
 ['3','What does a correct answer cost?','Price per token × tokens used, including thinking and the language tax.'],
 ['4','How fast must it be?','A chat user waits seconds. A nightly batch job can wait hours.'],
 ['5','How much context?','Long documents need a big window, and every token in it costs money.'],
 ['6','Where may the data go?','Sensitive data may rule out closed APIs, which points to open weights.']]
.forEach(([n,t,d],i)=>{const x=M+(i%2)*6.3, y=1.75+Math.floor(i/2)*1.55;
  card(s,x,y,5.73,1.35,i===0?TINT:W,i===0?BLUE:LINE);
  tx(s,n,{x:x+0.3,y:y+0.22,w:0.5,h:0.5,fontSize:24,bold:true,color:BLUE});
  tx(s,t,{x:x+0.85,y:y+0.2,w:4.7,h:0.35,fontSize:15,bold:true,color:INK});
  tx(s,d,{x:x+0.85,y:y+0.62,w:4.7,h:0.65,fontSize:12.5,color:MU,lineSpacing:17});});
tx(s,'Notice what is not on the list: "which model is top of the leaderboard".',{x:M,y:6.45,w:CW,h:0.35,fontSize:14,bold:true,color:BLUED});
foot(s,18,false);
s.addNotes('Question 1 is the one beginners skip. Without a written bar, every model looks fine or every model looks bad, depending on mood. Class 6 turns this into a proper evaluation set.');

/* 19 EVAL RESULTS */
s=dark('Measure, don\'t guess: six tasks, three models','MODEL SELECTION');
const ok={text:'ok',options:{color:GREEN,bold:true,align:'center'}};
const hd=t=>({text:t,options:{bold:true,color:W,fill:{color:BLUED},align:'center'}});
s.addTable([
  [{text:'Task',options:{bold:true,color:W,fill:{color:BLUED}}},hd('gpt-oss-20b'),hd('gpt-oss-120b'),hd('qwen3.8-27b')],
  [{text:'17 × 23',options:{color:W}},ok,ok,ok],
  [{text:'r\'s in strawberry',options:{color:W}},ok,ok,ok],
  [{text:'reverse "tokenisation"',options:{color:W}},{text:'CUT OFF',options:{color:AML,bold:true,align:'center'}},ok,{text:'wrong',options:{color:AML,bold:true,align:'center'}}],
  [{text:'extract an email',options:{color:W}},ok,ok,ok],
  [{text:'Bangla review sentiment',options:{color:W}},ok,ok,ok],
  [{text:'Bangla: capital city',options:{color:W}},ok,ok,ok],
  [{text:'Score  /  cost  /  avg time',options:{color:W,bold:true,fill:{color:NAVY2}}},{text:'5/6\n$0.00026 · 2.2 s',options:{color:W,align:'center',fill:{color:NAVY2},fontSize:12}},{text:'6/6\n$0.00034 · 0.5 s',options:{color:LB,bold:true,align:'center',fill:{color:NAVY2},fontSize:12}},{text:'5/6\n$0.00030 · 0.1 s',options:{color:W,align:'center',fill:{color:NAVY2},fontSize:12}}]
],{x:M,y:1.75,w:8.2,colW:[2.6,1.87,1.87,1.86],fontFace:FT,fontSize:13,fill:{color:CARD},border:{type:'solid',color:NAVY2,pt:1},rowH:[0.48,0.46,0.46,0.46,0.46,0.46,0.46,0.72],valign:'middle',margin:[3,10,3,10]});
card(s,9.1,1.75,3.58,4.0,DEEP,AM);
tx(s,'Cheapest per token is not cheapest per answer',{x:9.38,y:1.92,w:3.1,h:0.9,fontSize:15,bold:true,color:AML,lineSpacing:20});
tx(s,'The 20b model is half the price per token, but burned its tokens thinking and got cut off. The 120b model cost about 30% more for all six, got every one right, and answered four times faster.',{x:9.38,y:2.85,w:3.1,h:2.8,fontSize:13,color:W,lineSpacing:19});
tx(s,'Run it twice and the results move: on one run the 20b model answered the reverse task wrongly instead, and cheaply. Six tasks is a habit, not an evaluation. Class 6 builds a real one.',{x:M,y:6.0,w:11.6,h:0.7,fontSize:13,color:DMU,lineSpacing:19});
foot(s,19,true);
s.addNotes('Ask the room which model they would choose for a Bangla support bot, and why. There is no single right answer: the 120b model wins on accuracy and speed here, Qwen is fastest but dearest per token and has the larger Bangla tax. The habit is deciding with numbers.');

/* 20 LAB INTRO */
s=p.addSlide(); s.background={color:BLUED};
tx(s,'LAB  ·  25 MINUTES',{x:M,y:1.5,w:CW,h:0.3,fontSize:13,bold:true,charSpacing:3,color:LB});
tx(s,'Measure it yourself',{x:M,y:2.0,w:11.4,h:0.9,fontSize:40,bold:true,color:W});
tx(s,'Open Class3.ipynb. Every measured number in today\'s deck comes from this notebook. Your numbers will be close, but not identical: models are sampled, and providers change them.',{x:M,y:3.2,w:11.0,h:1.2,fontSize:18,color:'C9E0F2',lineSpacing:26});
tx(s,'If your numbers differ from mine, that is not a mistake. It is the reason we measure.',{x:M,y:4.65,w:11.0,h:0.5,fontSize:19,bold:true,color:W});
tx(s,'Install first:  .venv\\Scripts\\python -m pip install -r requirements.txt   (macOS: .venv/bin/python)',{x:M,y:5.55,w:11.6,h:0.5,fontFace:MONO,fontSize:14,color:'C9E0F2'});
s.addNotes('Same setup as Class 1. The .env file can stay in the course folder above Class3; the notebook finds it. First run downloads a 30 MB embedding model and a small tokeniser file.');

/* 21 LAB STEPS */
s=dark('The notebook, step by step','LAB');
[['1','The next-token loop','Temperature 0 vs 1.5, eight answers each'],
 ['2','Tokens','See your text split; find out why models cannot spell'],
 ['3','The Bangla token tax','Three tokenisers, two billed models, and your own sentence'],
 ['4','Embeddings','Meaning as numbers; then ask in Bangla'],
 ['5','Attention from scratch','Ten lines of numpy, and why long context is expensive'],
 ['6','Choose a model','Six tasks, three models: accuracy, cost, speed']]
.forEach(([n,t,d],i)=>{const x=M+(i%2)*6.3, y=1.8+Math.floor(i/2)*1.3;
  s.addShape(p.ShapeType.roundRect,{x,y,w:0.55,h:0.55,fill:{color:i===2||i===5?AM:BLUE},line:{color:i===2||i===5?AM:BLUE},rectRadius:0.1});
  tx(s,n,{x,y:y+0.1,w:0.55,h:0.35,fontSize:18,bold:true,color:W,align:'center'});
  tx(s,t,{x:x+0.8,y:y-0.02,w:5,h:0.4,fontSize:17,bold:true,color:W});
  tx(s,d,{x:x+0.8,y:y+0.42,w:5.1,h:0.5,fontSize:13.5,color:SOFT});});
tx(s,'In class, discuss Steps 3 and 6 out loud. Everyone tests one Bangla sentence of their own in Step 3.',{x:M,y:5.85,w:11.6,h:0.6,fontSize:14,bold:true,color:AML});
foot(s,21,true);
s.addNotes('Total API cost for the whole notebook is a fraction of a cent on the free tier. If anyone hits a rate limit, they pair with a neighbour.');

/* 22 HOMEWORK */
s=p.addSlide(); s.background={color:NAVY};
s.addImage({path:'logo.png',x:M,y:0.55,w:0.72,h:0.65});
tx(s,'BEFORE THE NEXT CLASS',{x:M,y:1.6,w:CW,h:0.3,fontSize:12,bold:true,charSpacing:3,color:BLUE});
tx(s,'Your third assignment',{x:M,y:2.0,w:CW,h:0.6,fontSize:32,bold:true,color:W});
card(s,M,2.8,CW,1.75,CARD,BLUE);
tx(s,'Push the notebook with outputs and class3_results.json. README, three lines: your own Bangla token tax on two tokenisers; the model you would choose for a Bangla support bot, with the numbers; and one task you would add to the evaluation.',{x:M+0.4,y:3.02,w:11.2,h:1.4,fontSize:17,color:W,lineSpacing:26});
[[M,'Next class','Class 4: Generation Control and Production Prompting. Structured outputs, tool calling, and prompts you version like code.'],
 [6.95,'The one thing to remember','There is no best model. There is the cheapest model that is good enough, for your task, in your language, measured.']]
.forEach(([x,t,d])=>{tx(s,t,{x,y:4.85,w:5.7,h:0.35,fontSize:14,bold:true,color:LB});
  tx(s,d,{x,y:5.25,w:5.7,h:1.2,fontSize:16,color:SOFT,lineSpacing:23});});
tx(s,'Tahmid Rahman  ·  aiwithtahmid.com  ·  Questions now, or in the group',{x:M,y:6.8,w:CW,h:0.35,fontSize:12,color:DMU});
s.addNotes('Optional stretch for strong students: repeat Step 4 with a multilingual embedding model (minishlab/potion-multilingual-128M, about 500 MB) and show the Bangla question now finds the password answers.');

/* 23 SOURCES */
s=light('Sources','READ FURTHER');
const src=[
 'All measured numbers: the Class 3 notebook, run against Groq\'s API on 5 November 2026 (models and prices from api.groq.com/openai/v1/models)',
 'Tokenisers: OpenAI tiktoken, encodings cl100k_base (GPT-4 era) and o200k_base (gpt-oss family)',
 'Petrov, La Malfa, Torr and Bibi, "Language Model Tokenizers Introduce Unfairness Between Languages", NeurIPS 2023',
 'Vaswani et al., "Attention Is All You Need", NeurIPS 2017: the transformer and scaled dot-product attention',
 'OpenAI, gpt-oss model card, August 2025: parameter counts, mixture-of-experts design, Apache 2.0 licence',
 'Embeddings: minishlab/potion-base-8M (Model2Vec), Hugging Face',
 'Groq API documentation: models, pricing, reasoning_effort',
 'Andrej Karpathy, "Let\'s build the GPT tokenizer" (YouTube, 2024): the best two hours on tokenisation for beginners'];
tx(s,src.map(x=>'•  '+x).join('\n'),{x:M,y:1.6,w:CW,h:5.2,fontSize:13,color:INK,lineSpacing:24});
foot(s,23,false);
s.addNotes('Recommend the Karpathy tokenizer video as weekend viewing for anyone who found Step 2 interesting.');

p.writeFile({fileName:'AI-Engineering-MasterClass-Class-3.pptx'}).then(f=>console.log('written',f));
