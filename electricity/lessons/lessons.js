/**
 * Sky G8 Physics Unit 3 (Lessons 1–6) — Classroom Integrated Teaching Deck
 * Strictly aligned with the 57-slide Lessons_1-6_combined_student.pptx & G8_U3_Electricity_Student_Workbook_2026_2027.pdf (pp.8–48).
 * Features:
 *   - 6-Step Standard Classroom Flow (Starter -> All/Most/Some LO -> Core Concepts & PPT Diagrams -> Live Embedded Lab -> Workbook Tasks with Reveal Toggle -> Plenary & Redline)
 *   - EN (Pure English Projector Mode) / Bilingual (中英双语) toggle syncing <html lang> + embedded lab iframe
 *   - Classroom Projection Mode (🖥️ 课堂投屏模式) with large type, hidden sidebar, progress bar & keyboard ← / → navigation
 *   - Fullscreen Lab Modal & Diagram Lightbox (z-index: 100000)
 */
(function () {
  'use strict';

  let currentLessonIdx = 0;
  let langMode = localStorage.getItem('sky_cls_lang') || 'bilingual'; // 'bilingual' | 'en'
  let projectionMode = false;

  const LESSONS = [
    {
      id: 'L1',
      slides: 'Slides 1–15',
      wbPages: 'Workbook pp. 2–7',
      titleEn: 'Lesson 1: Electric Charge, Static Electricity & Triboelectric Series',
      titleCn: '第 1 课：电荷、摩擦起电与起电序列',
      keywords: ['Attract 吸引', 'Repel 排斥', 'Charge 电荷', 'Electrons 电子', 'Static Electricity 静电', 'Triboelectric Series 摩擦起电序列'],
      starter: {
        en: '1. What are the tiny negatively charged particles that orbit the nucleus of an atom?\n2. An atom has 3 protons — how many electrons does it have when neutral?\n3. Observe the balloon photo below: what is happening and why?',
        cn: '1. 绕原子核高速运动的带负电微小粒子是什么？\n2. 一个中性原子有 3 个质子，它有几个电子？\n3. 观察下方气球现象：发生了什么？试着用粒子模型解释！'
      },
      lo: {
        allEn: 'Define electric charge (+ / −) and complete Task 1.1 to investigate static forces.',
        allCn: '定义正/负电荷并完成 Task 1.1 静电实验探究。',
        mostEn: 'Describe static electricity situations using correct terminology (attract, repel, neutral).',
        mostCn: '使用规范术语（吸引、排斥、中性）准确描述静电现象。',
        someEn: 'Explain charging by friction and wall attraction by referring strictly to ELECTRON transfer.',
        someCn: '严格从【电子转移】与静电感应角度解释摩擦起电与气球贴墙。'
      },
      concepts: [
        {
          en: '1. Like charges REPEL (+ and +, − and −); Opposite charges ATTRACT (+ and −). Only REPULSION proves both objects are charged — attraction can also happen between a charged object and a NEUTRAL object by electrostatic induction!',
          cn: '同种电荷相互排斥，异种电荷相互吸引。注意：只有“相斥”才能 100% 证明两物体都带电——因为“相吸”有两种可能（异种电荷相吸，或带电体通过静电感应吸引原本不带电的中性物体），而静电感应绝不会产生排斥！'
        },
        {
          en: '2. Atoms begin neutral (equal protons and electrons). Rubbing two insulators transfers ONLY outer ELECTRONS (−).',
          cn: '原子初始呈电中性（质子数 = 电子数）。两绝缘体摩擦时【只转移外层电子 (−)】，原子核内的质子 (+) 绝对不会移动！',
          warn: true
        },
        {
          en: '3. Gaining electrons → Negatively charged (−). Losing electrons → Positively charged (+). Use the Triboelectric Series to predict which material gains or loses electrons.',
          cn: '得到电子 → 带负电 (−)；失去电子 → 带正电 (+)。查阅摩擦起电序列（如羊毛/玻璃易失电子带正电，橡胶气球/聚乙烯塑料棒易得电子带负电）。'
        }
      ],
      diagrams: [
        { src: 'images/l1_starter_static.jpg', capEn: 'PPT Slide 3 — Starter Observation: Static Electricity in Action', capCn: 'PPT 第 3 页原图：课堂导入静电观察' },
        { src: 'images/l1_task1_1_static.png', capEn: 'PPT Slide 5 — Task 1.1 Investigating Static Results Table', capCn: 'PPT 第 5 页原图：Task 1.1 摩擦起电实验记录表' }
      ],
      labNum: 1,
      labTitleEn: 'Lab 1: Triboelectric Friction & Balloon Wall Induction',
      labTitleCn: '嵌入式互动实验 1：摩擦起电电子转移与气球贴墙感应',
      tasks: [
        {
          code: 'Task 1.3 (Slide 13 · Quick Check)',
          qEn: 'True or False: (a) Like charges attract each other. (b) Electrons are located outside the nucleus. (c) Static means "always moving".',
          qCn: '判断正误：(a) 同种电荷相互吸引。(b) 电子位于原子核外部。(c) Static（静电）意思是“持续流动”。',
          ansEn: '(a) FALSE — Like charges REPEL. (b) TRUE — Outer electrons can be transferred by friction. (c) FALSE — Static means stationary / not flowing.',
          ansCn: '(a) 错：同种电荷相斥。(b) 对：核外电子易因摩擦转移。(c) 错：Static 表示静止堆积的电荷。'
        },
        {
          code: 'Task 1.2 & Slide 14 (Balloon Plenary)',
          qEn: 'Why does a negatively charged balloon stick to a NEUTRAL wall? Explain in 3 steps.',
          qCn: '为什么带负电的气球能贴在【电中性】的墙面上？分 3 步作答。',
          ansEn: '1. The balloon gains electrons by rubbing and becomes negatively charged.\n2. Near the wall, negative charges on the balloon REPEL electrons on the wall surface inward, inducing a positive surface charge.\n3. Opposite charges attract, holding the balloon against the wall!',
          ansCn: '1. 摩擦使气球得电子带负电；2. 靠近墙面时排斥墙面表层电子向内退移，使墙面表层显感应正电；3. 负电气球与感应正电墙面异种相吸！'
        }
      ],
      plenaryEn: 'Every static phenomenon starts with neutral atoms and ends with ELECTRON transfer or repulsion of surface electrons (induction).',
      plenaryCn: '所有静电现象的微观本质只有一句话：外层电子发生转移或表层电子被排斥（静电感应）。',
      redlineEn: 'SCIENTIFIC REDLINE: Protons (+) are locked inside atomic nuclei and NEVER move in solid friction charging!',
      redlineCn: '科学红线：固体摩擦起电时，原子核内的质子 (+) 绝对不会移动！写“质子转移”直接扣光！'
    },
    {
      id: 'L2',
      slides: 'Slides 16–25',
      wbPages: 'Workbook pp. 8–12',
      titleEn: 'Lesson 2: Gold-Leaf Electroscope, Van de Graaff & Static Applications',
      titleCn: '第 2 课：金箔验电器、范德格拉夫起电机与静电应用/防爆接地',
      keywords: ['Gold-Leaf Electroscope 金箔验电器', 'Van de Graaff Generator 范德格拉夫起电机', 'Earthing 接地', 'Precipitator 静电除尘', 'Photocopier 复印机'],
      starter: {
        en: '1. A charged balloon attracts a thin stream of neutral tap water — what causes this attraction?\n2. Why can you NOT charge up a bare metal rod simply by rubbing it in your hand?',
        cn: '1. 带电气球能吸引中性细水流，背后是什么原理？\n2. 为什么用手直接拿着裸金属棒摩擦无法使其带上静电？'
      },
      lo: {
        allEn: 'State that electric charge can be transferred and detected using an electroscope.',
        allCn: '知道电荷可以转移并可用验电器检测。',
        mostEn: 'Describe step-by-step how a gold-leaf electroscope and Van de Graaff generator work.',
        mostCn: '分步描述金箔验电器与范德格拉夫起电机的工作现象与微观过程。',
        someEn: 'Explain real-world applications (photocopier, precipitator) and safety earthing during aircraft refuelling.',
        someCn: '解释复印机、静电除尘等工业应用以及飞机加油铜线接地的防爆安全原理。'
      },
      concepts: [
        {
          en: '1. Gold-Leaf Electroscope (Slide 18–19): Bringing a negative rod near the metal cap REPELS electrons down the metal stem into the gold leaf → both stem and leaf become negative → like charges REPEL so the leaf rises!',
          cn: '金箔验电器：负电棒靠近金属帽 → 电子被排斥向下涌入金属杆和金箔 → 两者同带负电相斥使金箔张开！'
        },
        {
          en: '2. Van de Graaff Generator (Slide 20–23): Charge spreads onto hair strands or stacked metal cake tins. Every strand/tin carries the SAME charge → strong repulsion pushes hair upright and makes metal tins fly off one by one.',
          cn: '范德格拉夫起电机：头发或金属蛋糕托盘带上同种电荷 → 同种电荷强烈相斥 → 头发根根竖起、金属托盘逐个弹飞！'
        },
        {
          en: '3. Applications & Earthing (Slide 24): Photocopier (negative toner sticks to positive shadow image), Electrostatic precipitator (charged ash attracted to earthed plates), Aircraft refuelling (copper EARTHING cable drains static safely so no spark ignites fuel vapour!).',
          cn: '工业应用与防爆：复印机（负电碳粉吸向正电成像区）、静电除尘（带电烟尘吸向接地极板）、飞机加油前必须用铜线接地（Earthing）泄放静电防止电火花引爆燃油蒸汽！',
          warn: true
        }
      ],
      diagrams: [
        { src: 'images/l2_electroscope.png', capEn: 'PPT Slide 18 — Gold-Leaf Electroscope Structure', capCn: 'PPT 第 18 页原图：金箔验电器结构图' },
        { src: 'images/l2_van_de_graaff.jpg', capEn: 'PPT Slide 20 — Van de Graaff Generator', capCn: 'PPT 第 20 页原图：范德格拉夫起电机' },
        { src: 'images/l2_hair_repel.jpg', capEn: 'PPT Slide 22 — Like Charges Repel: Hair Standing on End', capCn: 'PPT 第 22 页原图：同种电荷相斥使头发竖起' },
        { src: 'images/l2_static_apps.png', capEn: 'PPT Slide 24 — Real-World Static Applications & Earthing', capCn: 'PPT 第 24 页原图：静电应用与防爆接地' }
      ],
      labNum: 1,
      labTitleEn: 'Lab 1: Re-test Electron Repulsion & Induction Model',
      labTitleCn: '嵌入式互动实验 1：复现电子排斥与感应起电模型',
      tasks: [
        {
          code: 'Task 2.1 (Slide 19 · Cloze & Electroscope Labelling)',
          img: 'images/l2_task2_1_electroscope.png',
          imgCapEn: 'Workbook Task 2.1 — Label the Gold-Leaf Electroscope (Click to Zoom)',
          imgCapCn: '练习册 Task 2.1 原图：先根据词库标出验电器各部件名称（点击放大）',
          qEn: '1. Use the word bank in the diagram above to label all 7 parts of the gold-leaf electroscope.\n2. Fill in the 4 blanks: "The rod carries an overall [1] charge. Initially charges on the electroscope were [2] distributed. Bringing the rod close [3] electrons down to the gold leaf. The leaf rose because [4] charges repel."',
          qCn: '1. 根据上方原图词库标出金箔验电器 7 个部件名称。\n2. 完成 Slide 19 验电器 4 处填空（[1] 带什么电 / [2] 初始分布 / [3] 电子受到什么力 / [4] 什么电荷相斥）。',
          ansEn: '[1] negative   [2] evenly   [3] repelled   [4] like (same)',
          ansCn: '[1] negative（负电）  [2] evenly（均匀分布）  [3] repelled（被排斥）  [4] like（同种电荷相斥）',
          ansImg: 'images/l2_electroscope.png',
          ansImgCapEn: 'Answer Key Diagram — Labeled Gold-Leaf Electroscope (Click to Zoom)'
        },
        {
          code: 'Task 2.2 (Slide 24 · Safety Earthing)',
          qEn: 'Why must an aircraft be connected to Earth with a copper wire BEFORE refuelling begins?',
          qCn: '为什么飞机在开始加油之前必须先用铜线接地？',
          ansEn: 'Friction with air builds up static charge on the aircraft. Earthing provides a conducting path for charge to drain safely to Earth, preventing a spark from igniting flammable fuel vapour.',
          ansCn: '飞行中空气摩擦使机身积聚大量静电；铜线接地提供导电通路将静电安全导入大地，防止电火花引燃易燃燃油蒸汽引发爆炸。'
        }
      ],
      plenaryEn: 'A metal rod held in your bare hand cannot hold static because electrons immediately flow through the conductor and your body to Earth.',
      plenaryCn: '用手直接摩擦裸金属棒无法起电，因为金属和人体都是导体，电荷会瞬间经人体导走接地。',
      redlineEn: 'EXAM TRAP: In a gold-leaf electroscope, electrons move DOWN the stem when a negative rod approaches — NEVER say positive charges move down!',
      redlineCn: '防坑红线：验电器原理作答时必须写“电子被排斥向下移动”，严禁写“正电荷移动”！'
    },
    {
      id: 'L3',
      slides: 'Slides 26–35',
      wbPages: 'Workbook pp. 13–17',
      titleEn: 'Lesson 3: Conductors, Insulators & Delocalised Electrons',
      titleCn: '第 3 课：导体、绝缘体、自由离域电子海与石墨特例',
      keywords: ['Conductor 导体', 'Insulator 绝缘体', 'Delocalised Electrons 自由离域电子', 'Graphite 石墨', 'Copper 铜', 'Resistance 电阻'],
      starter: {
        en: 'True or False (Slide 26): (1) Static is the same as current. (2) Positive charge is transferred when rubbing two insulators. (3) Photocopiers use static when printing.',
        cn: '判断正误（PPT 第 26 页）：(1) 静电和电流是一回事。(2) 摩擦两个绝缘体时转移的是正电荷。(3) 复印机利用静电原理打印。'
      },
      lo: {
        allEn: 'Define electrical conductor and insulator and provide examples of each.',
        allCn: '定义电导体与电绝缘体并各举出典型例子。',
        mostEn: 'Test materials in a circuit (Task 3.1) and predict whether unknown materials conduct.',
        mostCn: '通过电路测试材料导电性（Task 3.1）并预测未知材料导电性。',
        someEn: 'Explain WHY metals and graphite conduct using the "sea of delocalised electrons" model, and evaluate why copper is chosen over silver.',
        someCn: '用“自由离域电子海”解释金属与石墨导电原理，并评估为何家用电线选铜而非银。'
      },
      concepts: [
        {
          en: '1. Conductors (Metals & Graphite): Outer electrons are DELOCALISED (free to move from atom to atom). Applying a voltage makes this "sea of delocalised electrons" flow as an electric current.',
          cn: '导体（金属与石墨）：最外层电子为自由离域电子（delocalised electrons），施加电压时定向漂移形成电流！'
        },
        {
          en: '2. Insulators (Plastic, Rubber, Glass, Wood): Insulators DO contain electrons, but their electrons are TIGHTLY BOUND inside their atoms and cannot flow.',
          cn: '绝缘体（塑料、橡胶、玻璃、干木头）：并不是“没有电子”，而是电子被【紧紧束缚】在各自原子轨道内无法自由移动！',
          warn: true
        },
        {
          en: '3. Key Non-Metal Exception & Engineering Choice: GRAPHITE (pencil lead) conducts electricity! Household wires use COPPER (96.9% IACS, cheap, abundant, resists tarnishing) instead of Silver (106.4%, expensive, tarnishes badly); Gold is used for tiny microchip contacts (never corrodes).',
          cn: '必考特例与工程选材：石墨（铅笔芯）是能导电的非金属！家用电线首选铜（导电率极接近银、便宜、不易严重氧化发黑），精密芯片触点用永不腐蚀的金。'
        }
      ],
      diagrams: [
        { src: 'images/l3_conductor_circuit.png', capEn: 'PPT Slide 29 — Task 3.1 Testing Conductors & Insulators Circuit', capCn: 'PPT 第 29 页原图：Task 3.1 测试导体与绝缘体实验电路' },
        { src: 'images/l3_delocalised_electrons.png', capEn: 'PPT Slide 31 — Metallic "Sea of Delocalised Electrons"', capCn: 'PPT 第 31 页原图：金属内部“自由离域电子海”模型' }
      ],
      labNum: 2,
      labTitleEn: 'Lab 2: Conductors vs Insulators Microscopic Electron Model',
      labTitleCn: '嵌入式互动实验 2：导体与绝缘体微观电子模型与灯泡亮度',
      tasks: [
        {
          code: 'Task 3.3 & Slide 35 (Quick-Fire Quiz)',
          qEn: 'True or False:\n1. Graphite is an exception to the rule that non-metals do not conduct.\n2. Insulators have NO electrons at all.\n3. Silver is NOT used in household wires because it is a poor conductor.',
          qCn: '判断正误：\n1. 石墨是“非金属不导电”规则的著名特例。\n2. 绝缘体内部完全没有电子。\n3. 银不用于家用电线是因为它导电性很差。',
          ansEn: '1. TRUE (graphite has delocalised electrons between layers).\n2. FALSE (insulators have electrons, but they are tightly bound to atoms).\n3. FALSE (silver is the BEST conductor at 106.4% IACS, but it is too expensive, rare, and tarnishes badly!).',
          ansCn: '1. 对（石墨层间含自由离域电子）。\n2. 错（绝缘体有电子，只是被紧紧束缚）。\n3. 错（银导电率最高 106.4%，不用是因为太贵、稀有且极易氧化发黑！）。'
        }
      ],
      plenaryEn: 'Conductivity is decided at the atomic scale: free delocalised electrons = conductor; tightly bound electrons = insulator.',
      plenaryCn: '微观定宏观：自由离域电子 = 导体；紧束缚电子 = 绝缘体。',
      redlineEn: 'EXAM TRAP: Never write "insulators have no electrons" — ALWAYS write "electrons are tightly bound and cannot flow"!',
      redlineCn: '防坑红线：严禁写“绝缘体没有电子”！标准采分句是“绝缘体中的电子被紧紧束缚在原子内无法流动”。'
    },
    {
      id: 'L4',
      slides: 'Slides 36–43',
      wbPages: 'Workbook pp. 18–21',
      titleEn: 'Lesson 4: Electric Fields, Field Patterns & Force Direction',
      titleCn: '第 4 课：电场、电场线构型与带电粒子受力方向',
      keywords: ['Electric Field 电场', 'Non-contact Force 非接触力', 'Radial Field 径向场', 'Uniform Field 匀强电场', 'Positive Test Charge 正试探电荷'],
      starter: {
        en: 'Think back to static rods: did two charged rods need to TOUCH to push or pull each other? Is electrostatic force a contact or non-contact force?',
        cn: '回顾静电棒实验：两根带电塑料棒需要接触才能相吸或相斥吗？静电力是接触力还是非接触力？'
      },
      lo: {
        allEn: 'State what an electric field is (a region where a charged particle experiences a force).',
        allCn: '准确陈述电场的定义（带电粒子在其中受静电力作用的区域）。',
        mostEn: 'Draw standard electric field patterns (single +, single −, dipole, parallel plates).',
        mostCn: '规范绘制单点电荷、偶极子及平行板匀强电场线图。',
        someEn: 'Predict the direction and relative strength of force on BOTH positive (+q) and negative (−e) charges inside a field.',
        someCn: '预测正试探电荷与负电子在电场中的受力方向及场强强弱分布。'
      },
      concepts: [
        {
          en: '1. Definition (Slide 38): An electric field is a region around a charged object where another charged particle experiences an electrostatic force (a non-contact force).',
          cn: '电场定义：带电体周围存在的一种特殊空间区域，放入其中的其他带电粒子会受到非接触的静电力作用。'
        },
        {
          en: '2. Arrow Direction Rule: Field line arrows ALWAYS show the direction of force on a POSITIVE test charge (+q) → pointing OUTWARD from (+) and INWARD toward (−). A negative electron (−e) is pushed in the OPPOSITE direction to the arrows!',
          cn: '方向铁律：电场线箭头永远表示【正试探电荷 (+q)】的受力方向 = 正出负入（+ → −）；负电子受力方向与电场线相反！',
          warn: true
        },
        {
          en: '3. Three Drawing Rules: (i) Field lines NEVER cross. (ii) Closer lines = stronger field (strongest near sharp points of irregular conductors). (iii) Between oppositely charged parallel plates, the field is UNIFORM (parallel, equally spaced straight lines from + plate to − plate).',
          cn: '绘图三原则：① 永不相交；② 线越密场越强（不规则导体尖端最强）；③ 平行板间为匀强电场（平行等距直线，由正板垂直指向负板）。'
        }
      ],
      diagrams: [
        { src: 'images/l4_electric_field.jpg', capEn: 'PPT Slide 38 — Positive (+ Outward) vs Negative (− Inward) Field Lines', capCn: 'PPT 第 38 页原图：正电荷径向向外、负电荷径向向内电场线' },
        { src: 'images/l4_field_sim.png', capEn: 'PPT Slide 39 — Task 4.2 Electric Field Simulation Investigation', capCn: 'PPT 第 39 页原图：Task 4.2 电场仿真探究任务' }
      ],
      labNum: 3,
      labTitleEn: 'Lab 3: Interactive Electric Fields & Draggable Test Charge',
      labTitleCn: '嵌入式互动实验 3：电场线构型切换与可拖拽试探电荷受力矢量 F',
      tasks: [
        {
          code: 'Task 4.2 (Slides 40–41 · Field Sensor)',
          qEn: '1. Between a (+) charge and a (−) charge, which way do field arrows point?\n2. As you move a positive sensor FURTHER away from a point charge, what happens to the force arrow size?\n3. Which way does an ELECTRON move if placed in a uniform field pointing RIGHT (→)?',
          qCn: '1. 正电荷与负电荷之间电场线箭头指向哪边？\n2. 正试探电荷离点电荷越远，受力矢量箭头如何变化？\n3. 将一个自由电子放入水平向右（→）的匀强电场中，电子向哪个方向受力？',
          ansEn: '1. From positive (+) toward negative (−).\n2. The arrow gets SHORTER — electric field strength weakens with distance.\n3. To the LEFT (←) — opposite to the field line direction because electrons are negative!',
          ansCn: '1. 由正电荷指向负电荷（+ → −）。\n2. 箭头变短——距离越远，电场越弱、静电力越小。\n3. 向左（←）——负电荷受力方向永远与电场线方向相反！'
        }
      ],
      plenaryEn: 'Electric fields are vector fields: arrow direction = force on +q; line spacing = field strength.',
      plenaryCn: '电场是矢量场：箭头方向 = +q 受力方向；线条疏密 = 电场强弱。',
      redlineEn: 'EXAM TRAP: Never draw crossing field lines, and always flip the arrow direction when asked for the force on a NEGATIVE electron!',
      redlineCn: '防坑红线：电场线绝对不能相交；题目问“电子受力方向”时务必反向！'
    },
    {
      id: 'L5',
      slides: 'Slides 44–55',
      wbPages: 'Workbook pp. 22–28',
      titleEn: 'Lesson 5: Electric Current, Charge Flow & Q = I t Calculations',
      titleCn: '第 5 课：电流定义、传统电流 vs 电子流向与 Q = I t 计算',
      keywords: ['Current 电流 (I)', 'Ampere 安培 (A)', 'Charge 电荷量 (Q)', 'Coulomb 库仑 (C)', 'Ammeter 电流表', 'Conventional Current 传统电流'],
      starter: {
        en: 'How would you explain "electric current" to a Grade 3 student? What particles actually move through a copper wire?',
        cn: '如果向三年级小学生解释什么是“电流”，你会怎么打比方？铜导线中实际移动的是什么粒子？'
      },
      lo: {
        allEn: 'Define electric current as the rate of flow of charge and state SI units (A, C, s).',
        allCn: '定义电流为单位时间内流过的电荷量，熟记国际单位（A、C、s）。',
        mostEn: 'Calculate charge Q = I × t accurately, converting minutes/mA to SI units.',
        mostCn: '熟练使用 Q = I × t 计算，规范进行分钟→秒与 mA→A 换算。',
        someEn: 'Rearrange I = Q / t and t = Q / I, and distinguish conventional current (+ → −) from electron flow (− → +).',
        someCn: '熟练变形 I = Q/t 与 t = Q/I，清晰辨析传统电流（+ → −）与真实电子流向（− → +）。'
      },
      concepts: [
        {
          en: '1. Definition & Units (Slides 46–49): Electric current is the RATE OF FLOW OF CHARGE. 1 Ampere (1 A) = 1 Coulomb passing per second (1 C/s). Measured with an AMMETER connected IN SERIES.',
          cn: '电流定义与仪表：电流是电荷流动的速率（1 A = 1 C/s），1 C ≈ 6.24 × 10¹⁸ 个电子；使用电流表（Ammeter）串联（in series）测量。'
        },
        {
          en: '2. Equation Triangle (Slide 50): Q = I × t   |   I = Q / t   |   t = Q / I. Time MUST be in SECONDS (1 min = 60 s, 1 h = 3600 s); 1 mA = 0.001 A.',
          cn: '核心公式三角：Q = I × t、I = Q / t、t = Q / I。时间必须换算为秒（s），毫安/毫库必须除以 1000！',
          warn: true
        },
        {
          en: '3. Direction Distinction: CONVENTIONAL CURRENT flows from positive (+) to negative (−). Actual free ELECTRONS in metal wires drift in the opposite direction: negative (−) to positive (+).',
          cn: '方向辨析：传统电流规定正极→负极（+ → −），而金属导线中自由电子实际从负极流向正极（− → +）！'
        }
      ],
      diagrams: [
        { src: 'images/l5_current_flow.gif', capEn: 'PPT Slide 46 — Charge Flow Around a Closed Metal Circuit', capCn: 'PPT 第 46 页原图：闭合电路中的电荷流动动画' },
        { src: 'images/l5_current_size.gif', capEn: 'PPT Slide 47 — Smaller Current vs Larger Current Comparison', capCn: 'PPT 第 47 页原图：小电流与大电流微观流速对比' }
      ],
      labNum: 4,
      labTitleEn: 'Lab 4: Electric Current & Charge Flow Calculator (Q = I t)',
      labTitleCn: '嵌入式互动实验 4：Q = I t 实时计算台与传统电流/电子流向切换',
      tasks: [
        {
          code: 'Task 5.2 (Slide 51 · Worked Example & Practice)',
          qEn: '1. Worked Example: 2 C of charge flows past a point in 10 s. Calculate the current.\n2. A current of 3.6 A flows for 1 minute. Calculate the total charge Q.',
          qCn: '1. 课堂例题：10 s 内有 2 C 电荷通过某点，求电流 I。\n2. 进阶练习：3.6 A 电流持续 1 分钟，求通过的总电荷量 Q。',
          ansEn: '1. I = Q / t = 2 C / 10 s = 0.2 A.\n2. Convert time first: t = 1 min = 60 s → Q = I × t = 3.6 A × 60 s = 216 C.',
          ansCn: '1. I = Q / t = 2 / 10 = 0.2 A。\n2. 必须先化秒：t = 60 s → Q = 3.6 × 60 = 216 C。'
        },
        {
          code: 'Slide 54 (Plenary · True or False)',
          qEn: 'True or False: (a) Only metals contain electrons. (b) Current is measured in Amps using an ammeter in series. (c) 10 mA equals 0.01 A.',
          qCn: '判断正误：(a) 只有金属才含有电子。(b) 电流用串联接入的电流表测量，单位安培。(c) 10 mA = 0.01 A。',
          ansEn: '(a) FALSE — ALL atoms contain electrons (metals just have FREE delocalised electrons). (b) TRUE. (c) TRUE (10 / 1000 = 0.01 A).',
          ansCn: '(a) 错：所有物质原子都含电子，只是金属有自由电子。(b) 对。(c) 对（10 ÷ 1000 = 0.01 A）。'
        }
      ],
      plenaryEn: 'Check units BEFORE multiplying: always convert minutes → seconds and mA → A!',
      plenaryCn: '计算前先查单位：分钟必乘 60 化秒，毫安必除 1000 化安！',
      redlineEn: 'EXAM TRAP: Plugging "1 minute" directly as t = 1 instead of 60 s is the #1 mark-loser in Lesson 5!',
      redlineCn: '防坑红线：把“1 分钟”直接当成 t = 1 代入公式是 L5 最高频失分坑！'
    },
    {
      id: 'L6',
      slides: 'Slides 56–57',
      wbPages: 'Workbook pp. 29–48 & Homework Booklet',
      titleEn: 'Lesson 6: Mid-Unit Review, Consolidation & Exam Rush Gateway',
      titleCn: '第 6 课：L1–L5 期中单元复盘、知识脉络串联与考前冲刺直通车',
      keywords: ['Static vs Current 静电与电流', 'Induction 静电感应', 'Delocalised Electrons 自由电子', 'Electric Field 电场', 'Q = I t 公式三角'],
      starter: {
        en: 'Look back through Lessons 1–5: which topic felt hardest — (1) Static & Electroscope, (2) Conductors/Insulators, (3) Electric Fields, or (4) Q = I t unit conversions?',
        cn: '回顾第 1–5 课：哪一个模块最容易失分——(1) 静电与验电器、(2) 导体与绝缘体、(3) 电场线还是 (4) Q = I t 单位换算？'
      },
      lo: {
        allEn: 'Review all L1–L5 core vocabulary and laws with zero scientific misconceptions.',
        allCn: '系统复盘 L1–L5 全部核心术语与定律，清零科学误区。',
        mostEn: 'Connect microscopic electron models across static electricity, conduction, and circuit current.',
        mostCn: '打通“电子”这条主线，串联静电、导体导电与闭合回路电流。',
        someEn: 'Complete targeted Workbook/Homework drills and full 45-minute mock papers in the Physics U3 Exam Rush Hall.',
        someCn: '直达物理 U3 冲刺大厅完成 155 题真题强化与 Paper A / Paper B 双 45 分钟模考。'
      },
      concepts: [
        {
          en: '1. The Golden Thread of L1–L5 (Electrons!): Static = electrons transferred & trapped on insulators → Electroscope = electrons repelled down metal stem → Conductors = sea of delocalised electrons → Electric Field = force region (+ out, − in) → Current = steady flow of electrons (− → +) measured by I = Q / t.',
          cn: 'L1–L5 知识金线（一切围绕“电子”）：摩擦起电（电子转移滞留绝缘体）→ 验电器（电子受斥下移）→ 导体（自由离域电子海）→ 电场（正出负入力场）→ 电流（自由电子持续定向漂移，I = Q/t）。'
        },
        {
          en: '2. Next Up (L7–L24 Already Live!): Jump straight into our 8-Lab Interactive Suite (Ohm\'s Law, Series/Parallel, Potential Dividers, 3-Pin Plug Safety) and 155-Question Exam Rush Hall!',
          cn: '进阶预告：L7–L24 全单元 8 大互动实验台（欧姆定律、串并联、分压传感器、三脚插头安全）与 155 题冲刺大厅均已全量上线，可直接一键进入！',
          warn: true
        }
      ],
      diagrams: [],
      labNum: null,
      tasks: [
        {
          code: 'Mid-Unit Synthesis Check (L1–L5)',
          qEn: 'Connect all 5 lessons in 4 quick questions:\n(1) Which particle moves in static charging?\n(2) Which non-metal conducts electricity?\n(3) Which way do electric field lines point?\n(4) Find charge Q when 0.5 A flows for 2 minutes.',
          qCn: '一题速测前五课全部底线：\n(1) 摩擦起电移动什么粒子？\n(2) 哪种非金属能导电？\n(3) 电场线箭头方向如何规定？\n(4) 0.5 A 电流流过 2 分钟，求总电荷量 Q。',
          ansEn: '(1) Outer electrons (−) only (NEVER protons).\n(2) Graphite.\n(3) Out of positive (+) and into negative (−) — force direction on a positive test charge.\n(4) t = 2 × 60 = 120 s → Q = 0.5 × 120 = 60 C.',
          ansCn: '(1) 仅核外电子（质子绝不移动）。\n(2) 石墨（Graphite）。\n(3) 正出负入（正试探电荷受力方向）。\n(4) t = 120 s → Q = 0.5 × 120 = 60 C。'
        }
      ],
      plenaryEn: 'Ready for exam practice? Launch the 155-Question Physics U3 Exam Rush Hall or test Labs 5–8 right now!',
      plenaryCn: '课堂复盘完毕！立即点击下方入口进入 155 题真题强化与 Paper A / Paper B 双 45 分钟全真模考！',
      redlineEn: 'FOUR NEVER-FORGET REDLINES: ① Only electrons move; ② Insulators have tightly bound electrons; ③ Field lines + → − never cross; ④ Convert minutes to seconds in Q = It.',
      redlineCn: '考前四大铁律：① 只转移电子；② 绝缘体电子紧束缚；③ 电场线正出负入永不相交；④ Q=It 时间必化秒。'
    }
  ];

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function nl2br(str) {
    return esc(str).replace(/\n/g, '<br>');
  }

  function renderOutline() {
    const list = document.getElementById('cls-outline-list');
    if (!list) return;
    list.innerHTML = LESSONS.map((l, idx) => `
      <button class="outline-btn ${idx === currentLessonIdx ? 'active' : ''}" onclick="selectLesson(${idx})">
        <div class="outline-top">
          <span>${esc(l.id)}</span>
          <span>${esc(l.slides)}</span>
        </div>
        <div class="outline-title">${esc(l.titleEn.replace(/^Lesson \d+:\s*/, ''))}</div>
        <div class="outline-sub cn-only">${esc(l.titleCn)}</div>
      </button>
    `).join('');
  }

  function renderLesson() {
    const stage = document.getElementById('cls-stage');
    const l = LESSONS[currentLessonIdx];
    if (!stage || !l) return;

    const pct = Math.round(((currentLessonIdx + 1) / LESSONS.length) * 100);
    const bar = document.getElementById('cls-progress-fill');
    if (bar) bar.style.width = pct + '%';
    const progTxt = document.getElementById('proj-progress-txt');
    if (progTxt) progTxt.textContent = `${l.id} / L6 (${pct}%)`;

    const labLangParam = langMode === 'en' ? 'en' : 'zh';
    const labSection = l.labNum
      ? `
        <section class="step-card">
          <div class="step-head">
            <div class="step-badge">⚡ 4. Live Interactive Lab <span class="cn-only">· 嵌入式互动实验</span></div>
            <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
              <button class="tool-btn" onclick="openFullscreenLab(${l.labNum}, '${esc(l.labTitleEn)}')">⛶ <span class="cn-only">全屏放大实验 / </span>Fullscreen</button>
              <a class="nav-pill gold" href="../index.html?lab=${l.labNum}" target="_blank" rel="noopener">↗ <span class="cn-only">新标签打开 / </span>Open Full Suite</a>
            </div>
          </div>
          <div style="margin-bottom:0.65rem;font-size:0.9rem;color:#cbd5e1;">
            <strong>${esc(l.labTitleEn)}</strong><span class="cn-only"> — ${esc(l.labTitleCn)}</span>
          </div>
          <div class="lab-embed-wrap">
            <iframe id="embedded-lab-frame" class="lab-iframe" title="${esc(l.labTitleEn)}" src="../index.html?lab=${l.labNum}&embed=1&lang=${labLangParam}" loading="lazy"></iframe>
          </div>
        </section>
      `
      : `
        <section class="step-card">
          <div class="step-head">
            <div class="step-badge">🚀 4. Next-Step Practice &amp; Full 8-Lab Suite <span class="cn-only">· 直达刷题与 8 大实验台</span></div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
            <a class="pager-btn" href="../../g8_phys_exam_rush.html">📝 Physics U3 Exam Rush (155 Qs + Paper A/B) →</a>
            <a class="pager-btn secondary" href="../index.html">⚡ Open All 8 Electricity Interactive Labs (L1–L24) →</a>
          </div>
        </section>
      `;

    const diagramsHtml = l.diagrams.length
      ? `
        <div class="diagram-grid">
          ${l.diagrams.map((d) => `
            <figure class="diagram-card" onclick="openImageLightbox('${esc(d.src)}', '${esc(d.capEn)}')">
              <img src="${esc(d.src)}" alt="${esc(d.capEn)}" loading="lazy">
              <figcaption class="diagram-cap">
                <div><strong>${esc(d.capEn)}</strong></div>
                <div class="cn-only" style="color:#94a3b8;">${esc(d.capCn)}</div>
              </figcaption>
            </figure>
          `).join('')}
        </div>
      `
      : '';

    const tasksHtml = l.tasks.map((t, ti) => `
      <div class="task-item">
        <div style="font-family:var(--font-mono);font-size:0.76rem;color:#fcd34d;font-weight:800;margin-bottom:0.35rem;">📌 ${esc(t.code)}</div>
        ${t.img ? `
          <div class="task-diagram-wrap" onclick="openImageLightbox('${esc(t.img)}', '${esc(t.imgCapEn || t.code)}')">
            <img src="${esc(t.img)}" alt="${esc(t.imgCapEn || t.code)}" loading="lazy">
            <div class="task-diagram-cap">${esc(t.imgCapEn || '')}<span class="cn-only">${t.imgCapCn ? ' · ' + esc(t.imgCapCn) : ''}</span></div>
          </div>
        ` : ''}
        <div class="task-q-en">${nl2br(t.qEn)}</div>
        <div class="task-q-cn cn-only">${nl2br(t.qCn)}</div>
        <div class="task-actions">
          <button class="reveal-btn" id="rev-btn-${ti}" onclick="toggleTaskAnswer(${ti})">👁️ <span class="cn-only">一键揭晓答案 / </span>Reveal Answer</button>
        </div>
        <div class="task-answer" id="rev-ans-${ti}">
          <div><strong>✅ Answer:</strong><br>${nl2br(t.ansEn)}</div>
          <div class="task-ans-cn cn-only">${nl2br(t.ansCn)}</div>
          ${t.ansImg ? `
            <div class="task-diagram-wrap" style="margin-top:0.65rem;" onclick="openImageLightbox('${esc(t.ansImg)}', '${esc(t.ansImgCapEn || 'Answer Diagram')}')">
              <img src="${esc(t.ansImg)}" alt="${esc(t.ansImgCapEn || 'Answer Diagram')}" loading="lazy">
              <div class="task-diagram-cap">${esc(t.ansImgCapEn || '')}</div>
            </div>
          ` : ''}
        </div>
      </div>
    `).join('');

    stage.innerHTML = `
      <div class="lesson-hero">
        <div class="hero-meta">
          <span class="meta-chip">${esc(l.id)} · ${esc(l.slides)}</span>
          <span class="meta-chip cyan">📖 ${esc(l.wbPages)}</span>
          <span class="meta-chip cyan">IGCSE 0625 / G8 Unit 3</span>
        </div>
        <h2 class="hero-title">${esc(l.titleEn)}</h2>
        <div class="hero-cn cn-only">${esc(l.titleCn)}</div>
        <div class="keywords-row">
          ${l.keywords.map((k) => `<span class="kw-pill">${esc(k)}</span>`).join('')}
        </div>
      </div>

      <!-- 1. STARTER -->
      <section class="step-card">
        <div class="step-head">
          <div class="step-badge">💡 1. Starter <span class="cn-only">· 课堂导入提问</span></div>
          <span class="step-tag">5 mins · Think–Pair–Share</span>
        </div>
        <div class="concept-en">${nl2br(l.starter.en)}</div>
        <div class="concept-cn cn-only" style="margin-top:0.45rem;">${nl2br(l.starter.cn)}</div>
      </section>

      <!-- 2. LEARNING OBJECTIVES -->
      <section class="step-card">
        <div class="step-head">
          <div class="step-badge">🎯 2. Learning Objectives <span class="cn-only">· All / Most / Some 分层目标</span></div>
          <span class="step-tag">PPT Slide 2 Format</span>
        </div>
        <div class="lo-grid">
          <div class="lo-box all">
            <div class="lo-tier">🟢 ALL (Foundation)</div>
            <div class="lo-en">${esc(l.lo.allEn)}</div>
            <div class="lo-cn cn-only">${esc(l.lo.allCn)}</div>
          </div>
          <div class="lo-box most">
            <div class="lo-tier">🟡 MOST (Core)</div>
            <div class="lo-en">${esc(l.lo.mostEn)}</div>
            <div class="lo-cn cn-only">${esc(l.lo.mostCn)}</div>
          </div>
          <div class="lo-box some">
            <div class="lo-tier">🟣 SOME (Stretch)</div>
            <div class="lo-en">${esc(l.lo.someEn)}</div>
            <div class="lo-cn cn-only">${esc(l.lo.someCn)}</div>
          </div>
        </div>
      </section>

      <!-- 3. CORE CONCEPT & PPT ORIGINAL DIAGRAMS -->
      <section class="step-card">
        <div class="step-head">
          <div class="step-badge">📘 3. Core Concepts &amp; PPT Original Diagrams <span class="cn-only">· 核心精讲与原版课堂图示</span></div>
          <span class="step-tag">${esc(l.slides)}</span>
        </div>
        <div class="concept-list">
          ${l.concepts.map((c) => `
            <div class="concept-point ${c.warn ? 'warn' : ''}">
              <div class="concept-en">${esc(c.en)}</div>
              <div class="concept-cn cn-only">${esc(c.cn)}</div>
            </div>
          `).join('')}
        </div>
        ${diagramsHtml}
      </section>

      <!-- 4. LIVE INTERACTIVE LAB -->
      ${labSection}

      <!-- 5. WORKBOOK TASKS & QUICK CHECK -->
      <section class="step-card">
        <div class="step-head">
          <div class="step-badge">✍️ 5. Workbook Tasks &amp; Quick Check <span class="cn-only">· 随堂练习（先思考后揭晓）</span></div>
          <span class="step-tag">Click to Reveal</span>
        </div>
        ${tasksHtml}
      </section>

      <!-- 6. PLENARY & REDLINE -->
      <section class="step-card">
        <div class="step-head">
          <div class="step-badge">🏁 6. Plenary &amp; Physics Redline <span class="cn-only">· 课堂收尾与防坑红线</span></div>
          <span class="step-tag">Summary</span>
        </div>
        <div class="plenary-box">
          <div class="concept-en">${esc(l.plenaryEn)}</div>
          <div class="concept-cn cn-only">${esc(l.plenaryCn)}</div>
        </div>
        <div class="redline-box">
          <div><strong>⚠️ ${esc(l.redlineEn)}</strong></div>
          <div class="cn-only" style="margin-top:0.25rem;">${esc(l.redlineCn)}</div>
        </div>
      </section>

      <div class="lesson-pager">
        <button class="pager-btn secondary" onclick="stepLesson(-1)" ${currentLessonIdx === 0 ? 'disabled' : ''}>← Prev Lesson <span class="cn-only">(上一课)</span></button>
        <span style="font-family:var(--font-mono);font-size:0.85rem;color:#94a3b8;">${esc(l.id)} / L6 · ${esc(l.slides)}</span>
        <button class="pager-btn" onclick="stepLesson(1)" ${currentLessonIdx === LESSONS.length - 1 ? 'disabled' : ''}>Next Lesson <span class="cn-only">(下一课)</span> →</button>
      </div>
    `;
  }

  window.selectLesson = function (idx) {
    if (idx < 0 || idx >= LESSONS.length) return;
    currentLessonIdx = idx;
    renderOutline();
    renderLesson();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.stepLesson = function (delta) {
    const next = currentLessonIdx + delta;
    if (next >= 0 && next < LESSONS.length) {
      window.selectLesson(next);
    }
  };

  window.toggleTaskAnswer = function (idx) {
    const ans = document.getElementById('rev-ans-' + idx);
    const btn = document.getElementById('rev-btn-' + idx);
    if (!ans) return;
    const isOpen = ans.classList.toggle('open');
    if (btn) {
      btn.innerHTML = isOpen
        ? '🙈 <span class="cn-only">隐藏答案 / </span>Hide Answer'
        : '👁️ <span class="cn-only">一键揭晓答案 / </span>Reveal Answer';
    }
  };

  window.toggleClassroomLang = function () {
    langMode = langMode === 'bilingual' ? 'en' : 'bilingual';
    localStorage.setItem('sky_cls_lang', langMode);
    applyClassroomLang();
  };

  function applyClassroomLang() {
    const isEn = langMode === 'en';
    document.body.classList.toggle('lang-en', isEn);
    document.documentElement.lang = isEn ? 'en' : 'zh-CN';
    const btn = document.getElementById('btn-cls-lang');
    if (btn) {
      btn.classList.toggle('active', isEn);
      btn.textContent = isEn ? '🌐 EN 课堂纯英 (切双语)' : '🌐 双语对照 (切纯英投屏)';
    }
    const iframe = document.getElementById('embedded-lab-frame');
    if (iframe && iframe.contentWindow) {
      iframe.contentWindow.postMessage({ type: 'sky-elec-lang', lang: isEn ? 'en' : 'zh' }, '*');
    }
  }

  window.toggleProjectionMode = function () {
    projectionMode = !projectionMode;
    document.body.classList.toggle('projection-mode', projectionMode);
    const btn = document.getElementById('btn-proj-mode');
    if (btn) {
      btn.classList.toggle('active', projectionMode);
      btn.textContent = projectionMode ? '🖥️ 退出投屏模式' : '🖥️ 课堂投屏模式';
    }
  };

  window.openFullscreenLab = function (labNum, title) {
    const ov = document.getElementById('classroom-fullscreen-overlay');
    const body = document.getElementById('fs-body');
    const ttl = document.getElementById('fs-title');
    if (!ov || !body) return;
    if (ttl) ttl.textContent = '⚡ ' + title;
    const lp = langMode === 'en' ? 'en' : 'zh';
    body.innerHTML = `<iframe src="../index.html?lab=${labNum}&embed=1&lang=${lp}" title="${esc(title)}"></iframe>`;
    ov.classList.add('open');
  };

  window.openImageLightbox = function (src, caption) {
    const ov = document.getElementById('classroom-fullscreen-overlay');
    const body = document.getElementById('fs-body');
    const ttl = document.getElementById('fs-title');
    if (!ov || !body) return;
    if (ttl) ttl.textContent = '🖼️ ' + caption;
    body.innerHTML = `<img src="${esc(src)}" alt="${esc(caption)}">`;
    ov.classList.add('open');
  };

  window.closeFullscreenOverlay = function () {
    const ov = document.getElementById('classroom-fullscreen-overlay');
    const body = document.getElementById('fs-body');
    if (ov) ov.classList.remove('open');
    if (body) body.innerHTML = '';
  };

  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (e.key === 'Escape') {
      window.closeFullscreenOverlay();
    } else if (e.key === 'ArrowRight') {
      window.stepLesson(1);
    } else if (e.key === 'ArrowLeft') {
      window.stepLesson(-1);
    }
  });

  window.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const lParam = params.get('lesson');
    if (lParam && /^[1-6]$/.test(lParam)) {
      currentLessonIdx = Number(lParam) - 1;
    }
    renderOutline();
    renderLesson();
    applyClassroomLang();
  });
})();
