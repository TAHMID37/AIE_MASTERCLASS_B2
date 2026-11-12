const pptxgen = require('pptxgenjs');
const p = new pptxgen();
p.layout = 'LAYOUT_WIDE';
p.author = 'Tahmid Rahman'; p.company = 'AI with Tahmid';
p.title = 'AI Engineering MasterClass - Class 2: AI IDE Mastery and Agentic Coding';

const NAVY='0E2233', NAVY2='16344C', DEEP='0A1825', BLUE='2F7BBC', BLUED='1E5C93',
      LB='7CB6E4', BG='FBFBF8', TINT='EAF2FA', INK='1C2B36', MU='5D7084',
      AM='C77A17', AML='E8B567', AMT='FDF4E5', LINE='D9E2EA', DMU='9DBBD3', W='FFFFFF',
      CARD='16293B', FMU='5C7A94', SOFT='C6D6E4', GREEN='A8D5A8';
const FT='Arial', MONO='Courier New';
const M=0.65, CW=12.03, N=24;

function dark(t,e){const s=p.addSlide();s.background={color:NAVY};
  if(e)s.addText(e,{x:M,y:0.5,w:CW,h:0.28,fontFace:FT,fontSize:11,bold:true,charSpacing:3,color:BLUE,isTextBox:true,margin:0});
  s.addText(t,{x:M,y:e?0.82:0.6,w:CW,h:0.7,fontFace:FT,fontSize:28,bold:true,color:W,isTextBox:true,margin:0});return s;}
function light(t,e){const s=p.addSlide();s.background={color:BG};
  if(e)s.addText(e,{x:M,y:0.5,w:CW,h:0.28,fontFace:FT,fontSize:11,bold:true,charSpacing:3,color:BLUE,isTextBox:true,margin:0});
  s.addText(t,{x:M,y:e?0.82:0.6,w:CW,h:0.7,fontFace:FT,fontSize:28,bold:true,color:NAVY,isTextBox:true,margin:0});return s;}
function foot(s,n,d){s.addText('AI Engineering MasterClass  ·  Class 2',{x:M,y:6.92,w:7,h:0.28,fontFace:FT,fontSize:10,color:d?FMU:MU,isTextBox:true,margin:0});
  s.addText(n+' / '+N,{x:11.5,y:6.92,w:1.18,h:0.28,fontFace:FT,fontSize:10,color:d?FMU:MU,align:'right',isTextBox:true,margin:0});}
function card(s,x,y,w,h,f,b){s.addShape(p.ShapeType.roundRect,{x,y,w,h,fill:{color:f},line:{color:b,width:1},rectRadius:0.08});}
function tx(s,t,o){s.addText(t,Object.assign({fontFace:FT,isTextBox:true,margin:0,valign:'top'},o));}
let s;

/* 1 TITLE */
s=p.addSlide(); s.background={color:NAVY};
s.addImage({path:'logo.png',x:M,y:0.6,w:0.85,h:0.76});
tx(s,'AI ENGINEERING MASTERCLASS  ·  CLASS 2 OF 20',{x:M,y:2.0,w:CW,h:0.3,fontSize:13,bold:true,charSpacing:3,color:LB});
tx(s,'AI IDE Mastery &\nAgentic Coding',{x:M,y:2.5,w:11.4,h:1.9,fontSize:42,bold:true,color:W,lineSpacing:52});
tx(s,'Today the agent writes the code. You decide what it writes, you prove it works, and you own the result.',{x:M,y:4.6,w:10.6,h:0.8,fontSize:16,color:'BBD3E6',lineSpacing:24});
tx(s,'Tahmid Rahman  ·  AI Lead Engineer & Consultant  ·  aiwithtahmid.com',{x:M,y:6.8,w:CW,h:0.35,fontSize:12,color:DMU});
s.addNotes('Open by asking for a show of hands: who has used Copilot, Cursor, Antigravity or Claude Code? Who has accepted code from an AI they could not explain? Most hands go up on the second question. That is the problem today solves.');

/* 2 RECAP */
s=light('Last week, this week','WHERE WE ARE');
[[M,'Class 1','You called a model, counted its tokens, priced every call, and built a guard that refuses to overspend.',LINE,W],
 [6.95,'Class 2','An agent reads, edits and runs your code. You direct it, constrain it, and prove every change it makes.',BLUE,TINT]]
.forEach(([x,t,d,b,f])=>{card(s,x,1.75,5.73,1.55,f,b);
  tx(s,t,{x:x+0.35,y:1.93,w:5.0,h:0.35,fontSize:15,bold:true,color:BLUED});
  tx(s,d,{x:x+0.35,y:2.33,w:5.05,h:0.9,fontSize:14,color:INK,lineSpacing:20});});
tx(s,'You leave today with',{x:M,y:3.6,w:CW,h:0.4,fontSize:17,bold:true,color:NAVY});
[['Antigravity installed and set up safely','Free, on Mac, Windows and Linux.'],
 ['An AGENTS.md file','The same file works in Antigravity, Cursor and Claude Code.'],
 ['A broken repo fixed by an agent','Every fix proven by tests, not by the agent saying so.'],
 ['A review habit','The one you will use for the other eighteen classes.']]
.forEach(([t,d],i)=>{const x=M+(i%2)*6.3, y=4.15+Math.floor(i/2)*1.1;
  s.addShape(p.ShapeType.ellipse,{x,y:y+0.06,w:0.22,h:0.22,fill:{color:BLUE},line:{color:BLUE}});
  tx(s,t,{x:x+0.4,y,w:5.5,h:0.35,fontSize:15,bold:true,color:INK});
  tx(s,d,{x:x+0.4,y:y+0.38,w:5.5,h:0.35,fontSize:13,color:MU});});
foot(s,2,false);
s.addNotes('Thirty seconds on Class 1. The bridge: last week the risk was spending money by accident. This week the risk is shipping code you do not understand by accident. Same discipline, new tool.');

/* 3 AGENDA */
s=dark('Today, in ninety minutes','AGENDA');
[['0:00','Why everything changed in the last year','10 min',false],
 ['0:10','How a coding agent actually works','10 min',false],
 ['0:20','The playbook: what the people who do this daily actually do','25 min',false],
 ['0:45','Live lab in Antigravity: fix it, prove it, extend it','25 min',true],
 ['1:10','Homework, then open Q and A','20 min',false]]
.forEach(([t,l,d,b],i)=>{const y=1.85+i*0.82;
  tx(s,t,{x:M,y,w:1.0,h:0.4,fontFace:MONO,fontSize:15,bold:true,color:LB});
  tx(s,l,{x:M+1.25,y,w:9.0,h:0.4,fontSize:17,bold:b,color:b?W:'D7E4EF'});
  tx(s,d,{x:10.6,y,w:2.08,h:0.4,fontSize:13,color:DMU,align:'right'});});
tx(s,'Every practice in this deck comes from a working practitioner\'s own posts on X in 2026. They are all cited on the last slide, so you can read them in full.',{x:M,y:6.05,w:11.6,h:0.6,fontSize:13,italic:true,color:DMU,lineSpacing:19});
foot(s,3,true);
s.addNotes('Point at the 25-minute lab. Laptops open, Antigravity installed. Anyone who did not install it pairs with someone who did.');

/* 4 THE SHIFT */
s=dark('From typing code to directing it','WHY NOW');
card(s,M,1.8,5.6,2.4,CARD,NAVY2);
tx(s,'NOVEMBER 2025',{x:M+0.4,y:2.0,w:4.8,h:0.3,fontSize:11,bold:true,charSpacing:2,color:DMU});
tx(s,'80% typed by hand\n20% agent',{x:M+0.4,y:2.45,w:4.8,h:1.4,fontSize:30,bold:true,color:SOFT,lineSpacing:40});
s.addShape(p.ShapeType.rightArrow,{x:6.42,y:2.75,w:0.5,h:0.5,fill:{color:BLUE},line:{color:BLUE}});
card(s,7.08,1.8,5.6,2.4,CARD,BLUE);
tx(s,'DECEMBER 2025',{x:7.48,y:2.0,w:4.8,h:0.3,fontSize:11,bold:true,charSpacing:2,color:LB});
tx(s,'80% agent\n20% edits and touch-ups',{x:7.48,y:2.45,w:5.0,h:1.4,fontSize:30,bold:true,color:W,lineSpacing:40});
tx(s,'"I really am mostly programming in English now."',{x:M,y:4.5,w:CW,h:0.5,fontSize:22,italic:true,color:W});
tx(s,'Andrej Karpathy, on X, 26 January 2026. He called it the biggest change to his basic coding workflow in about two decades, and said it happened over a few weeks.',{x:M,y:5.15,w:11.6,h:0.8,fontSize:14,color:DMU,lineSpacing:20});
foot(s,4,true);
s.addNotes('Karpathy co-founded OpenAI and led AI at Tesla. Make the point that this is not a hype account: it is one of the most respected engineers alive describing his own workflow, with caveats. We will read his caveats in fifteen minutes.');

/* 5 VIBE VS AGENTIC */
s=light('Vibe coding vs agentic engineering','THE DISTINCTION');
card(s,M,1.7,CW,0.95,NAVY,NAVY);
tx(s,'"Vibe coding raises the floor. Agentic engineering raises the ceiling."',{x:M+0.4,y:1.84,w:9.0,h:0.45,fontSize:19,bold:true,color:W});
tx(s,'Karpathy, Sequoia AI Ascent, April 2026',{x:M+0.4,y:2.28,w:9,h:0.3,fontSize:12,color:DMU});
[[M,'Vibe coding',AM,AMT,['Accept whatever comes back','No plan, no tests','You cannot explain the code','Fine for a weekend prototype','Dangerous for anything with users']],
 [6.95,'Agentic engineering',BLUE,TINT,['Spec and plan first','Tests prove every change','You read and own every diff','A rules file that learns from mistakes','What this course teaches']]]
.forEach(([x,t,c,f,items])=>{card(s,x,2.95,5.73,3.2,f,c);
  tx(s,t,{x:x+0.35,y:3.12,w:5,h:0.4,fontSize:19,bold:true,color:c===AM?AM:BLUED});
  tx(s,items.join('\n'),{x:x+0.35,y:3.65,w:5.1,h:2.4,fontSize:15,color:INK,lineSpacing:25});});
tx(s,'Same tools, same models. The difference is entirely in how you work.',{x:M,y:6.35,w:CW,h:0.4,fontSize:15,bold:true,color:BLUED});
foot(s,5,false);
s.addNotes('Do not trash vibe coding. It is how a lot of people discover they can build things, and it is fine for throwaway work. The line is crossed when someone else depends on the code. Karpathy also said in that talk that you are not allowed to introduce vulnerabilities because of vibe coding: you still own the result.');

/* 6 THREE GENERATIONS + LOOP */
s=dark('Three generations of AI in your editor','HOW IT WORKS');
[[M,'1  Tab','Completes the line you are typing.','You drive.'],
 [4.79,'2  Chat','Answers questions and suggests code. You paste it in.','You copy.'],
 [8.93,'3  Agent','Reads files, runs commands, edits code, checks the result, and loops until done.','You direct and review.']]
.forEach(([x,t,d,r],i)=>{card(s,x,1.8,3.74,2.15,CARD,i===2?BLUE:NAVY2);
  tx(s,t,{x:x+0.32,y:1.98,w:3.1,h:0.4,fontSize:19,bold:true,color:i===2?LB:W});
  tx(s,d,{x:x+0.32,y:2.45,w:3.15,h:0.95,fontSize:13,color:SOFT,lineSpacing:19});
  tx(s,r,{x:x+0.32,y:3.45,w:3.1,h:0.35,fontSize:13,bold:true,color:i===2?AML:DMU});});
tx(s,'THE AGENT LOOP',{x:M,y:4.25,w:CW,h:0.3,fontSize:11,bold:true,charSpacing:3,color:LB});
const steps=['Goal','Explore','Plan','Edit','Run checks','Observe'];
steps.forEach((t,i)=>{const x=M+i*2.02;
  s.addShape(p.ShapeType.roundRect,{x,y:4.68,w:1.7,h:0.65,fill:{color:i===4?BLUE:NAVY2},line:{color:i===4?LB:BLUED,width:1},rectRadius:0.08});
  tx(s,t,{x,y:4.86,w:1.7,h:0.35,fontSize:14,bold:true,color:W,align:'center'});
  if(i<5)s.addShape(p.ShapeType.rightArrow,{x:x+1.74,y:4.88,w:0.24,h:0.26,fill:{color:LB},line:{color:LB}});});
tx(s,'repeat until the checks pass',{x:8.0,y:5.45,w:4.7,h:0.3,fontSize:12,color:DMU,align:'right'});
tx(s,'The loop is where the power comes from. The check inside the loop is what makes it trustworthy. An agent with nothing to check against is just guessing confidently.',{x:M,y:5.9,w:11.6,h:0.75,fontSize:15,bold:true,color:LB,lineSpacing:21});
foot(s,6,true);
s.addNotes('Highlight "Run checks". Everything in the playbook later comes back to this box. If there is no test, no command to run, no screenshot to compare, the loop has nothing to converge on.');

/* 7 HARNESS */
s=light('An agent is a model inside a harness','HOW IT WORKS');
[['Model','Which brain, and how hard it thinks.','Gemini 3.8 Flash, thinking Low to High. Same dial as Class 1.'],
 ['Instructions','What it is told before your task.','System prompt + AGENTS.md + your prompt. You write two of the three.'],
 ['Tools','What it can touch.','Read and edit files, the terminal, a browser, MCP servers.'],
 ['Permissions','What it may do without asking you.','You set this before the first prompt. Beginners forget it.']]
.forEach(([t,d,e],i)=>{const x=M+(i%2)*6.3, y=1.75+Math.floor(i/2)*2.05;
  card(s,x,y,5.73,1.8,i===3?AMT:W,i===3?AM:LINE);
  tx(s,t,{x:x+0.35,y:y+0.2,w:5,h:0.4,fontSize:20,bold:true,color:i===3?AM:BLUED});
  tx(s,d,{x:x+0.35,y:y+0.68,w:5.1,h:0.35,fontSize:14,bold:true,color:INK});
  tx(s,e,{x:x+0.35,y:y+1.06,w:5.1,h:0.6,fontSize:13,color:MU,lineSpacing:18});});
tx(s,'Cursor\'s own guide describes an agent as instructions, tools and a model (Lee Robinson, January 2026). Every tool you will meet is these four parts in a different wrapper.',{x:M,y:5.95,w:CW,h:0.7,fontSize:14,italic:true,color:MU,lineSpacing:20});
foot(s,7,false);
s.addNotes('This is the slide that makes the tools interchangeable. When students switch to Cursor or Claude Code at work, they will recognise the same four controls.');

/* 8 TOOLS */
s=light('Your tools, October 2026','THE LANDSCAPE');
const hdr=(t)=>({text:t,options:{bold:true,color:W,fill:{color:NAVY},fontSize:13}});
const c=(t,o)=>({text:t,options:Object.assign({fontSize:13,color:INK},o||{})});
s.addTable([
  [hdr('Tool'),hdr('Free tier today'),hdr('If you pay'),hdr('In this course')],
  [c('Google Antigravity',{bold:true,color:BLUED}),c('Gemini 3.8 Flash, a weekly quota. Mac, Windows, Linux.'),c('Google AI Pro or Ultra: more quota, Claude and Gemini 4 models'),c('Everything, every class',{bold:true,color:BLUED})],
  [c('Cursor',{bold:true}),c('Limited agent requests. Grok and Composer models only.'),c('X Subscription: $8 Plus (Grok only), $30 Premium for the full coding set'),c('Same skills, if you pay')],
  [c('Claude Code',{bold:true}),c('No free tier'),c('A Claude subscription'),c('Same skills, if you pay')]
],{x:M,y:1.75,w:CW,colW:[2.3,3.6,3.93,2.2],border:{type:'solid',color:LINE,pt:1},fill:{color:W},fontFace:FT,valign:'middle',rowH:[0.45,0.75,0.75,0.6],margin:[4,8,4,8]});
card(s,M,4.75,CW,1.15,TINT,BLUE);
tx(s,'One file works in all three: AGENTS.md',{x:M+0.35,y:4.9,w:11.3,h:0.35,fontSize:16,bold:true,color:BLUED});
tx(s,'Antigravity and Cursor read it natively. Claude Code reads it in any folder without a CLAUDE.md, since 18 September 2026.',{x:M+0.35,y:5.3,w:11.3,h:0.5,fontSize:14,color:INK});
tx(s,'Cursor\'s plans changed on 12 October 2026, when it joined xAI\'s X Subscription. Prices here are from the vendors\' own pricing pages this week. Check them again before you pay.',{x:M,y:6.1,w:CW,h:0.6,fontSize:12,italic:true,color:MU,lineSpacing:17});
foot(s,8,false);
s.addNotes('Be fair to Cursor and Claude Code: they are excellent and many students will use them at work. The reason we use Antigravity is purely that forty people can use it today for free. Everything you learn transfers.');

/* 9 ANTIGRAVITY TOUR */
s=dark('Antigravity in five minutes','ANTIGRAVITY');
[['Where you work','The IDE: an editor with an agent panel. Also an App, a CLI and a VS Code extension. We use the IDE.'],
 ['Two modes','Planning: writes a plan you approve first. Fast: just does it. Fast is for small, obvious edits only.'],
 ['Model and thinking','Gemini 3.8 Flash. Thinking Low for small edits, higher only for hard bugs. Class 1, again.'],
 ['Artifacts','The implementation plan and the walkthrough. Comment on them like a Google Doc before it proceeds.'],
 ['Review Changes','Every edit the agent made, as a diff, in one pane. This is where you spend your time.'],
 ['Rules and skills','AGENTS.md for constraints that always apply. Skills for multi-step workflows it loads on demand.']]
.forEach(([t,d],i)=>{const x=M+(i%3)*4.14, y=1.75+Math.floor(i/3)*1.95;
  card(s,x,y,3.74,1.75,CARD,i===4?BLUE:NAVY2);
  tx(s,t,{x:x+0.3,y:y+0.18,w:3.2,h:0.35,fontSize:16,bold:true,color:i===4?LB:W});
  tx(s,d,{x:x+0.3,y:y+0.6,w:3.2,h:1.05,fontSize:12.5,color:SOFT,lineSpacing:18});});
card(s,M,5.75,CW,0.95,DEEP,AM);
tx(s,'SETUP TRAPS',{x:M+0.35,y:5.88,w:3,h:0.28,fontSize:11,bold:true,charSpacing:2,color:AML});
tx(s,'18 or over only.   Use a personal @gmail.com, not a university account.   Claude and GPT-OSS leave the free tier on 2 Nov.',{x:M+0.35,y:6.2,w:11.4,h:0.4,fontSize:13,color:W});
foot(s,9,true);
s.addNotes('If anyone is under 18 they cannot sign in, so they pair for the lab. The university Workspace account issue is the one that will burn ten minutes if you do not warn them. The model note matters because blog posts say the free tier includes Claude: that ends on 2 November 2026, so we teach on Gemini 3.8 Flash only.');

/* 10 SAFETY */
s=dark('Set the safety before the first prompt','ANTIGRAVITY');
s.addTable([
  [{text:'Preset',options:{bold:true,color:W,fill:{color:BLUED}}},{text:'Terminal commands',options:{bold:true,color:W,fill:{color:BLUED}}},{text:'Files it can reach',options:{bold:true,color:W,fill:{color:BLUED}}}],
  [{text:'Request Review',options:{bold:true,color:W}},{text:'Asks before every command',options:{color:SOFT}},{text:'This project only',options:{color:SOFT}}],
  [{text:'Default (use this)',options:{bold:true,color:LB}},{text:'Runs in a sandbox, asks outside it',options:{color:SOFT}},{text:'Project and temp folders',options:{color:SOFT}}],
  [{text:'Auto (preview)',options:{bold:true,color:W}},{text:'Sandbox; an automatic check decides outside',options:{color:SOFT}},{text:'Project and temp folders',options:{color:SOFT}}],
  [{text:'Turbo (never)',options:{bold:true,color:AML}},{text:'Unrestricted',options:{color:AML}},{text:'Your whole machine',options:{color:AML}}]
],{x:M,y:1.75,w:7.1,colW:[2.0,2.85,2.25],fontFace:FT,fontSize:12.5,fill:{color:CARD},border:{type:'solid',color:NAVY2,pt:1},rowH:0.55,valign:'middle',margin:[3,8,3,8]});
card(s,8.05,1.75,4.63,2.75,DEEP,AM);
tx(s,'IT HAS HAPPENED',{x:8.35,y:1.93,w:4,h:0.3,fontSize:11,bold:true,charSpacing:2,color:AML});
tx(s,'December 2025: a user asked Antigravity, running in Turbo mode, to clear a cache. It deleted his entire D: drive.',{x:8.35,y:2.32,w:4.1,h:1.4,fontSize:15,bold:true,color:W,lineSpacing:21});
tx(s,'Reported by the user and widely covered at the time.',{x:8.35,y:3.85,w:4.1,h:0.5,fontSize:12,color:DMU});
tx(s,'Three rules for this course',{x:M,y:4.95,w:CW,h:0.35,fontSize:16,bold:true,color:LB});
[['1','Default or Request Review. Nothing looser.'],['2','git commit before every task. A commit is your undo button.'],['3','Never Turbo on a machine holding anything you care about.']]
.forEach(([n,t],i)=>{const x=M+i*4.14;
  s.addShape(p.ShapeType.roundRect,{x,y:5.42,w:0.45,h:0.45,fill:{color:BLUE},line:{color:BLUE},rectRadius:0.1});
  tx(s,n,{x,y:5.5,w:0.45,h:0.3,fontSize:15,bold:true,color:W,align:'center'});
  tx(s,t,{x:x+0.62,y:5.4,w:3.3,h:0.8,fontSize:13.5,color:W,lineSpacing:19});});
foot(s,10,true);
s.addNotes('Do this live: open Settings, show the preset, set Default. Then git commit the starting repo. Make them watch you do both before anyone types a prompt.');

/* 11 SECTION */
s=p.addSlide(); s.background={color:BLUED};
tx(s,'THE PLAYBOOK',{x:M,y:1.7,w:CW,h:0.3,fontSize:13,bold:true,charSpacing:3,color:LB});
tx(s,'What the people who do this every day actually do',{x:M,y:2.2,w:11.4,h:1.5,fontSize:38,bold:true,color:W,lineSpacing:48});
tx(s,'Taken from their own posts on X in 2026: Andrej Karpathy, Boris Cherny (who created Claude Code), Lee Robinson (Cursor), Addy Osmani, Simon Willison and Matt Pocock. Six practices, then the places where they disagree.',{x:M,y:4.1,w:11.0,h:1.2,fontSize:18,color:'C9E0F2',lineSpacing:26});
s.addNotes('Say why X: this is where the people building these tools publish what they actually do, months before it reaches a course or a book. It is also full of noise, so we only use people who ship.');

/* 12 PRACTICE 1 */
s=light('Say what you want, how hard to try, and how to check','PRACTICE 1');
[['1','What you want','The outcome, not the steps.'],['2','How much effort','A one-line fix, or a deep investigation.'],['3','How it should verify','The test, command or result that proves it is done.']]
.forEach(([n,t,d],i)=>{const x=M+i*4.14;card(s,x,1.75,3.74,1.45,W,i===2?BLUE:LINE);
  tx(s,n,{x:x+0.3,y:1.92,w:0.5,h:0.5,fontSize:26,bold:true,color:BLUE});
  tx(s,t,{x:x+0.85,y:1.95,w:2.75,h:0.4,fontSize:16,bold:true,color:INK});
  tx(s,d,{x:x+0.85,y:2.4,w:2.75,h:0.7,fontSize:13,color:MU,lineSpacing:18});});
tx(s,'Boris Cherny, creator of Claude Code, on X, 6 October 2026: the three things worth communicating to a model now.',{x:M,y:3.32,w:CW,h:0.35,fontSize:12,italic:true,color:MU});
card(s,M,3.85,5.73,2.3,AMT,AM);
tx(s,'WEAK',{x:M+0.35,y:4.0,w:2,h:0.3,fontSize:11,bold:true,charSpacing:2,color:AM});
tx(s,'fix the bug in the parser',{x:M+0.35,y:4.4,w:5.1,h:0.5,fontFace:MONO,fontSize:15,color:INK});
tx(s,'Which bug? Fixed how? Touching what? How will it know it is done?',{x:M+0.35,y:5.1,w:5.1,h:0.8,fontSize:13,color:MU,lineSpacing:19});
card(s,6.95,3.85,5.73,2.3,TINT,BLUE);
tx(s,'STRONG',{x:7.3,y:4.0,w:2,h:0.3,fontSize:11,bold:true,charSpacing:2,color:BLUED});
tx(s,'read_calls() crashes on blank and truncated lines. Skip them and record bad line numbers in `errors`. Change only parse.py. Run pytest and show me the output.',{x:7.3,y:4.4,w:5.1,h:1.6,fontFace:MONO,fontSize:12.5,color:INK,lineSpacing:19});
tx(s,'"Don\'t tell it what to do, give it success criteria and watch it go."  Karpathy, January 2026',{x:M,y:6.35,w:CW,h:0.4,fontSize:14,bold:true,color:BLUED});
foot(s,12,false);
s.addNotes('Read the weak prompt, ask the room what the agent will do with it. Then the strong one. The strong one is exactly Exercise 3 in the lab, so they will run it in twenty minutes.');

/* 13 PRACTICE 2 */
s=dark('Verification is the multiplier','PRACTICE 2');
tx(s,'2 to 3×',{x:M,y:1.75,w:4.3,h:1.1,fontSize:60,bold:true,color:LB});
tx(s,'the quality improvement Boris Cherny attributes to giving the agent a way to check its own work (reported by InfoQ, January 2026).',{x:5.0,y:1.95,w:7.6,h:0.9,fontSize:16,color:W,lineSpacing:23});
[['Tests first','Write a failing test, confirm it fails, then let the agent make it pass. Simon Willison calls this red/green TDD.'],
 ['Run the real thing','A CLI command, a browser, a screenshot. Whatever a human would look at to say "yes, that works".'],
 ['A second opinion','A fresh conversation reviews the diff. It did not write the code, so it is not defending it.']]
.forEach(([t,d],i)=>{const x=M+i*4.14;card(s,x,3.2,3.74,1.95,CARD,i===0?BLUE:NAVY2);
  tx(s,t,{x:x+0.3,y:3.38,w:3.2,h:0.35,fontSize:16,bold:true,color:i===0?LB:W});
  tx(s,d,{x:x+0.3,y:3.8,w:3.2,h:1.25,fontSize:12.5,color:SOFT,lineSpacing:18});});
tx(s,'When code arrives faster than you can read it, the bottleneck shifts to proving it works.',{x:M,y:5.45,w:CW,h:0.4,fontSize:17,bold:true,color:W});
tx(s,'Addy Osmani, on X, 17 October 2026 (paraphrased)',{x:M,y:5.9,w:CW,h:0.3,fontSize:12,color:DMU});
foot(s,13,true);
s.addNotes('Tie back to the loop slide: "Run checks" is the box that matters. In the lab, every single exercise ends with pytest output on screen. That is not bureaucracy, it is the loop closing.');

/* 14 PRACTICE 3 */
s=light('Plan before code, for anything bigger than a line','PRACTICE 3');
[['Ask for a plan','Planning mode, /plan in the App and CLI, or just "give me a plan first".'],
 ['Read it and comment','Leave at least one comment, even a small one. It forces you to read.'],
 ['Approve','Only now does it touch your files.'],
 ['It executes and verifies','Step by step, running the checks you agreed.'],
 ['Wrong result? Fix the plan','Revert, improve the plan, rerun. Do not patch with follow-up prompts.']]
.forEach(([t,d],i)=>{const y=1.75+i*0.86;
  s.addShape(p.ShapeType.roundRect,{x:M,y,w:0.5,h:0.5,fill:{color:i===4?AM:BLUE},line:{color:i===4?AM:BLUE},rectRadius:0.1});
  tx(s,String(i+1),{x:M,y:y+0.09,w:0.5,h:0.35,fontSize:16,bold:true,color:W,align:'center'});
  tx(s,t,{x:M+0.75,y:y-0.02,w:6.2,h:0.35,fontSize:15,bold:true,color:INK});
  tx(s,d,{x:M+0.75,y:y+0.33,w:6.3,h:0.4,fontSize:12.5,color:MU});});
card(s,8.0,1.75,4.68,2.2,TINT,BLUE);
tx(s,'Why step 5 matters',{x:8.3,y:1.93,w:4.1,h:0.35,fontSize:15,bold:true,color:BLUED});
tx(s,'Patching a bad result with more prompts piles new mistakes on old context. Cursor\'s guide says revert and refine the plan instead (Lee Robinson, January 2026).',{x:8.3,y:2.35,w:4.15,h:1.5,fontSize:13,color:INK,lineSpacing:19});
card(s,8.0,4.15,4.68,1.95,W,LINE);
tx(s,'When to skip it',{x:8.3,y:4.32,w:4.1,h:0.35,fontSize:15,bold:true,color:NAVY});
tx(s,'One-line, obvious changes. A plan for a typo wastes your quota and your time.',{x:8.3,y:4.74,w:4.15,h:1.2,fontSize:13,color:MU,lineSpacing:19});
foot(s,14,false);
s.addNotes('Antigravity added a dedicated planning mode to the App in September 2026. In the IDE, Planning mode with the artifact review policy set to Request Review gives you the same pause.');

/* 15 PRACTICE 4 */
s=dark('Context is a budget, not a bin','PRACTICE 4');
[['A new conversation per task','Old conversations carry old mistakes and old assumptions. Fresh is cheaper and cleaner.'],
 ['Let it find the files','Tag a file only when you know it matters. Irrelevant files confuse it (Cursor\'s guide).'],
 ['Keep each task small','Antigravity\'s free quota scales with how much work the agent does. "Fix everything" burns your week and usually fails.'],
 ['Every token is paid for','Class 1 again: context is input tokens. A full window is slower, dearer and less accurate.']]
.forEach(([t,d],i)=>{const x=M+(i%2)*6.3, y=1.8+Math.floor(i/2)*2.0;
  card(s,x,y,5.73,1.75,CARD,i===2?AM:NAVY2);
  tx(s,t,{x:x+0.35,y:y+0.2,w:5,h:0.4,fontSize:17,bold:true,color:i===2?AML:LB});
  tx(s,d,{x:x+0.35,y:y+0.68,w:5.1,h:0.95,fontSize:13.5,color:SOFT,lineSpacing:20});});
tx(s,'Class 5 is entirely about this. Today, just the habits.',{x:M,y:6.0,w:CW,h:0.4,fontSize:14,italic:true,color:DMU});
foot(s,15,true);
s.addNotes('The quota point is practical: on the free plan this is the difference between finishing the homework and being locked out until next week.');

/* 16 PRACTICE 5 */
s=light('AGENTS.md: short, human-written, earned','PRACTICE 5');
card(s,M,1.75,6.3,4.45,DEEP,NAVY2);
tx(s,'# AGENTS.md\n\n## Commands\n- Test: python -m pytest -q\n\n## How to work here\n1. Think before coding. State assumptions.\n   Ask if unclear. Do not guess.\n2. Simplicity first. No new dependencies.\n3. Surgical changes. Only what the task needs.\n4. Prove it. End with pytest output.\n\n## Never\n- Edit a test to make it pass.\n- Run commands outside this folder.',
 {x:M+0.35,y:1.95,w:5.8,h:4.1,fontFace:MONO,fontSize:12,color:GREEN,lineSpacing:17});
card(s,7.2,1.75,5.48,2.45,W,BLUE);
tx(s,'WHAT THE EVIDENCE SAYS',{x:7.5,y:1.92,w:5,h:0.3,fontSize:11,bold:true,charSpacing:2,color:BLUED});
tx(s,'ETH Zurich, 2026, 138 real tasks:',{x:7.5,y:2.3,w:5,h:0.3,fontSize:13,bold:true,color:INK});
tx(s,'Human-written file: about 4% more tasks solved\nAI-generated file: about 2% fewer\nAny file: roughly 20% more inference cost',{x:7.5,y:2.68,w:5,h:1.2,fontSize:13,color:INK,lineSpacing:20});
card(s,7.2,4.4,5.48,1.8,TINT,BLUE);
tx(s,'So: write it yourself. Keep only rules that change behaviour. Add a line only after a mistake you actually saw.',{x:7.5,y:4.58,w:4.95,h:1.5,fontSize:14,bold:true,color:BLUED,lineSpacing:20});
tx(s,'The four rules are adapted from the "Karpathy guidelines" (forrestchang on GitHub), written from Karpathy\'s January 2026 post on how agents fail.',{x:M,y:6.35,w:CW,h:0.45,fontSize:12,italic:true,color:MU});
foot(s,16,false);
s.addNotes('A nuance worth saying out loud: Boris Cherny tells people to have the agent update its own rules file after each correction. The ETH result is about whole files generated in one go. A single targeted rule after a real mistake is different. For this course, students write their lines themselves, because deciding the rule is the learning.');

/* 17 HOW AGENTS FAIL */
s=dark('How agents fail, in Karpathy\'s words','WHAT TO WATCH FOR');
const fr=(a,b,h)=>[{text:a,options:{color:h?W:SOFT,bold:!!h,fill:{color:h?BLUED:CARD}}},{text:b,options:{color:h?W:LB,bold:!!h,fill:{color:h?BLUED:CARD}}}];
s.addTable([
  fr('What it does','Your defence',true),
  fr('Makes wrong assumptions on your behalf and runs with them','"State your assumptions. Ask if unclear." in AGENTS.md, and Planning mode'),
  fr('Does not ask for clarification, does not push back, a little sycophantic','Ask it for trade-offs. "You\'re right!" is not evidence of anything'),
  fr('Overcomplicates: 1,000 lines where 100 would do','Ask "couldn\'t you just...?" and request the simplest version'),
  fr('Does not clean up dead code it created','Read the whole diff, not just the new function'),
  fr('Changes code unrelated to the task as a side effect','"Change only X." Reject any diff that wanders')
],{x:M,y:1.75,w:CW,colW:[6.0,6.03],fontFace:FT,fontSize:13.5,border:{type:'solid',color:NAVY2,pt:1},rowH:[0.45,0.62,0.62,0.62,0.62,0.62],valign:'middle',margin:[4,10,4,10]});
tx(s,'Source: Karpathy on X, 26 January 2026. His summary: subtle conceptual errors that a slightly sloppy, hasty junior might make. Not syntax errors. Which means you have to be the senior.',{x:M,y:5.8,w:11.6,h:0.8,fontSize:14,color:LB,lineSpacing:20});
foot(s,17,true);
s.addNotes('Every row of this table appears in the lab. Ask students to tick off which ones they see their agent do. Most will see at least two.');

/* 18 PRACTICE 6 */
s=light('Review like an owner','PRACTICE 6');
['Watch the diff as it is written, and stop it early if it wanders','Small diffs only. A 400-line diff is not reviewable, so do not accept it','If you cannot explain a line, do not accept it','Ask it to explain in plain English, or draw a diagram','Get a second review in a fresh conversation','Commit after every green test run']
.forEach((t,i)=>{const y=1.8+i*0.68;
  s.addShape(p.ShapeType.ellipse,{x:M,y:y+0.07,w:0.2,h:0.2,fill:{color:BLUE},line:{color:BLUE}});
  tx(s,t,{x:M+0.38,y,w:6.4,h:0.5,fontSize:14.5,color:INK});});
card(s,7.55,1.75,5.13,2.6,AMT,AM);
tx(s,'COMPREHENSION DEBT',{x:7.85,y:1.93,w:4.5,h:0.3,fontSize:11,bold:true,charSpacing:2,color:AM});
tx(s,'Addy Osmani merged a feature an agent built for him. Three days later he could not explain how it worked.',{x:7.85,y:2.32,w:4.6,h:1.2,fontSize:15,bold:true,color:INK,lineSpacing:21});
tx(s,'"The 80% Problem in Agentic Coding", January 2026',{x:7.85,y:3.75,w:4.6,h:0.35,fontSize:12,color:MU});
card(s,7.55,4.55,5.13,1.75,TINT,BLUE);
tx(s,'Karpathy, on X, 2 October 2026: we will spend far more time understanding model output. His tip: ask for a diagram or a web page, not more text.',{x:7.85,y:4.72,w:4.6,h:1.45,fontSize:13,color:INK,lineSpacing:19});
foot(s,18,false);
s.addNotes('Comprehension debt is the career risk. Code that passes tests but that nobody understands is a liability the first time it breaks at 2am. The habit you build now decides whether you are the person who can fix it.');

/* 19 EXPERTS DISAGREE */
s=dark('The experts disagree. Here is why that is fine.','AN HONEST CAVEAT');
card(s,M,1.75,5.73,2.85,CARD,NAVY2);
tx(s,'Less scaffolding',{x:M+0.35,y:1.93,w:5,h:0.4,fontSize:18,bold:true,color:W});
tx(s,'Boris Cherny, October 2026: rarely uses plan mode now, no custom rules file, auto mode on.\n\nMarcos Hernanz: "You don\'t have to review all the code." His own disclaimer: side projects only.',{x:M+0.35,y:2.42,w:5.1,h:2.1,fontSize:13.5,color:SOFT,lineSpacing:19});
card(s,6.95,1.75,5.73,2.85,CARD,BLUE);
tx(s,'More discipline',{x:7.3,y:1.93,w:5,h:0.4,fontSize:18,bold:true,color:LB});
tx(s,'Karpathy: watch them like a hawk, in a nice large IDE, for any code you care about.\n\nSimon Willison, September 2026: agents make software engineering harder, and need extraordinary discipline to use well.',{x:7.3,y:2.42,w:5.1,h:2.1,fontSize:13.5,color:SOFT,lineSpacing:19});
card(s,M,4.85,CW,1.55,DEEP,AM);
tx(s,'Scaffolding goes down as the model gets stronger and you get more experienced.',{x:M+0.35,y:5.02,w:11.3,h:0.4,fontSize:17,bold:true,color:W});
tx(s,'A frontier model plus twenty years of engineering is not a free Flash model in week two. You start with full discipline and earn your way out of it.',{x:M+0.35,y:5.5,w:11.3,h:0.75,fontSize:14,color:AML,lineSpacing:20});
foot(s,19,true);
s.addNotes('This slide is important for credibility. Students will find Boris saying he does not use plan mode and think the course is outdated. Get ahead of it: he is using the strongest model available with years of context on his own codebase. They are not.');

/* 20 CAREER */
s=light('What this means for your career','WHY IT MATTERS TO YOU');
[['Tactical work is going','Matt Pocock, May 2026: agents have eaten the tactical part of programming, so the job is now strategy. He worries this pulls up the ladder juniors used to climb.'],
 ['Reading outlasts writing','Karpathy notices his ability to write code by hand is starting to atrophy, but reading code is a separate skill. Reading is the one you cannot skip.'],
 ['Feeling fast is not being fast','METR, July 2025: experienced developers were 19% slower with AI tools on their own repos, yet believed they were 20% faster. Older models; the lesson is to measure.']]
.forEach(([t,d],i)=>{const x=M+i*4.14;card(s,x,1.75,3.74,2.95,W,i===2?AM:LINE);
  tx(s,t,{x:x+0.3,y:1.95,w:3.2,h:0.7,fontSize:17,bold:true,color:i===2?AM:BLUED,lineSpacing:22});
  tx(s,d,{x:x+0.3,y:2.75,w:3.2,h:2.45,fontSize:13,color:INK,lineSpacing:19});});
card(s,M,5.0,CW,0.95,NAVY,NAVY);
tx(s,'So in this course you will write some code by hand, and defend every agent diff out loud.',{x:M+0.35,y:5.23,w:11.3,h:0.5,fontSize:17,bold:true,color:W});
foot(s,20,false);
s.addNotes('This is the slide that tells beginners why the course is not just "learn to prompt". The people who will be hired are the ones who can tell good agent output from bad, and that requires understanding code.');

/* 21 LAB INTRO */
s=p.addSlide(); s.background={color:BLUED};
tx(s,'LIVE LAB  ·  25 MINUTES',{x:M,y:1.5,w:CW,h:0.3,fontSize:13,bold:true,charSpacing:3,color:LB});
tx(s,'Fix it, prove it, extend it',{x:M,y:2.0,w:11.4,h:0.9,fontSize:40,bold:true,color:W});
tx(s,'A small Python tool that reads a log of LLM calls and reports what they cost, the Class 1 numbers inside a real program. It is broken in more than one way. Your tests catch some of it. One bug no test catches.',{x:M,y:3.2,w:11.0,h:1.3,fontSize:18,color:'C9E0F2',lineSpacing:26});
tx(s,'You will fix all of it without typing a single fix yourself.',{x:M,y:4.7,w:11.0,h:0.5,fontSize:19,bold:true,color:W});
tx(s,'Open the class2-agentic-lab folder in Antigravity. README.md for setup, PROMPTS.md for every prompt. Everyone starts with failing tests.',{x:M,y:5.5,w:11.0,h:0.8,fontSize:15,color:'C9E0F2',lineSpacing:22});
s.addNotes('Do not tell them how many bugs there are or where. Finding out is part of Exercise 1. You drive on the projector for Exercises 0 to 3; they follow on their own machines.');

/* 22 IN-CLASS EXERCISES */
s=dark('In class: Exercises 0 to 3','LIVE LAB');
[['0','Look before you leap','Run pytest yourself. Count the failures. No agent.'],
 ['1','Understand before you change','The agent explains the repo and runs the tests. It changes nothing.'],
 ['2','Plan, then fix','Approve a plan with one comment. A one-line fix, proven by tests.'],
 ['3','A surgical fix','Fix the parser. Only parse.py. No bare except.']]
.forEach(([n,t,d],i)=>{const y=1.8+i*1.1;
  s.addShape(p.ShapeType.roundRect,{x:M,y,w:0.55,h:0.55,fill:{color:BLUE},line:{color:BLUE},rectRadius:0.1});
  tx(s,n,{x:M,y:y+0.1,w:0.55,h:0.35,fontSize:18,bold:true,color:W,align:'center'});
  tx(s,t,{x:M+0.8,y:y-0.02,w:6.2,h:0.4,fontSize:17,bold:true,color:W});
  tx(s,d,{x:M+0.8,y:y+0.42,w:6.3,h:0.4,fontSize:13.5,color:SOFT});});
card(s,8.2,1.8,4.48,4.3,CARD,BLUE);
tx(s,'SETTINGS',{x:8.5,y:1.98,w:3.9,h:0.3,fontSize:11,bold:true,charSpacing:2,color:LB});
[['Model','Gemini 3.8 Flash'],['Thinking','Low'],['Mode','Planning: Ex 2'],['','Fast: Ex 1 and 3'],['Permissions','Default'],['After green','git commit']]
.forEach(([k,v],i)=>{const y=2.45+i*0.45;
  tx(s,k,{x:8.5,y,w:1.5,h:0.35,fontSize:13.5,color:DMU});
  tx(s,v,{x:10.05,y,w:2.55,h:0.35,fontSize:13.5,bold:true,color:W});});
tx(s,'Every exercise ends with test output on screen. No output, not done.',{x:8.5,y:5.33,w:3.95,h:0.7,fontSize:12.5,italic:true,color:AML,lineSpacing:18});
foot(s,22,true);
s.addNotes('Stop at 25 minutes wherever you are. If the agent does something wrong on your projector, that is better than if it goes perfectly: stop and ask the room what went wrong and which line of AGENTS.md should have prevented it.');

/* 23 HOMEWORK */
s=p.addSlide(); s.background={color:NAVY};
s.addImage({path:'logo.png',x:M,y:0.55,w:0.72,h:0.65});
tx(s,'BEFORE THE NEXT CLASS',{x:M,y:1.6,w:CW,h:0.3,fontSize:12,bold:true,charSpacing:3,color:BLUE});
tx(s,'Your second assignment',{x:M,y:2.0,w:CW,h:0.6,fontSize:32,bold:true,color:W});
card(s,M,2.8,CW,1.75,CARD,BLUE);
tx(s,'Exercises 4 to 7: the bug no test catches, a feature built tests-first, a fresh-eyes review, and one line you add to AGENTS.md. Push the repo with one commit per exercise, plus three lines in the README.',{x:M+0.4,y:3.02,w:11.2,h:1.4,fontSize:17,color:W,lineSpacing:26});
[[M,'Next class','Class 3: Model Internals and Model Selection. Tokens, embeddings, attention, and the Bangla token tax.'],
 [6.95,'The one thing to remember','The agent writes the code. You own it. Every line, every time.']]
.forEach(([x,t,d])=>{tx(s,t,{x,y:4.85,w:5.7,h:0.35,fontSize:14,bold:true,color:LB});
  tx(s,d,{x,y:5.25,w:5.7,h:1.0,fontSize:16,color:SOFT,lineSpacing:23});});
tx(s,'Tahmid Rahman  ·  aiwithtahmid.com  ·  Questions now, or in the group',{x:M,y:6.8,w:CW,h:0.35,fontSize:12,color:DMU});
s.addNotes('Remind them the free quota is weekly: do the homework in small sessions, at Low thinking, one new conversation per exercise. Anyone who runs out pairs with a classmate.');

/* 24 SOURCES */
s=light('Sources','READ THEM IN FULL');
const src=[
 'Andrej Karpathy on X, 26 Jan 2026: "A few random notes from claude coding" (x.com/karpathy/status/2015883857489522876)',
 'Andrej Karpathy on X, 2 Oct 2026: on understanding model output (x.com/karpathy/status/2105819303471976479)',
 'Karpathy at Sequoia AI Ascent, April 2026, via Stephanie Zhan on X (x.com/stephzhan/status/2049518659513852109)',
 'Boris Cherny on X: team tips, 31 Jan 2026 (x.com/bcherny/status/2017742741636321619); prompting, 6 Oct 2026 (/2107565388250874193)',
 'InfoQ, Jan 2026: "Claude Code creator workflow", verification loop 2 to 3x (infoq.com/news/2026/01/claude-code-creator-workflow)',
 'Lee Robinson, Cursor blog, 9 Jan 2026: Best practices for coding with agents (cursor.com/blog/agent-best-practices)',
 'Addy Osmani on X: verification, 17 Oct 2026 (x.com/addyosmani/status/2111604705340326393); constraints, 30 Jul 2026 (/2082723002836545641)',
 'Addy Osmani, 28 Jan 2026: "The 80% Problem in Agentic Coding" (addyo.substack.com)',
 'Simon Willison: Agentic Engineering Patterns (simonwillison.net/guides/agentic-engineering-patterns); on X, 25 Sep 2026 (x.com/simonw/status/2103288927805476900)',
 'Matt Pocock on X, 20 May 2026: tactical vs strategic programming (x.com/mattpocockuk/status/2057110441864696164)',
 'Gloaguen et al., ETH Zurich, 2026: Evaluating AGENTS.md (arXiv 2602.11988)',
 'METR, July 2025: early-2025 AI and experienced open-source developer productivity, via The Register',
 'Antigravity docs: plans, models, rules, permissions, FAQ (antigravity.google/docs); cursor.com/pricing and cursor.com/docs/rules, checked 24 Oct 2026',
 'Antigravity drive deletion, Dec 2025: Let\'s Data Science, Slashdot; Claude Code AGENTS.md support: Simon Willison, 18 Sep 2026'];
tx(s,src.map(x=>'•  '+x).join('\n'),{x:M,y:1.55,w:CW,h:5.3,fontSize:12,color:INK,lineSpacing:21});
foot(s,24,false);
s.addNotes('Share this slide as a PDF after class. The best homework extension is reading Karpathy\'s January thread and Simon Willison\'s guide in full.');

p.writeFile({fileName:'AI-Engineering-MasterClass-Class-2.pptx'}).then(f=>console.log('written',f));
