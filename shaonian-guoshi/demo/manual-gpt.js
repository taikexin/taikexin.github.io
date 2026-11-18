'use strict';
// 人工交接：不访问桌面账户或浏览器会话，也不自动发送资料。
let manualDraft = '';
const originalPlanPanel = planPanel;
planPanel = function () {
  originalPlanPanel();
  const body = document.querySelector('.ai-panel-body');
  if (!body) return;
  const section = document.createElement('div');
  section.className = 'manual-bridge';
  section.innerHTML = '<div><span>另一种体验方式</span><strong>使用已登录的 ChatGPT</strong><p>由成人复制虚构案例，在 ChatGPT 中生成，再手动带回草案。不是自动连接，也不是实时对话。</p></div><button class="btn secondary" type="button" data-manual="open">打开手动交接 →</button>';
  body.prepend(section);
};
function manualPrompt() {
  return `请作为儿童教育设计助手，为一名 ${state.age} 岁的虚构孩子设计可供成人审核的成长支持草案。\n以下是情境中的选择，不代表现实表现，不能据此诊断或给孩子贴标签。请使用儿童能理解的语言，分清已知、待核实与可以尝试的一小步。结合东方智慧中多角度观察和知行相伴的启发，但不要把本设计说成南柏先生已确认的理论。尊重孩子的感受、暂停和求助选择；出现安全或伤害线索时优先建议寻求可信赖的成年人帮助。\n孩子选择的方向：${state.goal || '尚未选择'}\n情境记录：\n${evidence(false).slice(0,3200)}\n请分别给出：1. 故事中已知的信息和仍需核实的问题；2. 两个适龄、可跳过的开放问题；3. 三次可选练习，含孩子自己做和请人陪两种方式；4. 一则标明出处的适龄经典联系及解释；5. 给家长和老师的支持建议。请明确指出尚未证明真实效果。`;
}
function manualPanel() {
  aiView = 'manual';
  const prompt = manualPrompt();
  showPanel('与 ChatGPT 手动交接', `<div class="manual-intro"><span>成人操作 · 虚构案例</span><h3>把故事交给 GPT，再带回成长建议</h3><p>网站不会自动读取你电脑上的 ChatGPT。请先检查并复制下面的内容，在已登录的 ChatGPT 中粘贴；将回复复制回这里，经过成人核对后再展示给孩子。</p></div><label class="ai-check"><input type="checkbox" id="manual-consent"> 我已检查下面只有虚构内容，并理解会在 ChatGPT 中手动发送。</label><div class="field"><label for="manual-prompt">第一步 · 检查并复制案例</label><textarea id="manual-prompt" rows="8" readonly>${aiEsc(prompt)}</textarea><p class="hint">包含年龄、固定情境选择及孩子选择的方向；不包含姓名、绘画、自由填写和成人补充。复制后仍请检查。</p></div><div class="row"><button class="btn secondary" type="button" data-manual="copy">复制给 ChatGPT</button><a class="btn" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">打开 ChatGPT ↗</a></div><div class="field"><label for="manual-reply">第二步 · 粘贴 GPT 的回复</label><textarea id="manual-reply" rows="8" maxlength="12000" placeholder="粘贴后请先由成人检查内容，再保存为本次草案。">${aiEsc(manualDraft)}</textarea></div><div class="ai-error" id="manual-status" role="status"></div><div class="row"><button class="btn secondary" type="button" data-manual="back">返回</button><button class="btn" type="button" data-manual="save">保存草案到成长报告</button></div><p class="hint">这是人工粘贴的快照，不会随选择自动更新；信息只保存在当前网页，刷新会清除。不是诊断，也不代表已经实践。</p>`);
}
document.addEventListener('click', async function (event) {
  const button = event.target.closest('[data-manual]');
  if (!button) return;
  const action = button.dataset.manual;
  if (action === 'open') { manualPanel(); return; }
  if (action === 'back') { planPanel(); return; }
  const status = document.querySelector('#manual-status');
  if (!document.querySelector('#manual-consent')?.checked) { status.textContent = '请先检查案例并勾选确认。'; return; }
  if (action === 'copy') {
    const input = document.querySelector('#manual-prompt');
    try { await navigator.clipboard.writeText(input.value); status.textContent = '已复制。请切换到 ChatGPT 粘贴发送。'; }
    catch (_) { input.focus(); input.select(); status.textContent = '请按 Ctrl+C 复制选中的文字。'; }
  }
  if (action === 'save') {
    const text = document.querySelector('#manual-reply').value.trim();
    if (!text) { status.textContent = '请先粘贴并检查 ChatGPT 的回复。'; return; }
    manualDraft = text;
    closePanel();
    if (state.page === 'review') render();
    else {
      const toolbar = document.querySelector('.result .toolbar');
      if (toolbar) {
        const note = document.createElement('p');
        note.className = 'manual-saved-note';
        note.setAttribute('role', 'status');
        note.textContent = '手动草案已保存在本页，继续到“回看与复盘”即可查看。';
        toolbar.before(note);
      }
    }
  }
});
const reviewBeforeManual = review;
review = function () {
  reviewBeforeManual();
  if (!manualDraft) return;
  const toolbar = document.querySelector('.result .toolbar');
  if (!toolbar) return;
  const box = document.createElement('section');
  box.className = 'manual-report box';
  box.innerHTML = `<span class="pill">人工粘贴的 ChatGPT 草案 · 待成人审核</span><h2>共同核对的成长建议</h2><p class="hint">这是手动保存时的快照；如果情境选择或实践状态后来改变，请重新生成并检查。</p><div class="ai-plan-text">${aiEsc(manualDraft)}</div><button type="button" class="btn secondary" data-manual-clear>移除这份草案</button>`;
  toolbar.before(box);
};
document.addEventListener('click', function (event) {
  if (event.target.closest('[data-manual-clear]')) { manualDraft = ''; render(); }
});
document.querySelector('#restart').addEventListener('click', function () { manualDraft = ''; });
app.addEventListener('click', function (event) {
  const action = event.target.closest('button')?.dataset.action;
  if (action === 'start' || action === 'demo') manualDraft = '';
}, true);
