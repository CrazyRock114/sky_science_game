/**
 * Sky G8 Physics Unit 3 (Lessons 1–23) — Complete Classroom Integrated Teaching Deck
 * Strictly aligned with Lessons_1-6_combined_student.pptx & G8_U3_Electricity_Student_Workbook_2026_2027.pdf (PDF pp. 8–169).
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
        { src: 'images/l1_starter_static.jpg', capEn: 'PPT Slide 3 — Starter Observation: Static Electricity in Action', capCn: 'PPT 第 3 页原图：课堂导入——气球为何能克服重力牢牢贴在墙上？',
          detailCn: '摩擦时橡胶气球从羊毛衫/头发上【夺走电子】而带负电 (−)；靠近电中性墙面时，负电气球排斥墙面表层电子向墙内退移，使墙面表层显出感应正电 (+)，异种电荷的静电力大于重力，把气球牢牢吸住！',
          pins: [
            { x: 48, y: 42, txt: '🎈 摩擦得电子带负电 (−)' },
            { x: 26, y: 58, txt: '🧱 墙表层电子被推离→显感应正电(+)' },
            { x: 70, y: 20, txt: '⚡ 异种相吸克服重力' }
          ] },
        { src: 'images/l1_task1_1_static.png', capEn: 'PPT Slide 5 — Task 1.1 Investigating Static Results Table', capCn: 'PPT 第 5 页原图：Task 1.1 六大静电探究站点全解析',
          detailCn: '6 个站点对比展示“感应吸引”与“同斥异吸”：①②吸起中性纸屑与胡椒粉（静电感应）；③带正电玻璃棒吸引带负电塑料棒（异种相吸）；④两根同带负电塑料棒互相推开（同种相斥——唯一 100% 证明带电的证据！）；⑤吸起头发；⑥带电气球使中性细水流向气球弯曲（极性水分子被感应吸引）。',
          pins: [
            { x: 78, y: 17, txt: '① 感应吸起中性碎纸屑' },
            { x: 78, y: 31, txt: '② 感应吸起胡椒粉微粒' },
            { x: 78, y: 45, txt: '③ 玻璃(+)与塑料(−)异种相吸' },
            { x: 78, y: 60, txt: '④ 同带负电塑料棒相斥！' },
            { x: 78, y: 74, txt: '⑤ 气球摩擦吸起头发' },
            { x: 78, y: 88, txt: '⑥ 细水流弯向气球（极化感应）' }
          ] }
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
        },
        {
          code: 'PPT Slide 15 · Optional Practice Questions (Rod & Paper Induction)',
          img: 'images/l1_slide15_plenary.png',
          imgCapEn: 'PPT Slide 15 — Charged Rod Held Over Neutral Paper Scraps (Click to Zoom)',
          imgCapCn: 'PPT 第 15 页原题：带电棒吸引中性碎纸屑（a–e 五问，点击放大）',
          qEn: 'Look at the Slide 15 diagram above and answer (a)–(e):\n(a) Is the rod positively or negatively charged?\n(b) How do you know?\n(c) What sign (+ or −) should you draw on the top surface of the paper?\n(d) Explain why you chose that sign.\n(e) Explain why the paper is attracted to the rod.',
          qCn: '看上方 PPT 第 15 页原图完成 (a)–(e) 五问：\n(a) 这根棒带正电还是负电？\n(b) 你是如何判断的？\n(c) 碎纸屑靠近棒的顶面应标 + 还是 −？\n(d) 解释你为什么这样标（用电子移动原理）。\n(e) 解释碎纸屑为什么会被棒吸起来。',
          ansEn: '(a) Positively charged (+).\n(b) There are MORE positive (+) signs than negative (−) signs on the rod (net positive charge because it lost electrons).\n(c) Draw a minus (−) sign on the top surface of the paper.\n(d) The positively charged rod attracts electrons in the neutral paper toward its top surface, inducing a negative (−) surface charge (protons remain fixed in nuclei).\n(e) Opposite charges attract — the induced negative top surface of the light paper is pulled upward toward the positive rod!',
          ansCn: '【逐问精讲】\n(a) 带正电（+）。\n(b) 图中棒上的“+”号明显多于“−”号，说明棒失去了一部分电子，整体显净正电。\n(c) 在碎纸屑顶面标负号（−）。\n(d) 静电感应原理：带正电的棒吸引中性纸屑内的电子向上表面聚集，使顶面显出感应负电（注意：质子绝不移动！）。\n(e) 异种电荷相互吸引——纸屑顶面的感应负电被带正电的棒向上吸引，由于碎纸屑很轻，静电力足以克服重力将其吸起！'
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
        { src: 'images/l2_electroscope.png', capEn: 'PPT Slide 18 — Gold-Leaf Electroscope Structure', capCn: 'PPT 第 18 页原图：金箔验电器 7 大结构与电子排斥机制',
          detailCn: '顶部金属圆盘（Metal disc）与下方金属杆/金属板/极薄金箔（Gold leaf）通过良导体连通，并由绝缘塞（Insulation）与外壳隔绝防漏电。负电棒靠近顶盘时，顶盘电子被排斥沿金属杆向下涌入金属板与金箔，两者同带负电相斥，极轻的金箔便明显张开；带电量越大，张角越大！',
          pins: [
            { x: 50, y: 12, txt: '① 金属圆盘（受棒靠近）' },
            { x: 55, y: 26, txt: '② 绝缘塞（防漏电）' },
            { x: 18, y: 28, txt: '③ 金属杆（电子下移通道）' },
            { x: 46, y: 46, txt: '④ 金箔同带负电→相斥张开！' },
            { x: 55, y: 88, txt: '⑤ 接地端（外壳接地屏蔽）' }
          ] },
        { src: 'images/l2_van_de_graaff.jpg', capEn: 'PPT Slide 20 — Van de Graaff Generator', capCn: 'PPT 第 20 页原图：范德格拉夫起电机——高电压同种电荷排斥',
          detailCn: '内部绝缘传送带持续摩擦搬运电荷至顶部金属球壳（可达数十万伏高电压，但电荷量极小故演示安全）。左侧同学手触球壳并站在绝缘台上，同种电荷分布到全身及每根发丝，发丝因同种电荷强烈相斥而根根竖起；牵手后电荷还会传导至右侧同学身上！',
          pins: [
            { x: 22, y: 45, txt: '⚡ 金属球壳（积聚高压同种电荷）' },
            { x: 56, y: 15, txt: '💥 发丝同带同种电荷→强烈相斥竖起' },
            { x: 70, y: 82, txt: '🤝 牵手后电荷传导给同伴' }
          ] },
        { src: 'images/l2_hair_repel.jpg', capEn: 'PPT Slide 22 — Like Charges Repel: Hair Standing on End', capCn: 'PPT 第 22 页原图：起电机带电与下地中和四步全解',
          detailCn: '四格漫画完整拆解全过程：① 站上绝缘凳（Insulator）隔绝大地，身体初始呈电中性；② 触摸带正电球壳时，人体电子被吸向球壳（仅电子移动！），人体净带正电，头发同带正电相斥竖起；③ 站在绝缘凳上时大地电子被阻断无法中和；④ 走下绝缘凳接触大地后，大地电子迅速流入中和正电，头发立刻落下！',
          pins: [
            { x: 24, y: 12, txt: '① 初始中性（站绝缘凳）' },
            { x: 76, y: 14, txt: '② 仅电子移走→全身显正电竖发' },
            { x: 25, y: 88, txt: '③ 绝缘凳阻断大地电子中和' },
            { x: 76, y: 84, txt: '④ 下地→大地电子流入中和落发' }
          ] },
        { src: 'images/l2_static_apps.png', capEn: 'PPT Slide 24 — Real-World Static Applications & Earthing', capCn: 'PPT 第 24 页原图：燃煤电厂静电除尘器（Precipitator）四步原理',
          detailCn: '燃煤电厂烟囱若用物理滤网会堵塞气流，改用静电除尘器四步净化：① 含烟尘废气从底部进入；② 经过高压电栅（Grid）失去电子带上正电；③ 烟尘经过接地金属极板（Earthed plates）时被吸引贴附并中和失电；④ 积灰抖落收集，顶部排出洁净气体！',
          pins: [
            { x: 66, y: 88, txt: '① 含尘废气进入' },
            { x: 78, y: 71, txt: '② 高压电栅使烟尘带电' },
            { x: 88, y: 82, txt: '③ 接地极板吸附并中和烟尘' },
            { x: 92, y: 26, txt: '④ 洁净气体排出烟囱' }
          ] }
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
        },
        {
          code: 'PPT Slide 25 · Optional Additional Plenary (Petrol Nozzle Safety & Lightning Conductor)',
          img: 'images/l2_slide25_plenary.png',
          imgCapEn: 'PPT Slide 25 — Q2 Petrol Filling Nozzle Safety (a–e) & Q3 Lightning Conductor (Click to Zoom)',
          imgCapCn: 'PPT 第 25 页拓展巩固原题：加油枪防静电火花（Q2 a–e）与避雷针原理（Q3 a）（点击放大）',
          qEn: 'Answer Slide 25 Q2 (a)–(e) & Q3 (a):\n2a. Why can flowing petrol/gas become charged up?\n2b. Why would a spark jumping from the nozzle to the car be dangerous?\n2c. Why are you less likely to get a spark if you hold the nozzle against the edge of the filling hole?\n2d. How does a metal wire connecting the nozzle to the ground reduce the chance of a spark?\n2e. How do (c) and (d) reduce the risk of damage to drivers or cars?\n3a. Describe how a lightning conductor on a building reduces the risk of damage.',
          qCn: '完成 PPT 第 25 页全部 6 小问：\n2a. 流动的汽油为什么会带上静电？\n2b. 加油枪与车身之间产生电火花为什么危险？\n2c. 为什么把金属加油枪紧贴油箱口边缘能降低产生火花的概率？\n2d. 沿输油管将加油枪接地的金属导线如何减少火花？\n2e. 说明 (c) 和 (d) 如何保护驾驶员与车辆安全。\n3a. 描述建筑物顶部安装避雷针（Lightning conductor）如何降低雷击损坏风险。',
          ansEn: '2a. Friction between the flowing petrol and the inside of the fuel pipe/nozzle transfers electrons, causing static charge to build up.\n2b. A spark could ignite flammable petrol vapour, causing a fire or explosion.\n2c. Touching the metal nozzle to the metal filling hole lets charge flow continuously between them so no large charge difference builds up to jump an air gap as a spark.\n2d. The metal earthing wire provides a low-resistance conducting path to Earth, safely draining static charge to the ground so it cannot accumulate on the nozzle.\n2e. Both prevent static build-up and eliminate sparks near flammable fuel vapour, stopping fires/explosions that could injure drivers or destroy cars.\n3a. A lightning conductor is a thick metal strip running from the top of the building into the ground; it provides a low-resistance conducting path for huge lightning currents to flow safely to Earth instead of through the building structure, preventing fire and structural damage.',
          ansCn: '【PPT 第 25 页逐问深度精讲】\n• 2a（摩擦起电）：汽油在输油管和油枪内高速流动时与管壁发生剧烈摩擦，导致电子转移并积聚静电。\n• 2b（火灾爆炸风险）：加油口附近弥漫着易燃汽油蒸汽，电火花的高温瞬间即可引燃油气引发火灾甚至爆炸！\n• 2c（等电位接触防跳火）：金属油枪紧贴金属油箱口边缘时，电荷可随时平滑导通中和，不会在空气间隙两端积聚高电压差，从而不易击穿空气产生电火花。\n• 2d（接地线泄放电荷）：沿油管接地的金属导线是极低电阻的导电通路（Earthing），将产生的静电持续安全导入大地，从源头杜绝电荷在油枪上累积。\n• 2e（综合防爆意义）：(c) 与 (d) 共同消除静电积聚与电火花，避免点燃易燃汽油蒸汽，从而保护驾驶员人身安全与车辆免受火灾爆炸损毁。\n• 3a（避雷针原理）：避雷针是从屋顶最高处直通大地的粗金属导体；雷击发生时，它为巨大雷电流提供阻力最小的直通接地路径，使电荷直接安全泄入大地而不流经建筑物墙体和室内电线，从而避免起火与结构损毁！'
        }
      ],
      plenaryEn: 'A bare metal rod held in your hand cannot keep a static charge because metal is a good conductor and the human body (containing water and dissolved ions) can also conduct, allowing electrons to drain straight to Earth (hold it with an insulating handle to charge it!).',
      plenaryCn: '用手直接摩擦裸金属棒无法保留静电，因为金属是良导体，且含有水分与离子的人体也能导电，转移的电子会立即经金属棒与人体导走接地（若握住绝缘手柄隔绝接地，金属棒同样可以带电）。',
      redlineEn: 'EXAM TRAP: In a gold-leaf electroscope, electrons move DOWN the stem when a negative rod approaches — NEVER say positive charges move down!',
      redlineCn: '防坑红线：验电器原理作答时必须写“电子被排斥向下移动”，严禁写“正电荷移动”！'
    },
    {
      id: 'L3',
      slides: 'Slides 26–35',
      wbPages: 'Workbook pp. 22–27 (PDF pp. 26–31)',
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
          en: '3. Task 3.3 Engineering Material Comparison (Conductivity · Cost · Corrosion · Use): Silver (106.4% IACS, very expensive, tarnishes badly → NOT household wires) | Copper (96.9% IACS, cheap, abundant, resists tarnishing → household wiring) | Gold (76.9% IACS, very expensive, NEVER corrodes → microchip & precision contacts) | Aluminium (good conductor, very lightweight & cheap → overhead high-voltage cables).',
          cn: 'Task 3.3 工程选材四金属对照：银（106.4% IACS 导电最强，但极贵且易氧化发黑→不用于家用线）｜铜（96.9% IACS 极接近银、便宜丰富、耐氧化→家用电线首选）｜金（76.9% IACS 极贵但永不腐蚀→芯片微型触点）｜铝（导电良、极轻且低成本→高压架空电缆）。'
        },
        {
          en: '4. Slide 34 Stretch — Why Graphite Conducts: Carbon atoms in graphite bond in flat HEXAGONAL LAYERS (each carbon forms 3 covalent bonds), leaving 1 free DELOCALISED ELECTRON per atom that can move freely between layers to carry current!',
          cn: 'Slide 34 拔高精讲——石墨为何能导电：石墨中的碳原子排成【六边形层状结构】（每个碳只形成 3 个共价键），多出 1 个自由离域电子在层间自由移动，因此成为能导电的非金属特例！'
        }
      ],
      diagrams: [
        { src: 'images/l3_conductor_circuit.png', capEn: 'PPT Slide 29 — Task 3.1 Testing Conductors & Insulators Circuit', capCn: 'PPT 第 29 页原图：Task 3.1 导体/绝缘体测试电路与必考石墨特例',
          detailCn: '用两节电池、开关、灯泡和鳄鱼夹（Crocodile clips）组成串联测试回路：依次夹入钢勺、回形针、石墨棒（Graphite rod）、玻璃棒、木条、瓷盘等。灯泡亮 = 导体（钢、回形针、石墨！）；灯泡灭 = 绝缘体（玻璃、干木头、瓷）。注意石墨是非金属但能导电！',
          pins: [
            { x: 55, y: 63, txt: '🔋 电池（长正短负）' },
            { x: 47, y: 76, txt: '💡 灯泡亮=导体 / 灭=绝缘体' },
            { x: 55, y: 92, txt: '📎 鳄鱼夹夹入待测物（含石墨！）' }
          ] },
        { src: 'images/l3_delocalised_electrons.png', capEn: 'PPT Slide 31 — Metallic "Sea of Delocalised Electrons"', capCn: 'PPT 第 31 页原图：金属微观结构——固定阳离子晶格与自由离域电子海',
          detailCn: '右侧微观图是 IGCSE 必考结构：灰色大球是整齐排列、固定在原位振动的金属正离子（Metal ions，绝不流动）；周围蓝色小点是脱离原子束缚的【自由离域电子海（Sea of delocalised electrons）】。一旦施加电压，电子海整体定向漂移形成电流；而绝缘体的电子被死死锁在原子轨道里无法流动。',
          pins: [
            { x: 32, y: 84, txt: '🏖️ 类比：挤满自由电子的“电子海”' },
            { x: 81, y: 14, txt: '🔵 自由离域电子 (−) 定向漂移导电' },
            { x: 81, y: 54, txt: '⚪ 金属阳离子 (+) 固定在晶格中不移动' }
          ] }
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
        },
        {
          code: 'Task 3.3 & Slide 34 (Engineering Selection & Graphite Structure)',
          qEn: '1. Compare Copper (96.9% IACS), Silver (106.4%), Gold (76.9%), and Aluminium: why is Aluminium chosen for overhead power cables while Gold is chosen for microchip contacts?\n2. Stretch: Explain in terms of structure why graphite conducts electricity even though it is a non-metal.',
          qCn: '1. 结合 Task 3.3 四金属对比：为什么高压架空电缆常用铝，而电脑芯片精密触点常用金？\n2. 拔高题：从微观结构解释非金属石墨为什么能导电。',
          ansEn: '1. Aluminium has good conductivity and is much lighter and cheaper than copper (reducing sag on pylons). Gold never corrodes/oxidises, guaranteeing reliable tiny electrical contacts over years.\n2. Graphite has carbon atoms arranged in hexagonal layers with free delocalised electrons able to move between layers when a voltage is applied.',
          ansCn: '1. 铝导电性良好且密度极低（轻便）成本低，适合远距离架空输电；金化学性质极稳定永不氧化腐蚀，保证芯片微触点长期接触可靠。\n2. 石墨由碳原子构成六边形层状结构，层间存在可自由移动的离域电子，加电压时定向移动形成电流。'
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
      wbPages: 'Workbook pp. 28–33 (PDF pp. 32–37)',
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
        },
        {
          en: '4. Task 4.1 Classic Demo — Visualising Electric Fields: Semolina seeds sprinkled on insulating CASTOR OIL between high-voltage (+) and (−) electrodes become polarised and line up end-to-end along the electric field lines, revealing the invisible field pattern!',
          cn: 'Task 4.1 经典演示（电场线可视化）：在绝缘液体【蓖麻油（Castor oil）】表面撒入【粗粒小麦粉（Semolina seeds）】，接入高压正负电极后，小麦粉微粒受电场极化首尾相连，把看不见的电场线构型清晰显现出来！'
        },
        {
          en: '5. Task 4.3 Consolidation — Irregular Conductors & Ion Current: On a charged irregular conductor, excess charge gathers on the OUTER SURFACE and concentrates most densely at SHARP POINTS (strongest electric field!). Also, when neutral atoms gain/lose electrons they become IONS — a flow of moving ions (e.g. salty water conducting electricity, or lightning through ionised air) IS ALSO an electric current!',
          cn: 'Task 4.3 必考收口（导体尖端与离子电流）：① 带电不规则导体的多余电荷全部分布在【外表面】，且在【尖端处最密集、电场最强】；② 中性原子得失电子变成【离子（Ion）】，定向移动的离子流（如盐溶液导电、闪电击穿电离空气）同样属于电流！（对应题库 PHYS_U3_L4_05～08）',
          warn: true
        }
      ],
      diagrams: [
        { src: 'images/l4_electric_field.png', capEn: 'PPT Slide 38 — Positive (+ Outward) vs Negative (− Inward) Field Lines', capCn: 'PPT 第 38 页原图：孤立正/负点电荷径向电场线（正出负入铁律）',
          detailCn: '电场线箭头永远代表【正试探电荷 (+q) 放入该点所受静电力的方向】：① 左图正电荷 (+) 排斥 +q，故电场线径向向外射出（正出）；② 右图负电荷 (−) 吸引 +q，故电场线径向向内汇聚（负入）；③ 越靠近电荷线条越密，说明电场越强；若放入负电子 (−e)，受力方向与箭头完全相反！',
          pins: [
            { x: 26, y: 16, txt: '🔴 正电荷：电场线径向向外（正出）' },
            { x: 74, y: 16, txt: '🔵 负电荷：电场线径向向内（负入）' },
            { x: 50, y: 88, txt: '📐 越靠近电荷线越密＝场强越强' }
          ] },
        { src: 'images/l4_field_sim.png', capEn: 'PPT Slide 39 — Task 4.2 Electric Field Simulation Investigation', capCn: 'PPT 第 39 页原图：Task 4.2 电场矢量与距离衰减仿真任务指南',
          detailCn: '结合下方内嵌的 Lab 3 可直接完成全部 4 步探究：① 放置一正一负电荷，观察箭头恒由 + 指向 −；② 增加负电荷观察电场线弯向负电荷且永不相交；③④ 拖动探针远离点电荷，发现电场力和电势随距离增大迅速减弱（平方反比衰减规律）。',
          pins: [
            { x: 34, y: 38, txt: '① 检验正→负电场线方向' },
            { x: 34, y: 58, txt: '② 观察多电荷叠加弯曲且不相交' },
            { x: 88, y: 80, txt: '③ 探针越远→电压/场强越弱' }
          ] }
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
        },
        {
          code: 'Task 4.3 (Workbook pp. 32–33 · Sharp Points & Ion Current)',
          qEn: '1. Where on a charged pear-shaped (irregular) metal conductor is the electric field STRONGEST, and how do field lines show this?\n2. When salt dissolves in water, positive and negative ions are free to move. Does a flow of moving ions count as an electric current? Give another real-world example.',
          qCn: '1. 一个带电的梨形（不规则）金属导体，哪一处电场最强？电场线图上如何体现？\n2. 食盐溶于水后产生可自由移动的正负离子，定向移动的离子流算不算电流？再举一个自然界中的例子。',
          ansEn: '1. Strongest at the SHARPEST POINT on the outer surface — shown by electric field lines being drawn CLOSEST TOGETHER (most concentrated) there.\n2. YES! Electric current is any flow of charged particles (not only electrons in metals). Moving ions in salty water or ionised air during LIGHTNING are both electric currents.',
          ansCn: '1. 在外表面【最尖锐的尖端处】电场最强——电场线图上表现为该处线条【最密集】。\n2. 算！电流的本质是任何带电粒子的定向移动（不仅限于金属中的电子）。盐溶液中的离子移动、以及【闪电】中电离空气的离子流，都属于电流。'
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
      wbPages: 'Workbook pp. 34–39 (PDF pp. 38–43)',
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
        { src: 'images/l5_current_flow.gif', capEn: 'PPT Slide 46 — Charge Flow Around a Closed Metal Circuit', capCn: 'PPT 第 46 页原图：闭合回路中自由电子流动动画精讲',
          detailCn: '仔细观察动画细节：① 开关必须闭合（Closed Circuit）形成完整回路才有电流；② 蓝色带负电的自由电子从电池负极 (−) 出发，流经开关和灯泡回到正极 (+)——这与传统电流（+ → −）方向恰好相反！③ 电子流过灯泡只传递能量使灯丝发光发热，电子本身绝对不会被“用掉”，回路各处电流大小完全相等！',
          pins: [
            { x: 24, y: 40, txt: '🔋 电池负极(−)推动电子流出' },
            { x: 51, y: 82, txt: '🔌 开关闭合形成完整回路' },
            { x: 80, y: 34, txt: '💡 电子传递能量发光，数量守恒不被消耗' }
          ] },
        { src: 'images/l5_current_size.gif', capEn: 'PPT Slide 47 — Smaller Current vs Larger Current Comparison', capCn: 'PPT 第 47 页原图：大电流 vs 小电流微观对比（I = Q / t 直观图像）',
          detailCn: '电流 I = Q / t 的本质是“每秒通过导线横截面的电荷量（单位：安培 A = 库仑/秒 C/s）”：左管同一秒内通过截面的电荷数量多，即大电流（Large Current）；右管同一秒内通过截面的电荷数量少，即小电流（Small Current）。1 A 相当于每秒流过约 6.24 × 10¹⁸ 个电子！',
          pins: [
            { x: 25, y: 50, txt: '🔴 大电流：每秒通过电荷多（Q/t 大）' },
            { x: 75, y: 50, txt: '🔵 小电流：每秒通过电荷少（Q/t 小）' }
          ] }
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
      slides: 'Slides 56–57 · Housekeeping',
      wbPages: 'Workbook pp. 40–48 (PDF pp. 44–52)',
      titleEn: 'Lesson 6: Housekeeping — L1–L5 Four-Module Review & Real-World Research',
      titleCn: '第 6 课：期中复盘（Task 6.1–6.4 四大模块清算 + Task 6.5 真实电学研究）',
      keywords: ['Task 6.1 Charge 电荷', 'Task 6.2 Transfer 电荷转移', 'Task 6.3 Electric Fields 电场', 'Task 6.4 Current 电流', 'Task 6.5 Research 真实电学探究'],
      starter: {
        en: 'Look back through Lessons 1–5 (Tasks 6.1–6.4): which module felt hardest — (1) Charge, (2) Transferring charge, (3) Electric fields, or (4) Current & Q = I t unit conversions?',
        cn: '对照练习册 Task 6.1–6.4 回顾前五课：哪一个模块最容易失分——(1) 电荷、(2) 电荷转移、(3) 电场还是 (4) 电流与 Q = I t 单位换算？'
      },
      lo: {
        allEn: 'Consolidate all four L1–L5 modules (Task 6.1 Charge, 6.2 Transfer, 6.3 Electric Fields, 6.4 Current) with zero misconceptions.',
        allCn: '完成 Task 6.1–6.4 四大模块知识清算，清零科学误区。',
        mostEn: 'Connect microscopic electron models across static electricity, conduction, electric fields, and circuit current.',
        mostCn: '用“电子”主线串联静电起电、导体导电、电场受力与闭合回路电流。',
        someEn: 'Investigate one real-world electricity context (Task 6.5) and transition smoothly into Lesson 7 Circuit Diagrams.',
        someCn: '完成 Task 6.5 真实世界电学专题研究，无缝衔接第 7 课电路图与元件符号。'
      },
      concepts: [
        {
          en: '1. Task 6.1 & 6.2 Consolidation (Charge & Transferring Charge): Atoms start neutral; rubbing insulators transfers ONLY outer electrons (−), never protons (+). Like charges repel (the ONLY 100% proof both objects are charged); opposite charges attract (and charged objects also attract neutral objects by induction). Earthing drains static safely via a low-resistance conductor.',
          cn: 'Task 6.1 电荷 & Task 6.2 电荷转移复盘：摩擦起电只转移外层电子（质子绝不移动）；只有“同种相斥”才能 100% 证明两物体都带电（相吸可能是静电感应）；接地（Earthing）用低电阻导体安全泄放静电防火花。'
        },
        {
          en: '2. Task 6.3 & 6.4 Consolidation (Electric Fields & Current): Electric field lines point + → − (force on positive test charge +q), never cross, and crowd closest at sharp points. Conductors (metals & graphite) have free delocalised electrons; insulators have tightly bound electrons. Current I = Q / t (1 A = 1 C/s), measured by an ammeter in series; conventional current (+ → −) opposes electron flow (− → +).',
          cn: 'Task 6.3 电场 & Task 6.4 电流复盘：电场线正出负入（+q 受力方向）、永不相交、尖端最密；导体（金属/石墨）靠自由离域电子导电，绝缘体电子紧束缚；电流 I = Q/t（1 A = 1 C/s），电流表串联测量，传统电流（+ → −）与电子流（− → +）反向。',
          warn: true
        },
        {
          en: '3. Task 6.5 Five Real-World Electricity Research Topics (Workbook pp. 46–48): ① Lightning & Lightning Conductors (charge separation in storm clouds + earthing path); ② Electrostatic Paint Spraying (charged paint droplets repel to form an even mist and attract to earthed car body); ③ Inkjet Printers & Photocopiers (electrostatic deflection & toner attraction); ④ Electrostatic Precipitators (removing flue ash in coal power stations); ⑤ Antistatic Wrist Straps & Aircraft Refuelling Earthing (preventing sparks & microchip ESD damage).',
          cn: 'Task 6.5 五大真实世界电学研究专题（Workbook pp. 46–48）：① 闪电与避雷针（云层摩擦带电 + 粗金属条低阻接地）；② 汽车静电喷漆（带同种电漆雾互斥均匀雾化并被接地车身吸附，省漆无死角）；③ 喷墨打印机与复印机（静电场偏转墨滴 / 碳粉吸附成像）；④ 燃煤电厂静电除尘（高压电栅带电 + 接地极板吸附烟灰）；⑤ 防静电手环与飞机加油接地（防电火花引燃燃油及防静电击穿精密芯片）。'
        }
      ],
      diagrams: [],
      labNum: null,
      tasks: [
        {
          code: 'Task 6.1–6.4 Mid-Unit Synthesis Check (L1–L5)',
          qEn: 'Connect all four review modules in 4 quick questions:\n(1) [6.1/6.2] Which particle moves in static charging, and why does ONLY repulsion prove both objects are charged?\n(2) [6.2] Which non-metal conducts electricity and why?\n(3) [6.3] Which way do electric field lines point, and which way does an electron accelerate in a field pointing RIGHT?\n(4) [6.4] Find charge Q when 0.5 A flows for 2 minutes.',
          qCn: '一题速测 Task 6.1–6.4 全部底线：\n(1) [6.1/6.2] 摩擦起电移动什么粒子？为何只有相斥能 100% 证明两物体都带电？\n(2) [6.2] 哪种非金属能导电？微观原因是什么？\n(3) [6.3] 电场线方向如何规定？向右电场中的电子向哪边受力？\n(4) [6.4] 0.5 A 电流流过 2 分钟，求总电荷量 Q。',
          ansEn: '(1) Outer electrons (−) only (NEVER protons). Attraction can happen with a neutral object via induction, whereas repulsion requires like charges on BOTH objects.\n(2) Graphite — carbon atoms form hexagonal layers with free delocalised electrons between layers.\n(3) Out of (+) into (−) (force on +q). A negative electron experiences force to the LEFT (opposite to the field).\n(4) t = 2 × 60 = 120 s → Q = 0.5 × 120 = 60 C.',
          ansCn: '(1) 仅核外电子（质子绝不移动）。相吸可能是带电体感应吸引中性物体，只有相斥才能确认双方均带同种电荷。\n(2) 石墨——六边形层状结构层间含自由离域电子。\n(3) 正出负入（正试探电荷受力方向）；负电子受力向左（与电场线反向）。\n(4) t = 120 s → Q = 0.5 × 120 = 60 C。'
        },
        {
          code: 'Task 6.5 (Real-World Application Explain)',
          qEn: 'In electrostatic car paint spraying, why are the paint droplets given a negative charge while the metal car body is earthed (or slightly positive)? Give TWO advantages.',
          qCn: '在汽车静电喷漆中，为什么要让油漆雾滴带负电，同时将金属车身接地（或带正电）？写出两条工程优势。',
          ansEn: '1. All paint droplets have the same (−) charge so they REPEL each other, spreading into a fine, even mist.\n2. Droplets are ATTRACTED to the opposite/earthed car body (even around edges and corners), giving an even coat with much less wasted paint.',
          ansCn: '1. 油漆雾滴同带负电互相排斥，自动分散成极其均匀细腻的漆雾；\n2. 带电漆雾被异种电荷/接地车身强烈吸引（连背面和边角都能均匀覆盖），大幅减少油漆浪费与空气污染。'
        }
      ],
      plenaryEn: 'Housekeeping complete! Click Next Lesson to start Lesson 7 (Circuit Diagrams & 16 Components) or jump into our 11-Lab Suite & 155-Question Exam Rush Hall.',
      plenaryCn: '前六课复盘完毕！点击“下一课”进入第 7 课（电路图与 16 大元件符号），或直达 11 大互动实验台与 155 题冲刺大厅！',
      redlineEn: 'FOUR NEVER-FORGET REDLINES: ① Only electrons move; ② Insulators have tightly bound electrons; ③ Field lines + → − never cross; ④ Convert minutes to seconds in Q = It.',
      redlineCn: '考前四大铁律：① 只转移电子；② 绝缘体电子紧束缚；③ 电场线正出负入永不相交；④ Q=It 时间必化秒。'
    },
    {
      id: 'L7',
      slides: 'Workbook L7 · Tasks 7.1–7.3',
      wbPages: 'Workbook pp. 49–54 (PDF pp. 53–58)',
      titleEn: 'Lesson 7: Circuit Diagrams, 16 Component Symbols & Fault Finding',
      titleCn: '第 7 课：标准电路图画法、16 大元件符号与电路故障诊所',
      keywords: ['Circuit Symbol 元件符号', 'Cell vs Battery 电池/电池组', 'Diode 二极管', 'Fuse 保险丝', 'Ammeter / Voltmeter 电流表/电压表', 'Fault Finding 故障排查'],
      starter: {
        en: '1. Why do engineers across the world draw standard circuit SYMBOLS instead of realistic 3D pictures of bulbs and batteries?\n2. In a cell symbol, is the LONGER thin line the positive (+) or negative (−) terminal?',
        cn: '1. 为什么全球工程师都用统一电路符号而不是画灯泡、电池的实物简笔画？\n2. 在单节电池符号中，较长较细的竖线代表正极 (+) 还是负极 (−)？'
      },
      lo: {
        allEn: 'Recognise and draw the 16 standard IGCSE circuit symbols (Task 7.1) using ruler straight lines.',
        allCn: '规范识别并绘制 Task 7.1 的 16 个标准电路元件符号。',
        mostEn: 'Construct clean rectangular circuit diagrams (Task 7.2) following all international drawing rules.',
        mostCn: '严格遵守国际规范绘制直角闭合电路图（Task 7.2）。',
        someEn: 'Diagnose and fix real circuit faults (Task 7.3: open circuit, voltmeter in series, reversed diode, opposing cells).',
        someCn: '快速诊断并修复 Task 7.3 四大经典电路故障（开路、电压表误串联、二极管反接、电池反接抵消）。'
      },
      concepts: [
        {
          en: '1. Four Golden Circuit Drawing Rules (Task 7.2): ① Always use a RULER and sharp pencil to draw straight wires meeting at 90° RIGHT ANGLES (rectangular box). ② Ensure a COMPLETELY CLOSED loop with zero gaps where wires meet components. ③ NEVER place any component on a corner! ④ In a cell symbol, LONG thin line = Positive (+), SHORT thick line = Negative (−).',
          cn: '电路图绘制四大铁律（Task 7.2）：① 必须用直尺画横平竖直的 90° 直角矩形导线；② 导线与元件连接严密无断口（闭合回路）；③ 严禁把任何元件画在拐角处！④ 电池符号“长细正 (+)、短粗负 (−)”。',
          warn: true
        },
        {
          en: '2. Task 7.1 — 16 Core Component Symbols & Functions (Group A · Sources & Meters): ① Cell (single chemical energy source); ② Battery (2+ cells in series, dashed middle); ③ DC Power Supply (+ / − steady one-way); ④ AC Power Supply (sine wave ~); ⑤ Open / Closed Switch (breaks/completes loop); ⑥ Lamp / Bulb (circle with ×, converts electrical energy to light & heat); ⑦ Ammeter (A in circle — ALWAYS in SERIES, very low resistance); ⑧ Voltmeter (V in circle — ALWAYS in PARALLEL, very high resistance).',
          cn: 'Task 7.1 必背 16 大元件（上篇 · 电源/开关/仪表）：① 单节电池 Cell；② 电池组 Battery（两节及以上串联）；③ 直流电源 DC supply；④ 交流电源 AC supply（波浪线 ~）；⑤ 断开/闭合开关 Switch；⑥ 灯泡 Lamp（圆圈加 ×）；⑦ 电流表 Ammeter（必须串联，电阻极小）；⑧ 电压表 Voltmeter（必须并联，电阻极大）。'
        },
        {
          en: '3. Task 7.1 — 16 Core Component Symbols & Functions (Group B · Resistors, Control & Safety): ⑨ Fixed Resistor (plain rectangle — limits current); ⑩ Variable Resistor / Rheostat (rectangle + diagonal arrow — adjusts current); ⑪ Fuse (rectangle with wire running straight through — melts to break circuit if current is too high); ⑫ Diode (triangle + bar — allows current in ONE direction only, arrow direction); ⑬ LED (diode + two outward light arrows — emits light when forward-biased); ⑭ Thermistor (resistor + hockey-stick line — resistance drops as temperature rises); ⑮ LDR (resistor in circle + two inward light arrows — resistance drops in bright light); ⑯ Motor (M in circle — electrical → kinetic energy).',
          cn: 'Task 7.1 必背 16 大元件（下篇 · 电阻/控制/安全）：⑨ 定值电阻 Fixed resistor（矩形）；⑩ 滑动变阻器 Variable resistor（矩形加斜箭头）；⑪ 保险丝 Fuse（导线贯穿矩形，过流熔断保护）；⑫ 二极管 Diode（三角形加竖杠，单向导电）；⑬ 发光二极管 LED（二极管加向外光箭头）；⑭ 热敏电阻 Thermistor（温度升→电阻降）；⑮ 光敏电阻 LDR（光照强→电阻降）；⑯ 电动机 Motor（圆圈 M，电能→动能）。'
        }
      ],
      diagrams: [],
      labNum: 9,
      labTitleEn: 'Lab 9 (Fault Clinic Tab): Interactive L7 Circuit Fault Diagnosis',
      labTitleCn: '嵌入式互动实验 9（切换至“L7 电路故障诊所”）：四大故障实时排雷',
      tasks: [
        {
          code: 'Task 7.1 (Workbook pp. 49–50 · Symbol Check)',
          qEn: 'Distinguish these easily confused symbol pairs:\n(a) Fixed resistor vs Fuse.\n(b) Diode vs LED.\n(c) Ammeter connection vs Voltmeter connection.',
          qCn: '区分三组极易画混的元件符号与接法：\n(a) 定值电阻 vs 保险丝；\n(b) 普通二极管 vs 发光二极管（LED）；\n(c) 电流表接法 vs 电压表接法。',
          ansEn: '(a) Fixed resistor is a hollow rectangle (wire stops at both ends); a FUSE has the straight wire running CONTINUOUSLY through the middle of the rectangle.\n(b) Both have the triangle + bar, but an LED adds TWO small arrows pointing OUTWARD (representing emitted light).\n(c) Ammeter is always connected IN SERIES; Voltmeter is always connected IN PARALLEL across a component.',
          ansCn: '(a) 定值电阻是空心矩形（导线止于两侧），保险丝的导线直接贯穿矩形正中；\n(b) 二极管为三角形+竖杠，LED 在此基础上多出两道向外射出的光线小箭头；\n(c) 电流表必须串联接入主路，电压表必须并联跨接在元件两端。'
        },
        {
          code: 'Task 7.3 (Workbook pp. 53–54 · Circuit Fault Clinic)',
          qEn: 'In each faulty circuit below, the bulb fails to light. State the fault AND how to fix it:\n(1) Switch is left open / wire gap.\n(2) Voltmeter is connected in SERIES with the bulb.\n(3) Two 1.5 V cells are placed positive-to-positive (+ facing +).\n(4) A diode points against the conventional current direction.',
          qCn: '以下 4 个故障电路中灯泡都不亮，请分别指出故障原因与修复方法（可在上方 Lab 9 故障诊所实时验证）：\n(1) 开关断开/导线有断口；\n(2) 电压表串联在灯泡主路上；\n(3) 两节 1.5 V 电池正极对正极放置；\n(4) 二极管箭头逆着传统电流方向。',
          ansEn: '(1) Open circuit — no complete loop for charge to flow. Fix: close the switch / reconnect wire.\n(2) A voltmeter has VERY HIGH resistance, blocking current in series (almost 0 A). Fix: move voltmeter IN PARALLEL across the bulb.\n(3) Opposing cells cancel out (1.5 V − 1.5 V = 0 V net EMF). Fix: reverse one cell so + connects to − (3.0 V).\n(4) Reverse-biased diode blocks current completely. Fix: flip the diode so its arrow points from + to −.',
          ansCn: '(1) 开路故障：回路断开无电流→闭合开关或接好断线。\n(2) 电压表误串联：电压表内阻极大几乎阻断全部电流→改为并联跨接在灯泡两端。\n(3) 电池反接抵消：净电动势 1.5 − 1.5 = 0 V→将其中一节反向使首尾相连（+ 接 −）得 3.0 V。\n(4) 二极管反偏阻断：二极管只允许单向导通→翻转二极管使箭头顺着传统电流（+ → −）方向。'
        }
      ],
      plenaryEn: 'A great circuit diagram is rectangular, closed, drawn with a ruler, has zero components on corners, and wires ammeters in series & voltmeters in parallel.',
      plenaryCn: '满分电路图口诀：直尺直角、严密闭合、拐角禁放元件、电流表串联、电压表并联！',
      redlineEn: 'EXAM TRAP: Putting a voltmeter in SERIES blocks the circuit because of its huge resistance; and never draw a component right on a 90° corner!',
      redlineCn: '防坑红线：电压表严禁串联进主路（内阻极大断流）；画图时严禁把元件画在直角拐角上！'
    },
    {
      id: 'L8',
      slides: 'Workbook L8 · Tasks 8.1–8.3',
      wbPages: 'Workbook pp. 55–62 (PDF pp. 59–66)',
      titleEn: 'Lesson 8: Metallic Conduction, AC vs DC & Oscilloscope Traces',
      titleCn: '第 8 课：金属导电、交流/直流对比、电流之战与示波器读数（f = 1/T）',
      keywords: ['Direct Current 直流 (DC)', 'Alternating Current 交流 (AC)', 'Oscilloscope 示波器', 'Period 周期 (T)', 'Frequency 频率 (f = 1/T)', 'HVDC 高压直流'],
      starter: {
        en: '1. Does a wall socket (mains electricity) supply the same type of current as a AA battery in a torch?\n2. If you flip a battery around in a simple DC circuit, what happens to the direction of current?',
        cn: '1. 墙上插座里的市电与手电筒里的干电池提供的是同一种电流吗？\n2. 如果把直流电路里的电池正负极反接，电流方向会发生什么变化？'
      },
      lo: {
        allEn: 'Distinguish Direct Current (DC, one direction) from Alternating Current (AC, periodically reversing direction).',
        allCn: '准确区分直流电（DC，单向恒定）与交流电（AC，周期性往复反向）。',
        mostEn: 'Interpret oscilloscope traces (Task 8.1–8.2): flat horizontal line for DC (flips below 0 V when battery is reversed) vs sine wave for AC.',
        mostCn: '熟练判读示波器波形（Task 8.1–8.2）：DC 水平直线（反接翻至负半轴）vs AC 正弦波。',
        someEn: 'Measure period T from an oscilloscope time-base grid (Task 8.3) and calculate frequency f = 1 / T, plus evaluate Tesla vs Edison & modern HVDC.',
        someCn: '从示波器网格读取完整周期 T 并精确计算频率 f = 1/T，并能评析特斯拉 vs 爱迪生“电流之战”与现代 HVDC。'
      },
      concepts: [
        {
          en: '1. Metallic Conduction & DC vs AC: In a metal wire, free delocalised electrons carry charge. In DIRECT CURRENT (DC — cells, batteries, solar panels), electrons drift steadily in ONE direction only. In ALTERNATING CURRENT (AC — mains wall sockets, UK/China 50 Hz, US 60 Hz), electrons oscillate BACK AND FORTH around fixed positions as the polarity reverses periodically.',
          cn: '金属导电与 DC/AC 本质：金属靠自由离域电子导电。直流电（DC，如电池/太阳能板）电子沿单一方向稳定漂移；交流电（AC，如家用市电 50 Hz）极性周期性反转，电子在原地来回往复振荡！'
        },
        {
          en: '2. Reading Oscilloscope Traces (Task 8.1–8.3): Horizontal axis = Time (e.g. 1 s/div); Vertical axis = Voltage (V). A steady DC cell gives a FLAT horizontal line above 0 V; adding cells raises the line height; REVERSING the battery flips the line to the NEGATIVE half-axis (−V)! An AC trace is a repeating SINE WAVE: Period T (seconds) = time for ONE complete cycle (crest-to-crest); Frequency f = 1 / T (in Hertz, Hz = cycles per second).',
          cn: '示波器波形读数铁律（Task 8.1–8.3）：横轴时间、纵轴电压。DC 为水平直线（加电池升高，反接电池翻至 0 V 下方负半轴）；AC 为周期正弦波：周期 T = 1 个完整波耗时（秒），频率 f = 1 / T（单位赫兹 Hz = 每秒完整周期数）。',
          warn: true
        },
        {
          en: '3. History & Modern Grid (Workbook p. 57 — War of the Currents): In the 1880s, Thomas Edison championed DC, but low-voltage DC suffered huge heating losses beyond ~1 mile (~1.6 km). Nikola Tesla & George Westinghouse championed AC because transformers could easily step AC voltage up for low-loss long-distance transmission and step it back down safely for homes. Today, modern electronics enable HVDC (High-Voltage DC) for ultra-long subsea cables & interconnecting grids with even lower loss!',
          cn: '科学史与现代电网（电流之战）：1880 年代爱迪生力推直流电，但低压 DC 输送超约 1 英里即损耗惨重；特斯拉力推交流电，借助变压器轻松升压远程低损输电、入户降压而胜出。而今借助大功率电力电子技术，超长跨海与跨洲输电正广泛应用高压直流（HVDC）！'
        }
      ],
      diagrams: [],
      labNum: 9,
      labTitleEn: 'Lab 9: Live AC/DC Oscilloscope (1 s/div) & Free-Electron Drift Simulator',
      labTitleCn: '嵌入式互动实验 9：AC/DC 实时示波器（1 s/格，支持反接电池与 T/f 读数）',
      tasks: [
        {
          code: 'Task 8.1–8.2 (Workbook pp. 58–60 · DC Reversal & Trace Height)',
          qEn: '1. A single 1.5 V cell produces a flat line 1.5 divisions ABOVE the 0 V centre axis on an oscilloscope. Describe what happens to the trace when:\n(a) You connect TWO 1.5 V cells in series.\n(b) You reverse the connections to the single 1.5 V cell.\n2. How does the motion of free electrons in an AC wire differ from a DC wire?',
          qCn: '1. 一节 1.5 V 电池在示波器 0 V 中轴上方 1.5 格处画出一条水平直线。描述下列变化后的波形：\n(a) 串联接入两节 1.5 V 电池；\n(b) 将这节 1.5 V 电池正负极反接。\n2. AC 导线与 DC 导线中自由电子的运动方式有何不同？',
          ansEn: '1. (a) Flat horizontal line rises to 3.0 divisions ABOVE 0 V (double the voltage).\n(b) Flat horizontal line flips to 1.5 divisions BELOW the 0 V axis (−1.5 V, reversed polarity).\n2. In DC, free electrons drift continuously in one direction; in AC, they oscillate back and forth about fixed positions.',
          ansCn: '1. (a) 水平直线上升至 0 V 上方 3.0 格（电压加倍）；\n(b) 水平直线翻转至 0 V 轴下方 1.5 格（−1.5 V，极性反向）。\n2. DC 中自由电子持续单向漂移；AC 中自由电子原地往复来回振荡。'
        },
        {
          code: 'Task 8.3 (Workbook pp. 61–62 · Period T & Frequency f = 1 / T)',
          qEn: 'On an oscilloscope set to 1.0 s per large square (div):\n(a) An AC wave completes ONE full cycle across 2.0 large squares. Find period T and frequency f.\n(b) Another AC wave has frequency f = 0.25 Hz. How many seconds is one full period T?\n(c) UK/China mains electricity is 50 Hz. Calculate its period T.',
          qCn: '在横轴 1.0 秒/大格的示波器上：\n(a) 某交流波 1 个完整周期占 2.0 大格，求周期 T 与频率 f；\n(b) 另一交流波频率 f = 0.25 Hz，求 1 个完整周期 T；\n(c) 中国/英国市电频率 50 Hz，求周期 T。',
          ansEn: '(a) T = 2.0 s → f = 1 / T = 1 / 2.0 = 0.50 Hz.\n(b) T = 1 / f = 1 / 0.25 = 4.0 s (4 large squares per cycle).\n(c) T = 1 / 50 = 0.02 s (20 ms — direction reverses 100 times every second!).',
          ansCn: '(a) T = 2.0 s → f = 1 / 2.0 = 0.50 Hz；\n(b) T = 1 / 0.25 = 4.0 s（占 4 大格）；\n(c) T = 1 / 50 = 0.02 s（每秒 50 个周期，即每秒改变方向 100 次！）。'
        }
      ],
      plenaryEn: 'DC = steady one-way flow (flat line); AC = periodic back-and-forth oscillation (sine wave) governed by f = 1 / T.',
      plenaryCn: '一句话收口：DC 单向平直、反接翻负轴；AC 往复正弦、周期频率互倒数 f = 1/T！',
      redlineEn: 'EXAM TRAP: Period T is ONE FULL wave (crest → trough → next crest), NOT half a wave (zero-to-zero)! Always double-check before doing f = 1 / T.',
      redlineCn: '防坑红线：周期 T 必须数【完整的一个波（波峰到下一波峰）】，切勿只数半个波！'
    },
    {
      id: 'L9',
      slides: 'Workbook L9 · Tasks 9.1–9.2',
      wbPages: 'Workbook pp. 63–67 (PDF pp. 67–71)',
      titleEn: 'Lesson 9: Electromotive Force (EMF) & Potential Difference (PD)',
      titleCn: '第 9 课：电动势（EMF）、电势差（PD）与电压表并联测量',
      keywords: ['EMF 电动势 (E)', 'Potential Difference 电势差 (V)', 'Volt 伏特 (1 V = 1 J/C)', 'Voltmeter 电压表', 'In Parallel 并联', 'Work Done 能量转移 (W)'],
      starter: {
        en: '1. What does "1.5 V" printed on the side of an AA battery actually mean in terms of ENERGY and CHARGE?\n2. If current is the rate of flow of charge, what is the "push" or energy given to each coulomb of charge?',
        cn: '1. 干电池侧面印着的“1.5 V”在能量与电荷层面上究竟代表什么含义？\n2. 电流是电荷流动的快慢，那么给每库仑电荷提供的“能量推力”又叫什么？'
      },
      lo: {
        allEn: 'State that voltage (EMF & PD) is measured in Volts (V) using a voltmeter connected IN PARALLEL.',
        allCn: '知道电动势与电势差均以伏特（V）为单位，使用电压表并联测量。',
        mostEn: 'Define 1 Volt = 1 Joule per Coulomb (1 V = 1 J/C) and distinguish EMF (source) from PD (component).',
        mostCn: '准确定义 1 V = 1 J/C，清晰区分电源电动势（EMF）与元件电势差（PD）。',
        someEn: 'Explain why a cell terminal voltage reads maximum (full EMF) on open circuit and slightly drops under load.',
        someCn: '解释为何电池开路时测得最大电压（完整 EMF），接入负载闭合回路后端电压会略微下降。'
      },
      concepts: [
        {
          en: '1. What Is 1 Volt? (Task 9.2 Core): Voltage is the WORK DONE (energy transferred, W) per unit CHARGE (Q). 1 Volt = 1 Joule per Coulomb (1 V = 1 J/C). For example, a 6 V battery gives 6 Joules of electrical energy to EVERY 1 Coulomb of charge passing through it!',
          cn: '1 伏特的物理本质（Task 9.2 核心）：电压 = 每单位电荷（1 C）所转移的能量（Work Done, W），即 1 V = 1 J/C！例如 6 V 电池会给流过它的每 1 库仑电荷装填 6 焦耳的电能。'
        },
        {
          en: '2. EMF vs Potential Difference (PD): Both are measured in Volts (V), but at DIFFERENT places in the circuit! • EMF (Electromotive Force, E): electrical work done BY A SOURCE (cell/battery) in moving unit charge around a complete circuit (energy GAINED per coulomb — chemical → electrical). • Potential Difference (PD, V): work done BY UNIT CHARGE passing THROUGH A COMPONENT (bulb/resistor) (energy RELEASED per coulomb — electrical → light/heat).',
          cn: '电动势 EMF vs 电势差 PD 精准辨析：两者单位都是伏特（V），但角色相反——① EMF（电动势 E）：电源给每库仑电荷“充能”（化学能→电能），是驱动全回路的源头电压；② PD（电势差 V）：每库仑电荷流经用电器（灯泡/电阻）时“放能”（电能→光/热能）。',
          warn: true
        },
        {
          en: '3. Voltmeter Connection & Open-Circuit Rule (Task 9.1): A voltmeter MUST always be connected IN PARALLEL (across the two sides of a cell or component) so it compares the energy per coulomb entering vs leaving. Across an unconnected (open-circuit) cell, it reads the maximum EMF; when the switch closes and current flows, terminal PD across the cell can dip slightly because a tiny bit of energy is lost inside the cell itself.',
          cn: '电压表并联与开路规则（Task 9.1）：电压表必须【并联】跨接在电源或元件两端，以对比电荷进入前后的能量差！电池未接负载（开路）时测得最大电动势 EMF；闭合回路通电后，由于电池内部自身也有微小耗能，端电压会略微下降。'
        }
      ],
      diagrams: [],
      labNum: 10,
      labTitleEn: 'Lab 10: EMF vs PD Energy-Carrier Animation & Parallel Voltmeter',
      labTitleCn: '嵌入式互动实验 10：1 C 电荷能量搬运动画与电压表并联跨接演示',
      tasks: [
        {
          code: 'Task 9.2 (Workbook pp. 66–67 · EMF vs PD Distinction)',
          qEn: '1. State the definition of 1 Volt in words.\n2. A 9 V battery is connected to a single lamp. In terms of energy and coulombs, explain the difference between:\n(a) the 9 V EMF of the battery, and\n(b) the 9 V potential difference (PD) across the lamp.',
          qCn: '1. 用文字写出 1 伏特（1 V）的定义。\n2. 一节 9 V 电池只接一个灯泡。从“每库仑电荷与焦耳能量”的角度区分：\n(a) 电池的 9 V 电动势（EMF）；\n(b) 灯泡两端的 9 V 电势差（PD）。',
          ansEn: '1. 1 Volt is 1 Joule of work done (energy transferred) per Coulomb of charge (1 V = 1 J/C).\n2. (a) EMF (9 V): the battery supplies 9 J of electrical energy to every 1 C of charge (chemical → electrical).\n(b) PD (9 V): every 1 C of charge transfers 9 J of electrical energy into light and thermal energy as it passes through the lamp.',
          ansCn: '1. 1 伏特 = 每 1 库仑电荷转移 1 焦耳能量（1 V = 1 J/C）。\n2. (a) 电池 EMF = 9 V：电池将化学能转化为电能，给每 1 C 电荷提供 9 J 电能；\n(b) 灯泡 PD = 9 V：每 1 C 电荷流过灯泡时释放 9 J 电能转化为光能与热能。'
        },
        {
          code: 'Task 9.1 (Measuring Voltage Safely)',
          qEn: 'A student wants to measure the potential difference across a resistor. Should the voltmeter be placed in series or in parallel? Explain what happens if placed incorrectly.',
          qCn: '一位同学想测电阻两端的电势差，电压表应串联还是并联？若接错会发生什么？',
          ansEn: 'Connect the voltmeter IN PARALLEL across the resistor. If placed in series, its extremely high resistance stops almost all current from flowing in the circuit.',
          ansCn: '必须并联跨接在电阻两端。若误串联进主路，电压表极大的内阻会几乎完全阻断回路电流！'
        }
      ],
      plenaryEn: 'EMF = energy GAINED per coulomb at the source; PD = energy TRANSFERRED per coulomb at a component; BOTH are measured in Volts (1 V = 1 J/C) with a voltmeter in parallel.',
      plenaryCn: '一句话收口：电源充能叫 EMF、元件放能叫 PD，本质都是 J/C，电压表永远并联！',
      redlineEn: 'EXAM TRAP: Despite the word "Force" in Electromotive Force, EMF is NOT a mechanical force in Newtons — it is energy per unit charge measured in Volts (J/C)!',
      redlineCn: '防坑红线：EMF（电动势）虽然英文含 Force，但它绝不是牛顿（N）表示的机械力，而是单位电荷的能量（J/C = V）！'
    },
    {
      id: 'L10',
      slides: 'Workbook L10 · Tasks 10.1–10.4',
      wbPages: 'Workbook pp. 68–77 (PDF pp. 72–81)',
      titleEn: 'Lesson 10: EMF & PD Calculations (V = W / Q & Two-Step Energy Problems)',
      titleCn: '第 10 课：EMF 与电势差公式计算（严格使用 W：V = W/Q 与两步联立计算）',
      keywords: ['E = W / Q', 'V = W / Q', 'W = V × Q', 'Q = W / V', 'Work Done 功/能量 (W, J)', 'Two-Step Calculation 两步联立'],
      starter: {
        en: '1. If a 12 V car battery gives 12 J to every 1 C of charge, how much energy (Work Done W) does it transfer to 20 C of charge?\n2. Which equation from Lesson 5 links charge Q, current I, and time t?',
        cn: '1. 如果 12 V 车载电池给每 1 C 电荷提供 12 J 能量，那么 20 C 电荷共转移多少能量（Work Done, W）？\n2. 第 5 课学过哪个公式把电荷 Q、电流 I 和时间 t 联系起来？'
      },
      lo: {
        allEn: 'Recall and use V = W / Q and E = W / Q with correct SI units (V, J, C).',
        allCn: '准确记忆并运用学校标准符号公式 V = W / Q 与 E = W / Q（单位 V、J、C）。',
        mostEn: 'Rearrange the formula triangle cleanly to find W = V × Q and Q = W / V (Tasks 10.1–10.2).',
        mostCn: '熟练变形公式三角求 W = V × Q 与 Q = W / V（Tasks 10.1–10.2）。',
        someEn: 'Solve two-step exam problems combining Q = I × t and W = V × Q with minutes → seconds conversion (Tasks 10.3–10.4).',
        someCn: '熟练攻克 Task 10.3–10.4 两步联立压轴计算题（先 Q = I × t 化秒，再 W = V × Q）。'
      },
      concepts: [
        {
          en: '1. School Standard Equation Triangle (Strictly Using W for Work Done!): V = W / Q (for PD) and E = W / Q (for EMF) → Rearrangements: W = V × Q  |  Q = W / V. Units: W = Work Done / Energy transferred in Joules (J), Q = Charge in Coulombs (C), V or E = Voltage in Volts (V).',
          cn: '校内统一符号公式三角（严格用 W 表示 Work Done 功/能量，避免与 EMF 的 E 混淆！）：V = W / Q（或 E = W / Q）→ 变形 W = V × Q、Q = W / V。单位：W 焦耳（J）、Q 库仑（C）、V/E 伏特（V）。',
          warn: true
        },
        {
          en: '2. Two-Step Master Strategy (Tasks 10.3–10.4): When a problem gives Voltage V, Current I, and Time t (and asks for energy W): Step 1 — Convert time to SECONDS (min × 60) and calculate Q = I × t; Step 2 — Substitute Q into W = V × Q to find Work Done W in Joules! (Notice: W = V × I × t automatically emerges!)',
          cn: '两步联立计算通关模板（Task 10.3–10.4）：题目给出 V、I、t 求能量 W 时——① 先把时间化为秒（分钟 × 60），算 Q = I × t；② 再代入 W = V × Q 算出能量 W（焦耳 J）！（两步合并即为电功公式 W = VIt）。'
        },
        {
          en: '3. Showing Full Working for IGCSE Marks: Always write (1) Formula, (2) Unit conversion if needed, (3) Substitution, (4) Final answer with SI unit (J, C, or V). Never skip the minutes → seconds step!',
          cn: 'IGCSE 满分书写四步法：① 写公式；② 写单位换算（如 min → s、kJ → J）；③ 代入数值；④ 写答案并带国际单位（J / C / V）。'
        }
      ],
      diagrams: [],
      labNum: 10,
      labTitleEn: 'Lab 10: Interactive V = W / Q & Two-Step (Q = It → W = VQ) Calculator',
      labTitleCn: '嵌入式互动实验 10：V = W / Q 与两步联立计算控制台（支持 s / min 切换）',
      tasks: [
        {
          code: 'Task 10.3 (Workbook p. 74 · Two-Step Worked Example)',
          qEn: 'A 12 V car headlamp carries a current of 0.8 A for 25 s.\n(a) Step 1: Calculate the charge Q passing through the lamp.\n(b) Step 2: Calculate the work done (energy transferred) W by the lamp.',
          qCn: '一盏 12 V 汽车大灯通入 0.8 A 电流持续 25 s（可在上方 Lab 10 调至 12 V / 0.8 A / 25 s 实时验算）：\n(a) 第一步：计算流过灯泡的总电荷量 Q；\n(b) 第二步：计算灯泡转移的总能量 W。',
          ansEn: '(a) Step 1: Q = I × t = 0.8 A × 25 s = 20 C.\n(b) Step 2: W = V × Q = 12 V × 20 C = 240 J.',
          ansCn: '(a) 第一步：Q = I × t = 0.8 × 25 = 20 C；\n(b) 第二步：W = V × Q = 12 × 20 = 240 J。'
        },
        {
          code: 'Task 10.3 (Workbook p. 75 · Minutes-to-Seconds Trap)',
          qEn: 'A 3.7 V smartphone battery delivers a steady current of 0.25 A for 20 minutes. Calculate the total charge Q and total energy W transferred.',
          qCn: '一块 3.7 V 手机电池以 0.25 A 电流持续供电 20 分钟，求总电荷量 Q 与总转移能量 W。',
          ansEn: 'Convert time first: t = 20 min × 60 = 1200 s.\nStep 1: Q = I × t = 0.25 A × 1200 s = 300 C.\nStep 2: W = V × Q = 3.7 V × 300 C = 1110 J (1.11 kJ).',
          ansCn: '先化秒：t = 20 × 60 = 1200 s！\n第一步：Q = 0.25 × 1200 = 300 C；\n第二步：W = 3.7 × 300 = 1110 J（1.11 kJ）。'
        },
        {
          code: 'Task 10.4 (Workbook pp. 76–77 · Two-Circuit Comparison Challenge)',
          qEn: 'Compare Circuit A (1.5 V, 0.4 A for 5 minutes) vs Circuit B (9 V, 0.2 A for 200 s).\n(a) Which circuit transfers MORE charge Q?\n(b) Which circuit transfers MORE energy W, and by how many times?',
          qCn: '对比挑战（Task 10.4）：电路 A（1.5 V、0.4 A、5 分钟）vs 电路 B（9 V、0.2 A、200 s）：\n(a) 哪个电路通过的电荷量 Q 更多？\n(b) 哪个电路转移的总能量 W 更多？是另一个的几倍？',
          ansEn: 'Circuit A: t = 5 × 60 = 300 s → Q_A = 0.4 × 300 = 120 C → W_A = 1.5 × 120 = 180 J.\nCircuit B: t = 200 s → Q_B = 0.2 × 200 = 40 C → W_B = 9 × 40 = 360 J.\n(a) Circuit A transfers 3× more charge (120 C vs 40 C).\n(b) Circuit B transfers TWICE as much energy (360 J vs 180 J) because each coulomb carries 6× higher voltage (9 V vs 1.5 V)!',
          ansCn: '电路 A：t = 5 × 60 = 300 s → Q_A = 0.4 × 300 = 120 C → W_A = 1.5 × 120 = 180 J；\n电路 B：t = 200 s → Q_B = 0.2 × 200 = 40 C → W_B = 9 × 40 = 360 J。\n(a) 电路 A 通过的电荷量更多（120 C > 40 C，是 B 的 3 倍）；\n(b) 电路 B 转移的总能量反而更多（360 J > 180 J，是 A 的 2 倍！），因为 B 每库仑携带的能量高达 9 J/C！'
        }
      ],
      plenaryEn: 'Master the two-step bridge: Lesson 5 (Q = I × t, in seconds!) feeds straight into Lesson 10 (W = V × Q, in Joules!).',
      plenaryCn: '两课联动公式桥：第 5 课 Q = I × t（必化秒）直接无缝衔接第 10 课 W = V × Q（焦耳）！',
      redlineEn: 'EXAM TRAP: Use W (not E) for Work Done when E stands for EMF, and NEVER forget to convert minutes to seconds before calculating Q = I × t!',
      redlineCn: '防坑红线：计算中用 W 表示功/能量（避免与电动势 E 混写），且两步题务必先把分钟乘 60 化为秒！'
    },
    {
      id: 'L11',
      slides: 'Workbook L11 · Task 11.1',
      wbPages: 'Workbook pp. 78–82 (PDF pp. 82–86)',
      titleEn: 'Lesson 11: Electrical Resistance & R = V / I',
      titleCn: '第 11 课：电阻概念、欧姆定律 R = V/I 与串联灯泡探究实验',
      keywords: ['Resistance 电阻 (R)', 'Ohm 欧姆 (Ω)', 'R = V / I', 'Heating Effect 发热耗能', 'Independent / Dependent / Control Variables 实验变量'],
      starter: {
        en: '1. Imagine water flowing smoothly through a wide pipe — what happens to the flow rate if you put STONES inside the pipe?\n2. If you add a second identical bulb in series with the first bulb (using the same battery), will the current increase, decrease, or stay the same?',
        cn: '1. 想象水流顺畅通过水管，如果在管中放进石块，水流速度会怎样变化？\n2. 保持电池电压不变，把第二个相同灯泡串联进电路，回路电流会变大、变小还是不变？'
      },
      lo: {
        allEn: 'Define electrical resistance as opposition to current flow, measured in Ohms (Ω).',
        allCn: '定义电阻为对电流流动的阻碍作用，熟记国际单位欧姆（Ω）。',
        mostEn: 'Design and evaluate Task 11.1 (series bulbs vs current) identifying Independent, Dependent, and Control variables.',
        mostCn: '规范完成 Task 11.1 串联灯泡数量对电流影响实验，准确区分自变量、因变量与控制变量。',
        someEn: 'Calculate and rearrange R = V / I (V = I R, I = V / R) and explain why resistance transfers electrical energy to heat.',
        someCn: '熟练运用 R = V / I 及其变形计算，并解释为何电阻会导致电能转化为热能散失。'
      },
      concepts: [
        {
          en: '1. Water Pipe & Stones Analogy (Workbook p. 78): Resistance is the OPPOSITION to the flow of electric current. Like stones obstructing water in a pipe, every circuit component opposes electron flow. As free electrons collide with vibrating lattice ions, electrical energy is transferred into THERMAL ENERGY (heat)!',
          cn: '水管与石块类比（Workbook p. 78）：电阻是对电流流动的阻碍作用，如同水管中的石块减慢水流。电路中任何元件都有电阻，自由电子与晶格离子碰撞使电能转化为热能（发热耗能）！'
        },
        {
          en: '2. Equation & Unit of Resistance: Resistance R (Ω) = Voltage V (V) / Current I (A), i.e. R = V / I (rearrangements: V = I × R, I = V / R). 1 Ohm (1 Ω) is the resistance when a potential difference of 1 V across a conductor produces a current of 1 A.',
          cn: '电阻公式与单位：R = V / I（变形 V = I × R、I = V / R），单位欧姆（Ω）。1 Ω 定义为导体两端加 1 V 电压恰好产生 1 A 电流时的阻值。'
        },
        {
          en: '3. Task 11.1 Variables & Temperature Control (Workbook pp. 78, 80–81): Research Question — "How does changing the number of bulbs in a circuit affect the current flowing?" • Independent Variable (IV): Number of identical bulbs in series (1, 2, 3). • Dependent Variables (DV): Current I (A) and Voltage V (V) → calculated Resistance R (Ω). • Control Variables (CV): Same supply voltage (battery), identical bulbs, same connecting wires, constant temperature (use low voltages and open the switch between readings!).',
          cn: 'Task 11.1 实验变量与控温原则（Workbook pp. 78, 80–81）：① 自变量（IV）：串联相同灯泡的数量（1、2、3 个）；② 因变量（DV）：电流 I (A) 与电压 V (V) → 算得电阻 R (Ω)；③ 控制变量（CV）：相同电源电压、相同型号灯泡、相同导线、保持温度恒定（低电压测量且读数间隙断开开关！）。',
          warn: true
        }
      ],
      diagrams: [],
      labNum: 5,
      labTitleEn: 'Lab 5: Live Ohm\'s Law (R = V / I) & Ohmic vs Filament Lamp I–V Curve',
      labTitleCn: '嵌入式互动实验 5：欧姆定律 R = V / I 与实时 I–V 曲线探究台',
      tasks: [
        {
          code: 'Task 11.1 (Workbook pp. 80–81 · Series Bulbs Investigation)',
          qEn: '1. As you increase the number of identical bulbs in series from 1 → 2 → 3 (with a fixed 6 V supply), what happens to (a) total resistance R, and (b) circuit current I?\n2. If 2 bulbs in series carry 0.5 A across a 6 V supply, calculate the total resistance R.\n3. What type of graph (bar chart or line graph) should be drawn for "Number of bulbs vs Resistance" and why?',
          qCn: '1. 电源固定 6 V 时，串联相同灯泡数由 1 → 2 → 3 递增，(a) 总电阻 R 与 (b) 回路电流 I 如何变化？\n2. 若 2 个串联灯泡在 6 V 电源下电流为 0.5 A，求总电阻 R。\n3. “灯泡数量 vs 电阻”结果适合画柱状图还是折线图？说明理由。',
          ansEn: '1. (a) Total resistance R INCREASES (proportional to the number of bulbs). (b) Current I DECREASES (I = V / R).\n2. R = V / I = 6 V / 0.5 A = 12 Ω.\n3. A BAR CHART (or discrete scatter/line points without interpolating decimals) because the number of bulbs is DISCRETE (categoric/whole integers: 1, 2, 3 — you cannot have 1.5 bulbs!).',
          ansCn: '1. (a) 总电阻 R 增大（随灯泡数量线性增加）；(b) 电流 I 减小（I = V / R）。\n2. R = V / I = 6 / 0.5 = 12 Ω。\n3. 适合画柱状图（Bar chart），因为灯泡数量属于离散整数变量（1、2、3 个），不存在 1.5 个灯泡！'
        }
      ],
      plenaryEn: 'Resistance opposes current flow (R = V / I, in Ω) and dissipates electrical energy as heat; always keep temperature steady during resistance experiments.',
      plenaryCn: '一句话收口：电阻阻碍电流并产生热效应，公式 R = V / I（单位 Ω），测电阻务必控温！',
      redlineEn: 'EXAM TRAP: Never write R = I / V! Always check V is on TOP of the triangle: R = V / I, and keep temperature constant by switching off between readings.',
      redlineCn: '防坑红线：严禁写反成 R = I / V！电压 V 永远在分子上（R = V / I），且测电阻时读完数立即断电防发热！'
    },
    {
      id: 'L12',
      slides: 'Workbook L12 · Housekeeping',
      wbPages: 'Workbook pp. 83–84 (PDF pp. 87–88)',
      titleEn: 'Lesson 12: Housekeeping — Mid-Unit Terminology, Metallic Conduction & Resistance Review',
      titleCn: '第 12 课：阶段复盘（Task 12.1 术语配对 · Task 12.2 金属导电模型 · Task 12.3 电阻巩固）',
      keywords: ['Task 12.1 Definitions 术语配对', 'Task 12.2 Metallic Conduction 金属导电模型', 'Delocalised Electrons 自由离域电子', 'Potential Difference 电势差', 'Task 12.3 Resistance 电阻巩固'],
      starter: {
        en: 'Quick-fire vocabulary check (Task 12.1): Match EMF, Voltage (PD), Current, Oscilloscope, Direct Current, and Resistance to their exact 1-sentence definitions without looking back!',
        cn: '课前术语快测（Task 12.1）：合上笔记，用一句话精准区分 EMF、Voltage (PD)、Current、Oscilloscope、Direct Current 与 Resistance！'
      },
      lo: {
        allEn: 'Match all six core electricity definitions accurately (Task 12.1).',
        allCn: '零失误完成 Task 12.1 六大核心电学术语精准配对。',
        mostEn: 'Explain metallic conduction vs non-metal insulation using all 6 mandatory keywords (Task 12.2).',
        mostCn: '运用 Task 12.2 全部 6 个采分关键词清晰阐释金属与非金属导电差异。',
        someEn: 'Apply R = V / I and Q = I t across multi-step review problems (Task 12.3) with clean SI units.',
        someCn: '综合运用 R = V / I 与 Q = I t 攻克 Task 12.3 电阻专项巩固题。'
      },
      concepts: [
        {
          en: '1. Task 12.1 Six Official Definitions (Workbook p. 83): • Voltage (PD): the energy transferred per unit of charge between two points (1 V = 1 J/C). • EMF: the total voltage supplied by a source such as a cell or battery. • Current: the flow rate of charge (I = Q / t). • Oscilloscope: a device which displays a graph of voltages and how they change over time. • Direct Current (DC): a current that is only flowing in a single direction. • Resistance: a measure of how difficult it is for a current to flow through a material.',
          cn: 'Task 12.1 六大官方标准定义（Workbook p. 83）：① Voltage (PD)：两点间每单位电荷转移的能量；② EMF：电池/电源提供的总电动势；③ Current：电荷流动的速率；④ Oscilloscope：显示电压随时间变化图像的仪器；⑤ Direct current：只沿单一方向流动的电流；⑥ Resistance：衡量电流通过材料难易程度的物理量。'
        },
        {
          en: '2. Task 12.2 Metallic Conduction Keyword Checklist (Workbook p. 83): Any full-mark explanation of why metals conduct better than non-metals MUST weave in ALL 6 keywords: ① Conductor ② Insulator ③ Electrons ④ Flow ⑤ Delocalised electrons ⑥ Potential difference / voltage. Model sentence: "Metals are good CONDUCTORS because they contain free DELOCALISED ELECTRONS; when a POTENTIAL DIFFERENCE (VOLTAGE) is applied, these ELECTRONS FLOW as an electric current — whereas in an INSULATOR, electrons are tightly bound to atoms."',
          cn: 'Task 12.2 金属离域电子导电模型 6 大必含采分词 Checklist：Conductor（导体）、Insulator（绝缘体）、Electrons（电子）、Flow（流动）、Delocalised electrons（自由离域电子）、Potential difference / voltage（电势差/电压）——缺一不可！',
          warn: true
        },
        {
          en: '3. Task 12.3 Resistance Formula Bridge: Link all equations learned from L5–L11 into one unified toolkit: Q = I × t (Charge), V = W / Q (Voltage/Energy), f = 1 / T (AC Frequency), and R = V / I (Resistance). Always check SI prefixes first: 1 mA = 0.001 A, 1 kΩ = 1000 Ω, 1 min = 60 s.',
          cn: 'Task 12.3 阶段公式联动库（L5–L11）：Q = I × t、V = W / Q、f = 1 / T、R = V / I。代入前先统一国际单位（mA ÷ 1000、kΩ × 1000、min × 60）。'
        }
      ],
      diagrams: [],
      labNum: 5,
      labTitleEn: 'Lab 5: Verify Resistance R = V / I Consolidation Values',
      labTitleCn: '嵌入式互动实验 5：实时验算 Task 12.3 电阻与欧姆定律数值',
      tasks: [
        {
          code: 'Task 12.1 & 12.3 (Workbook pp. 83–84 · Mixed Consolidation)',
          qEn: '1. Which instrument displays a graph of voltage changing over time?\n2. A fixed resistor carries a current of 250 mA when connected to a 6.0 V battery. Calculate its resistance R.\n3. Explain in 2 sentences why a copper wire conducts electricity while its PVC plastic coating does not (use at least 4 Task 12.2 keywords).',
          qCn: '1. 哪种仪器可以显示电压随时间变化的波形图？\n2. 某定值电阻接在 6.0 V 电池两端时电流为 250 mA，求其电阻 R。\n3. 用 2 句话解释为什么铜芯导电而外层 PVC 塑料不导电（至少使用 4 个 Task 12.2 关键词）。',
          ansEn: '1. An OSCILLOSCOPE.\n2. Convert mA → A first: I = 250 mA = 0.25 A → R = V / I = 6.0 V / 0.25 A = 24 Ω.\n3. Copper is a CONDUCTOR containing free DELOCALISED ELECTRONS that FLOW when a POTENTIAL DIFFERENCE (VOLTAGE) is applied. PVC plastic is an INSULATOR whose ELECTRONS are tightly bound to atoms and cannot flow.',
          ansCn: '1. 示波器（Oscilloscope）。\n2. 先换算：I = 250 mA = 0.25 A → R = V / I = 6.0 / 0.25 = 24 Ω。\n3. 铜是导体（Conductor），内部含自由离域电子（Delocalised electrons），施加电势差/电压（Voltage）时电子定向流动（Flow）；PVC 塑料是绝缘体（Insulator），其电子被紧紧束缚在原子内无法流动。'
        }
      ],
      plenaryEn: 'Precision in physics definitions and SI unit prefixes turns 2-mark answers into effortless full marks!',
      plenaryCn: '一句话收口：定义关键词精准 + 单位前缀零失误，即可稳拿期中计算与简答满分！',
      redlineEn: 'EXAM TRAP: Never confuse EMF (energy supplied by source per coulomb) with Potential Difference (energy transferred by component per coulomb), and always convert mA to A before R = V / I!',
      redlineCn: '防坑红线：切勿混淆 EMF（电源充能）与 PD（元件放能）；计算 R = V / I 前务必把 mA 除以 1000 化为 A！'
    },
    {
      id: 'L13',
      slides: 'Workbook L13 · Task 13.1',
      wbPages: 'Workbook pp. 85–90 (PDF pp. 89–94)',
      titleEn: 'Lesson 13: Resistance of Wires (R ∝ L / A) & Crocodile-Clip Length Lab',
      titleCn: '第 13 课：导线电阻影响因素（R ∝ L/A）、10–100 cm 鳄鱼夹实测与异常值分析',
      keywords: ['R ∝ L / A', 'Nichrome Wire 镍铬丝', 'Crocodile Clips 鳄鱼夹', 'Switch OFF Between Readings 断电防发热', 'Anomalous Result 异常值', 'Kanthal 康泰尔合金丝'],
      starter: {
        en: '1. Predict: If you DOUBLE the length of a thin nichrome wire (keeping thickness and material identical), what happens to its resistance?\n2. Why does the Workbook method highlight in bold: "*Turn off the switch whenever the circuit is not in use!*"?',
        cn: '1. 预测：保持材料和粗细不变，把一根镍铬电阻丝的长度加倍，它的电阻会怎样变化？\n2. 为什么练习册实验步骤专门加粗标出：“*不使用电路时必须立即断开开关！*”？'
      },
      lo: {
        allEn: 'State how wire length (L), cross-sectional area (A), material, and temperature affect wire resistance (R ∝ L / A).',
        allCn: '准确陈述导线长度 L、横截面积 A、材料与温度对电阻的影响（R ∝ L / A）。',
        mostEn: 'Execute Task 13.1 (10–100 cm nichrome wire with crocodile clips), take 3 repeats, calculate averages, and plot a line of best fit.',
        mostCn: '规范完成 Task 13.1（10–100 cm 鳄鱼夹测镍铬丝电阻实验），完成 3 次重复取均值并绘制最佳拟合直线。',
        someEn: 'Identify and exclude ANOMALOUS results, justify switching off between readings to prevent heating, and sketch a +25% Kanthal wire comparison line.',
        someCn: '识别并剔除异常值（Anomalous result），阐明断电防发热控温原理，并能预判并绘制高 25% 电阻的 Kanthal 对比线。'
      },
      concepts: [
        {
          en: '1. Wire Resistance Law (R ∝ L / A): • Longer wire (L ↑) → Resistance INCREASES directly proportionally (R ∝ L) because electrons suffer more collisions with metal ions along a longer path. • Thicker wire (larger cross-sectional area A ↑) → Resistance DECREASES inversely (R ∝ 1 / A) because a wider cross-section provides more parallel pathways for electrons to flow. • Material matters: Nichrome/Kanthal have much higher resistivity than copper.',
          cn: '导线电阻定律（R ∝ L / A）：① 越长电阻越大（正比 R ∝ L）：路径拉长，自由电子与晶格离子碰撞次数增多；② 越粗电阻越小（反比 R ∝ 1/A）：横截面积变大，电子通行通道更宽；③ 材料不同电阻率不同（镍铬丝/Kanthal 远大于铜）。'
        },
        {
          en: '2. Task 13.1 Experimental Redline — SWITCH OFF BETWEEN READINGS (Workbook pp. 86–87): Equipment: 1 m nichrome wire, 2 crocodile clips, 2 × 1.5 V cells, ammeter (series), voltmeter (parallel across test wire), switch. Test 5 lengths from 10 cm to 100 cm, 3 repeats each. CRITICAL SAFETY & ACCURACY RULE: Open the switch immediately whenever not taking a reading! Otherwise current heats up the wire, raising its temperature → increasing resistance → ruining a fair test (and causing burn hazard!).',
          cn: 'Task 13.1 绝对实验红线——【不用时必须断开开关】（Workbook pp. 86–87）：用 1 m 镍铬丝与两个鳄鱼夹在 10–100 cm 间测 5 组长度（每组重复 3 次取均值）。红线：每次读完电表必须立刻断开开关！否则持续通电会使电阻丝发热升温，不仅有烫伤风险，更会导致金属电阻随温度升高而偏大，破坏控制变量公平实验！',
          warn: true
        },
        {
          en: '3. Anomalous Results & Kanthal Comparison (Workbook p. 89): If one of your 3 trials (e.g. Try 2) sits far away from Try 1 & Try 3 (or lies far off the straight line of best fit), circle it as an ANOMALOUS RESULT — caused by loose crocodile-clip contact, misreading the ruler/meter, or wire heating — and EXCLUDE it from the mean! For Q2 (Kanthal wire ~25% higher resistance): sketch a straight line from the origin with a STEEPER gradient (~1.25× higher R at every length), assuming identical thickness/area and constant temperature.',
          cn: '异常值识别与 Kanthal 对比线（Workbook p. 89）：3 次重复测量中若某次明显偏离其余两次或远离拟合直线，即判定为异常值（Anomalous result，常见原因：鳄鱼夹接触不良、读错刻度或导线过热），算均值时必须剔除！Q2 换用电阻高 25% 的 Kanthal 丝时（假设同粗细、同温度），图像仍过原点但斜率更陡（每处阻值约为原线 1.25 倍）。'
        }
      ],
      diagrams: [],
      labNum: 5,
      labTitleEn: 'Lab 5: Vary Wire Length L, Area A & Material (Copper vs Nichrome)',
      labTitleCn: '嵌入式互动实验 5：调节导线长度 L、截面积 A 与材料实时验证 R ∝ L / A',
      tasks: [
        {
          code: 'Task 13.1 (Workbook pp. 87–89 · Fair Test, Anomalous Data & Kanthal)',
          qEn: '1. Why must you turn OFF the switch between every measurement in the nichrome wire experiment? Give TWO reasons (accuracy + safety).\n2. At L = 40 cm, three resistance trials give: 4.1 Ω, 6.8 Ω, 4.3 Ω. Identify the anomalous result and calculate the TRUE mean.\n3. A student tests Kanthal wire (~25% higher resistance than nichrome). How does the Kanthal line on a Resistance-vs-Length graph compare, and what control variable must be assumed?',
          qCn: '1. 在测镍铬丝电阻实验中，为什么每次读数间隙必须断开开关？写出两条理由（实验精度 + 安全）。\n2. 某组 40 cm 长度 3 次测得电阻：4.1 Ω、6.8 Ω、4.3 Ω。指出异常值并计算正确均值。\n3. 若换用电阻高约 25% 的 Kanthal 电阻丝，R–L 图像直线会怎样变化？必须假设什么控制变量相同？',
          ansEn: '1. (Accuracy) Prevents current from heating the wire, because higher temperature increases metal resistance and makes it an unfair test. (Safety) Prevents burns from a hot wire and saves battery life.\n2. 6.8 Ω is anomalous (far from 4.1 & 4.3 Ω) — EXCLUDE it! True mean = (4.1 + 4.3) / 2 = 4.2 Ω.\n3. Straight line through the origin with a STEEPER gradient (25% higher R at every length). Assumption: same cross-sectional area (thickness) and constant temperature.',
          ansCn: '1. （精度）防止通电发热导致导线温度升高、电阻变大，破坏控制变量；（安全）防止烫手并节省电池电量。\n2. 6.8 Ω 为异常值（Anomalous result），必须剔除！正确均值 = (4.1 + 4.3) ÷ 2 = 4.2 Ω。\n3. 仍为过原点的倾斜直线，但斜率更陡（各长度下电阻均高 25%）。隐含假设：导线横截面积（粗细）与温度保持完全相同。'
        }
      ],
      plenaryEn: 'Resistance of a uniform wire obeys R ∝ L / A: longer = more R, thicker = less R, and ALWAYS switch off between readings to keep temperature constant.',
      plenaryCn: '一句话收口：导线越长电阻越大、越粗电阻越小（R ∝ L / A），实验间隙务必断电防发热！',
      redlineEn: 'SCIENTIFIC REDLINE: Leaving the switch ON heats the wire and invalidates R ∝ L! And NEVER include an anomalous point when computing the mean or drawing a line of best fit.',
      redlineCn: '实验红线：读数间隙不断电会致导线发热毁掉公平实验；计算均值与画最佳拟合线时严禁把异常值算进去！'
    },
    {
      id: 'L14',
      slides: 'Workbook L14 · Practical Skills',
      wbPages: 'Workbook p. 91 (PDF p. 95)',
      titleEn: 'Lesson 14: Practical Assessment — Fair Testing, Repeats, Anomalies & Best-Fit Graphs',
      titleCn: '第 14 课：实验评估专项（控制变量、多次重复取均值、剔除异常点与绘图防坑指南）',
      keywords: ['Control Variables 控制变量', 'Repeats & Mean 重复取均值', 'Anomalous Point 异常点', 'Line / Curve of Best Fit 最佳拟合线', 'Resolution 读数分度值', 'Zero Error 零点误差'],
      starter: {
        en: 'Before your Practical Assessment (Workbook p. 91): if a student connects the dots with a jagged zig-zag line instead of a smooth line of best fit, why do they lose IGCSE graph marks?',
        cn: '实验评估考前热身（Workbook p. 91）：如果某位同学画实验图时用折线把每个点生硬连起来（dot-to-dot），为什么会被扣掉 IGCSE 绘图分？'
      },
      lo: {
        allEn: 'Identify Independent, Dependent, and Control variables clearly and record raw data in tables with units in headers only.',
        allCn: '精准写出自变量、因变量与控制变量，规范制作仅在表头带单位的实验记录表。',
        mostEn: 'Perform 3 repeats, spot and circle anomalous data before calculating a mean, and record readings to consistent decimal places.',
        mostCn: '完成 3 次重复实验，先圈出并剔除异常值再算均值，并保持读数小数位数一致。',
        someEn: 'Draw a smooth line/curve of best fit (ignoring anomalies), read gradient/interpolations accurately, and evaluate systematic/random errors.',
        someCn: '绘制平滑最佳拟合直线/曲线（忽略异常点），精准读取插值与斜率，并能评价系统/随机误差与改进方案。'
      },
      concepts: [
        {
          en: '1. Four-Pillar Practical Assessment Rubric (Workbook p. 91): ① Variables: clearly state IV (what you change), DV (what you measure), and ≥ 3 specific CVs (e.g. wire thickness/material, supply voltage, temperature kept constant by switching off between readings). ② Results Table: IV in left column, units ONLY in column headings like "Length / cm" or "Current / A" (NEVER next to every number inside cells!), consistent decimal places matching meter resolution (e.g. 0.01 A).',
          cn: '实验评估四大核心评分柱：① 变量：明确 IV、DV 与至少 3 个具体控制变量（如导线粗细/材料、电源电压、读数间隙断电控温）；② 数据表：自变量在最左列，单位只写在表头（如 Length / cm，严禁在表格数字里重复写单位！），小数位数与仪表分度值一致。'
        },
        {
          en: '2. Repeats, Mean & Discarding Anomalies: Always take 3 repeat readings at each value to reduce the effect of RANDOM errors. Before calculating the mean, inspect all 3 values: if one value is clearly out of line (anomalous), CIRCLE it, EXCLUDE it, and average only the remaining concordant readings (keeping the same significant figures/decimal places).',
          cn: '重复实验、取均值与剔除异常点：每个数据点至少测 3 次以减小随机误差影响；算均值前先查异常点——圈出明显离群的异常值并剔除，仅对吻合良好的读数求平均！'
        },
        {
          en: '3. Five Graph-Drawing Anti-Trap Rules (IGCSE Paper 6 Standard): ① Axes: IV on X-axis, DV on Y-axis, both labelled with quantity + unit. ② Scale: linear, easy multiples (1, 2, 5, 10 — NEVER awkward 3s or 7s!), using > 50% of the graph grid in both directions. ③ Plotting: sharp small × crosses (accurate to half a small square). ④ Line/Curve of Best Fit: ONE smooth thin line/curve with roughly equal points above and below — IGNORE circled anomalies and NEVER play "dot-to-dot"! ⑤ Check zero-error / origin: note if crocodile-clip contact resistance creates a tiny positive y-intercept.',
          cn: 'IGCSE 实验绘图五大防坑铁律：① 坐标轴：X 轴自变量、Y 轴因变量，均标物理量与单位；② 刻度：均匀线性、易读步长（1/2/5/10，禁选 3 或 7），图像占满半幅网格以上；③ 描点：锐利小叉 ×；④ 最佳拟合线：一笔平滑直线/曲线使两侧点数大致均匀，跳过异常点，严禁折线连点！⑤ 检查鳄鱼夹接触电阻导致的微小截距。',
          warn: true
        }
      ],
      diagrams: [],
      labNum: 5,
      labTitleEn: 'Lab 5: Practice Reading I–V Plots (Linear Best-Fit vs Smooth Curve)',
      labTitleCn: '嵌入式互动实验 5：对比定值电阻直线拟合与白炽灯平滑曲线拟合',
      tasks: [
        {
          code: 'Practical Assessment Checklist (Workbook p. 91 · Spot the 4 Mistakes)',
          qEn: 'A student submits a resistance lab report containing 4 mistakes:\n(a) Writes "0.42 A" inside every data cell instead of putting "(A)" in the header.\n(b) Averages trials 1.8 Ω, 1.9 Ω, and 3.4 Ω as 2.37 Ω.\n(c) Draws a zig-zag line connecting every plotted point.\n(d) Leaves the circuit switched ON for 5 minutes while chatting.\nState how to fix EACH mistake for full practical marks.',
          qCn: '某同学实验报告存在 4 处典型扣分错漏：(a) 每个单元格数字后都写了“A”；(b) 把 1.8 Ω、1.9 Ω、3.4 Ω 直接平均得 2.37 Ω；(c) 用折线逐点相连；(d) 聊天时让开关一直闭合 5 分钟。请逐条给出满分修正方案。',
          ansEn: '(a) Put units ONCE in the column heading only (e.g. "Current / A") and write bare numbers with consistent decimal places in cells.\n(b) 3.4 Ω is an anomalous result — circle and exclude it! Correct mean = (1.8 + 1.9) / 2 = 1.85 Ω (→ 1.9 Ω to 1 d.p.).\n(c) Draw ONE smooth straight line (or smooth curve) of best fit passing evenly through the points, ignoring anomalies.\n(d) Switch OFF the circuit immediately between readings so the wire does not heat up and change resistance.',
          ansCn: '(a) 单位只写在表头（如 Current / A），单元格内只填小数位数一致的纯数字。\n(b) 3.4 Ω 是异常点必须圈出剔除！正确均值 = (1.8 + 1.9) ÷ 2 = 1.85 Ω（按原精度记 1.9 Ω）。\n(c) 用直尺画一条平滑最佳拟合直线（或一笔平滑曲线），忽略异常点，切忌折线连点。\n(d) 每次读数间隙立即断开开关，防止电阻丝发热改变阻值破坏公平实验。'
        }
      ],
      plenaryEn: 'Clean units in headers, 3 repeats minus anomalies, >50% linear graph scale, and one smooth best-fit line = Practical Assessment distinction!',
      plenaryCn: '一句话收口：表头带单位、三次剔异常、满幅匀刻度、一笔拟合线，稳拿实验评估高分！',
      redlineEn: 'EXAM TRAP: Never connect plotted points dot-to-dot, never average an obvious anomalous reading, and never choose awkward scales like 3 or 7 per square!',
      redlineCn: '防坑红线：严禁逐点折线连点、严禁把明显异常点算进平均值、严禁选 3 或 7 这类难读刻度！'
    },
    {
      id: 'L15',
      slides: 'Workbook L15 · Tasks 15.1–15.2',
      wbPages: 'Workbook pp. 92–101 (PDF pp. 96–105)',
      titleEn: 'Lesson 15: Energy Transfer & Electric Power (P = I V Derivation & Ladder)',
      titleCn: '第 15 课：能量转移与电功率（1 W = 1 J/s、三步推导 P = IV 与 Easy→Extreme 阶梯题）',
      keywords: ['Power 电功率 (P)', 'Watt 瓦特 (1 W = 1 J/s)', 'Kilowatt 千瓦 (1 kW = 1000 W)', 'P = I × V', 'E = P × t', 'Unit Prefixes 单位换算'],
      starter: {
        en: '1. A laptop charger is rated at 65 W, while an electric kettle is rated at 2000 W. How many JOULES of energy does each transfer every single second?\n2. How many Watts are in 3.4 kW?',
        cn: '1. 笔记本电脑充电器额定功率 65 W，电水壶额定功率 2000 W——它们各自【每秒】转移多少焦耳（J）的能量？\n2. 3.4 kW 等于多少瓦（W）？'
      },
      lo: {
        allEn: 'Define electrical power as energy transferred per second (1 W = 1 J/s; 1 kW = 1000 W) and estimate common appliance ratings (Task 15.1).',
        allCn: '定义电功率为每秒转移的能量（1 W = 1 J/s、1 kW = 1000 W），熟悉常见家电功率量级（Task 15.1）。',
        mostEn: 'Derive P = V × I in 3 clean steps from P = W/t, V = W/Q, and I = Q/t, and solve P = IV rearrangements.',
        mostCn: '从 P = W/t、V = W/Q 与 I = Q/t 三步严谨推导出 P = V × I，并熟练变形计算。',
        someEn: 'Solve multi-step Difficult & Extreme power/energy problems (Task 15.2 Q5–Q7: UK heater, iPod mA/kW, and two-kettle energy comparison).',
        someCn: '攻克 Task 15.2 压轴阶梯题（英国 240 V 取暖器、iPod 0.0003 kW / 50 mA 联立求解及双电水壶节能辨析）。'
      },
      concepts: [
        {
          en: '1. Power Definition & Scale (Workbook pp. 92, 95 · Task 15.1): Power is the RATE at which work is done (energy is transferred): P = W / t. Unit: Watt (W), where 1 W = 1 J/s, and 1 kW = 1000 W. Typical household power ratings: LED bulb ~10 W, Filament bulb ~50–100 W, TV ~110 W, Toaster ~550–1000 W, Kettle ~2000–3000 W, Washing machine ~2000–2500 W, Electric shower/heater ~3.4–9 kW.',
          cn: '电功率定义与家电量级（Workbook pp. 92, 95）：电功率是能量转移的速率（P = W / t），1 W = 1 J/s，1 kW = 1000 W。常见功率量级：节能灯 ~10 W、白炽灯 ~50 W、电视 ~110 W、烤面包机 ~550–1000 W、电水壶 ~2000–3000 W、洗衣机 ~2000–2500 W、英国取暖器 3.4 kW。'
        },
        {
          en: '2. Official 3-Step Derivation of P = V × I (Workbook p. 93): Start from three equations we already know: P = W / t, V = W / Q, and I = Q / t.\n• Step 1: Rearrange V = W / Q → W = V × Q.\n• Step 2: Substitute W into P = W / t → P = (V × Q) / t = V × (Q / t).\n• Step 3: Since I = Q / t, replace (Q / t) with I → P = V × I (so E = W = P × t = V × I × t)!',
          cn: '教材必考三步推导 P = V × I（Workbook p. 93）：联立已学三公式 P = W/t、V = W/Q、I = Q/t：① 由 V = W/Q 得 W = V × Q；② 代入 P = W/t 得 P = (V × Q) / t = V × (Q / t)；③ 因 I = Q/t，代入得 P = V × I（由此电功总能量 W = P × t = V × I × t）！',
          warn: true
        },
        {
          en: '3. Prefix Conversion Discipline (Task 15.2 Difficult): Watch out for tiny and huge prefixes before substituting into P = I V, R = V / I, or E = P t! • kW → W: multiply by 1000 (0.0003 kW = 0.3 W; 3.4 kW = 3400 W). • mA → A: divide by 1000 (50 mA = 0.05 A). • minutes/hours → seconds: 2.5 min = 150 s; 1 full day = 24 × 3600 = 86,400 s.',
          cn: '高难题单位换算红线（Task 15.2）：代入公式前必须先化 SI 国际单位——kW × 1000 → W（0.0003 kW = 0.3 W、3.4 kW = 3400 W）；mA ÷ 1000 → A（50 mA = 0.05 A）；2.5 min = 150 s；1 天 = 24 × 3600 = 86,400 s！'
        }
      ],
      diagrams: [],
      labNum: 11,
      labTitleEn: 'Lab 11: Electrical Power (P = I V) & Appliance Presets Simulator',
      labTitleCn: '嵌入式互动实验 11：电功率 P = IV 联动计算台与教材家电一键预设',
      tasks: [
        {
          code: 'Task 15.2 (Workbook pp. 96–97 · Easy → Fairly Difficult)',
          qEn: '1. [Easy] A kettle on 220 V mains draws 10 A. Find its power P.\n2. [Medium] A 220 V TV has power 110 W. Find the current I.\n3. [Fairly Difficult · Q5] A UK heater on 240 V mains has power 3.4 kW. Find (a) current I and (b) resistance R.',
          qCn: '1. [Easy] 220 V 市电电水壶电流 10 A，求功率 P。\n2. [Medium] 220 V 电视功率 110 W，求电流 I。\n3. [Fairly Difficult · Q5] 英国 240 V 取暖器功率 3.4 kW，求 (a) 电流 I 与 (b) 电阻 R。',
          ansEn: '1. P = I × V = 10 A × 220 V = 2200 W (2.2 kW).\n2. I = P / V = 110 W / 220 V = 0.5 A.\n3. Convert P = 3.4 kW = 3400 W → (a) I = P / V = 3400 / 240 = 14.17 A (14.2 A); (b) R = V / I = 240 / 14.17 ≈ 16.9 Ω.',
          ansCn: '1. P = I × V = 10 × 220 = 2200 W（2.2 kW）。\n2. I = P / V = 110 ÷ 220 = 0.5 A。\n3. 先化瓦：P = 3.4 kW = 3400 W → (a) I = 3400 ÷ 240 ≈ 14.17 A；(b) R = V / I = 240 ÷ 14.17 ≈ 16.9 Ω。'
        },
        {
          code: 'Task 15.2 (Workbook p. 98 · Difficult Q6: iPod & Extreme Q7: Two Kettles)',
          qEn: 'Q6 [Difficult]: An iPod has power P = 0.0003 kW and current I = 50 mA.\n(a) What voltage supply V does it need?  (b) What is its resistance R?  (c) How much energy E does it use in 1 full day (24 h)?\nQ7 [Extreme · 6 marks]: Kettle 1 (230 V, 8 A) takes 2.5 minutes to boil water. A student claims Kettle 2 (1500 W, 230 V) boils the SAME water using LESS energy. Calculate Kettle 1\'s energy and evaluate the student\'s claim!',
          qCn: 'Q6 [Difficult]：一台 iPod 功率 0.0003 kW、电流 50 mA，求：(a) 所需电压 V；(b) 电阻 R；(c) 连续使用 1 整天（24 小时）消耗的能量 E。\nQ7 [Extreme · 6 分压轴]：1 号电水壶（230 V、8 A）烧开一壶水耗时 2.5 分钟。某同学称改用 1500 W 的 2 号水壶烧开【同样多的水】会更省电（消耗更少能量）。计算 1 号水壶耗能并评判该说法！',
          ansEn: 'Q6: Convert first: P = 0.0003 kW = 0.3 W; I = 50 mA = 0.05 A.\n(a) V = P / I = 0.3 / 0.05 = 6.0 V.\n(b) R = V / I = 6.0 / 0.05 = 120 Ω.\n(c) t = 24 × 3600 = 86,400 s → E = P × t = 0.3 × 86,400 = 25,920 J (25.92 kJ, or 0.0072 kWh).\nQ7: Kettle 1: P₁ = 230 × 8 = 1840 W; t₁ = 2.5 × 60 = 150 s → E₁ = 1840 × 150 = 276,000 J (276 kJ).\nEvaluation: The student\'s claim is INCORRECT! Boiling the same mass of water requires the SAME energy (276 kJ, assuming equal efficiency). The lower-power 1500 W kettle simply transfers energy more slowly, taking LONGER (t₂ = 276,000 / 1500 = 184 s ≈ 3.07 min) to deliver the same 276 kJ!',
          ansCn: '【Q6 精解】先统一单位：P = 0.0003 kW = 0.3 W，I = 50 mA = 0.05 A。\n(a) V = P / I = 0.3 ÷ 0.05 = 6.0 V；\n(b) R = V / I = 6.0 ÷ 0.05 = 120 Ω；\n(c) t = 24 × 3600 = 86,400 s → E = P × t = 0.3 × 86,400 = 25,920 J（25.92 kJ 或 0.0072 kWh）。\n【Q7 压轴精解】1 号水壶：P₁ = 230 × 8 = 1840 W，t₁ = 2.5 × 60 = 150 s → E₁ = 1840 × 150 = 276,000 J（276 kJ）。\n评判：该同学说法【错误】！把同样质量的水烧开所需的热能完全相同（同效率下均为 276 kJ）；1500 W 水壶只是功率小、加热慢，需要烧更长时间（t₂ = 276,000 ÷ 1500 = 184 s ≈ 3.07 分钟），总耗能并不会减少！'
        }
      ],
      plenaryEn: 'Power is energy per second (P = W / t = I × V); lower power does NOT mean less total energy if the job just takes proportionally longer!',
      plenaryCn: '一句话收口：电功率 P = W / t = I × V（每秒耗能）；功率低不等于总耗能少，还要看运行时间 t！',
      redlineEn: 'EXAM TRAP: Always convert kW → W, mA → A, and minutes → seconds BEFORE multiplying in P = I V and E = P t!',
      redlineCn: '防坑红线：代入 P = IV 与 E = Pt 前务必先将 kW 化 W、mA 化 A、分钟化秒！'
    },
    {
      id: 'L16',
      slides: 'Workbook L16 · Tasks 16.1–16.3',
      wbPages: 'Workbook pp. 102–107 (PDF pp. 106–111)',
      titleEn: 'Lesson 16: Paying for Energy & the Kilowatt-Hour (kWh)',
      titleCn: '第 16 课：家用电费账单与千瓦时（1 kWh = 3.6×10⁶ J、电表差值读数与 0.1 RMB/kWh 计费）',
      keywords: ['Kilowatt-Hour 千瓦时 (kWh)', 'Unit of Electricity 度电', '1 kWh = 3.6×10⁶ J', 'Electricity Meter 电表读数', 'E = P(kW) × t(h)', 'Cost = kWh × Price 电费计算'],
      starter: {
        en: '1. A 2000 W kettle boils for 30 minutes (0.5 h). How many JOULES of energy is that? Why would electricity bills look ridiculous if written in Joules?\n2. What does "1 unit" on a household electricity bill actually mean?',
        cn: '1. 一台 2000 W 电水壶累计运行 0.5 小时消耗多少焦耳（J）？如果家庭电费账单用焦耳印出来会怎样？\n2. 家庭电费单上的“1 度电（1 unit）”在物理上精确等于什么？'
      },
      lo: {
        allEn: 'Define 1 kilowatt-hour (1 kWh) as the energy transferred by a 1 kW appliance operating for 1 hour (Task 16.1).',
        allCn: '准确定义 1 千瓦时（1 kWh = 1 kW 电器运行 1 小时消耗的电能，即 1 度电）。',
        mostEn: 'Calculate energy in kWh using E = P(kW) × t(h) and prove 1 kWh = 3,600,000 J (3.6 × 10⁶ J).',
        mostCn: '熟练使用 E = P(kW) × t(h) 计算耗电量，并能推算验证 1 kWh = 3,600,000 J（3.6 × 10⁶ J）。',
        someEn: 'Calculate household electricity bills from meter-reading differences (Current − Previous) and tariff rates (Tasks 16.2–16.3).',
        someCn: '熟练通过电表前后读数差与单价（如 0.1 RMB/kWh）计算完整家庭电费账单（Tasks 16.2–16.3）。'
      },
      concepts: [
        {
          en: '1. Why kWh Instead of Joules? (Workbook pp. 103–104 · Task 16.1): Electricity companies charge for total ENERGY used (not power alone!). Because 1 Joule is far too SMALL for household consumption (millions of joules per day!), suppliers use the KILOWATT-HOUR (kWh, also called 1 "unit"): 1 kWh = energy transferred by a 1 kW (1000 W) appliance running for 1 hour (3600 s) = 1000 W × 3600 s = 3,600,000 J (3.6 × 10⁶ J)!',
          cn: '为何用千瓦时 kWh 替代焦耳 J（Workbook pp. 103–104）：供电公司按消耗的总能量（而非单纯功率）收费。1 焦耳对家庭用电实在太小（动辄数百万焦耳），故改用千瓦时（1 kWh = 1 度电）：1 kW (1000 W) 电器运行 1 小时 (3600 s) 消耗的能量 = 1000 × 3600 = 3,600,000 J（3.6 × 10⁶ J）！'
        },
        {
          en: '2. Two-Step Electricity Bill Formula (Workbook pp. 104–105): • Step 1: Convert Power to kW (÷ 1000) and Time to HOURS (÷ 60 if in minutes), then E (kWh) = P (kW) × t (h). • Step 2: Total Cost = Energy (kWh) × Price per kWh. Example 1 (Kettle): 2000 W for 0.5 h → 2 kW × 0.5 h = 1.0 kWh (costs 0.10 RMB at 0.1 RMB/kWh, or 2.00 RMB at 2 RMB/kWh). Example 2 (100 W bulb for 4 h): 0.1 kW × 4 h = 0.4 kWh.',
          cn: '家庭电费两步标准公式（Workbook pp. 104–105）：① 先把功率 ÷ 1000 化为 kW、时间化为小时 h，算 E (kWh) = P (kW) × t (h)；② 电费 Cost = 耗电量 (kWh) × 电价单价！教材示例：2000 W 电水壶用 0.5 h = 2 kW × 0.5 h = 1.0 kWh（0.1 RMB/度时花费 0.10 RMB）；100 W 灯泡亮 4 h = 0.1 × 4 = 0.4 kWh。',
          warn: true
        },
        {
          en: '3. Reading Household Electricity Meters (Task 16.2–16.3, Workbook pp. 105–106): To find units used during a billing period, subtract the PREVIOUS meter reading from the CURRENT meter reading: Units Used (kWh) = New Reading − Previous Reading. Then multiply Units Used by the unit price (e.g. 0.1 RMB/kWh in Task 16.2; if given in pence, divide by 100 to convert to pounds £).',
          cn: '家庭电表差值计费法（Task 16.2–16.3）：本期用电量（kWh）= 本期新电表读数 − 上期旧电表读数；再乘以每度电单价（如 Task 16.2 的 0.1 RMB/kWh；若英镑题给便士 pence，除以 100 化为英镑 £）即得总电费！'
        }
      ],
      diagrams: [],
      labNum: 11,
      labTitleEn: 'Lab 11: Live Digital kWh Electricity Meter & Bill Calculator (0.1 RMB/kWh)',
      labTitleCn: '嵌入式互动实验 11：家用电子电表实时滚动读数与 kWh 电费账单计算台',
      tasks: [
        {
          code: 'Task 16.1 (Workbook p. 104 · Kettle & Bulb Worked Demos)',
          qEn: '1. A 2000 W kettle is used for 0.5 hours (30 min). Calculate (a) energy in kWh, (b) equivalent energy in Joules, and (c) cost at 0.1 RMB/kWh (and at 2 RMB/kWh).\n2. A 100 W light bulb runs for 4 hours. Calculate energy in kWh and cost at 2 RMB/kWh.',
          qCn: '1. 一台 2000 W 电水壶运行 0.5 小时（可在上方 Lab 11 直接验证）：求 (a) 耗电量 kWh；(b) 等价焦耳 J；(c) 分别按 0.1 RMB/kWh 与 2 RMB/kWh 计算电费。\n2. 一盏 100 W 灯泡亮 4 小时，求耗电量 kWh 及 2 RMB/kWh 时的电费。',
          ansEn: '1. P = 2000 / 1000 = 2.0 kW → (a) E = 2.0 kW × 0.5 h = 1.0 kWh; (b) E = 2000 W × 1800 s = 3,600,000 J (3.6 × 10⁶ J); (c) Cost = 1.0 × 0.1 = 0.10 RMB (or 1.0 × 2 = 2.00 RMB).\n2. P = 100 / 1000 = 0.1 kW → E = 0.1 kW × 4 h = 0.4 kWh → Cost = 0.4 × 2 = 0.80 RMB.',
          ansCn: '1. P = 2000 ÷ 1000 = 2.0 kW → (a) E = 2.0 × 0.5 = 1.0 kWh；(b) E = 2000 × 1800 = 3,600,000 J（3.6×10⁶ J）；(c) 0.1 RMB/度时 = 0.10 RMB（2 RMB/度时 = 2.00 RMB）。\n2. P = 100 ÷ 1000 = 0.1 kW → E = 0.1 × 4 = 0.4 kWh → 电费 = 0.4 × 2 = 0.80 RMB。'
        },
        {
          code: 'Task 16.2–16.3 (Workbook pp. 105–106 · Meter-Reading Difference & Multi-Appliance Bill)',
          qEn: '1. A household electricity meter reads 4,820 kWh at the start of the month and 5,165 kWh at the end of the month. At 0.1 RMB per unit (kWh), calculate the monthly bill.\n2. A family runs a 3.4 kW heater for 2 hours AND a 110 W TV for 5 hours. Calculate the total kWh used and total cost at 0.1 RMB/kWh.',
          qCn: '1. 某家庭电表月初读数 4,820 kWh，月末读数 5,165 kWh，按 Task 16.2 单价 0.1 RMB/kWh 求本月总电费。\n2. 某晚同时使用了 3.4 kW 取暖器 2 小时与 110 W 电视 5 小时，求总耗电量（kWh）及按 0.1 RMB/kWh 计费的总电费。',
          ansEn: '1. Units used = 5165 − 4820 = 345 kWh → Cost = 345 × 0.1 RMB = 34.50 RMB.\n2. Heater: 3.4 kW × 2 h = 6.80 kWh. TV: 0.11 kW × 5 h = 0.55 kWh.\nTotal Energy = 6.80 + 0.55 = 7.35 kWh → Total Cost = 7.35 × 0.1 = 0.735 RMB (≈ 0.74 RMB).',
          ansCn: '1. 本月用电量 = 5165 − 4820 = 345 kWh → 电费 = 345 × 0.1 = 34.50 RMB。\n2. 取暖器：3.4 kW × 2 h = 6.80 kWh；电视：0.11 kW × 5 h = 0.55 kWh。\n总用电量 = 6.80 + 0.55 = 7.35 kWh → 总电费 = 7.35 × 0.1 = 0.735 RMB（约 0.74 RMB）。'
        }
      ],
      plenaryEn: 'For household electricity bills, convert Watts → kW and time → hours, multiply E = P(kW) × t(h) to get kWh (1 kWh = 3.6 × 10⁶ J), then multiply by unit price!',
      plenaryCn: '一句话收口：算电费必用千瓦乘小时得 kWh（1 度 = 3.6×10⁶ J），切勿把瓦特直接乘分钟！',
      redlineEn: 'EXAM TRAP: kWh is a unit of ENERGY (not power!), and NEVER multiply Watts by hours without dividing Watts by 1000 first!',
      redlineCn: '防坑红线：kWh（千瓦时）是【能量】单位而非功率单位！且算 kWh 前务必先把瓦（W）除以 1000 化为千瓦（kW）！'
    },
    {
      id: 'L17',
      slides: 'Workbook L17 · Tasks 17.1–17.2',
      wbPages: 'Workbook pp. 108–113 (PDF pp. 112–117)',
      titleEn: 'Lesson 17: Series Circuits — Current, Voltage Sharing & Total Resistance',
      titleCn: '第 17 课：串联电路三大铁律（等流、分压、总电阻相加）与 Task 17.1–17.2',
      keywords: ['Series Circuit 串联电路', 'I_T = I_1 = I_2 电流处处相等', 'V_T = V_1 + V_2 电压分摊', 'R_T = R_1 + R_2 总电阻相加', 'Single Loop 单一回路'],
      starter: {
        en: '1. In a single-loop series circuit with two bulbs, does current get "used up" after passing through the first bulb?\n2. If a 6 V battery powers two IDENTICAL bulbs in series, what voltage does each bulb get?',
        cn: '1. 在两个灯泡组成的单一串联回路中，电流流过第一个灯泡后会被“用掉”变小吗？\n2. 6 V 电池串联点亮两个完全相同的灯泡，每个灯泡分得多少伏电压？'
      },
      lo: {
        allEn: 'Identify a series circuit (one single continuous loop) and measure current/voltage at multiple points (Task 17.1).',
        allCn: '识别串联电路（单一闭合回路），并在多点规范测量电流与电压（Task 17.1）。',
        mostEn: 'State and apply the 3 Series Circuit Rules: I_T = I_1 = I_2, V_T = V_1 + V_2, and R_T = R_1 + R_2.',
        mostCn: '熟记并应用串联电路三大铁律：电流处处相等、电源电压分摊、总电阻等于各分电阻之和。',
        someEn: 'Solve multi-component series problems (Task 17.2) combining R_T = R_1 + R_2, I = V / R_T, and individual component voltages V = I R.',
        someCn: '联立总电阻、欧姆定律与串联分压攻克 Task 17.2 不等阻值串联计算题。'
      },
      concepts: [
        {
          en: '1. Rule 1 — Current in Series (I_T = I_1 = I_2): Because there is only ONE pathway for charge to flow, the current is the SAME at every single point around a series circuit! Current is NEVER used up by a bulb — only ENERGY is transferred.',
          cn: '铁律 1 · 电流处处相等（I_T = I_1 = I_2）：串联只有唯一一条通路，电荷无处分流，回路各处电流完全相同！灯泡只消耗电能，绝不消耗电荷或电流。'
        },
        {
          en: '2. Rule 2 — Voltage in Series (V_T = V_1 + V_2): The supply potential difference (EMF) is SHARED across all components in the loop. Identical components share voltage equally; for different resistances, a LARGER resistor takes a LARGER share of the supply voltage (since V = I × R and I is the same!).',
          cn: '铁律 2 · 电源电压分摊（V_T = V_1 + V_2）：电源总电压被各串联元件共同分担。相同元件平分电压；不同电阻按阻值正比分压——电阻越大，分得的电压越高（V = IR，等流时阻大压大）！',
          warn: true
        },
        {
          en: '3. Rule 3 — Total Resistance in Series (R_T = R_1 + R_2 + ...): Adding components in series forces current through MORE obstacles in sequence, so total resistance EQUALS the SUM of individual resistances (R_T = R_1 + R_2). Therefore adding more bulbs in series INCREASES total R and DECREASES total current I!',
          cn: '铁律 3 · 总电阻直接相加（R_T = R_1 + R_2 + ...）：串联元件越多，电荷依次经过的阻碍越多，总电阻等于各分电阻之和；因此在同一电源下多串联一个灯泡，总电阻变大、总电流变小、灯泡变暗！'
        }
      ],
      diagrams: [],
      labNum: 6,
      labTitleEn: 'Lab 6 (Series Mode): Live Series Current, Voltage Split & Total R Simulator',
      labTitleCn: '嵌入式互动实验 6（切换串联模式）：实时验证等流、分压与总电阻相加',
      tasks: [
        {
          code: 'Task 17.1–17.2 (Workbook pp. 109–112 · Series Resistance & Voltage Split)',
          qEn: '1. A 4 Ω resistor and an 8 Ω resistor are connected IN SERIES to a 12 V battery.\n(a) Calculate the total resistance R_T.\n(b) Calculate the current I flowing from the battery (and through each resistor).\n(c) Calculate the potential difference V₁ across the 4 Ω resistor and V₂ across the 8 Ω resistor, and verify V₁ + V₂ = 12 V.\n2. If ONE bulb in a string of series fairy lights breaks (filament snaps), what happens to all the other bulbs and why?',
          qCn: '1. 将 4 Ω 与 8 Ω 电阻串联接在 12 V 电池两端（可在上方 Lab 6 串联模式验证）：\n(a) 求总电阻 R_T；\n(b) 求回路电流 I；\n(c) 分别求 4 Ω 与 8 Ω 两端分压 V₁、V₂，并验证 V₁ + V₂ = 12 V。\n2. 如果一串串联彩灯中有一个灯泡灯丝烧断，其余灯泡会怎样？说明原因。',
          ansEn: '1. (a) R_T = R₁ + R₂ = 4 + 8 = 12 Ω.\n(b) I = V_T / R_T = 12 V / 12 Ω = 1.0 A (same 1.0 A everywhere in series!).\n(c) V₁ = I × R₁ = 1.0 × 4 = 4.0 V; V₂ = I × R₂ = 1.0 × 8 = 8.0 V. Check: 4.0 V + 8.0 V = 12.0 V ✓\n2. ALL other bulbs go OUT immediately — a broken filament opens the single continuous loop so current drops to 0 A everywhere.',
          ansCn: '1. (a) R_T = 4 + 8 = 12 Ω；\n(b) I = 12 ÷ 12 = 1.0 A（串联处处 1.0 A）；\n(c) V₁ = 1.0 × 4 = 4.0 V，V₂ = 1.0 × 8 = 8.0 V，核验 4 + 8 = 12 V ✓。\n2. 其余灯泡全部熄灭！串联只有唯一一条回路，任一处断开即成开路，全回路电流归零。'
        }
      ],
      plenaryEn: 'Series circuit mantra: ONE loop → SAME current (I_T = I_1 = I_2), SHARED voltage (V_T = V_1 + V_2), ADDED resistance (R_T = R_1 + R_2).',
      plenaryCn: '一句话收口：串联一根筋——电流处处同、电压按阻分、电阻直接加！',
      redlineEn: 'EXAM TRAP: Current is NOT smaller after passing through a bulb in series! Ammeters placed before and after a series bulb ALWAYS read the exact same value.',
      redlineCn: '防坑红线：串联回路中灯泡前后的电流表读数永远完全相等，严禁说“电流流过灯泡变小了”！'
    },
    {
      id: 'L18',
      slides: 'Workbook L18 · Tasks 18.1–18.5',
      wbPages: 'Workbook pp. 114–120 (PDF pp. 118–124)',
      titleEn: 'Lesson 18: Parallel Circuits & The Junction Rule',
      titleCn: '第 18 课：并联电路、节点分流规律（Junction Rule）与三灯泡混联分析',
      keywords: ['Parallel Circuit 并联电路', 'Junction Rule 节点规律', 'V_T = V_1 = V_2 各支路等压', 'I_T = I_1 + I_2 干路等于支路和', 'Independent Branches 独立控制'],
      starter: {
        en: '1. In your bedroom at home, if you switch OFF the desk lamp, does the ceiling light also turn off? Are household lights wired in series or in parallel?\n2. At a fork in a river, if 10 L/s flows in and 4 L/s goes left, how much MUST go right?',
        cn: '1. 家里关掉书桌台灯时，头顶吸顶灯会跟着灭吗？家用照明电路是串联还是并联？\n2. 河流分岔口：干流每秒流入 10 升水，左支流分走 4 升/秒，右支流必然是多少？'
      },
      lo: {
        allEn: 'Distinguish series (single branch) from parallel (multiple branches) circuits accurately (Task 18.1).',
        allCn: '快速判别串联电路（单支路）与并联电路（多支路）（Task 18.1）。',
        mostEn: 'Apply the Parallel Voltage Rule (V_T = V_1 = V_2) and Junction Rule (I_T = I_1 + I_2) to find missing readings (Tasks 18.2–18.4).',
        mostCn: '熟练运用并联等压（V_T = V_1 = V_2）与节点分流（I_T = I_1 + I_2）求解干路与支路读数（Tasks 18.2–18.4）。',
        someEn: 'Explain why a lower-resistance branch draws MORE current and analyse 3-bulb mixed parallel circuits (Task 18.5).',
        someCn: '解释低电阻支路分得更大电流的原因，并攻克 Task 18.5 三灯泡混联电路电流电压分析。'
      },
      concepts: [
        {
          en: '1. Parallel Voltage Rule (V_T = V_1 = V_2 · Task 18.3–18.4): Each separate branch in a parallel circuit is connected directly across the power supply, so EVERY branch receives the FULL supply voltage! Example (Workbook p. 118): with three 1.5 V cells in series, total supply EMF = 4.5 V → Branch 1 gets 4.5 V AND Branch 2 gets 4.5 V.',
          cn: '并联等压铁律（V_T = V_1 = V_2）：每条独立支路两端都直接跨接在电源两极，因此各支路电压完全相等且等于电源总电压！教材例（Task 18.4）：3 节 1.5 V 电池共 4.5 V，则每条并联支路均获 4.5 V。'
        },
        {
          en: '2. The Junction Rule (I_T = I_1 + I_2 · Task 18.2 & 18.4): Electric charge is conserved — at any junction, total current entering equals total current leaving! So main-branch current equals the SUM of branch currents (I_T = I_1 + I_2). Crucially, a LOWER-resistance branch receives MORE current, while a HIGHER-resistance branch receives LESS current (I = V / R with equal V)!',
          cn: '节点分流铁律（Junction Rule · I_T = I_1 + I_2）：电荷守恒，流入节点的总电流等于流出各支路的电流之和！且各支路按阻值反比分流——【低电阻支路分得更大电流，高电阻支路分得更小电流】（等压下 I = V/R）！',
          warn: true
        },
        {
          en: '3. Three-Bulb Mixed Circuit (Task 18.5, Workbook p. 119): Branch 1 has ONE bulb (resistance R) while Branch 2 has TWO identical bulbs in series (resistance 2R), both across supply V. • Both branches receive the SAME voltage V (so Branch 1 single bulb gets V, while Branch 2 two bulbs each share V/2 → dimmer!). • Because Branch 1 has HALF the resistance of Branch 2, Branch 1 draws TWICE as much current as Branch 2 (I₁ = 2 I₂), and main current I_T = I₁ + I₂!',
          cn: 'Task 18.5 三灯泡混联经典模型（支路 1 放 1 个灯泡，支路 2 串联 2 个相同灯泡）：① 两条支路总电压相等（均为电源电压 V），但支路 2 两灯泡各分 V/2，因此支路 1 的单灯最亮、支路 2 的双灯较暗；② 支路 1 电阻仅支路 2 一半，故支路 1 电流是支路 2 的 2 倍（I₁ = 2 I₂），干路电流 I_T = I₁ + I₂！'
        }
      ],
      diagrams: [],
      labNum: 6,
      labTitleEn: 'Lab 6 (Parallel Mode): Live Junction Rule (I_T = I_1 + I_2) & Branch Split',
      labTitleCn: '嵌入式互动实验 6（切换并联模式）：动态演示节点分流与低阻大流现象',
      tasks: [
        {
          code: 'Task 18.4–18.5 (Workbook pp. 118–119 · Junction Rule & 3-Bulb Mixed Circuit)',
          qEn: '1. Three 1.5 V cells are connected in series to power TWO parallel branches: Branch 1 has a 3 Ω resistor and Branch 2 has a 6 Ω resistor.\n(a) What is the voltage across Branch 1 and across Branch 2?\n(b) Calculate I₁ (Branch 1), I₂ (Branch 2), and the total main-branch current I_T.\n2. In Task 18.5 (1 bulb in Branch 1 vs 2 identical bulbs in series in Branch 2, connected to a 6 V supply): compare the brightness and voltage of the bulbs in Branch 1 vs Branch 2.',
          qCn: '1. 三节 1.5 V 电池串联给两条并联支路供电：支路 1 为 3 Ω 电阻，支路 2 为 6 Ω 电阻。\n(a) 两条支路电压各为多少？\n(b) 分别求 I₁、I₂ 与干路总电流 I_T。\n2. Task 18.5（6 V 电源，支路 1 放 1 个灯泡，支路 2 串联 2 个相同灯泡）：对比两支路灯泡两端电压与亮度差异。',
          ansEn: '1. (a) Supply V = 3 × 1.5 = 4.5 V → BOTH Branch 1 and Branch 2 receive 4.5 V.\n(b) I₁ = 4.5 / 3 = 1.5 A; I₂ = 4.5 / 6 = 0.75 A (lower R gets 2× more current!). Total I_T = I₁ + I₂ = 1.5 + 0.75 = 2.25 A.\n2. Branch 1 single bulb gets the full 6 V → BRIGHTEST (and carries twice the current of Branch 2). Branch 2 two series bulbs share 6 V equally (3 V each) → DIMMER.',
          ansCn: '1. (a) 总电压 = 3 × 1.5 = 4.5 V，两条并联支路均得 4.5 V；\n(b) I₁ = 4.5 ÷ 3 = 1.5 A，I₂ = 4.5 ÷ 6 = 0.75 A（低阻支路电流是高阻支路的 2 倍！），干路 I_T = 1.5 + 0.75 = 2.25 A。\n2. 支路 1 单灯独享 6 V 最亮（且支路电流为支路 2 的 2 倍）；支路 2 两串联灯泡平分 6 V（各 3 V）明显较暗。'
        }
      ],
      plenaryEn: 'Parallel circuit advantages: every appliance gets full mains voltage, can be switched independently, and if one fails the others stay ON!',
      plenaryCn: '一句话收口：并联各支路等压满额供电、互不干扰可独立开关，节点分流遵循“低阻大流”！',
      redlineEn: 'EXAM TRAP: Parallel branches do NOT split the supply voltage! Every branch connected directly across the supply gets the FULL supply voltage V_T.',
      redlineCn: '防坑红线：并联支路绝不分摊电源电压！凡直接跨接电源两端的支路均获完整电源电压 V_T！'
    },
    {
      id: 'L19',
      slides: 'Workbook L19 · Housekeeping',
      wbPages: 'Workbook pp. 121–126 (PDF pp. 125–130)',
      titleEn: 'Lesson 19: Housekeeping — Electricity Bills + Series & Parallel Circuit Mastery',
      titleCn: '第 19 课：综合复盘（Task 19.1 电费清算 + Task 19.2–19.3 串并联填表与真题演练）',
      keywords: ['Task 19.1 kWh Bill 电费复盘', 'Task 19.2 Missing Values 串并联填表', 'Task 19.3 Exam Style 真题演练', 'Series vs Parallel Matrix 串并联对照'],
      starter: {
        en: 'Rapid-fire table check: Fill in "SAME" or "SHARED/ADDED" for a 2-branch circuit:\n• Series: Current = ___, Voltage = ___\n• Parallel: Current = ___, Voltage = ___',
        cn: '课前极速矩阵填空（填“相等”或“分摊/相加”）：\n• 串联：电流 = ___，电压 = ___\n• 并联：电流 = ___，电压 = ___'
      },
      lo: {
        allEn: 'Review kWh electricity billing (Task 19.1) with spotless W → kW and min → h conversions.',
        allCn: '零失误复盘 Task 19.1 kWh 家用电费计算与单位换算。',
        mostEn: 'Complete missing ammeter & voltmeter values across series and parallel circuit diagrams (Task 19.2).',
        mostCn: '熟练完成 Task 19.2 串并联电路缺值电流表/电压表填表题。',
        someEn: 'Tackle IGCSE exam-style multi-step circuit questions (Task 19.3) and design a verifiable custom circuit puzzle (Task 19.4).',
        someCn: '独立攻克 Task 19.3 IGCSE 风格真题演练，并能基于 Lab 6 自主出题互测（Task 19.4）。'
      },
      concepts: [
        {
          en: '1. Series vs Parallel Master Decision Matrix (Task 19.2): • SERIES (1 loop): I_T = I_1 = I_2 (same everywhere); V_T = V_1 + V_2 (shared); R_T = R_1 + R_2 (adds up). • PARALLEL (multiple loops): V_T = V_1 = V_2 (same across every branch); I_T = I_1 + I_2 (junction sum); adding branches REDUCES total resistance and INCREASES total current from the supply!',
          cn: '串并联速查总矩阵（Task 19.2）：【串联】一回路→等流（I_T=I_1=I_2）、分压（V_T=V_1+V_2）、电阻相加；【并联】多支路→等压（V_T=V_1=V_2）、分流（I_T=I_1+I_2）、支路越多总阻越小、干路电流越大！'
        },
        {
          en: '2. Task 19.1 Electricity Bill Cross-Check: Remember the two distinct energy formulas: • Physics lab (Joules): E (J) = P (W) × t (s) = V × I × t. • Utility bill (kWh): E (kWh) = P (kW) × t (h), then Cost = kWh × Price per unit. Never mix Watts with hours or kW with seconds!',
          cn: 'Task 19.1 电费与焦耳双轨防混检：① 焦耳轨道 E(J) = P(W) × t(s)；② 电费轨道 E(kWh) = P(kW) × t(h) → Cost = kWh × 单价。严禁跨轨混乘（瓦×小时 或 千瓦×秒）！',
          warn: true
        },
        {
          en: '3. Task 19.3–19.4 Exam-Style Circuit Problem Protocol: Step 1 — Identify Series vs Parallel loops first. Step 2 — Mark all known voltages (remember parallel branches share full supply V!). Step 3 — Use I = V / R on individual branches BEFORE applying the Junction Rule I_T = I_1 + I_2 (or series R_T = R_1 + R_2 BEFORE I = V / R_T).',
          cn: 'Task 19.3–19.4 电路真题三步破题法：① 先判串并联结构；② 先标各支路电压（并联直接抄电源电压）；③ 串联先求总阻再求电流，并联先用 I=V/R 逐支路求分流再相加得干路电流！'
        }
      ],
      diagrams: [],
      labNum: 6,
      labTitleEn: 'Lab 6: Build & Verify Task 19.2–19.4 Custom Series/Parallel Circuits',
      labTitleCn: '嵌入式互动实验 6：实时搭建并验算 Task 19.2–19.4 串并联填表题',
      tasks: [
        {
          code: 'Task 19.1–19.3 (Workbook pp. 122–125 · Mixed Housekeeping Drill)',
          qEn: '1. [Task 19.1] A 1500 W microwave runs for 20 minutes. Find energy used in kWh and cost at 0.60 RMB/kWh.\n2. [Task 19.2] Two identical bulbs are in PARALLEL across a 12 V supply. Main ammeter reads 1.6 A. Find (a) voltage across each bulb, (b) current in each branch, and (c) resistance of one bulb.\n3. [Task 19.3] Now rewire the SAME two identical bulbs in SERIES across the same 12 V supply. Predict the new voltage across each bulb and the new total current!',
          qCn: '1. [Task 19.1] 一台 1500 W 微波炉运行 20 分钟，求耗电量（kWh）及 0.60 RMB/kWh 时的电费。\n2. [Task 19.2] 两个相同灯泡并联在 12 V 电源两端，干路电流表读数 1.6 A，求：(a) 每个灯泡电压；(b) 每条支路电流；(c) 单个灯泡电阻。\n3. [Task 19.3] 若把这两个相同灯泡改为串联接在同一 12 V 电源上，求新单灯电压与新总电流！',
          ansEn: '1. P = 1500 / 1000 = 1.5 kW; t = 20 / 60 = 1/3 h → E = 1.5 × (1/3) = 0.50 kWh → Cost = 0.50 × 0.60 = 0.30 RMB.\n2. (a) 12 V across each parallel bulb. (b) Identical branches split 1.6 A equally → 0.80 A each. (c) R = V / I = 12 / 0.80 = 15 Ω.\n3. In series: R_T = 15 + 15 = 30 Ω → each bulb gets 12 / 2 = 6 V; new current I = 12 / 30 = 0.40 A (one-quarter of the parallel main current!).',
          ansCn: '1. P = 1.5 kW，t = 20/60 = 1/3 h → E = 1.5 × 1/3 = 0.50 kWh → 电费 = 0.50 × 0.60 = 0.30 RMB。\n2. (a) 并联每灯 12 V；(b) 相同支路平分干流：1.6 ÷ 2 = 0.80 A；(c) 单灯电阻 R = 12 ÷ 0.80 = 15 Ω。\n3. 改串联后：R_T = 15 + 15 = 30 Ω → 每灯分压 6 V，总电流 I = 12 ÷ 30 = 0.40 A（仅为并联干路电流的 1/4！）。'
        }
      ],
      plenaryEn: 'Same two bulbs in parallel draw 4× the total current of the same two bulbs in series — because each bulb gets 2× the voltage and there are 2 pathways!',
      plenaryCn: '一句话收口：同电源下两相同灯泡并联的干路总电流是串联时的 4 倍（电压加倍且通道翻倍）！',
      redlineEn: 'EXAM TRAP: In Task 19.2–19.3, ALWAYS check whether the ammeter is on the MAIN branch (reads I_T = I_1 + I_2) or inside a SINGLE branch (reads I_1 only)!',
      redlineCn: '防坑红线：做电路填表题务必先看清电流表在干路（测总电流 I_1+I_2）还是在某条支路内（仅测单支路电流）！'
    },
    {
      id: 'L20',
      slides: 'Workbook L20 · Tasks 20.1–20.3',
      wbPages: 'Workbook pp. 127–134 (PDF pp. 131–138)',
      titleEn: 'Lesson 20: Resistors in Parallel (1/R_T = 1/R_1 + 1/R_2 & Highway Analogy)',
      titleCn: '第 20 课：并联电阻定量计算（总阻必小于任一支路 · 10 Ω ∥ 20 Ω = 6.67 Ω）',
      keywords: ['1/R_T = 1/R_1 + 1/R_2', 'Product / Sum 积除以和', 'Always Smaller 总阻必更小', 'Highway Lanes 公路增车道类比', 'Reciprocal 倒数还原'],
      starter: {
        en: '1. On a busy toll highway, if you open a SECOND toll lane (even a slightly slower lane!), does the total traffic resistance INCREASE or DECREASE?\n2. Predict without calculating: if you wire a 10 Ω bulb and a 20 Ω bulb in parallel, is total resistance bigger than 20 Ω, between 10 and 20 Ω, or SMALLER than 10 Ω?',
        cn: '1. 繁忙高速公路收费站如果多开一条通道（哪怕稍慢一点），整体通行阻力是变大还是变小？\n2. 先直觉预测：把 10 Ω 与 20 Ω 灯泡并联，总电阻是大于 20 Ω、介于 10–20 Ω 之间，还是【小于 10 Ω】？'
      },
      lo: {
        allEn: 'State the Golden Rule of Parallel Resistance: total resistance is ALWAYS SMALLER than the smallest individual branch resistance (Task 20.1).',
        allCn: '牢记并联电阻铁律：并联总电阻永远【小于】任一单独支路的电阻（Task 20.1）。',
        mostEn: 'Calculate total resistance of two parallel resistors using 1/R_T = 1/R_1 + 1/R_2 (and R_T = R_1 R_2 / (R_1 + R_2)), including the 10 Ω ∥ 20 Ω = 6.67 Ω worked example.',
        mostCn: '熟练运用倒数公式 1/R_T = 1/R_1 + 1/R_2 与两电阻速算 R_1 R_2 / (R_1 + R_2)，掌握 10 Ω ∥ 20 Ω = 6.67 Ω 经典例题。',
        someEn: 'Solve 3-branch and mixed series-parallel resistance challenges (Tasks 20.2–20.3) and self-check answers with the "smaller-than-smallest" rule.',
        someCn: '攻克 Task 20.2–20.3 三支路及串并联混合挑战题，并用“总阻小于最小支路”铁律即时验算。'
      },
      concepts: [
        {
          en: '1. Core Iron Rule & Highway Analogy (Task 20.1, Workbook p. 128): In a parallel circuit, the total resistance is ALWAYS SMALLER than ANY individual branch resistance! Adding more resistors in parallel opens EXTRA PATHWAYS (like opening extra lanes on a congested highway), making it EASIER for total current to flow from the battery → total R DECREASES!',
          cn: '核心铁律与公路车道类比（Task 20.1）：并联总电阻永远【严格小于】其中阻值最小的那条支路！每多并联一条支路，就如同给堵车高速多开一条新车道，总通流能力增强、总电阻必然减小！',
          warn: true
        },
        {
          en: '2. Parallel Resistance Equations: • General Formula (2, 3, or more branches): 1 / R_T = 1 / R₁ + 1 / R₂ (+ 1 / R₃ ...). • Two-Resistor Quick Shortcut (Product over Sum): R_T = (R₁ × R₂) / (R₁ + R₂). • Identical-Resistor Shortcut: n identical resistors R in parallel → R_T = R / n (e.g. two 10 Ω in parallel = 5 Ω!).',
          cn: '并联总电阻三大公式：① 通用倒数式 1/R_T = 1/R₁ + 1/R₂ (+ 1/R₃…)；② 两电阻积除以和速算 R_T = (R₁ × R₂) / (R₁ + R₂)；③ n 个相同电阻 R 并联速算 R_T = R / n（如两个 10 Ω 并联 = 5 Ω）。'
        },
        {
          en: '3. Official Textbook Worked Example (Workbook p. 129 · 10 Ω ∥ 20 Ω): Step 1 — Take reciprocals: 1/10 = 0.10, 1/20 = 0.05. Step 2 — Add fractions: 1/R_T = 0.10 + 0.05 = 0.15. Step 3 — FLIP (take reciprocal!) to get R_T: R_T = 1 / 0.15 = 6.67 Ω! Quick check via shortcut: (10 × 20) / (10 + 20) = 200 / 30 = 6.67 Ω < 10 Ω ✓',
          cn: '教材经典例题三步法（Workbook p. 129 · 10 Ω ∥ 20 Ω）：① 取倒数 1/10 = 0.10、1/20 = 0.05；② 相加得 1/R_T = 0.15；③ 千万别忘【最后翻倒数】：R_T = 1 ÷ 0.15 = 6.67 Ω！速算核验：(10×20)÷(10+20) = 200÷30 = 6.67 Ω < 10 Ω ✓'
        }
      ],
      diagrams: [],
      labNum: 6,
      labTitleEn: 'Lab 6 (Parallel Mode): Dial 10 Ω ∥ 20 Ω & Verify R_T = 6.67 Ω Live',
      labTitleCn: '嵌入式互动实验 6（并联模式）：调出 10 Ω ∥ 20 Ω 实时验证 R_T = 6.67 Ω',
      tasks: [
        {
          code: 'Task 20.2–20.3 (Workbook pp. 130–133 · Parallel & Mixed Resistance Ladder)',
          qEn: '1. [Core] Calculate the total resistance of a 6 Ω resistor and a 12 Ω resistor connected in parallel.\n2. [Core] Three resistors (4 Ω, 6 Ω, and 12 Ω) are wired in parallel. Find R_T.\n3. [Challenge · Task 20.3] A 10 Ω and 20 Ω parallel block is connected IN SERIES with a 5 Ω resistor across a 12 V supply. Find (a) total resistance R_total and (b) total supply current I.',
          qCn: '1. [基础] 求 6 Ω 与 12 Ω 并联的总电阻 R_T。\n2. [进阶] 求 4 Ω、6 Ω、12 Ω 三个电阻并联的总电阻 R_T。\n3. [挑战 · Task 20.3] 将（10 Ω ∥ 20 Ω）并联模块再与一个 5 Ω 电阻串联接在 12 V 电源上，求 (a) 全电路总电阻与 (b) 电源总电流 I。',
          ansEn: '1. R_T = (6 × 12) / (6 + 12) = 72 / 18 = 4.0 Ω (Check: 4.0 Ω < 6 Ω ✓).\n2. 1/R_T = 1/4 + 1/6 + 1/12 = 3/12 + 2/12 + 1/12 = 6/12 = 1/2 → Flip! R_T = 2.0 Ω (Check: 2.0 Ω < 4 Ω ✓).\n3. (a) Parallel block = (10 × 20) / (10 + 20) = 6.67 Ω; add series 5 Ω → R_total = 6.67 + 5 = 11.67 Ω.\n(b) I = V / R_total = 12 / 11.67 ≈ 1.03 A.',
          ansCn: '1. R_T = (6×12)÷(6+12) = 72÷18 = 4.0 Ω（小于 6 Ω ✓）。\n2. 1/R_T = 1/4 + 1/6 + 1/12 = 6/12 = 1/2 → 翻倒数得 R_T = 2.0 Ω（小于 4 Ω ✓）。\n3. (a) 先算并联块 10∥20 = 6.67 Ω，再加串联 5 Ω → 总阻 = 11.67 Ω；\n(b) 电源总电流 I = 12 ÷ 11.67 ≈ 1.03 A。'
        }
      ],
      plenaryEn: 'Always check your parallel resistance answer against the smallest branch: if R_T is NOT smaller than the smallest branch, you forgot to flip 1/R_T!',
      plenaryCn: '一句话收口：算完并联总电阻立刻核对“是否小于最小支路”——若没更小，一定是漏了最后翻倒数！',
      redlineEn: 'EXAM TRAP: Leaving 1/R_T = 0.15 Ω as the final answer (forgetting to take the reciprocal 1 / 0.15 = 6.67 Ω) is the #1 mistake in Lesson 20!',
      redlineCn: '防坑红线：算出 1/R_T = 0.15 就直接当最终答案交卷（忘记取倒数 1÷0.15 = 6.67 Ω）是 L20 头号失分坑！'
    },
    {
      id: 'L21',
      slides: 'Workbook L21 · Tasks 21.1–21.3',
      wbPages: 'Workbook pp. 135–147 (PDF pp. 139–151)',
      titleEn: 'Lesson 21: Potential Divider Circuits, LDR Light Sensors & NTC Thermistors',
      titleCn: '第 21 课：串联分压器（V_out 公式）、LDR 光敏电阻与 NTC 热敏电阻传感器',
      keywords: ['Potential Divider 分压器', 'V_out = V_in × R_2/(R_1+R_2)', 'LDR 光敏电阻 (亮低暗高)', 'NTC Thermistor 热敏电阻 (热低冷高)', 'Output Inversion 上下反相', 'Free Electrons 自由电子'],
      starter: {
        en: '1. Imagine sharing a 12-slice pizza (12 V supply) between two resistors in series (R₁ = 2 kΩ, R₂ = 4 kΩ): which resistor gets the BIGGER slice of voltage?\n2. How does an automatic streetlight "know" it has become dark outside without a human flipping a switch?',
        cn: '1. 把 12 V 电源比作一张 12 块的大披萨，分给串联的 R₁ = 2 kΩ 与 R₂ = 4 kΩ：哪一个电阻分到的电压“披萨块”更大？\n2. 路灯没有人手动按开关，为什么天一黑就能自动亮起？'
      },
      lo: {
        allEn: 'Explain how a potential divider splits supply voltage between two series resistors and apply V_out = V_in × R_2 / (R_1 + R_2).',
        allCn: '理解分压器“阻大压大”的分压原理，熟练运用 V_out = V_in × R_2 / (R_1 + R_2) 计算输出电压。',
        mostEn: 'Describe sliding dimmer control (Task 21.1) and explain LDR resistance changes in bright vs dark light using free electrons (Task 21.2).',
        mostCn: '描述滑线变阻器调光原理（Task 21.1），并从自由电子数量微观解释 LDR 亮低暗高特性（Task 21.2）。',
        someEn: 'Predict output voltage inversion when swapping LDR/Thermistor between top (R₁) and bottom (R₂) positions to design automatic streetlights and fire alarms.',
        someCn: '掌握 LDR/NTC 放在上臂 vs 下臂时的输出反相规律，自主设计天黑自动路灯与高温报警分压电路。'
      },
      concepts: [
        {
          en: '1. Potential Divider Formula & "Bigger R, Bigger V" (Workbook pp. 135–137): Two resistors R₁ (top) and R₂ (bottom) in series divide supply voltage V_in in direct ratio to their resistances: V_out (across R₂) = V_in × R₂ / (R₁ + R₂). Key idea: "The BIGGER the resistor, the BIGGER its share of the supply voltage!" Moving a potentiometer slider (Task 21.1) smoothly varies the length/resistance ratio from 0 V all the way to full V_in.',
          cn: '串联分压公式与“阻大压大”铁律（Workbook pp. 135–137）：V_out = V_in × R₂ / (R₁ + R₂)——串联等流下谁阻值占比大，谁分得的电压就大！Task 21.1 滑线变阻器调光通过移动滑片连续改变接入电阻比例，从而将灯泡电压从 0 V 平滑调至满压。'
        },
        {
          en: '2. LDR & NTC Thermistor Microscopic Physics (Task 21.2, Workbook pp. 140, 143): • LDR (Light-Dependent Resistor): BRIGHT light → light gives energy to release MORE FREE ELECTRONS → VERY LOW resistance (a few kΩ); DARK → FEWER FREE ELECTRONS → VERY HIGH resistance (millions of Ω)! • NTC Thermistor: HOT → thermal energy releases more free charge carriers → LOW resistance; COLD → HIGH resistance. An LDR alone only changes resistance — pairing it with a FIXED RESISTOR in a potential divider turns resistance change into a usable VOLTAGE signal V_out!',
          cn: 'LDR 与 NTC 微观导电机制（Task 21.2）：① 光敏电阻 LDR【亮低暗高】——强光照提供能量激发出更多自由电子→电阻骤降；黑暗中自由电子极少→电阻极高（数兆欧）！② NTC 热敏电阻【热低冷高】——升温释放更多自由载流子→电阻骤降。单独 LDR 只能变电阻，必须与定值电阻串联组成【分压器】才能转成可读电压信号 V_out！',
          warn: true
        },
        {
          en: '3. Top vs Bottom Position Inversion Rule (Workbook p. 141): Always measure V_out across the BOTTOM component (R₂)! • Case 1 (LDR on TOP, Fixed R on BOTTOM): Bright light → LDR resistance LOW → LDR takes less V → V_out across bottom fixed R goes HIGH! (Dark → V_out LOW). • Case 2 (Fixed R on TOP, LDR on BOTTOM): Dark → LDR resistance VERY HIGH → LDR grabs most of V_in → V_out across bottom LDR goes HIGH! (Ideal for automatic streetlights that switch ON in the dark! Same inversion applies to NTC thermistors: NTC on top → V_out HIGH when HOT for a cooling fan/fire alarm!).',
          cn: '传感器“在上 vs 在下”输出反相铁律（Workbook p. 141，V_out 恒测下臂 R₂）：① LDR 在上、定值在下→天亮时 LDR 阻小分压少，下臂定值电阻 V_out 升高；② 定值在上、LDR 在下→天黑时 LDR 阻大霸占大部分电压，下臂 V_out 升高（天黑自动开路灯首选！）。NTC 热敏电阻同理：NTC 在上臂时，高温→阻小→下臂 V_out 飙升触发温控风扇/火警！'
        }
      ],
      diagrams: [],
      labNum: 7,
      labTitleEn: 'Lab 7: Live Potential Divider, LDR Brightness & NTC Temperature Sensor Lab',
      labTitleCn: '嵌入式互动实验 7：分压公式实时算台 + LDR 光控与 NTC 温控反相演示',
      tasks: [
        {
          code: 'Task 21.2 (Workbook pp. 141–143 · LDR Micro-Explanation & Position Swap)',
          qEn: '1. Complete the microscopic explanation (use: electrons, free, high): "In the dark, there are fewer ___ ___ inside the LDR, so its resistance is very ___."\n2. A 12 V supply powers R₁ = 3 kΩ (top) and R₂ = 9 kΩ (bottom). Calculate V_out across R₂.\n3. Challenge (Q14): A student puts the LDR on the BOTTOM of a potential divider and says "In bright light, V_out across the LDR will be HIGH." Is the student correct? Explain why.',
          qCn: '1. 填空（用词：electrons, free, high）：黑暗中 LDR 内部的___ ___更少，因此其电阻极___。\n2. 12 V 电源串联分压器 R₁ = 3 kΩ（上）、R₂ = 9 kΩ（下），求下臂输出电压 V_out。\n3. 挑战题（Q14）：某同学把 LDR 放在分压器【下臂】，宣称“强光照射时下臂 V_out 会变高”。他说的对吗？说明理由。',
          ansEn: '1. fewer FREE ELECTRONS → resistance is very HIGH.\n2. V_out = V_in × R₂ / (R₁ + R₂) = 12 × 9 / (3 + 9) = 12 × 9 / 12 = 9.0 V.\n3. INCORRECT! In bright light, the bottom LDR resistance becomes VERY LOW, so it takes a much SMALLER share of the supply voltage → V_out becomes LOW (it goes HIGH in the DARK, which is great for streetlights!).',
          ansCn: '1. fewer free electrons（更少自由电子）→ resistance is very high（电阻极高）。\n2. V_out = 12 × 9 ÷ (3 + 9) = 9.0 V。\n3. 错误！强光下下臂 LDR 电阻骤降，按“阻大压大”原则它分得的电压份额反而变得极小，因此 V_out 变低（反而在天黑时 V_out 变高，适合做自动路灯！）。'
        }
      ],
      plenaryEn: 'Potential divider mastery in 3 steps: ① Check how Light/Heat changes sensor R (LDR bright=low; NTC hot=low); ② Apply "Bigger R gets Bigger V"; ③ Check whether V_out is across the sensor or the fixed resistor!',
      plenaryCn: '一句话收口：分压传感器三步必杀——先判阻值升/降（亮低热低）、再套“阻大压大”、最后看清 V_out 测上还是测下！',
      redlineEn: 'EXAM TRAP: Both LDRs and NTC thermistors have LOWER resistance when light/temperature INCREASES — never confuse them with ordinary metal wires whose resistance rises when hot!',
      redlineCn: '防坑红线：LDR（越亮阻越低）与 NTC 热敏电阻（越热阻越低）都是半导体“反向变化”，切勿与普通金属丝“越热阻越高”搞反！'
    },
    {
      id: 'L22',
      slides: 'Workbook L22 · Tasks 22.1–22.5',
      wbPages: 'Workbook pp. 148–157 (PDF pp. 152–161)',
      titleEn: 'Lesson 22: Mains Hazards, Three-Pin Plug, Fuses, Earthing & Circuit Breakers',
      titleCn: '第 22 课：230 V/50 Hz 市电危害、三脚插头接线、地线熔断机制、双重绝缘与 RCCB/断路器',
      keywords: ['230 V / 50 Hz AC 市电', 'Live Brown / Neutral Blue / Earth Green-Yellow', 'Earthing + Fuse 地线触发熔断', 'Double Insulation 双重绝缘', 'Electromagnetic Circuit Breaker 电磁断路器', 'RCCB 30 mA 漏电保护'],
      starter: {
        en: '1. Why is it far more dangerous to touch a faulty electrical switch with WET hands than with dry hands?\n2. Look at a UK 3-pin plug: which wire (Live, Neutral, or Earth) is connected directly to the FUSE, and why?',
        cn: '1. 为什么湿手触摸漏电开关比干手危险得多？\n2. 观察英标三脚插头：保险丝（Fuse）必须串接在火线、零线还是地线上？为什么？'
      },
      lo: {
        allEn: 'Identify UK mains supply (230 V, 50 Hz AC), four mains hazards (damaged insulation, damp conditions, overloading, live metal case), and all three wire colours/positions (Tasks 22.1–22.2).',
        allCn: '熟记英国市电参数（230 V / 50 Hz AC）、四大用电危害及三脚插头棕火/蓝零/黄绿地接线与线夹作用（Tasks 22.1–22.2）。',
        mostEn: 'Explain how Earthing + Fuse protect metal-cased appliances and why double-insulated plastic appliances need NO earth wire (Task 22.3).',
        mostCn: '讲清“地线 + 火线保险丝”联合保护金属外壳的机制，以及双重绝缘塑料外壳无需地线的原因（Task 22.3）。',
        someEn: 'Compare Fuses, Electromagnetic Circuit Breakers (MCBs — coil + iron armature + spring), and RCCBs (30 mA residual current in 20–40 ms) (Tasks 22.4–22.5).',
        someCn: '深度对比保险丝、电磁断路器（线圈+衔铁+弹簧可复位）与 RCCB 漏电差动保护（30 mA / 20–40 ms 极速跳闸）（Tasks 22.4–22.5）。'
      },
      concepts: [
        {
          en: '1. UK Mains & Three-Pin Plug Wiring (Tasks 22.1–22.2, Workbook pp. 148, 152–153): UK mains = 230 V, 50 Hz AC. • LIVE (Brown, RIGHT pin, ~230 V): carries alternating potential difference from supply; FUSE & SWITCH MUST be in the Live wire! • NEUTRAL (Blue, LEFT pin, ~0 V): completes the circuit and carries current back. • EARTH (Green & Yellow stripes, TOP longest pin, 0 V): safety wire, carries NO current during normal operation. • CABLE GRIP: clamps outer insulation tightly so pulling the cord cannot rip wires out of terminals! Hazards: Damaged insulation (exposed live wire → shock), Damp conditions (impure water & wet skin sharply LOWER resistance → huge fatal shock current), Overloading (too many plugs in one socket → excessive current → overheating & fire).',
          cn: '230 V / 50 Hz 市电与三脚插头接线（Task 22.1–22.2）：① 火线 Live（棕色、右脚、~230 V，保险丝与开关必接火线！）；② 零线 Neutral（蓝色、左脚、~0 V，构成回路）；③ 地线 Earth（黄绿双色、顶脚最长、0 V，平时无电流）；④ 线夹（Cable grip）夹紧外层护套防拉脱。三大危害：绝缘破损触电、潮湿湿手大幅降低皮肤电阻致致命大电流、插排过载发热起火！'
        },
        {
          en: '2. CORE EXAM POINT — How Earthing ACTUALLY Works & Double Insulation (Task 22.3, Workbook p. 150): If a loose Live wire touches a METAL CASE, the low-resistance Earth wire connected to the case does NOT prevent the fault — instead, it DELIBERATELY creates a HUGE SURGE CURRENT straight to Earth, which IMMEDIATELY MELTS the Live-wire FUSE (or trips the circuit breaker), disconnecting the 230 V supply so nobody gets shocked! Appliances with all-PLASTIC cases (e.g. hairdryers, phone chargers) are DOUBLE-INSULATED (symbol: concentric squares ▣) — users cannot touch any live metal part, so NO earth wire is required.',
          cn: '必考核心考点——地线如何真正救命 & 双重绝缘（Task 22.3）：当松脱火线碰触金属外壳时，【地线本身并不阻止故障发生】，而是提供极低电阻通路【故意导通极大短路电流】，瞬间熔断火线保险丝（或触发断路器跳闸），彻底切断 230 V 电源！而全塑料外壳电器属于双重绝缘（Double insulation，符号回字框 ▣），人手无法触及带电金属部件，因此无需地线！',
          warn: true
        },
        {
          en: '3. Fuses vs Electromagnetic Circuit Breakers vs RCCB (Tasks 22.4–22.5, Workbook pp. 151, 155–157): • FUSE: thin wire in Live wire heats up and MELTS when current > rating (cheap, slower, one-time use — must replace!). Choose fuse rating JUST ABOVE normal working current (e.g. 3 A, 5 A, 13 A). • ELECTROMAGNETIC CIRCUIT BREAKER (MCB): excessive current makes a coil electromagnet STRONG enough to pull an iron armature, releasing a spring that snaps the switch OPEN (very fast, RESETTABLE by pushing switch back ON!). • RCCB (Residual Current Circuit Breaker): compares Live vs Neutral currents continuously — if someone touches a live part and ≥ 30 mA (0.03 A) leaks to Earth, the imbalance trips the RCCB in just 20–40 ms (far faster than a fuse or MCB!).',
          cn: '三大保护装置精辨（Task 22.4–22.5）：① 保险丝 Fuse：串在火线，过流发热熔断（便宜、较慢、一次性需更换，选额略高于正常工作电流）；② 电磁断路器 MCB：过流使线圈电磁铁增强→吸动铁衔铁→释放弹簧弹开开关（快、可一键复位重复用）；③ 漏电保护器 RCCB：实时比对火线与零线电流差，一旦人体触电导致 ≥ 30 mA（0.03 A）电流经大地漏走，20–40 ms 内极速断电救命！'
        }
      ],
      diagrams: [],
      labNum: 8,
      labTitleEn: 'Lab 8: UK 3-Pin Plug Wiring, Metal-Case Fault & Fuse / Breaker Trip Simulator',
      labTitleCn: '嵌入式互动实验 8：三脚插头接线、金属外壳漏电短路熔断与安全保护演练',
      tasks: [
        {
          code: 'Task 22.3–22.5 (Workbook pp. 154–157 · Earthing Mechanism & 5-Mark Circuit Breaker)',
          qEn: '1. [4 marks] A loose live wire touches the metal casing of an earthed toaster. Explain step-by-step how the Earth wire and Fuse protect the user.\n2. [2 marks] Why does a plastic-cased hairdryer only have a 2-core cable (Live & Neutral) with NO Earth wire?\n3. [5 marks · Task 22.5] Explain step-by-step how an electromagnetic circuit breaker breaks the circuit when too much current flows, and give TWO advantages over a fuse.',
          qCn: '1. [4 分核心] 烤面包机内部火线松脱碰到金属外壳，分步解释地线与保险丝如何协同保护使用者。\n2. [2 分] 为什么塑料外壳吹风机只需两芯线（火线+零线）而不需要地线？\n3. [5 分 · Task 22.5] 分步阐释电磁断路器在电流过大时的跳闸工作原理，并写出相比保险丝的两大优势。',
          ansEn: '1. ① The live wire makes the metal casing live (230 V), but the Earth wire provides a VERY LOW resistance path from the casing to Earth. ② A HUGE surge current flows through the Live wire, casing, and Earth wire. ③ This large current exceeds the fuse rating, heating and MELTING the thin fuse wire in the Live wire. ④ The circuit breaks and isolates the toaster from the 230 V supply so the user cannot be electrocuted!\n2. It is DOUBLE-INSULATED (enclosed in an insulating plastic casing) so the user cannot touch any internal metal part that could become live.\n3. ① Excessive current flows through the coil, making the electromagnet much STRONGER. ② The strong electromagnet pulls an iron armature toward it. ③ Moving the armature releases a spring/catch, snapping the switch contacts OPEN to break the circuit immediately. Advantages over fuse: (i) Acts much FASTER; (ii) Can be RESET and reused without replacing anything.',
          ansCn: '1. ① 松脱火线接触金属外壳，地线为外壳提供极低电阻接地通道；② 火线→外壳→地线瞬间涌过极大故障电流；③ 该大电流远超额定值，瞬间加热熔断火线上的保险丝；④ 彻底切断 230 V 电源，避免使用者触电！\n2. 塑料外壳属于双重绝缘（Double insulation），使用者不可能接触到任何带电金属部件。\n3. ① 过大电流流过线圈使电磁铁磁性骤增；② 强电磁铁吸动铁衔铁（Armature）；③ 衔铁释放弹簧卡扣，迅速弹开开关触点切断回路。两大优势：① 反应速度极快；② 故障排除后可直接推回开关复位复用，无需更换零件。'
        }
      ],
      plenaryEn: 'Brown = Live (Right, 230 V + Fuse), Blue = Neutral (Left, 0 V), Green/Yellow = Earth (Top, triggers fuse on metal-case fault); RCCB saves lives in 20–40 ms at 30 mA!',
      plenaryCn: '一句话收口：右棕火接保险丝、左蓝零、顶黄绿地；地线靠“制造大电流烧保险丝”救命，塑料外壳靠双重绝缘，漏电保护看 RCCB！',
      redlineEn: 'EXAM TRAP: NEVER connect the fuse or switch in the Neutral wire (the appliance would stay live at 230 V even when "off" or blown!), and NEVER say "the earth wire prevents a fault" — it triggers the fuse to disconnect the supply!',
      redlineCn: '防坑红线：保险丝与开关严禁接在零线上（否则断开后电器仍带 230 V 高压！）；且严禁写“地线阻止故障发生”，必须写“导通大电流熔断火线保险丝”！'
    },
    {
      id: 'L23',
      slides: 'Workbook L23 · Revision Mat',
      wbPages: 'Workbook pp. 158–165 (PDF pp. 162–169)',
      titleEn: 'Lesson 23: Unit 3 Revision Mat — 9 Master Equations, 10 Redlines & Mock Exam Launch',
      titleCn: '第 23 课：Unit 3 全单元总复习（9 大核心公式总表 + 10 条 IGCSE 红线 + 限时模考直达）',
      keywords: ['9 Master Equations 9大核心公式', '10 IGCSE Redlines 10条必考红线', 'Revision Mat 总复习', 'Paper A (40m) / Paper B (45m)', 'Unit 3 100% Complete 全单元收官'],
      starter: {
        en: 'Unit 3 Capstone Warm-Up: Without checking your notes, write down ALL NINE equations from Lessons 1–22 along with the SI unit of every symbol!',
        cn: '全单元收官热身：合上笔记，默写出第 1–22 课学过的全部【9 大核心公式】及每个物理量的国际单位！'
      },
      lo: {
        allEn: 'Recall all 9 Unit 3 equations, SI units, and key prefixes (mA, kW, kWh, min → s) accurately (Task 23.1–23.2).',
        allCn: '零失误默写并换算 Unit 3 全部 9 大公式与高频单位前缀（mA、kW、kWh、min → s）。',
        mostEn: 'Audit your understanding against the 10 IGCSE Electricity Redlines to eliminate common mark-losing misconceptions.',
        mostCn: '逐条对照 10 条 IGCSE 电学必考红线清零易错概念（电子转移、串联等流、并联总阻、地线机制等）。',
        someEn: 'Launch timed Paper A (40 marks) & Paper B (45 marks) mock exams in the Physics U3 Exam Rush Hall for full exam readiness.',
        someCn: '直达物理冲刺大厅完成 Paper A（40 分）与 Paper B（45 分）限时模考，实现 G8 Unit 3 满血通关。'
      },
      concepts: [
        {
          en: '1. Complete Unit 3 Nine Master Equations Sheet (L1–L22):\n① Charge & Current (L5): Q = I × t   [C = A × s]\n② AC Frequency & Period (L8): f = 1 / T   [Hz = 1 / s]\n③ EMF & Potential Difference (L9–10): V = W / Q  (E = W / Q)   [1 V = 1 J/C]\n④ Resistance & Ohm Law (L11–13): R = V / I  (and R ∝ L / A)   [Ω = V / A]\n⑤ Electrical Power (L15): P = W / t = I × V   [1 W = 1 J/s; E = V I t]\n⑥ Household Energy & Cost (L16): E(kWh) = P(kW) × t(h); 1 kWh = 3.6 × 10⁶ J; Cost = kWh × Price\n⑦ Series Circuits (L17): I_T = I₁ = I₂  |  V_T = V₁ + V₂  |  R_T = R₁ + R₂\n⑧ Parallel Circuits (L18 & L20): V_T = V₁ = V₂  |  I_T = I₁ + I₂  |  1/R_T = 1/R₁ + 1/R₂  (2-R: R₁R₂/(R₁+R₂))\n⑨ Potential Divider (L21): V_out = V_in × R₂ / (R₁ + R₂)',
          cn: 'Unit 3 全部 9 大核心公式总表（L1–L22 一网打尽）：\n① 电荷与电流（L5）：Q = I × t（C = A × s，分钟必×60）\n② 交流频率周期（L8）：f = 1 / T（Hz = 1/s，T 为完整 1 个波）\n③ 电动势与电势差（L9–10）：V = W / Q、E = W / Q（1 V = 1 J/C）\n④ 电阻与欧姆定律（L11–13）：R = V / I（导线 R ∝ L / A，单位 Ω）\n⑤ 电功率与电功（L15）：P = W / t = I × V（1 W = 1 J/s，E = VIt）\n⑥ 家用电费（L16）：E(kWh) = P(kW) × t(h)，1 kWh = 3.6×10⁶ J，Cost = kWh × 单价\n⑦ 串联三律（L17）：I_T = I₁ = I₂ ｜ V_T = V₁ + V₂ ｜ R_T = R₁ + R₂\n⑧ 并联与总阻（L18/20）：V_T = V₁ = V₂ ｜ I_T = I₁ + I₂ ｜ 1/R_T = 1/R₁ + 1/R₂（两阻 R₁R₂/(R₁+R₂)）\n⑨ 分压公式（L21）：V_out = V_in × R₂ / (R₁ + R₂)'
        },
        {
          en: '2. Ten Mandatory IGCSE Electricity Redlines Checklist (Check Off All 10!):\n① Static charging moves ONLY outer ELECTRONS (−) — protons (+) NEVER move! Only REPULSION proves both objects are charged.\n② Insulators DO have electrons — they are tightly bound to atoms and cannot flow (Graphite conducts via delocalised electrons between hexagonal layers).\n③ Electric field lines point + → − (force on +q), NEVER cross, and electrons feel force in the OPPOSITE direction.\n④ Conventional current flows + → −, whereas free electrons drift − → +; Ammeter in SERIES, Voltmeter in PARALLEL.\n⑤ Always convert SI prefixes BEFORE multiplying: min × 60 → s, mA ÷ 1000 → A, kW × 1000 → W (for Joules), W ÷ 1000 → kW (for kWh).\n⑥ Wire resistance lab (L13–14): SWITCH OFF between readings so wire stays cool; circle & exclude ANOMALOUS results; draw ONE smooth best-fit line (never dot-to-dot!).\n⑦ Series circuits: current is NEVER used up (same everywhere); bigger R gets bigger V.\n⑧ Parallel circuits: total R is ALWAYS SMALLER than the smallest branch — never forget to FLIP 1/R_T at the end!\n⑨ Sensors (L21): LDR (bright = low R) and NTC thermistor (hot = low R) invert V_out when swapped between top and bottom.\n⑩ Mains safety (L22): Fuse & switch ALWAYS in Brown LIVE wire (right); Earth wire creates a large surge current to MELT the fuse; plastic double-insulated cases need NO earth wire.',
          cn: '10 条 IGCSE 电学必考红线纠错清单（考前逐条打勾！）：\n① 摩擦起电只转移核外电子（质子绝不移动）；只有“同种相斥”能 100% 证明两物体都带电。\n② 绝缘体不是没有电子，而是电子被紧紧束缚无法流动（石墨靠六边形层间离域电子导电）。\n③ 电场线正出负入（+q 受力方向）、永不相交，负电子受力方向与箭头完全相反。\n④ 传统电流 + → −，电子实际漂移 − → +；电流表必须串联，电压表必须并联。\n⑤ 计算前先统一单位：min×60 化秒、mA÷1000 化安、算焦耳 kW×1000 化瓦、算电费 W÷1000 化千瓦。\n⑥ 导线电阻实验（L13–14）：读数间隙必断电防发热；圈出并剔除异常点；画一笔平滑拟合线禁折线连点。\n⑦ 串联电路电流绝不被消耗（处处相等），阻大压大。\n⑧ 并联总电阻永远小于最小支路电阻，算 1/R_T 最后千万别忘取倒数！\n⑨ 传感器（L21）：LDR 亮低暗高、NTC 热低冷高，置于上臂 vs 下臂时输出 V_out 规律完全反相。\n⑩ 市电安全（L22）：保险丝与开关必接棕色火线（右脚）；地线故意导通大电流熔断火线保险丝；双重绝缘塑料外壳无需地线。',
          warn: true
        }
      ],
      diagrams: [],
      labNum: 8,
      labTitleEn: 'Lab 8: Final Safety Check & Jump Straight to Timed Mock Exams Below',
      labTitleCn: '嵌入式互动实验 8：考前安全用电终检 + 下方直达限时模考大厅',
      tasks: [
        {
          code: 'Task 23.1–23.2 (Workbook pp. 159–165 · Unit 3 Capstone Synthesis)',
          qEn: 'Final 3-Part Unit 3 Boss Check:\n(a) [L15–16 & L22] A 230 V, 2.3 kW kettle boils water in 3 minutes. Find its normal current I, choose the safest UK plug fuse (3 A, 5 A, or 13 A), and calculate the energy in kWh.\n(b) [L20] Two resistors (15 Ω and 30 Ω) are wired in parallel across a 12 V supply. Find total resistance R_T and total supply current I_T.\n(c) [L21] In a 9 V potential divider with a 4 kΩ fixed resistor on top and an LDR on the bottom, the LDR resistance rises to 8 kΩ in dim light. Calculate V_out across the LDR.',
          qCn: '全单元终极三连测（Task 23.1–23.2）：\n(a) [L15–16 & L22] 一台 230 V、2.3 kW 电水壶烧水 3 分钟：求正常工作电流 I、选配最合适的英标保险丝（3 A / 5 A / 13 A）并计算耗电量（kWh）。\n(b) [L20] 15 Ω 与 30 Ω 电阻并联在 12 V 电源上，求总电阻 R_T 与干路总电流 I_T。\n(c) [L21] 9 V 分压器上臂为 4 kΩ 定值电阻、下臂为 LDR，昏暗时 LDR 阻值升至 8 kΩ，求下臂 V_out。',
          ansEn: '(a) P = 2300 W → I = P / V = 2300 / 230 = 10.0 A → choose a 13 A fuse (just above 10 A!). Time t = 3 / 60 = 0.05 h → E = 2.3 kW × 0.05 h = 0.115 kWh.\n(b) R_T = (15 × 30) / (15 + 30) = 450 / 45 = 10.0 Ω (< 15 Ω ✓) → I_T = V / R_T = 12 / 10.0 = 1.2 A.\n(c) V_out = 9 × 8 / (4 + 8) = 9 × 8 / 12 = 6.0 V.',
          ansCn: '(a) P = 2300 W → I = 2300 ÷ 230 = 10.0 A → 选略高于 10 A 的 13 A 保险丝！t = 3/60 = 0.05 h → E = 2.3 × 0.05 = 0.115 kWh。\n(b) R_T = (15×30)÷(15+30) = 10.0 Ω（< 15 Ω ✓）→ 干路总电流 I_T = 12 ÷ 10.0 = 1.2 A。\n(c) V_out = 9 × 8 ÷ (4 + 8) = 6.0 V。'
        }
      ],
      plenaryEn: 'Congratulations — you have completed 100% of G8 Physics Unit 3 Electricity (Lessons 1–23)! Launch the Exam Rush Hall below to challenge Paper A (40 marks) and Paper B (45 marks).',
      plenaryCn: '恭喜完成 G8 物理 Unit 3 电学全单元 23 课（L1–L23）100% 学习！点击下方按钮直达冲刺大厅挑战 Paper A（40 分）与 Paper B（45 分）限时模考！',
      redlineEn: 'FINAL EXAM STRATEGY: Write Formula → Unit Conversion → Substitution → Final Answer + SI Unit on EVERY calculation for guaranteed method marks!',
      redlineCn: '考场满分策略：每道计算题坚持写全“公式 → 单位换算 → 代入 → 答案带国际单位”，稳拿步骤分与满分！',
      cta: [
        { href: '../../g8_phys_exam_rush.html', labelEn: '🚀 Launch Timed Mock Exams (Paper A 40m / Paper B 45m & 155 Qs) →', labelCn: '🚀 直达限时模考大厅（Paper A 40分 / Paper B 45分 + 155题） →', primary: true },
        { href: '../index.html', labelEn: '⚡ Revisit All 11 Electricity Interactive Labs →', labelCn: '⚡ 复盘全部 11 大电学互动实验台 →', primary: false }
      ]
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
    if (progTxt) progTxt.textContent = `${l.id} / L${LESSONS.length} (${pct}%)`;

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
            <div class="step-badge">🚀 4. Next-Step Practice &amp; Full 11-Lab Suite <span class="cn-only">· 直达刷题与 11 大实验台</span></div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
            <a class="pager-btn" href="../../g8_phys_exam_rush.html">📝 Physics U3 Exam Rush (155 Qs + Paper A/B) →</a>
            <a class="pager-btn secondary" href="../index.html">⚡ Open All 11 Electricity Interactive Labs (L1–L23) →</a>
          </div>
        </section>
      `;

    const diagramsHtml = l.diagrams.length
      ? `
        <div class="diagram-grid">
          ${l.diagrams.map((d, di) => `
            <figure class="diagram-card" onclick="openLessonDiagram(${currentLessonIdx}, ${di})">
              <div class="diagram-stage">
                <img src="${esc(d.src)}" alt="${esc(d.capEn)}" loading="lazy">
                ${(d.pins || []).map((p) => `<span class="callout-pin cn-only" style="left:${p.x}%;top:${p.y}%;">${esc(p.txt)}</span>`).join('')}
              </div>
              <figcaption class="diagram-cap">
                <div><strong>${esc(d.capEn)}</strong></div>
                <div class="cn-only" style="color:#fde047;margin-top:2px;">${esc(d.capCn)}</div>
              </figcaption>
              ${d.detailCn ? `<div class="diagram-detail cn-only"><strong>🔍 图示精讲：</strong>${esc(d.detailCn)}</div>` : ''}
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
              <div class="concept-en">${nl2br(c.en)}</div>
              <div class="concept-cn cn-only">${nl2br(c.cn)}</div>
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
        ${Array.isArray(l.cta) && l.cta.length ? `
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:1rem;">
            ${l.cta.map((b) => `<a class="pager-btn ${b.primary ? '' : 'secondary'}" href="${esc(b.href)}">${esc(b.labelEn)}<span class="cn-only"> · ${esc(b.labelCn)}</span></a>`).join('')}
          </div>
        ` : ''}
      </section>

      <div class="lesson-pager">
        <button class="pager-btn secondary" onclick="stepLesson(-1)" ${currentLessonIdx === 0 ? 'disabled' : ''}>← Prev Lesson <span class="cn-only">(上一课)</span></button>
        <span style="font-family:var(--font-mono);font-size:0.85rem;color:#94a3b8;">${esc(l.id)} / L${LESSONS.length} · ${esc(l.slides)}</span>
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

  window.openImageLightbox = function (src, caption, pins) {
    const ov = document.getElementById('classroom-fullscreen-overlay');
    const body = document.getElementById('fs-body');
    const ttl = document.getElementById('fs-title');
    if (!ov || !body) return;
    if (ttl) ttl.textContent = '🖼️ ' + caption;
    const pinHtml = Array.isArray(pins)
      ? pins.map((p) => `<span class="callout-pin cn-only" style="left:${p.x}%;top:${p.y}%;">${esc(p.txt)}</span>`).join('')
      : '';
    body.innerHTML = `<div class="fs-stage"><img src="${esc(src)}" alt="${esc(caption)}">${pinHtml}</div>`;
    ov.classList.add('open');
  };

  window.openLessonDiagram = function (lessonIdx, diagIdx) {
    const d = LESSONS[lessonIdx] && LESSONS[lessonIdx].diagrams[diagIdx];
    if (!d) return;
    const title = langMode === 'en' ? d.capEn : `${d.capEn} — ${d.capCn}`;
    window.openImageLightbox(d.src, title, d.pins || []);
  };

  let showPins = true;
  window.toggleDiagramPins = function () {
    showPins = !showPins;
    document.body.classList.toggle('hide-pins', !showPins);
    const btn = document.getElementById('btn-cls-pins');
    if (btn) {
      btn.classList.toggle('active', showPins);
      btn.textContent = showPins ? '🏷️ 图上中文标注: 开' : '🏷️ 图上中文标注: 关';
    }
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
    if (lParam && /^(?:[1-9]|1\d|2[0-3])$/.test(lParam)) {
      const parsedIdx = Number(lParam) - 1;
      if (parsedIdx >= 0 && parsedIdx < LESSONS.length) {
        currentLessonIdx = parsedIdx;
      }
    }
    renderOutline();
    renderLesson();
    applyClassroomLang();
  });
})();
