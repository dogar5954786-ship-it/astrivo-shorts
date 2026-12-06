// "What If Earth Left the Solar System?"  Flat-style scene, built on the moon-closer pattern (PIPELINE.md section 4).
// Scenes: A Sun + Earth, a rogue planet flings Earth away, the Sun shrinks to a dot (seg 1-2, cold open = the fling)
//         B Earth freezes, temperature counter, the air snows down (seg 3-6, key hit on "snow")
//         | sweep | C under the ice: liquid ocean, hot vents, glowing life (seg 7-8)
//         | sweep | D billions of frozen rogue planets drifting (seg 9)
(function () {
  const { TAU, cl, lerp, seg, eo, eio, back, C, PL, rr, glow, spark, ball, arrow, line, text, pill, flare, burst,
    sky, planet, earth, sun, badge, trail, shake, speedLines } = FLAT;
  let TL = null, COLD = false;

  function init(T) {
    const s = T.s, w = (q, i) => T.word(q, i);
    TL = {
      s1: s(1), rogue: w('rogue', 1), past: w('past', 1), grav: w('gravity', 1), fling: w('flings', 1), deep1: w('deep', 1),
      s2: s(2), shrink: w('shrinks', 2), dot: w('dot', 2), dark: w('dark', 2),
      s3: s(3), week: w('week', 3), freezing: w('freezing', 3),
      oceans: w('oceans', 4), ice: w('ice', 4), dies: w('dies', 4),
      year: w('year', 5), n73: w('73', 5),
      air: w('air', 6), freezes: w('freezes', 6), snow: w('snow', 6),
      sw1: [s(7) + 0.1, s(7) + 0.8], s7: s(7), under: w('ice', 7), liquid: w('liquid', 7), heat: w('heat', 7),
      life: w('life', 8), vents: w('vents', 8), darkness: w('darkness', 8),
      sw2: [s(9) - 0.3, s(9) + 0.45], s9: s(9), billions: w('billions', 9), rogue9: w('rogue', 9), drifting: w('drifting', 9), now: w('now', 9),
      D: T.D,
    };
  }

  // ================= SCENE A: the fling =================
  const SUN0 = [360, 520], ORX = 250, ORY = 120;
  function earthA(t) {   // Earth position + radius in scene A
    const a = Math.PI * 0.42 + (t - TL.s1) * 0.12;
    const ox = SUN0[0] + Math.cos(a) * ORX, oy = SUN0[1] + Math.sin(a) * ORY;
    const f = eio(seg(t, TL.fling, TL.s2 + 0.6));
    const k = seg(t, TL.fling, TL.fling + 0.5);
    // a little kick toward the lower right first, then the camera catches it in the middle
    const kx = Math.sin(k * Math.PI) * 60, ky = Math.sin(k * Math.PI) * 40;
    return [lerp(ox, 360, f) + kx, lerp(oy, 800, f) + ky, lerp(46, 150, f)];
  }
  function rogueA(t) {   // the rogue planet: in from the lower right, closest pass at "flings", out to the left
    if (t < TL.fling) { const u = eo(seg(t, TL.s1 - 0.4, TL.fling)); return [lerp(980, 575, u), lerp(1280, 760, u), 92]; }
    const u = H.ease.in ? H.ease.in(seg(t, TL.fling, TL.fling + 1.3)) : seg(t, TL.fling, TL.fling + 1.3) ** 2;
    return [lerp(575, -320, u), lerp(760, 600, u), 92];
  }
  function exA(x, W, H_, t) {
    const f = eio(seg(t, TL.fling, TL.s2 + 0.6));
    const sh = shake(t, TL.fling, 12);
    x.save(); x.translate(sh, sh * 0.5);
    sky(x, W, H_, t, { z: 1 + 0.25 * f + 0.03 * t, x: t * 10, y: -f * 260 });
    // the sky goes dark
    const dk = eio(seg(t, TL.dark - 0.2, TL.dark + 0.6));
    x.fillStyle = H.rgba('#02020c', 0.6 * dk); x.fillRect(0, 0, W, H_);
    // the Sun: big and bright, then shrinks to a dot far above
    const sk = eio(seg(t, TL.fling, TL.dot + 0.2));
    const sr = lerp(105, 7, sk), sx = SUN0[0], sy = lerp(SUN0[1], 175, sk);
    // orbit (dotted)
    const oa = 1 - seg(t, TL.fling, TL.fling + 0.6);
    if (oa > 0) {
      x.save(); x.globalAlpha *= 0.55 * oa; x.strokeStyle = '#9fd8ff'; x.lineWidth = 5; x.lineCap = 'round'; x.setLineDash([0.01, 16]);
      x.beginPath(); x.ellipse(SUN0[0], SUN0[1], ORX, ORY, 0, 0, TAU); x.stroke(); x.setLineDash([]); x.restore();
    }
    if (sr > 10) sun(x, sx, sy, sr, t, { k: 1 - 0.4 * dk });
    else { glow(x, sx, sy, 40, '#ffd23f', 0.6 * (1 - 0.3 * dk)); spark(x, sx, sy, 16 + 3 * Math.sin(t * 4), '#fff6d0', 1); }
    // the rogue planet
    const [rx, ry, rR] = rogueA(t);
    if (rx > -400) { glow(x, rx, ry, rR * 2, '#ff5fa8', 0.3); planet(x, rx, ry, rR, PL.magenta); }
    // Earth
    const [ex, ey, er] = earthA(t);
    const fk = seg(t, TL.fling, TL.fling + 1.2);
    if (fk > 0 && fk < 1) trail(x, ex, ey - er * 0.2, -Math.PI / 2 - 0.3, 260 * Math.sin(fk * Math.PI), er * 1.4, '#7fdcff', 0.7);
    earth(x, ex, ey, er, { spin: t * 0.3, t, glowA: 0.3 * (1 - 0.5 * dk) });
    // night shading as the Sun fades
    if (dk > 0) { x.save(); x.beginPath(); x.arc(ex, ey, er, 0, TAU); x.clip(); x.fillStyle = H.rgba('#05061e', 0.45 * dk); x.fillRect(ex - er, ey - er, er * 2, er * 2); x.restore(); }
    // gravity pull arrow at the close pass
    const ga = eio(seg(t, TL.grav - 0.1, TL.grav + 0.3)) * (1 - seg(t, TL.fling + 0.2, TL.fling + 0.5));
    if (ga > 0 && !COLD) arrow(x, line([rx - 20, ry - 30], [ex + er + 16, ey + 10]), ga, C.pink, 8, { dots: true });
    x.restore();
    speedLines(x, W, H_, 0.5 * Math.max(0, 1 - Math.abs(t - TL.fling - 0.35) / 0.5), t);
    // labels
    if (!COLD) {
      pill(x, Math.min(560, rx), ry - rR - 50, 'rogue planet', 32, { s: back(seg(t, TL.rogue, TL.rogue + 0.3)) * (1 - seg(t, TL.fling, TL.fling + 0.25)), bg: C.pink, fg: '#ffffff', ptr: true });
      pill(x, SUN0[0], SUN0[1] - 150, 'the Sun', 30, { s: back(seg(t, TL.s1 - 0.2, TL.s1 + 0.1)) * (1 - seg(t, TL.fling - 0.2, TL.fling)), bg: C.yellow });
      pill(x, sx, sy + 62, 'the Sun', 30, { s: back(seg(t, TL.dot, TL.dot + 0.3)), bg: C.yellow, ptr: 'up' });
      const dd = back(seg(t, TL.deep1, TL.deep1 + 0.3), 1.6) * (1 - seg(t, TL.s2 + 0.2, TL.s2 + 0.5));
      if (dd > 0) { x.save(); x.translate(W / 2, 470); x.scale(dd, dd); text(x, 'into deep space', 0, 0, 56, '#ffffff'); x.restore(); }
      const dkT = back(seg(t, TL.dark, TL.dark + 0.35), 1.6);
      if (dkT > 0) { x.save(); x.translate(W / 2, 420); x.scale(dkT, dkT); text(x, 'no more daylight', 0, 0, 50, '#bfe9ff'); x.restore(); }
    }
  }

  // ================= SCENE B: Earth freezes =================
  // temperature keyframes: [time, value]
  function temp(t) {
    const K = [[TL.s3, 15], [TL.freezing, -18], [TL.year, -18], [TL.n73, -73], [TL.freezes, -73], [TL.snow - 0.35, -150]];
    if (t <= K[0][0]) return 15;
    for (let i = 1; i < K.length; i++) if (t < K[i][0]) return lerp(K[i - 1][1], K[i][1], eio(seg(t, K[i - 1][0], K[i][0])));
    return -200;
  }
  let FLAKES = null;
  function flakes() {
    if (FLAKES) return FLAKES;
    const r = H.rng(321); FLAKES = [];
    for (let i = 0; i < 70; i++) FLAKES.push({ a: r.range(0, TAU), d: r.range(1.12, 1.6), sp: r.range(0.7, 1.3), s: r.range(5, 11), ph: r.range(0, 1) });
    return FLAKES;
  }
  function exB(x, W, H_, t) {
    const zin = eio(seg(t, TL.s3 - 0.2, TL.s3 + 0.8));
    const sh = shake(t, TL.snow, 14, 0.6);
    x.save(); x.translate(sh, sh * 0.5);
    sky(x, W, H_, t, { z: 1.25 + 0.03 * t, x: t * 10, y: -260 - (t - TL.s3) * 8 });
    x.fillStyle = 'rgba(2,2,12,0.6)'; x.fillRect(0, 0, W, H_);
    // the Sun: still a far dot
    glow(x, 360, lerp(175, 120, zin), 30, '#ffd23f', 0.4); spark(x, 360, lerp(175, 120, zin), 11, '#fff6d0', 0.9);
    const EX = 360, EY = lerp(800, 640, zin) + Math.sin(t * 0.8) * 5, ER = lerp(150, 215, zin);
    const fr = eio(seg(t, TL.week - 0.2, TL.dies)), fr2 = eio(seg(t, TL.year, TL.n73 + 0.4));
    const ice = Math.min(1, 0.45 * fr + 0.55 * fr2);
    // atmosphere: a soft blue ring that turns to snow
    const atmA = 1 - seg(t, TL.freezes, TL.snow + 0.3);
    const airHi = Math.max(0, 1 - Math.abs(t - TL.air - 0.2) / 0.6);
    glow(x, EX, EY, ER * 1.45, '#7fdcff', 0.28 * atmA + 0.35 * airHi);
    x.save(); x.strokeStyle = H.rgba('#9ff3ff', (0.35 + 0.5 * airHi) * atmA); x.lineWidth = 14; x.beginPath(); x.arc(EX, EY, ER * 1.1, 0, TAU); x.stroke(); x.restore();
    earth(x, EX, EY, ER, { spin: t * 0.2, t, glowA: 0.18 });
    // ice spreads: polar caps grow, then a frosty layer covers everything
    x.save(); x.beginPath(); x.arc(EX, EY, ER, 0, TAU); x.clip();
    const cap = ER * lerp(0.25, 1.1, ice);
    for (const sd of [-1, 1]) {
      const g = x.createRadialGradient(EX, EY + sd * ER, 0, EX, EY + sd * ER, cap * 1.2);
      g.addColorStop(0, 'rgba(255,255,255,0.95)'); g.addColorStop(0.7, 'rgba(220,240,255,0.85)'); g.addColorStop(1, 'rgba(200,230,255,0)');
      x.fillStyle = g; x.beginPath(); x.arc(EX, EY + sd * ER, cap * 1.2, 0, TAU); x.fill();
    }
    x.fillStyle = H.rgba('#e6f4ff', 0.55 * ice); x.fillRect(EX - ER, EY - ER, ER * 2, ER * 2);
    // frost cracks
    if (ice > 0.4) {
      const q = H.rng(51); x.strokeStyle = H.rgba('#9fc8ff', 0.7 * seg(ice, 0.4, 1)); x.lineWidth = 3; x.lineCap = 'round';
      for (let i = 0; i < 9; i++) { let px = EX + q.range(-0.8, 0.8) * ER, py = EY + q.range(-0.8, 0.8) * ER, a = q.range(0, TAU); x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 3; k++) { a += q.range(-0.8, 0.8); px += Math.cos(a) * 30; py += Math.sin(a) * 30; x.lineTo(px, py); } x.stroke(); }
    }
    x.restore();
    // the snow: flakes fall in from the air ring onto the ice
    const sn = seg(t, TL.freezes - 0.1, TL.freezes + 0.5);
    if (sn > 0) {
      for (const p of flakes()) {
        const u = ((t - TL.freezes) * 0.35 * p.sp + p.ph) % 1, d = lerp(p.d, 1.0, u) * ER, a = p.a + Math.sin(t + p.ph * 6) * 0.05;
        spark(x, EX + Math.cos(a) * d, EY + Math.sin(a) * d, p.s, '#ffffff', sn * Math.sin(u * Math.PI));
      }
    }
    // dead surface badge
    badge(x, EX + ER * 0.72, EY - ER * 0.72, 34, false, back(seg(t, TL.dies, TL.dies + 0.3), 1.8));
    pill(x, EX + ER * 0.72, EY - ER * 0.72 - 66, 'surface life', 28, { s: back(seg(t, TL.dies + 0.1, TL.dies + 0.4)) * (1 - seg(t, TL.year - 0.2, TL.year)), bg: '#ffffff' });
    pill(x, EX - ER * 0.55, EY + ER * 0.2, 'frozen oceans', 28, { s: back(seg(t, TL.ice, TL.ice + 0.3)) * (1 - seg(t, TL.dies + 0.6, TL.dies + 0.9)), bg: C.cyan });
    pill(x, EX - ER * 0.9, EY - ER * 0.95, 'the air', 30, { s: back(seg(t, TL.air, TL.air + 0.3)) * (1 - seg(t, TL.snow - 0.3, TL.snow)), bg: '#9ff3ff', ptr: true });
    x.restore();

    // temperature counter (top)
    const v = Math.round(temp(t)), key = t >= TL.snow - 0.35;
    const pop = (tt) => (t > tt ? 1 + 0.2 * Math.sin(seg(t, tt, tt + 0.35) * Math.PI) : 1);
    const ci = back(seg(t, TL.s3 - 0.1, TL.s3 + 0.25), 1.6) * pop(TL.freezing) * pop(TL.n73);
    if (!key && ci > 0) {
      x.save(); x.translate(W / 2, 205); x.scale(ci, ci);
      text(x, (v > 0 ? '+' : '') + v + '°C', 0, 0, 96, v < 0 ? '#9ff3ff' : '#ffffff'); x.restore();
      if (t > TL.n73) burst(x, W / 2, 205, (t - TL.n73) * 1.1, 73, 240);
      if (t > TL.freezing) burst(x, W / 2, 205, (t - TL.freezing) * 1.1, 18, 200);
    }
    // little time pill under the counter
    const wk = back(seg(t, TL.week, TL.week + 0.3)) * (1 - seg(t, TL.year - 0.25, TL.year));
    pill(x, W / 2, 305, 'after 1 week', 30, { s: wk, bg: '#ffffff' });
    const yr = back(seg(t, TL.year, TL.year + 0.3)) * (1 - seg(t, TL.air - 0.25, TL.air));
    pill(x, W / 2, 305, 'after 1 year', 30, { s: yr, bg: C.yellow });
    // KEY HIT: the air snows down, -200 °C
    if (key) {
      const hk = t < TL.snow ? 0 : Math.max(0, 1 - Math.abs(t - TL.snow - 0.15) / 0.8);
      flare(x, W / 2, 200, hk * 0.8, t);
      bigNumber(x, '-200°C', W / 2, 190, 120, t, TL.snow, { seed: 200, spread: 320 });
      const ws = back(seg(t, TL.snow + 0.25, TL.snow + 0.55));
      x.save(); x.translate(W / 2, 290); x.scale(ws, ws); text(x, 'the AIR snows down', 0, 0, 48, '#ffffff'); x.restore();
    }
    const fl = Math.max(0, 1 - Math.abs(t - (TL.snow + 0.05)) / 0.25);
    if (fl > 0) { x.fillStyle = H.rgba('#e8f6ff', 0.35 * fl); x.fillRect(0, 0, W, H_); }
  }
  const bigNumber = FLAT.bigNumber;

  // ================= SCENE C: under the ice =================
  const VENTS = [[190, 905, 1.0], [520, 925, 0.8]];
  let CRIT = null;
  function critters() {
    if (CRIT) return CRIT;
    const r = H.rng(909); CRIT = [];
    for (let i = 0; i < 7; i++) CRIT.push({ x: r.range(110, 600), y: r.range(560, 840), r: r.range(14, 26), ph: r.range(0, TAU), c: r.pick([['#d6fff6', '#38e08e', '#127a5a'], ['#ffe0f4', '#ff5fa8', '#7a1f5f'], ['#e0f6ff', '#56e8ff', '#1d64b0']]), d: i * 0.12 });
    return CRIT;
  }
  function exC(x, W, H_, t) {
    const dive = eio(seg(t, TL.s7 - 0.3, TL.liquid));
    const camY = lerp(-420, 0, dive);           // world shifts up as we dive under the ice
    const dk = eio(seg(t, TL.darkness - 0.2, TL.darkness + 0.6));
    // dark ocean
    const g = x.createLinearGradient(0, 0, 0, H_);
    g.addColorStop(0, '#16307a'); g.addColorStop(0.5, '#0a1a52'); g.addColorStop(1, '#040a2a');
    x.fillStyle = g; x.fillRect(0, 0, W, H_);
    x.save(); x.translate(0, -camY);
    // ice sheet with a jagged bottom
    const IB = 250;
    const ig = x.createLinearGradient(0, -500, 0, IB + 40);
    ig.addColorStop(0, '#ffffff'); ig.addColorStop(0.6, '#cfe8ff'); ig.addColorStop(1, '#7fb4ff');
    x.fillStyle = ig; x.beginPath(); x.moveTo(0, -600); x.lineTo(W, -600);
    for (let i = 12; i >= 0; i--) { const px = (i / 12) * W, q = H.rng(600 + i); x.lineTo(px, IB + q.range(-20, 30)); }
    x.closePath(); x.fill();
    x.fillStyle = 'rgba(255,255,255,0.35)'; rr(x, 40, IB - 150, 260, 14, 7); x.fill(); rr(x, 380, IB - 95, 200, 12, 6); x.fill();
    // snow on top (seen during the dive)
    x.fillStyle = '#ffffff'; x.fillRect(0, -620, W, 40);
    // light rays down through the water, very faint
    for (let i = 0; i < 4; i++) { x.fillStyle = H.rgba('#9fd8ff', 0.05 * (1 - dk)); x.beginPath(); x.moveTo(80 + i * 170, IB); x.lineTo(140 + i * 170, IB); x.lineTo(220 + i * 170, 1000); x.lineTo(60 + i * 170, 1000); x.fill(); }
    // sea floor
    x.fillStyle = '#1a1036'; x.beginPath(); x.moveTo(0, H_ + 300); x.lineTo(0, 950);
    for (let i = 0; i <= 10; i++) { const q = H.rng(700 + i); x.lineTo((i / 10) * W, 930 + q.range(-25, 25)); }
    x.lineTo(W, H_ + 300); x.closePath(); x.fill();
    // hot vents: chimneys with glowing plumes
    const vk = 0.6 + 0.4 * seg(t, TL.vents, TL.vents + 0.4);
    for (const [vx, vy, s] of VENTS) {
      glow(x, vx, vy - 60 * s, 200 * s * vk, '#ff8d3f', 0.45 * vk);
      x.fillStyle = '#3a2048'; x.beginPath(); x.moveTo(vx - 46 * s, vy + 30); x.lineTo(vx - 18 * s, vy - 70 * s); x.lineTo(vx + 18 * s, vy - 70 * s); x.lineTo(vx + 46 * s, vy + 30); x.fill();
      x.fillStyle = '#ffb070'; x.beginPath(); x.ellipse(vx, vy - 70 * s, 18 * s, 6 * s, 0, 0, TAU); x.fill();
      const q = H.rng(Math.round(vx));
      for (let i = 0; i < 9; i++) { const u = (t * 0.45 + q()) % 1; const by = vy - 70 * s - u * 280 * s, bx = vx + Math.sin(u * 7 + i) * 18 * u; glow(x, bx, by, (24 + 20 * u) * s, '#ffb070', 0.35 * (1 - u) * vk); }
    }
    // rising bubbles
    { const q = H.rng(55); for (let i = 0; i < 16; i++) { const bx = q.range(40, 680), sp = q.range(40, 90), ph = q.range(0, 1000); const by = 940 - ((t * sp + ph) % 700); x.strokeStyle = 'rgba(190,240,255,0.35)'; x.lineWidth = 2; x.beginPath(); x.arc(bx, by, q.range(3, 7), 0, TAU); x.stroke(); } }
    // heat arrows from the floor
    const ha = eio(seg(t, TL.heat - 0.1, TL.heat + 0.4)) * (1 - seg(t, TL.life, TL.life + 0.3));
    for (const ax of [120, 360, 600]) arrow(x, line([ax, 900], [ax, 640]), ha, C.orange[1], 9, { dots: true });
    // glowing life around the vents
    for (const c of critters()) {
      const s = back(seg(t, TL.life + c.d, TL.life + c.d + 0.35), 1.7);
      if (s <= 0) continue;
      const cx = c.x + Math.sin(t * 0.9 + c.ph) * 14, cy = c.y + Math.cos(t * 1.2 + c.ph) * 10, r = c.r * s;
      glow(x, cx, cy, r * 3, c.c[1], 0.45);
      x.strokeStyle = H.rgba(c.c[0], 0.7); x.lineWidth = 3; x.lineCap = 'round';
      for (let k = -1; k <= 1; k++) { x.beginPath(); x.moveTo(cx + k * r * 0.45, cy + r * 0.6); x.quadraticCurveTo(cx + k * r * 0.6 + Math.sin(t * 3 + k) * 6, cy + r * 1.4, cx + k * r * 0.4, cy + r * 2); x.stroke(); }
      ball(x, cx, cy, r, c.c, { sha: 0.35 });
    }
    x.restore();
    // darkness vignette
    if (dk > 0) { const vg = x.createRadialGradient(W / 2, 760, 200, W / 2, 760, 820); vg.addColorStop(0, 'rgba(0,0,10,0)'); vg.addColorStop(1, H.rgba('#00000a', 0.7 * dk)); x.fillStyle = vg; x.fillRect(0, 0, W, H_); }
    // labels
    pill(x, W / 2, 180, 'thick ice', 30, { s: back(seg(t, TL.under, TL.under + 0.3)) * (1 - seg(t, TL.liquid - 0.1, TL.liquid + 0.1)), bg: '#ffffff' });
    const lq = back(seg(t, TL.liquid, TL.liquid + 0.35), 1.6) * (1 - seg(t, TL.life - 0.2, TL.life));
    if (lq > 0) { x.save(); x.translate(W / 2, 420); x.scale(lq, lq); text(x, 'still LIQUID', 0, 0, 72, C.cyan); x.restore(); }
    pill(x, W / 2, 870, "Earth's own heat", 30, { s: back(seg(t, TL.heat, TL.heat + 0.3)) * (1 - seg(t, TL.life, TL.life + 0.3)), bg: C.orange[0] });
    const lf = back(seg(t, TL.life, TL.life + 0.35), 1.6);
    if (lf > 0) { x.save(); x.translate(W / 2, 420); x.scale(lf, lf); text(x, 'LIFE survives', 0, 0, 72, C.yellow); x.restore(); burst(x, W / 2, 420, (t - TL.life) * 1.1, 8, 260); }
    pill(x, 190, 790, 'hot vents', 28, { s: back(seg(t, TL.vents, TL.vents + 0.3)), bg: C.orange[0], ptr: true });
  }

  // ================= SCENE D: billions of rogue planets =================
  let ROG = null;
  function rogues() {
    if (ROG) return ROG;
    const r = H.rng(4242); ROG = [];
    for (let i = 0; i < 22; i++) ROG.push({ x: r.range(-60, 780), y: r.range(80, 1180), r: r.range(8, 34), vx: r.range(-14, 14), vy: r.range(-8, 8), d: r.range(0, 0.9), pal: r.pick([PL.ice, PL.ice, PL.rock, PL.neptune, PL.mars]) });
    return ROG;
  }
  function exD(x, W, H_, t) {
    const zo = eio(seg(t, TL.s9 - 0.2, TL.billions + 0.6));
    sky(x, W, H_, t, { z: lerp(1.3, 1.0, zo), x: t * 14, y: -200 });
    x.fillStyle = 'rgba(2,2,12,0.45)'; x.fillRect(0, 0, W, H_);
    for (const p of rogues()) {
      if ((p.y > 900 && p.y < 1100 && Math.abs(p.x - 360) < 260) || p.y < 340 || Math.hypot(p.x - 360, p.y - 660) < 230) continue; // keep text, caption + Earth clear
      const s = back(seg(t, TL.billions - 0.3 + p.d * 0.8, TL.billions + p.d * 0.8), 1.7);
      if (s <= 0) continue;
      const px = p.x + p.vx * (t - TL.s9), py = p.y + p.vy * (t - TL.s9);
      glow(x, px, py, p.r * 2, '#9fd8ff', 0.2);
      planet(x, px, py, p.r * s, p.pal);
    }
    // our frozen Earth drifting in the middle
    const er = lerp(200, 105, zo), ex = 360 + (t - TL.s9) * 6, ey = lerp(640, 640, zo) + Math.sin(t) * 6;
    earth(x, ex, ey, er, { spin: t * 0.2, t, glowA: 0.12 });
    x.save(); x.beginPath(); x.arc(ex, ey, er, 0, TAU); x.clip(); x.fillStyle = 'rgba(230,244,255,0.72)'; x.fillRect(ex - er, ey - er, er * 2, er * 2); x.restore();
    pill(x, ex, ey + er + 46, 'us', 30, { s: back(seg(t, TL.billions + 0.3, TL.billions + 0.6)), bg: C.cyan, ptr: 'up' });
    const bs = back(seg(t, TL.billions, TL.billions + 0.35), 1.6);
    if (bs > 0) {
      flare(x, W / 2, 210, Math.max(0, 1 - Math.abs(t - TL.billions - 0.2) / 0.8) * 0.5, t);
      x.save(); x.translate(W / 2, 200); x.scale(bs, bs); text(x, 'BILLIONS', 0, 0, 104, C.yellow); x.restore();
      const rs = back(seg(t, TL.rogue9, TL.rogue9 + 0.3));
      x.save(); x.translate(W / 2, 290); x.scale(rs, rs); text(x, 'of rogue planets', 0, 0, 48, '#ffffff'); x.restore();
    }
    pill(x, W / 2, 400, 'drifting right now', 32, { s: back(seg(t, TL.now - 0.4, TL.now - 0.1)), bg: '#ffffff' });
  }

  function draw(x, W, H_, t, T, L, o) {
    COLD = !!(o && o.cold);
    const u1 = eio(seg(t, TL.sw1[0], TL.sw1[1])), u2 = eio(seg(t, TL.sw2[0], TL.sw2[1]));
    if (t < TL.s3 - 0.2) exA(x, W, H_, t);
    else if (t < TL.sw1[0] || (t < TL.sw1[1] && !FLAT.sweepMid(u1, W))) exB(x, W, H_, t);
    else if (t < TL.sw2[0] || (t < TL.sw2[1] && !FLAT.sweepMid(u2, W))) exC(x, W, H_, t);
    else exD(x, W, H_, t);
    FLAT.sweep(x, W, H_, u1, PL.ice);
    FLAT.sweep(x, W, H_, u2, PL.neptune);
  }

  function sound(k, T, L, S) {
    const { backPeak, pan, pluck, boop, air, chord, shimmer, tocksAlong, hit, whoosh } = S;
    // 1 the rogue planet flies past and flings Earth
    air(TL.s1 - 0.4, TL.fling - TL.s1 + 0.6, 900, 0.9, pan(700), 0.6, true);
    pluck(backPeak(TL.s1 - 0.2, TL.s1 + 0.1), 'G4', 0.6, 0, true);
    pluck(backPeak(TL.rogue, TL.rogue + 0.3), 'E4', 0.9, pan(560));
    k.tone(TL.past - 0.2, { f: [[0, 60], [0.6, 45]], dur: 0.8, gain: 0.16, a: 0.3 });
    tocksAlong(TL.grav - 0.1, TL.grav + 0.3, 4, 700, -60, 0.3, pan(500));
    k.play('impact', TL.fling, { gain: 0.7 });
    whoosh(TL.fling, 0.9);
    pluck(backPeak(TL.deep1, TL.deep1 + 0.3, 1.6), 'A3', 0.9, 0);
    // 2 the Sun shrinks, dark
    air(TL.shrink, TL.dot - TL.shrink + 0.2, 1400, 0.6, 0, 0.5);
    pluck(backPeak(TL.dot, TL.dot + 0.3), 'C5', 0.7, 0, true);
    k.tone(TL.dark, { f: [[0, 220], [0.8, 110]], type: 'triangle', dur: 0.9, gain: 0.1, a: 0.05 });
    chord(backPeak(TL.dark, TL.dark + 0.35, 1.6), ['A2', 'E3', 'A3', 'C4'], 0.8, 1.6);
    // 3-5 freezing counter
    boop(backPeak(TL.s3 - 0.1, TL.s3 + 0.25, 1.6), 380, 0.9, 0);
    pluck(backPeak(TL.week, TL.week + 0.3), 'E4', 0.7, 0, true);
    tocksAlong(TL.week, TL.freezing, 7, 900, -60, 0.3, 0);
    pluck(TL.freezing, 'A3', 1.0, 0); pluck(TL.freezing + 0.07, 'E4', 0.8, 0);
    k.play('sparkle', TL.ice, { gain: 0.6, n: 5 });
    pluck(backPeak(TL.ice, TL.ice + 0.3), 'B4', 0.6, pan(200), true);
    boop(backPeak(TL.dies, TL.dies + 0.3, 1.8), 220, 0.9, pan(520));
    pluck(backPeak(TL.year, TL.year + 0.3), 'G4', 0.7, 0, true);
    tocksAlong(TL.year + 0.1, TL.n73, 6, 800, -50, 0.3, 0);
    pluck(TL.n73, 'A3', 1.0, 0); pluck(TL.n73 + 0.07, 'E4', 0.8, 0); pluck(TL.n73 + 0.14, 'A4', 0.6, 0);
    // 6 the air: KEY HIT on "snow" (quiet gap right before it)
    pluck(backPeak(TL.air, TL.air + 0.3), 'D4', 0.7, pan(200), true);
    k.play('sparkle', TL.freezes, { gain: 0.6, n: 6 });
    hit(TL.snow);
    // sweep under the ice
    whoosh(TL.sw1[0], TL.sw1[1] - TL.sw1[0] + 0.2);
    k.noise(TL.s7, { dur: TL.sw2[0] - TL.s7, color: 'brown', filter: 'lowpass', f: 300, gain: 0.08, a: 0.6, hold: TL.sw2[0] - TL.s7 - 1.2, bus: 'amb' });
    pluck(backPeak(TL.under, TL.under + 0.3), 'C5', 0.5, 0, true);
    pluck(backPeak(TL.liquid, TL.liquid + 0.35, 1.6), 'E4', 0.9, 0); pluck(backPeak(TL.liquid, TL.liquid + 0.35, 1.6) + 0.08, 'B4', 0.7, 0);
    tocksAlong(TL.heat - 0.1, TL.heat + 0.4, 5, 400, 60, 0.3, 0);
    // 8 life
    const lp = backPeak(TL.life, TL.life + 0.35, 1.6);
    chord(lp, ['C3', 'G3', 'C4', 'E4', 'G4'], 1.0, 1.8); pluck(lp, 'C5', 0.8, 0);
    k.play('sparkle', TL.life + 0.2, { gain: 0.7, n: 7 });
    boop(backPeak(TL.vents, TL.vents + 0.3), 300, 0.7, pan(190));
    // sweep out to space, billions
    whoosh(TL.sw2[0], TL.sw2[1] - TL.sw2[0] + 0.2);
    const bp = backPeak(TL.billions, TL.billions + 0.35, 1.6);
    chord(bp, ['D3', 'A3', 'D4', 'F#4', 'A4'], 1.1, 2.0); pluck(bp, 'D4', 1.0, 0);
    shimmer(bp + 0.1, ['A5', 'D6', 'F#5', 'A5'], 0.7, 0.2);
    pluck(backPeak(TL.rogue9, TL.rogue9 + 0.3), 'A4', 0.6, 0, true);
    pluck(backPeak(TL.now - 0.4, TL.now - 0.1), 'F#4', 0.7, 0, true);
  }

  SCENE({
    init,
    // cold open: the hook line plays over Earth being flung out, in slow motion, then rewinds to the start
    cold: () => TL.fling - 0.1,
    coldSpeed: 0.35,
    draw,
    sound,
  });
})();
