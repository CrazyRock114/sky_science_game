/**
 * Sky G8 Physics Unit 3 — Interactive Electricity Labs (L1-L6)
 * 4 HiDPI Canvas Simulations with strict dt clamping, single-instance RAF, and visibilitychange pause:
 *   1. Friction Charging & Balloon Wall Induction (L1-L2) — ONLY electrons move; protons stay locked!
 *   2. Conductors vs Insulators Microscopic Model (L3) — Delocalised vs tightly bound electrons + bulb glow
 *   3. Electric Fields & Field Patterns (L4) — Arrows strictly + -> - (force on positive test charge) + draggable test charge
 *   4. Electric Current & Charge Flow Calculator (L5, I = Q/t) — Conventional (+ -> -) vs Electron (- -> +) flow
 */
(function () {
  'use strict';

  let lang = localStorage.getItem('sky_elec_lang') || 'zh';
  let activeLab = 'lab1';
  let animationFrameId = null;
  let lastTimestamp = 0;
  let elapsed = 0;

  // ==================== SHARED CANVAS HELPERS ====================
  function setupCanvas(canvas) {
    if (!canvas) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, Math.round(rect.width || 620));
    const h = Math.max(240, Math.round(rect.height || 340));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, width) {
    const headLen = 9;
    const angle = Math.atan2(y2 - y1, x2 - x1);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width || 2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
  }

  // ==================== LAB 1 STATE: FRICTION & WALL INDUCTION ====================
  const lab1 = {
    pair: 'wool_balloon', // wool_balloon | cloth_plastic | silk_glass
    rubs: 0, // 0..8 electrons transferred
    nearWall: false,
    rubPulse: 0
  };

  const PAIRS = {
    wool_balloon: {
      aZh: '羊毛衫 / 毛皮', aEn: 'Wool / Fur',
      bZh: '橡胶气球', bEn: 'Rubber Balloon',
      aLoses: true // Wool higher in triboelectric series -> loses electrons -> + ; Balloon gains -> -
    },
    cloth_plastic: {
      aZh: '毛织布', aEn: 'Woollen Cloth',
      bZh: '塑料聚乙烯棒', bEn: 'Polythene Rod',
      aLoses: true
    },
    silk_glass: {
      aZh: '玻璃棒', aEn: 'Glass Rod',
      bZh: '丝绸', bEn: 'Silk Cloth',
      aLoses: true // Glass loses electrons (+) to silk (-)
    }
  };

  window.setLab1Pair = function (val) {
    lab1.pair = val;
    lab1.rubs = 0;
    lab1.nearWall = false;
    syncLab1UI();
  };

  window.rubLab1 = function () {
    if (lab1.rubs < 8) {
      lab1.rubs++;
      lab1.rubPulse = 1;
    }
    syncLab1UI();
  };

  window.toggleLab1Wall = function () {
    lab1.nearWall = !lab1.nearWall;
    syncLab1UI();
  };

  window.resetLab1 = function () {
    lab1.rubs = 0;
    lab1.nearWall = false;
    syncLab1UI();
  };

  function syncLab1UI() {
    const p = PAIRS[lab1.pair];
    const netA = '+' + lab1.rubs + 'e';
    const netB = lab1.rubs === 0 ? '0' : '−' + lab1.rubs + 'e';
    const elA = document.getElementById('l1-net-a');
    const elB = document.getElementById('l1-net-b');
    const elStatus = document.getElementById('l1-wall-status');
    const wallBtn = document.getElementById('l1-wall-btn');
    if (elA) elA.textContent = lab1.rubs === 0 ? '0 (Neutral)' : netA;
    if (elB) elB.textContent = lab1.rubs === 0 ? '0 (Neutral)' : netB;
    if (wallBtn) {
      wallBtn.classList.toggle('active', lab1.nearWall);
      wallBtn.textContent = lab1.nearWall
        ? (lang === 'zh' ? '🧲 已靠近中性墙面（点击移开）' : '🧲 Near Neutral Wall (Click to Move Away)')
        : (lang === 'zh' ? '🧱 靠近中性墙面观察静电感应' : '🧱 Move Near Neutral Wall (Induction)');
    }
    if (elStatus) {
      if (!lab1.nearWall) {
        elStatus.textContent = lang === 'zh'
          ? `已转移 ${lab1.rubs} 个电子（质子固定在核内绝对不移动）`
          : `${lab1.rubs} electrons transferred (protons remain fixed in nuclei)`;
      } else if (lab1.rubs === 0) {
        elStatus.textContent = lang === 'zh'
          ? '物体呈电中性，靠近墙面无静电感应吸合。请先点击“摩擦转移电子”！'
          : 'Object is neutral — no induction occurs. Click "Rub" first!';
      } else {
        elStatus.textContent = lang === 'zh'
          ? `✅ 静电感应发生！带负电的${p.bZh}排斥墙面表层电子向内退移，表层显感应正电从而牢牢吸合！`
          : `✅ Induction! Negative ${p.bEn} repels wall surface electrons inward, leaving an induced + surface that attracts it!`;
      }
    }
  }

  function renderLab1(dt) {
    const res = setupCanvas(document.getElementById('canvas-lab1'));
    if (!res) return;
    const { ctx, w, h } = res;
    if (lab1.rubPulse > 0) lab1.rubPulse = Math.max(0, lab1.rubPulse - dt * 2.5);

    ctx.clearRect(0, 0, w, h);
    const p = PAIRS[lab1.pair];

    // Object A (left, loses electrons -> +)
    const ax = 30, ay = 65, aw = 145, ah = 210;
    ctx.fillStyle = 'rgba(245, 158, 11, 0.16)';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(ax, ay, aw, ah, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fde68a';
    ctx.font = '700 13px Plus Jakarta Sans, sans-serif';
    ctx.fillText(lang === 'zh' ? p.aZh : p.aEn, ax + 12, ay + 24);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px JetBrains Mono, monospace';
    ctx.fillText(lab1.rubs === 0 ? 'Neutral (0)' : `Net: +${lab1.rubs}e`, ax + 12, ay + 42);

    // Draw 8 fixed protons (+) and (8 - rubs) electrons (-) in Object A
    for (let i = 0; i < 8; i++) {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const px = ax + 38 + col * 68;
      const py = ay + 74 + row * 36;
      // Fixed Proton
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(px, py, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = '700 12px monospace';
      ctx.fillText('+', px - 4, py + 4);

      if (i < 8 - lab1.rubs) {
        const ex = px + 18 + Math.sin(elapsed * 3 + i) * 2;
        const ey = py + Math.cos(elapsed * 3 + i) * 2;
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(ex, ey, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.font = '800 11px monospace';
        ctx.fillText('−', ex - 3.5, ey + 3.5);
      }
    }

    // Object B (middle or moved near wall, gains electrons -> -)
    const targetBx = lab1.nearWall ? w - 265 : 225;
    const bx = targetBx + Math.sin(lab1.rubPulse * Math.PI * 3) * 10;
    const by = 75, bw = 145, bh = 190;
    ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 45);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#bae6fd';
    ctx.font = '700 13px Plus Jakarta Sans, sans-serif';
    ctx.fillText(lang === 'zh' ? p.bZh : p.bEn, bx + 18, by + 26);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px JetBrains Mono, monospace';
    ctx.fillText(lab1.rubs === 0 ? 'Neutral (0)' : `Net: −${lab1.rubs}e`, bx + 18, by + 44);

    // 8 fixed protons + (8 + rubs) electrons in Object B
    for (let i = 0; i < 8; i++) {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const px = bx + 38 + col * 62;
      const py = by + 72 + row * 30;
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(px, py, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = '700 11px monospace';
      ctx.fillText('+', px - 3.5, py + 3.5);

      const ex = px + 16;
      const ey = py;
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(ex, ey, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.font = '800 10px monospace';
      ctx.fillText('−', ex - 3, ey + 3);
    }
    // Extra transferred electrons on surface of Object B
    for (let k = 0; k < lab1.rubs; k++) {
      const angle = (k / Math.max(1, lab1.rubs)) * Math.PI * 1.4 - Math.PI * 0.7;
      const ex = bx + bw - 14 + Math.cos(angle) * 6;
      const ey = by + bh / 2 + Math.sin(angle) * 62;
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(ex, ey, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.font = '800 11px monospace';
      ctx.fillText('−', ex - 3.5, ey + 3.5);
    }

    // Neutral Wall (right)
    const wx = w - 105, wy = 35, ww = 85, wh = h - 70;
    ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.fillRect(wx, wy, ww, wh);
    ctx.strokeRect(wx, wy, ww, wh);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '700 12px Plus Jakarta Sans, sans-serif';
    ctx.fillText(lang === 'zh' ? '中性墙面' : 'Neutral Wall', wx + 8, wy + 20);

    const induceShift = (lab1.nearWall && lab1.rubs > 0) ? Math.min(28, 10 + lab1.rubs * 2.5) : 0;
    for (let r = 0; r < 6; r++) {
      const px = wx + 22;
      const py = wy + 48 + r * 40;
      // Wall protons FIXED!
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(px, py, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = '700 10px monospace';
      ctx.fillText('+', px - 3, py + 3.5);

      // Wall electrons repelled deeper into wall when negative balloon approaches
      const ex = px + 18 + induceShift;
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(ex, py, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.font = '800 10px monospace';
      ctx.fillText('−', ex - 3, py + 3);
    }

    if (lab1.nearWall && lab1.rubs > 0) {
      drawArrow(ctx, bx + bw + 4, by + bh / 2, wx - 4, by + bh / 2, '#10b981', 3);
      ctx.fillStyle = '#6ee7b7';
      ctx.font = '700 12px Plus Jakarta Sans, sans-serif';
      ctx.fillText(lang === 'zh' ? '异种相吸!' : 'Attract!', bx + bw - 2, by + bh / 2 - 12);
    }
  }

  // ==================== LAB 2 STATE: CONDUCTORS VS INSULATORS ====================
  const lab2 = {
    material: 'copper', // copper | aluminium | graphite | plastic | rubber | glass
    voltage: 6
  };

  const MATERIALS = {
    copper: { zh: '铜 (Copper · 96.9% IACS)', en: 'Copper (96.9% IACS)', conductor: true, speed: 1.0, noteZh: '金属铜拥有大量自由离域电子海，施加电压后快速定向移动，灯泡明亮发光！', noteEn: 'Copper has a sea of delocalised electrons that drift rapidly under voltage — bright bulb!' },
    aluminium: { zh: '铝 (Aluminium)', en: 'Aluminium', conductor: true, speed: 0.78, noteZh: '铝也是良导体，拥有自由离域电子，广泛用于高压架空电缆。', noteEn: 'Aluminium has free delocalised electrons and conducts well.' },
    graphite: { zh: '石墨 (Graphite · 导电非金属特例)', en: 'Graphite (Conducting Non-Metal)', conductor: true, speed: 0.52, noteZh: '必考特例！石墨虽是非金属（碳），但层间含自由离域电子，可以导电。', noteEn: 'Key exception! Graphite is a non-metal with delocalised electrons between layers.' },
    plastic: { zh: '塑料 (Plastic · 绝缘体)', en: 'Plastic (Insulator)', conductor: false, speed: 0, noteZh: '塑料不是没有电子，而是电子被紧紧束缚在原子上无法流动，灯泡熄灭。', noteEn: 'Plastic has tightly bound electrons that cannot flow — bulb stays off.' },
    rubber: { zh: '橡胶 (Rubber · 绝缘体)', en: 'Rubber (Insulator)', conductor: false, speed: 0, noteZh: '橡胶电子被紧束缚，常用于包裹铜导线防止触电。', noteEn: 'Rubber electrons are tightly bound; used to insulate electrical cables.' },
    glass: { zh: '玻璃 (Glass · 绝缘体)', en: 'Glass (Insulator)', conductor: false, speed: 0, noteZh: '玻璃常温下电子无法自由移动，是优良电绝缘体。', noteEn: 'Glass has tightly bound electrons and does not conduct.' }
  };

  window.setLab2Material = function (val) {
    lab2.material = val;
    syncLab2UI();
  };
  window.setLab2Voltage = function (val) {
    lab2.voltage = Number(val);
    syncLab2UI();
  };

  function syncLab2UI() {
    const m = MATERIALS[lab2.material];
    const vLbl = document.getElementById('l2-volt-val');
    const cLbl = document.getElementById('l2-class-val');
    const bLbl = document.getElementById('l2-bulb-val');
    const note = document.getElementById('l2-note');
    if (vLbl) vLbl.textContent = lab2.voltage + ' V';
    if (cLbl) {
      cLbl.textContent = m.conductor ? (lang === 'zh' ? '良导体 Conductor' : 'Conductor') : (lang === 'zh' ? '绝缘体 Insulator' : 'Insulator');
      cLbl.style.color = m.conductor ? '#10b981' : '#f87171';
    }
    if (bLbl) {
      if (!m.conductor || lab2.voltage === 0) bLbl.textContent = lang === 'zh' ? '熄灭 (0 A)' : 'OFF (0 A)';
      else if (lab2.voltage <= 4) bLbl.textContent = lang === 'zh' ? '微亮 (低电流)' : 'Dim (Low I)';
      else bLbl.textContent = lang === 'zh' ? '明亮发光 (高电流)' : 'Bright (High I)';
    }
    if (note) note.textContent = lang === 'zh' ? m.noteZh : m.noteEn;
  }

  function renderLab2() {
    const res = setupCanvas(document.getElementById('canvas-lab2'));
    if (!res) return;
    const { ctx, w, h } = res;
    ctx.clearRect(0, 0, w, h);

    const m = MATERIALS[lab2.material];
    const barX = 45, barY = 95, barW = w - 210, barH = 155;

    // Material block
    ctx.fillStyle = m.conductor ? 'rgba(245, 158, 11, 0.14)' : 'rgba(148, 163, 184, 0.14)';
    ctx.strokeStyle = m.conductor ? '#f59e0b' : '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(barX, barY, barW, barH, 12);
    ctx.fill();
    ctx.stroke();

    // Terminal polarity labels (- left, + right so electrons drift left -> right)
    ctx.fillStyle = '#38bdf8';
    ctx.font = '800 13px JetBrains Mono, monospace';
    ctx.fillText('− Terminal', barX, barY - 12);
    ctx.fillStyle = '#ef4444';
    ctx.fillText('+ Terminal', barX + barW - 82, barY - 12);

    // Lattice ions / atoms
    const cols = 6, rows = 3;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const ax = barX + 35 + c * ((barW - 70) / (cols - 1));
        const ay = barY + 34 + r * 44;
        ctx.fillStyle = m.conductor ? 'rgba(239, 68, 68, 0.78)' : 'rgba(148, 163, 184, 0.65)';
        ctx.beginPath();
        ctx.arc(ax, ay, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = '700 11px monospace';
        ctx.fillText(m.conductor ? '+' : '•', ax - 3.5, ay + 4);

        if (!m.conductor) {
          // Tightly bound orbiting electron
          const ang = elapsed * 2.4 + c + r;
          const ex = ax + Math.cos(ang) * 16;
          const ey = ay + Math.sin(ang) * 16;
          ctx.fillStyle = '#38bdf8';
          ctx.beginPath();
          ctx.arc(ex, ey, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Free delocalised electrons drifting (- -> +) in conductors
    if (m.conductor) {
      const drift = lab2.voltage * m.speed * 14;
      for (let i = 0; i < 18; i++) {
        const row = i % 3;
        const base = (i * 53 + elapsed * drift) % (barW - 24);
        const ex = barX + 12 + base;
        const ey = barY + 28 + row * 48 + Math.sin(elapsed * 4 + i) * 5;
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(ex, ey, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.font = '800 9px monospace';
        ctx.fillText('e⁻', ex - 4.5, ey + 3);
      }
      if (lab2.voltage > 0) {
        drawArrow(ctx, barX + 20, barY + barH + 26, barX + barW - 20, barY + barH + 26, '#38bdf8', 2.5);
        ctx.fillStyle = '#7dd3fc';
        ctx.font = '700 12px Plus Jakarta Sans, sans-serif';
        ctx.fillText(lang === 'zh' ? '自由电子定向流向 (− → +)' : 'Free Electron Drift (− → +)', barX + 24, barY + barH + 46);
      }
    } else {
      ctx.fillStyle = '#fca5a5';
      ctx.font = '700 12px Plus Jakarta Sans, sans-serif';
      ctx.fillText(lang === 'zh' ? '电子被原子紧紧束缚 → 无自由电荷流动' : 'Electrons tightly bound → No charge flow', barX + 12, barY + barH + 34);
    }

    // Circuit Bulb Indicator on right
    const bx = w - 85, by = 165;
    const glow = m.conductor ? (lab2.voltage / 12) * m.speed : 0;
    if (glow > 0.05) {
      const grad = ctx.createRadialGradient(bx, by, 6, bx, by, 55 * glow + 18);
      grad.addColorStop(0, `rgba(250, 204, 21, ${0.85 * glow})`);
      grad.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(bx, by, 55 * glow + 18, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = glow > 0.05 ? `rgba(254, 240, 138, ${0.35 + 0.65 * glow})` : 'rgba(51, 65, 85, 0.7)';
    ctx.strokeStyle = glow > 0.05 ? '#facc15' : '#64748b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(bx, by, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(bx - 12, by + 26, 24, 14);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '700 12px Plus Jakarta Sans, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(lang === 'zh' ? '串联灯泡' : 'Series Bulb', bx, by + 60);
    ctx.textAlign = 'left';
  }

  // ==================== LAB 3 STATE: ELECTRIC FIELDS & PATTERNS ====================
  const lab3 = {
    pattern: 'single_pos', // single_pos | single_neg | dipole | like_pos | plates
    testSign: 1, // +1 positive test charge, -1 negative test charge
    tx: 0.68, // normalized 0..1
    ty: 0.35,
    dragging: false
  };

  window.setLab3Pattern = function (p) {
    lab3.pattern = p;
    syncLab3UI();
  };
  window.setLab3TestSign = function (s) {
    lab3.testSign = s;
    syncLab3UI();
  };

  function syncLab3UI() {
    const bPos = document.getElementById('l3-test-pos');
    const bNeg = document.getElementById('l3-test-neg');
    if (bPos) bPos.classList.toggle('active', lab3.testSign > 0);
    if (bNeg) bNeg.classList.toggle('active', lab3.testSign < 0);
  }

  function getFieldAt(x, y, w, h) {
    if (lab3.pattern === 'plates') {
      return { ex: 1, ey: 0 }; // Uniform left (+) to right (-)
    }
    const sources = [];
    if (lab3.pattern === 'single_pos') sources.push({ x: w * 0.5, y: h * 0.5, q: 1 });
    else if (lab3.pattern === 'single_neg') sources.push({ x: w * 0.5, y: h * 0.5, q: -1 });
    else if (lab3.pattern === 'dipole') {
      sources.push({ x: w * 0.33, y: h * 0.5, q: 1 });
      sources.push({ x: w * 0.67, y: h * 0.5, q: -1 });
    } else if (lab3.pattern === 'like_pos') {
      sources.push({ x: w * 0.33, y: h * 0.5, q: 1 });
      sources.push({ x: w * 0.67, y: h * 0.5, q: 1 });
    }
    let ex = 0, ey = 0;
    sources.forEach((s) => {
      const dx = x - s.x, dy = y - s.y;
      const r2 = Math.max(900, dx * dx + dy * dy);
      const r = Math.sqrt(r2);
      ex += (s.q * dx) / (r2 * r);
      ey += (s.q * dy) / (r2 * r);
    });
    const mag = Math.hypot(ex, ey) || 1;
    return { ex: ex / mag, ey: ey / mag, sources };
  }

  function renderLab3() {
    const res = setupCanvas(document.getElementById('canvas-lab3'));
    if (!res) return;
    const { ctx, w, h } = res;
    ctx.clearRect(0, 0, w, h);

    if (lab3.pattern === 'plates') {
      // Positive plate left, Negative plate right
      const lx = w * 0.2, rx = w * 0.8;
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(lx - 12, 45, 12, h - 90);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(rx, 45, 12, h - 90);
      for (let i = 0; i < 7; i++) {
        const py = 65 + i * ((h - 130) / 6);
        drawArrow(ctx, lx + 8, py, rx - 8, py, 'rgba(250, 204, 21, 0.8)', 2);
        ctx.fillStyle = '#fff';
        ctx.font = '700 12px monospace';
        ctx.fillText('+', lx - 10, py + 4);
        ctx.fillText('−', rx + 2, py + 4);
      }
      ctx.fillStyle = '#fde047';
      ctx.font = '700 12px Plus Jakarta Sans, sans-serif';
      ctx.fillText(lang === 'zh' ? '匀强电场：平行等距，正板 → 负板' : 'Uniform Field: Parallel, equally spaced (+ → −)', w * 0.24, 30);
    } else {
      // Vector grid of electric field arrows
      const step = 42;
      for (let gx = 32; gx < w - 20; gx += step) {
        for (let gy = 32; gy < h - 20; gy += step) {
          const f = getFieldAt(gx, gy, w, h);
          const nearSrc = (f.sources || []).some((s) => Math.hypot(gx - s.x, gy - s.y) < 34);
          if (nearSrc) continue;
          drawArrow(ctx, gx - f.ex * 11, gy - f.ey * 11, gx + f.ex * 11, gy + f.ey * 11, 'rgba(250, 204, 21, 0.72)', 1.7);
        }
      }
      // Draw source charges
      const f0 = getFieldAt(0, 0, w, h);
      (f0.sources || []).forEach((s) => {
        ctx.fillStyle = s.q > 0 ? '#ef4444' : '#38bdf8';
        ctx.beginPath();
        ctx.arc(s.x, s.y, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#fff';
        ctx.font = '800 22px monospace';
        ctx.fillText(s.q > 0 ? '+' : '−', s.x - 7, s.y + 7);
      });
    }

    // Draggable Test Charge + Live Force Vector
    const tx = lab3.tx * w;
    const ty = lab3.ty * h;
    const f = getFieldAt(tx, ty, w, h);
    const fx = f.ex * lab3.testSign;
    const fy = f.ey * lab3.testSign;

    drawArrow(ctx, tx, ty, tx + fx * 46, ty + fy * 46, '#10b981', 3.5);
    ctx.fillStyle = lab3.testSign > 0 ? '#f97316' : '#a855f7';
    ctx.beginPath();
    ctx.arc(tx, ty, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = '800 15px monospace';
    ctx.fillText(lab3.testSign > 0 ? '+' : '−', tx - 5, ty + 5);
    ctx.fillStyle = '#6ee7b7';
    ctx.font = '700 12px Plus Jakarta Sans, sans-serif';
    ctx.fillText('F', tx + fx * 52 - 4, ty + fy * 52 + 4);
  }

  function bindLab3Pointer() {
    const c = document.getElementById('canvas-lab3');
    if (!c) return;
    function updatePos(e) {
      const rect = c.getBoundingClientRect();
      const cx = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const cy = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
      lab3.tx = Math.max(0.08, Math.min(0.92, cx / rect.width));
      lab3.ty = Math.max(0.1, Math.min(0.9, cy / rect.height));
    }
    c.addEventListener('pointerdown', (e) => { lab3.dragging = true; updatePos(e); });
    window.addEventListener('pointermove', (e) => { if (lab3.dragging) updatePos(e); });
    window.addEventListener('pointerup', () => { lab3.dragging = false; });
  }

  // ==================== LAB 4 STATE: CURRENT & Q = I t ====================
  const lab4 = {
    chargeC: 120,
    timeVal: 60,
    timeUnit: 's', // 's' | 'min'
    flowMode: 'electron' // 'electron' (- -> +) | 'conventional' (+ -> -)
  };

  window.updateLab4 = function () {
    const qEl = document.getElementById('l4-q-slider');
    const tEl = document.getElementById('l4-t-slider');
    const uEl = document.getElementById('l4-t-unit');
    if (qEl) lab4.chargeC = Number(qEl.value);
    if (tEl) lab4.timeVal = Number(tEl.value);
    if (uEl) lab4.timeUnit = uEl.value;
    syncLab4UI();
  };

  window.setLab4FlowMode = function (mode) {
    lab4.flowMode = mode;
    syncLab4UI();
  };

  function syncLab4UI() {
    const seconds = lab4.timeUnit === 'min' ? lab4.timeVal * 60 : lab4.timeVal;
    const currentA = lab4.chargeC / Math.max(1, seconds);
    const electrons = (lab4.chargeC * 6.24e18).toExponential(2);

    const qTxt = document.getElementById('l4-q-val');
    const tTxt = document.getElementById('l4-t-val');
    const iOut = document.getElementById('l4-i-out');
    const eOut = document.getElementById('l4-e-out');
    const secOut = document.getElementById('l4-sec-out');
    if (qTxt) qTxt.textContent = `${lab4.chargeC} C`;
    if (tTxt) tTxt.textContent = `${lab4.timeVal} ${lab4.timeUnit}`;
    if (iOut) iOut.textContent = `${currentA.toFixed(2)} A`;
    if (eOut) eOut.textContent = electrons;
    if (secOut) secOut.textContent = `${seconds} s`;

    const bElec = document.getElementById('l4-mode-elec');
    const bConv = document.getElementById('l4-mode-conv');
    if (bElec) bElec.classList.toggle('active', lab4.flowMode === 'electron');
    if (bConv) bConv.classList.toggle('active', lab4.flowMode === 'conventional');
  }

  function renderLab4() {
    const res = setupCanvas(document.getElementById('canvas-lab4'));
    if (!res) return;
    const { ctx, w, h } = res;
    ctx.clearRect(0, 0, w, h);

    const seconds = lab4.timeUnit === 'min' ? lab4.timeVal * 60 : lab4.timeVal;
    const currentA = lab4.chargeC / Math.max(1, seconds);
    const speed = Math.min(220, 24 + currentA * 38);

    // Draw closed rectangular circuit loop
    const lx = 75, rx = w - 75, ty = 65, by = h - 70;
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 6;
    ctx.strokeRect(lx, ty, rx - lx, by - ty);

    // Cell at top centre (+ on left, - on right)
    const mx = (lx + rx) / 2;
    ctx.fillStyle = '#020617';
    ctx.fillRect(mx - 22, ty - 24, 44, 48);
    // Long positive line (left), short thick negative line (right)
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(mx - 10, ty - 22); ctx.lineTo(mx - 10, ty + 22); ctx.stroke();
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(mx + 10, ty - 12); ctx.lineTo(mx + 10, ty + 12); ctx.stroke();
    ctx.fillStyle = '#ef4444'; ctx.font = '800 14px monospace'; ctx.fillText('+', mx - 28, ty - 12);
    ctx.fillStyle = '#38bdf8'; ctx.fillText('−', mx + 18, ty - 12);

    // Ammeter (in series) on bottom wire
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(mx, by, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#6ee7b7';
    ctx.font = '800 15px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('A', mx, by - 2);
    ctx.font = '700 10px JetBrains Mono, monospace';
    ctx.fillText(`${currentA.toFixed(2)}A`, mx, by + 13);
    ctx.textAlign = 'left';

    // Moving charges around perimeter
    // Perimeter path: top-right -> right -> bottom -> left -> top-left
    // Conventional (+ -> -): leaves + (left of cell), goes CCW (left -> bottom -> right -> top-right)
    // Electrons (- -> +): leaves - (right of cell), goes CW (right -> bottom -> left -> top-left)
    const cw = lab4.flowMode === 'electron';
    const W = rx - lx, H = by - ty;
    const perim = 2 * (W + H);
    const count = 16;
    for (let i = 0; i < count; i++) {
      let s = ((i / count) * perim + (cw ? 1 : -1) * elapsed * speed) % perim;
      if (s < 0) s += perim;
      let px, py;
      if (s < W) { px = lx + s; py = ty; }
      else if (s < W + H) { px = rx; py = ty + (s - W); }
      else if (s < 2 * W + H) { px = rx - (s - W - H); py = by; }
      else { px = lx; py = by - (s - 2 * W - H); }

      // Skip directly over cell gap & ammeter body
      if (Math.abs(py - ty) < 10 && Math.abs(px - mx) < 26) continue;
      if (Math.abs(py - by) < 10 && Math.abs(px - mx) < 28) continue;

      ctx.fillStyle = cw ? '#38bdf8' : '#facc15';
      ctx.beginPath();
      ctx.arc(px, py, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.font = '800 10px monospace';
      ctx.fillText(cw ? '−' : '+', px - 3, py + 3.5);
    }

    // Banner caption
    ctx.fillStyle = cw ? '#7dd3fc' : '#fde047';
    ctx.font = '700 13px Plus Jakarta Sans, sans-serif';
    const dirLabel = cw
      ? (lang === 'zh' ? '🔵 真实自由电子流向：从电池负极 (−) → 正极 (+)' : '🔵 Electron Flow: Negative (−) → Positive (+)')
      : (lang === 'zh' ? '🟡 传统电流方向：从电池正极 (+) → 负极 (−)' : '🟡 Conventional Current: Positive (+) → Negative (−)');
    ctx.fillText(dirLabel, 24, 28);
  }

  // ==================== MAIN ANIMATION LOOP (SINGLE-INSTANCE + VISIBILITY PAUSE) ====================
  function animate(ts) {
    if (!lastTimestamp) lastTimestamp = ts;
    const dt = Math.min((ts - lastTimestamp) / 1000, 0.05);
    lastTimestamp = ts;
    elapsed += dt;

    if (activeLab === 'lab1') renderLab1(dt);
    else if (activeLab === 'lab2') renderLab2();
    else if (activeLab === 'lab3') renderLab3();
    else if (activeLab === 'lab4') renderLab4();

    animationFrameId = requestAnimationFrame(animate);
  }

  function startAnimation() {
    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
    lastTimestamp = 0;
    animationFrameId = requestAnimationFrame(animate);
  }

  function stopAnimation() {
    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAnimation();
    else startAnimation();
  });

  // ==================== TABS & LANGUAGE ====================
  window.switchElecLab = function (labId) {
    activeLab = labId;
    document.querySelectorAll('.lab-tab').forEach((b) => b.classList.toggle('active', b.dataset.lab === labId));
    document.querySelectorAll('.lab-panel').forEach((p) => p.classList.toggle('active', p.id === labId));
    startAnimation();
  };

  window.toggleElecLang = function () {
    lang = lang === 'zh' ? 'en' : 'zh';
    localStorage.setItem('sky_elec_lang', lang);
    applyLang();
  };

  function applyLang() {
    const btn = document.getElementById('elec-lang-btn');
    if (btn) {
      btn.textContent = lang === 'zh' ? '🌐 中文 / EN' : '🌐 EN / 中文';
      btn.classList.toggle('active', lang === 'en');
    }
    document.querySelectorAll('[data-zh][data-en]').forEach((el) => {
      el.textContent = lang === 'zh' ? el.dataset.zh : el.dataset.en;
    });
    syncLab1UI();
    syncLab2UI();
    syncLab3UI();
    syncLab4UI();
  }

  window.addEventListener('DOMContentLoaded', () => {
    bindLab3Pointer();
    applyLang();
    startAnimation();
  });
})();
