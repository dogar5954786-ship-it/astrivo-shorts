// Astrivo Short 2026-12-10-1: "Does the Moon Protect Earth?"  Flat style, copied from flat/examples/moon-closer.
// Scene A: the cratered Moon, Earth's ~200, an asteroid smashes into the Moon (cold open).
// Scene B: Earth's scars get erased, the Moon keeps its scars.  Scene C: the tiny shield, 13x target, the sky.
(function () {
  const { TAU, cl, lerp, seg, eo, eio, back, C, PL, glow, spark, crescent, ball, arrow, line, text, pill, flare, burst,
    sky, planet, moonGlow, earth, rock, trail, badge } = FLAT;
  let TL = null, COLD = false;
  const pop = (t, t0, s = 1.6) => back(seg(t, t0, t0 + 0.3), s);

  function init(T) {
    const s = T.s, w = (q, i) => T.word(q, i);
    const boom = w('shielding', 2) + 0.3;
    TL = {
      intro: s(1), craters: [w('face', 1), w('million', 1) + 0.3], count: [w('over', 1), w('million', 1)], million: w('million', 1),
      kmPill: w('wider', 1),
      pull: [s(2) - 0.25, s(2) + 0.7], e200: w('200', 2), so: w('so', 2), ast0: w('so', 2) - 0.35, boom, right: w('right', 2),
      not: w('not', 3), sweep: [w('really', 3) + 0.05, w('really', 3) + 0.8],
      hit: [w('hit', 3), w('more', 3) + 0.25], rain: w('rain', 3), wind: w('wind', 3), plates: w('plates', 3), erase: [w('erased', 3), w('scars', 3) + 0.3],
      move4: [s(4) - 0.2, s(4) + 0.6], air: w('air', 4), scar: w('scar', 4), billions: w('billions', 4),
      white: [s(5) - 0.35, s(5) + 0.3], c5: s(5), shield: w('shield', 5), tiny: w('tiny', 5),
      target: w('target', 6), key: w('13', 6), gravity: w('gravity', 6), pulls: w('pulls', 6),
      every: w('every', 7), tons: w('100', 7), stream: s(7) - 0.2, burns: w('burns', 8), air8: w('air', 8),
      real: w('real', 9), moon9: w('moon', 9), sky: w('sky', 9), D: T.D,
    };
  }

  // fixed crater sets (unit-disk coordinates)
  let MC = null, EC = null;
  function moonCraters() {
    if (MC) return MC;
    const r = H.rng(1010); MC = [];
    for (let i = 0; i < 90; i++) { const a = r.range(0, TAU), d = Math.sqrt(r.range(0, 1)) * 0.9; MC.push({ x: Math.cos(a) * d, y: Math.sin(a) * d, r: r.range(0.03, 0.11), k: r.range(0, 1) }); }
    MC.sort((p, q) => p.k - q.k); return MC;
  }
  function earthCraters() {
    if (EC) return EC;
    const r = H.rng(2020); EC = [];
    for (let i = 0; i < 16; i++) { const a = r.range(0, TAU), d = Math.sqrt(r.range(0, 1)) * 0.8; EC.push({ x: Math.cos(a) * d, y: Math.sin(a) * d, r: r.range(0.06, 0.13), k: i / 16 }); }
    return EC;
  }
  function craterDots(x, R, list, n, col, scaleFn) {
    for (let i = 0; i < n && i < list.length; i++) {
      const c = list[i], sc = scaleFn ? scaleFn(c, i) : 1; if (sc <= 0) continue;
      const qx = c.x * R, qy = c.y * R, cr = c.r * R * sc;
      x.fillStyle = col; x.beginPath(); x.arc(qx, qy, cr, 0, TAU); x.fill();
      crescent(x, qx, qy, cr, -cr * 0.3, -cr * 0.3, 'rgba(255,255,255,0.28)');
    }
  }
  // the Moon with n extra craters (+ optional fresh impact crater)
  function moonC(x, cx, cy, r, n, o = {}) {
    moonGlow(x, cx, cy, r, o.glowA == null ? 0.32 : o.glowA);
    planet(x, cx, cy, r, PL.moon, { inner: () => {
      craterDots(x, r, moonCraters(), n, 'rgba(70,58,140,0.42)', o.popT != null ? (c, i) => back(cl(o.popT * 1.0 - i / Math.max(1, n) * 0.0), 1.6) : null);
      if (o.fresh > 0) {
        const fx = -0.45 * r, fy = -0.5 * r, fr = 0.3 * r * back(cl(o.fresh * 3), 1.4);
        x.fillStyle = 'rgba(55,40,120,0.7)'; x.beginPath(); x.arc(fx, fy, fr, 0, TAU); x.fill();
        crescent(x, fx, fy, fr, -fr * 0.3, -fr * 0.3, 'rgba(255,255,255,0.35)');
        glow(x, fx, fy, fr * 2.2, '#ffb070', 0.7 * Math.max(0, 1 - o.fresh));
      }
    } });
  }

  // ================= SCENE A =================
  const ASTA = [820, 240], EA = [300, 780], MF = [540, 510], MR2 = 80;
  function exA(x, W, H_, t) {
    const ein = eo(seg(t, TL.intro - 0.4, TL.intro + 0.8));
    const pu = eio(seg(t, TL.pull[0], TL.pull[1]));
    const sl = eio(seg(t, TL.so, TL.boom - 0.05));
    const sh = FLAT.shake ? FLAT.shake(t, TL.boom, 14, 0.5) : 0;
    x.save(); x.translate(sh, sh * 0.5);
    sky(x, W, H_, t, { z: (1 + 0.6 * (1 - ein)) * lerp(1.15, 1, pu), x: t * 10, y: -pu * 80 });
    planet(x, 610 - t * 4, 180 + pu * 40, 22, PL.coral, { glowA: 0.2 });

    // Earth rises in seg 2
    const ey = lerp(1500, EA[1], eo(seg(t, TL.pull[0] + 0.1, TL.pull[1] + 0.2)));
    if (pu > 0) earth(x, EA[0], ey, 200, { spin: t * 0.25, t });

    // the Moon
    const mx = lerp(lerp(360, 560, pu), MF[0], sl), my = lerp(lerp(560, 300, pu), MF[1], sl);
    const mr = lerp(230 * (0.85 + 0.15 * ein), MR2, pu) * (0.75 + 0.25 * back(seg(t, TL.intro - 0.4, TL.intro + 0.3), 1.3));
    const nC = Math.round(90 * eio(seg(t, TL.craters[0], TL.craters[1])));
    const fresh = t > TL.boom ? (t - TL.boom) : 0;
    moonC(x, mx, my, mr, nC, { fresh, glowA: 0.3 + (fresh > 0 ? 0.4 * Math.max(0, 1 - fresh) : 0) });

    // counter + pill (seg 1)
    const outA = seg(t, TL.pull[0], TL.pull[0] + 0.3);
    if (t > TL.count[0] - 0.1 && outA < 1 && !COLD) {
      const v = Math.round(1000000 * H.ease.inOut(seg(t, TL.count[0], TL.million)) / 1000) * 1000;
      const land = seg(t, TL.million, TL.million + 0.35), bump = 1 + 0.2 * Math.sin(land * Math.PI) * (land > 0 ? 1 : 0);
      const ia = back(seg(t, TL.count[0] - 0.1, TL.count[0] + 0.25), 1.6) * (1 - outA);
      x.save(); x.translate(W / 2, 170); x.scale(ia * bump, ia * bump);
      text(x, v.toLocaleString('en-US') + (land > 0 ? '+' : ''), 0, 0, 96, land > 0 ? C.yellow : '#ffffff'); x.restore();
      if (land > 0) burst(x, W / 2, 170, land * 1.2, 41, 260);
      pill(x, W / 2, 252, 'craters wider than 1 km', 32, { s: pop(t, TL.kmPill) * (1 - outA), bg: '#ffffff' });
    }
    // Earth's ~200
    if (!COLD) {
      const e2 = pop(t, TL.e200) * (1 - seg(t, TL.so, TL.so + 0.25));
      if (e2 > 0) { x.save(); x.translate(EA[0], 500); x.scale(e2, e2); text(x, 'only ~200', 0, 0, 72, C.yellow); x.restore(); }
    }
    // the asteroid
    const dir = [EA[0] - ASTA[0], EA[1] - ASTA[1]], len = Math.hypot(dir[0], dir[1]), d = [dir[0] / len, dir[1] / len];
    const HIT = [MF[0] - d[0] * (MR2 + 16), MF[1] - d[1] * (MR2 + 16)];
    if (t > TL.ast0 && t < TL.boom) {
      const u = Math.pow(seg(t, TL.ast0, TL.boom), 1.5);
      const ax = lerp(ASTA[0], HIT[0], u), ay = lerp(ASTA[1], HIT[1], u), ang = Math.atan2(d[1], d[0]);
      glow(x, ax, ay, 120, '#ff9a50', 0.5);
      trail(x, ax, ay, ang, 320, 70, '#ffb070', 0.95);
      rock(x, ax, ay, 40, 9, t * 3);
    }
    if (t >= TL.boom) {
      const age = t - TL.boom;
      burst(x, HIT[0], HIT[1], age * 1.1, 55, 200);
      flare(x, HIT[0], HIT[1], Math.max(0, 1 - age / 0.9), t);
      glow(x, HIT[0], HIT[1], 200, '#fff6d0', 0.9 * Math.max(0, 1 - age / 0.5));
      for (let i = 0; i < 10; i++) { const q = H.rng(700 + i), a = q.range(-3.4, -0.4) + 0.3, sp = q.range(80, 260) * Math.min(age, 1.2);
        if (age < 1.2) rock(x, HIT[0] + Math.cos(a) * sp, HIT[1] + Math.sin(a) * sp, q.range(4, 9) * (1 - age / 1.2), 30 + i, age * 4); }
    }
    // "our shield... right?" then the red X
    if (!COLD) {
      pill(x, 380, 400, 'our shield?', 34, { s: pop(t, TL.right) * (1 - seg(t, TL.not, TL.not + 0.2)), bg: C.cyan });
      badge(x, MF[0] - 70, MF[1] - 70, 40, false, pop(t, TL.not, 1.8));
    }
    x.restore();
    const fl = Math.max(0, 1 - Math.abs(t - TL.boom - 0.03) / 0.22);
    FLAT.flash(x, W, H_, fl);
  }

  // ================= SCENE B: scars erased vs scars kept =================
  function exB(x, W, H_, t) {
    const m = eio(seg(t, TL.move4[0], TL.move4[1]));
    sky(x, W, H_, t, { x: 300 + t * 12, y: 30, z: 1 + 0.05 * seg(t, TL.sweep[0], TL.white[0]) });
    const ex = lerp(360, 190, m), ey = 640, er = lerp(230, 140, m);
    earth(x, ex, ey, er, { spin: t * 0.3, t });
    // craters on Earth: pop on "hit", shrink away on "erased"
    const hk = seg(t, TL.hit[0], TL.hit[1]), ek = seg(t, TL.erase[0], TL.erase[1]);
    if (hk > 0) {
      x.save(); x.beginPath(); x.arc(ex, ey, er, 0, TAU); x.clip(); x.translate(ex, ey);
      craterDots(x, er, earthCraters(), 16, 'rgba(90,60,60,0.55)', (c, i) => back(cl(hk * 1.6 - c.k), 1.6) * (1 - eio(cl(ek * 1.5 - c.k * 0.5))));
      x.restore();
    }
    // rain / wind / plates
    const out3 = seg(t, TL.move4[0], TL.move4[0] + 0.25);
    pill(x, 150, 270, 'rain', 34, { s: pop(t, TL.rain) * (1 - out3), bg: C.cyan });
    pill(x, 360, 220, 'wind', 34, { s: pop(t, TL.wind) * (1 - out3), bg: '#ffffff' });
    pill(x, 560, 270, 'plates', 34, { s: pop(t, TL.plates) * (1 - out3), bg: C.orange[0] });
    if (ek > 0 && out3 < 1) {
      const s2 = pop(t, TL.erase[0]) * (1 - out3);
      x.save(); x.translate(W / 2, 360); x.scale(s2, s2); text(x, 'scars erased', 0, 0, 54, C.yellow); x.restore();
      for (let i = 0; i < 5; i++) { const q = H.rng(90 + i); spark(x, ex + q.range(-0.7, 0.7) * er, ey + q.range(-0.7, 0.7) * er, q.range(8, 14), '#ffffff', 1 - seg(t, TL.erase[0] + 0.3 + i * 0.1, TL.erase[1] + 0.4)); }
    }
    // the Moon slides in with all its scars
    if (m > 0) {
      const mx = lerp(900, 520, m), mr = 150;
      moonC(x, mx, ey, mr, 90, {});
      pill(x, mx, ey - mr - 50, 'no air', 34, { s: pop(t, TL.air), bg: '#ffffff' });
      const sc = pop(t, TL.scar);
      if (sc > 0) glow(x, mx, ey, mr * 1.4, C.yellow, 0.25 * sc * (0.7 + 0.3 * Math.sin(t * 6)));
      const bl = pop(t, TL.billions);
      if (bl > 0) {
        x.save(); x.translate(W / 2, 200); x.scale(bl, bl); text(x, 'BILLIONS', 0, 0, 92, C.yellow); text(x, 'of years', 0, 74, 46, '#ffffff'); x.restore();
        burst(x, W / 2, 200, (t - TL.billions) * 1.1, 17, 260);
      }
      pill(x, ex, ey + er + 46, 'erased', 30, { s: pop(t, TL.move4[1]), bg: C.cyan });
      pill(x, mx, ey + mr + 46, 'kept', 30, { s: pop(t, TL.scar), bg: C.yellow });
    }
  }

  // ================= SCENE C: the tiny shield, the big target, the sky =================
  const E = [360, 820], ER = 230, MC2 = [540, 440], MRC = 46;
  let ROCKS = null;
  function rocks() {
    if (ROCKS) return ROCKS;
    const r = H.rng(4242); ROCKS = [];
    for (let i = 0; i < 70; i++) ROCKS.push({ dt: i * 0.13 + r.range(0, 0.08), a: r.range(-2.9, -0.25), s: r.range(5, 11), dur: r.range(0.9, 1.3), seed: 50 + i });
    return ROCKS;
  }
  function exC(x, W, H_, t) {
    const keyK = Math.max(0, 1 - Math.abs(t - TL.key - 0.15) / 0.75) * (t > TL.key ? 1 : 0);
    const shk = FLAT.shake(t, TL.key, 12, 0.5);
    x.save(); x.translate(shk, shk * 0.4);
    const zz = 1 + 0.08 * seg(t, TL.c5, TL.D);
    sky(x, W, H_, t, { x: 600 + t * 10, y: 50, z: zz });
    // halo (the sky as a shield)
    const skyK = eio(seg(t, TL.sky - 0.1, TL.sky + 0.5)), burnK = eio(seg(t, TL.burns - 0.1, TL.burns + 0.4));
    if (burnK > 0) glow(x, E[0], E[1], ER * 1.6, '#7ff0ff', 0.25 * burnK + 0.25 * skyK);
    earth(x, E[0], E[1], ER, { spin: t * 0.22, t, glowA: 0.3 + 0.2 * burnK });
    if (skyK > 0) {
      x.save(); x.strokeStyle = H.rgba('#9ff7ff', 0.7 * skyK); x.lineWidth = 14 + 4 * Math.sin(t * 5); x.beginPath(); x.arc(E[0], E[1], ER * 1.1, 0, TAU); x.stroke(); x.restore();
    }
    // target rings around Earth
    const tg = eio(seg(t, TL.target - 0.05, TL.key - 0.3)), tgOut = seg(t, TL.every - 0.3, TL.every);
    if (tg > 0 && tgOut < 1) {
      x.save(); x.globalAlpha *= 1 - tgOut; x.lineCap = 'round'; x.setLineDash([0.01, 18]);
      for (const [f, col] of [[1.2, C.red], [1.42, '#ffffff']]) { x.strokeStyle = col; x.lineWidth = 9; x.beginPath(); x.arc(E[0], E[1], ER * f, -Math.PI / 2, -Math.PI / 2 + TAU * tg); x.stroke(); }
      x.setLineDash([]); x.restore();
    }
    // the Moon: small, with a tiny dotted shield
    const mFloat = Math.sin(t * 1.1) * 6;
    moonC(x, MC2[0], MC2[1] + mFloat, MRC, 90, {});
    const shOut = seg(t, TL.target - 0.2, TL.target + 0.1);
    const shA = eio(seg(t, TL.shield, TL.shield + 0.5));
    if (shA > 0 && shOut < 1) {
      x.save(); x.globalAlpha *= 1 - shOut; x.strokeStyle = C.cyan; x.lineWidth = 7; x.lineCap = 'round'; x.setLineDash([0.01, 13]);
      x.beginPath(); x.arc(MC2[0], MC2[1] + mFloat, MRC + 26, -Math.PI / 2, -Math.PI / 2 + TAU * shA); x.stroke(); x.restore();
      pill(x, MC2[0] - 20, MC2[1] - 120, 'shield?', 34, { s: pop(t, TL.shield) * (1 - shOut), bg: C.cyan });
      pill(x, MC2[0] - 30, MC2[1] + 100, 'tiny!', 36, { s: pop(t, TL.tiny, 1.9) * (1 - shOut), bg: C.red, fg: '#ffffff' });
    }
    // the key hit: 13x
    const kOut = seg(t, TL.every - 0.3, TL.every);
    if (t > TL.key - 0.05 && kOut < 1 && !COLD) {
      x.save(); x.globalAlpha *= 1 - kOut;
      flare(x, W / 2, 250, keyK * 0.8, t);
      const pp = 1 + 0.22 * Math.sin(seg(t, TL.key, TL.key + 0.35) * Math.PI);
      const s = back(seg(t, TL.key - 0.05, TL.key + 0.25), 1.6) * pp;
      x.save(); x.translate(W / 2, 240); x.scale(s, s); text(x, '13×', 0, 0, 150, C.yellow); x.restore();
      const ws = pop(t, TL.key + 0.3);
      x.save(); x.translate(W / 2, 345); x.scale(ws, ws); text(x, 'bigger target', 0, 0, 50, '#ffffff'); x.restore();
      burst(x, W / 2, 240, (t - TL.key) * 1.0, 97, 320);
      x.restore();
    }
    // gravity pulls rocks in (3 curved dotted arrows + rocks riding them)
    const gOut = seg(t, TL.every - 0.3, TL.every);
    const paths = [[[40, 520], [150, 470], [190, 560], [215, 640]], [[700, 640], [640, 560], [560, 600], [520, 660]], [[90, 1040], [60, 900], [110, 820], [135, 800]]];
    if (t > TL.gravity - 0.1 && gOut < 1) {
      paths.forEach((P, i) => {
        const pr = eio(seg(t, TL.gravity + i * 0.12, TL.gravity + 0.5 + i * 0.12));
        arrow(x, P, pr, '#7ff0ff', 8, { dots: true, a: 0.9 * (1 - gOut) });
        const u = eio(seg(t, TL.pulls + i * 0.1, TL.pulls + 0.9 + i * 0.1));
        if (u > 0 && u < 1) { const [px, py] = FLAT.bez(P, u); rock(x, px, py, 14, 70 + i, t * 3); }
      });
      if (!COLD) pill(x, W / 2, 440, 'gravity pulls them in', 32, { s: pop(t, TL.gravity) * (1 - gOut), bg: '#ffffff' });
    }
    // the daily rain of space rock, burning up in the air
    if (t > TL.stream) {
      for (const R of rocks()) {
        const t0 = TL.stream + R.dt; if (t < t0) continue;
        const u = (t - t0) / R.dur; if (u > 1.25) continue;
        const r0 = 760, r1 = ER * 1.1, d = lerp(r0, r1, Math.min(u, 1));
        const px = E[0] + Math.cos(R.a) * d, py = E[1] + Math.sin(R.a) * d, ang = R.a + Math.PI;
        if (u < 1) {
          const hot = cl((r0 - d) / (r0 - r1) * 1.4 - 0.4);
          trail(x, px, py, ang, 40 + 90 * hot, R.s * 1.6, H.rgba(H.mix('#cfc9f5', '#ff9a40', hot)), 0.9);
          rock(x, px, py, R.s * (1 - 0.5 * hot), R.seed, t * 2);
        } else {
          const k = 1 - (u - 1) / 0.25;
          glow(x, px, py, 40, '#ffb070', 0.7 * k); spark(x, px, py, 12 * k, '#fff3c0', k);
        }
      }
    }
    // labels for seg 7-9
    const tOut = seg(t, TL.burns - 0.25, TL.burns);
    if (t > TL.every - 0.1 && tOut < 1) {
      pill(x, W / 2, 350, 'every day', 34, { s: pop(t, TL.every) * (1 - tOut), bg: C.cyan });
      if (t > TL.tons - 0.05) { x.save(); x.globalAlpha *= 1 - tOut; FLAT.bigNumber(x, '100 tons', W / 2, 240, 110, t, TL.tons, { seed: 31 }); x.restore(); }
    }
    const bOut = seg(t, TL.real - 0.25, TL.real);
    const bu = pop(t, TL.burns) * (1 - bOut);
    if (bu > 0) { x.save(); x.translate(W / 2, 250); x.scale(bu, bu); text(x, 'BURNS UP', 0, 0, 96, C.orange[1]); x.restore(); }
    pill(x, W / 2, 345, 'in the air', 34, { s: pop(t, TL.air8) * (1 - bOut), bg: '#ffffff' });
    const r1 = pop(t, TL.real), r2 = pop(t, TL.sky, 1.8);
    if (r1 > 0) { x.save(); x.translate(W / 2, 170); x.scale(r1, r1); text(x, 'our real shield:', 0, 0, 54, '#ffffff'); x.restore(); }
    if (r2 > 0) {
      x.save(); x.translate(W / 2, 275); x.scale(r2, r2); text(x, 'THE SKY', 0, 0, 112, C.yellow); x.restore();
      burst(x, W / 2, 275, (t - TL.sky) * 1.1, 23, 300);
      if (t > TL.sky + 0.4) for (let i = 0; i < 7; i++) { const q = H.rng(400 + i); spark(x, q.range(60, 660), q.range(110, 420), q.range(8, 15) * (0.5 + 0.5 * Math.sin(t * 3 + i)), '#ffffff', seg(t, TL.sky + 0.4, TL.sky + 0.8)); }
    }
    badge(x, MC2[0] + 40, MC2[1] - 40, 26, false, pop(t, TL.moon9, 1.8));
    x.restore();
    FLAT.flash(x, W, H_, Math.max(0, 1 - Math.abs(t - (TL.key + 0.05)) / 0.25));
  }

  function draw(x, W, H_, t, T, L, o) {
    COLD = !!(o && o.cold);
    const sw = eio(seg(t, TL.sweep[0], TL.sweep[1]));
    if (t < TL.sweep[0] || (t < TL.sweep[1] && !FLAT.sweepMid(sw, W))) exA(x, W, H_, t);
    else if (t < TL.c5) exB(x, W, H_, t);
    else exC(x, W, H_, t);
    if (sw > 0 && sw < 1) FLAT.sweep(x, W, H_, sw, PL.teal);
    FLAT.whiteout(x, W, H_, seg(t, TL.white[0], TL.c5) * (1 - seg(t, TL.c5, TL.white[1])));
  }

  function sound(k, T, L, S) {
    const { backPeak, pan, pluck, boop, air, chord, shimmer, tocksAlong } = S;
    // 1 craters + counter
    boop(backPeak(TL.intro - 0.4, TL.intro + 0.3, 1.3), 330, 0.9, 0);
    { const n = 14; for (let i = 0; i < n; i++) k.play('tick', lerp(TL.craters[0], TL.craters[1], i / n), { f: 1600 + i * 60, gain: 0.3, pan: (i % 3 - 1) * 0.3, minor: true }); }
    tocksAlong(TL.count[0], TL.million - 0.05, 8, 520, 45, 0.3, 0);
    pluck(TL.million, 'A3', 1.1, -0.1); pluck(TL.million + 0.07, 'E4', 1.0, 0); pluck(TL.million + 0.14, 'A4', 0.8, 0.1);
    pluck(backPeak(TL.kmPill, TL.kmPill + 0.3), 'C5', 0.5, 0, true);
    // 2 pull out, Earth's 200, the asteroid hits the Moon
    air(TL.pull[0], TL.pull[1] - TL.pull[0], 1200, 0.8, 0, 0.5);
    boop(backPeak(TL.pull[0] + 0.1, TL.pull[1] + 0.2), 280, 0.8, pan(300));
    pluck(backPeak(TL.e200, TL.e200 + 0.3, 1.6), 'E4', 0.9, pan(300));
    k.play('riser', TL.ast0, { dur: TL.boom - TL.ast0, gain: 0.6 });
    S.whoosh && S.whoosh(TL.ast0 + 0.1);
    k.play('impact', TL.boom, { gain: 0.8, pan: pan(540) });
    k.noise(TL.boom, { dur: 0.6, filter: 'highpass', f: [[0, 3000], [0.5, 900]], gain: 0.12, a: 0.005, verb: 0.3 });
    chord(TL.boom, ['D3', 'A3', 'F4'], 0.7, 1.4);
    pluck(backPeak(TL.right, TL.right + 0.3), 'G4', 0.6, pan(380), true);
    // 3 not really, sweep, craters on Earth, erased
    k.tone(TL.not, { f: 'F#3', type: 'triangle', dur: 0.3, gain: 0.18, hold: 0.1, filter: 'lowpass', f2: 900 });
    boop(backPeak(TL.not, TL.not + 0.3, 1.8), 220, 0.9, pan(470));
    air(TL.sweep[0], TL.sweep[1] - TL.sweep[0], 1300, 1.2, 0, 0.5);
    k.noise(TL.sweep[0] + 0.1, { dur: 0.7, color: 'brown', filter: 'lowpass', f: 260, gain: 0.28, a: 0.3, verb: 0.2 });
    for (let i = 0; i < 6; i++) k.play('thud', lerp(TL.hit[0], TL.hit[1], i / 6), { f: 90 + i * 8, gain: 0.3, minor: true });
    pluck(backPeak(TL.rain, TL.rain + 0.3), 'C5', 0.6, pan(150), true);
    pluck(backPeak(TL.wind, TL.wind + 0.3), 'E5', 0.6, 0, true);
    pluck(backPeak(TL.plates, TL.plates + 0.3), 'G5', 0.6, pan(560), true);
    k.play('sparkle', TL.erase[0] + 0.1, { gain: 0.7, n: 6 });
    pluck(backPeak(TL.erase[0], TL.erase[0] + 0.3), 'E4', 0.8, 0);
    // 4 the Moon keeps its scars
    air(TL.move4[0], TL.move4[1] - TL.move4[0], 900, 0.6, 0.3, 0.5, true);
    boop(backPeak(TL.move4[0], TL.move4[1]), 360, 0.8, pan(520));
    pluck(backPeak(TL.air, TL.air + 0.3), 'D4', 0.7, pan(520), true);
    const bp = backPeak(TL.billions, TL.billions + 0.3);
    pluck(bp, 'A3', 1.0, 0); pluck(bp + 0.08, 'E4', 0.8, 0); shimmer(bp + 0.05, ['E5', 'A5', 'C6'], 0.5, 0.1);
    // whiteout
    air(TL.white[0], TL.white[1] - TL.white[0] + 0.1, 2200, 1.1, 0, 0.55);
    chord(TL.c5, ['C3', 'G3', 'E4'], 0.6, 1.4);
    // 5 shield? tiny
    tocksAlong(TL.shield, TL.shield + 0.5, 5, 600, 40, 0.3, pan(540));
    pluck(backPeak(TL.shield, TL.shield + 0.3), 'C5', 0.6, pan(520), true);
    boop(backPeak(TL.tiny, TL.tiny + 0.3, 1.9), 620, 0.8, pan(510), false);
    // 6 KEY HIT: 13x
    S.hit(TL.key);
    tocksAlong(TL.gravity, TL.gravity + 0.7, 5, 700, -50, 0.3, 0);
    air(TL.pulls, 0.9, 900, 0.5, -0.2, 0.5, true);
    pluck(backPeak(TL.gravity, TL.gravity + 0.3), 'D4', 0.6, 0, true);
    // 7 the daily rain of rock
    k.play('swish', TL.every - 0.3, { gain: 0.4, minor: true });
    pluck(backPeak(TL.every, TL.every + 0.3), 'G4', 0.6, 0, true);
    const tp = backPeak(TL.tons - 0.05, TL.tons + 0.25, 1.6);
    pluck(tp, 'A3', 1.0, 0); pluck(tp + 0.08, 'E4', 0.8, 0);
    { const r = H.rng(77); for (let tt = TL.stream + 1.0; tt < TL.D - 0.3; tt += 0.28 + r() * 0.2) k.play('tick', tt, { f: 2200 + r() * 1800, gain: 0.18, pan: (r() - 0.5) * 0.6, minor: true }); }
    // 8 burns up
    k.noise(TL.burns - 0.1, { dur: 1.2, color: 'pink', filter: 'bandpass', f: [[0, 600], [1.0, 2200]], q: 0.7, gain: 0.18, a: 0.2, verb: 0.3 });
    pluck(backPeak(TL.burns, TL.burns + 0.3), 'E4', 0.9, 0);
    pluck(backPeak(TL.air8, TL.air8 + 0.3), 'B4', 0.5, 0, true);
    // 9 the sky
    pluck(backPeak(TL.real, TL.real + 0.3), 'E4', 0.8, 0);
    boop(backPeak(TL.moon9, TL.moon9 + 0.3, 1.8), 240, 0.7, pan(580));
    const sp = backPeak(TL.sky, TL.sky + 0.3, 1.8);
    chord(sp, ['C3', 'G3', 'C4', 'E4', 'G4', 'D5'], 1.1, 2.4); pluck(sp, 'C4', 1.0, 0);
    k.play('sparkle', sp + 0.05, { gain: 1, n: 8 });
  }

  SCENE({
    init,
    // cold open: the hook line plays over the asteroid smashing into the Moon, in slow motion
    cold: () => TL.boom - 0.3,
    coldSpeed: 0.35,
    draw,
    sound,
  });
})();
