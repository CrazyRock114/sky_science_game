/**
 * Sky G8 Physics Unit 3 (Lessons 1–10) — Classroom Integrated Teaching Deck
 * Strictly aligned with Lessons_1-6_combined_student.pptx & G8_U3_Electricity_Student_Workbook_2026_2027.pdf (PDF pp. 8–81).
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
      plenaryEn: 'Housekeeping complete! Click Next Lesson to start Lesson 7 (Circuit Diagrams & 16 Components) or jump into our 10-Lab Suite & 155-Question Exam Rush Hall.',
      plenaryCn: '前六课复盘完毕！点击“下一课”进入第 7 课（电路图与 16 大元件符号），或直达 10 大互动实验台与 155 题冲刺大厅！',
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
            <div class="step-badge">🚀 4. Next-Step Practice &amp; Full 10-Lab Suite <span class="cn-only">· 直达刷题与 10 大实验台</span></div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
            <a class="pager-btn" href="../../g8_phys_exam_rush.html">📝 Physics U3 Exam Rush (155 Qs + Paper A/B) →</a>
            <a class="pager-btn secondary" href="../index.html">⚡ Open All 10 Electricity Interactive Labs (L1–L24) →</a>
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
    if (lParam && /^(?:[1-9]|10)$/.test(lParam)) {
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
