'use strict';
// 儿童化教学设计草案，非先生本人确认的体系；仅用于虚构案例。
let inquiry={choice:null,reason:'',next:''}, mission={choice:null}, goalDrafts={}, learningMode='未选择', supportReview=null, reviewMeaning=null;
let practiceRecord={status:'尚未实践',source:'',context:'',support:'',action:'',outcome:'',next:''};
const cases={
 '换个角度':{title:'没有回应的招呼',story:'小安向同学打招呼，同学没有回应。小安有点难过，还不知道原因。',compare:'询问可能获得新信息，但需要勇气；等一等可以照顾自己的感受，原因暂时仍未知。',choices:['先在安全时礼貌询问同学','先照顾自己的感受，等准备好再说','请信任的老师陪我一起确认','暂时不行动或另想办法'],change:'后来发现同学当时戴着耳机，但还不能确定他是否听到。',mission:['把“同学没有回应”放进事实篮','把“他一定讨厌我”放进事实篮','我想请老师陪我一起分'],feedback:['对，这是故事明确告诉我们的；原因还需要了解。','这是一种猜测，故事里还没有证据。感到难过也可以被理解。','一起分一分也很好：先找故事明确告诉我们的，再看看哪些还不确定。']},
 '认识与表达':{title:'作品展上的心情',story:'小安做了一幅画，朋友看了一眼说“还可以”。小安有点失落。',compare:'说出来可能让别人知道自己的感受；先安静一会儿也能照顾自己，但对方可能还不知道。',choices:['说“我有点失落”','先安静一会儿','请信任的人陪我想想','暂时不说或另想办法'],change:'后来朋友说自己只是赶着去上课，想有时间再好好看。',mission:['先选一个自己的心情词','等准备好后再说','请可信赖的人帮我表达'],feedback:['用自己的词描述感受就很好，不需要选“标准答案”。','给自己时间也是一种照顾；准备好后再决定是否表达。','可以请人陪你，也可以先写下来。']},
 '计划与开始':{title:'我的故事小展览',story:'小安想做一张喜欢的故事海报，下周和朋友分享。桌上有纸和笔，还没选故事。',compare:'先选故事可以明确方向；先找示范可以得到帮助，但可能需要多一点时间。',choices:['先选一个喜欢的故事','先看示范或步骤卡','请老师陪我想第一步','先休息或调整任务'],change:'后来老师告诉小安，海报只需要介绍一个角色，不必画完整故事。',mission:['先选一个角色','先拿一张纸或看步骤卡','请人陪我确定第一步'],feedback:['把任务缩小成一个角色，就是可以尝试的第一步。','准备材料或看示范都可以帮助开始，选你舒服的方式。','寻求支持也是开始的一种方式。']},
 '表达与沟通':{title:'借走的彩笔',story:'同学没有先问就拿走小安的彩笔。小安想让对方知道自己的感受。',compare:'直接表达能让需要更清楚；请老师陪同可以更安心，但可能需要等合适的时间。',choices:['说“下次请先问我”','请老师陪我一起说','先等自己准备好再说','暂时不说或另想办法'],change:'后来同学说自己以为这盒彩笔是大家共用的。',mission:['练习说“我希望你先问我”','先请老师陪我练习','先想一想，我还没准备好'],feedback:['这句话表达了自己的需要，也给对方回应的机会。','先练习再沟通是一个选择。','不想马上说也可以；遇到持续伤害要告诉可信赖的大人。']},
 '遇阻与调整':{title:'折纸小挑战',story:'小安在折纸的第三步卡住了，已经试了两次。',compare:'看示范可能找到新方法；先休息能恢复状态，不必马上决定继续。',choices:['看示范，把这一步拆小','先休息一会儿','请老师或同伴帮忙','暂时换个任务'],change:'后来小安发现纸张上的折线看不清，可以换一张有标记的纸。',mission:['换有标记的纸或看示范','先休息一会儿','请人帮我一起看'],feedback:['改变材料或看看示范，都可能让下一步更清楚。','休息不是失败；准备好再决定要不要继续。','一起看一看可以帮助发现卡住的地方。']}
};
const classics={
 '认识与表达':{text:'己所不欲，勿施于人',source:'《论语·颜渊》',meaning:'把对方也当作有感受的人，同时照顾自己的感受。',question:'如果你不想被催着说心事，又怎样询问别人是否愿意分享？',action:'先问一句“你愿意说吗？”也可以尊重对方暂时不说。'},
 '换个角度':{text:'学而时习之',source:'《论语·学而》',meaning:'把学过的观察方法，在合适的生活情境里反复练习。',question:'同学没有回应时，哪些是亲眼看到的，哪些只是猜想？',action:'先说出一个事实，再说一种可能；需要时请信任的人陪你确认。'},
 '计划与开始':{text:'学而时习之',source:'《论语·学而》',meaning:'把想学的东西化成可以慢慢练习的小步骤。',question:'如果要做一张海报，今天哪一步小到可以开始？',action:'选好主题或准备一张纸；孩子自己决定时间，也可以请求示范。'},
 '表达与沟通':{text:'己所不欲，勿施于人',source:'《论语·颜渊》',meaning:'尊重对方的感受，也用清楚的语言维护自己的边界。',question:'同学借你的彩笔没先问，你怎样表达自己的需要，也听听对方？',action:'练习说“我希望你下次先问我”，也可以请老师陪同。'},
 '遇阻与调整':{text:'学而时习之',source:'《论语·学而》',meaning:'练习可以分次进行；方法不合适时允许暂停并调整。',question:'折纸卡住时，是继续、休息、看示范还是求助更适合现在的你？',action:'自己选择一种支持，试过以后说说有没有帮助。'}
};
const adaptiveFirst={
 '认识与表达':['用自己的词或画画，表示故事角色可能的感受；是否分享由孩子决定。','先给自己一点安静时间，再决定要不要说出感受。','请可信赖的人陪你选一个感受词，也可以暂不回答。','先不表达也可以，自己选一种舒服的方式照顾感受。'],
 '换个角度':['先区分故事中的事实和猜测，再考虑是否在安全时礼貌询问。','先照顾感受、稍作休息，准备好后再看事实和猜测。','请可信赖的人陪你分辨已知事实与猜测，再商量是否确认。','先不行动；可以观察、休息，或者与老师商量其他办法。'],
 '计划与开始':['选一个自己喜欢的故事或角色，写下或画出第一步。','先看一个示范或步骤卡，自己挑出可以试的一小步。','请老师陪同，用图画或文字一起确定第一步。','先休息或调整任务，等准备好后再决定是否开始。'],
 '表达与沟通':['在安全的模拟情境中练习表达“下次请先问我”。','请老师陪同，在模拟情境中练习说出自己的请求。','先等自己准备好；可以先写下或画出想说的话。','暂时不说也可以，和可信赖的人商量适合自己的方法。'],
 '遇阻与调整':['看示范，把卡住的一步拆小，选其中一点试试。','先休息；准备好后再决定是否继续或更换方法。','请老师或同伴一起看卡住的地方，再选择一种帮助。','先换一个任务，之后由自己决定是否回来再试。']
};
const adaptiveFollow={
 '认识与表达':['朋友说赶着上课。看看自己还想表达什么，允许感受暂时不变。','在愿意的情况下，选择画一画、说一说或请人陪伴；回看哪种方式更舒服。'],
 '换个角度':['听到同学戴着耳机后，找出新事实与仍不知道的事，决定是否调整猜测。','在安全且愿意的情况下决定是否确认；回看获得了什么信息、需要什么支持。'],
 '计划与开始':['任务变成只介绍一个角色后，重新选择第一步，也可以保留原来的办法。','在愿意的情况下安排一小步；回看任务大小、材料或陪伴是否合适。'],
 '表达与沟通':['听到同学以为彩笔共用后，想想怎样既说明自己的界限，也听听对方。','在安全且愿意的情况下练习一句请求，也可请老师陪同；回看是否被尊重。'],
 '遇阻与调整':['折线看不清时，比较换纸、看示范、休息或求助，自己选择是否调整。','在愿意的情况下尝试或暂停；回看哪种材料与帮助有用，不以坚持时间打分。']
};
function structuredInquiryEvidence(){if(!cases[state.goal])return '';const c=cases[state.goal],first=inquiry.firstChoice;if(inquiry.choice===null)return learningMode==='未选择'?'':`孩子自选表达方式：“${learningMode}”（偏好，不代表线下行为）。`;return `${c.title}：初次${first==null?'未选择':'“'+c.choices[first]+'”'}；当前选择“${c.choices[inquiry.choice]}”。${mission.choice===null?'':'线上小任务选择“'+c.mission[mission.choice]+'”。'}${learningMode==='未选择'?'':'孩子选择的表达方式：“'+learningMode+'”。'}上述均为虚构故事选择，不代表线下行为；理由和新信息后的自由文字未发送。`}
const supportLabels={self:'自己先试',together:'请信任的人陪我',mixed:'先自己试，卡住后请人陪',pause:'先暂停',unsure:'还不确定'};
const meaningLabels={both:'两种办法都可能有用',conditions:'当时的条件不一样',changed:'我后来改变了想法',unknown:'我也不清楚'};
function supportEvidence(){return (reviewMeaning?`孩子对两次选择的看法：${meaningLabels[reviewMeaning]}（自选说法，尚待核实）。`:'')+(supportReview?`孩子核对时选择的支持：${supportLabels[supportReview]}（自选方式，不代表现实实践；当前安排以实践状态为准）。`:'')}
function demoPersonalizedPractice(){
 const c=cases[state.goal];if(!c)return null;const hasWisdom=wisdomState.saved&&wisdomState.goal===state.goal&&wisdomState.action!==null;
 const practicePause=typeof practiceRecord!=='undefined'&&practiceRecord.status==='暂不尝试';
 const choice=inquiry.choice!==null?inquiry.choice:(hasWisdom?wisdomState.action:null);if(choice===null&&!supportReview&&!practicePause)return null;
 const modeTip={'画一画':'如果愿意，可以画一个符号或画出你的想法。','说一说':'如果愿意，可以把想法说给信任的人听。','写一写':'如果愿意，可以写下一个词或一句话。','和大人一起想':'如果愿意，可以请信任的大人陪你一起想。'};
 const ageTip=modeTip[learningMode]||(state.age<=9?'可以指一指、画一画，或请大人陪同。':'可以说出选择的理由，也可以和老师讨论其他办法。');
 const conflict=hasWisdom&&inquiry.choice!==null&&wisdomState.action!==inquiry.choice?'五步探究中的待尝试行动与故事比较选择不同；各自保留，请孩子和老师结合情境确认。':'';
 const source=supportReview?'孩子核对后选择的支持方式':(inquiry.choice!==null?'故事比较的当前选择':'五步探究的待尝试行动');
 const selected=choice===4?'暂时不做，和信任的人商量。':c.choices[choice];
 const companionFirst={'认识与表达':'请信任的人陪你选一个感受词，也可以暂不回答。','换个角度':'请信任的人陪你分辨已知事实与猜测，再商量是否确认。','计划与开始':'请信任的人陪同，用图画或文字一起确定第一步。','表达与沟通':'请信任的人陪同，在模拟情境中练习说出自己的请求。','遇阻与调整':'请信任的人一起看卡住的地方，再选择一种帮助。'};
 // 支持方式不能覆盖孩子选定的暂停或其他具体行动。
 const selectedFirst=choice===4?'可以先不行动；如果愿意，和信任的人商量下一步。':choice!==null?adaptiveFirst[state.goal][choice]:'';
 const waits=choice===4||(choice===3)||(state.goal==='表达与沟通'&&choice===2)||(state.goal==='认识与表达'&&choice===1)||(state.goal==='换个角度'&&choice===1)||(state.goal==='遇阻与调整'&&choice===1);
 let first=supportReview==='self'?(waits?selectedFirst:(choice===null?'由孩子先选一个想尝试的小步骤。':selectedFirst)):supportReview==='mixed'?(waits?selectedFirst+' 准备好后，可以先自己试；需要时请信任的人陪同。':state.goal==='计划与开始'&&state.answers[8]===1&&choice===2?'先看示范或步骤卡，自己选一小步；卡住时可以请信任的人陪同。':(choice===null?'由孩子先选一个想尝试的小步骤。':selectedFirst)+' 如果卡住，可以请信任的人陪同。'):supportReview==='together'?(waits?selectedFirst+' 如果愿意，可以请信任的人陪伴。':companionFirst[state.goal]):selectedFirst;
 if(supportReview==='pause'||practicePause)first='现在可以先休息，不必开始练习；准备好后再决定是否继续。';
 if(supportReview==='unsure'&&!practicePause)first='现在可以先不决定；如果愿意，与信任的人讨论可选的帮助。';
 const base=inquiry.choice!==null?structuredInquiryEvidence():hasWisdom?`${c.title}：五步探究中先前的故事选择“${selected}”。只表示故事选择，不代表线下实践。`:'没有完成故事选择。';
 const evidence=base+(supportReview||reviewMeaning?' '+supportEvidence():'')+(learningMode==='未选择'?'':` 孩子自选表达方式：“${learningMode}”。`);
 const support=state.age<=9?'可以用手指、图画或口头方式与大人一起回看。':'可以说出自己的理由，并比较另一种可行办法。';
 const deferred=supportReview==='pause'||supportReview==='unsure'||waits||practicePause;
 const tasks=deferred?[first,state.age<=9?'等你想好了，再决定要不要找人聊一聊。':'等你愿意时，再决定是否和谁讨论下一步。',state.age<=9?'以后想继续、换个办法或再休息，都可以。':'下次由你决定是否继续、调整或继续暂停。']:[first+' '+ageTip,adaptiveFollow[state.goal][0]+' '+support,adaptiveFollow[state.goal][1]];
 return {evidence,source,conflict,tasks,deferred};
}
function adaptiveCard(){const target=document.querySelector('.result .toolbar'),p=demoPersonalizedPractice();if(!target||!p)return;const s=document.createElement('section');s.className='box';s.innerHTML=`<span class="pill">根据孩子的选择 · 预设规则</span><h2>从你选的办法开始</h2><p>${esc(p.evidence)}</p><p><b>建议依据：</b>${esc(p.source)}</p>${p.conflict?`<p><b>请一起确认：</b>${esc(p.conflict)}</p>`:''}<p><b>想换一种表达方式吗？</b>可以选，也可以不选。</p><div class="goal-grid">${['画一画','说一说','写一写','和大人一起想'].map(v=>`<button type="button" class="choice ${learningMode===v?'selected':''}" data-learning-mode="${v}" aria-pressed="${learningMode===v}">${v}</button>`).join('')}</div><p><b>小小思考：</b>先看看自己想要什么、有哪些帮助，再看看新消息是否让原来的办法发生变化。你可以保留、调整，也可以说“不”或求助。</p><p class="hint">这是对先生公开论述中变化与主体选择的儿童化转译，待先生确认；不能把它当成其完整思想。规则只选择草案，自由文字不参与自动分析；老师与孩子共同确认。</p>`;target.before(s)}
function cleanInquiry(){inquiry={choice:null,reason:'',next:''};mission={choice:null};supportReview=null;reviewMeaning=null;practiceRecord={status:'尚未实践',source:'',context:'',support:'',action:'',outcome:'',next:''};goalDrafts={}}
function switchInquiryGoal(next){if(state.goal)goalDrafts[state.goal]={inquiry:{...inquiry},mission:{...mission},record:{...practiceRecord},supportReview,reviewMeaning};const saved=goalDrafts[next];inquiry=saved?{...saved.inquiry}:{choice:null,reason:'',next:''};mission=saved?{...saved.mission}:{choice:null};supportReview=saved?.supportReview??null;reviewMeaning=saved?.reviewMeaning??null;practiceRecord=saved?{...saved.record}:{status:'尚未实践',source:'',context:'',support:'',action:'',outcome:'',next:''}}
function inquiryCard(){
 const target=document.querySelector('.result .toolbar');if(!target)return;
 const section=document.createElement('section'),c=cases[state.goal];section.className='box';
 section.innerHTML=`<span class="pill">故事探索 · 比较与选择</span><h2>${esc(c.title)}：同一件事，不止一种做法</h2><div class="scenario">${esc(c.story)}</div><p>${esc(c.compare)}</p><p><b>${state.age<=9?'你想先试哪一种？':'你会怎样权衡，并选择下一步？'}</b></p><div class="choices">${c.choices.map((v,i)=>`<button type="button" class="choice ${inquiry.choice===i?'selected':''}" data-compare="${i}" aria-pressed="${inquiry.choice===i}">${esc(v)}</button>`).join('')}</div><div class="field"><label for="compare-reason">${state.age<=9?'你为什么想这样做？':'这个选择对自己和别人可能有什么影响？'}（可选）</label><textarea id="compare-reason" placeholder="可以写自己的想法，也可以不填；只用虚构内容。">${esc(inquiry.reason)}</textarea></div>${inquiry.choice===null?'<p class="hint">先选择一个想法，故事会出现新的消息；也可以不选，直接进入练习。</p>':`<div class="scenario"><b>新消息：</b>${esc(c.change)}</div><div class="field"><label for="compare-next">${state.age<=9?'有了新消息，你还想这样做吗？':'新信息出现后，你会保留还是调整原来的选择？为什么？'}（可选）</label><textarea id="compare-next" placeholder="没有想好也没关系。">${esc(inquiry.next)}</textarea></div>`}<p class="hint">这是儿童化设计，受先生关于变化、多维和主体选择的思路启发，非其原文或已确认的教学体系；固定选择可用于切换模拟练习；自由文字不参与自动分析。</p>`;
 target.before(section);
}
function classicCard(){const target=document.querySelector('.result .toolbar');if(!target||!classics[state.goal])return;const c=classics[state.goal],section=document.createElement('section'),deferred=demoPersonalizedPractice()?.deferred;section.className='box';section.innerHTML=`<span class="pill">国学研习 · 读、想、做、回看</span><h2>${esc(c.text)}</h2><p><b>出处：</b>${esc(c.source)}</p><p><b>一起读（可选）：</b>${esc(c.meaning)} 这是为本次活动设计的解释，不是对经典的唯一解释。</p>${deferred?`<p><b>${state.age<=9?'现在先休息':'现在的决定'}：</b>${state.age<=9?'现在不用做题或练习；等你想好了，再和信任的人一起选择。':'现在不必行动；准备好以后，再自行决定是否讨论、练习或继续暂停。'}</p>`:`<p><b>一起想：</b>${esc(c.question)}</p><p><b>试一试（可选）：</b>${esc(c.action)}</p><p><b>回头看（尝试之后，可选）：</b>如果以后尝试了，可以说说有什么帮助，下次要不要调整。</p>`}<p class="hint">经典解释与先生理念的衔接仍需先生和教研团队审核。</p>`;target.before(section)}
function missionCard(){const target=document.querySelector('.result .toolbar');if(!target||demoPersonalizedPractice()?.deferred)return;const c=cases[state.goal],s=document.createElement('section');s.className='box';s.innerHTML=`<span class="pill">智慧小任务 · ${state.age<=9?'一起试试':'想一想，再选择'}</span><h2>${esc(c.title)}：你会怎么做？</h2><p>${esc(c.story)}</p><p>${state.goal==='换个角度'?'先分一分：哪一句是故事里明确发生的事？':'选择一件你愿意尝试的小事。'}</p><div class="choices">${c.mission.map((v,i)=>`<button type="button" class="choice ${mission.choice===i?'selected':''}" data-mission="${i}" aria-pressed="${mission.choice===i}">${esc(v)}</button>`).join('')}</div>${mission.choice===null?'<p class="hint">可以请大人陪同，也可以先不选。</p>':`<p><b>成长伙伴：</b>${esc(c.feedback[mission.choice])}</p>`}<p class="hint">这是一段模拟互动，选择不代表现实中已经完成。</p>`;target.before(s)}
function reportCard(){const target=document.querySelector('.result .toolbar');if(!target)return;const s=document.createElement('section');s.className='box';s.innerHTML=`<span class="pill">实践记录 · 可留空</span><h2>现实实践记录（可留空）</h2><p class="hint">现在无需填写；如果虚构案例中设定已经实践，可以记录。请只填写虚构演示内容；这是人工记录，不会自动判断是否进步；模拟方案仅使用所选状态，不读取记录文字。刷新页面后记录会消失。</p><div class="field"><label for="practice-status">实践状态</label><select id="practice-status" class="input">${['尚未实践','已尝试（人工记录）','暂不尝试'].map(v=>`<option ${practiceRecord.status===v?'selected':''}>${esc(v)}</option>`).join('')}</select></div>${[['source','记录人角色','例如：孩子自述或老师观察'],['context','情境与时间','例如：模拟案例，周三课间'],['support','谁提供了什么帮助','例如：老师陪同并给了提示'],['action','孩子实际做了什么','例如：先说出看到的事实'],['outcome','发生了什么／仍不知道什么','例如：同学说当时戴着耳机；是否总是如此仍不知道'],['next','下次想保留或调整什么','例如：下次先问孩子是否愿意沟通']].map(([key,label,placeholder])=>`<div class="field"><label for="record-${key}">${esc(label)}（可选）</label><textarea id="record-${key}" placeholder="${esc(placeholder)}">${esc(practiceRecord[key])}</textarea></div>`).join('')}<p class="hint">自述、成人观察和情境选择是不同来源；一次记录不能证明能力变化。若尚未尝试，请勿填写为已发生的事实。</p>`;target.before(s);
 const c=cases[state.goal],cmp=document.createElement('section');cmp.className='box';cmp.innerHTML=`<span class="pill">独立可选模块 · 故事比较</span><p class="hint">这是五步探究之外的可选活动；未填写不影响已完成的五步记录。</p><p><b>故事：</b>${esc(c.title)}</p><p><b>初次选择：</b>${inquiry.firstChoice==null?'尚未选择':esc(c.choices[inquiry.firstChoice])}</p><p><b>当前选择：</b>${inquiry.choice===null?'尚未选择':esc(c.choices[inquiry.choice])}</p><p><b>选择理由：</b>${esc(inquiry.reason||'未填写')}</p><p><b>新情况出现时的打算：</b>${esc(inquiry.next||'未填写')}</p><p><b>线上小任务：</b>${mission.choice===null?'未选择':esc(c.mission[mission.choice])}</p><p class="hint">这些是虚构情境的选择，不代表现实行为；当前选择可能在阅读新信息前或后调整，需结合文字确认。</p>`;target.before(cmp);
}
const realLifeChecks={
 '认识与表达':'可以留意：孩子是否更愿意用画、动作或语言表达；不说也可能是在保护自己的空间。',
 '换个角度':'可以留意：孩子获得新消息后是否愿意多想一种可能；也可能需要更多时间或他人解释。',
 '计划与开始':'可以留意：任务较小时、看过示范后或有人陪时，孩子是否更容易开始；也可能是任务本身不感兴趣。',
 '表达与沟通':'可以留意：孩子在安全、被倾听时是否愿意说出需要；也要观察对方是否尊重边界。',
 '遇阻与调整':'可以留意：材料、任务难度或陪伴变化时，孩子愿意怎样调整；休息也可以是一种选择。'
};
function evidenceSummaryCard(){const target=document.querySelector('.result .toolbar');if(!target)return;const spec=samplePaths[state.goal],facts=(spec?.ids||[]).map(i=>{const a=state.answers[i],q=questionForAge(i);return a!==null&&a!==-1?`${q.title}：${q.options[a][0]}`:null}).filter(Boolean);const box=document.createElement('section');box.className='box';box.innerHTML=`<span class="pill">给孩子与老师的核对卡</span><h2>哪些已记录，哪些还不清楚</h2><p><b>故事里选过：</b>${facts.length?facts.map(esc).join('；'):'相关题目暂无记录。'}（情境选择）</p><p><b>现在还不知道：</b>这些选择在真实生活中是否出现、出现时有没有提示或其他困难；不能凭一次回答判断能力。</p><p><b>值得核对的支持假设：</b>${esc(realLifeChecks[state.goal]||'需要结合具体情境继续了解。')} 这只是可能性，不是结论。</p><p><b>下一次可以一起观察：</b>在孩子愿意的安全情境中，记录任务、孩子实际做了什么、谁给了什么帮助和结果；再问孩子是否想调整。</p><p class="hint">这是核对线索，不是能力等级或成长结论；无须补齐才能继续。</p>`;target.before(box)}
function childSummaryCard(){const heading=document.querySelector('.result h1');if(!heading)return;const box=document.createElement('section'),deferred=!!demoPersonalizedPractice()?.deferred,chosen=state.days.map((v,i)=>v?i+1:null).filter(Boolean);box.className='box child-summary';box.innerHTML=`<span class="pill">${state.age<=9?'📜 给我的小卡片':'✦ 这次我的选择'}</span><p><b>当前展示的方向（可更换）：</b>${esc(state.goal)}</p><p><b>${practiceRecord.status==='暂不尝试'?'此前核对时选择的支持':state.age<=9?'我想要的帮助':'我现在希望的支持'}：</b>${esc(supportReview?supportLabels[supportReview]:'还没有选择')}</p><p><b>${deferred?'可选的后续安排':'我选的练习'}：</b>${chosen.length?(deferred?'已勾选后续安排（不要求完成）':'第 '+chosen.join('、')+' 次（待尝试）'):(deferred?'还没有勾选；现在可以先休息':'还没有选择练习，可以以后再决定')}</p><p><b>本次练习的实践记录：</b><span id="summary-practice">${esc(practiceRecord.status)}</span></p><p class="hint">故事中的选择是想法，现实里做过什么需要另行记录；改变计划不会自动更改以前的实践记录。</p>`;heading.insertAdjacentElement('afterend',box)}
const relatedQuestion={'认识与表达':0,'换个角度':4,'计划与开始':8,'表达与沟通':6,'遇阻与调整':9};
function supportReviewCard(){const target=document.querySelector('.result .toolbar'),i=relatedQuestion[state.goal],a=state.answers[i];if(!target||a==null||a===-1||!wisdomState.saved||wisdomState.goal!==state.goal)return;const q=questionForAge(i),c=cases[state.goal],action=currentWisdomActions()[wisdomState.action],box=document.createElement('section');box.className='box';box.innerHTML=`<span class="pill">两次选择 · 一起核对</span><h2>现在你想怎么练习？</h2><p><b>第一次故事：</b>${esc(q.title)}，你选了：${esc(q.options[a][0])}</p><p><b>后来五步探究：</b>${esc(c.title)}，你选了：${esc(action)}</p><p>两次故事的问法、信息或心情可能不同；选择不同不等于做错。我们不知道你现实中会怎么做。</p>${practiceRecord.status==='暂不尝试'?'<p class="hint">目前实践状态是“暂不尝试”，会优先暂停练习；准备继续时，可先在实践记录中更新状态，再选择支持方式。</p>':''}<p><b>孩子对两次选择的看法：</b>${esc(reviewMeaning?meaningLabels[reviewMeaning]:'未选择')}（自选看法）</p><p><b>${practiceRecord.status==='暂不尝试'?'此前核对时的支持选择':'孩子现在想怎样练习'}：</b>${esc(supportReview?supportLabels[supportReview]:'未选择')}（${practiceRecord.status==='暂不尝试'?'当前暂不尝试':'当前选择'}）</p><div class="no-print"><p><b>${state.age<=9?'看看这两次选择，你想说什么？':'你怎么看这两次选择？'}</b>（可选）</p><div class="choices">${Object.entries(meaningLabels).map(([key,label])=>`<button type="button" class="choice ${reviewMeaning===key?'selected':''}" data-review-meaning="${key}" aria-pressed="${reviewMeaning===key}">${esc(label)}</button>`).join('')}</div><p><b>${state.age<=9?'现在你想怎么做？':'考虑当下的情境、需要与帮助，你想怎样练习？'}</b>（可选）</p><div class="choices">${Object.entries(supportLabels).map(([key,label])=>`<button type="button" class="choice ${supportReview===key?'selected':''}" data-support-review="${key}" aria-pressed="${supportReview===key}">${esc(label)}</button>`).join('')}</div></div><p class="hint">两项都可不选择；你的看法不是系统判断的原因，练习选择也不代表现实里已经实践。</p>`;target.before(box)}
const improvedSetup=setup,improvedResult=result,improvedPlan=plan,improvedReview=review;
setup=function(){improvedSetup();const row=app.querySelector('.panel .row');if(!row)return;const box=document.createElement('div');box.className='field';box.innerHTML=`<label>你更想怎样表达？（可选）</label><p class="hint">每个年龄都可以自己选，也可以以后再换。</p><div class="goal-grid">${['画一画','说一说','写一写','和大人一起想'].map(v=>`<button type="button" class="choice ${learningMode===v?'selected':''}" data-learning-mode="${v}" aria-pressed="${learningMode===v}">${v}</button>`).join('')}</div>`;row.before(box)};
result=function(){improvedResult();inquiryCard();supportReviewCard()};
function withSelectedDays(fn){const m=modules[state.goal],p=demoPersonalizedPractice(),original=m.days;if(p)m.days=p.tasks;try{fn()}finally{m.days=original}}
plan=function(){withSelectedDays(improvedPlan);classicCard();missionCard();adaptiveCard();supportReviewCard()};
review=function(){withSelectedDays(improvedReview);childSummaryCard();classicCard();reportCard();evidenceSummaryCard();supportReviewCard()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-compare]');if(!b)return;const choice=Number(b.dataset.compare);if(inquiry.firstChoice==null)inquiry.firstChoice=choice;if(inquiry.choice!==choice)state.days=[false,false,false];inquiry.choice=choice;aiPlan='';planStatusNote='';render()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-mission]');if(!b)return;mission.choice=Number(b.dataset.mission);aiPlan='';planStatusNote='';render()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-learning-mode]');if(!b)return;const alias=document.querySelector('#alias');if(alias)state.alias=alias.value;if(learningMode!==b.dataset.learningMode&&state.page!=='setup')state.days=[false,false,false];learningMode=b.dataset.learningMode;aiPlan='';planStatusNote='';render()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-support-review]');if(!b)return;const value=b.dataset.supportReview;if(!(value in supportLabels))return;if(supportReview!==value)state.days=[false,false,false];supportReview=value;aiPlan='';planStatusNote='';render()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-review-meaning]');if(!b)return;const value=b.dataset.reviewMeaning;if(!(value in meaningLabels))return;reviewMeaning=value;aiPlan='';planStatusNote='';render()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-wisdom]');if(b&&['answer','action'].includes(b.dataset.wisdom)&&(supportReview||reviewMeaning)){supportReview=null;reviewMeaning=null;state.days=[false,false,false];aiPlan=''}},true);
document.addEventListener('input',e=>{if(e.target.id==='compare-reason')inquiry.reason=e.target.value;if(e.target.id==='compare-next')inquiry.next=e.target.value;if(e.target.id.startsWith('record-')){const k=e.target.id.slice(7);if(Object.hasOwn(practiceRecord,k))practiceRecord[k]=e.target.value}});
document.addEventListener('change',e=>{if(e.target.id==='practice-status'){const previous=practiceRecord.status;practiceRecord.status=e.target.value;if((previous==='暂不尝试')!==(practiceRecord.status==='暂不尝试'))state.days=[false,false,false];if(aiPlan){if(aiInfo.provider==='demo'){aiPlan=simulatePlan();planStatusNote='人工实践状态已变化，模拟草案已按新状态更新；记录细节未参与生成。'}else{aiPlan='';planStatusNote='人工实践状态已变化，先前 AI 草案已移除；如有需要，请重新生成并审核。'}}render()}});
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.action==='setup')learningMode='未选择';if(['start','demo'].includes(b.dataset.action)){cleanInquiry();if(b.dataset.action==='demo')learningMode='未选择'}else if(b.dataset.goal&&b.dataset.goal!==state.goal)switchInquiryGoal(b.dataset.goal);else if(b.dataset.option!==undefined||b.dataset.action==='skip'){supportReview=null;reviewMeaning=null;Object.values(goalDrafts).forEach(d=>{d.supportReview=null;d.reviewMeaning=null})}},true);
document.querySelector('#restart').addEventListener('click',()=>{if(state.page==='home')cleanInquiry()});


'use strict';
// 可选故事互动只用于探索，不进入测评或自动推荐。
let storyExplorer = {0:null,4:null,8:null};
const storyExperiments={
 0:{
   title:'小鹤的画室 · 换一扇窗',
   young:'你想先从哪一边看？',older:'同一句话，先从哪个角度了解？',
   options:[
     {icon:'🎨',young:'看看自己的心情',older:'先辨认自己的感受',response:'你可以想想：听到“还可以”，自己是什么感觉？开心、失望，或者还说不清，都可以。'},
     {icon:'💬',young:'想一句想问的话',older:'想一个开放的问题',response:'如果愿意，可以问：“你想再看看哪一部分？”朋友真正怎么想，还需要听他自己说。'},
     {icon:'🔎',young:'找还不知道的事',older:'区分已知和未知',response:'已知：朋友看了一眼，说“还可以”。未知：他喜欢哪一部分、当时为什么这样说。'}
   ]
 },
 8:{
   title:'小鹤的工作台 · 找到第一步',
   young:'做海报之前，你想先看看什么？',older:'做海报之前，先考虑哪个条件？',
   options:[
     {icon:'📚',young:'先选一个故事',older:'先确定喜欢的故事',response:'可以先选一个喜欢的故事或角色；不必现在做完整张海报。'},
     {icon:'🪜',young:'先看看例子',older:'先看看示范或步骤',response:'看一张示范或请人讲解，可能帮助你找到第一步；你也可以自己决定。'},
     {icon:'⏰',young:'看看准备了什么',older:'看看时间和材料',response:'纸、笔和书已经在桌上；需要多少时间、是否需要帮助，可以再商量。'}
   ]
 },
 4:{
   title:'小鹤的发现室 · 还有什么可能？',
   young:'选一张想法卡，看看还有什么可能。',older:'选择一张线索卡，比较不同解释。',
   options:[
     {icon:'👂',young:'可能没听见',older:'可能没有听见',response:'也许他没有听见；这只是一种可能，不是故事已经确认的答案。'},
     {icon:'💛',young:'先看看我的心情',older:'先照顾自己的感受',response:'没有得到回应时，难过是可以理解的。你可以先照顾自己，再决定要不要了解原因。'},
     {icon:'🧭',young:'想想怎样确认',older:'想想如何安全确认',response:'如果你愿意，可以在合适的时候再问一声，也可以请信任的人陪你。原因仍需要确认。'}
   ]
 }
};
function renderStoryExperiment(){
 const spec=storyExperiments[state.q],panel=document.querySelector('.story-panel'),anchor=panel?.querySelector('.story-question');
 if(!spec||!anchor)return;
 let box=panel.querySelector('.story-experiment');
 if(!box){box=document.createElement('section');box.className='story-experiment';anchor.before(box)}
 const selected=storyExplorer[state.q],options=state.age<=9?spec.options.slice(0,2):spec.options;
 box.innerHTML=`<div class="experiment-top"><span>✦ 小鹤的探索</span><small>可跳过 · 不计分</small></div><h3>${esc(spec.title)}</h3><p>${esc(state.age<=9?spec.young:spec.older)}</p><div class="experiment-options">${options.map((o,i)=>`<button type="button" class="experiment-choice ${selected===i?'selected':''}" data-story-experiment="${i}" aria-pressed="${selected===i}"><span aria-hidden="true">${o.icon}</span><b>${esc(state.age<=9?o.young:o.older)}</b></button>`).join('')}</div><div class="experiment-reveal" role="status" aria-live="polite">${selected===null?'每个角度都可以看看，你也可以直接继续故事。':esc(spec.options[selected].response)}</div>`;
}
const originalQuestionWithExperiments=question;
question=function(){originalQuestionWithExperiments();renderStoryExperiment()};
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-story-experiment]');if(!b)return;
 storyExplorer[state.q]=Number(b.dataset.storyExperiment);renderStoryExperiment();
 document.querySelector(`[data-story-experiment="${storyExplorer[state.q]}"]`)?.focus({preventScroll:true});
});
app.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&['start','demo'].includes(b.dataset.action))storyExplorer={0:null,4:null,8:null}},true);

// 儿童先看简短的小结，证据与成人记录可展开；不删除原始记录。
const originalReviewWithLayers=review;
review=function(){
 const wasOpen=!!document.querySelector('.adult-report')?.open;
 originalReviewWithLayers();
 const result=document.querySelector('.result'),summary=result?.querySelector(':scope > .child-summary'),toolbar=result?.querySelector(':scope > .toolbar');
 if(!result||!summary||!toolbar)return;
 const classic=classics[state.goal],p=demoPersonalizedPractice(),status=practiceRecord.status;
 const little=document.createElement('div');little.className='child-next';
 const next=status==='暂不尝试'||p?.deferred?(state.age<=9?'现在可以先休息，想继续时再选。':'现在可以暂停，准备好后再决定下一步。'):(p?.tasks?.[0]||modules[state.goal].days[0]);
 const nextLabel=status==='暂不尝试'||p?.deferred?'现在的安排':state.days.some(Boolean)?'可以参考的小建议（以所选练习为准）':'可以考虑的小建议（还没选择）';
 little.innerHTML=`<p><b>${nextLabel}：</b>${esc(next)}</p><p><b>小小经典：</b>${esc(classic.text)} <span>（${esc(classic.source)}）</span></p><p class="hint">${esc(classic.meaning)} 这是本活动的一种解释。</p>`;
 summary.append(little);
 const details=document.createElement('details');details.className='adult-report';details.open=wasOpen;details.innerHTML=`<summary>给大人的详细观察与核对 <span>${aiPlan?(aiInfo.provider==='demo'?'已生成模拟方案，点开查看':'已生成 AI 草案，点开查看'):'可展开查看、补充记录'}</span></summary><div class="adult-report-body"></div>`;
 const inner=details.querySelector('.adult-report-body');
 Array.from(result.children).filter(n=>n.classList?.contains('box')&&!n.classList.contains('child-summary')).forEach(n=>inner.append(n));
 if(inner.children.length)toolbar.before(details);
};
let reportOpenBeforePrint=false;
window.addEventListener('beforeprint',()=>{const d=document.querySelector('.adult-report');if(d){reportOpenBeforePrint=d.open;d.open=true}});
window.addEventListener('afterprint',()=>{const d=document.querySelector('.adult-report');if(d)d.open=reportOpenBeforePrint});

// 兴趣只决定示例主题，不作为测评结论或诊断。
let childInterest='未选择', demoStep=0, storyContinuation={};
const interestThemes={'画画与创作':{icon:'🎨',title:'山海小画展',object:'山上的小屋'},'故事与想象':{icon:'📚',title:'纸鹤的旅行',object:'一只想旅行的纸鹤'},'自然与动物':{icon:'🍃',title:'竹林观察记',object:'竹林里的小鹤'},'动手与探索':{icon:'🧩',title:'我的发现册',object:'一座积木小桥'}};
function activeTheme(){return interestThemes[childInterest]||interestThemes['故事与想象']}
function examplePoster(){let t=activeTheme();return `<div class="example-poster" role="img" aria-label="示例海报：${esc(t.title)}，主角是${esc(t.object)}"><div class="poster-kicker">我的故事小展览</div><b>${esc(t.title)}</b><div class="poster-illustration" aria-hidden="true"><span class="poster-sun">☀</span><span class="poster-object">${t.icon}</span><span class="poster-hill">⌁</span></div><div class="poster-caption">主角：${esc(t.object)}</div><small>示例作品 · 你可以换成喜欢的主题</small></div>`}
const previousSetupInterest=setup;
setup=function(){previousSetupInterest();const row=app.querySelector('.panel .row');if(!row)return;const block=document.createElement('div');block.className='interest-picker';block.innerHTML=`<div class="interest-head"><span>选一个你喜欢的主题</span><small>可不选，随时换</small></div><p>小鹤会用它来装点示例；不会用来判断你。</p><div class="interest-options">${Object.entries(interestThemes).map(([key,t])=>`<button type="button" class="interest-chip ${childInterest===key?'selected':''}" data-interest="${esc(key)}" aria-pressed="${childInterest===key}"><span>${t.icon}</span>${esc(key)}</button>`).join('')}</div>`;row.before(block)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-interest]');if(!b)return;childInterest=b.dataset.interest;document.querySelectorAll('[data-interest]').forEach(x=>{const active=x.dataset.interest===childInterest;x.classList.toggle('selected',active);x.setAttribute('aria-pressed',String(active))});if(state.page==='plan')renderStepGuide()});
const extraExplorations={
 1:{title:'积木工坊 · 先照顾自己',young:'你想看哪张小卡？',older:'先从情绪还是沟通看？',options:[['🧡','看看心情','辨认自己的感受','积木倒了，生气或难过都可能发生；每个人的感觉也会不同。'],['💬','想一句话','提出一个请求','可以先说“我有点生气，请先别碰”，也可以等准备好再说。'],['🧩','想别的办法','比较重新搭建的条件','想想现在是否需要空间、时间，或同伴帮忙；都可以商量。']]},
 2:{title:'小展览 · 自己选一条路',young:'什么会让展览更有趣？',older:'比较不同的参与方式',options:[['📖','讲故事','讲述与分享','可以分享一个喜欢的故事，不必选择和别人一样的内容。'],['🎨','做作品','创作与展示','可以画画或动手做作品，形式可以由你自己决定。'],['🤝','一起做','合作和分工','可以和伙伴商量各自想做的事，不必一个人完成。']]},
 3:{title:'准备工作室 · 把大事变小',young:'先拿哪张卡？',older:'先看目标、材料还是支持？',options:[['🎯','想想做什么','明确目标','可以先选一个自己感兴趣的小主题。'],['🧺','看看有什么','盘点材料','看看现有材料，不够时可以换方法或寻求帮助。'],['🤝','找人一起想','选择需要的支持','列步骤不一定要独自完成，可以问信任的人。']]},
 5:{title:'雨天计划 · 换一条路',young:'下雨后，看看哪个办法？',older:'在变化中比较可能的安排',options:[['🌦️','先照顾心情','先接住失望','计划改变时可以失望，也可以先休息，不必马上决定。'],['🏠','看看室内活动','与朋友商量替代计划','室内活动是一种可能，还需要问朋友的想法。'],['🗓️','换个时间','调整时间和条件','也可以另约时间；是否方便，需要一起商量。']]},
 6:{title:'彩笔小剧场 · 说清需要',young:'你想先看看什么？',older:'比较边界、对方和支持',options:[['🖍️','我的彩笔','确认事实与自己的边界','故事里对方没有先问；你可以说出自己的需要。'],['💬','练一句话','选择尊重而清楚的表达','可以练习说“我希望下次先问我”，也可以自己换句话。'],['🤝','请人陪我','决定是否需要陪伴','不想独自说时，可以找信任的人陪同。']]},
 7:{title:'约定小书签 · 想想怎么补救',young:'忘记带书后，先看看哪张卡？',older:'比较说明、补救和支持',options:[['📚','说明忘记了','讲清发生了什么','可以说忘记带书了，不必为了遮掩再编一个理由。'],['📅','商量再带','讨论可行的补救','可以和对方商量什么时候补上，双方都可以表达需要。'],['🤝','请人一起想','获得表达支持','担心不知道怎么说时，也可以先请信任的人陪着想。']]},
 9:{title:'折纸工坊 · 找到帮助',young:'卡住时，你想先看哪张卡？',older:'比较不同的支持方式',options:[['🪜','看看示范','查看更清楚的示范','看一遍示范可能有帮助；没看懂时可以再问。'],['🌿','休息一会儿','照顾自己的节奏','先休息是一个选择，是否继续由自己决定。'],['✂️','拆小一点','拆解困难步骤','可以试着把当前一步拆成更小的动作，也可以找人帮忙。']]}
};
for(const [key,spec] of Object.entries(extraExplorations)){storyExperiments[key]={title:spec.title,young:spec.young,older:spec.older,options:spec.options.map(([icon,young,older,response])=>({icon,young,older,response}))}}
const storyNews={0:'故事加一页：朋友说，刚才正赶着去上课，希望有空再仔细看看画。',4:'故事加一页：后来发现同学戴着耳机；我们仍不知道他当时是否听见。',8:'故事加一页：老师说，海报只需要介绍一个角色，不必画完所有情节。',6:'故事加一页：同学说，他原以为彩笔是大家共用的。'};
renderStoryExperiment=function(){
 const spec=storyExperiments[state.q],panel=document.querySelector('.story-panel'),anchor=panel?.querySelector('.story-question');if(!spec||!anchor)return;
 let box=panel.querySelector('.story-experiment');if(!box){box=document.createElement('section');box.className='story-experiment';const options=panel.querySelector('.choices');options?options.after(box):anchor.after(box)}
 const answer=state.answers[state.q],ready=answer!==null&&answer!==-1,selected=storyExplorer[state.q]??null,options=state.age<=9?spec.options.slice(0,2):spec.options;
 if(!ready){box.innerHTML='<div class="experiment-top"><span>✦ 小鹤的探索</span><small>可选 · 不计分</small></div><p>先按自己的想法选择，之后可以打开小鹤的探索卡；也可以跳过。</p>';return}
 const sample=state.q===8&&selected===1?`<div class="story-example"><p><b>这是一张示范海报</b>：先选一个角色，就能开始。</p>${examplePoster()}<p class="hint">可以用你喜欢的故事替换示例。点击探索卡不会改变测评选择。</p></div>`:'';
 const continuation=selected!==null&&storyNews[state.q]?`<button class="story-next" type="button" data-story-next="${state.q}" aria-expanded="${!!storyContinuation[state.q]}">${storyContinuation[state.q]?'收起故事新消息':'翻开故事新消息 →'}</button>${storyContinuation[state.q]?`<div class="story-news"><b>✉ 小鹤送来一封信</b><p>${esc(storyNews[state.q])}</p><small>${state.age<=9?'知道新消息后，可以保留想法，也可以换个想法。':'新信息会改变你的判断吗？也可以保留原来的选择。'} 这是额外的虚构情节。</small></div>`:''}`:'';
 box.innerHTML=`<div class="experiment-top"><span>✦ 小鹤的探索</span><small>可跳过 · 不计分</small></div><h3>${esc(spec.title)}</h3><p>${esc(state.age<=9?spec.young:spec.older)}</p><div class="experiment-options">${options.map((o,i)=>`<button type="button" class="experiment-choice ${selected===i?'selected':''}" data-story-experiment="${i}" aria-pressed="${selected===i}"><span aria-hidden="true">${o.icon}</span><b>${esc(state.age<=9?o.young:o.older)}</b></button>`).join('')}</div><div class="experiment-reveal" role="status" aria-live="polite">${selected===null?'可以看看不同角度，也可以直接继续。':esc(spec.options[selected].response)}</div>${sample}${continuation}`;
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-story-next]');if(!b)return;const i=Number(b.dataset.storyNext);storyContinuation[i]=!storyContinuation[i];renderStoryExperiment();document.querySelector('[data-story-next]')?.focus({preventScroll:true})});
app.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&['start','demo'].includes(b.dataset.action)){storyContinuation={};demoStep=0;if(b.dataset.action==='demo')childInterest='未选择'}},true);
const guideData={
 '计划与开始':{tag:'我的小展览',young:['选一个喜欢的主角','准备一张纸和一支笔','画出主角，再决定要不要加一句话'],older:['选择故事与想传达的主题','检查材料与可用时间','先做一个小草稿，再决定是否调整'],icons:['🔎','🖍️','🖼️'],prompt:'如果只有五分钟，你会先完成哪一小步？'},
 '认识与表达':{tag:'心情小地图',young:['选一个接近心情的颜色','画一个小表情或符号','愿意的话，和信任的人说一说'],older:['写出事情与自己的感受','想想自己需要什么','决定要不要与谁分享'],icons:['🎨','💛','💬'],prompt:'什么表达方式让你更自在？'},
 '换个角度':{tag:'事实与可能',young:['找到故事里发生的事','想一个还不知道的事','决定要不要找人一起确认'],older:['分开事实与自己的猜测','提出另一种可能','在安全时选择是否确认'],icons:['👀','🔎','🧭'],prompt:'新信息出现后，哪些想法可以保留或调整？'},
 '表达与沟通':{tag:'一句话练习',young:['想想自己想说什么','练一句“我希望……”','想一想要不要请人陪'],older:['描述发生的事情和感受','说出明确的请求','准备听听对方，也保护自己的边界'],icons:['💛','💬','🤝'],prompt:'哪句话既能表达需要，也能留出对方回应的空间？'},
 '遇阻与调整':{tag:'遇阻小地图',young:['指出卡住的地方','选示范、休息或求助','愿意的话，再试一个小动作'],older:['找到卡住的具体步骤','比较不同帮助和时间','选择尝试、调整或暂时暂停'],icons:['🔎','🪜','🌱'],prompt:'目前哪些条件可以改变，哪些需要别人帮助？'}
};
function renderStepGuide(){
 const target=document.querySelector('.result .plan-days'),data=guideData[state.goal];if(!target||!data||demoPersonalizedPractice()?.deferred)return;
 let box=document.querySelector('#step-guide');if(!box){box=document.createElement('section');box.id='step-guide';box.className='step-guide no-print';target.before(box)}
 const steps=state.age<=9?data.young:data.older;demoStep=Math.max(0,Math.min(2,demoStep));
 box.innerHTML=`<div class="guide-top"><div><span class="guide-eyebrow">✦ 小鹤的示范桌 · ${esc(data.tag)}</span><h2>${state.age<=9?'一起看看怎么开始':'打开一张步骤卡'}</h2><p>先看示范，再决定是否尝试。点卡片可以切换，不会记录为已完成。</p></div><span class="guide-mascot" aria-hidden="true">🕊️</span></div><div class="guide-themes" aria-label="更换示例主题">${Object.entries(interestThemes).map(([key,t])=>`<button type="button" class="guide-theme ${childInterest===key?'selected':''}" data-interest="${esc(key)}" aria-pressed="${childInterest===key}">${t.icon} ${esc(key)}</button>`).join('')}</div><div class="guide-content"><div class="guide-step-list">${steps.map((s,i)=>`<button type="button" class="guide-step ${demoStep===i?'selected':''}" data-guide-step="${i}" aria-pressed="${demoStep===i}"><span>${data.icons[i]}</span><span><small>第 ${i+1} 张</small><b>${esc(s)}</b></span></button>`).join('')}</div><div class="guide-preview">${state.goal==='计划与开始'?examplePoster():`<div class="example-symbol" aria-hidden="true">${data.icons[demoStep]}</div><div class="example-label">示范卡 · ${esc(data.tag)}</div>`}<div class="guide-message"><b>第 ${demoStep+1} 张 · ${esc(steps[demoStep])}</b><p>${state.age<=9?'可以指一指、画一画，或者请信任的人陪你。':esc(data.prompt)}</p></div></div></div><p class="hint">示例由预设内容组成，不代表现实中已经练习；可以换主题、换方法或暂停。</p>`;
}
const previousPlanGuide=plan;
plan=function(){previousPlanGuide();renderStepGuide()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-guide-step]');if(!b)return;demoStep=Number(b.dataset.guideStep);renderStepGuide();document.querySelector(`[data-guide-step="${demoStep}"]`)?.focus({preventScroll:true})});

// 国学体验与自由记录仅供孩子自己回看，不参与推荐或推断。
let labDrafts={};
function currentLab(){return labDrafts[state.goal]||(labDrafts[state.goal]={mode:'story',note:''})}
function renderWisdomLab(){
 const toolbar=document.querySelector('.result .toolbar'),classic=classics[state.goal],c=cases[state.goal];if(!toolbar||!classic||!c||demoPersonalizedPractice()?.deferred)return;
 let section=document.querySelector('#wisdom-lab');if(!section){section=document.createElement('section');section.id='wisdom-lab';section.className='wisdom-lab no-print';toolbar.before(section)}
 const draft=currentLab(),modes=[['story','📖','看故事'],['read','📜','读一句'],['try','🖐️','试一试'],['reflect','🌿','想一想']];
 const content={story:{title:'先走进一个故事',text:c.story+' '+c.change},read:{title:classic.text+' · '+classic.source,text:classic.meaning+' 这是本活动的一种解释，欢迎一起讨论。'},try:{title:'把想法变成一小步',text:classic.action+' 也可以调整或暂不尝试。'},reflect:{title:'留一个问题给自己',text:classic.question+' 不必找到标准答案。'}}[draft.mode];
 section.innerHTML=`<div class="lab-heading"><span class="guide-eyebrow">国学体验坊 · 由你选择</span><h2>让一句话，走进生活</h2><p>选你喜欢的方式，想换就换；每一页都可以先不做。</p></div><div class="lab-tabs">${modes.map(([key,icon,label])=>`<button type="button" class="lab-tab ${draft.mode===key?'selected':''}" data-lab-mode="${key}" aria-pressed="${draft.mode===key}"><span>${icon}</span>${label}</button>`).join('')}</div><div class="lab-page"><span>✦ ${draft.mode==='story'?'故事里的变化':draft.mode==='read'?'一起读经典':draft.mode==='try'?'可选小行动':'我的小发现'}</span><h3>${esc(content.title)}</h3><p>${esc(content.text)}</p></div><label for="lab-note">${state.age<=9?'想留下什么？写一个词也可以':'有什么新发现，或想换一种办法？'} <small>可选</small></label><textarea id="lab-note" maxlength="120" placeholder="可留空；演示时只写虚构内容。">${esc(draft.note)}</textarea><p class="hint">文字只在本页显示，不参与自动推荐或模拟报告；不是现实实践证明。经典解释及先生理念转译需要教研确认。</p>`;
}
const previousPlanLab=plan;
plan=function(){previousPlanLab();renderWisdomLab()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-lab-mode]');if(!b)return;const note=document.querySelector('#lab-note');if(note)currentLab().note=note.value;currentLab().mode=b.dataset.labMode;renderWisdomLab();document.querySelector(`[data-lab-mode="${currentLab().mode}"]`)?.focus({preventScroll:true})});
document.addEventListener('input',e=>{if(e.target.id==='lab-note'&&state.goal)currentLab().note=e.target.value});
const previousReviewLab=review;
review=function(){previousReviewLab();const summary=document.querySelector('.child-summary'),draft=labDrafts[state.goal];if(!summary||!draft)return;const box=document.createElement('div');box.className='child-discovery';box.innerHTML=`<b>我的国学小发现</b><p>${esc(draft.note||'还没有留下文字，以后愿意时再写。')}</p><small>这是自己留下的想法，不代表已经在生活中实践；不会用于自动推荐。</small>`;summary.append(box)};
app.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&['start','demo'].includes(b.dataset.action))labDrafts={}},true);

// 8—9 岁的可选书院探险：拖放与绘画只保存在当前页面，不进入测评或报告。
let quest={stage:0,cards:{},drawing:'',stroke:false,storyChoice:null};let questBridgePending=null,questBridgeSession=null;
const questCards=[{id:'saw',label:'同学没有先问，就拿了彩笔',bucket:'fact'},{id:'guess',label:'他一定是故意的',bucket:'guess'},{id:'unknown',label:'他为什么这样做',bucket:'unknown'}];
const questStoryChoices=[{label:'我想说：下次请先问我',response:'小安说出了自己的需要。同学回答：“好，我下次先问。”小安也可以决定这次是否愿意借。'},{label:'我想请老师陪我说',response:'老师陪小安一起说清楚，小安不用一个人面对。接下来要不要借，还是由小安决定。'},{label:'我想先休息，等一等',response:'小安先让自己安静一会儿；准备好以后，可以再决定是否说出自己的想法，也可以请人陪。'}];
function questFeedback(){const wrong=questCards.filter(c=>quest.cards[c.id]&&quest.cards[c.id]!==('fact'===c.bucket?'fact':'guess'));if(wrong.length)return '可以再想想：“'+wrong[0].label+'”是故事明确告诉我们的，还是暂时不确定？';return Object.keys(quest.cards).length?'你可以慢慢整理；不知道原因时，先保留疑问也很好。':'线索不计分。先看发生的事，再看看还有什么不知道。'}
function questMarkup(){
 const stage=quest.stage,steps=['相遇','发现','画一画','故事变化','带走发现'];
 let content='';
 if(stage===0)content=`<div class="q-scene-intro"><div class="q-seal" role="img" aria-label="书院里小鹤与孩子一起画画的绘本插画"><span>书院来信 · 01</span></div><div><span class="q-kicker">第一站 · 小鹤的来信</span><h2>彩笔去哪儿了？</h2><p>小安想画一只纸鹤，发现同学没有先问，就拿自己的彩笔用了。小安有点不舒服，也还不知道发生了什么。</p><div class="q-speech"><b>小鹤说</b> “先别急，我们一起看看，再想一想怎么说。”</div><button type="button" class="q-listen" data-quest="listen">🔊 听一听故事</button><p class="q-voice-hint" role="status">使用设备自带朗读声音；也可以直接阅读。</p><p class="q-soft">这是一个想象故事，可以随时退出，也可以请信任的大人陪你。</p></div></div>`;
 if(stage===1){const unplaced=questCards.filter(x=>!quest.cards[x.id]);content=`<div class="q-stagehead"><span class="q-kicker">第二站 · 小小观察家</span><h2>把线索送回它的家</h2><p>拖动线索到篮子里；也可以用每张卡片下的按钮。你可以随时改一改。</p></div><div class="q-board"><div class="q-source"><h3>线索小纸条</h3><div class="q-card-stack">${unplaced.length?unplaced.map(q=>`<div class="q-token" tabindex="0" data-q-token="${q.id}"><span aria-hidden="true">✦</span> ${esc(q.label)}</div><div class="q-access">放进： <button data-q-place="${q.id}:fact">看见的事</button><button data-q-place="${q.id}:guess">想法或未知</button></div>`).join(''):'<p>小纸条都找到位置啦！还可以点卡片拿回来。</p>'}</div></div><div class="q-baskets"><div class="q-basket" data-q-bucket="fact"><span>👀</span><h3>看见的事</h3><p>故事里明确说过的</p>${questCards.filter(x=>quest.cards[x.id]==='fact').map(x=>`<button class="q-in-basket" data-q-return="${x.id}">${esc(x.label)} ↶</button>`).join('')}</div><div class="q-basket" data-q-bucket="guess"><span>💭</span><h3>想法或未知</h3><p>还需要了解的</p>${questCards.filter(x=>quest.cards[x.id]==='guess').map(x=>`<button class="q-in-basket" data-q-return="${x.id}">${esc(x.label)} ↶</button>`).join('')}</div></div></div><p class="q-feedback" role="status">${esc(questFeedback())}</p>`}
 if(stage===2)content=`<div class="q-stagehead"><span class="q-kicker">第三站 · 小小创作室</span><h2>画出你想说的话</h2><p>如果愿意，在纸上画一个表情或符号，想想你希望别人怎么做。不想画可以直接继续。</p></div><div class="q-studio"><div class="q-paper"><canvas id="quest-canvas" width="900" height="420" aria-label="故事画板，可以使用鼠标或触屏绘画"></canvas></div><div class="q-tools"><span>🖌️ 小小画师</span><p>没有画对画错。你画的内容只保留在当前页面。</p><button data-quest="clear">清空画板</button><div class="q-quote"><b>“己所不欲，勿施于人”</b><small>《论语·颜渊》</small><p>试着照顾自己的感受，也想想怎样尊重别人。这是本活动的一种解释。</p></div></div></div>`;
 if(stage===3)content=`<div class="q-stagehead"><span class="q-kicker">第四站 · 故事有了新消息</span><h2>原来，彩笔还有个小秘密</h2><p>同学说：“我以为这是大家一起用的彩笔。”小安还是希望别人先问一问。</p></div><div class="q-story-change"><div class="q-story-bubble"><span>小鹤悄悄问</span><p>知道了新消息，小安可以怎样照顾自己的感受？</p><small>你可以选一种，也可以不选直接继续。</small></div><div class="q-story-choices">${questStoryChoices.map((choice,i)=>`<button type="button" data-q-story="${i}" aria-pressed="${quest.storyChoice===i}"><span>${['💬','🤝','🍃'][i]}</span>${esc(choice.label)}</button>`).join('')}</div>${quest.storyChoice===null?'<p class="q-story-response" role="status">每一种办法都可以慢慢想。</p>':`<p class="q-story-response" role="status"><b>故事接着发生了：</b>${esc(questStoryChoices[quest.storyChoice].response)}</p>`}</div><p class="q-soft">这是想象故事。现实里别人的回应可能不同；你的感受和边界也值得被尊重。</p>`;
 if(stage===4)content=`<div class="q-finish"><span class="q-star">✦</span><span class="q-kicker">小小旅程 · 带走一个想法</span><h2>你有自己的办法。</h2><p>遇到类似的事情时，你可以先看看发生了什么，也给还不知道的部分留一点空间。</p><div class="q-finish-cards"><div><span>👀</span><b>先看看</b><p>故事里的事实是什么？</p></div><div><span>💛</span><b>再想想</b><p>自己的感受和需要是什么？</p></div><div><span>🌱</span><b>选一小步</b><p>愿意时，可以说一句请求，也可以找人陪。</p></div></div><div class="q-memory"><b>你的探险记录</b><p>${Object.keys(quest.cards).length?`你整理了 ${Object.keys(quest.cards).length} 张线索：${esc(questCards.filter(c=>quest.cards[c.id]).map(c=>c.label).join("、"))}。`:'你暂时没有整理线索，也可以以后再看。'}</p><p>${quest.storyChoice===null?'故事变化后，你暂时没有选择做法。':`故事变化后，你选择：${esc(questStoryChoices[quest.storyChoice].label)}。`}</p><p>${quest.drawing?'你在故事画板留下了画。':'你还没有在故事画板留下画。'}</p>${quest.drawing?`<img class="q-memory-art" src="${quest.drawing}" alt="你在故事中画的作品">`:''}<small>这些是故事中的操作，不作为测评或现实实践记录。</small><label class="q-carry"><input type="checkbox" id="q-carry">把线索数量、故事选择和是否画画带到这次成长卡里（可选）</label></div><p class="q-soft">这是一段虚构故事，不代表现实里已经实践。多维、知行等儿童化设计仍需先生与教研确认。</p></div>`;
 return `<div class="q-backdrop" data-quest="close"></div><section class="quest" role="dialog" aria-modal="true" aria-label="小鹤书院探险"><header class="q-header"><div><span class="q-mark">鹤</span><b>小鹤书院</b><small>一次可以慢慢走的探险</small></div><button data-quest="close" aria-label="关闭探险">✕</button></header><div class="q-progress">${steps.map((s,i)=>`<span class="${i===stage?'current':i<stage?'passed':''}"><i>${i+1}</i>${s}</span>`).join('<b></b>')}</div><div class="q-body">${content}</div><footer class="q-footer"><button class="q-back" data-quest="back">${stage?'← 上一站':'暂时离开'}</button><div>${stage===4?'<button class="q-secondary" data-quest="again">再玩一次</button><button class="q-primary" data-quest="to-setup">开始我的成长之旅 →</button>':`<button class="q-primary" data-quest="next">${stage===0?'展开来信':stage===1?'去画一画':stage===2?'看看新消息':'看看我的发现'} →</button>`}</div></footer></section>`;
}
function questRender(){let root=document.querySelector('#quest-root');if(!root){root=document.createElement('div');root.id='quest-root';document.body.append(root)}root.innerHTML=questMarkup();document.body.classList.add('quest-open');if(quest.stage===2)questDrawing();if(quest.stage===1)questDrag();}
document.addEventListener('click',e=>{const b=e.target.closest('[data-q-story]');if(!b)return;const index=Number(b.dataset.qStory);if(!Number.isInteger(index)||!questStoryChoices[index])return;quest.storyChoice=index;questRender()});
function questDrawing(){const canvas=document.querySelector('#quest-canvas'),ctx=canvas.getContext('2d');ctx.lineWidth=5;ctx.lineCap='round';ctx.strokeStyle='#35685b';if(quest.drawing){const image=new Image();image.onload=()=>ctx.drawImage(image,0,0);image.src=quest.drawing}let painting=false;function coords(e){const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height]}canvas.addEventListener('pointerdown',e=>{painting=true;canvas.setPointerCapture(e.pointerId);let [x,y]=coords(e);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+.1,y+.1);ctx.stroke()});canvas.addEventListener('pointermove',e=>{if(!painting)return;let [x,y]=coords(e);ctx.lineTo(x,y);ctx.stroke()});canvas.addEventListener('pointerup',()=>{painting=false;quest.drawing=canvas.toDataURL()});canvas.addEventListener('pointercancel',()=>{painting=false;quest.drawing=canvas.toDataURL()})}
function questDrag(){document.querySelectorAll('[data-q-token]').forEach(token=>{let moved=false,startX=0,startY=0;token.addEventListener('pointerdown',e=>{e.preventDefault();moved=false;startX=e.clientX;startY=e.clientY;token.setPointerCapture(e.pointerId);token.classList.add('dragging')});token.addEventListener('pointermove',e=>{if(!token.hasPointerCapture(e.pointerId))return;e.preventDefault();moved=true;token.style.transform=`translate(${e.clientX-startX}px,${e.clientY-startY}px)`});token.addEventListener('pointerup',e=>{if(!moved){token.classList.remove('dragging');return}token.style.pointerEvents='none';const bucket=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-q-bucket]');token.style.pointerEvents='';token.style.transform='';token.classList.remove('dragging');if(bucket){quest.cards[token.dataset.qToken]=bucket.dataset.qBucket;questRender()}});token.addEventListener('pointercancel',()=>{token.style.transform='';token.classList.remove('dragging')});token.addEventListener('dragstart',e=>e.preventDefault())})}
document.addEventListener('click',e=>{let b=e.target.closest('[data-quest],[data-q-place],[data-q-return]');if(!b)return;if(b.dataset.qPlace){let [id,bucket]=b.dataset.qPlace.split(':');quest.cards[id]=bucket;questRender();return}if(b.dataset.qReturn){delete quest.cards[b.dataset.qReturn];questRender();return}switch(b.dataset.quest){case 'open':questBridgePending=null;quest={stage:0,cards:{},drawing:'',stroke:false,storyChoice:null};questRender();break;case 'listen':{const hint=document.querySelector('.q-voice-hint');if(!('speechSynthesis' in window)){if(hint)hint.textContent='这台设备暂不支持朗读，你可以直接阅读或请大人陪你读。';break}speechSynthesis.cancel();const speech=new SpeechSynthesisUtterance('小安想画一只纸鹤，发现同学没有先问，就拿自己的彩笔用了。小安有点不舒服，也还不知道发生了什么。先别急，我们一起看看，再想一想怎么说。');speech.lang='zh-CN';speech.rate=.88;speech.onerror=()=>{if(hint)hint.textContent='朗读暂时不可用，可以直接阅读或请大人陪你读。'};speechSynthesis.speak(speech);if(hint)hint.textContent='正在使用设备自带声音朗读。';break}case 'close':if('speechSynthesis' in window)speechSynthesis.cancel();document.querySelector('#quest-root')?.remove();document.body.classList.remove('quest-open');break;case 'back':if(quest.stage){quest.stage--;questRender()}else{document.querySelector('#quest-root')?.remove();document.body.classList.remove('quest-open')}break;case 'next':if('speechSynthesis' in window)speechSynthesis.cancel();quest.stage=Math.min(4,quest.stage+1);questRender();break;case 'clear':quest.drawing='';questRender();break;case 'again':quest={stage:0,cards:{},drawing:'',stroke:false,storyChoice:null};questRender();break;case 'to-setup':questBridgePending=document.querySelector('#q-carry')?.checked?{count:Object.keys(quest.cards).length,drew:!!quest.drawing,storyChoice:quest.storyChoice}:null;document.querySelector('#quest-root')?.remove();document.body.classList.remove('quest-open');go('setup');break}});
const oldHomeQuest=home;
home=function(){oldHomeQuest();const actions=document.querySelector('.adventure-home .actions');if(!actions)return;const b=document.createElement('button');b.type='button';b.className='quest-entry';b.dataset.quest='open';b.innerHTML='<span>✦</span><span><b>先玩一段书院探险</b><small>拖一拖 · 画一画 · 想一想</small></span><i>↗</i>';actions.before(b)};
render();

// 只有孩子主动勾选，才将故事操作摘要显示在本次成长卡；不进入评分或 AI 请求。
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.action==='start'){questBridgeSession=questBridgePending;questBridgePending=null}else if(b.dataset.action==='demo'||b.dataset.action==='home'){questBridgeSession=null;questBridgePending=null}},true);
const reviewBeforeQuestBridge=review;
review=function(){reviewBeforeQuestBridge();const summary=document.querySelector('.child-summary');if(!summary||!questBridgeSession)return;const box=document.createElement('div');box.className='child-discovery quest-bridge';box.innerHTML=`<b>我带来的书院故事</b><p>我在虚构故事里整理了 ${questBridgeSession.count} 张线索；${questBridgeSession.drew?'在画板留了画':'没有在画板留画'}。</p><p>${questBridgeSession.storyChoice===null?'故事变化后暂时没有选择做法。':'故事变化后，我选择：'+esc(questStoryChoices[questBridgeSession.storyChoice].label)+'。'}</p><small>这是自选带入的故事操作，不参与推荐或模型分析，也不代表现实实践。</small>`;summary.append(box)};

// 三方共同观察：仅虚构案例，资料来源分开；不会自动推断儿童能力。
let sharedObservation={child:'',parent:'',teacher:''}, observationExpanded=false;
function sharedObservationText(){return [['孩子自己的话',sharedObservation.child],['家长观察',sharedObservation.parent],['老师观察',sharedObservation.teacher]].filter(([,v])=>v.trim()).map(([k,v])=>`${k}（未核实）：${v.trim()}`).join('\n')}
function renderSharedObservation(editable=true){
 const rows=[['child','孩子怎么说','例如：我想先看看怎么做。'],['parent','家长看见了什么','例如：周末准备材料时，看过示范后开始。'],['teacher','老师看见了什么','例如：小组活动中，有步骤卡时愿意试第一步。']];
 return `<div class="observation-intro"><span>✦ 一起看得更完整</span><h2>同一件事，听听不同声音</h2><p>可以只填一项，也可以留空。写具体情境、实际发生的事及提供的帮助；演示请用虚构内容。</p></div><div class="observation-rows">${rows.map(([key,label,placeholder])=>editable?`<div class="observation-row"><label for="shared-${key}">${esc(label)}</label><textarea id="shared-${key}" data-shared="${key}" maxlength="220" placeholder="${esc(placeholder)}">${esc(sharedObservation[key])}</textarea></div>`:`<div class="observation-row"><b>${esc(label)}</b><p>${esc(sharedObservation[key]||'未填写')}</p></div>`).join('')}</div><p class="hint">不同人看到的可能不同；内容未经核实。免密模拟不理解这些文字、不改变推荐。仅在真实 AI 生成时另行勾选才发送，不包括绘画。</p>`;
}
const resultBeforeShared=result;
result=function(){resultBeforeShared();const header=document.querySelector('.result h1'),target=document.querySelector('.result .toolbar');if(!header||!target)return;
 const insight=document.createElement('div');insight.className='discovery-hero';insight.innerHTML=`<span class="discovery-sigil">知</span><div><small>小鹤的成长地图</small><b>${state.age<=9?'选一个你想探索的小方向':'选择一个想继续探索的方向'}</b><p>故事是线索，真正适合的支持，需要你和信任的大人一起商量。</p></div>`;header.insertAdjacentElement('afterend',insight);
 const details=document.createElement('details');details.className='shared-observation';details.open=observationExpanded;details.innerHTML=`<summary>孩子、家长和老师的观察 <span>可选 · 一起核对</span></summary><div class="shared-inner">${renderSharedObservation(true)}</div>`;target.before(details);
};
const reviewBeforeShared=review;
review=function(){reviewBeforeShared();const target=document.querySelector('.adult-report-body');if(!target)return;const section=document.createElement('section');section.className='box shared-review';section.innerHTML=renderSharedObservation(false);target.prepend(section)};
document.addEventListener('input',e=>{const el=e.target;if(!el.dataset?.shared)return;const key=el.dataset.shared;if(!Object.hasOwn(sharedObservation,key))return;sharedObservation[key]=el.value;const hadPlan=!!aiPlan;aiPlan='';if(hadPlan)planStatusNote='补充观察已更改；如需报告，请重新生成。'});
document.addEventListener('toggle',e=>{if(e.target?.classList?.contains('shared-observation'))observationExpanded=e.target.open},true);
app.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&['start','demo','home'].includes(b.dataset.action)){sharedObservation={child:'',parent:'',teacher:''};observationExpanded=false}},true);
