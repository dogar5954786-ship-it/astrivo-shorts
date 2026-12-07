// "What If Jupiter Replaced the Moon?"  Flat style, structure copied from flat/examples/moon-closer.
// Scenes: A space (Moon pops away, Jupiter appears, 40x wider) -> sweep -> B shore (Jupiter fills the sky, 1,600 Moons)
// -> whiteout -> O orbit (318x heavier, Earth circles Jupiter in 37 h) -> sweep -> B shore (bulge, tides x26,000, flood)
// -> whiteout -> C space (volcanoes, Io, thank our tiny Moon).
(function () {
  const { TAU, lerp, seg, eo, eio, back, C, PL, rr, glow, spark, ball, arrow, line, text, pill, flare, burst,
    sky, planet, moonGlow, earth, city, bigNumber } = FLAT;
  let TL = null, COLD = false;
  const IO = { c: ['#fffbb0', '#f0c040', '#8a4a1a'], glow: '#ffd27a', craters: true };

  function init(T) {
    const s = T.s, w = (q, i) => T.word(q, i);
    const k26 = w('26,000', 6);
    TL = {
      intro: s(1), jupIn: [s(1) - 0.4, s(1) + 0.5], forty: w('40', 1), moonPill: w('moon', 1),
      sweep1: [s(2) - 0.2, s(2) + 0.55], rise: [s(2) + 0.25, s(2) + 1.2], todayMoon: w('sky', 2),
      n1600: w('1,600', 2), full: w('full', 2),
      white1: [s(3) - 0.4, s(3) + 0.35], cut2: s(3),
      heavy: w('318', 3), heavyTxt: w('heavier', 3), earthPill: s(3) + 0.35,
      orbitDraw: [w('moon', 4), w('moon', 4) + 0.7], circle: w('circling', 4), n37: w('37', 4),
      sweep2: [s(5) - 0.2, s(5) + 0.55], cut3: s(5),
      pull: [w('gravity', 5), w('gravity', 5) + 0.5], bulge: [w('drags', 5), w('bulge', 5) + 0.3],
      flood: [w('tides', 6), k26], k26, strong: w('stronger', 6), drown: w('drowns', 6),
      white2: [s(7) - 0.4, s(7) + 0.35], cut4: s(7),
      quake: [s(7) + 0.3, w('volcanoes', 7) + 0.2], volc: w('volcanoes', 7),
      ioIn: [s(8) - 0.2, s(8) + 0.6], io: w('io', 8), volcanic: w('volcanic', 8),
      take: [s(9) - 0.25, s(9) + 0.6], thank: w('thank', 9), tiny: w('tiny', 9),
      D: T.D,
    };
  }

  // ================= SCENE A: the Moon pops away, Jupiter takes its place =================
  function exA(x, W, H_, t) {
    const ji = seg(t, TL.jupIn[0], TL.jupIn[1]);
    sky(x, W, H_, t, { z: 1 + 0.5 * (1 - eo(ji)) + 0.04 * seg(t, TL.intro, TL.sweep1[0]), x: t * 10, y: 0 });
    const ein = eo(seg(t, TL.intro - 0.4, TL.intro + 0.6));
    const EX = W / 2, EY = lerp(1300, 1170, ein), ER = 230;
    // the Moon flies off to the upper left and shrinks to its true size next to Jupiter
    const mk = eio(seg(t, TL.jupIn[0], TL.jupIn[0] + 0.6));
    const mx = lerp(W / 2, 95, mk), my = lerp(420, 165, mk), mr = lerp(70, 9, mk);
    // Jupiter grows in where the Moon was
    const JR = 250 * back(ji, 1.3), JX = W / 2 + Math.sin(t * 0.6) * 4, JY = 470;
    if (JR > 1) planet(x, JX, JY, JR, PL.jupiter, { glowA: 0.35 });
    moonGlow(x, mx, my, mr, 0.35);
    planet(x, mx, my, mr, PL.moon);
    earth(x, EX, EY, ER, { spin: t * 0.25, t });
    // "Moon" pill on the tiny Moon
    pill(x, 120, 225, 'Moon', 30, { s: back(seg(t, TL.moonPill, TL.moonPill + 0.3)), ptr: 'up' });
    // 40x wider: a dotted arrow across Jupiter + the number
    const wa = eio(seg(t, TL.forty - 0.25, TL.forty + 0.25));
    arrow(x, line([JX, JY], [JX + 245, JY]), wa, '#7ff0ff', 9, { dots: true });
    arrow(x, line([JX, JY], [JX - 245, JY]), wa, '#7ff0ff', 9, { dots: true });
    bigNumber(x, '40× wider', W / 2, 800, 96, t, TL.forty, { seed: 41, spread: 240 });
  }

  // ================= SCENE B: city shore at night, Jupiter fills the sky =================
  function sea(x, W, H_, level, amp, hump, t) {
    const layers = [['#2f74c9', 0, 1.0, 0.0], ['#3a9be0', 26, 0.8, 1.3], ['#56c8ff', 56, 0.6, 2.4]];
    const hy = (px) => hump * Math.exp(-Math.pow((px - W / 2) / 230, 2));
    for (const [col, off, sc, ph] of layers) {
      const y0 = level + off;
      const yy = (px) => y0 - hy(px) * (1 - off / 200) + Math.sin(px * 0.018 + t * 2.2 + ph) * amp * sc + Math.sin(px * 0.041 - t * 1.4 + ph) * amp * 0.35 * sc;
      x.fillStyle = col; x.beginPath(); x.moveTo(0, H_ + 10);
      for (let i = 0; i <= 48; i++) { const px = (i / 48) * W; x.lineTo(px, yy(px)); }
      x.lineTo(W, H_ + 10); x.closePath(); x.fill();
      x.fillStyle = 'rgba(198,248,255,0.55)';
      for (let i = 0; i < 7; i++) { const px = ((i * 137 + t * 30 * (1 + sc) + off * 3) % (W + 80)) - 40; rr(x, px - 22, yy(px) - 3, 44, 8, 4); x.fill(); }
    }
  }
  function exB(x, W, H_, t) {
    const ph2 = t >= TL.cut3 - 0.5;
    const hitK = Math.max(0, 1 - Math.abs(t - TL.k26 - 0.15) / 0.75) * (t > TL.k26 ? 1 : 0);
    const shk = t > TL.k26 ? Math.sin(t * 61) * 12 * Math.max(0, 1 - (t - TL.k26) / 0.5) : 0;
    x.save(); x.translate(shk, shk * 0.4);
    sky(x, W, H_, t, { x: 200 + t * 8, y: 40, z: 1 + 0.03 * (t - TL.sweep1[0]) * (ph2 ? 0 : 1) });
    glow(x, W / 2, 1080, 620, '#6a4cff', 0.35);
    // Jupiter rises and fills the sky
    const ri = ph2 ? 1 : back(seg(t, TL.rise[0], TL.rise[1]), 1.1);
    const JX = W / 2, JY = lerp(1300, 500, ri), JR = 270;
    glow(x, JX, JY, JR * 1.9, '#ffb070', 0.22 + 0.25 * hitK);
    planet(x, JX, JY, JR, PL.jupiter, { glowA: 0.35 });
    // today's Moon for scale (phase 1)
    if (!ph2) {
      const tm = back(seg(t, TL.todayMoon - 0.2, TL.todayMoon + 0.1));
      moonGlow(x, 92, 150, 9 * tm, 0.6); planet(x, 92, 150, 9 * tm, PL.moon);
      pill(x, 118, 205, 'our Moon', 28, { s: back(seg(t, TL.todayMoon, TL.todayMoon + 0.3)), ptr: 'up' });
      bigNumber(x, '1,600', W / 2 + 40, 110, 104, t, TL.n1600, { seed: 16, spread: 200 });
      const fm = back(seg(t, TL.full, TL.full + 0.3));
      if (fm > 0) { x.save(); x.translate(W / 2 + 40, 182); x.scale(fm, fm); text(x, 'full Moons', 0, 0, 40, '#ffffff'); x.restore(); }
    }
    // city on the shore
    const G = 1085;
    for (const b of city(W)) {
      const top = G - b.h;
      x.fillStyle = b.c; rr(x, b.x, top, b.w, b.h + 40, 8); x.fill();
      x.fillStyle = 'rgba(255,255,255,0.08)'; rr(x, b.x + 4, top + 4, b.w * 0.3, b.h, 6); x.fill();
      const q = H.rng(b.win);
      for (let wy = top + 18; wy < G - 20; wy += 30) for (let wx = b.x + 10; wx < b.x + b.w - 16; wx += 20) {
        if (!q.chance(0.55)) continue;
        x.fillStyle = q.chance(0.8) ? 'rgba(255,214,90,0.9)' : 'rgba(150,230,255,0.8)'; rr(x, wx, wy, 9, 13, 3); x.fill();
      }
    }
    // the sea: a bulge under Jupiter, then a wall of water
    const bu = ph2 ? eio(seg(t, TL.bulge[0], TL.bulge[1])) : 0, fl = ph2 ? eio(seg(t, TL.flood[0], TL.flood[1] + 0.4)) : 0;
    const level = lerp(1125, 1060, fl), hump = lerp(0, 120, bu) + lerp(0, 420, fl) + 20 * hitK, amp = lerp(8, 24, Math.max(bu * 0.5, fl)) + 8 * hitK;
    sea(x, W, H_, level, amp, hump, t);
    if (ph2) {
      // pull arrow, Jupiter -> sea
      const fade = 1 - seg(t, TL.k26 - 0.35, TL.k26 - 0.05);
      const pa = eio(seg(t, TL.pull[0], TL.pull[1]));
      arrow(x, line([JX, JY + JR + 14], [JX, level - hump - 40]), pa, '#7ff0ff', 10, { dots: true, a: 0.9 * fade });
      pill(x, JX + 120, (JY + JR + level - hump) / 2, 'pull', 30, { s: back(seg(t, TL.pull[1] - 0.1, TL.pull[1] + 0.2)) * fade, bg: C.cyan });
      // the key hit
      if (t > TL.k26 - 0.05 && !COLD) {
        flare(x, W / 2, 400, hitK * 0.8, t);
        const pop = 1 + 0.22 * Math.sin(seg(t, TL.k26, TL.k26 + 0.35) * Math.PI);
        const sc = back(seg(t, TL.k26 - 0.05, TL.k26 + 0.25), 1.6) * pop;
        x.save(); x.translate(W / 2, 390); x.scale(sc, sc); text(x, '×26,000', 0, 0, 124, C.yellow); x.restore();
        const ws = back(seg(t, TL.strong, TL.strong + 0.3));
        x.save(); x.translate(W / 2, 485); x.scale(ws, ws); text(x, 'stronger tides', 0, 0, 50, '#ffffff'); x.restore();
        burst(x, W / 2, 390, (t - TL.k26) * 1.0, 97, 320);
      }
      pill(x, W / 2, 860, 'cities underwater', 34, { s: back(seg(t, TL.drown, TL.drown + 0.3)) * (COLD ? 0 : 1), bg: C.red, fg: '#ffffff' });
    }
    x.restore();
    const fl2 = Math.max(0, 1 - Math.abs(t - (TL.k26 + 0.05)) / 0.25);
    if (fl2 > 0) { x.fillStyle = H.rgba('#fff6d0', 0.35 * fl2); x.fillRect(0, 0, W, H_); }
  }

  // ================= SCENE O: Earth becomes Jupiter's moon =================
  function exO(x, W, H_, t) {
    const zin = eio(seg(t, TL.cut2 - 0.1, TL.cut2 + 0.9));
    sky(x, W, H_, t, { x: 400 + t * 12, y: 30, z: lerp(1.6, 1, zin) + 0.03 * (t - TL.cut2) });
    const JX = W / 2, JY = 560, JR = 210 * lerp(1.3, 1, zin), ER = 22;
    const RX = 262, RY = 84, TILT = -0.1;
    const om = eio(seg(t, TL.circle - 0.1, TL.circle + 0.5));
    const th = (t > TL.circle - 0.1 ? 1.4 * (t - TL.circle + 0.1) * om : 0) + 0.25;
    const ox = Math.cos(th) * RX, oy = Math.sin(th) * RY;
    const ex = JX + ox * Math.cos(TILT) - oy * Math.sin(TILT), ey = JY + ox * Math.sin(TILT) + oy * Math.cos(TILT);
    const behind = Math.sin(th) < 0;
    const od = eio(seg(t, TL.orbitDraw[0], TL.orbitDraw[1]));
    const orbit = (half) => {
      if (od <= 0) return;
      x.save(); x.translate(JX, JY); x.rotate(TILT); x.scale(1, RY / RX);
      x.strokeStyle = H.rgba('#7ff0ff', half === 'back' ? 0.5 : 0.9); x.lineWidth = 7; x.lineCap = 'round'; x.setLineDash([0.01, 18]);
      x.beginPath();
      if (half === 'back') x.arc(0, 0, RX, Math.PI, Math.PI + Math.PI * Math.min(1, od * 2) * (od > 0 ? 1 : 0) * 1, false);
      else x.arc(0, 0, RX, 0, Math.PI * od * 2 > Math.PI ? Math.PI : Math.PI * od * 2, false);
      x.stroke(); x.restore();
    };
    orbit('back');
    const drawEarth = () => { glow(x, ex, ey, ER * 3, '#4fc9ff', 0.35); earth(x, ex, ey, ER, { spin: t * 0.5, t }); };
    if (behind) drawEarth();
    planet(x, JX, JY, JR, PL.jupiter, { glowA: 0.35 });
    orbit('front');
    if (!behind) drawEarth();
    // labels
    const outA = 1 - seg(t, TL.orbitDraw[0] - 0.2, TL.orbitDraw[0] + 0.1);
    pill(x, ex, ey - 56, 'Earth', 28, { s: back(seg(t, TL.earthPill, TL.earthPill + 0.3)) * outA, ptr: true });
    if (outA > 0) {
      x.save(); x.globalAlpha *= outA;
      bigNumber(x, '318×', W / 2, 170, 120, t, TL.heavy, { seed: 31, spread: 260 });
      const hv = back(seg(t, TL.heavyTxt, TL.heavyTxt + 0.3));
      if (hv > 0) { x.save(); x.translate(W / 2, 262); x.scale(hv, hv); text(x, 'heavier than Earth', 0, 0, 44, '#ffffff'); x.restore(); }
      x.restore();
    }
    const mp = back(seg(t, TL.orbitDraw[0], TL.orbitDraw[0] + 0.3));
    pill(x, W / 2, 230, "Jupiter's new moon", 34, { s: mp, bg: C.cyan });
    if (t > TL.n37 - 0.1) {
      bigNumber(x, '37 hours', W / 2, 830, 88, t, TL.n37, { seed: 37, spread: 220 });
      const pa = back(seg(t, TL.n37 + 0.25, TL.n37 + 0.55));
      pill(x, W / 2, 900, 'one orbit', 28, { s: pa, bg: '#ffffff' });
    }
  }

  // ================= SCENE C: volcanoes, Io, thank our tiny Moon =================
  function exC(x, W, H_, t) {
    const zin = eio(seg(t, TL.cut4 - 0.1, TL.cut4 + 0.9));
    const ii = eio(seg(t, TL.ioIn[0], TL.ioIn[1])), tk = eio(seg(t, TL.take[0], TL.take[1]));
    sky(x, W, H_, t, { x: 600 + t * 12, y: 60 - tk * 200, z: lerp(1.5, 1, zin) });
    // Jupiter looms in the corner
    planet(x, lerp(40, -260, tk), lerp(150, -200, tk), 230, PL.jupiter, { glowA: 0.25 });
    const quake = seg(t, TL.quake[0], TL.quake[1]) * (1 - tk);
    let ex = lerp(W / 2, 220, ii), ey = lerp(610, 640, ii), er = lerp(200, 140, ii) * lerp(1.25, 1, zin);
    ex = lerp(ex, W / 2, tk); ey = lerp(ey, 1170, tk); er = lerp(er, 230, tk);
    if (quake > 0) glow(x, ex, ey, er * 1.6, '#ff6a3a', 0.35 * quake);
    earth(x, ex, ey, er, { spin: t * 0.25, quake, t });
    // Io
    if (ii > 0) {
      const ir = 92 * back(ii, 1.3), ix = lerp(530, 900, tk), iy = 600;
      glow(x, ix, iy, ir * 2.2, '#ffcf5a', 0.35);
      planet(x, ix, iy, ir, IO, { inner: () => {
        const q = H.rng(5);
        for (let i = 0; i < 7; i++) { x.fillStyle = q.chance(0.5) ? 'rgba(160,40,20,0.75)' : 'rgba(40,20,20,0.7)'; x.beginPath(); x.arc(q.range(-0.6, 0.6) * ir, q.range(-0.6, 0.6) * ir, q.range(0.06, 0.13) * ir, 0, TAU); x.fill(); }
      } });
      // plumes on the limb
      for (let i = 0; i < 3; i++) {
        const a = -2.4 + i * 0.75, bx = ix + Math.cos(a) * ir, by = iy + Math.sin(a) * ir, h = ir * (0.35 + 0.1 * Math.sin(t * 5 + i)) * ii;
        glow(x, bx, by, h * 1.3, '#fff1a0', 0.6);
        x.fillStyle = H.rgba('#ffe58a', 0.55); x.beginPath(); x.ellipse(bx + Math.cos(a) * h * 0.5, by + Math.sin(a) * h * 0.5, h * 0.35, h * 0.55, a + Math.PI / 2, 0, TAU); x.fill();
      }
      const ip = back(seg(t, TL.io, TL.io + 0.3)) * (1 - tk);
      pill(x, ix, iy - ir - 52, 'Io', 34, { s: ip, bg: C.yellow, ptr: true });
      const vp = back(seg(t, TL.volcanic, TL.volcanic + 0.3)) * (1 - tk);
      pill(x, W / 2, 830, 'most volcanic world', 34, { s: vp, bg: C.orange[1], fg: '#ffffff' });
    }
    // volcano label
    const qp = back(seg(t, TL.volc, TL.volc + 0.3)) * (1 - seg(t, TL.ioIn[0], TL.ioIn[0] + 0.3));
    pill(x, W / 2, 300, 'volcanoes everywhere', 36, { s: qp, bg: C.orange[0] });
    const hp = back(seg(t, TL.quake[0] + 0.3, TL.quake[0] + 0.6)) * (1 - seg(t, TL.ioIn[0], TL.ioIn[0] + 0.3));
    pill(x, W / 2, 900, 'inside heats up', 30, { s: hp, bg: C.red, fg: '#ffffff' });
    // takeaway: our tiny Moon pops back
    if (t > TL.take[0]) {
      const ms = back(seg(t, TL.take[0] + 0.3, TL.take[0] + 0.7), 1.4), my = 560 + Math.sin(t * 1.2) * 6;
      moonGlow(x, W / 2, my, 60 * ms, 0.4);
      planet(x, W / 2, my, 60 * ms, PL.moon);
      const l1 = back(seg(t, TL.thank, TL.thank + 0.4)), l2 = back(seg(t, TL.tiny, TL.tiny + 0.4));
      x.save(); x.translate(W / 2, 220); x.scale(l1, l1); text(x, 'Thank our', 0, 0, 62, '#ffffff'); x.restore();
      x.save(); x.translate(W / 2, 310); x.scale(l2, l2); text(x, 'tiny Moon', 0, 0, 92, C.yellow); x.restore();
      if (t > TL.tiny + 0.3) for (let i = 0; i < 7; i++) { const q = H.rng(400 + i); spark(x, q.range(60, 640), q.range(120, 460), q.range(8, 15) * (0.5 + 0.5 * Math.sin(t * 3 + i)), '#ffffff', seg(t, TL.tiny + 0.3, TL.tiny + 0.7)); }
    }
  }

  function draw(x, W, H_, t, T, L, o) {
    COLD = !!(o && o.cold);
    const sw1 = eio(seg(t, TL.sweep1[0], TL.sweep1[1])), sx1 = lerp(W + 1000, -1000, sw1);
    const sw2 = eio(seg(t, TL.sweep2[0], TL.sweep2[1])), sx2 = lerp(W + 1000, -1000, sw2);
    if (t < TL.sweep1[0] || (t < TL.sweep1[1] && sx1 > W / 2)) exA(x, W, H_, t);
    else if (t < TL.cut2) exB(x, W, H_, t);
    else if (t < TL.sweep2[0] || (t < TL.sweep2[1] && sx2 > W / 2)) exO(x, W, H_, t);
    else if (t < TL.cut4) exB(x, W, H_, t);
    else exC(x, W, H_, t);
    if (sw1 > 0 && sw1 < 1) planet(x, sx1, 640 + (sw1 - 0.5) * 140, 900, PL.jupiter, { glowA: 0.4 });
    if (sw2 > 0 && sw2 < 1) planet(x, sx2, 640 + (sw2 - 0.5) * 140, 900, PL.jupiter, { glowA: 0.4 });
    FLAT.whiteout(x, W, H_, seg(t, TL.white1[0], TL.cut2) * (1 - seg(t, TL.cut2, TL.white1[1])));
    FLAT.whiteout(x, W, H_, seg(t, TL.white2[0], TL.cut4) * (1 - seg(t, TL.cut4, TL.white2[1])));
  }

  function sound(k, T, L, S) {
    const { backPeak, pan, pluck, boop, air, chord, shimmer, tocksAlong } = S;
    // 1 Moon pops away, Jupiter appears, 40x wider
    k.play('swish', TL.jupIn[0], { gain: 0.5, minor: true });
    boop(backPeak(TL.jupIn[0], TL.jupIn[1], 1.3), 260, 1.0, 0, false);
    pluck(backPeak(TL.moonPill, TL.moonPill + 0.3), 'G4', 0.6, pan(120), true);
    tocksAlong(TL.forty - 0.25, TL.forty + 0.25, 5, 520, 40, 0.35, 0);
    pluck(backPeak(TL.forty - 0.05, TL.forty + 0.25, 1.6), 'E4', 1.0, 0); pluck(backPeak(TL.forty - 0.05, TL.forty + 0.25, 1.6) + 0.07, 'B4', 0.8, 0);
    // sweep into the shore
    air(TL.sweep1[0], TL.sweep1[1] - TL.sweep1[0], 1300, 1.3, 0, 0.5);
    k.noise(TL.sweep1[0] + 0.1, { dur: 0.8, color: 'brown', filter: 'lowpass', f: 260, gain: 0.32, a: 0.35, verb: 0.2 });
    k.noise(TL.sweep1[1] - 0.1, { dur: TL.white1[1] - TL.sweep1[1], color: 'brown', filter: 'lowpass', f: 420, gain: 0.07, a: 0.5, hold: Math.max(0.2, TL.white1[1] - TL.sweep1[1] - 1.2), bus: 'amb' });
    air(TL.rise[0], 1.0, 900, 0.5, 0, 0.7, true);
    boop(backPeak(TL.todayMoon - 0.2, TL.todayMoon + 0.1), 420, 0.7, pan(92));
    pluck(backPeak(TL.n1600 - 0.05, TL.n1600 + 0.25, 1.6), 'C4', 1.0, 0); pluck(backPeak(TL.n1600 - 0.05, TL.n1600 + 0.25, 1.6) + 0.07, 'G4', 0.8, 0.05);
    pluck(backPeak(TL.full, TL.full + 0.3), 'E4', 0.6, 0, true);
    // whiteout to the orbit view
    air(TL.white1[0], TL.white1[1] - TL.white1[0] + 0.1, 2200, 1.2, 0, 0.55);
    chord(TL.cut2, ['C3', 'G3', 'E4'], 0.6, 1.4);
    pluck(backPeak(TL.earthPill, TL.earthPill + 0.3), 'G4', 0.5, pan(600), true);
    k.play('thud', TL.heavy, { f: 70, gain: 0.6 });
    pluck(backPeak(TL.heavy - 0.05, TL.heavy + 0.25, 1.6), 'A3', 1.0, 0);
    pluck(backPeak(TL.heavyTxt, TL.heavyTxt + 0.3), 'E4', 0.6, 0, true);
    tocksAlong(TL.orbitDraw[0], TL.orbitDraw[1], 6, 600, 40, 0.3, 0);
    pluck(backPeak(TL.orbitDraw[0], TL.orbitDraw[0] + 0.3), 'D4', 0.8, 0);
    air(TL.circle, 1.2, 1000, 0.5, 0.3, 0.5, true);
    pluck(backPeak(TL.n37 - 0.05, TL.n37 + 0.25, 1.6), 'C4', 1.0, 0); pluck(backPeak(TL.n37 - 0.05, TL.n37 + 0.25, 1.6) + 0.07, 'G4', 0.8, 0);
    // sweep back to the shore
    air(TL.sweep2[0], TL.sweep2[1] - TL.sweep2[0], 1300, 1.3, 0, 0.5);
    k.noise(TL.sweep2[0] + 0.1, { dur: 0.8, color: 'brown', filter: 'lowpass', f: 260, gain: 0.32, a: 0.35, verb: 0.2 });
    k.noise(TL.sweep2[1] - 0.1, { dur: TL.white2[1] - TL.sweep2[1], color: 'brown', filter: 'lowpass', f: 420, gain: 0.07, a: 0.5, hold: Math.max(0.2, TL.white2[1] - TL.sweep2[1] - 1.2), bus: 'amb' });
    tocksAlong(TL.pull[0], TL.pull[1], 5, 760, -50, 0.35, 0);
    pluck(backPeak(TL.pull[1] - 0.1, TL.pull[1] + 0.2), 'D4', 0.7, pan(480), true);
    k.noise(TL.bulge[0], { dur: TL.bulge[1] - TL.bulge[0] + 0.3, color: 'brown', filter: 'lowpass', f: [[0, 260], [1.2, 700]], gain: 0.25, a: 0.8, verb: 0.2 });
    // 6 THE KEY HIT: tides x26,000 (quiet gap just before)
    S.hit(TL.k26);
    k.noise(TL.k26, { dur: 1.6, color: 'brown', filter: 'lowpass', f: 500, gain: 0.3, a: 0.05, hold: 0.6, verb: 0.3 });
    pluck(backPeak(TL.strong, TL.strong + 0.3), 'E4', 0.7, 0, true);
    k.play('thud', TL.drown, { f: 90, gain: 0.45 });
    // whiteout to space
    air(TL.white2[0], TL.white2[1] - TL.white2[0] + 0.1, 2200, 1.2, 0, 0.55);
    chord(TL.cut4, ['A2', 'E3', 'C4'], 0.6, 1.4);
    // 7 volcanoes
    k.play('thud', TL.quake[0] + 0.05, { f: 80, gain: 0.55 });
    k.noise(TL.quake[0] + 0.05, { dur: 1.4, color: 'brown', filter: 'lowpass', f: 180, gain: 0.22, a: 0.1, hold: 0.6 });
    { const r = H.rng(66); for (let tt = TL.quake[0] + 0.1; tt < TL.quake[1]; tt += 0.1 + r() * 0.07) k.play('tick', tt, { f: 1400 + r() * 1600, gain: 0.3, pan: (r() - 0.5) * 0.5, minor: true }); }
    pluck(backPeak(TL.volc, TL.volc + 0.3), 'D4', 0.9, 0);
    // 8 Io
    k.play('swish', TL.ioIn[0], { gain: 0.45, minor: true });
    boop(backPeak(TL.ioIn[0], TL.ioIn[1], 1.3), 480, 0.9, pan(530), false);
    pluck(backPeak(TL.io, TL.io + 0.3), 'A4', 0.7, pan(530), true);
    pluck(backPeak(TL.volcanic, TL.volcanic + 0.3), 'E4', 0.8, 0);
    // 9 takeaway
    air(TL.take[0], TL.take[1] - TL.take[0], 1000, 0.6, 0, 0.5, true);
    boop(backPeak(TL.take[0] + 0.3, TL.take[0] + 0.7, 1.4), 400, 1.0, 0, false);
    pluck(backPeak(TL.thank, TL.thank + 0.4), 'E4', 0.85, 0);
    const l2 = backPeak(TL.tiny, TL.tiny + 0.4);
    chord(l2, ['C3', 'G3', 'C4', 'E4', 'G4', 'D5'], 1.1, 2.4); pluck(l2, 'C4', 1.0, 0);
    k.play('sparkle', l2 + 0.05, { gain: 0.8, n: 6 });
  }

  SCENE({
    init,
    // cold open: the wall of water rising under Jupiter, in slow motion
    cold: () => TL.k26 - 0.3,
    coldSpeed: 0.35,
    draw,
    sound,
  });
})();
