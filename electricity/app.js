/**
 * Sky G8 Physics Unit 3 — 11 Interactive Electricity Labs (L1-L24)
 * All 11 HiDPI Canvas Simulations share strict dt clamping, single-instance RAF, and visibilitychange pause:
 *   1. Friction Charging & Balloon Wall Induction (L1-L2)
 *   2. Conductors vs Insulators Microscopic Model (L3)
 *   3. Electric Fields & Field Patterns (L4)
 *   4. Electric Current & Charge Flow Calculator Q = I t (L5)
 *   5. Ohm's Law (R = V/I), Wire Resistance (R ∝ L/A) & Live I-V Curve (L11 & L13)
 *   6. Series vs Parallel Circuit, Junction Rule & Combined Resistance (L17-L20)
 *   7. Potential Divider with LDR & NTC Thermistor Auto-Sensing (L21)
 *   8. Mains Safety, 3-Pin Plug, Live Fuse Blow & Metal-Casing Earth Fault (L22)
 *   9. AC/DC Oscilloscope (1 s/div, f = 1/T) & L7 Circuit Fault Clinic (L7-L8)
 *  10. EMF, Potential Difference & V = W/Q Energy Carrier Lab (L9-L10)
 *  11. Electrical Power (P = IV) & kWh Household Electricity Bill Meter (L15-L16)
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

  // ==================== LAB 1: FRICTION & WALL INDUCTION ====================
  const lab1 = { pair: 'wool_balloon', rubs: 0, nearWall: false, rubPulse: 0 };
  const PAIRS = {
    wool_balloon: { aZh: '羊毛衫 / 毛皮', aEn: 'Wool / Fur', bZh: '橡胶气球', bEn: 'Rubber Balloon' },
    cloth_plastic: { aZh: '毛织布', aEn: 'Woollen Cloth', bZh: '塑料聚乙烯棒', bEn: 'Polythene Rod' },
    silk_glass: { aZh: '玻璃棒', aEn: 'Glass Rod', bZh: '丝绸', bEn: 'Silk Cloth' }
  };

  window.setLab1Pair = function (val) { lab1.pair = val; lab1.rubs = 0; lab1.nearWall = false; syncLab1UI(); };
  window.rubLab1 = function () { if (lab1.rubs < 8) { lab1.rubs++; lab1.rubPulse = 1; } syncLab1UI(); };
  window.toggleLab1Wall = function () { lab1.nearWall = !lab1.nearWall; syncLab1UI(); };
  window.resetLab1 = function () { lab1.rubs = 0; lab1.nearWall = false; syncLab1UI(); };

  function syncLab1UI() {
    const p = PAIRS[lab1.pair];
    const elA = document.getElementById('l1-net-a');
    const elB = document.getElementById('l1-net-b');
    const elStatus = document.getElementById('l1-wall-status');
    const wallBtn = document.getElementById('l1-wall-btn');
    if (elA) elA.textContent = lab1.rubs === 0 ? '0 (Neutral)' : `+${lab1.rubs}e`;
    if (elB) elB.textContent = lab1.rubs === 0 ? '0 (Neutral)' : `−${lab1.rubs}e`;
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

    const ax = 30, ay = 65, aw = 145, ah = 210;
    ctx.fillStyle = 'rgba(245, 158, 11, 0.16)';
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(ax, ay, aw, ah, 14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde68a'; ctx.font = '700 13px Plus Jakarta Sans, sans-serif';
    ctx.fillText(lang === 'zh' ? p.aZh : p.aEn, ax + 12, ay + 24);
    ctx.fillStyle = '#94a3b8'; ctx.font = '11px JetBrains Mono, monospace';
    ctx.fillText(lab1.rubs === 0 ? 'Neutral (0)' : `Net: +${lab1.rubs}e`, ax + 12, ay + 42);

    for (let i = 0; i < 8; i++) {
      const col = i % 2, row = Math.floor(i / 2);
      const px = ax + 38 + col * 68, py = ay + 74 + row * 36;
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(px, py, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = '700 12px monospace'; ctx.fillText('+', px - 4, py + 4);
      if (i < 8 - lab1.rubs) {
        const ex = px + 18 + Math.sin(elapsed * 3 + i) * 2;
        const ey = py + Math.cos(elapsed * 3 + i) * 2;
        ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(ex, ey, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0f172a'; ctx.font = '800 11px monospace'; ctx.fillText('−', ex - 3.5, ey + 3.5);
      }
    }

    const targetBx = lab1.nearWall ? w - 265 : 225;
    const bx = targetBx + Math.sin(lab1.rubPulse * Math.PI * 3) * 10;
    const by = 75, bw = 145, bh = 190;
    ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 45); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#bae6fd'; ctx.font = '700 13px Plus Jakarta Sans, sans-serif';
    ctx.fillText(lang === 'zh' ? p.bZh : p.bEn, bx + 18, by + 26);
    ctx.fillStyle = '#94a3b8'; ctx.font = '11px JetBrains Mono, monospace';
    ctx.fillText(lab1.rubs === 0 ? 'Neutral (0)' : `Net: −${lab1.rubs}e`, bx + 18, by + 44);

    for (let i = 0; i < 8; i++) {
      const col = i % 2, row = Math.floor(i / 2);
      const px = bx + 38 + col * 62, py = by + 72 + row * 30;
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(px, py, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = '700 11px monospace'; ctx.fillText('+', px - 3.5, py + 3.5);
      ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(px + 16, py, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f172a'; ctx.font = '800 10px monospace'; ctx.fillText('−', px + 13, py + 3);
    }
    for (let k = 0; k < lab1.rubs; k++) {
      const angle = (k / Math.max(1, lab1.rubs)) * Math.PI * 1.4 - Math.PI * 0.7;
      const ex = bx + bw - 14 + Math.cos(angle) * 6, ey = by + bh / 2 + Math.sin(angle) * 62;
      ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(ex, ey, 7.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f172a'; ctx.font = '800 11px monospace'; ctx.fillText('−', ex - 3.5, ey + 3.5);
    }

    const wx = w - 105, wy = 35, ww = 85, wh = h - 70;
    ctx.fillStyle = 'rgba(148, 163, 184, 0.14)'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
    ctx.fillRect(wx, wy, ww, wh); ctx.strokeRect(wx, wy, ww, wh);
    ctx.fillStyle = '#cbd5e1'; ctx.font = '700 12px Plus Jakarta Sans, sans-serif';
    ctx.fillText(lang === 'zh' ? '中性墙面' : 'Neutral Wall', wx + 8, wy + 20);

    const induceShift = (lab1.nearWall && lab1.rubs > 0) ? Math.min(28, 10 + lab1.rubs * 2.5) : 0;
    for (let r = 0; r < 6; r++) {
      const px = wx + 22, py = wy + 48 + r * 40;
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(px, py, 7.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = '700 10px monospace'; ctx.fillText('+', px - 3, py + 3.5);
      const ex = px + 18 + induceShift;
      ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(ex, py, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f172a'; ctx.font = '800 10px monospace'; ctx.fillText('−', ex - 3, py + 3);
    }
    if (lab1.nearWall && lab1.rubs > 0) {
      drawArrow(ctx, bx + bw + 4, by + bh / 2, wx - 4, by + bh / 2, '#10b981', 3);
      ctx.fillStyle = '#6ee7b7'; ctx.font = '700 12px Plus Jakarta Sans, sans-serif';
      ctx.fillText(lang === 'zh' ? '异种相吸!' : 'Attract!', bx + bw - 2, by + bh / 2 - 12);
    }
  }

  // ==================== LAB 2: CONDUCTORS VS INSULATORS ====================
  const lab2 = { material: 'copper', voltage: 6 };
  const MATERIALS = {
    copper: { conductor: true, speed: 1.0, noteZh: '金属铜拥有大量自由离域电子海，施加电压后快速定向移动，灯泡明亮发光！', noteEn: 'Copper has a sea of delocalised electrons that drift rapidly under voltage — bright bulb!' },
    aluminium: { conductor: true, speed: 0.78, noteZh: '铝也是良导体且质量轻、成本低，广泛用于高压架空输电电缆。', noteEn: 'Aluminium has free delocalised electrons, is lightweight & cheap — used in overhead power cables.' },
    steel: { conductor: true, speed: 0.45, noteZh: '钢勺/金属回形针（Task 3.1 测试物）含铁碳金属键与自由电子，能导电使灯泡发光，但导电率低于铜铝。', noteEn: 'Steel spoon/paperclip (Task 3.1) is a metallic conductor with free electrons — lights the bulb (lower conductivity than Cu/Al).' },
    graphite: { conductor: true, speed: 0.52, noteZh: '必考特例！石墨虽是非金属（碳），但六边形层状结构层间含自由离域电子，可以导电。', noteEn: 'Key exception! Graphite is a non-metal with delocalised electrons between hexagonal carbon layers.' },
    plastic: { conductor: false, speed: 0, noteZh: '塑料不是没有电子，而是电子被紧紧束缚在原子上无法流动，灯泡熄灭。', noteEn: 'Plastic has tightly bound electrons that cannot flow — bulb stays off.' },
    rubber: { conductor: false, speed: 0, noteZh: '橡胶电子被紧束缚，常用于包裹铜导线防止触电。', noteEn: 'Rubber electrons are tightly bound; used to insulate electrical cables.' },
    glass: { conductor: false, speed: 0, noteZh: '玻璃常温下电子无法自由移动，是优良电绝缘体。', noteEn: 'Glass has tightly bound electrons and does not conduct.' },
    wood: { conductor: false, speed: 0, noteZh: '干木头/木尺（Task 3.1 铅笔盒测试物）电子被紧紧束缚在分子内，属于绝缘体，灯泡熄灭！', noteEn: 'Dry wood / wooden ruler (Task 3.1) has tightly bound electrons — insulator, bulb stays OFF!' }
  };

  window.setLab2Material = function (val) { lab2.material = val; syncLab2UI(); };
  window.setLab2Voltage = function (val) { lab2.voltage = Number(val); syncLab2UI(); };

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

    ctx.fillStyle = m.conductor ? 'rgba(245, 158, 11, 0.14)' : 'rgba(148, 163, 184, 0.14)';
    ctx.strokeStyle = m.conductor ? '#f59e0b' : '#64748b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(barX, barY, barW, barH, 12); ctx.fill(); ctx.stroke();

    ctx.fillStyle = '#38bdf8'; ctx.font = '800 13px JetBrains Mono, monospace'; ctx.fillText('− Terminal', barX, barY - 12);
    ctx.fillStyle = '#ef4444'; ctx.fillText('+ Terminal', barX + barW - 82, barY - 12);

    const cols = 6, rows = 3;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const ax = barX + 35 + c * ((barW - 70) / (cols - 1)), ay = barY + 34 + r * 44;
        ctx.fillStyle = m.conductor ? 'rgba(239, 68, 68, 0.78)' : 'rgba(148, 163, 184, 0.65)';
        ctx.beginPath(); ctx.arc(ax, ay, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = '700 11px monospace'; ctx.fillText(m.conductor ? '+' : '•', ax - 3.5, ay + 4);
        if (!m.conductor) {
          const ang = elapsed * 2.4 + c + r;
          ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(ax + Math.cos(ang) * 16, ay + Math.sin(ang) * 16, 4.5, 0, Math.PI * 2); ctx.fill();
        }
      }
    }

    if (m.conductor) {
      const drift = lab2.voltage * m.speed * 14;
      for (let i = 0; i < 18; i++) {
        const row = i % 3, base = (i * 53 + elapsed * drift) % (barW - 24);
        const ex = barX + 12 + base, ey = barY + 28 + row * 48 + Math.sin(elapsed * 4 + i) * 5;
        ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(ex, ey, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0f172a'; ctx.font = '800 9px monospace'; ctx.fillText('e⁻', ex - 4.5, ey + 3);
      }
      if (lab2.voltage > 0) {
        drawArrow(ctx, barX + 20, barY + barH + 26, barX + barW - 20, barY + barH + 26, '#38bdf8', 2.5);
        ctx.fillStyle = '#7dd3fc'; ctx.font = '700 12px Plus Jakarta Sans, sans-serif';
        ctx.fillText(lang === 'zh' ? '自由电子定向流向 (− → +)' : 'Free Electron Drift (− → +)', barX + 24, barY + barH + 46);
      }
    } else {
      ctx.fillStyle = '#fca5a5'; ctx.font = '700 12px Plus Jakarta Sans, sans-serif';
      ctx.fillText(lang === 'zh' ? '电子被原子紧紧束缚 → 无自由电荷流动' : 'Electrons tightly bound → No charge flow', barX + 12, barY + barH + 34);
    }

    const bx = w - 85, by = 165, glow = m.conductor ? (lab2.voltage / 12) * m.speed : 0;
    if (glow > 0.05) {
      const grad = ctx.createRadialGradient(bx, by, 6, bx, by, 55 * glow + 18);
      grad.addColorStop(0, `rgba(250, 204, 21, ${0.85 * glow})`); grad.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(bx, by, 55 * glow + 18, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = glow > 0.05 ? `rgba(254, 240, 138, ${0.35 + 0.65 * glow})` : 'rgba(51, 65, 85, 0.7)';
    ctx.strokeStyle = glow > 0.05 ? '#facc15' : '#64748b'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(bx, by, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#94a3b8'; ctx.fillRect(bx - 12, by + 26, 24, 14);
    ctx.fillStyle = '#e2e8f0'; ctx.font = '700 12px Plus Jakarta Sans, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(lang === 'zh' ? '串联灯泡' : 'Series Bulb', bx, by + 60); ctx.textAlign = 'left';
  }

  // ==================== LAB 3: ELECTRIC FIELDS ====================
  const lab3 = { pattern: 'single_pos', testSign: 1, tx: 0.68, ty: 0.35, dragging: false };
  window.setLab3Pattern = function (p) { lab3.pattern = p; syncLab3UI(); };
  window.setLab3TestSign = function (s) { lab3.testSign = s; syncLab3UI(); };
  function syncLab3UI() {
    const bPos = document.getElementById('l3-test-pos'), bNeg = document.getElementById('l3-test-neg');
    if (bPos) bPos.classList.toggle('active', lab3.testSign > 0);
    if (bNeg) bNeg.classList.toggle('active', lab3.testSign < 0);
    const sel = document.getElementById('l3-pattern-sel');
    if (sel && sel.value !== lab3.pattern) sel.value = lab3.pattern;
    const pDip = document.getElementById('l3-preset-dipole');
    const p13 = document.getElementById('l3-preset-1p3n');
    const pPl = document.getElementById('l3-preset-plates');
    if (pDip) pDip.classList.toggle('active', lab3.pattern === 'dipole');
    if (p13) p13.classList.toggle('active', lab3.pattern === 'one_pos_three_neg');
    if (pPl) pPl.classList.toggle('active', lab3.pattern === 'plates');
  }

  function getFieldAt(x, y, w, h) {
    if (lab3.pattern === 'plates') return { ex: 1, ey: 0, mag: 2.0, uniform: true, sources: [] };
    const sources = [];
    if (lab3.pattern === 'single_pos') sources.push({ x: w * 0.5, y: h * 0.5, q: 1 });
    else if (lab3.pattern === 'single_neg') sources.push({ x: w * 0.5, y: h * 0.5, q: -1 });
    else if (lab3.pattern === 'dipole') {
      sources.push({ x: w * 0.33, y: h * 0.5, q: 1 });
      sources.push({ x: w * 0.67, y: h * 0.5, q: -1 });
    } else if (lab3.pattern === 'like_pos') {
      sources.push({ x: w * 0.33, y: h * 0.5, q: 1 });
      sources.push({ x: w * 0.67, y: h * 0.5, q: 1 });
    } else if (lab3.pattern === 'one_pos_three_neg') {
      sources.push({ x: w * 0.28, y: h * 0.5, q: 1 });
      sources.push({ x: w * 0.72, y: h * 0.24, q: -1 });
      sources.push({ x: w * 0.72, y: h * 0.5, q: -1 });
      sources.push({ x: w * 0.72, y: h * 0.76, q: -1 });
    }
    let rawEx = 0, rawEy = 0;
    sources.forEach((s) => {
      const dx = x - s.x, dy = y - s.y;
      const r2 = Math.max(900, dx * dx + dy * dy);
      const r = Math.sqrt(r2);
      rawEx += (s.q * dx) / (r2 * r);
      rawEy += (s.q * dy) / (r2 * r);
    });
    const rawMag = Math.hypot(rawEx, rawEy);
    const mag = rawMag * 10000; // Relative inverse-square strength: 1.0 at r = 100px from unit charge
    const safeMag = rawMag || 1;
    return { ex: rawEx / safeMag, ey: rawEy / safeMag, mag, uniform: false, sources };
  }

  function renderLab3() {
    const res = setupCanvas(document.getElementById('canvas-lab3'));
    if (!res) return;
    const { ctx, w, h } = res;
    ctx.clearRect(0, 0, w, h);

    // Faint PhET-style reference grid for distance comparison
    const gridStep = 32;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.11)';
    ctx.lineWidth = 1;
    for (let x = gridStep; x < w; x += gridStep) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = gridStep; y < h; y += gridStep) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    if (lab3.pattern === 'plates') {
      const lx = w * 0.2, rx = w * 0.8;
      ctx.fillStyle = '#ef4444'; ctx.fillRect(lx - 12, 45, 12, h - 90);
      ctx.fillStyle = '#38bdf8'; ctx.fillRect(rx, 45, 12, h - 90);
      for (let i = 0; i < 7; i++) {
        const py = 65 + i * ((h - 130) / 6);
        drawArrow(ctx, lx + 8, py, rx - 8, py, 'rgba(250, 204, 21, 0.8)', 2);
        ctx.fillStyle = '#fff'; ctx.font = '700 12px monospace';
        ctx.fillText('+', lx - 10, py + 4); ctx.fillText('−', rx + 2, py + 4);
      }
      ctx.fillStyle = '#fde047'; ctx.font = '700 12px Plus Jakarta Sans, sans-serif';
      ctx.fillText(lang === 'zh' ? '匀强电场：平行等距，正板 → 负板' : 'Uniform Field: Parallel, equally spaced (+ → −)', w * 0.24, 30);
    } else {
      const step = 42;
      for (let gx = 32; gx < w - 20; gx += step) {
        for (let gy = 32; gy < h - 20; gy += step) {
          const f = getFieldAt(gx, gy, w, h);
          if ((f.sources || []).some((s) => Math.hypot(gx - s.x, gy - s.y) < 34)) continue;
          const alpha = Math.max(0.28, Math.min(0.92, 0.25 + Math.sqrt(f.mag) * 0.42));
          drawArrow(ctx, gx - f.ex * 11, gy - f.ey * 11, gx + f.ex * 11, gy + f.ey * 11, `rgba(250, 204, 21, ${alpha.toFixed(2)})`, 1.7);
        }
      }
      (getFieldAt(0, 0, w, h).sources || []).forEach((s) => {
        ctx.fillStyle = s.q > 0 ? '#ef4444' : '#38bdf8';
        ctx.beginPath(); ctx.arc(s.x, s.y, 20, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.font = '800 21px monospace'; ctx.fillText(s.q > 0 ? '+' : '−', s.x - 6.5, s.y + 7);
      });
    }

    // Dynamic test-charge force vector F scaled by true 1/r² field strength mag -> [16px, 72px]
    const tx = lab3.tx * w, ty = lab3.ty * h, f = getFieldAt(tx, ty, w, h);
    const fx = f.ex * lab3.testSign, fy = f.ey * lab3.testSign;
    const arrowLen = f.uniform ? 46 : Math.max(16, Math.min(72, 16 + Math.sqrt(f.mag) * 24));
    drawArrow(ctx, tx, ty, tx + fx * arrowLen, ty + fy * arrowLen, '#10b981', 3.5);
    ctx.fillStyle = lab3.testSign > 0 ? '#f97316' : '#a855f7';
    ctx.beginPath(); ctx.arc(tx, ty, 14, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = '800 15px monospace'; ctx.fillText(lab3.testSign > 0 ? '+' : '−', tx - 5, ty + 5);

    const readout = f.uniform ? 'F · Uniform' : `F · |E| = ${f.mag.toFixed(1)}`;
    const lblX = Math.max(8, Math.min(w - 110, tx + fx * (arrowLen + 10) - 18));
    const lblY = Math.max(18, Math.min(h - 10, ty + fy * (arrowLen + 10) + 4));
    ctx.fillStyle = 'rgba(2, 6, 23, 0.82)';
    ctx.beginPath(); ctx.roundRect(lblX - 5, lblY - 13, 98, 18, 6); ctx.fill();
    ctx.fillStyle = '#6ee7b7'; ctx.font = '700 11px JetBrains Mono, monospace';
    ctx.fillText(readout, lblX, lblY);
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

  // ==================== LAB 4: CURRENT & Q = I t ====================
  const lab4 = { chargeC: 120, timeVal: 60, timeUnit: 's', flowMode: 'electron' };
  window.updateLab4 = function () {
    const qEl = document.getElementById('l4-q-slider'), tEl = document.getElementById('l4-t-slider'), uEl = document.getElementById('l4-t-unit');
    if (qEl) lab4.chargeC = Number(qEl.value);
    if (tEl) lab4.timeVal = Number(tEl.value);
    if (uEl) lab4.timeUnit = uEl.value;
    syncLab4UI();
  };
  window.setLab4FlowMode = function (mode) { lab4.flowMode = mode; syncLab4UI(); };

  function syncLab4UI() {
    const seconds = lab4.timeUnit === 'min' ? lab4.timeVal * 60 : lab4.timeVal;
    const currentA = lab4.chargeC / Math.max(1, seconds);
    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt('l4-q-val', `${lab4.chargeC} C`);
    setTxt('l4-t-val', `${lab4.timeVal} ${lab4.timeUnit}`);
    setTxt('l4-i-out', `${currentA.toFixed(2)} A`);
    setTxt('l4-e-out', (lab4.chargeC * 6.24e18).toExponential(2));
    setTxt('l4-sec-out', `${seconds} s`);
    const bElec = document.getElementById('l4-mode-elec'), bConv = document.getElementById('l4-mode-conv');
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
    const lx = 75, rx = w - 75, ty = 65, by = h - 70, mx = (lx + rx) / 2;

    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 6; ctx.strokeRect(lx, ty, rx - lx, by - ty);
    ctx.fillStyle = '#020617'; ctx.fillRect(mx - 22, ty - 24, 44, 48);
    ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(mx - 10, ty - 22); ctx.lineTo(mx - 10, ty + 22); ctx.stroke();
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(mx + 10, ty - 12); ctx.lineTo(mx + 10, ty + 12); ctx.stroke();
    ctx.fillStyle = '#ef4444'; ctx.font = '800 14px monospace'; ctx.fillText('+', mx - 28, ty - 12);
    ctx.fillStyle = '#38bdf8'; ctx.fillText('−', mx + 18, ty - 12);

    ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#10b981'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(mx, by, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#6ee7b7'; ctx.font = '800 15px JetBrains Mono, monospace'; ctx.textAlign = 'center';
    ctx.fillText('A', mx, by - 2); ctx.font = '700 10px JetBrains Mono, monospace'; ctx.fillText(`${currentA.toFixed(2)}A`, mx, by + 13); ctx.textAlign = 'left';

    const cw = lab4.flowMode === 'electron', W = rx - lx, H = by - ty, perim = 2 * (W + H);
    for (let i = 0; i < 16; i++) {
      let s = ((i / 16) * perim + (cw ? 1 : -1) * elapsed * speed) % perim;
      if (s < 0) s += perim;
      let px, py;
      if (s < W) { px = lx + s; py = ty; }
      else if (s < W + H) { px = rx; py = ty + (s - W); }
      else if (s < 2 * W + H) { px = rx - (s - W - H); py = by; }
      else { px = lx; py = by - (s - 2 * W - H); }
      if (Math.abs(py - ty) < 10 && Math.abs(px - mx) < 26) continue;
      if (Math.abs(py - by) < 10 && Math.abs(px - mx) < 28) continue;
      ctx.fillStyle = cw ? '#38bdf8' : '#facc15'; ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f172a'; ctx.font = '800 10px monospace'; ctx.fillText(cw ? '−' : '+', px - 3, py + 3.5);
    }

    ctx.fillStyle = cw ? '#7dd3fc' : '#fde047'; ctx.font = '700 13px Plus Jakarta Sans, sans-serif';
    ctx.fillText(cw
      ? (lang === 'zh' ? '🔵 真实自由电子流向：负极 (−) → 正极 (+)' : '🔵 Electron Flow: Negative (−) → Positive (+)')
      : (lang === 'zh' ? '🟡 传统电流方向：正极 (+) → 负极 (−)' : '🟡 Conventional Current: Positive (+) → Negative (−)'), 24, 28);
  }

  // ==================== LAB 5: OHM'S LAW, WIRE R ∝ L/A & LIVE I-V CURVE ====================
  const lab5 = { mode: 'resistor', voltage: 6, length: 1.0, area: 1.0, material: 'nichrome' };
  const WIRE_RHO = { copper: 2.0, constantan: 4.0, nichrome: 6.0 };

  function computeLab5(V) {
    const baseR = (WIRE_RHO[lab5.material] || 6.0) * (lab5.length / lab5.area);
    if (lab5.mode === 'resistor') {
      const I = V / baseR;
      return { R: baseR, I, P: V * I };
    }
    // Non-ohmic filament lamp: resistance rises with voltage/heating (R(V) = baseR * (1 + 0.14 * V^1.15))
    const effR = baseR * (1 + 0.16 * Math.pow(Math.abs(V), 1.15));
    const I = V / effR;
    return { R: effR, I, P: V * I };
  }

  window.setLab5Mode = function (m) { lab5.mode = m; syncLab5UI(); };
  window.updateLab5 = function () {
    const vEl = document.getElementById('l5-v-slider');
    const lEl = document.getElementById('l5-l-slider');
    const aEl = document.getElementById('l5-a-slider');
    const mEl = document.getElementById('l5-mat-sel');
    if (vEl) lab5.voltage = Number(vEl.value);
    if (lEl) lab5.length = Number(lEl.value);
    if (aEl) lab5.area = Number(aEl.value);
    if (mEl) lab5.material = mEl.value;
    syncLab5UI();
  };

  function syncLab5UI() {
    const { R, I, P } = computeLab5(lab5.voltage);
    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt('l5-v-val', `${lab5.voltage.toFixed(1)} V`);
    setTxt('l5-l-val', `${lab5.length.toFixed(1)} m`);
    setTxt('l5-a-val', `${lab5.area.toFixed(1)} mm²`);
    setTxt('l5-r-out', `${R.toFixed(2)} Ω`);
    setTxt('l5-i-out', `${I.toFixed(2)} A`);
    setTxt('l5-p-out', `${P.toFixed(2)} W`);
    const bRes = document.getElementById('l5-mode-res'), bLamp = document.getElementById('l5-mode-lamp');
    if (bRes) bRes.classList.toggle('active', lab5.mode === 'resistor');
    if (bLamp) bLamp.classList.toggle('active', lab5.mode === 'lamp');
  }

  function renderLab5() {
    const res = setupCanvas(document.getElementById('canvas-lab5'));
    if (!res) return;
    const { ctx, w, h } = res;
    ctx.clearRect(0, 0, w, h);

    // Top wire visual (scales length & thickness)
    const wireLenPx = 80 + lab5.length * 70;
    const wireThick = 6 + lab5.area * 8;
    const wx = 32, wy = 48;
    ctx.fillStyle = lab5.mode === 'lamp' ? `rgba(250, 204, 21, ${0.25 + 0.7 * (lab5.voltage / 12)})` : 'rgba(245, 158, 11, 0.55)';
    ctx.strokeStyle = lab5.mode === 'lamp' ? '#facc15' : '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(wx, wy - wireThick / 2, Math.min(w - 64, wireLenPx), wireThick, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#cbd5e1'; ctx.font = '700 12px Plus Jakarta Sans, sans-serif';
    ctx.fillText(lab5.mode === 'resistor'
      ? (lang === 'zh' ? `金属导线 R ∝ L/A (L=${lab5.length.toFixed(1)}m, A=${lab5.area.toFixed(1)}mm²)` : `Wire R ∝ L/A (L=${lab5.length.toFixed(1)}m, A=${lab5.area.toFixed(1)}mm²)`)
      : (lang === 'zh' ? '白炽钨丝灯：高电压升温 → 电阻增大 → 曲线变弯平缓' : 'Filament Lamp: Heating raises R → I-V curve flattens'), wx, 24);

    // Live I-V Graph axes
    const gx = 68, gy = 86, gw = w - 108, gh = h - 130;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)'; ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const yy = gy + (gh / 4) * i;
      ctx.beginPath(); ctx.moveTo(gx, yy); ctx.lineTo(gx + gw, yy); ctx.stroke();
    }
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh); ctx.stroke();

    ctx.fillStyle = '#94a3b8'; ctx.font = '700 11px JetBrains Mono, monospace';
    ctx.fillText('I (A)', gx - 42, gy + 10);
    ctx.fillText('V (V)', gx + gw - 26, gy + gh + 22);
    ctx.fillText('0', gx - 14, gy + gh + 14);
    ctx.fillText('12V', gx + gw - 16, gy + gh + 14);

    const maxI = Math.max(2.5, computeLab5(12).I * 1.25);
    ctx.fillText(`${maxI.toFixed(1)}A`, gx - 46, gy + 26);

    // Plot curve from V = 0 to 12 V
    ctx.strokeStyle = lab5.mode === 'resistor' ? '#38bdf8' : '#facc15';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let s = 0; s <= 48; s++) {
      const v = (s / 48) * 12;
      const { I } = computeLab5(v);
      const px = gx + (v / 12) * gw;
      const py = gy + gh - Math.min(1, I / maxI) * gh;
      if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Active operating point dot
    const cur = computeLab5(lab5.voltage);
    const dotX = gx + (lab5.voltage / 12) * gw;
    const dotY = gy + gh - Math.min(1, cur.I / maxI) * gh;
    ctx.fillStyle = '#10b981'; ctx.beginPath(); ctx.arc(dotX, dotY, 7, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#6ee7b7'; ctx.font = '700 11px JetBrains Mono, monospace';
    ctx.fillText(`(${lab5.voltage.toFixed(1)}V, ${cur.I.toFixed(2)}A)`, Math.min(gx + gw - 115, dotX + 10), Math.max(gy + 16, dotY - 10));
  }

  // ==================== LAB 6: SERIES VS PARALLEL & JUNCTION RULE ====================
  const lab6 = { mode: 'series', voltage: 12, r1: 6, r2: 3 };
  window.setLab6Mode = function (m) { lab6.mode = m; syncLab6UI(); };
  window.updateLab6 = function () {
    const vEl = document.getElementById('l6-v-slider'), r1El = document.getElementById('l6-r1-slider'), r2El = document.getElementById('l6-r2-slider');
    if (vEl) lab6.voltage = Number(vEl.value);
    if (r1El) lab6.r1 = Number(r1El.value);
    if (r2El) lab6.r2 = Number(r2El.value);
    syncLab6UI();
  };

  function calcLab6() {
    if (lab6.mode === 'series') {
      const rt = lab6.r1 + lab6.r2;
      const it = lab6.voltage / rt;
      return { rt, it, i1: it, i2: it, v1: it * lab6.r1, v2: it * lab6.r2 };
    }
    const rt = (lab6.r1 * lab6.r2) / (lab6.r1 + lab6.r2);
    const i1 = lab6.voltage / lab6.r1;
    const i2 = lab6.voltage / lab6.r2;
    return { rt, it: i1 + i2, i1, i2, v1: lab6.voltage, v2: lab6.voltage };
  }

  function syncLab6UI() {
    const c = calcLab6();
    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt('l6-v-val', `${lab6.voltage} V`);
    setTxt('l6-r1-val', `${lab6.r1} Ω`);
    setTxt('l6-r2-val', `${lab6.r2} Ω`);
    setTxt('l6-rt-out', `${c.rt.toFixed(2)} Ω`);
    setTxt('l6-it-out', `${c.it.toFixed(2)} A`);
    setTxt('l6-b1-out', `${c.i1.toFixed(2)}A / ${c.v1.toFixed(1)}V`);
    setTxt('l6-b2-out', `${c.i2.toFixed(2)}A / ${c.v2.toFixed(1)}V`);
    const bSer = document.getElementById('l6-mode-ser'), bPar = document.getElementById('l6-mode-par');
    if (bSer) bSer.classList.toggle('active', lab6.mode === 'series');
    if (bPar) bPar.classList.toggle('active', lab6.mode === 'parallel');
    const note = document.getElementById('l6-note');
    if (note) {
      note.textContent = lab6.mode === 'series'
        ? (lang === 'zh' ? `✅ 串联：电流处处相等 (${c.it.toFixed(2)} A)，电压分配 (${c.v1.toFixed(1)}V + ${c.v2.toFixed(1)}V = ${lab6.voltage}V)，总电阻相加 R_T = ${c.rt.toFixed(2)} Ω。` : `✅ Series: Same I (${c.it.toFixed(2)} A), V shared (${c.v1.toFixed(1)}V + ${c.v2.toFixed(1)}V = ${lab6.voltage}V), R_T = ${c.rt.toFixed(2)} Ω.`)
        : (lang === 'zh' ? `✅ 并联：各支路同为 ${lab6.voltage} V，节点规律 ${c.i1.toFixed(2)}A + ${c.i2.toFixed(2)}A = ${c.it.toFixed(2)}A，总电阻 R_T = ${c.rt.toFixed(2)} Ω（小于最小支路！）。` : `✅ Parallel: Both branches get ${lab6.voltage} V, Junction Rule ${c.i1.toFixed(2)}A + ${c.i2.toFixed(2)}A = ${c.it.toFixed(2)}A, R_T = ${c.rt.toFixed(2)} Ω (< smallest!).`);
    }
  }

  function renderLab6() {
    const res = setupCanvas(document.getElementById('canvas-lab6'));
    if (!res) return;
    const { ctx, w, h } = res;
    ctx.clearRect(0, 0, w, h);
    const c = calcLab6();

    const lx = 64, rx = w - 64, ty = 52, by = h - 52, mx = (lx + rx) / 2;
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 4;

    if (lab6.mode === 'series') {
      ctx.strokeRect(lx, ty, rx - lx, by - ty);
      // Battery top
      ctx.fillStyle = '#020617'; ctx.fillRect(mx - 26, ty - 18, 52, 36);
      ctx.fillStyle = '#fde047'; ctx.font = '800 13px JetBrains Mono, monospace'; ctx.textAlign = 'center';
      ctx.fillText(`${lab6.voltage} V`, mx, ty + 5);
      // Two series resistors on bottom
      const r1x = lx + (rx - lx) * 0.3, r2x = lx + (rx - lx) * 0.7;
      [[r1x, lab6.r1, c.v1, 'R₁'], [r2x, lab6.r2, c.v2, 'R₂']].forEach(([x, r, v, lbl]) => {
        ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5;
        ctx.fillRect(x - 42, by - 18, 84, 36); ctx.strokeRect(x - 42, by - 18, 84, 36);
        ctx.fillStyle = '#fff'; ctx.font = '700 12px JetBrains Mono, monospace'; ctx.fillText(`${lbl}=${r}Ω`, x, by + 4);
        ctx.fillStyle = '#a78bfa'; ctx.fillText(`V=${v.toFixed(1)}V`, x, by - 26);
      });
      // Main ammeter on left
      ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(lx, (ty + by) / 2, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#6ee7b7'; ctx.font = '700 11px JetBrains Mono, monospace'; ctx.fillText(`${c.it.toFixed(2)}A`, lx, (ty + by) / 2 + 4);
      // Moving dots
      const dotSpeed = Math.min(180, 28 + c.it * 24);
      const W = rx - lx, H = by - ty, perim = 2 * (W + H);
      for (let i = 0; i < 10; i++) {
        const s = ((i / 10) * perim + elapsed * dotSpeed) % perim;
        let px, py;
        if (s < W) { px = lx + s; py = ty; }
        else if (s < W + H) { px = rx; py = ty + (s - W); }
        else if (s < 2 * W + H) { px = rx - (s - W - H); py = by; }
        else { px = lx; py = by - (s - 2 * W - H); }
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.textAlign = 'left';
    } else {
      // Parallel: top supply + 2 branches (midY and by)
      const midY = (ty + by) / 2 + 6;
      ctx.strokeRect(lx, ty, rx - lx, by - ty);
      ctx.beginPath(); ctx.moveTo(lx, midY); ctx.lineTo(rx, midY); ctx.stroke();

      ctx.fillStyle = '#020617'; ctx.fillRect(mx - 26, ty - 18, 52, 36);
      ctx.fillStyle = '#fde047'; ctx.font = '800 13px JetBrains Mono, monospace'; ctx.textAlign = 'center';
      ctx.fillText(`${lab6.voltage} V`, mx, ty + 5);

      // Main ammeter top-left
      ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(lx + 65, ty, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#6ee7b7'; ctx.font = '700 10px JetBrains Mono, monospace'; ctx.fillText(`${c.it.toFixed(1)}A`, lx + 65, ty + 4);

      // Branch 1 (midY) & Branch 2 (by)
      [[midY, lab6.r1, c.i1, 'R₁'], [by, lab6.r2, c.i2, 'R₂']].forEach(([y, r, ib, lbl]) => {
        ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5;
        ctx.fillRect(mx - 44, y - 16, 88, 32); ctx.strokeRect(mx - 44, y - 16, 88, 32);
        ctx.fillStyle = '#fff'; ctx.font = '700 12px JetBrains Mono, monospace'; ctx.fillText(`${lbl}=${r}Ω`, mx, y + 4);
        ctx.fillStyle = '#6ee7b7'; ctx.fillText(`I=${ib.toFixed(2)}A`, lx + 72, y - 10);
        ctx.fillStyle = '#a78bfa'; ctx.fillText(`${lab6.voltage}V`, rx - 62, y - 10);
        // Branch animated flow dots (speed proportional to branch current)
        const sp = Math.min(180, 20 + ib * 24);
        for (let k = 0; k < 4; k++) {
          const px = lx + 12 + ((k * ((rx - lx - 24) / 4) + elapsed * sp) % (rx - lx - 24));
          if (Math.abs(px - mx) < 48) continue;
          ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(px, y, 5, 0, Math.PI * 2); ctx.fill();
        }
      });
      ctx.textAlign = 'left';
    }
  }

  // ==================== LAB 7: POTENTIAL DIVIDER + LDR & THERMISTOR ====================
  const lab7 = { sensor: 'ldr', env: 50, rFixed: 2.0, vin: 12.0 };
  window.setLab7Sensor = function (s) { lab7.sensor = s; syncLab7UI(); };
  window.updateLab7 = function () {
    const eEl = document.getElementById('l7-env-slider'), rEl = document.getElementById('l7-rf-slider');
    if (eEl) lab7.env = Number(eEl.value);
    if (rEl) lab7.rFixed = Number(rEl.value);
    syncLab7UI();
  };

  function calcLab7() {
    // Both LDR (LURD) and NTC Thermistor (TURD): higher env -> LOWER resistance (0.5 kΩ to 9.5 kΩ)
    const rSensor = 0.5 + ((100 - lab7.env) / 100) * 9.0;
    let r1, r2;
    if (lab7.sensor === 'ldr') {
      r1 = lab7.rFixed;
      r2 = rSensor; // Output across LDR -> turns ON in DARK!
    } else {
      r1 = rSensor; // NTC thermistor on top -> output across fixed R2 -> turns ON when HOT!
      r2 = lab7.rFixed;
    }
    const vout = lab7.vin * (r2 / (r1 + r2));
    return { rSensor, r1, r2, vout, triggered: vout >= 6.0 };
  }

  function syncLab7UI() {
    const c = calcLab7();
    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    const envLbl = document.getElementById('l7-env-label');
    if (envLbl) {
      envLbl.textContent = lab7.sensor === 'ldr'
        ? (lang === 'zh' ? '☀️ 环境光照强度 (Light Intensity)' : '☀️ Light Intensity')
        : (lang === 'zh' ? '🌡️ 环境温度 (Temperature)' : '🌡️ Temperature');
    }
    setTxt('l7-env-val', lab7.sensor === 'ldr' ? `${lab7.env}%` : `${Math.round(10 + lab7.env * 0.7)} °C`);
    setTxt('l7-rf-val', `${lab7.rFixed.toFixed(1)} kΩ`);
    setTxt('l7-rs-out', `${c.rSensor.toFixed(1)} kΩ`);
    setTxt('l7-vout-out', `${c.vout.toFixed(2)} V`);
    const loadEl = document.getElementById('l7-load-out');
    if (loadEl) {
      loadEl.textContent = c.triggered
        ? (lab7.sensor === 'ldr' ? (lang === 'zh' ? '🌙 夜灯自动开启 (ON)' : '🌙 Night-Light ON') : (lang === 'zh' ? '💨 散热风扇启动 (ON)' : '💨 Cooling Fan ON'))
        : (lang === 'zh' ? '⭕ 待机关闭 (OFF)' : '⭕ Standby OFF');
      loadEl.style.color = c.triggered ? '#10b981' : '#94a3b8';
    }
    const bLdr = document.getElementById('l7-mode-ldr'), bTh = document.getElementById('l7-mode-th');
    if (bLdr) bLdr.classList.toggle('active', lab7.sensor === 'ldr');
    if (bTh) bTh.classList.toggle('active', lab7.sensor === 'thermistor');
    const note = document.getElementById('l7-note');
    if (note) {
      note.textContent = lab7.sensor === 'ldr'
        ? (lang === 'zh' ? '💡 LURD 口诀：天黑（光照↓）→ LDR 阻值↑ → LDR 分压 V_out↑ → 达到 6.0 V 自动点亮夜灯！' : '💡 LURD: Dark (Light ↓) → R_LDR ↑ → V_out across LDR ↑ → Switches Night-Light ON at ≥ 6.0 V!')
        : (lang === 'zh' ? '🔥 TURD 口诀：升温（温度↑）→ NTC 热敏阻值↓ → 下方定值电阻分压 V_out↑ → 达到 6.0 V 自动开启风扇！' : '🔥 TURD: Hot (Temp ↑) → R_thermistor ↓ → V_out across fixed resistor ↑ → Switches Fan ON at ≥ 6.0 V!');
    }
  }

  function renderLab7() {
    const res = setupCanvas(document.getElementById('canvas-lab7'));
    if (!res) return;
    const { ctx, w, h } = res;
    ctx.clearRect(0, 0, w, h);
    const c = calcLab7();

    const cx = w * 0.34, topY = 48, midY = h * 0.5, botY = h - 48;
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx, topY); ctx.lineTo(cx, botY); ctx.stroke();
    // V_in rail labels
    ctx.fillStyle = '#ef4444'; ctx.font = '800 13px JetBrains Mono, monospace'; ctx.fillText('+12 V (V_in)', cx - 44, topY - 12);
    ctx.fillStyle = '#38bdf8'; ctx.fillText('0 V', cx - 12, botY + 20);

    // R1 (top) and R2 (bottom)
    const drawRes = (y, name, val, isSensor) => {
      ctx.fillStyle = isSensor ? 'rgba(245, 158, 11, 0.25)' : '#1e293b';
      ctx.strokeStyle = isSensor ? '#f59e0b' : '#38bdf8'; ctx.lineWidth = 2.5;
      ctx.fillRect(cx - 56, y - 22, 112, 44); ctx.strokeRect(cx - 56, y - 22, 112, 44);
      ctx.fillStyle = '#fff'; ctx.font = '700 12px JetBrains Mono, monospace'; ctx.textAlign = 'center';
      ctx.fillText(name, cx, y - 3);
      ctx.fillStyle = '#fde68a'; ctx.fillText(`${val.toFixed(1)} kΩ`, cx, y + 14);
      ctx.textAlign = 'left';
    };
    drawRes((topY + midY) / 2, lab7.sensor === 'ldr' ? 'R₁ Fixed' : 'R₁ NTC Thermistor', c.r1, lab7.sensor === 'thermistor');
    drawRes((midY + botY) / 2, lab7.sensor === 'ldr' ? 'R₂ LDR' : 'R₂ Fixed', c.r2, lab7.sensor === 'ldr');

    // Output tap lines to Load (Night-Light or Fan) on right
    const lx = w * 0.72;
    ctx.strokeStyle = '#10b981'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx, midY); ctx.lineTo(lx, midY); ctx.moveTo(cx, botY); ctx.lineTo(lx, botY); ctx.stroke();

    // Load circle
    const loadY = (midY + botY) / 2;
    if (c.triggered) {
      const grad = ctx.createRadialGradient(lx, loadY, 6, lx, loadY, 54);
      grad.addColorStop(0, lab7.sensor === 'ldr' ? 'rgba(250, 204, 21, 0.8)' : 'rgba(56, 189, 248, 0.75)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(lx, loadY, 54, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#0f172a'; ctx.strokeStyle = c.triggered ? '#10b981' : '#64748b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(lx, loadY, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = '800 14px JetBrains Mono, monospace'; ctx.textAlign = 'center';
    ctx.fillText(`${c.vout.toFixed(1)}V`, lx, loadY + 5);
    ctx.fillStyle = c.triggered ? '#6ee7b7' : '#94a3b8'; ctx.font = '700 12px Plus Jakarta Sans, sans-serif';
    ctx.fillText(lab7.sensor === 'ldr' ? (c.triggered ? '🌙 LAMP ON' : 'LAMP OFF') : (c.triggered ? '💨 FAN ON' : 'FAN OFF'), lx, loadY - 42);
    ctx.textAlign = 'left';
  }

  // ==================== LAB 8: MAINS SAFETY & 3-PIN PLUG ====================
  const lab8 = { fuseRating: 13, current: 4.0, earthed: true, fault: false, fuseBlown: false };

  window.updateLab8 = function () {
    const fEl = document.getElementById('l8-fuse-sel'), iEl = document.getElementById('l8-i-slider');
    if (fEl) lab8.fuseRating = Number(fEl.value);
    if (iEl) lab8.current = Number(iEl.value);
    if (lab8.current > lab8.fuseRating) lab8.fuseBlown = true;
    syncLab8UI();
  };
  window.toggleLab8Earth = function () { lab8.earthed = !lab8.earthed; syncLab8UI(); };
  window.triggerLab8Fault = function () {
    lab8.fault = true;
    if (lab8.earthed) lab8.fuseBlown = true; // Earth fault creates huge surge -> blows live fuse!
    syncLab8UI();
  };
  window.resetLab8 = function () {
    lab8.fault = false;
    lab8.fuseBlown = lab8.current > lab8.fuseRating;
    syncLab8UI();
  };

  function syncLab8UI() {
    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt('l8-i-val', `${lab8.current.toFixed(1)} A`);
    const eBtn = document.getElementById('l8-earth-btn');
    if (eBtn) {
      eBtn.classList.toggle('active', lab8.earthed);
      eBtn.textContent = lab8.earthed
        ? (lang === 'zh' ? '🟢 地线已接金属外壳 (Earthed)' : '🟢 Earth Wire Connected')
        : (lang === 'zh' ? '🔴 地线已断开！(危险测试)' : '🔴 Earth Disconnected! (Hazard)');
    }
    const fOut = document.getElementById('l8-fuse-out'), cOut = document.getElementById('l8-case-out'), note = document.getElementById('l8-note');
    if (fOut) {
      fOut.textContent = lab8.fuseBlown ? (lang === 'zh' ? '💥 已熔断断开 (BLOWN)' : '💥 BLOWN (Circuit Broken)') : (lang === 'zh' ? '✅ 完好 (INTACT)' : '✅ INTACT');
      fOut.style.color = lab8.fuseBlown ? '#f59e0b' : '#10b981';
    }
    const liveCaseHazard = lab8.fault && !lab8.earthed && !lab8.fuseBlown;
    if (cOut) {
      cOut.textContent = liveCaseHazard ? (lang === 'zh' ? '☠️ 危险！外壳带电 230 V' : '☠️ DANGER! Live 230 V Case') : (lang === 'zh' ? '✅ 安全 0 V' : '✅ Safe 0 V');
      cOut.style.color = liveCaseHazard ? '#ef4444' : '#10b981';
    }
    if (note) {
      if (liveCaseHazard) {
        note.textContent = lang === 'zh' ? '⚠️ 致命触电危险！无地线时故障电流无处泄放，保险丝未熔断，金属外壳带 230 V 高压！' : '⚠️ FATAL SHOCK HAZARD! Without Earth wire, fuse does NOT blow and metal casing stays live at 230 V!';
      } else if (lab8.fault && lab8.fuseBlown) {
        note.textContent = lang === 'zh' ? '✅ 接地保护成功！火线碰壳 → 地线低阻通路泄放极大故障电流 → 瞬间熔断火线保险丝切断电源！' : '✅ Earth protection succeeded! Low-resistance earth path drew huge surge → melted live fuse immediately!';
      } else if (lab8.fuseBlown) {
        note.textContent = lang === 'zh' ? `💥 过载保护！电流 (${lab8.current.toFixed(1)} A) 超过保险丝额定值 (${lab8.fuseRating} A)，火线保险丝熔断断电！` : `💥 Overload! Current (${lab8.current.toFixed(1)} A) exceeded ${lab8.fuseRating} A fuse — live fuse melted!`;
      } else {
        note.textContent = lang === 'zh' ? `✅ 正常运行中（功率 ${(lab8.current * 230).toFixed(0)} W）。保险丝额定值 (${lab8.fuseRating} A) 略高于工作电流 (${lab8.current.toFixed(1)} A) 且串联在火线上。` : `✅ Normal operation (${(lab8.current * 230).toFixed(0)} W). Fuse (${lab8.fuseRating} A) on Live wire is safely above ${lab8.current.toFixed(1)} A.`;
      }
    }
  }

  function renderLab8() {
    const res = setupCanvas(document.getElementById('canvas-lab8'));
    if (!res) return;
    const { ctx, w, h } = res;
    ctx.clearRect(0, 0, w, h);

    // Left: 3-Pin Plug outline
    const px = 36, py = 46, pw = 210, ph = h - 92;
    ctx.fillStyle = 'rgba(30, 41, 59, 0.9)'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 16); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#cbd5e1'; ctx.font = '700 12px Plus Jakarta Sans, sans-serif';
    ctx.fillText('3-Pin Mains Plug (230V AC)', px + 16, py + 22);

    // 3 Pins: Top Earth (Green/Yellow), Left Neutral (Blue), Right Live (Brown) + Fuse
    const ex = px + pw / 2, ey = py + 58;
    const nx = px + 46, ny = py + 150;
    const lx = px + pw - 46, ly = py + 150;

    // Draw wires from plug to metal appliance on right
    const ax = w - 210, ay = 64, aw = 175, ah = h - 128;
    const liveHazard = lab8.fault && !lab8.earthed && !lab8.fuseBlown;

    // Metal appliance casing
    ctx.fillStyle = liveHazard ? 'rgba(239, 68, 68, 0.25)' : 'rgba(148, 163, 184, 0.16)';
    ctx.strokeStyle = liveHazard ? '#ef4444' : '#94a3b8'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(ax, ay, aw, ah, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = liveHazard ? '#fca5a5' : '#e2e8f0'; ctx.font = '700 12px Plus Jakarta Sans, sans-serif';
    ctx.fillText(liveHazard ? '⚡ LIVE CASING (230V!)' : 'Metal Appliance Casing', ax + 14, ay + 24);

    // Earth wire (Green/Yellow)
    ctx.strokeStyle = lab8.earthed ? '#22c55e' : 'rgba(100,116,139,0.35)';
    ctx.setLineDash(lab8.earthed ? [8, 6] : [3, 6]); ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ax + 30, ay); ctx.stroke();
    ctx.setLineDash([]);

    // Neutral wire (Blue)
    ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(nx, ny); ctx.lineTo(ax + 50, ay + ah - 36); ctx.stroke();

    // Live wire (Brown) through Fuse box
    const fx = px + pw - 16, fy = ly;
    ctx.strokeStyle = '#b45309'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(fx, fy); ctx.stroke();
    // Fuse cartridge
    ctx.fillStyle = lab8.fuseBlown ? 'rgba(239, 68, 68, 0.35)' : '#1e293b';
    ctx.strokeStyle = lab8.fuseBlown ? '#ef4444' : '#facc15'; ctx.lineWidth = 2;
    ctx.fillRect(fx, fy - 12, 48, 24); ctx.strokeRect(fx, fy - 12, 48, 24);
    ctx.fillStyle = '#fff'; ctx.font = '700 10px JetBrains Mono, monospace';
    ctx.fillText(lab8.fuseBlown ? 'BLOWN' : `${lab8.fuseRating}A`, fx + 8, fy + 4);

    // Live wire continuing to appliance (or touching metal casing on fault!)
    ctx.strokeStyle = lab8.fuseBlown ? 'rgba(180,83,9,0.35)' : '#d97706'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(fx + 48, fy);
    if (lab8.fault) ctx.lineTo(ax, ay + 48); // Touches casing!
    else ctx.lineTo(ax + 50, ay + 64);
    ctx.stroke();

    // Pin badges
    [[ex, ey, 'E', '#22c55e'], [nx, ny, 'N', '#3b82f6'], [lx, ly, 'L', '#d97706']].forEach(([x, y, t, col]) => {
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 14, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = '800 13px JetBrains Mono, monospace'; ctx.textAlign = 'center'; ctx.fillText(t, x, y + 4); ctx.textAlign = 'left';
    });
  }


  // ==================== LAB 9: AC/DC OSCILLOSCOPE & L7 CIRCUIT FAULT CLINIC ====================
  const lab9 = { view: 'scope', wave: 'dc', cells: 2, reversed: false, freq: 0.5, amp: 4.5, fault: 'open' };
  const L9_FAULTS = {
    open: {
      titleZh: '故障 1：开关断开 / 导线缺口（Open Circuit）',
      titleEn: 'Fault 1: Open Switch / Gap in Wire (Open Circuit)',
      whyZh: '❌ 原因：回路存在缺口，没有完整闭合通路，自由电子无法持续流动，电流 I = 0 A，灯泡不亮。',
      whyEn: '❌ Cause: Break/gap means no complete closed loop, so current I = 0 A and the lamp stays OFF.',
      fixZh: '✅ 修正：用直尺画出连续无缺口的直角导线并闭合开关，形成完整闭合回路。',
      fixEn: '✅ Fix: Close the switch and draw continuous straight right-angled wires with zero gaps.'
    },
    voltmeter_series: {
      titleZh: '故障 2：电压表误串联在主干路上（Voltmeter in Series）',
      titleEn: 'Fault 2: Voltmeter Mistakenly Connected in Series',
      whyZh: '❌ 原因：电压表内阻极大，串联接入干路会几乎完全阻断电流，灯泡完全不亮！',
      whyEn: '❌ Cause: A voltmeter has very high resistance — connecting it in series blocks almost all current!',
      fixZh: '✅ 修正：电流表(A)串联在干路，电压表(V)必须【并联（in parallel）】跨接在灯泡两端！',
      fixEn: '✅ Fix: Put the ammeter (A) in series and connect the voltmeter (V) IN PARALLEL across the lamp!'
    },
    diode_reverse: {
      titleZh: '故障 3：半导体二极管/LED 反接（Reverse-Biased Diode）',
      titleEn: 'Fault 3: Diode / LED Connected Backwards',
      whyZh: '❌ 原因：二极管只允许传统电流顺着三角形箭头方向单向通过，反接时相当于断路，电流为 0。',
      whyEn: '❌ Cause: A diode only allows conventional current in its arrow direction; reversed bias blocks current.',
      fixZh: '✅ 修正：将二极管翻转，使其箭头指向与电池正极(+)→负极(−)的传统电流方向一致！',
      fixEn: '✅ Fix: Flip the diode so its arrow points in the same direction as conventional current (+ → −)!'
    },
    cell_reversed: {
      titleZh: '故障 4：两节串联电池正负极反接（Opposing Cells）',
      titleEn: 'Fault 4: Two Series Cells Opposing Each Other',
      whyZh: '❌ 原因：两节相同电池 + 对 +（或 − 对 −）反向串联，电动势相互抵消（1.5 V − 1.5 V = 0 V），灯泡不亮！',
      whyEn: '❌ Cause: Connecting + to + (or − to −) makes their EMFs cancel out (1.5 V − 1.5 V = 0 V)!',
      fixZh: '✅ 修正：将电池按“正接负（+ → − → + → −）”顺向串联，总电压相加为 3.0 V！',
      fixEn: '✅ Fix: Connect cells + to − in series so their EMFs add up (1.5 V + 1.5 V = 3.0 V)!'
    }
  };

  window.setLab9View = function (v) { lab9.view = v; syncLab9UI(); };
  window.setLab9Wave = function (w) { lab9.wave = w; syncLab9UI(); };
  window.toggleLab9Reverse = function () { lab9.reversed = !lab9.reversed; syncLab9UI(); };
  window.setLab9Fault = function (f) { lab9.fault = f; syncLab9UI(); };
  window.updateLab9 = function () {
    const cEl = document.getElementById('l9-cells-slider');
    const fEl = document.getElementById('l9-freq-slider');
    const aEl = document.getElementById('l9-amp-slider');
    if (cEl) lab9.cells = Number(cEl.value);
    if (fEl) lab9.freq = Number(fEl.value);
    if (aEl) lab9.amp = Number(aEl.value);
    syncLab9UI();
  };

  function syncLab9UI() {
    const isScope = lab9.view === 'scope';
    const bSc = document.getElementById('l9-view-scope'), bFl = document.getElementById('l9-view-fault');
    if (bSc) bSc.classList.toggle('active', isScope);
    if (bFl) bFl.classList.toggle('active', !isScope);
    const scBox = document.getElementById('l9-scope-controls'), flBox = document.getElementById('l9-fault-controls');
    if (scBox) scBox.style.display = isScope ? 'block' : 'none';
    if (flBox) flBox.style.display = isScope ? 'none' : 'block';

    const isDc = lab9.wave === 'dc';
    const bDc = document.getElementById('l9-wave-dc'), bAc = document.getElementById('l9-wave-ac');
    if (bDc) bDc.classList.toggle('active', isDc);
    if (bAc) bAc.classList.toggle('active', !isDc);
    const dcBox = document.getElementById('l9-dc-box'), acBox = document.getElementById('l9-ac-box');
    if (dcBox) dcBox.style.display = isDc ? 'block' : 'none';
    if (acBox) acBox.style.display = isDc ? 'none' : 'block';

    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    const dcV = (lab9.reversed ? -1 : 1) * lab9.cells * 1.5;
    setTxt('l9-cells-val', `${lab9.cells} (${dcV > 0 ? '+' : ''}${dcV.toFixed(1)} V)`);
    setTxt('l9-freq-val', `${lab9.freq.toFixed(2)} Hz`);
    setTxt('l9-amp-val', `${lab9.amp.toFixed(1)} V`);

    const revBtn = document.getElementById('l9-rev-btn');
    if (revBtn) revBtn.classList.toggle('active', lab9.reversed);

    if (isDc) {
      setTxt('l9-t-out', '∞ (DC)');
      setTxt('l9-f-out', '0.00 Hz');
      setTxt('l9-elec-out', lang === 'zh'
        ? (lab9.reversed ? '⬅️ 单向恒定反向漂移 (DC)' : '➡️ 单向恒定正向漂移 (DC)')
        : (lab9.reversed ? '⬅️ Steady One-Way Drift (Reversed DC)' : '➡️ Steady One-Way Drift (DC)'));
    } else {
      const T = 1 / lab9.freq;
      setTxt('l9-t-out', `${T.toFixed(2)} s`);
      setTxt('l9-f-out', `${(1 / T).toFixed(2)} Hz`);
      setTxt('l9-elec-out', lang === 'zh' ? '↔️ 导线内原地往复振荡 (AC)' : '↔️ Back-and-Forth Oscillation (AC)');
    }

    ['open', 'voltmeter_series', 'diode_reverse', 'cell_reversed'].forEach((k) => {
      const idMap = { open: 'l9-f-open', voltmeter_series: 'l9-f-vser', diode_reverse: 'l9-f-diode', cell_reversed: 'l9-f-cell' };
      const btn = document.getElementById(idMap[k]);
      if (btn) btn.classList.toggle('active', lab9.fault === k);
    });

    const note = document.getElementById('l9-note');
    if (note) {
      if (isScope) {
        note.textContent = isDc
          ? (lang === 'zh'
              ? `✅ DC 直流示波器：电池提供恒定单向电压（${dcV > 0 ? '+' : ''}${dcV.toFixed(1)} V），波形为水平直线；反接正负极后水平线对称翻至负半轴，电子流向反转！`
              : `✅ DC Trace: Constant one-way voltage (${dcV > 0 ? '+' : ''}${dcV.toFixed(1)} V) gives a flat horizontal line; reversing polarity flips it below 0 V!`)
          : (lang === 'zh'
              ? `✅ AC 交流示波器：周期 T = ${(1 / lab9.freq).toFixed(2)} s（高亮青色区），验证 f = 1 / T = ${lab9.freq.toFixed(2)} Hz；电压正负周期交替，自由电子原地往复振荡！`
              : `✅ AC Trace: Period T = ${(1 / lab9.freq).toFixed(2)} s (highlighted), verifying f = 1 / T = ${lab9.freq.toFixed(2)} Hz; free electrons oscillate back and forth!`);
      } else {
        const fObj = L9_FAULTS[lab9.fault] || L9_FAULTS.open;
        note.textContent = lang === 'zh' ? `${fObj.whyZh} ${fObj.fixZh}` : `${fObj.whyEn} ${fObj.fixEn}`;
      }
    }
  }

  function renderLab9() {
    const res = setupCanvas(document.getElementById('canvas-lab9'));
    if (!res) return;
    const { ctx, w, h } = res;
    ctx.clearRect(0, 0, w, h);

    if (lab9.view === 'scope') {
      // Top 70%: Oscilloscope screen (1 s / div across 6 horizontal divisions = 6 seconds window)
      const sx = 46, sy = 26, sw = w - 68, sh = h - 115;
      const midY = sy + sh / 2;
      const divsX = 6; // 1 s/div
      const divW = sw / divsX;

      ctx.fillStyle = '#04121f';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh, 10); ctx.fill(); ctx.stroke();

      // Grid lines (1 s/div vertical, 3 V/div horizontal)
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
      ctx.lineWidth = 1;
      for (let i = 1; i < divsX; i++) {
        const gx = sx + i * divW;
        ctx.beginPath(); ctx.moveTo(gx, sy); ctx.lineTo(gx, sy + sh); ctx.stroke();
      }
      for (let j = 1; j < 4; j++) {
        const gy = sy + (sh / 4) * j;
        ctx.beginPath(); ctx.moveTo(sx, gy); ctx.lineTo(sx + sw, gy); ctx.stroke();
      }
      // 0 V center axis
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(sx, midY); ctx.lineTo(sx + sw, midY); ctx.stroke();

      ctx.fillStyle = '#94a3b8'; ctx.font = '700 10px JetBrains Mono, monospace';
      ctx.fillText('+6V', 10, sy + 12);
      ctx.fillText(' 0V', 10, midY + 4);
      ctx.fillText('-6V', 10, sy + sh - 4);
      ctx.fillText(lang === 'zh' ? '时间轴: 1.0 s / 大格' : 'Timebase: 1.0 s / div', sx + sw - 132, sy + 14);

      if (lab9.wave === 'dc') {
        const dcV = (lab9.reversed ? -1 : 1) * lab9.cells * 1.5;
        const traceY = midY - (dcV / 6) * (sh / 2 - 12);
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(sx + 2, traceY); ctx.lineTo(sx + sw - 2, traceY); ctx.stroke();
        ctx.fillStyle = '#fde047'; ctx.font = '800 12px JetBrains Mono, monospace';
        ctx.fillText(`DC = ${dcV > 0 ? '+' : ''}${dcV.toFixed(1)} V`, sx + 12, traceY - 8 < sy + 16 ? traceY + 18 : traceY - 8);
      } else {
        const T = 1 / lab9.freq;
        // Highlight one full period T starting at x = sx + divW * 0.5
        const tStart = 0.5;
        const x1 = sx + tStart * divW;
        const x2 = Math.min(sx + sw - 2, sx + (tStart + T) * divW);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
        ctx.fillRect(x1, sy + 2, Math.max(4, x2 - x1), sh - 4);
        ctx.strokeStyle = '#38bdf8';
        ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(x1, sy + 4); ctx.lineTo(x1, sy + sh - 4); ctx.moveTo(x2, sy + 4); ctx.lineTo(x2, sy + sh - 4); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#7dd3fc'; ctx.font = '800 11px JetBrains Mono, monospace';
        ctx.fillText(`T = ${T.toFixed(2)}s (f = ${lab9.freq.toFixed(2)} Hz)`, x1 + 6, sy + sh - 10);

        // Sine wave (scrolling gently)
        const phase = elapsed * 1.4;
        ctx.strokeStyle = '#22c55e';
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let px = 0; px <= sw; px += 2) {
          const tSec = (px / sw) * divsX;
          const v = lab9.amp * Math.sin(2 * Math.PI * lab9.freq * (tSec - tStart) - phase);
          const py = midY - (v / 6) * (sh / 2 - 12);
          if (px === 0) ctx.moveTo(sx + px, py); else ctx.lineTo(sx + px, py);
        }
        ctx.stroke();
      }

      // Bottom strip: Wire showing live electron motion (DC steady drift vs AC oscillation)
      const wy = h - 54, wh = 34;
      ctx.fillStyle = 'rgba(245, 158, 11, 0.15)';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(sx, wy, sw, wh, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fde68a'; ctx.font = '700 11px Plus Jakarta Sans, sans-serif';
      ctx.fillText(lab9.wave === 'dc'
        ? (lang === 'zh' ? '铜导线自由电子：DC 单向稳定漂移' : 'Copper Wire Electrons: DC Steady One-Way Drift')
        : (lang === 'zh' ? '铜导线自由电子：AC 原地左右往复振荡' : 'Copper Wire Electrons: AC Back-and-Forth Oscillation'), sx, wy - 7);

      const nElec = 12;
      for (let i = 0; i < nElec; i++) {
        let ex;
        if (lab9.wave === 'dc') {
          const dir = lab9.reversed ? -1 : 1;
          const speed = lab9.cells * 26;
          let off = ((i / nElec) * (sw - 24) + dir * elapsed * speed) % (sw - 24);
          if (off < 0) off += (sw - 24);
          ex = sx + 12 + off;
        } else {
          const base = sx + 22 + (i / (nElec - 1)) * (sw - 44);
          ex = base + Math.sin(2 * Math.PI * lab9.freq * elapsed) * 16;
        }
        ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(ex, wy + wh / 2, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0f172a'; ctx.font = '800 9px monospace'; ctx.fillText('e⁻', ex - 4.5, wy + wh / 2 + 3);
      }
    } else {
      // L7 Circuit Fault Clinic: Left = Faulty Circuit (Red), Right = Corrected Circuit (Green)
      const fObj = L9_FAULTS[lab9.fault] || L9_FAULTS.open;
      ctx.fillStyle = '#fde047'; ctx.font = '800 13px Plus Jakarta Sans, sans-serif';
      ctx.fillText(lang === 'zh' ? fObj.titleZh : fObj.titleEn, 20, 26);

      const half = (w - 48) / 2;
      const drawBox = (x, y, bw, bh, border, badge) => {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
        ctx.strokeStyle = border; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(x, y, bw, bh, 12); ctx.fill(); ctx.stroke();
        ctx.fillStyle = border; ctx.font = '800 12px Plus Jakarta Sans, sans-serif';
        ctx.fillText(badge, x + 12, y + 22);
      };

      const lx = 16, rx = 32 + half, by = 44, bh = h - 62;
      drawBox(lx, by, half, bh, '#ef4444', lang === 'zh' ? '❌ 错误电路（灯泡不亮）' : '❌ Faulty Circuit (Lamp OFF)');
      drawBox(rx, by, half, bh, '#10b981', lang === 'zh' ? '✅ 正确电路（正常发光）' : '✅ Corrected Circuit (Lamp ON)');

      const drawLoop = (bx, isFixed) => {
        const x1 = bx + 38, x2 = bx + half - 38, y1 = by + 56, y2 = by + bh - 44, mx = (x1 + x2) / 2;
        ctx.strokeStyle = isFixed ? '#38bdf8' : '#94a3b8'; ctx.lineWidth = 3;
        ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);

        // Top cell(s)
        ctx.fillStyle = '#0f172a'; ctx.fillRect(mx - 26, y1 - 14, 52, 28);
        if (lab9.fault === 'cell_reversed' && !isFixed) {
          ctx.fillStyle = '#ef4444'; ctx.font = '800 11px JetBrains Mono, monospace'; ctx.textAlign = 'center';
          ctx.fillText('+│┃  ┃│+', mx, y1 + 4);
        } else {
          ctx.fillStyle = '#fde047'; ctx.font = '800 11px JetBrains Mono, monospace'; ctx.textAlign = 'center';
          ctx.fillText('+│┃─│┃−', mx, y1 + 4);
        }

        // Bottom bulb
        ctx.fillStyle = isFixed ? 'rgba(250, 204, 21, 0.35)' : '#1e293b';
        ctx.strokeStyle = isFixed ? '#facc15' : '#64748b'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(mx, y2, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.font = '700 11px monospace'; ctx.fillText(isFixed ? '💡ON' : 'OFF', mx, y2 + 4);

        // Specific fault component
        if (lab9.fault === 'open' && !isFixed) {
          ctx.fillStyle = '#0f172a'; ctx.fillRect(x1 - 12, (y1 + y2) / 2 - 14, 24, 28);
          ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(x1, (y1 + y2) / 2 + 12); ctx.lineTo(x1 + 16, (y1 + y2) / 2 - 12); ctx.stroke();
          ctx.fillStyle = '#fca5a5'; ctx.fillText('GAP!', x1 + 26, (y1 + y2) / 2 + 4);
        } else if (lab9.fault === 'voltmeter_series') {
          if (!isFixed) {
            ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.arc(x1, (y1 + y2) / 2, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#fca5a5'; ctx.fillText('V', x1, (y1 + y2) / 2 + 4);
          } else {
            // Parallel voltmeter below bulb
            ctx.strokeStyle = '#a78bfa'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(mx - 34, y2); ctx.lineTo(mx - 34, y2 + 28); ctx.lineTo(mx + 34, y2 + 28); ctx.lineTo(mx + 34, y2); ctx.stroke();
            ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#10b981'; ctx.beginPath(); ctx.arc(mx, y2 + 28, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
            ctx.fillStyle = '#6ee7b7'; ctx.fillText('V', mx, y2 + 32);
          }
        } else if (lab9.fault === 'diode_reverse') {
          ctx.fillStyle = isFixed ? '#10b981' : '#ef4444'; ctx.font = '800 13px monospace';
          ctx.fillText(isFixed ? '▶|' : '|◀', x2, (y1 + y2) / 2 + 4);
        }
        ctx.textAlign = 'left';
      };

      drawLoop(lx, false);
      drawLoop(rx, true);
    }
  }

  // ==================== LAB 10: EMF, PD & V = W / Q ENERGY CARRIER LAB ====================
  const lab10 = { probe: 'cell', voltage: 12.0, current: 0.8, timeVal: 25, timeUnit: 's' };
  window.setLab10Probe = function (p) { lab10.probe = p; syncLab10UI(); };
  window.updateLab10 = function () {
    const vEl = document.getElementById('l10-v-slider');
    const iEl = document.getElementById('l10-i-slider');
    const tEl = document.getElementById('l10-t-slider');
    const uEl = document.getElementById('l10-t-unit');
    if (vEl) lab10.voltage = Number(vEl.value);
    if (iEl) lab10.current = Number(iEl.value);
    if (tEl) lab10.timeVal = Number(tEl.value);
    if (uEl) lab10.timeUnit = uEl.value;
    syncLab10UI();
  };

  function syncLab10UI() {
    const tSec = lab10.timeUnit === 'min' ? lab10.timeVal * 60 : lab10.timeVal;
    const Q = lab10.current * tSec;
    const W = lab10.voltage * Q;
    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt('l10-v-val', `${lab10.voltage.toFixed(1)} V`);
    setTxt('l10-i-val', `${lab10.current.toFixed(1)} A`);
    setTxt('l10-t-val', `${lab10.timeVal} ${lab10.timeUnit}` + (lab10.timeUnit === 'min' ? ` (= ${tSec} s)` : ''));
    setTxt('l10-q-out', `${Q.toFixed(1)} C`);
    setTxt('l10-w-out', W >= 1000 ? `${W.toFixed(0)} J (${(W / 1000).toFixed(2)} kJ)` : `${W.toFixed(1)} J`);
    setTxt('l10-jpc-out', `${lab10.voltage.toFixed(1)} J/C`);
    const bCell = document.getElementById('l10-probe-cell'), bBulb = document.getElementById('l10-probe-bulb');
    if (bCell) bCell.classList.toggle('active', lab10.probe === 'cell');
    if (bBulb) bBulb.classList.toggle('active', lab10.probe === 'bulb');
    const note = document.getElementById('l10-note');
    if (note) {
      const convNoteZh = lab10.timeUnit === 'min' ? `（先将 ${lab10.timeVal} min × 60 = ${tSec} s！）` : '';
      const convNoteEn = lab10.timeUnit === 'min' ? ` (converted ${lab10.timeVal} min × 60 = ${tSec} s!)` : '';
      note.textContent = lang === 'zh'
        ? `✅ 两步计算：Step 1: Q = ${lab10.current.toFixed(1)} A × ${tSec} s = ${Q.toFixed(1)} C${convNoteZh} → Step 2: W = V × Q = ${lab10.voltage.toFixed(1)} V × ${Q.toFixed(1)} C = ${W.toFixed(1)} J。电压表必须【并联】接入！`
        : `✅ 2-Step Calc: Step 1: Q = ${lab10.current.toFixed(1)} A × ${tSec} s = ${Q.toFixed(1)} C${convNoteEn} → Step 2: W = V × Q = ${lab10.voltage.toFixed(1)} V × ${Q.toFixed(1)} C = ${W.toFixed(1)} J. Voltmeter is ALWAYS in parallel!`;
    }
  }

  function renderLab10() {
    const res = setupCanvas(document.getElementById('canvas-lab10'));
    if (!res) return;
    const { ctx, w, h } = res;
    ctx.clearRect(0, 0, w, h);

    const lx = 76, rx = w - 76, ty = 78, by = h - 78, mx = (lx + rx) / 2;
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 5;
    ctx.strokeRect(lx, ty, rx - lx, by - ty);

    // Top: Cell (EMF Source)
    ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(mx - 58, ty - 22, 116, 44, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde047'; ctx.font = '800 12px JetBrains Mono, monospace'; ctx.textAlign = 'center';
    ctx.fillText(`EMF = ${lab10.voltage.toFixed(1)} V`, mx, ty - 2);
    ctx.fillStyle = '#fca5a5'; ctx.font = '700 10px Plus Jakarta Sans, sans-serif';
    ctx.fillText(lang === 'zh' ? `+${lab10.voltage.toFixed(1)} J 给每 1 C` : `+${lab10.voltage.toFixed(1)} J per 1 C`, mx, ty + 14);

    // Bottom: Bulb (PD Load)
    const glow = Math.min(1, (lab10.voltage * lab10.current) / 36);
    if (glow > 0.05) {
      const grad = ctx.createRadialGradient(mx, by, 6, mx, by, 54 * glow + 18);
      grad.addColorStop(0, `rgba(250, 204, 21, ${0.75 * glow})`); grad.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(mx, by, 54 * glow + 18, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(mx, by, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fef08a'; ctx.font = '800 11px JetBrains Mono, monospace';
    ctx.fillText('💡PD', mx, by - 1);
    ctx.fillText(`-${lab10.voltage.toFixed(1)}J/C`, mx, by + 13);

    // Parallel Voltmeter (across Cell or across Bulb)
    const vy = lab10.probe === 'cell' ? ty - 48 : by + 48;
    const anchorY = lab10.probe === 'cell' ? ty : by;
    ctx.strokeStyle = '#a78bfa'; ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(mx - 76, anchorY); ctx.lineTo(mx - 76, vy);
    ctx.lineTo(mx + 76, vy); ctx.lineTo(mx + 76, anchorY);
    ctx.stroke();
    ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#a78bfa'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(mx, vy, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ddd6fe'; ctx.font = '800 11px JetBrains Mono, monospace';
    ctx.fillText(`V:${lab10.voltage.toFixed(1)}`, mx, vy + 4);

    // Moving 1C charge packets: Full gold energy on right wire (Cell -> Bulb), empty blue on left return wire (Bulb -> Cell)
    const W = rx - lx, H = by - ty, perim = 2 * (W + H);
    const speed = Math.min(180, 32 + lab10.current * 28);
    for (let i = 0; i < 10; i++) {
      const s = ((i / 10) * perim + elapsed * speed) % perim;
      let px, py, energized;
      if (s < W) { px = lx + s; py = ty; energized = px > mx; }
      else if (s < W + H) { px = rx; py = ty + (s - W); energized = true; }
      else if (s < 2 * W + H) { px = rx - (s - W - H); py = by; energized = px > mx; }
      else { px = lx; py = by - (s - 2 * W - H); energized = false; }
      if (Math.abs(py - ty) < 16 && Math.abs(px - mx) < 62) continue;
      if (Math.abs(py - by) < 16 && Math.abs(px - mx) < 28) continue;
      ctx.fillStyle = energized ? '#facc15' : '#38bdf8';
      ctx.beginPath(); ctx.arc(px, py, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f172a'; ctx.font = '800 9px monospace';
      ctx.fillText('1C', px, py + 3);
    }

    // Side labels
    ctx.fillStyle = '#fde047'; ctx.font = '700 11px Plus Jakarta Sans, sans-serif';
    ctx.fillText(lang === 'zh' ? '满载能量 (J/C)' : 'High Energy (J/C)', rx - 14, (ty + by) / 2);
    ctx.fillStyle = '#7dd3fc';
    ctx.fillText(lang === 'zh' ? '释放后回流' : 'Return (0 J/C)', lx + 14, (ty + by) / 2);
    ctx.textAlign = 'left';
  }

  // ==================== LAB 11: ELECTRICAL POWER (P = IV) & kWh BILL METER ====================
  const L11_PRESETS = {
    kettle: { nameZh: '电水壶 Kettle', nameEn: 'Electric Kettle', watts: 2000, volts: 220, timeVal: 0.5, timeUnit: 'h' },
    toaster: { nameZh: '烤面包机 Toaster', nameEn: 'Toaster', watts: 550, volts: 220, timeVal: 0.5, timeUnit: 'h' },
    tv: { nameZh: '电视 Television', nameEn: 'Television', watts: 110, volts: 220, timeVal: 4.0, timeUnit: 'h' },
    heater: { nameZh: '英国取暖器 UK Heater', nameEn: 'UK Radiator Heater', watts: 3400, volts: 240, timeVal: 2.0, timeUnit: 'h' },
    custom: { nameZh: '自定义电器 Custom', nameEn: 'Custom Appliance', watts: 1200, volts: 220, timeVal: 1.0, timeUnit: 'h' }
  };
  const lab11 = {
    preset: 'kettle',
    inputMode: 'p', // 'p' | 'vi'
    watts: 2000,
    pUnit: 'W',
    volts: 220,
    amps: 2000 / 220,
    timeVal: 0.5,
    timeUnit: 'h',
    rate: 0.10,
    meterBase: 1428.50
  };

  window.setLab11Preset = function (key) {
    const p = L11_PRESETS[key] || L11_PRESETS.custom;
    lab11.preset = key;
    lab11.watts = p.watts;
    lab11.volts = p.volts;
    lab11.amps = Number((p.watts / p.volts).toFixed(1));
    lab11.timeVal = p.timeVal;
    lab11.timeUnit = p.timeUnit;
    const pSlider = document.getElementById('l11-p-slider');
    const vSlider = document.getElementById('l11-v-slider');
    const iSlider = document.getElementById('l11-i-slider');
    const tSlider = document.getElementById('l11-t-slider');
    const tUnit = document.getElementById('l11-t-unit');
    if (pSlider) pSlider.value = lab11.watts;
    if (vSlider) vSlider.value = lab11.volts;
    if (iSlider) iSlider.value = Math.min(16, Math.max(0.1, lab11.amps));
    if (tUnit) tUnit.value = lab11.timeUnit;
    if (tSlider) {
      tSlider.min = lab11.timeUnit === 'min' ? '5' : '0.5';
      tSlider.max = lab11.timeUnit === 'min' ? '180' : '24';
      tSlider.step = lab11.timeUnit === 'min' ? '5' : '0.5';
      tSlider.value = lab11.timeVal;
    }
    syncLab11UI();
  };

  window.setLab11InputMode = function (mode) {
    lab11.inputMode = mode;
    syncLab11UI();
  };

  window.updateLab11 = function () {
    const pSlider = document.getElementById('l11-p-slider');
    const pUnitEl = document.getElementById('l11-p-unit');
    const vSlider = document.getElementById('l11-v-slider');
    const iSlider = document.getElementById('l11-i-slider');
    const tSlider = document.getElementById('l11-t-slider');
    const tUnitEl = document.getElementById('l11-t-unit');
    const rSlider = document.getElementById('l11-rate-slider');

    if (pUnitEl) lab11.pUnit = pUnitEl.value;
    if (tUnitEl && tUnitEl.value !== lab11.timeUnit) {
      lab11.timeUnit = tUnitEl.value;
      if (tSlider) {
        if (lab11.timeUnit === 'min') {
          tSlider.min = '5'; tSlider.max = '180'; tSlider.step = '5';
          tSlider.value = String(Math.min(180, Math.max(5, Math.round(lab11.timeVal * 60 / 5) * 5)));
        } else {
          tSlider.min = '0.5'; tSlider.max = '24'; tSlider.step = '0.5';
          tSlider.value = String(Math.min(24, Math.max(0.5, Math.round((lab11.timeVal / 60) * 2) / 2)));
        }
      }
    }
    if (lab11.inputMode === 'p') {
      if (pSlider) lab11.watts = Number(pSlider.value);
      lab11.amps = lab11.watts / Math.max(1, lab11.volts);
      if (iSlider) iSlider.value = Math.min(16, Math.max(0.1, Number(lab11.amps.toFixed(1))));
    } else {
      if (vSlider) lab11.volts = Number(vSlider.value);
      if (iSlider) lab11.amps = Number(iSlider.value);
      lab11.watts = lab11.volts * lab11.amps;
      if (pSlider) pSlider.value = Math.min(4000, Math.max(50, Math.round(lab11.watts / 50) * 50));
    }
    if (tSlider) lab11.timeVal = Number(tSlider.value);
    if (rSlider) lab11.rate = Number(rSlider.value);
    syncLab11UI();
  };

  function calcLab11() {
    const powerW = lab11.watts;
    const powerKW = powerW / 1000;
    const timeH = lab11.timeUnit === 'min' ? lab11.timeVal / 60 : lab11.timeVal;
    const timeS = lab11.timeUnit === 'min' ? lab11.timeVal * 60 : lab11.timeVal * 3600;
    const kwh = powerKW * timeH;
    const joules = powerW * timeS;
    const cost = kwh * lab11.rate;
    const amps = powerW / Math.max(1, lab11.volts);
    return { powerW, powerKW, timeH, timeS, kwh, joules, cost, amps };
  }

  function syncLab11UI() {
    const c = calcLab11();
    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    const isP = lab11.inputMode === 'p';
    const pBox = document.getElementById('l11-p-box'), viBox = document.getElementById('l11-vi-box');
    if (pBox) pBox.style.display = isP ? 'block' : 'none';
    if (viBox) viBox.style.display = isP ? 'none' : 'block';
    const bP = document.getElementById('l11-mode-p'), bVI = document.getElementById('l11-mode-vi');
    if (bP) bP.classList.toggle('active', isP);
    if (bVI) bVI.classList.toggle('active', !isP);

    ['kettle', 'toaster', 'tv', 'heater', 'custom'].forEach((k) => {
      const btn = document.getElementById(`l11-pre-${k}`);
      if (btn) btn.classList.toggle('active', lab11.preset === k);
    });

    setTxt('l11-p-val', lab11.pUnit === 'kW'
      ? `${c.powerKW.toFixed(2)} kW (= ${Math.round(c.powerW)} W)`
      : `${Math.round(c.powerW)} W (= ${c.powerKW.toFixed(2)} kW)`);
    setTxt('l11-v-val', `${Math.round(lab11.volts)} V`);
    setTxt('l11-i-val', `${c.amps.toFixed(2)} A`);
    setTxt('l11-t-val', lab11.timeUnit === 'min'
      ? `${lab11.timeVal} min (= ${c.timeH.toFixed(2)} h / ${Math.round(c.timeS)} s)`
      : `${lab11.timeVal.toFixed(1)} h (= ${Math.round(c.timeS)} s)`);
    setTxt('l11-rate-val', `${lab11.rate.toFixed(2)} RMB/kWh`);

    setTxt('l11-p-out', `${Math.round(c.powerW)} W / ${c.powerKW.toFixed(2)} kW`);
    setTxt('l11-kwh-out', `${c.kwh.toFixed(3)} kWh`);
    setTxt('l11-j-out', c.joules >= 1e6 ? `${(c.joules / 1e6).toFixed(2)}×10⁶ J` : `${Math.round(c.joules).toLocaleString()} J`);
    setTxt('l11-cost-out', `${c.cost.toFixed(2)} RMB`);

    const note = document.getElementById('l11-note');
    if (note) {
      note.textContent = lang === 'zh'
        ? `✅ 分步计算：① P = ${Math.round(lab11.volts)} V × ${c.amps.toFixed(2)} A = ${Math.round(c.powerW)} W = ${c.powerKW.toFixed(2)} kW；② E = ${c.powerKW.toFixed(2)} kW × ${c.timeH.toFixed(2)} h = ${c.kwh.toFixed(3)} kWh（等价于 ${Math.round(c.joules).toLocaleString()} J，焦耳数值过大，故家用账单统一用 kWh！）；③ 电费 = ${c.kwh.toFixed(3)} × ${lab11.rate.toFixed(2)} = ${c.cost.toFixed(2)} RMB。`
        : `✅ Step-by-Step: (1) P = ${Math.round(lab11.volts)} V × ${c.amps.toFixed(2)} A = ${Math.round(c.powerW)} W = ${c.powerKW.toFixed(2)} kW; (2) E = ${c.powerKW.toFixed(2)} kW × ${c.timeH.toFixed(2)} h = ${c.kwh.toFixed(3)} kWh (= ${Math.round(c.joules).toLocaleString()} J — Joules are too small for bills!); (3) Cost = ${c.kwh.toFixed(3)} × ${lab11.rate.toFixed(2)} = ${c.cost.toFixed(2)} RMB.`;
    }
  }

  function renderLab11() {
    const res = setupCanvas(document.getElementById('canvas-lab11'));
    if (!res) return;
    const { ctx, w, h } = res;
    ctx.clearRect(0, 0, w, h);

    const c = calcLab11();
    const presetObj = L11_PRESETS[lab11.preset] || L11_PRESETS.custom;

    // Digital Household Electricity Meter Casing
    const mx = 28, my = 24, mw = w - 56, mh = h - 48;
    ctx.fillStyle = '#0b1526';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(mx, my, mw, mh, 16); ctx.fill(); ctx.stroke();

    // Meter Header
    ctx.fillStyle = '#fde047'; ctx.font = '800 13px Plus Jakarta Sans, sans-serif';
    ctx.fillText(lang === 'zh' ? '⚡ 家用数字电子电表 (SMART kWh METER)' : '⚡ HOUSEHOLD DIGITAL kWh METER', mx + 18, my + 28);
    ctx.fillStyle = '#38bdf8'; ctx.font = '700 12px JetBrains Mono, monospace'; ctx.textAlign = 'right';
    ctx.fillText(`${lang === 'zh' ? presetObj.nameZh : presetObj.nameEn}`, mx + mw - 18, my + 28);
    ctx.textAlign = 'left';

    // LCD Odometer Display (live scrolling kWh counter proportional to powerKW)
    const lcdX = mx + 20, lcdY = my + 44, lcdW = mw - 40, lcdH = 74;
    ctx.fillStyle = '#052e16';
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(lcdX, lcdY, lcdW, lcdH, 10); ctx.fill(); ctx.stroke();

    const liveKwh = lab11.meterBase + ((elapsed * c.powerKW * 0.12) % 100);
    const digits = liveKwh.toFixed(2).padStart(7, '0');
    ctx.fillStyle = '#86efac'; ctx.font = '800 32px JetBrains Mono, monospace';
    ctx.fillText(`${digits} kWh`, lcdX + 18, lcdY + 46);
    ctx.fillStyle = '#4ade80'; ctx.font = '700 11px JetBrains Mono, monospace';
    ctx.fillText(lang === 'zh' ? `本次计费增量: +${c.kwh.toFixed(3)} kWh  |  实时脉冲 LED` : `Session Usage: +${c.kwh.toFixed(3)} kWh  |  Pulse LED`, lcdX + 18, lcdY + 65);

    // Blinking red impulse LED (faster at higher wattage)
    const blinkFreq = Math.max(0.8, c.powerKW * 2.2);
    const ledOn = Math.sin(elapsed * Math.PI * 2 * blinkFreq) > 0.25;
    ctx.fillStyle = ledOn ? '#ef4444' : '#450a0a';
    ctx.beginPath(); ctx.arc(lcdX + lcdW - 26, lcdY + 34, 8, 0, Math.PI * 2); ctx.fill();
    if (ledOn) {
      ctx.fillStyle = 'rgba(239, 68, 68, 0.35)';
      ctx.beginPath(); ctx.arc(lcdX + lcdW - 26, lcdY + 34, 15, 0, Math.PI * 2); ctx.fill();
    }

    // Power Load Bar (0 to 4000 W)
    const barX = mx + 20, barY = lcdY + lcdH + 28, barW = mw - 40, barH = 22;
    ctx.fillStyle = '#cbd5e1'; ctx.font = '700 12px Plus Jakarta Sans, sans-serif';
    ctx.fillText(lang === 'zh' ? `实时功率负载: ${Math.round(c.powerW)} W (${c.powerKW.toFixed(2)} kW) · ${Math.round(lab11.volts)} V × ${c.amps.toFixed(2)} A` : `Live Power Load: ${Math.round(c.powerW)} W (${c.powerKW.toFixed(2)} kW) · ${Math.round(lab11.volts)} V × ${c.amps.toFixed(2)} A`, barX, barY - 8);
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.roundRect(barX, barY, barW, barH, 8); ctx.fill();
    const fillRatio = Math.min(1, c.powerW / 4000);
    const barColor = fillRatio > 0.7 ? '#ef4444' : (fillRatio > 0.35 ? '#f59e0b' : '#10b981');
    ctx.fillStyle = barColor;
    ctx.beginPath(); ctx.roundRect(barX, barY, Math.max(10, barW * fillRatio), barH, 8); ctx.fill();

    // Bottom Comparison Cards: kWh vs Joules & Bill
    const cardY = barY + barH + 22, cardH = mh - (cardY - my) - 18, halfW = (barW - 14) / 2;
    ctx.fillStyle = 'rgba(56, 189, 248, 0.12)'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(barX, cardY, halfW, cardH, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#7dd3fc'; ctx.font = '700 11px Plus Jakarta Sans, sans-serif';
    ctx.fillText(lang === 'zh' ? '为何不用焦耳计费？(1 kWh = 3.6×10⁶ J)' : 'Why kWh instead of Joules?', barX + 12, cardY + 20);
    ctx.fillStyle = '#fff'; ctx.font = '800 13px JetBrains Mono, monospace';
    ctx.fillText(`${c.kwh.toFixed(3)} kWh`, barX + 12, cardY + 42);
    ctx.fillStyle = '#94a3b8'; ctx.font = '700 11px JetBrains Mono, monospace';
    ctx.fillText(`= ${Math.round(c.joules).toLocaleString()} J`, barX + 12, cardY + 60);

    const rCardX = barX + halfW + 14;
    ctx.fillStyle = 'rgba(250, 204, 21, 0.12)'; ctx.strokeStyle = '#facc15'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(rCardX, cardY, halfW, cardH, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fde047'; ctx.font = '700 11px Plus Jakarta Sans, sans-serif';
    ctx.fillText(lang === 'zh' ? `账单电费 (@ ${lab11.rate.toFixed(2)} RMB/kWh)` : `Electricity Bill (@ ${lab11.rate.toFixed(2)} RMB/kWh)`, rCardX + 12, cardY + 20);
    ctx.fillStyle = '#fef08a'; ctx.font = '800 18px JetBrains Mono, monospace';
    ctx.fillText(`¥ ${c.cost.toFixed(2)} RMB`, rCardX + 12, cardY + 48);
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
    else if (activeLab === 'lab5') renderLab5();
    else if (activeLab === 'lab6') renderLab6();
    else if (activeLab === 'lab7') renderLab7();
    else if (activeLab === 'lab8') renderLab8();
    else if (activeLab === 'lab9') renderLab9();
    else if (activeLab === 'lab10') renderLab10();
    else if (activeLab === 'lab11') renderLab11();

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
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    applyLang();
  };

  function applyLang() {
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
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
    syncLab5UI();
    syncLab6UI();
    syncLab7UI();
    syncLab8UI();
    syncLab9UI();
    syncLab10UI();
    syncLab11UI();
  }

  window.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const embedParam = params.get('embed');
    const labParam = params.get('lab');
    const langParam = params.get('lang');
    if (embedParam === '1' || embedParam === 'true') {
      document.body.classList.add('embed-mode');
    }
    if (langParam === 'en' || langParam === 'zh') {
      lang = langParam;
    }
    bindLab3Pointer();
    if (labParam) {
      const normalized = /^lab(?:[1-9]|1[01])$/.test(labParam)
        ? labParam
        : (/^(?:[1-9]|1[01])$/.test(labParam) ? `lab${labParam}` : null);
      if (normalized) {
        activeLab = normalized;
        document.querySelectorAll('.lab-tab').forEach((b) => b.classList.toggle('active', b.dataset.lab === normalized));
        document.querySelectorAll('.lab-panel').forEach((p) => p.classList.toggle('active', p.id === normalized));
      }
    }
    applyLang();
    startAnimation();
  });

  window.addEventListener('message', (e) => {
    if (e.data && e.data.type === 'sky-elec-lang' && (e.data.lang === 'zh' || e.data.lang === 'en')) {
      lang = e.data.lang;
      applyLang();
    }
  });
})();
