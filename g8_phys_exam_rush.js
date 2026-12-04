/**
 * Sky G8 Physics Unit 3 (Electricity L1-L6) Exam Rush Hall — Interactive Engine
 * Tabs:
 *   1. L1-L6 Core Physics Cheatsheets & Q = I t Formula Triangle
 *   2. L1-L6 Workbook, PPT & Homework Booklet Practice (65 bilingual questions)
 *   3. 25-Minute Stage Quiz (30 Marks) + Auto-Grading + @media print A4 Blank / Answer Key
 */
(function () {
  'use strict';

  let globalLang = 'bilingual'; // 'bilingual' | 'en'
  let currentFilter = 'all';
  let quizTimerId = null;
  let quizRemainingSec = 25 * 60;
  let quizRunning = false;
  let quizSubmitted = false;
  const quizState = { mcq: {}, text: {}, selfScore: {} };

  const STAGE_QUIZ = {
    code: 'L1–L6 STAGE QUIZ',
    title_cn: 'G8 物理 Unit 3 · L1–L6 阶段小测（25 分钟 · 30 分）',
    title_en: 'G8 Physics Unit 3 · L1–L6 Stage Assessment (25 min · 30 Marks)',
    durationMin: 25,
    totalMarks: 30,
    part1_mcq: [
      {
        id: 'PQ_M01', topic: 'L1 Static & Electrons', marks: 1, citation: 'PPT Slide 10 & WB p.13',
        prompt_en: 'When a polythene rod is rubbed with a woollen cloth and becomes negatively charged, which particles moved?',
        prompt_cn: '用毛织布摩擦聚乙烯棒使其带负电时，哪种粒子发生了转移？',
        options: [
          { letter: 'A', en: 'Protons moved from the rod to the cloth', cn: '质子从棒转移到布' },
          { letter: 'B', en: 'Electrons moved from the cloth to the rod', cn: '电子从布转移到棒' },
          { letter: 'C', en: 'Protons moved from the cloth to the rod', cn: '质子从布转移到棒' },
          { letter: 'D', en: 'Neutrons moved from the cloth to the rod', cn: '中子从布转移到棒' }
        ],
        correct: 'B',
        explain_en: 'Only outer electrons transfer by friction; protons stay fixed in atomic nuclei.',
        explain_cn: '摩擦起电只转移核外电子，原子核内质子绝不移动。'
      },
      {
        id: 'PQ_M02', topic: 'L1 Induction', marks: 1, citation: 'PPT Slide 14 & WB p.18',
        prompt_en: 'A negatively charged balloon sticks to a neutral wall because:',
        prompt_cn: '带负电的气球能贴在中性墙面上是因为：',
        options: [
          { letter: 'A', en: 'Protons in the wall move to the surface', cn: '墙内的质子移向墙面' },
          { letter: 'B', en: 'Surface electrons in the wall are repelled inward, inducing a positive surface charge that attracts the balloon', cn: '墙面表层电子被排斥向内退移，表层显感应正电从而吸引气球' },
          { letter: 'C', en: 'The wall becomes negatively charged', cn: '墙面整体带负电' },
          { letter: 'D', en: 'Like charges attract each other', cn: '同种电荷相吸' }
        ],
        correct: 'B',
        explain_en: 'Repelled wall electrons leave an induced positive surface that attracts the negative balloon.',
        explain_cn: '静电感应排斥墙面表层电子，表层显感应正电与负电气球异种相吸。'
      },
      {
        id: 'PQ_M03', topic: 'L2 Electroscope & Safety', marks: 1, citation: 'WB p.21 & p.22',
        prompt_en: 'Why must an aircraft be connected to Earth by a copper cable before refuelling?',
        prompt_cn: '飞机加油前为何必须先用铜线接地？',
        options: [
          { letter: 'A', en: 'To discharge static safely to Earth and prevent a spark igniting fuel vapour', cn: '将静电安全导入大地，防止电火花引燃燃油蒸汽' },
          { letter: 'B', en: 'To charge the fuel positively', cn: '给燃油充正电' },
          { letter: 'C', en: 'To block electrons from leaving the wings', cn: '阻止电子离开机翼' },
          { letter: 'D', en: 'To increase air friction', cn: '增加空气摩擦' }
        ],
        correct: 'A',
        explain_en: 'Earthing safely drains static build-up so no spark can ignite flammable fuel vapour.',
        explain_cn: '接地可安全泄放电荷，防止电火花引发油气爆炸。'
      },
      {
        id: 'PQ_M04', topic: 'L2 Applications', marks: 1, citation: 'WB p.24 (Task 2.2 Q5)',
        prompt_en: 'In a photocopier, shadow regions on the drum stay positively charged. What charge must the toner powder have?',
        prompt_cn: '复印机感光鼓暗影区保持正电，碳粉必须带什么电？',
        options: [
          { letter: 'A', en: 'Positive', cn: '正电' },
          { letter: 'B', en: 'Negative', cn: '负电' },
          { letter: 'C', en: 'Neutral', cn: '中性' },
          { letter: 'D', en: 'Alternating', cn: '交流电' }
        ],
        correct: 'B',
        explain_en: 'Opposite charges attract, so negative toner sticks strictly to positive image regions.',
        explain_cn: '异种电荷相吸，负电碳粉精准吸附在正电成像区。'
      },
      {
        id: 'PQ_M05', topic: 'L3 Conductors & Insulators', marks: 1, citation: 'WB p.29 (Task 3.2)',
        prompt_en: 'Which non-metal (found in pencil leads) is a notable exception that conducts electricity well?',
        prompt_cn: '哪一种常见于铅笔芯的非金属是优良的电导体特例？',
        options: [
          { letter: 'A', en: 'Plastic', cn: '塑料' },
          { letter: 'B', en: 'Glass', cn: '玻璃' },
          { letter: 'C', en: 'Graphite', cn: '石墨' },
          { letter: 'D', en: 'Rubber', cn: '橡胶' }
        ],
        correct: 'C',
        explain_en: 'Graphite (carbon) has delocalised electrons between its layers.',
        explain_cn: '石墨层间含有自由离域电子，是必考导电非金属特例。'
      },
      {
        id: 'PQ_M06', topic: 'L3 Engineering Metals', marks: 1, citation: 'WB p.30 (Task 3.3)',
        prompt_en: 'Silver has higher conductivity than copper (106.4% vs 96.9% IACS), yet household wires use copper because:',
        prompt_cn: '银导电率高于铜，但家用电线仍普遍选用铜是因为：',
        options: [
          { letter: 'A', en: 'Copper is nearly as conductive, far cheaper, more abundant, and resists severe tarnishing', cn: '铜导电率非常接近银，且更便宜、储量多、不易严重氧化发黑' },
          { letter: 'B', en: 'Silver is an insulator', cn: '银是绝缘体' },
          { letter: 'C', en: 'Copper is rarer than silver', cn: '铜比银稀有' },
          { letter: 'D', en: 'Silver cannot carry DC', cn: '银不能导直流电' }
        ],
        correct: 'A',
        explain_en: 'Copper offers the best balance of high conductivity, low cost, and availability.',
        explain_cn: '铜综合性价比最高且不易严重氧化。'
      },
      {
        id: 'PQ_M07', topic: 'L4 Electric Fields', marks: 1, citation: 'PPT Slides 38-41',
        prompt_en: 'Electric field line arrows ALWAYS show the direction of force on which test particle?',
        prompt_cn: '电场线箭头永远表示哪一种试探粒子的受力方向？',
        options: [
          { letter: 'A', en: 'A positive test charge (pointing out of + and into −)', cn: '正试探电荷（正出负入 + → −）' },
          { letter: 'B', en: 'A negative electron (pointing from − to +)', cn: '负电子（从负到正）' },
          { letter: 'C', en: 'A neutral neutron', cn: '中性中子' },
          { letter: 'D', en: 'A magnetic compass needle', cn: '磁针' }
        ],
        correct: 'A',
        explain_en: 'Field lines point radially outward from (+) and inward toward (−): force direction on +q.',
        explain_cn: '电场线方向定义为正试探电荷受力方向（正出负入）。'
      },
      {
        id: 'PQ_M08', topic: 'L4 Field Strength', marks: 1, citation: 'WB p.36 (Task 4.3 Q2-3)',
        prompt_en: 'On a charged irregular metal conductor, where is the electric field strongest and how do the field lines appear there?',
        prompt_cn: '带电不规则金属导体哪处电场最强？该处电场线有何特征？',
        options: [
          { letter: 'A', en: 'At the sharpest point — field lines are closest together', cn: '最尖锐的尖端附近 — 电场线最密集' },
          { letter: 'B', en: 'In the hollow centre — field lines cross each other', cn: '空心中心 — 电场线相交' },
          { letter: 'C', en: 'On the flattest side — field lines are furthest apart', cn: '最平坦处 — 电场线最稀疏' },
          { letter: 'D', en: 'Uniform everywhere', cn: '处处完全均匀' }
        ],
        correct: 'A',
        explain_en: 'Charge crowds at sharp points, making field lines closest together (strongest field).',
        explain_cn: '尖端电荷最密集，电场线间距最近、电场最强。'
      },
      {
        id: 'PQ_M09', topic: 'L5 Current Direction', marks: 1, citation: 'Glossary p.3 & PPT Slide 48',
        prompt_en: 'In a DC metal circuit, which row correctly states the directions of conventional current and electron flow?',
        prompt_cn: '直流金属电路中，传统电流方向与真实电子流向哪一行正确？',
        options: [
          { letter: 'A', en: 'Conventional: + to − | Electrons: − to +', cn: '传统电流：+ → − | 电子流向：− → +' },
          { letter: 'B', en: 'Conventional: − to + | Electrons: + to −', cn: '传统电流：− → + | 电子流向：+ → −' },
          { letter: 'C', en: 'Both flow from + to −', cn: '两者都从 + → −' },
          { letter: 'D', en: 'Both flow from − to +', cn: '两者都从 − → +' }
        ],
        correct: 'A',
        explain_en: 'Conventional current is + → −, whereas negatively charged electrons drift − → +.',
        explain_cn: '传统电流规定正→负，金属中自由电子实际负→正流动。'
      },
      {
        id: 'PQ_M10', topic: 'L5 Q = It Units', marks: 1, citation: 'WB p.41 (Task 5.2 Q1b)',
        prompt_en: 'A current of 3.6 A flows for 1 minute. What total charge passes?',
        prompt_cn: '3.6 A 电流持续流动 1 分钟，通过的总电荷量是多少？',
        options: [
          { letter: 'A', en: '3.6 C', cn: '3.6 C' },
          { letter: 'B', en: '36 C', cn: '36 C' },
          { letter: 'C', en: '216 C', cn: '216 C' },
          { letter: 'D', en: '0.06 C', cn: '0.06 C' }
        ],
        correct: 'C',
        explain_en: 'Convert 1 min = 60 s first! Q = I × t = 3.6 × 60 = 216 C.',
        explain_cn: '必须先将 1 分钟化为 60 秒：Q = 3.6 × 60 = 216 C。'
      }
    ],
    part2_calc: [
      {
        id: 'PQ_C01', topic: 'L5 Q = I t (Minutes)', marks: 3, citation: 'HW Task 3.5 c(iii)',
        prompt_en: 'How much charge passes a point in a circuit in 30 minutes if the current is 0.05 A? Show all working and units. [3]',
        prompt_cn: '电路电流为 0.05 A，持续 30 分钟通过某点的电荷量是多少？写出步骤与单位。[3]',
        model_answer: 't = 30 × 60 = 1800 s.\nQ = I × t = 0.05 A × 1800 s = 90 C.',
        mark_scheme: ['t = 30 × 60 = 1800 s [1]', 'Q = 0.05 × 1800 [1]', '90 C [1]']
      },
      {
        id: 'PQ_C02', topic: 'L5 Q = I t (mA)', marks: 2, citation: 'HW Task 3.5 c(ii)',
        prompt_en: 'Calculate the charge passing a point in 3 s if the current is 10 mA. [2]',
        prompt_cn: '10 mA 电流流过 3 s，计算通过的电荷量。[2]',
        model_answer: 'I = 10 mA = 0.01 A.\nQ = I × t = 0.01 A × 3 s = 0.03 C (or 30 mC).',
        mark_scheme: ['10 mA = 0.01 A [1]', 'Q = 0.03 C (or 30 mC) [1]']
      },
      {
        id: 'PQ_C03', topic: 'L5 Rearranging I = Q / t', marks: 3, citation: 'HW Task 3.5 c(iv)',
        prompt_en: 'Calculate the current flowing if 120 C of charge passes a point in 1 minute. [3]',
        prompt_cn: '1 分钟内有 120 C 电荷通过某点，求电路中的电流。[3]',
        model_answer: 't = 60 s.\nI = Q / t = 120 C / 60 s = 2.0 A.',
        mark_scheme: ['t = 60 s [1]', 'I = 120 / 60 [1]', '2.0 A [1]']
      },
      {
        id: 'PQ_C04', topic: 'L5 Rearranging t = Q / I', marks: 2, citation: 'WB p.41 (Task 5.2 Q2)',
        prompt_en: 'A current of 4 A flows until 800 C of charge has passed. How many seconds did it flow? [2]',
        prompt_cn: '4 A 电流累计通过 800 C 电荷，求通电秒数。[2]',
        model_answer: 't = Q / I = 800 C / 4 A = 200 s.',
        mark_scheme: ['t = Q / I = 800 / 4 [1]', '200 s [1]']
      }
    ],
    part3_theory: [
      {
        id: 'PQ_T01', topic: 'L1–L2 Electroscope & Induction', marks: 5, citation: 'WB p.18 & p.22',
        prompt_en: 'A negatively charged plastic rod is brought close to the metal cap of an uncharged gold-leaf electroscope.\n(a) Explain why the gold leaf rises away from the stem (mention electrons and forces). [3]\n(b) State why protons do NOT move during this process. [2]',
        prompt_cn: '将带负电塑料棒靠近中性金箔验电器金属帽。\n(a) 从电子移动与受力角度解释金箔为何张开。[3]\n(b) 说明为什么质子在此过程中不会移动。[2]',
        model_answer: '(a) Electrons in the metal cap are repelled down the metal stem into the gold leaf. Both the stem and leaf become negatively charged. Like charges repel, pushing the gold leaf away from the stem.\n(b) Protons are fixed tightly inside the nuclei of atoms in the solid metal and cannot move.',
        mark_scheme: [
          'Electrons repelled from cap down into stem and leaf [1]',
          'Both stem and leaf become negatively charged [1]',
          'Like charges repel, making leaf rise [1]',
          'Protons are fixed inside the atomic nuclei [1]',
          'Therefore protons cannot move in a solid [1]'
        ]
      },
      {
        id: 'PQ_T02', topic: 'L3–L4 Conductors & Uniform Field', marks: 5, citation: 'WB p.29 & PPT Slide 41',
        prompt_en: '(a) Explain at the particle level why copper conducts electricity well whereas plastic is an insulator. [3]\n(b) Describe the electric field lines between two oppositely charged parallel metal plates, and state the direction of force on an electron placed between them. [2]',
        prompt_cn: '(a) 从微观粒子角度解释为何铜是良导体而塑料是绝缘体。[3]\n(b) 描述两块异种电荷平行金属板间的电场线特征，并指出放入其中的电子受力方向。[2]',
        model_answer: '(a) Copper has a sea of free/delocalised electrons that can flow when a voltage is applied. Plastic has electrons tightly bound to their atoms so they cannot flow.\n(b) Parallel, equally spaced straight lines pointing from the positive plate to the negative plate (uniform field). A negatively charged electron experiences a force OPPOSITE to the field lines (toward the positive plate).',
        mark_scheme: [
          'Copper has free/delocalised electrons [1]',
          'Free electrons flow when voltage is applied [1]',
          'Plastic electrons are tightly bound to atoms and cannot flow [1]',
          'Parallel, equally spaced lines pointing from + plate to − plate [1]',
          'Electron experiences force toward + plate (opposite to field lines) [1]'
        ]
      }
    ]
  };

  function getPhysData() {
    return Array.isArray(window.PHYSICS_U3_DATA) ? window.PHYSICS_U3_DATA : [];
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
    const txt = document.getElementById('txt-lang');
    const btn = document.getElementById('btn-lang');
    if (txt) txt.textContent = globalLang === 'bilingual' ? 'EN / 中文' : 'English Only';
    if (btn) btn.classList.toggle('active', globalLang === 'en');
    renderPracticeList();
    renderStageQuiz();
  };

  window.toggleConceptCard = function (headerEl) {
    const item = headerEl.closest('.concept-item');
    if (item) item.classList.toggle('open');
  };

  // ==================== TAB 2: 65 QUESTIONS PRACTICE ====================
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

  function renderPracticeList() {
    const container = document.getElementById('phys-list-container');
    if (!container) return;
    const all = getPhysData();
    let list = all;
    if (currentFilter === 'l1') list = all.filter((q) => q.workbook_unit === 'Lesson 1');
    else if (currentFilter === 'l2') list = all.filter((q) => q.workbook_unit === 'Lesson 2');
    else if (currentFilter === 'l3') list = all.filter((q) => q.workbook_unit === 'Lesson 3');
    else if (currentFilter === 'l4') list = all.filter((q) => q.workbook_unit === 'Lesson 4');
    else if (currentFilter === 'l5') list = all.filter((q) => q.workbook_unit === 'Lesson 5');
    else if (currentFilter === 'hw') list = all.filter((q) => q.source_tag === 'homework_booklet' || q.workbook_unit === 'Lesson 6');
    else if (currentFilter === 'structured') list = all.filter((q) => q.game_type === 'structured');

    const lbl = document.getElementById('phys-count-label');
    if (lbl) lbl.textContent = `当前显示 ${list.length} / ${all.length} 道 L1–L6 真题与作业册原题`;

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

  // ==================== TAB 3: 25-MIN STAGE QUIZ + A4 PRINT ====================
  function updateTimerDisplay() {
    const el = document.getElementById('phys-timer-digits');
    if (!el) return;
    const m = Math.floor(quizRemainingSec / 60);
    const s = quizRemainingSec % 60;
    el.textContent = `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
    el.style.color = quizRemainingSec <= 180 ? '#ef4444' : '#f8fafc';
  }

  function stopQuizTimer() {
    if (quizTimerId) { clearInterval(quizTimerId); quizTimerId = null; }
    quizRunning = false;
    const b = document.getElementById('btn-phys-timer');
    if (b) b.textContent = '▶ 开始 25 分钟计时';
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
        alert('⏰ 25 分钟阶段小测时间到！系统将自动核分。');
        window.submitPhysQuiz();
      }
    }, 1000);
  };

  window.resetPhysTimer = function () {
    stopQuizTimer();
    quizRemainingSec = STAGE_QUIZ.durationMin * 60;
    updateTimerDisplay();
  };

  window.recordPhysMcq = function (qid, letter) { quizState.mcq[qid] = letter; };
  window.recordPhysText = function (qid, val) { quizState.text[qid] = val; };
  window.recordPhysSelfScore = function (qid, sc, btn) {
    quizState.selfScore[qid] = sc;
    if (btn && btn.parentElement) {
      btn.parentElement.querySelectorAll('.score-btn').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
    }
    if (quizSubmitted) renderQuizDiagnosis();
  };

  function renderStageQuiz() {
    const sheet = document.getElementById('phys-quiz-sheet');
    if (!sheet) return;
    const isEn = globalLang === 'en';
    const p1Html = STAGE_QUIZ.part1_mcq.map((q, i) => {
      const chosen = quizState.mcq[q.id] || '';
      const opts = q.options.map((o) => {
        let cls = '';
        if (quizSubmitted) {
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
          <div class="answer-key-block" style="display:${quizSubmitted ? 'block' : 'none'};">
            <strong>✅ Answer: ${q.correct}</strong> — ${escapeHtml(q.explain_en)}
            ${!isEn ? `<div class="cn-sub">${escapeHtml(q.explain_cn)}</div>` : ''}
            <div class="fb-citation">📖 ${escapeHtml(q.citation)}</div>
          </div>
        </div>
      `;
    }).join('');

    function renderOpen(list, startIdx) {
      return list.map((q, idx) => {
        const val = quizState.text[q.id] || '';
        const sc = quizState.selfScore[q.id];
        const btns = Array.from({ length: q.marks + 1 }, (_, s) => `<button type="button" class="score-btn ${sc === s ? 'selected' : ''}" onclick="recordPhysSelfScore('${q.id}', ${s}, this)">${s}分</button>`).join('');
        const ms = q.mark_scheme.map((m, mi) => `<div class="ms-point"><strong>P${mi + 1}:</strong> ${escapeHtml(m)}</div>`).join('');
        return `
          <div class="paper-q-item">
            <div class="paper-q-head"><strong>Q${startIdx + idx}.</strong> <span class="q-topic-chip">${escapeHtml(q.topic)}</span><span class="q-marks-chip">[${q.marks} marks]</span></div>
            <div class="paper-q-en">${formatMultiline(q.prompt_en)}</div>
            ${!isEn ? `<div class="paper-q-cn">${formatMultiline(q.prompt_cn)}</div>` : ''}
            <textarea class="theory-textarea no-print-input" placeholder="在此手打作答（打印空白卷时自动转为横线作答区）..." oninput="recordPhysText('${q.id}', this.value)">${escapeHtml(val)}</textarea>
            <div class="print-writing-lines" aria-hidden="true"><div class="w-line"></div><div class="w-line"></div><div class="w-line"></div>${q.marks >= 4 ? '<div class="w-line"></div><div class="w-line"></div>' : ''}</div>
            <div class="answer-key-block" style="display:${quizSubmitted ? 'block' : 'none'};">
              <div><strong>✅ Model Answer:</strong><br>${formatMultiline(q.model_answer)}</div>
              <div style="margin-top:0.45rem;"><strong>🎯 Mark Scheme:</strong>${ms}</div>
              <div class="self-score-bar no-print"><span>对照采分点自评：</span>${btns}</div>
              <div class="fb-citation">📖 ${escapeHtml(q.citation)}</div>
            </div>
          </div>
        `;
      }).join('');
    }

    const p2Html = renderOpen(STAGE_QUIZ.part2_calc, STAGE_QUIZ.part1_mcq.length + 1);
    const p3Html = renderOpen(STAGE_QUIZ.part3_theory, STAGE_QUIZ.part1_mcq.length + STAGE_QUIZ.part2_calc.length + 1);

    sheet.innerHTML = `
      <div class="print-exam-header">
        <div class="print-exam-brand">Cambridge G8 Physics · Unit 3: Electricity (Lessons 1–6)</div>
        <h2 class="paper-title">${escapeHtml(STAGE_QUIZ.title_cn)}</h2>
        <div class="paper-subtitle">${escapeHtml(STAGE_QUIZ.title_en)}</div>
        <div class="print-student-meta">
          <span>Name: ________________________</span>
          <span>Date: _______________</span>
          <span>Time: 25 mins</span>
          <span>Score: ______ / ${STAGE_QUIZ.totalMarks}</span>
        </div>
      </div>
      <section class="paper-section"><h3 class="paper-sec-title">Part 1 · Multiple Choice Questions (10 Marks)</h3>${p1Html}</section>
      <section class="paper-section"><h3 class="paper-sec-title">Part 2 · Q = I t Calculations &amp; Unit Conversions (10 Marks)</h3>${p2Html}</section>
      <section class="paper-section"><h3 class="paper-sec-title">Part 3 · Structured Theory &amp; Particle Explanations (10 Marks)</h3>${p3Html}</section>
    `;
  }

  function renderQuizDiagnosis() {
    const box = document.getElementById('phys-diag-box');
    if (!box) return;
    let p1 = 0;
    STAGE_QUIZ.part1_mcq.forEach((q) => { if (quizState.mcq[q.id] === q.correct) p1 += q.marks; });
    const open = [...STAGE_QUIZ.part2_calc, ...STAGE_QUIZ.part3_theory];
    let openGot = 0, rated = 0;
    open.forEach((q) => { if (quizState.selfScore[q.id] !== undefined) { rated++; openGot += quizState.selfScore[q.id]; } });
    const total = p1 + openGot;
    const pct = Math.round((total / STAGE_QUIZ.totalMarks) * 100);
    box.style.display = 'block';
    box.innerHTML = `
      <div class="diag-header">
        <div>
          <h3>📊 L1–L6 阶段小测自动核分</h3>
          <div class="diag-sub">Part 1 选择题自动判分 ${p1}/10；Part 2 &amp; Part 3 主观题已自评 ${rated}/${open.length} 题（点击下方分数按钮实时更新总分）</div>
        </div>
        <div class="diag-total-score">${total} / ${STAGE_QUIZ.totalMarks} <span>(${pct}%)</span></div>
      </div>
    `;
  }

  window.submitPhysQuiz = function () {
    stopQuizTimer();
    quizSubmitted = true;
    renderStageQuiz();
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
    renderStageQuiz();
    updateTimerDisplay();
  });
})();
