'use strict';
// 供虚构案例展示的儿童化活动，并非先生认可的理论或测评量表。
function newWisdom(goal=null){return {goal,step:0,answers:Array(5).fill(null),action:null,saved:false}}
let wisdomState=newWisdom(),wisdomDrafts={};
const wisdomEscape=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wisdomFacts={
 '认识与表达':['小安做了画，朋友说“还可以”。','朋友一定不喜欢这幅画。'],
 '换个角度':['小安打了招呼，同学没有回应。','同学一定讨厌小安。'],
 '计划与开始':['小安想做海报，桌上有纸和笔。','小安一定做不好海报。'],
 '表达与沟通':['同学没有先问，拿走了小安的彩笔。','同学一定故意不尊重小安。'],
 '遇阻与调整':['小安折纸时，第三步试了两次。','小安永远学不会折纸。']
};
const wisdomAlternatives={
 '认识与表达':['朋友也许还没来得及认真看。','小安可能希望有人多听听自己的想法。'],
 '换个角度':['同学也许没有听见。','同学可能正着急去做别的事。'],
 '计划与开始':['可以先选故事，也可以先看示范。','也许请人一起拆分步骤会有帮助。'],
 '表达与沟通':['同学也许误以为彩笔是共用的。','小安可以表达感受，也可以请老师陪同。'],
 '遇阻与调整':['也许示范或更清楚的折线会有帮助。','也可以先休息，或者请人一起看。']
};
function currentWisdomSteps(){
 const goal=wisdomState.goal||state.goal||'换个角度',c=cases[goal],facts=wisdomFacts[goal],alternatives=wisdomAlternatives[goal];
 return [
  {lens:'看事实 · 正知',story:c.story,q:'故事里说了什么？',qOlder:'先区分事实和推测：故事中明确发生了什么？',opts:[facts[0],facts[1],'我不确定，想再听一遍。','这一步先跳过。']},
  {lens:'看自己 · 正心',story:c.story,q:'如果是你，你想先做什么？',qOlder:'如果是你，你可能有什么感受或需要？',opts:['我想先看看自己的感受。','我想先静一静，暂时不说。','我想请信任的人陪我想。','我有别的想法，或者先跳过。']},
  {lens:'看条件 · 多维',story:'同一件事，可以有不同的想法和办法。',q:'还有什么可能或办法？',qOlder:'换个方向看，有什么可能、条件或可以借助的支持？',opts:[alternatives[0],alternatives[1],'我还不知道，可以一起想。','我想先保留自己的想法。']},
  {lens:'看变化 · 易',story:c.change,q:'有了新消息，你想怎么办？',qOlder:'新信息出现后，你会保留还是调整原来的想法？',opts:['我想保留原来的办法。','我想试试另一种办法。','我想请人陪我一起想。','我暂时不决定。']},
  {lens:'自主选择 · 知行',story:'小安可以自己决定，也可以先不行动。',q:'你想选哪一种？',qOlder:'考虑自己的需要和当下条件，你愿意选择什么？',opts:c.choices}
 ];
}
function currentWisdomActions(){const c=cases[wisdomState.goal||state.goal||'换个角度'];return [...c.choices,'暂时不做，和信任的人商量。']}
function wisdomEvidenceForAI(){if(!wisdomState.saved||wisdomState.goal!==state.goal)return '';const c=cases[wisdomState.goal],steps=currentWisdomSteps(),actions=currentWisdomActions();return steps.map((s,i)=>`虚构故事「${c.title}」／${s.lens}：${wisdomState.answers[i]===null?'未记录':s.opts[wisdomState.answers[i]]}（情境选择，非现实行为）`).join('\n')+'\n孩子先前在故事中选择的行动：'+(wisdomState.action===null?'未选择':actions[wisdomState.action])+'；故事选择不代表现实实践。'}
function wisdomClose(){document.querySelector('#wisdom-overlay')?.remove();document.body.classList.remove('ai-open')}
function wisdomRender(){
 document.querySelector('#wisdom-overlay')?.remove();const w=document.createElement('div'),st=wisdomState.step,c=cases[wisdomState.goal],classic=classics[wisdomState.goal];w.id='wisdom-overlay';
 const inner=st<5?(()=>{const q=currentWisdomSteps()[st],selected=wisdomState.answers[st];return `<div class="wisdom-journey" aria-label="五步探究进度">${['👀','💛','🔎','🍃','🧭'].map((icon,i)=>`<span class="wisdom-step ${i===st?'active':i<st?'done':''}" aria-label="第 ${i+1} 步${i===st?'，当前':''}">${icon}</span>`).join('')}</div><p class="eyebrow">${wisdomEscape(c.title)} · ${wisdomEscape(q.lens)}　${st+1} / 5</p><h2>${wisdomEscape(state.age<=9?q.q:q.qOlder)}</h2><div class="scenario">${wisdomEscape(q.story)}</div><div class="choices">${q.opts.map((v,i)=>`<button class="choice ${selected===i?'selected':''}" data-wisdom="answer" data-value="${i}" aria-pressed="${selected===i}">${wisdomEscape(v)}</button>`).join('')}</div>${selected===null?'':`<div class="wisdom-reaction" role="status">✨ 已记下你的想法；你可以改一改，再继续。</div>`}<p class="hint">这是故事体验，可以选择不确定、求助或暂不回答；不对孩子打分。</p><div class="row"><button class="btn secondary" data-wisdom="back">← 上一步</button><button class="btn" data-wisdom="next" ${selected===null?'disabled':''}>继续 →</button></div>`})():`<div class="wisdom-finale">✦ <span>你的选择由你来定</span></div><p class="eyebrow">知行练习 · 从想法到行动</p><h2>选一件愿意尝试的小事</h2><p class="muted">一起读：${wisdomEscape(classic.text)}（${wisdomEscape(classic.source)}）。${wisdomEscape(classic.meaning)} 这是本活动的儿童化解释，供讨论。</p><div class="choices">${currentWisdomActions().map((v,i)=>`<button class="choice ${wisdomState.action===i?'selected':''}" data-wisdom="action" data-value="${i}" aria-pressed="${wisdomState.action===i}">${wisdomEscape(v)}</button>`).join('')}</div><p class="hint">只代表愿意尝试，不代表现实中已经完成；也可以不行动或求助。</p><div class="row"><button class="btn secondary" data-wisdom="back">← 上一步</button><button class="btn" data-wisdom="save" ${wisdomState.action===null?'disabled':''}>保存观察与行动</button></div>`;
 w.innerHTML=`<div class="ai-shade" data-wisdom="close"></div><section class="ai-panel wisdom-panel" role="dialog" aria-modal="true" aria-label="多维智慧探究"><div class="ai-panel-head"><div><span class="ai-kicker">少年国士 · 思与行</span><h2>一件事，换几种眼光</h2></div><button class="text-btn ai-close" data-wisdom="close" aria-label="关闭">✕</button></div><div class="ai-panel-body">${inner}</div></section>`;document.body.append(w);document.body.classList.add('ai-open');
}
function wisdomCard(){const target=document.querySelector('.result .toolbar');if(!target||document.getElementById('wisdom-card'))return;const card=document.createElement('section');card.id='wisdom-card';card.className='box wisdom-card';const active=wisdomState.saved&&wisdomState.goal===state.goal,c=cases[state.goal];let rows=active?`<p><b>故事：</b>${wisdomEscape(c.title)}</p><ul class="list">${currentWisdomSteps().map((s,i)=>`<li><b>${wisdomEscape(s.lens)}：</b>${wisdomEscape(s.opts[wisdomState.answers[i]])}</li>`).join('')}</ul><p><b>先前故事里选择：</b>${wisdomEscape(currentWisdomActions()[wisdomState.action])} <span class="hint">（当时的故事选择；现实实践以人工记录为准，现在可以改变或暂停）</span></p>`:`<p>围绕“${wisdomEscape(c.title)}”，看看事实、自己、条件、变化和自己的选择，再决定是否尝试。</p>`;card.innerHTML=`<span class="pill">先生理念的儿童化转译 · 待确认</span><h2>一件事，换几种眼光</h2>${rows}<p class="hint">多维与变化受先生公开论述启发；五步名称是本原型设计，不是先生确认的体系。情境选择不是人格判断。</p><button class="btn secondary no-print" data-wisdom="open">${active?'重新查看与修改':'开始多维探究'} →</button>`;target.before(card)}
const wisdomOriginalResult=result,wisdomOriginalReview=review;
result=function(){wisdomOriginalResult();wisdomCard()};review=function(){wisdomOriginalReview();wisdomCard()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-wisdom]');if(!b)return;const op=b.dataset.wisdom;
 if(op==='open'){if(wisdomState.goal!==state.goal)wisdomState=wisdomDrafts[state.goal]||newWisdom(state.goal);wisdomState.step=0;wisdomRender();return}if(op==='close'){wisdomClose();return}
 if(op==='answer'){wisdomState.answers[wisdomState.step]=Number(b.dataset.value);wisdomState.saved=false;wisdomRender();return}
 if(op==='action'){const v=Number(b.dataset.value);if(wisdomState.action!==v&&typeof inquiry!=='undefined'&&inquiry.choice===null)state.days=[false,false,false];wisdomState.action=v;wisdomState.saved=false;wisdomRender();return}
 if(op==='back'){if(wisdomState.step===0)wisdomClose();else{wisdomState.step--;wisdomRender()}return}
 if(op==='next'){if(wisdomState.answers[wisdomState.step]!==null){wisdomState.step++;wisdomRender()}return}
 if(op==='save'){if(wisdomState.action===null)return;wisdomState.saved=true;wisdomDrafts[wisdomState.goal]=wisdomState;wisdomClose();render();return}
});
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(['start','demo'].includes(b.dataset.action)){wisdomState=newWisdom();wisdomDrafts={}}else if(b.dataset.goal&&b.dataset.goal!==state.goal){if(wisdomState.goal)wisdomDrafts[wisdomState.goal]=wisdomState;wisdomState=wisdomDrafts[b.dataset.goal]||newWisdom(b.dataset.goal)}},true);
document.querySelector('#restart').addEventListener('click',()=>{if(!state.answers.some(x=>x!==null)){wisdomState=newWisdom();wisdomDrafts={}}});
