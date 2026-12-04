/**
 * Sky G8 Physics Unit 3 (Electricity L1-L24) Exam Rush Hall — Full Interactive Engine
 * Tabs:
 *   1. L1-L24 Eight Core Physics Cheatsheets & Formula Reference
 *   2. L1-L24 Workbook, PPT & Homework Booklet Practice (155 bilingual questions)
 *   3. Two 45-Minute Full Mock Papers (Paper A 40m / Paper B 45m) + Auto-Grading + Weak-Topic Diagnosis + @media print A4 Blank / Answer Key
 */
(function () {
  'use strict';

  let globalLang = 'bilingual'; // 'bilingual' | 'en'
  let currentFilter = 'all';
  let activePaperId = 'paperA';
  let quizTimerId = null;
  let quizRemainingSec = 45 * 60;
  let quizRunning = false;

  const paperStates = {
    paperA: { mcq: {}, text: {}, selfScore: {}, submitted: false },
    paperB: { mcq: {}, text: {}, selfScore: {}, submitted: false }
  };

  function getPhysData() {
    return Array.isArray(window.PHYSICS_U3_DATA) ? window.PHYSICS_U3_DATA : [];
  }

  function getCurrentPaper() {
    const map = window.PHYS_MOCK_PAPERS || {};
    return map[activePaperId] || map.paperA || null;
  }

  function getState() {
    if (!paperStates[activePaperId]) {
      paperStates[activePaperId] = { mcq: {}, text: {}, selfScore: {}, submitted: false };
    }
    return paperStates[activePaperId];
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatMultiline(str) {
    return escapeHtml(str).replace(/\n/g, '<br>');
  }

  window.switchPhysTab = function (tabId) {
    const order = ['cheatsheet', 'practice', 'quiz'];
    document.querySelectorAll('.nav-tabs .tab-btn').forEach((b, i) => b.classList.toggle('active', order[i] === tabId));
    document.querySelectorAll('.tab-pane').forEach((p) => p.classList.toggle('active', p.id === 'pane-' + tabId));
  };

  window.togglePhysLang = function () {
    globalLang = globalLang === 'bilingual' ? 'en' : 'bilingual';
    document.documentElement.lang = globalLang === 'en' ? 'en' : 'zh-CN';
    const txt = document.getElementById('txt-lang');
    const btn = document.getElementById('btn-lang');
    if (txt) txt.textContent = globalLang === 'bilingual' ? 'EN / 中文' : 'English Only';
    if (btn) btn.classList.toggle('active', globalLang === 'en');
    renderPracticeList();
    renderMockPaper();
  };

  window.toggleConceptCard = function (headerEl) {
    const item = headerEl.closest('.concept-item');
    if (item) item.classList.toggle('open');
  };

  // ==================== TAB 2: 155 QUESTIONS PRACTICE ====================
  window.setPhysFilter = function (f, btn) {
    currentFilter = f;
    document.querySelectorAll('#phys-filter-bar .filter-btn').forEach((b) => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderPracticeList();
  };

  window.checkPhysMcq = function (qid, chosen, correct) {
    const wrap = document.getElementById('p-opts-' + qid);
    if (wrap) {
      wrap.querySelectorAll('.opt-btn').forEach((b) => {
        b.disabled = true;
        if (b.dataset.letter === correct) b.classList.add('correct');
        else if (b.dataset.letter === chosen) b.classList.add('wrong');
      });
    }
    const fb = document.getElementById('p-fb-' + qid);
    if (fb) {
      fb.style.display = 'block';
      const st = fb.querySelector('.fb-status');
      if (st) {
        const ok = chosen === correct;
        st.textContent = ok ? `✅ 回答正确！(${correct})` : `❌ 回答错误，正确答案是 ${correct}`;
        st.style.color = ok ? 'var(--success)' : 'var(--danger)';
      }
    }
  };

  window.togglePhysReveal = function (id) {
    const el = document.getElementById(id);
    if (el) el.style.display = el.style.display === 'block' ? 'none' : 'block';
  };

  function matchLessonFilter(q, filterKey) {
    const u = String(q.workbook_unit || '');
    if (filterKey === 'all') return true;
    if (filterKey === 'l1_6') return ['Lesson 1', 'Lesson 2', 'Lesson 3', 'Lesson 4', 'Lesson 5', 'Lesson 6'].includes(u);
    if (filterKey === 'l7_10') return ['Lesson 7', 'Lesson 8', 'Lesson 9', 'Lesson 10'].includes(u);
    if (filterKey === 'l11_13') return ['Lesson 11', 'Lesson 12', 'Lesson 13'].includes(u);
    if (filterKey === 'l15_16') return ['Lesson 15', 'Lesson 16'].includes(u);
    if (filterKey === 'l17_20') return ['Lesson 17', 'Lesson 18', 'Lesson 19', 'Lesson 20'].includes(u);
    if (filterKey === 'l21') return u === 'Lesson 21';
    if (filterKey === 'l22_23') return ['Lesson 22', 'Lesson 23'].includes(u);
    if (filterKey === 'hw') return q.source_tag === 'homework_booklet';
    if (filterKey === 'structured') return q.game_type === 'structured';
    return true;
  }

  function renderPracticeList() {
    const container = document.getElementById('phys-list-container');
    if (!container) return;
    const all = getPhysData();
    const list = all.filter((q) => matchLessonFilter(q, currentFilter));

    const lbl = document.getElementById('phys-count-label');
    if (lbl) lbl.textContent = `当前显示 ${list.length} / ${all.length} 道 L1–L24 官方练习册与作业册原题`;

    const isEn = globalLang === 'en';
    container.innerHTML = list.map((q) => {
      const kws = Array.isArray(q.examiner_keywords)
        ? `<div class="keywords-wrap"><span class="kw-label">🔑 得分关键词：</span>${q.examiner_keywords.map((k) => `<span class="kw-tag">${escapeHtml(k)}</span>`).join('')}</div>`
        : '';
      if (q.game_type === 'mcq') {
        const optsHtml = (q.options || []).map((o) => `
          <button class="opt-btn" data-letter="${o.letter}" onclick="checkPhysMcq('${q.id}', '${o.letter}', '${q.correct_letter}')">
            <span class="opt-letter">${o.letter}</span>
            <span class="opt-text">
              <span class="opt-text-en">${escapeHtml(o.text_en)}</span>
              ${!isEn && o.text_cn ? `<span class="opt-text-cn">${escapeHtml(o.text_cn)}</span>` : ''}
            </span>
          </button>
        `).join('');
        return `
          <article class="q-card">
            <div class="q-card-top">
              <div class="q-badges">
                <span class="badge-pill pill-blue">${escapeHtml(q.workbook_unit)}</span>
                <span class="badge-pill pill-purple">${escapeHtml(q.task_code)}</span>
                <span class="q-id-tag">${escapeHtml(q.id)}</span>
              </div>
            </div>
            <div class="q-prompt-en">${formatMultiline(q.stem_en || q.prompt_en)}</div>
            ${!isEn && q.stem_cn ? `<div class="q-prompt-cn">${formatMultiline(q.stem_cn)}</div>` : ''}
            <div class="options-grid" id="p-opts-${q.id}">${optsHtml}</div>
            <div class="feedback-box" id="p-fb-${q.id}">
              <div class="fb-status"></div>
              <div class="fb-concept">
                <strong>💡 物理原理解析：</strong>${escapeHtml(q.rationale_en)}
                ${!isEn && q.rationale_cn ? `<div class="cn-sub">${escapeHtml(q.rationale_cn)}</div>` : ''}
              </div>
              ${kws}
              <div class="fb-citation">📖 出处：${escapeHtml(q.citation_textbook)}</div>
            </div>
          </article>
        `;
      }
      const msHtml = (q.mark_scheme || []).map((m, i) => `<div class="ms-point"><strong>P${i + 1}:</strong> ${escapeHtml(m)}</div>`).join('');
      return `
        <article class="q-card structured-card">
          <div class="q-card-top">
            <div class="q-badges">
              <span class="badge-pill pill-amber">✍️ 计算 / 结构化大题</span>
              <span class="badge-pill pill-blue">${escapeHtml(q.workbook_unit)}</span>
              ${q.marks ? `<span class="badge-mark">[${q.marks} marks]</span>` : ''}
              <span class="q-id-tag">${escapeHtml(q.id)}</span>
            </div>
          </div>
          <div class="q-prompt-en">${formatMultiline(q.prompt_en)}</div>
          ${!isEn && q.prompt_cn ? `<div class="q-prompt-cn">${formatMultiline(q.prompt_cn)}</div>` : ''}
          <textarea class="theory-textarea" placeholder="在此写出公式、单位换算过程或简答要点..."></textarea>
          <div class="q-card-footer">
            <button class="btn-reveal" onclick="togglePhysReveal('p-ms-${q.id}')">🔍 显示标准答案与采分点</button>
            <span class="fb-citation">📖 ${escapeHtml(q.citation_textbook)}</span>
          </div>
          <div class="mark-scheme-box" id="p-ms-${q.id}">
            <div class="fb-concept">
              <strong>✅ 参考答案：</strong><br>${formatMultiline(q.answer_en)}
              ${!isEn && q.answer_cn ? `<div class="cn-sub">${formatMultiline(q.answer_cn)}</div>` : ''}
            </div>
            ${msHtml}
            ${kws}
          </div>
        </article>
      `;
    }).join('');
  }

  // ==================== TAB 3: PAPER A (40M) & PAPER B (45M) 45-MIN MOCK EXAMS ====================
  window.switchPhysPaper = function (paperId) {
    if (!window.PHYS_MOCK_PAPERS || !window.PHYS_MOCK_PAPERS[paperId]) return;
    stopQuizTimer();
    activePaperId = paperId;
    const paper = getCurrentPaper();
    quizRemainingSec = (paper ? paper.durationMin : 45) * 60;
    updateTimerDisplay();

    const btnA = document.getElementById('btn-paper-A');
    const btnB = document.getElementById('btn-paper-B');
    if (btnA) btnA.classList.toggle('active', paperId === 'paperA');
    if (btnB) btnB.classList.toggle('active', paperId === 'paperB');

    renderMockPaper();
    const st = getState();
    const box = document.getElementById('phys-diag-box');
    if (st.submitted) {
      renderQuizDiagnosis();
    } else if (box) {
      box.style.display = 'none';
    }
  };

  function updateTimerDisplay() {
    const el = document.getElementById('phys-timer-digits');
    if (!el) return;
    const m = Math.floor(quizRemainingSec / 60);
    const s = quizRemainingSec % 60;
    el.textContent = `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
    el.style.color = quizRemainingSec <= 300 ? '#ef4444' : '#f8fafc';
  }

  function stopQuizTimer() {
    if (quizTimerId) { clearInterval(quizTimerId); quizTimerId = null; }
    quizRunning = false;
    const b = document.getElementById('btn-phys-timer');
    if (b) b.textContent = '▶ 开始 45 分钟计时';
  }

  window.togglePhysTimer = function () {
    const b = document.getElementById('btn-phys-timer');
    if (quizRunning) { stopQuizTimer(); return; }
    quizRunning = true;
    if (b) b.textContent = '⏸ 暂停计时';
    quizTimerId = setInterval(() => {
      quizRemainingSec--;
      updateTimerDisplay();
      if (quizRemainingSec <= 0) {
        stopQuizTimer();
        alert('⏰ 45 分钟模拟考时间到！系统将自动核分并生成薄弱考点诊断。');
        window.submitPhysQuiz();
      }
    }, 1000);
  };

  window.resetPhysTimer = function () {
    stopQuizTimer();
    const paper = getCurrentPaper();
    quizRemainingSec = (paper ? paper.durationMin : 45) * 60;
    updateTimerDisplay();
  };

  window.recordPhysMcq = function (qid, letter) { getState().mcq[qid] = letter; };
  window.recordPhysText = function (qid, val) { getState().text[qid] = val; };
  window.recordPhysSelfScore = function (qid, sc, btn) {
    const st = getState();
    st.selfScore[qid] = sc;
    if (btn && btn.parentElement) {
      btn.parentElement.querySelectorAll('.score-btn').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
    }
    if (st.submitted) renderQuizDiagnosis();
  };

  function renderMockPaper() {
    const sheet = document.getElementById('phys-quiz-sheet');
    const paper = getCurrentPaper();
    if (!sheet || !paper) return;
    const st = getState();
    const isEn = globalLang === 'en';

    const p1Marks = paper.part1_mcq.reduce((s, q) => s + q.marks, 0);
    const p2Marks = paper.part2_calc.reduce((s, q) => s + q.marks, 0);
    const p3Marks = paper.part3_theory.reduce((s, q) => s + q.marks, 0);

    const p1Html = paper.part1_mcq.map((q, i) => {
      const chosen = st.mcq[q.id] || '';
      const opts = q.options.map((o) => {
        let cls = '';
        if (st.submitted) {
          if (o.letter === q.correct) cls = 'correct';
          else if (chosen === o.letter) cls = 'wrong';
        }
        return `
          <label class="mock-opt ${cls}">
            <input type="radio" name="pq_${q.id}" value="${o.letter}" ${chosen === o.letter ? 'checked' : ''} onchange="recordPhysMcq('${q.id}', '${o.letter}')">
            <span><strong>${o.letter}.</strong> ${escapeHtml(o.en)} ${!isEn ? `<span class="cn-inline">(${escapeHtml(o.cn)})</span>` : ''}</span>
          </label>
        `;
      }).join('');
      return `
        <div class="paper-q-item">
          <div class="paper-q-head"><strong>Q${i + 1}.</strong> <span class="q-topic-chip">${escapeHtml(q.topic)}</span><span class="q-marks-chip">[${q.marks} mark]</span></div>
          <div class="paper-q-en">${formatMultiline(q.prompt_en)}</div>
          ${!isEn ? `<div class="paper-q-cn">${formatMultiline(q.prompt_cn)}</div>` : ''}
          <div class="mock-opts-list">${opts}</div>
          <div class="answer-key-block" style="display:${st.submitted ? 'block' : 'none'};">
            <strong>✅ Answer: ${q.correct}</strong> — ${escapeHtml(q.explain_en)}
            ${!isEn ? `<div class="cn-sub">${escapeHtml(q.explain_cn)}</div>` : ''}
            <div class="fb-citation">📖 ${escapeHtml(q.citation)}</div>
          </div>
        </div>
      `;
    }).join('');

    function renderOpen(list, startIdx) {
      return list.map((q, idx) => {
        const val = st.text[q.id] || '';
        const sc = st.selfScore[q.id];
        const btns = Array.from({ length: q.marks + 1 }, (_, s) => `<button type="button" class="score-btn ${sc === s ? 'selected' : ''}" onclick="recordPhysSelfScore('${q.id}', ${s}, this)">${s}分</button>`).join('');
        const ms = q.mark_scheme.map((m, mi) => `<div class="ms-point"><strong>P${mi + 1}:</strong> ${escapeHtml(m)}</div>`).join('');
        return `
          <div class="paper-q-item">
            <div class="paper-q-head"><strong>Q${startIdx + idx}.</strong> <span class="q-topic-chip">${escapeHtml(q.topic)}</span><span class="q-marks-chip">[${q.marks} marks]</span></div>
            <div class="paper-q-en">${formatMultiline(q.prompt_en)}</div>
            ${!isEn ? `<div class="paper-q-cn">${formatMultiline(q.prompt_cn)}</div>` : ''}
            <textarea class="theory-textarea no-print-input" placeholder="在此手打作答（打印空白卷时自动转为横线作答区）..." oninput="recordPhysText('${q.id}', this.value)">${escapeHtml(val)}</textarea>
            <div class="print-writing-lines" aria-hidden="true"><div class="w-line"></div><div class="w-line"></div><div class="w-line"></div>${q.marks >= 4 ? '<div class="w-line"></div><div class="w-line"></div>' : ''}</div>
            <div class="answer-key-block" style="display:${st.submitted ? 'block' : 'none'};">
              <div><strong>✅ Model Answer:</strong><br>${formatMultiline(q.model_answer)}</div>
              <div style="margin-top:0.45rem;"><strong>🎯 Mark Scheme:</strong>${ms}</div>
              <div class="self-score-bar no-print"><span>对照采分点自评：</span>${btns}</div>
              <div class="fb-citation">📖 ${escapeHtml(q.citation)}</div>
            </div>
          </div>
        `;
      }).join('');
    }

    const p2Html = renderOpen(paper.part2_calc, paper.part1_mcq.length + 1);
    const p3Html = renderOpen(paper.part3_theory, paper.part1_mcq.length + paper.part2_calc.length + 1);

    sheet.innerHTML = `
      <div class="print-exam-header">
        <div class="print-exam-brand">Cambridge G8 Physics · Unit 3: Electricity (L1–L24) · ${escapeHtml(paper.code)}</div>
        <h2 class="paper-title">${escapeHtml(paper.title_cn)}</h2>
        <div class="paper-subtitle">${escapeHtml(paper.title_en)}${!isEn && paper.subtitle_cn ? ' · ' + escapeHtml(paper.subtitle_cn) : ''}</div>
        <div class="print-student-meta">
          <span>Name: ________________________</span>
          <span>Date: _______________</span>
          <span>Time: ${paper.durationMin} mins</span>
          <span>Score: ______ / ${paper.totalMarks}</span>
        </div>
      </div>
      <section class="paper-section"><h3 class="paper-sec-title">Part 1 · Multiple Choice Questions (${p1Marks} Marks)</h3>${p1Html}</section>
      <section class="paper-section"><h3 class="paper-sec-title">Part 2 · Quantitative Calculations &amp; Circuit Equations (${p2Marks} Marks)</h3>${p2Html}</section>
      <section class="paper-section"><h3 class="paper-sec-title">Part 3 · Structured Explanations &amp; System Design (${p3Marks} Marks)</h3>${p3Html}</section>
    `;
  }

  function renderQuizDiagnosis() {
    const box = document.getElementById('phys-diag-box');
    const paper = getCurrentPaper();
    if (!box || !paper) return;
    const st = getState();

    const topicMap = {};
    const addTopic = (t, got, max) => {
      if (!topicMap[t]) topicMap[t] = { got: 0, max: 0 };
      topicMap[t].got += got;
      topicMap[t].max += max;
    };

    let p1 = 0;
    const p1Max = paper.part1_mcq.reduce((s, q) => s + q.marks, 0);
    paper.part1_mcq.forEach((q) => {
      const ok = st.mcq[q.id] === q.correct ? q.marks : 0;
      p1 += ok;
      addTopic(q.topic, ok, q.marks);
    });

    const open = [...paper.part2_calc, ...paper.part3_theory];
    let openGot = 0, rated = 0;
    open.forEach((q) => {
      if (st.selfScore[q.id] !== undefined) {
        rated++;
        openGot += st.selfScore[q.id];
        addTopic(q.topic, st.selfScore[q.id], q.marks);
      }
    });

    const total = p1 + openGot;
    const pct = Math.round((total / paper.totalMarks) * 100);
    const weakTopics = Object.entries(topicMap)
      .filter(([, v]) => v.max > 0 && (v.got / v.max) < 0.7)
      .map(([k, v]) => `<span class="badge-pill pill-amber" style="margin-right:4px;">${escapeHtml(k)} (${v.got}/${v.max})</span>`)
      .join('');

    box.style.display = 'block';
    box.innerHTML = `
      <div class="diag-header">
        <div>
          <h3>📊 ${escapeHtml(paper.code)} 自动核分与薄弱点诊断</h3>
          <div class="diag-sub">Part 1 选择题自动判分 ${p1}/${p1Max}；Part 2 &amp; Part 3 主观题已自评 ${rated}/${open.length} 题（点击下方分数按钮实时更新总分）</div>
          ${weakTopics ? `<div style="margin-top:0.5rem;font-size:0.82rem;">⚠️ 建议回看薄弱考点：${weakTopics}</div>` : '<div style="margin-top:0.5rem;font-size:0.82rem;color:#6ee7b7;">🎉 已评题目全部达标（≥ 70%）！</div>'}
        </div>
        <div class="diag-total-score">${total} / ${paper.totalMarks} <span>(${pct}%)</span></div>
      </div>
    `;
  }

  window.submitPhysQuiz = function () {
    stopQuizTimer();
    getState().submitted = true;
    renderMockPaper();
    renderQuizDiagnosis();
    const box = document.getElementById('phys-diag-box');
    if (box) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  window.printPhysPaper = function (mode) {
    document.body.classList.remove('print-blank-paper', 'print-answer-key');
    document.body.classList.add(mode === 'answers' ? 'print-answer-key' : 'print-blank-paper');
    window.print();
    setTimeout(() => { document.body.classList.remove('print-blank-paper', 'print-answer-key'); }, 800);
  };

  window.addEventListener('DOMContentLoaded', () => {
    renderPracticeList();
    renderMockPaper();
    updateTimerDisplay();
  });
})();
