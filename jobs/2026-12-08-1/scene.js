// "Which Planet Would Float in Water?"  Flat style, structure copied from flat/examples/moon-closer.
// One giant cosmic bathtub (cross-section, see-through water). The planets wait in a row above it and jump in one
// by one on their names: Earth, the rocky ones, the ice giants and Jupiter all sink; Saturn plunges and bobs back up.
// Key hit: "30% lighter than water". Then a whiteout close-up: Saturn's gas spreads out (the twist), and a Saturn
// sweep back to the wide tub where Saturn floats again (loops into the cold open).
(function () {
  const { TAU, lerp, seg, eo, eio, back, C, PL, rr, glow, spark, ball, arrow, line, text, pill, flare, burst,
    sky, planet, earth, badge, bigNumber } = FLAT;
  let TL = null, COLD = false;
  const MERC = { c: ['#ecebf5', '#a6a2bf', '#4a4566'], craters: true };
  const URAN = { c: ['#e2fdff', '#86e3f2', '#2a6a9a'], glow: '#7fe8ff', tilt: 0.0, atmo: [210, 250, 255],
    bands: [[-0.45, -0.3, '#c8f8ff', 0.45], [0.2, 0.34, '#5cc4dc', 0.4]] };
  const SL = 660;                          // water surface
  const TUB = { x0: 34, x1: 686, top: 612, bot: 1240, r: 70 };
  const SAT_R = 100, SAT_X = 360, SAT_FLOAT = SL + 30;

  // planets: row slot, row radius, drop x, final radius, resting y at the bottom
  const P = [
    { k: 'earth', i: 2, rr: 22, x: 360, r: 58 },
    { k: 'merc', i: 0, rr: 14, x: 100, r: 24, pal: MERC },
    { k: 'venus', i: 1, rr: 20, x: 170, r: 40, pal: PL.venus },
    { k: 'mars', i: 3, rr: 17, x: 462, r: 32, pal: PL.mars },
    { k: 'uran', i: 6, rr: 26, x: 560, r: 46, pal: URAN },
    { k: 'nep', i: 7, rr: 25, x: 258, r: 46, pal: PL.neptune },
    { k: 'jup', i: 4, rr: 34, x: 520, r: 112, pal: PL.jupiter, restY: 1100 },
  ];
  const rowX = (i) => 70 + i * 77, ROWY = 175;

  function init(T) {
    const s = T.s, w = (q, i) => T.word(q, i);
    const k30 = w('30', 7);
    TL = {
      intro: s(1), tubIn: [s(1) - 0.4, s(1) + 0.4], rowIn: s(1) + 0.1, tubPill: w('bathtub', 1), wide: w('300,000', 1),
      earth: [w('earth', 2), w('first', 2), w('stone', 2) + 0.2],
      dense: w('5.5', 3), denser: w('denser', 3),
      merc: w('mercury', 4), venus: w('venus', 4), mars: w('mars', 4), uran: w('uranus', 4), nep: w('neptune', 4), down: w('down', 4),
      jup: [w('giant', 5), w('jupiter', 5) + 0.15, w('gas', 5) + 0.6], gas: w('gas', 5),
      sat: [w('saturn', 6) - 0.1, w('splashes', 6) + 0.1], bob: w('bobs', 6), up: w('up', 6),
      n95: w('95', 7), heavier: w('heavier', 7), k30, lighter: w('lighter', 7),
      white: [s(8) - 0.35, s(8) + 0.35], cut2: s(8), twist: w('twist', 8), spread: [w('gas', 8), w('spread', 8) + 0.5], spreadW: w('spread', 8),
      sweep: [s(9) - 0.25, s(9) + 0.5], cut3: s(9) + 0.12, only: w('only', 9), imag: w('imagination', 9),
      D: T.D,
    };
    // drop timings per planet: [jump, hit water, rest]
    const dt = { earth: TL.earth, merc: [TL.merc - 0.3, TL.merc + 0.15, TL.merc + 1.0], venus: [TL.venus - 0.3, TL.venus + 0.15, TL.venus + 1.0],
      mars: [TL.mars - 0.3, TL.mars + 0.15, TL.mars + 1.0], uran: [TL.uran - 0.3, TL.uran + 0.15, TL.uran + 1.0], nep: [TL.nep - 0.3, TL.nep + 0.15, TL.nep + 1.0],
      jup: TL.jup };
    for (const p of P) { p.t = dt[p.k]; if (p.t[1] - p.t[0] < 0.25) p.t[0] = p.t[1] - 0.35; }
  }

  // ---------- the tub ----------
  function tubPath(x, inset) {
    const { x0, x1, top, bot, r } = TUB;
    x.beginPath(); x.moveTo(x0 + inset, top); x.lineTo(x1 - inset, top); x.lineTo(x1 - inset, bot - r - inset);
    x.arcTo(x1 - inset, bot - inset, x1 - r, bot - inset, r); x.lineTo(x0 + r, bot - inset); x.arcTo(x0 + inset, bot - inset, x0 + inset, bot - r, r); x.closePath();
  }
  function tubBack(x, t) {
    // porcelain shell
    const g = x.createLinearGradient(TUB.x0, 0, TUB.x1, 0);
    g.addColorStop(0, '#ffffff'); g.addColorStop(0.5, '#d9dcff'); g.addColorStop(1, '#8a86d0');
    x.fillStyle = g; tubPath(x, 0); x.fill();
    // inside back wall
    const g2 = x.createLinearGradient(0, TUB.top, 0, TUB.bot);
    g2.addColorStop(0, '#2c2a7a'); g2.addColorStop(1, '#1a1650');
    x.fillStyle = g2; tubPath(x, 16); x.fill();
    // tiles on the back wall
    x.save(); tubPath(x, 16); x.clip(); x.strokeStyle = 'rgba(255,255,255,0.05)'; x.lineWidth = 3;
    for (let yy = TUB.top + 40; yy < TUB.bot; yy += 70) { x.beginPath(); x.moveTo(0, yy); x.lineTo(720, yy); x.stroke(); }
    for (let xx = 60; xx < 720; xx += 70) { x.beginPath(); x.moveTo(xx, TUB.top); x.lineTo(xx, TUB.bot); x.stroke(); }
    x.restore();
  }
  function tubRim(x) {
    x.fillStyle = '#ffffff'; rr(x, TUB.x0 - 14, TUB.top - 22, TUB.x1 - TUB.x0 + 28, 34, 17); x.fill();
    x.fillStyle = 'rgba(138,134,208,0.7)'; rr(x, TUB.x0 - 6, TUB.top + 2, TUB.x1 - TUB.x0 + 12, 8, 4); x.fill();
    // tap
    x.fillStyle = '#cfd6ff'; rr(x, 600, TUB.top - 70, 22, 52, 8); x.fill(); rr(x, 560, TUB.top - 78, 62, 20, 10); x.fill();
    x.fillStyle = '#8a86d0'; rr(x, 556, TUB.top - 62, 14, 22, 6); x.fill();
  }
  // wave height at px, with splashes
  function waveY(px, t, splashes) {
    let y = SL + Math.sin(px * 0.02 + t * 2.0) * 5 + Math.sin(px * 0.047 - t * 1.3) * 3;
    for (const sp of splashes) {
      const age = t - sp.t; if (age < 0 || age > 2.2) continue;
      const d = Math.abs(px - sp.x), k = sp.k * Math.exp(-age * 1.8);
      y += Math.cos((d - age * 260) * 0.045) * 22 * k * Math.exp(-Math.pow((d - age * 260) / 120, 2));
      y -= 30 * k * Math.exp(-Math.pow(d / (sp.r * 0.9), 2)) * Math.max(0, 1 - age * 2.5);
    }
    return y;
  }
  function waterFront(x, t, splashes, lift) {
    x.save(); tubPath(x, 16); x.clip();
    const top = (px) => waveY(px, t, splashes) - lift;
    const g = x.createLinearGradient(0, SL, 0, TUB.bot);
    g.addColorStop(0, 'rgba(86,200,255,0.55)'); g.addColorStop(1, 'rgba(47,116,201,0.72)');
    x.fillStyle = g; x.beginPath(); x.moveTo(0, 1300);
    for (let i = 0; i <= 48; i++) { const px = (i / 48) * 720; x.lineTo(px, top(px)); }
    x.lineTo(720, 1300); x.closePath(); x.fill();
    // surface band + foam
    x.strokeStyle = 'rgba(198,248,255,0.85)'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath();
    for (let i = 0; i <= 48; i++) { const px = (i / 48) * 720; i ? x.lineTo(px, top(px)) : x.moveTo(px, top(px)); }
    x.stroke();
    // bubbles rising
    const r = H.rng(51);
    for (let i = 0; i < 16; i++) { const bx = r.range(60, 660), sp = r.range(30, 70), ph = r.range(0, 20); const by = TUB.bot - 30 - ((t * sp + ph * 40) % (TUB.bot - SL - 60)); x.strokeStyle = 'rgba(220,250,255,0.4)'; x.lineWidth = 2.5; x.beginPath(); x.arc(bx, by, r.range(4, 9), 0, TAU); x.stroke(); }
    x.restore();
  }
  // flying droplets of a splash
  function droplets(x, sp, t) {
    const age = t - sp.t; if (age < 0 || age > 1.1) return;
    const r = H.rng(sp.seed), n = 16;
    for (let i = 0; i < n; i++) {
      const vx = r.range(-1, 1) * sp.r * 3.2, vy = r.range(1.6, 3.2) * sp.r * 3 * sp.k, sz = r.range(5, 12) * (0.6 + sp.r / 120);
      const px = sp.x + vx * age, py = SL - vy * age + 1500 * age * age;
      if (py > SL + 10) continue;
      x.fillStyle = r.chance(0.5) ? '#dff9ff' : '#8fe6ff'; x.beginPath(); x.ellipse(px, py, sz * 0.75, sz, Math.atan2(vy, vx), 0, TAU); x.fill();
    }
    // crown
    const ck = seg(age, 0, 0.5);
    if (ck < 1) { x.save(); x.globalAlpha *= 1 - ck; x.fillStyle = '#dff9ff'; x.beginPath(); x.ellipse(sp.x, SL, sp.r * (1 + ck * 1.4), 16 + 40 * ck * sp.k, 0, Math.PI, TAU); x.fill(); x.restore(); }
  }

  // ---------- planet positions ----------
  function pos(p, t) {
    const [j, h, rest] = p.t, ry = p.restY || (TUB.bot - 18 - p.r);
    const r0 = p.rr * popRow(t);
    if (t < j) return { x: rowX(p.i), y: ROWY + Math.sin(t * 2 + p.i) * 4, r: r0, sunk: 0 };
    if (t < h) { const u = seg(t, j, h); return { x: lerp(rowX(p.i), p.x, eo(u)), y: lerp(ROWY, SL - 10, u * u) - Math.sin(u * Math.PI) * 60, r: lerp(p.rr, p.r, eo(u)), sunk: 0 }; }
    const u = eo(seg(t, h, rest));
    return { x: p.x, y: lerp(SL - 10, ry, u), r: p.r, sunk: u };
  }
  const popRow = (t) => back(seg(t, TL.rowIn, TL.rowIn + 0.4), 1.5);
  function drawP(x, p, q, t) {
    if (q.r < 1) return;
    if (p.k === 'earth') earth(x, q.x, q.y, q.r, { spin: t * 0.25, t });
    else planet(x, q.x, q.y, q.r, p.pal, { glowA: q.sunk > 0.5 ? 0.1 : 0.3 });
  }
  // Saturn: row -> plunge -> bob up -> float
  function satPos(t) {
    const [j, h] = TL.sat, b = TL.bob;
    const r0 = 26 * popRow(t);
    if (t < j) return { x: rowX(5), y: ROWY + Math.sin(t * 2 + 5) * 4, r: r0, ring: 1 };
    if (t < h) { const u = seg(t, j, h); return { x: lerp(rowX(5), SAT_X, eo(u)), y: lerp(ROWY, SL, u * u) - Math.sin(u * Math.PI) * 70, r: lerp(26, SAT_R, eo(u)) }; }
    if (t < b) return { x: SAT_X, y: lerp(SL, SL + 300, eo(seg(t, h, b))), r: SAT_R };
    const a = t - b, rise = eio(seg(a, 0, 0.45));
    const y = a < 0.45 ? lerp(SL + 300, SAT_FLOAT - 90, rise) : SAT_FLOAT - 90 * Math.cos((a - 0.45) * 5) * Math.exp(-(a - 0.45) * 2.4);
    return { x: SAT_X, y, r: SAT_R };
  }

  function splashList() {
    const L = P.map((p, i) => ({ t: p.t[1], x: p.x, r: p.r, k: 0.6 + p.r / 160, seed: 10 + i }));
    L.push({ t: TL.sat[1], x: SAT_X, r: SAT_R, k: 1.1, seed: 31 });
    L.push({ t: TL.bob + 0.42, x: SAT_X, r: SAT_R * 1.2, k: 1.6, seed: 37 });
    return L;
  }

  // ================= SCENE A: the wide tub =================
  function exA(x, W, H_, t, close) {
    const tin = eo(seg(t, TL.tubIn[0], TL.tubIn[1] + 0.4));
    const hitK = Math.max(0, 1 - Math.abs(t - TL.k30 - 0.15) / 0.75) * (t > TL.k30 ? 1 : 0);
    const shk = t > TL.k30 ? Math.sin(t * 61) * 12 * Math.max(0, 1 - (t - TL.k30) / 0.5) : 0;
    sky(x, W, H_, t, { z: 1 + 0.6 * (1 - tin) + 0.03 * Math.sin(t * 0.3), x: t * 8, y: 0 });
    glow(x, W / 2, 900, 640, '#6a4cff', 0.3);
    x.save();
    // camera: punch-in from close at the start, slow breathing, close-up on Saturn in the twist
    let z = lerp(1.45, 1, tin) * (1 + 0.015 * Math.sin(t * 0.7)), fx = W / 2, fy = 760, sx = W / 2, sy = 760;
    if (close) { z = lerp(1.9, 1.75, seg(t, TL.cut2, TL.sweep[0])); fx = SAT_X; fy = SAT_FLOAT; sx = W / 2; sy = 640; }
    x.translate(sx + shk, sy + shk * 0.4); x.scale(z, z); x.translate(-fx, -fy);
    tubBack(x, t);
    // sunk planets (Jupiter first so it sits behind)
    const SPL = splashList();
    const order = [6, 0, 1, 2, 3, 4, 5];
    for (const i of order) { const p = P[i], q = pos(p, t); if (q.sunk > 0 || t >= p.t[1]) drawP(x, p, q, t); }
    // Saturn underwater part / floating
    const sp = satPos(t);
    const dissolve = close ? eio(seg(t, TL.spread[0], TL.spread[1])) : 0;
    if (t >= TL.sat[1]) drawSaturn(x, sp, t, dissolve);
    waterFront(x, t, SPL, 0);
    tubRim(x);
    // planets in the air (row / jumping) are drawn over the water
    for (const i of order) { const p = P[i], q = pos(p, t); if (t < p.t[1]) drawP(x, p, q, t); }
    if (t < TL.sat[1]) drawSaturn(x, sp, t, 0);
    // Saturn floating: the part above the water is drawn again on top so it pokes out clearly
    if (t >= TL.sat[1] && sp.y - sp.r < SL) {
      x.save(); x.beginPath(); x.rect(0, -400, 720, SL - 4 + 400 + 0); x.clip(); drawSaturn(x, sp, t, dissolve); x.restore();
    }
    for (const s2 of SPL) droplets(x, s2, t);
    // badges: sinkers get a red x, Saturn a green check
    if (!COLD) {
      for (const p of P) { const q = pos(p, t); if (q.sunk > 0.8) badge(x, q.x + q.r * 0.75, q.y - q.r * 0.75, p.k === 'jup' ? 24 : 16, false, back(seg(t, p.t[2] - 0.1, p.t[2] + 0.2))); }
      if (!close) badge(x, SAT_X + 88, sp.y - 92, 30, true, back(seg(t, TL.up, TL.up + 0.3)));
    }
    x.restore();
    // ---------- labels (screen space) ----------
    if (COLD) return;
    // 300,000 km across the tub
    if (!close) {
      const wa = eio(seg(t, TL.wide - 0.3, TL.wide + 0.25)) * (1 - seg(t, TL.earth[0] - 0.2, TL.earth[0] + 0.1));
      arrow(x, line([W / 2, 520], [68, 520]), wa, '#7ff0ff', 9, { dots: true, a: wa > 0 ? 0.9 : 0 });
      arrow(x, line([W / 2, 520], [652, 520]), wa, '#7ff0ff', 9, { dots: true, a: wa > 0 ? 0.9 : 0 });
      const wn = back(seg(t, TL.wide - 0.05, TL.wide + 0.25), 1.6) * (1 - seg(t, TL.earth[0] - 0.2, TL.earth[0] + 0.1));
      if (wn > 0) { x.save(); x.translate(W / 2, 445); x.scale(wn, wn); text(x, '300,000 km', 0, 0, 72, C.yellow); x.restore(); }
      pill(x, W / 2, 300, 'cosmic bathtub', 32, { s: back(seg(t, TL.tubPill, TL.tubPill + 0.3)) * (1 - seg(t, TL.wide - 0.1, TL.wide + 0.1)), bg: '#ffffff' });
      // Earth 5.5x denser
      const dOut = 1 - seg(t, TL.merc - 0.4, TL.merc - 0.1);
      if (t < TL.merc) {
        x.save(); x.globalAlpha *= dOut; bigNumber(x, '5.5×', W / 2, 360, 120, t, TL.dense, { seed: 55, spread: 240 }); x.restore();
        const ds = back(seg(t, TL.denser, TL.denser + 0.3)) * dOut;
        if (ds > 0) { x.save(); x.translate(W / 2, 455); x.scale(ds, ds); text(x, 'denser than water', 0, 0, 46, '#ffffff'); x.restore(); }
      }
      // name pills while the planets jump
      // one name pill at a time, each replaces the last
      const NM = [['merc', 'Mercury'], ['venus', 'Venus'], ['mars', 'Mars'], ['uran', 'Uranus'], ['nep', 'Neptune']];
      for (let i = 0; i < NM.length; i++) {
        const tt = TL[NM[i][0]], nx = i + 1 < NM.length ? TL[NM[i + 1][0]] : TL.down;
        pill(x, W / 2, 360, NM[i][1], 44, { s: back(seg(t, tt, tt + 0.22), 1.8) * (1 - seg(t, nx - 0.05, nx + 0.05)) });
      }
      const dn = back(seg(t, TL.down, TL.down + 0.3)) * (1 - seg(t, TL.jup[0] - 0.2, TL.jup[0]));
      if (dn > 0) { x.save(); x.translate(W / 2, 430); x.scale(dn, dn); text(x, 'ALL SINK', 0, 0, 72, C.red); x.restore(); }
      // Jupiter: mostly gas, still sinks
      const gs = back(seg(t, TL.gas, TL.gas + 0.3)) * (1 - seg(t, TL.sat[0] - 0.2, TL.sat[0] + 0.1));
      pill(x, W / 2, 330, 'mostly gas… still sinks', 38, { s: gs, bg: C.orange[0] });
      // Saturn floats
      const fl = back(seg(t, TL.up, TL.up + 0.3), 1.6) * (1 - seg(t, TL.n95 - 0.25, TL.n95));
      if (fl > 0) { x.save(); x.translate(W / 2, 380); x.scale(fl, fl); text(x, 'IT FLOATS!', 0, 0, 96, C.green); x.restore(); }
      // 95x heavier, then the key hit
      const hv = back(seg(t, TL.n95, TL.n95 + 0.3), 1.6) * (1 - seg(t, TL.k30 - 0.3, TL.k30 - 0.05));
      if (hv > 0) { x.save(); x.translate(W / 2, 330); x.scale(hv, hv); text(x, '95× heavier', 0, 0, 80, '#ffffff'); x.restore(); }
      const he = back(seg(t, TL.heavier, TL.heavier + 0.3)) * (1 - seg(t, TL.k30 - 0.3, TL.k30 - 0.05));
      if (he > 0) { x.save(); x.translate(W / 2, 410); x.scale(he, he); text(x, 'than Earth', 0, 0, 44, '#bfe9ff'); x.restore(); }
      if (t > TL.k30 - 0.05) {
        flare(x, W / 2, 330, hitK * 0.8, t);
        const pop = 1 + 0.22 * Math.sin(seg(t, TL.k30, TL.k30 + 0.35) * Math.PI);
        const sc = back(seg(t, TL.k30 - 0.05, TL.k30 + 0.25), 1.6) * pop * (1 - seg(t, TL.white[0], TL.white[0] + 0.2));
        x.save(); x.translate(W / 2, 320); x.scale(sc, sc); text(x, '30% lighter', 0, 0, 112, C.yellow); x.restore();
        const ws = back(seg(t, TL.lighter + 0.25, TL.lighter + 0.55)) * (1 - seg(t, TL.white[0], TL.white[0] + 0.2));
        x.save(); x.translate(W / 2, 425); x.scale(ws, ws); text(x, 'than water', 0, 0, 52, '#ffffff'); x.restore();
        burst(x, W / 2, 320, (t - TL.k30) * 1.0, 97, 320);
      }
      const fla = Math.max(0, 1 - Math.abs(t - (TL.k30 + 0.05)) / 0.25);
      if (fla > 0) { x.fillStyle = H.rgba('#fff6d0', 0.35 * fla); x.fillRect(0, 0, W, H_); }
    } else {
      pill(x, W / 2, 200, 'THE TWIST', 40, { s: back(seg(t, TL.twist, TL.twist + 0.3), 1.6), bg: C.yellow });
      const sp2 = back(seg(t, TL.spreadW, TL.spreadW + 0.3));
      if (sp2 > 0) { x.save(); x.translate(W / 2, 300); x.scale(sp2, sp2); text(x, 'gas spreads out', 0, 0, 56, '#ffffff'); x.restore(); }
    }
    // ending lines
    if (t > TL.cut3) {
      const l1 = back(seg(t, TL.only, TL.only + 0.4)), l2 = back(seg(t, TL.imag, TL.imag + 0.4));
      x.save(); x.translate(W / 2, 330); x.scale(l1, l1); text(x, 'Only Saturn floats', 0, 0, 58, '#ffffff'); x.restore();
      x.save(); x.translate(W / 2, 415); x.scale(l2, l2); text(x, '…in your imagination', 0, 0, 50, C.yellow); x.restore();
      if (t > TL.imag + 0.4) for (let i = 0; i < 7; i++) { const q = H.rng(400 + i); spark(x, q.range(60, 660), q.range(120, 470), q.range(8, 15) * (0.5 + 0.5 * Math.sin(t * 3 + i)), '#ffffff', seg(t, TL.imag + 0.4, TL.imag + 0.8)); }
    }
  }

  function drawSaturn(x, sp, t, dissolve) {
    if (sp.r < 1) return;
    if (dissolve > 0) {
      // the gas puffs out into a wide golden haze, the rings fade, a small rocky core sinks
      const cy = sp.y + eio(seg(dissolve, 0.2, 1)) * 120;
      ball(x, sp.x, cy, 20, ['#d8c8b8', '#9a8270', '#4a3a40'], { sha: 0.45 });
      const r = H.rng(909);
      for (let i = 0; i < 26; i++) {
        const a = r.range(0, TAU), d = sp.r * r.range(0.1, 0.8) + dissolve * r.range(40, 150), pr = sp.r * r.range(0.3, 0.55) * (1 + 0.8 * dissolve);
        glow(x, sp.x + Math.cos(a) * d * 1.4, sp.y + Math.sin(a) * d * 0.6 - 20, pr, r.pick(['#ffe7b0', '#f0c878', '#ffd27a']), 0.75 * dissolve * (1 - 0.4 * dissolve));
      }
      x.save(); x.globalAlpha *= 1 - eio(seg(dissolve, 0, 0.7));
      planet(x, sp.x, sp.y, sp.r * (1 + 0.3 * dissolve), PL.saturn, { glowA: 0.3, ringA: 1 - dissolve });
      x.restore();
      if (dissolve > 0.45) pill(x, sp.x + 75, cy + 8, 'rocky core', 20, { s: back(seg(dissolve, 0.45, 0.65)), bg: '#ffffff' });
      return;
    }
    planet(x, sp.x, sp.y, sp.r, PL.saturn, { glowA: 0.32 });
  }

  function draw(x, W, H_, t, T, L, o) {
    COLD = !!(o && o.cold);
    const sw = eio(seg(t, TL.sweep[0], TL.sweep[1]));
    const close = t >= TL.cut2 && t < TL.cut3;
    exA(x, W, H_, t, close);
    if (sw > 0 && sw < 1) FLAT.sweep(x, W, H_, sw, PL.saturn);
    FLAT.whiteout(x, W, H_, seg(t, TL.white[0], TL.cut2) * (1 - seg(t, TL.cut2, TL.white[1])));
  }

  function sound(k, T, L, S) {
    const { backPeak, pan, pluck, boop, air, chord, shimmer, tocksAlong } = S;
    // 1 the tub
    k.play('swish', TL.tubIn[0], { gain: 0.5, minor: true });
    boop(backPeak(TL.tubIn[0], TL.tubIn[1], 1.3), 260, 0.9, 0, false);
    k.play('sparkle', TL.rowIn, { gain: 0.6, n: 6 });
    pluck(backPeak(TL.tubPill, TL.tubPill + 0.3), 'G4', 0.6, 0, true);
    tocksAlong(TL.wide - 0.3, TL.wide + 0.25, 5, 520, 40, 0.35, 0);
    pluck(backPeak(TL.wide - 0.05, TL.wide + 0.25, 1.6), 'E4', 1.0, 0); pluck(backPeak(TL.wide - 0.05, TL.wide + 0.25, 1.6) + 0.07, 'B4', 0.8, 0);
    // splashes: a jump, a plop, a gurgle as it sinks
    const plop = (tj, th, x0, big) => {
      k.play('jump', tj, { gain: 0.35, minor: true });
      k.play('thud', th, { f: big ? 90 : 140, gain: big ? 0.6 : 0.4, pan: pan(x0) });
      k.noise(th, { dur: big ? 0.9 : 0.5, color: 'pink', filter: 'bandpass', f: [[0, 2200], [0.4, 700]], q: 0.8, gain: big ? 0.35 : 0.22, a: 0.01, verb: 0.25, pan: pan(x0) });
      const r = H.rng(Math.floor(th * 100));
      for (let i = 0; i < (big ? 6 : 3); i++) k.tone(th + 0.25 + i * 0.12, { f: [[0, 300 + r() * 300], [0.08, 700 + r() * 400]], dur: 0.09, gain: 0.05, minor: true, pan: pan(x0) });
    };
    for (const p of P) plop(p.t[0], p.t[1], p.x, p.k === 'jup' || p.k === 'earth');
    // 3 denser
    pluck(backPeak(TL.dense - 0.05, TL.dense + 0.25, 1.6), 'A3', 1.0, 0); pluck(backPeak(TL.dense - 0.05, TL.dense + 0.25, 1.6) + 0.08, 'E4', 0.8, 0);
    pluck(backPeak(TL.denser, TL.denser + 0.3), 'C5', 0.5, 0, true);
    // 4 all sink
    k.play('error', TL.down, { gain: 0.5 });
    // 5 Jupiter: slow sink
    k.tone(TL.jup[1], { f: [[0, 110], [1.4, 55]], type: 'triangle', dur: 1.5, gain: 0.1, a: 0.2 });
    pluck(backPeak(TL.gas, TL.gas + 0.3), 'D4', 0.8, 0);
    // 6 Saturn plunges and bobs back up
    k.play('riser', TL.sat[1] + 0.1, { dur: TL.bob - TL.sat[1] - 0.1, gain: 0.5 });
    k.play('impact', TL.bob + 0.42, { gain: 0.6 });
    k.noise(TL.bob + 0.42, { dur: 1.0, color: 'pink', filter: 'bandpass', f: [[0, 2600], [0.6, 600]], q: 0.7, gain: 0.35, a: 0.01, verb: 0.3 });
    k.play('success', backPeak(TL.up, TL.up + 0.3), { gain: 0.8 });
    chord(backPeak(TL.up, TL.up + 0.3, 1.6), ['C3', 'G3', 'C4', 'E4', 'G4'], 1.0, 1.6);
    // 7 95x heavier, then THE KEY HIT (quiet gap before)
    k.play('thud', TL.n95, { f: 70, gain: 0.55 });
    pluck(backPeak(TL.n95, TL.n95 + 0.3, 1.6), 'A3', 1.0, 0);
    pluck(backPeak(TL.heavier, TL.heavier + 0.3), 'E4', 0.6, 0, true);
    S.hit(TL.k30);
    pluck(backPeak(TL.lighter + 0.25, TL.lighter + 0.55), 'E4', 0.7, 0, true);
    // 8 whiteout close-up, the twist
    air(TL.white[0], TL.white[1] - TL.white[0] + 0.1, 2200, 1.2, 0, 0.55);
    chord(TL.cut2, ['A2', 'E3', 'C4'], 0.6, 1.4);
    pluck(backPeak(TL.twist, TL.twist + 0.3, 1.6), 'F#4', 0.9, 0);
    k.noise(TL.spread[0], { dur: TL.spread[1] - TL.spread[0] + 0.4, color: 'pink', filter: 'lowpass', f: [[0, 400], [1.2, 1600]], gain: 0.18, a: 0.6, verb: 0.3 });
    pluck(backPeak(TL.spreadW, TL.spreadW + 0.3), 'D4', 0.7, 0, true);
    // 9 sweep back, takeaway
    air(TL.sweep[0], TL.sweep[1] - TL.sweep[0], 1300, 1.3, 0, 0.5);
    k.noise(TL.sweep[0] + 0.1, { dur: 0.7, color: 'brown', filter: 'lowpass', f: 260, gain: 0.3, a: 0.3, verb: 0.2 });
    pluck(backPeak(TL.only, TL.only + 0.4), 'E4', 0.85, 0);
    const l2 = backPeak(TL.imag, TL.imag + 0.4);
    chord(l2, ['C3', 'G3', 'C4', 'E4', 'G4', 'D5'], 1.1, 2.4); pluck(l2, 'C4', 1.0, 0);
    k.play('sparkle', l2 + 0.05, { gain: 0.8, n: 6 });
  }

  SCENE({
    init,
    // cold open: Saturn shooting back up out of the water with a huge splash, in slow motion
    cold: () => TL.bob + 0.3,
    coldSpeed: 0.35,
    draw,
    sound,
  });
})();
