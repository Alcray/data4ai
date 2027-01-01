"""Native vector teaching diagrams for display Lecture 9; no subtitle layer."""
from html import escape
from pathlib import Path
R=Path(__file__).resolve().parents[1]
INK='#111827'; A='#7253ED'; T='#F2EFFE'; H='#D7DCE5'; WHITE='#FFFFFF'
def text(x,y,lines,size=30,color=INK,bold=False,center=False):
 if isinstance(lines,str):lines=[lines]
 return f'<text x="{x}" y="{y}" fill="{color}" font-family="Arial,sans-serif" font-size="{size}" font-weight="{700 if bold else 400}" text-anchor="{"middle" if center else "start"}">'+''.join(f'<tspan x="{x}" dy="{0 if i==0 else size*1.3}">{escape(t)}</tspan>' for i,t in enumerate(lines))+'</text>'
def rect(x,y,w,h,fill=WHITE,stroke=H,rx=10):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="2"/>'
def line(d,arrow=False,color=A,dash=False):return f'<path d="{d}" fill="none" stroke="{color}" stroke-width="3"'+(' stroke-dasharray="9 7"' if dash else '')+(' marker-end="url(#arrow)"' if arrow else '')+'/>'
def node(x,y,w,h,label,fill=T):return rect(x,y,w,h,fill)+text(x+w/2,y+h/2-8 if isinstance(label,list) else y+h/2+10,label,30,bold=True,center=True)
def doc(x,y,label,code=False):
 s=rect(x,y,125,140)+line(f'M{x+25} {y+42}H{x+100}M{x+25} {y+66}H{x+100}M{x+25} {y+90}H{x+78}',color=INK)
 return s+text(x+62,y+180,label,28,center=True)
def model(x,y,label):
 s=rect(x,y,230,175,T,A)
 for i in range(3):
  for j in range(3):
   if i<2:
    for k in range(3):s+=line(f'M{x+48+i*67} {y+36+j*42}L{x+48+(i+1)*67} {y+36+k*42}',color=H)
   s+=f'<circle cx="{x+48+i*67}" cy="{y+36+j*42}" r="9" fill="{A}"/>'
 return s+text(x+115,y+215,label,30,bold=True,center=True)
def token(x,y,w,label,tint=False):return rect(x,y,w,58,T if tint else WHITE,A if tint else H)+text(x+w/2,y+38,label,28,bold=tint,center=True)
def figure(name,title,desc,body):
 out=f'<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="560" viewBox="0 0 1400 560" role="img" aria-labelledby="title desc"><title id="title">{escape(title)}</title><desc id="desc">{escape(desc)}</desc><defs><marker id="arrow" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto"><path d="M0 0L11 6L0 12Z" fill="{A}"/></marker></defs>{body}</svg>\n'
 (R/'public/lecture-10'/f'{name}.svg').write_text(out)

# The corpus supplies the next-token target; the error updates existing weights.
b=text(30,48,'New domain text',32,bold=True)+token(30,80,155,'A retry')+token(195,80,160,'repeats')+token(365,80,170,'a request',True)
b+=line('M280 150V238H595',True)+text(310,210,'Prefix',28)
b+=model(600,170,'Pretrained model')+line('M835 250H960',True)
b+=node(970,200,390,100,['Next-token','prediction'])
b+=line('M450 145V165H1165V195',True)+text(770,151,'Target from the same text',28)
b+=line('M1165 310V460H550V320H595',True)+text(740,504,'Prediction error updates the weights',30,bold=True)
figure('cpt-token-loop','CPT next-token training','A corpus prefix goes into a pretrained model. The following corpus token is the target. Prediction error feeds back into weight updates.',b)

# Reusing a checkpoint skips repeating general pretraining; lengths are not cost estimates.
b=text(30,55,'From random weights',31,bold=True)
b+=node(30,105,230,100,['Random','initialization'],WHITE)+line('M270 155H345',True)
b+=node(355,105,545,100,'General pretraining corpus',WHITE)+line('M910 155H985',True)+node(995,105,375,100,'Domain corpus')
b+=text(30,325,'From pretrained weights',31,bold=True)
b+=node(30,370,385,100,'Existing checkpoint',T)+line('M425 420H985',True)+node(995,370,375,100,'Domain corpus')
b+=text(700,402,'Reuse learned structure',30,bold=True,center=True)
figure('cpt-reuse','Reuse pretrained weights','Two paths contrast random initialization requiring general pretraining with starting from a pretrained checkpoint and allocating new training to domain data. Diagram lengths are schematic, not compute estimates.',b)

# Sequence scales reflect the published Code Llama training lengths.
b=text(30,50,'Code Llama training sequence length',32,bold=True)
b+=text(30,120,'Initial training',29)+rect(30,145,320,65,T,A)+text(190,188,'4,096 tokens',30,bold=True,center=True)
b+=text(30,290,'Long-context stage',29)+rect(30,315,1280,65,T,A)+text(670,358,'16,384 tokens',30,bold=True,center=True)
b+=line('M400 310V260H1190V310',True)+text(670,244,'Learn dependencies across distant positions',29,center=True)
b+=text(30,465,['Train with longer sequences','Adjust positional embeddings'],29)
b+=text(790,465,['Test distant information use','Retest short inputs'],29)
figure('cpt-context','Long-context adaptation','Code Llama initial training uses 4096-token sequences; long-context training uses 16384 tokens and adjusts positional embeddings. Both distant information use and short-context behavior are evaluated.',b)

# Qualitative slopes express possible tradeoffs, without fabricated results.
b=model(565,10,'Shared parameters')
b+=line('M565 96H330V270',True)+line('M800 96H1070V270',True)
b+=text(315,320,'Target-domain task',32,bold=True,center=True)+text(1070,320,'Previously learned task',32,bold=True,center=True)
b+=line('M110 485H505M110 485V350',color=INK)+line('M865 485H1260M865 485V350',color=INK)
b+=line('M150 450L465 370',True)+line('M905 370L1220 450',True)

b+=text(150,528,'Before',26)+text(400,528,'After',26)+text(905,528,'Before',26)+text(1150,528,'After',26)
b+=text(110,354,'Task score',25)+text(865,354,'Task score',25)
figure('cpt-forgetting','Possible forgetting during domain adaptation','The same updated parameters serve target-domain and previously learned tasks. Qualitative slopes show a possible improvement in the target task and regression in another task; these are not measured results.',b)

# One fixed evaluation protocol is applied before and throughout adaptation.
b=node(30,50,315,95,['Freeze validation','and scoring'],WHITE)+line('M355 98H420',True)+node(430,50,300,95,'Score the base')
b+=line('M740 98H805',True)+node(815,50,540,95,'Train and save checkpoints',WHITE)
b+=line('M580 155V265H650',True)+line('M1085 155V265H1020',True)
b+=node(660,215,350,100,['Same evaluation','for every model'])
b+=doc(65,235,'')+text(127,205,'Target domain',28,center=True)+doc(305,235,'')+text(367,205,'Retained skills',28,center=True)+line('M440 300H650',True)
b+=line('M835 325V390H232V410',True)+node(35,420,395,100,['Compare with baseline','and regression limits'],WHITE)
b+=line('M440 470H690',True)+node(700,420,655,100,['Select on validation','Confirm once on the final test'],T)
figure('cpt-evaluation','Fix evaluation before training','Validation data and scoring are frozen first. The base and training checkpoints use the same target-domain and retention evaluation. Validation selects a checkpoint, followed by a separate final test.',b)

# Replay depicts mixing training tokens rather than restating a list of mitigations.
b=doc(50,45,'Domain text')+doc(50,290,'Replay text')
b+=line('M190 115H330V270H455',True)+line('M190 360H330V270',False)
b+=text(610,155,'Mixed training batch',32,bold=True,center=True)
for i in range(8):b+=rect(460+i*40,200,32,140,T if i%3 else WHITE,A if i%3 else INK,4)
b+=text(465,390,'Domain',27,A,True)+text(660,390,'Replay',27,INK,True)
b+=line('M790 270H890',True)+model(900,180,'Weight updates')
b+=text(910,80,'Limit update size',30,bold=True)+text(910,120,'Pilot a lower learning rate',27)
b+=line('M1140 270H1190V470H420V300H450',True)+text(465,515,'Limit duration using retention checks',30,bold=True)
figure('cpt-replay','Replay and bounded updates','Domain and replay documents contribute tokens to a mixed batch. The model receives bounded updates, and retention validation determines whether training should continue.',b)

# Contrast response targets with input context using paired data and token color.
b=doc(35,150,'Request')+line('M175 230H300',True)+model(310,145,'Base model')+line('M550 230H665',True)
b+=text(690,125,'Desired response',32,bold=True)+token(690,170,170,'answer',True)+token(875,170,170,'value',True)+token(1060,170,170,'format',True)
b+=text(690,315,['Predict the demonstrated tokens','Condition on the request'],30)
b+=line('M965 380V455H270V290H305',True)+text(610,505,'SFT updates the model to follow requests',30,bold=True)
figure('sft-demonstration','Supervised fine-tuning from paired demonstrations','A request conditions the base model. Desired response tokens provide the supervision for parameter updates, teaching the model to respond to requests.',b)

# Annotated training record makes quality dimensions concrete.
b=text(30,55,'Inspect one demonstration',32,bold=True)+rect(320,95,770,335,T,A)
b+=text(350,145,['Evidence: total attempts = 3','Question: retries after the first attempt?'],27)
b+=text(350,270,['{"answer": 2, "unit": "retries",',' "citation": "manual-v1"}'],29)
b+=text(30,220,['Correct','value'],29,bold=True)+line('M170 210H305',True)
b+=text(1115,145,['Evidence','supports it'],28,bold=True)+line('M1110 180H1100',True)
b+=text(1115,320,['Valid','schema'],29,bold=True)+line('M1110 350H1100',True)
b+=text(410,490,'Keep the task family out of the test split',30,bold=True)
figure('sft-quality','Inspect demonstration quality','A record contains supporting evidence, a question, a correct JSON response, and a citation. Checks cover value correctness, evidence, schema, and task-family split protection.',b)

# Pilot feedback loop rather than four checklist bullets.
b=node(40,65,355,105,['Inspect a batch','Masks and gradients'],WHITE)+line('M405 118H535',True)
b+=node(545,65,355,105,['Run a short pilot','Count scored targets'])+line('M910 118H1040',True)
b+=node(1050,65,310,105,['Save a','checkpoint'],WHITE)+line('M1205 180V385H910',True)
b+=node(545,330,355,110,['Evaluate target','and retained skills'])+line('M535 385H20V118H30',True)
b+=text(50,335,['Revise data or','training settings'],29,bold=True)+line('M720 450V500H1200',True)+text(960,476,'Select on validation',28,bold=True)
figure('sft-pilot','Bounded pilot with feedback','Inspect masks and gradients, train a bounded pilot while counting targets, save a checkpoint, and evaluate target and retained skills. Validation either motivates a revision or supports checkpoint selection.',b)

# Behavior coverage follows decisions made for a request.
b=node(30,200,230,110,'User request',WHITE)+line('M270 255H360V90H490',True)+line('M360 255H490',True)+line('M360 255V425H490',True)
for y,condition,action in [(35,'Evidence available',['Answer with','supporting evidence']),(200,'Information missing',['Ask a clarifying','question']),(365,'Tool call fails',['Inspect the error','and recover'])]:
 b+=node(500,y,360,110,condition,WHITE)+line(f'M870 {y+55}H975',True)+node(985,y,385,110,action)
figure('sft-decisions','Cover distinct response decisions','The same assistant must select among supported answering, clarification when information is missing, and recovery when a tool fails. Coverage counts these distinct behaviors.',b)

# One checkpoint is assessed across different retained behaviors.
b=model(40,145,['Adapted','checkpoint'])+line('M280 230H410V65H560',True)+line('M410 230H560',True)+line('M410 230V395H560',True)
for y,label,checks in [(15,'Language',['General text likelihood','Other supported languages']),(180,'Grounding',['Evidence support','Clarification and abstention']),(345,'Interaction',['Valid tool calls','Instruction following'])]:
 b+=node(570,y,300,110,label,WHITE)+line(f'M880 {y+55}H955',True)+text(975,y+40,checks,29)
b+=text(700,525,'Compare every slice with the starting checkpoint',30,bold=True,center=True)
figure('sft-retention','Check retained behavior in separate slices','The adapted checkpoint is evaluated on language, grounding, and interaction slices, each compared with the starting checkpoint rather than hidden in a single aggregate.',b)

# Four actual deliverable groups feed one reproducible experiment.
b=rect(465,180,460,160,T,A)+text(695,245,['Reproducible','adaptation experiment'],32,bold=True,center=True)
for x,y,label in [(50,25,['Records','and lineage']),(1080,25,['Template','and masks']),(50,350,['Exposure','and optimizer']),(1080,350,['Effects','and regressions'])]:
 b+=rect(x,y,270,140)+text(x+135,y+55,label,29,bold=True,center=True)
b+=line('M330 95H400V225H455',True)+line('M1070 95H990V225H935',True)+line('M330 420H400V295H455',True)+line('M1070 420H990V295H935',True)
figure('sft-deliverables','Reproduce the whole adaptation experiment','Structured records and lineage, template and mask fixtures, exposure and optimizer configuration, and measured effects and regressions together define a reproducible experiment.',b)
