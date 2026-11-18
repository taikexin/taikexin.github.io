'use strict';
// 本文件的文字由当前对话预先设计；运行时只用关键词和固定模板，不接入大模型。
const samplePaths={
 '认识与表达':{ids:[0,1],idea:'先看见感受，再选择自己愿意的表达方式。',tasks:['选一件小事，从开心、失望、紧张或自己的词中选出一个接近的感受。','跟信任的人说一句“我感觉……我希望……”，也可以先写下来。','回顾哪种表达更舒服，下次需要别人怎么支持。'],parent:'先听孩子说完，询问“你希望我陪你听，还是一起想办法？”'},
 '换个角度':{ids:[4,5],idea:'分开事实与猜测，尝试从另一个方向观察。',tasks:['读一个同伴故事，找出已经知道和还不知道的事。','想一个除了第一反应以外的可能，可以请老师一起想。','在安全的真实情境中选择是否询问，再看看事情有没有变化。'],parent:'先接住孩子的感受，不急着说“你想错了”。'},
 '计划与开始':{ids:[3,8],idea:'把想做的事变成可以开始的一小步。',tasks:['孩子选一件愿意做的小事，画出或写下第一步。','用步骤卡或成人示范开始第一步，必要时允许休息。','回顾第一步是否太难、时间是否合适，再调整。'],parent:'和孩子商量开始时间，用“你想先做哪一步？”代替反复催促。'},
 '表达与沟通':{ids:[6,7],idea:'表达自己的感受和请求，也给对方说话的机会。',tasks:['从故事中找出“我感觉”和“我希望”。','在安全的小场景练习一句请求；也可以先请老师陪同。','回顾对方怎样回应，保留或调整自己的表达。'],parent:'给孩子说完的时间，尊重他合理表达不同意见的权利。'},
 '遇阻与调整':{ids:[9],idea:'卡住时可以暂停、拆分、看示范或求助。',tasks:['选一件喜欢的小任务，先指出自己准备做的第一步。','遇到困难时，自选看示范、拆小、休息或求助的一种支持。','回顾哪种帮助有用，决定是否在另一个任务中再试。'],parent:'询问“你希望我陪你看看，还是想先自己试？”'}
};
function simulateChat(message){
 const text=String(message).split('\n\n[以下是')[0];
 if(/自杀|自残|不想活|想死|割腕|跳楼|性侵|虐待|家暴|杀人/.test(text))return '听起来你可能遇到了很难受或不安全的事。请先远离眼前的危险，尽快联系一位让你感到安全、可信赖的成年人，例如老师或亲友；如果危险正在发生，请让身边安全的成年人联系当地紧急服务。你不需要在这里讲出姓名、地址或其他隐私。';
 if(/作业|海报|拖延|开始|不会|难题|太难|做错/.test(text))return '听起来，这件事让你有点不知从哪里开始。我们不用一下子做完，可以先选一个很小的步骤；如果想要帮助，也可以请老师或家人陪你看看。你觉得第一步可能是什么？';
 if(/同学|朋友|排斥|不理|讨厌|吵架/.test(text))return '遇到这样的事，难过是可以理解的。我们先分开看看：哪些是已经发生的事，哪些是我们还不确定的想法？你愿意说说，最让你在意的是哪一部分吗？';
 if(/生气|难过|烦|伤心|心情/.test(text))return '谢谢你愿意说出来。先有情绪并没有关系，你可以给自己一点时间，也可以找信任的人陪你。你更希望我先听你说，还是陪你想一个小办法？';
 if(/国学|孔子|经典|多维|先生/.test(text))return '我们可以用一个小故事来练习：同一件事，先看看自己的感受，再看看别人可能知道什么，最后想一想自己能做的一小步。这是对多维思考的儿童化演示，还需要老师和先生进一步确认。';
 return '我愿意陪你一起想一想。先不用急着找标准答案，你可以从最近发生的一件小事讲起：当时你最在意什么？';
}
function simulatePlan(){
 const goal=state.goal, spec=samplePaths[goal]||samplePaths['换个角度'];
 const facts=spec.ids.map(i=>{const a=state.answers[i],q=questionForAge(i);return a!==null&&a!==-1?'“'+q.title+'”选择了“'+q.options[a][0]+'”':null}).filter(Boolean);
 const observed=facts.length?facts.join('；'):'当前没有与这一目标直接对应的题目记录，先与孩子和老师进一步了解。';
 const personalized=typeof demoPersonalizedPractice==='function'?demoPersonalizedPractice():null;
 const taskLines=(personalized?personalized.tasks:spec.tasks).map((v,i)=>(personalized?.deferred?['现在','以后','再决定'][i]:'第 '+(i+1)+' 次')+'：'+v).join('\n')+(personalized&&personalized.conflict?'\n\n请一起确认：'+personalized.conflict:'');
 const multidimensional=typeof wisdomEvidenceForAI==='function'?wisdomEvidenceForAI():'';
 const classic=classics[goal];
 const followup={
 '计划与开始':['做海报时，你想从哪一小步开始？','如果卡住，你想怎样告诉信任的人？'],
 '表达与沟通':['你希望同学下次怎样做？','说这句话之前，你希望谁陪着你？'],
 '认识与表达':['你想用什么词或图画表示心情？','如果不想说，你希望别人怎样陪你？'],
 '换个角度':['故事里哪件事是你确定的？','还有什么是我们暂时不知道的？'],
 '遇阻与调整':['哪一小步让你觉得卡住了？','你想休息、看示范，还是找人陪？']
 }[goal]||['你想先聊哪件事？','你希望得到什么帮助？'];
 const practiceStatus=typeof practiceRecord==='undefined'?'尚未实践':practiceRecord.status;
 return `【模拟演示｜预先编排的规则与模板，并非实时 AI 生成】\n\n一、观察依据\n${observed}\n${multidimensional?'\n多维情境记录：\n'+multidimensional+'\n':''}${personalized?'\n本次选择（仅作为偏好线索）：'+personalized.evidence+'\n':''}这些仅是故事情境中的选择，不能据此判断孩子在现实中的表现，也不能作为诊断。\n当前实践状态（人工选择）：${practiceStatus}。该状态未经系统核实；实践记录的自由文字未用于生成方案。\n\n二、共同目标\n孩子选择“${goal}”。${spec.idea}\n\n三、${personalized?.deferred?'暂停与后续选择（不计时，不要求完成）':'可选的小练习（时间由孩子与大人商量，可调整、暂停或求助）'}\n${taskLines}\n${personalized?'\n依据：根据'+personalized.source+'匹配预设的第一步；自由填写和现实实践记录不参与自动理解。':''}\n四、成人支持\n家长：${personalized?.deferred?'尊重孩子的选择，可以问是否需要陪伴，不催促回答或开始。':spec.parent}\n老师：记录具体情境和给予的帮助，询问孩子是否愿意继续，不以一次结果给孩子贴标签。\n\n五、复盘\n${personalized?.deferred?'现在无需回答；如果以后愿意，可以聊聊需要什么帮助。':practiceStatus==='已尝试（人工记录）'?'如果愿意，可以结合人工记录聊聊发生了什么、需要什么帮助和是否调整；记录未经核实。':'如果以后尝试了，可以聊聊哪一步容易、需要什么帮助，以及下次是否调整。'}\n\n六、可以继续聊的问题（可跳过）\n${practiceStatus==='暂不尝试'||personalized?.deferred?'现在不必回答；等愿意时再选择要不要继续聊。':followup.map((q,i)=>(i+1)+'. '+q).join('\n')}\n\n七、国学联系\n${classic.text}（${classic.source}）：${classic.meaning} 这是本活动的一种解释，供讨论。参考正心、自省、多维观察和知行结合；儿童化转译需由先生及教研团队确认。`;
}
