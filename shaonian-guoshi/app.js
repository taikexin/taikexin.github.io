'use strict';
const ages=[
 {tag:'FOUNDATION / 6—7 YEARS',title:'从故事和好奇心开始。',desc:'以听、看、说和动手游戏建立亲近感，让孩子在大人的陪伴下感受经典与生活。',left:['怎样认识','图画 · 故事 · 表达','通过简短情境与观察，留意孩子喜欢什么、愿意怎样表达。'],right:['怎样陪伴','亲子共读 · 游戏体验','用动作、图画和游戏建立安全感；这一阶段仍为预留设计。']},
 {tag:'01 / GROWING WITH STORIES',title:'先从身边的小事，<br>找到一小步。',desc:'以短故事、图画和具体选择进入情境；可以请大人读题，也可以不回答。',left:['怎样认识','简单情境 · 具体选择','用朋友、作品与家庭中的小故事，了解孩子当下的感受与想法。'],right:['怎样陪伴','短步骤 · 可视化支持','选择画一画、看步骤卡，或在信任的大人陪伴下尝试。']},
 {tag:'02 / LEARNING TO THINK',title:'多想一个可能，<br>自己做一个选择。',desc:'在生活故事里比较不同条件，表达理由，练习带着问题观察与调整。',left:['怎样认识','比较情境 · 说出理由','观察孩子怎样区分事实与猜想，考虑自己与他人的需要。'],right:['怎样陪伴','讨论 · 小实践 · 回看','孩子自己商量目标，在安全情境中尝试，也能随时暂停与求助。']},
 {tag:'NEXT / 13—18 YEARS',title:'把问题带向更广阔的世界。',desc:'从个人成长走向关系、责任与社会议题，练习有依据地思考和行动。',left:['怎样认识','复杂情境 · 观点交流','鼓励探索多种观点，提出问题，并讨论选择可能带来的影响。'],right:['怎样陪伴','专题探索 · 项目实践','借助经典研读、对话和实践项目深入思考；这一阶段仍为预留设计。']}
];
const list=document.querySelector('.age-tabs'),panel=document.querySelector('#age-panel');
const productViews=[
 {no:'01 / STORY EXPLORATION',head:'每一次好奇，\n都是成长的开始。',text:'走进小鹤书院，从彩笔、朋友和一张画开始；拖一拖、画一画，让孩子在生活故事里发现自己的想法。',tags:['绘本故事','动手探索','自主选择'],note:'演示为免密模拟；儿童可跳过或选择需要的帮助。'},
 {no:'02 / MULTI-PERSPECTIVE',head:'一件事，\n可以有许多种看法。',text:'从事实、感受、条件与变化展开探究，再结合孩子、家长和老师的观察，一起核对哪些还需要了解。',tags:['生活情境','多方观察','共同核对'],note:'故事选择是线索，不等于真实行为，也不用于诊断。'},
 {no:'03 / PRACTICE',head:'把一句智慧，\n变成愿意尝试的一步。',text:'读一句经典，联系眼前的小事；孩子选择看示范、画一画、请人陪，或先暂停，找到适合自己的方式。',tags:['经典与生活','可选小练习','支持与暂停'],note:'当前训练由预设规则提供，经典解释与先生理念待审核。'},
 {no:'04 / GROWTH JOURNAL',head:'记录每一次发现，\n也给成长留出时间。',text:'区分故事中的选择、仍待核实的信息和现实中的实践，让孩子与大人一起决定要不要调整下一步。',tags:['成长卡','真实实践','一起回看'],note:'演示报告为规则草案，具体支持需要孩子与成人共同确认。'}
];
document.querySelectorAll('[data-product]').forEach(button=>button.addEventListener('click',()=>{
 const i=Number(button.dataset.product),v=productViews[i];
 document.querySelectorAll('[data-product]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 document.querySelector('#product-no').textContent=v.no;
 document.querySelector('#product-head').replaceChildren(...v.head.split('\n').flatMap((line,j)=>j?[document.createElement('br'),document.createTextNode(line)]:[document.createTextNode(line)]));
 document.querySelector('#product-text').textContent=v.text;
 document.querySelector('#product-tags').replaceChildren(...v.tags.map(t=>{const e=document.createElement('span');e.textContent=t;return e}));
 document.querySelector('#product-note').textContent=v.note;
}));
function showAge(index,focus=false){
 const a=ages[index], tabs=[...list.querySelectorAll('[data-age]')];
 tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1});
 panel.setAttribute('aria-labelledby','tab-'+index);
 panel.innerHTML=`<span class="age-kicker">${a.tag}</span><h3>${a.title}</h3><p>${a.desc}</p><div class="age-columns">${[a.left,a.right].map(x=>`<div><span>${x[0]}</span><strong>${x[1]}</strong><p>${x[2]}</p></div>`).join('')}</div>`;
 if(focus)tabs[index].focus();
}
list.addEventListener('click',e=>{const button=e.target.closest('[data-age]');if(button)showAge(Number(button.dataset.age),true)});
list.addEventListener('keydown',e=>{const tabs=[...list.querySelectorAll('[data-age]')],current=tabs.findIndex(x=>x.getAttribute('aria-selected')==='true');let next;if(e.key==='ArrowDown'||e.key==='ArrowRight')next=(current+1)%tabs.length;else if(e.key==='ArrowUp'||e.key==='ArrowLeft')next=(current+tabs.length-1)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();showAge(next,true)});

// 本机运行服务时连接交互服务；发布静态站点使用相对入口。
document.querySelectorAll(".experience-link").forEach(link => { link.href = "demo/index.html"; });

const bridgeIdeas=[
 {kicker:'从多维思考出发',heading:'一件事，\n不止一种眼光。',text:'面对同学没有回应的招呼，孩子先分清事实与猜测，再看看自己的感受、他人可能和新的变化。',source:'思想线索：多维与变化',experience:'体验方式：故事探究'},
 {kicker:'从知行相伴出发',heading:'把一句经典，\n变成愿意尝试的一步。',text:'从“学而时习之”出发，孩子可以看示范、选一小步，也可以暂停或请信任的人陪伴。',source:'思想线索：知与行',experience:'体验方式：经典与小练习'},
 {kicker:'从少年成长出发',heading:'看见成长的多面，\n也看见每个孩子。',text:'围绕正心、志向、格局、责任、能力，结合故事和多方观察，寻找值得共同核对的支持方向。',source:'项目语言：五个领域',experience:'体验方式：成长观察与核对'}
];
document.querySelectorAll('[data-bridge]').forEach(button=>button.addEventListener('click',()=>{
 const index=Number(button.dataset.bridge),item=bridgeIdeas[index];
 document.querySelectorAll('[data-bridge]').forEach(b=>{const on=b===button;b.classList.toggle('is-active',on);b.setAttribute('aria-pressed',String(on))});
 document.querySelector('#bridge-number').textContent=`0${index+1} / 03`;
 document.querySelector('#bridge-kicker').textContent=item.kicker;
 const heading=document.querySelector('#bridge-heading');heading.replaceChildren(...item.heading.split('\n').flatMap((line,i)=>i?[document.createElement('br'),document.createTextNode(line)]:[document.createTextNode(line)]));
 document.querySelector('#bridge-text').textContent=item.text;
 document.querySelector('#bridge-source').textContent=item.source;
 document.querySelector('#bridge-experience').textContent=item.experience;
}));
