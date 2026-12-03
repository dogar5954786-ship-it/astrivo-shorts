// "How Fast You'd Run on Each Planet": a buddy runs across Earth, the Moon, Mars and Jupiter.
// Side view: curved planet ground at the bottom, buddy runs on it, ground scrolls. Worlds change with planet sweeps.
// Cold open: the Jupiter step that slams down with 177 kilos.
(function () {
  const { TAU, cl, lerp, seg, eo, eio, back, C, PL, rr, glow, spark, ball, arrow, line, text, pill, flare, burst,
    sky, planet, moonGlow, earth, sun, buddy, badge, bigNumber, popIn, shake } = FLAT;
  let TL = null, COLD = false;

  const G = 860, GR = 2400, BX = 270, BR = 56;     // ground top, ground circle radius, buddy x, buddy radius
  const gy = (sx) => G + GR - Math.sqrt(GR * GR - (sx - 360) * (sx - 360));

  function init(T) {
    const s = T.s, w = (q, i, fb) => T.word(q, i, fb);
    const sw = (i) => [s(i) - 0.3, s(i) + 0.45];
    TL = {
      // 1 Earth
      intro: s(1), kg70: w('70', 1), solar: w('solar', 1),
      // 2 Moon
      sw1: sw(2), moon: w('moon', 2), sixth: w('sixth', 2), kg12: w('12', 2), out2: s(3) - 0.15,
      // 3 launch
      nope: w('nope', 3), push: w('push', 3), up: w('up', 3), out3: s(4) - 0.1,
      // 4 hops
      apollo: w('apollo', 4), hopped: w('hopped', 4), kang: w('kangaroos', 4), out4: s(5) - 0.3,
      // 5 Mars
      sw2: sw(5), mars: w('mars', 5), p38: w('38', 5), control: w('control', 5), out5: s(6) - 0.2,
      // 6 Jupiter
      sw3: sw(6), jup: w('jupiter', 6), x25: w('2.5', 6, T.at(6, 0.45)), out6: s(7) + 0.1,
      // 7 slam (key hit)
      step: w('step', 7), slam: w('177', 7), knees: w('knees', 7), out7: s(8) - 0.15,
      // 8 twist, 9 sink
      twist: w('twist', 8), ground: w('ground', 8), sink: w('sink', 9), clouds: w('clouds', 9), first: w('first', 9),
      D: T.D, s3: s(3), s4: s(4), s8: s(8), s9: s(9),
    };
    TL.land = TL.out3 + 0.15;               // the big Moon launch lands at the end of segment 3
    TL.hop0 = TL.land;
  }

  const mid = (a) => (a[0] + a[1]) / 2;
  function world(t) {
    if (t < mid(TL.sw1)) return 'earth';
    if (t < mid(TL.sw2)) return 'moon';
    if (t < mid(TL.sw3)) return 'mars';
    return 'jup';
  }
  const SPEED = { earth: 330, moon: 190, mars: 300, jup: 70 };

  // ---------------- buddy motion: height above ground + squash ----------------
  const absSin = (t, t0, P) => Math.abs(Math.sin(((t - t0) / P) * Math.PI));
  function motion(t, wd) {
    let h = 0, sq = 0, P = 0.3, t0 = 0;
    if (wd === 'earth') { P = 0.3; t0 = 0; h = 24 * absSin(t, t0, P); sq = 0.1 * Math.max(0, 1 - h / 7); }
    else if (wd === 'moon') {
      if (t >= TL.push && t < TL.land) { const u = seg(t, TL.push, TL.land); h = 4 * 330 * u * (1 - u); }
      else if (t >= TL.land) { P = 0.8; h = 150 * absSin(t, TL.hop0, P); sq = 0.16 * Math.max(0, 1 - h / 12); }
      else { P = 0.8; h = 70 * absSin(t, TL.sw1[0], P); sq = 0.1 * Math.max(0, 1 - h / 8); }
    } else if (wd === 'mars') { P = 0.48; h = 60 * absSin(t, TL.sw2[0], P); sq = 0.12 * Math.max(0, 1 - h / 8); }
    else {
      // Jupiter: heavy short steps, then THE slam
      if (t < TL.slam - 0.55) { P = 0.7; h = 9 * absSin(t, TL.sw3[0], P); sq = 0.2 * Math.max(0, 1 - h / 4); }
      else if (t < TL.slam) { const u = seg(t, TL.slam - 0.55, TL.slam); h = u < 0.75 ? 46 * eo(u / 0.75) : 46 * (1 - Math.pow((u - 0.75) / 0.25, 2)); }
      else { const k = Math.max(0, 1 - (t - TL.slam) / 0.7); sq = 0.24 + 0.24 * k * (0.7 + 0.3 * Math.cos((t - TL.slam) * 30)); }
    }
    return { h, sq };
  }

  // ---------------- ground ----------------
  const GROUND = {
    earth: { c: ['#8ff0a0', '#34b86e', '#0f4e4a'], top: '#b8ffc4' },
    moon: { c: ['#e8e6ff', '#a7a2d8', '#3e3580'], top: '#ffffff' },
    mars: { c: ['#ffc09a', '#e0603a', '#5e1830'], top: '#ffd6bc' },
    jup: { c: ['#ffe2b8', '#e8a36a', '#6a2f22'], top: '#fff0d8' },
  };
  let FEAT = null;
  function feats() {
    if (FEAT) return FEAT;
    const r = H.rng(321); FEAT = [];
    for (let i = 0; i < 14; i++) FEAT.push({ x: i * 110 + r.range(-25, 25), s: r.range(0.6, 1.3), d: r.range(30, 260), k: r.int ? r.int(0, 3) : Math.floor(r.range(0, 3)) });
    return FEAT;
  }
  function ground(x, W, H_, t, wd, solid) {
    const P = GROUND[wd], scroll = t * SPEED[wd];
    const g = x.createLinearGradient(0, G - 20, 0, H_);
    g.addColorStop(0, P.c[0]); g.addColorStop(0.18, P.c[1]); g.addColorStop(1, P.c[2]);
    x.save(); x.globalAlpha *= solid;
    x.fillStyle = g; x.beginPath(); x.arc(360, G + GR, GR, 0, TAU); x.fill();
    // rim light along the top
    x.strokeStyle = H.rgba(P.top, 0.7); x.lineWidth = 6; x.beginPath(); x.arc(360, G + GR, GR - 3, -Math.PI / 2 - 0.2, -Math.PI / 2 + 0.2); x.stroke();
    x.beginPath(); x.arc(360, G + GR, GR, 0, TAU); x.clip();
    const span = 14 * 110;
    for (const f of feats()) {
      const sx = (((f.x - scroll) % span) + span) % span - 120;
      if (sx < -150 || sx > W + 150) continue;
      const sy = gy(sx) + f.d;
      if (wd === 'earth') {
        if (f.d < 60) { ball(x, sx, gy(sx) - 6, 26 * f.s, ['#b8ffb0', '#3ccf74', '#127050'], { sha: 0.4 }); ball(x, sx + 26 * f.s, gy(sx) - 2, 18 * f.s, ['#b8ffb0', '#3ccf74', '#127050'], { sha: 0.4 }); }
        else { x.fillStyle = 'rgba(12,70,60,0.35)'; rr(x, sx - 40 * f.s, sy, 80 * f.s, 14, 7); x.fill(); }
      } else if (wd === 'moon' || wd === 'mars') {
        const dark = wd === 'moon' ? 'rgba(62,53,128,0.45)' : 'rgba(94,24,48,0.42)', lite = wd === 'moon' ? 'rgba(255,255,255,0.35)' : 'rgba(255,214,188,0.35)';
        const cw = 60 * f.s, ch = 14 * f.s + f.d * 0.06;
        x.fillStyle = dark; x.beginPath(); x.ellipse(sx, sy, cw, ch, 0, 0, TAU); x.fill();
        x.fillStyle = lite; x.beginPath(); x.ellipse(sx, sy + ch * 0.45, cw * 0.8, ch * 0.4, 0, 0, Math.PI); x.fill();
        if (wd === 'mars' && f.d < 80) ball(x, sx + 70, gy(sx + 70) - 8, 16 * f.s, PL.mars.c, { sha: 0.5 });
      } else {
        x.fillStyle = H.rgba(['#fff0d8', '#c4643a', '#b85030'][f.k % 3], 0.55);
        rr(x, sx - 90 * f.s, sy, 180 * f.s, 16 + f.s * 8, 12); x.fill();
      }
    }
    if (wd === 'jup') { // wide bands
      for (const [y0, hh, col, a] of [[G + 70, 34, '#c4643a', 0.5], [G + 170, 46, '#fff0d8', 0.4], [G + 290, 40, '#b85030', 0.5]]) { x.fillStyle = H.rgba(col, a); x.fillRect(0, y0, W, hh); }
    }
    x.restore();
  }
  // Jupiter's cloud deck (no ground): puffy cloud balls, drawn in front of the sinking buddy
  function clouds(x, W, t, a, front) {
    if (a <= 0) return;
    const r = H.rng(front ? 912 : 913);
    x.save(); x.globalAlpha *= a;
    for (let i = 0; i < 16; i++) {
      const ox = r.range(-60, W + 60), oy = G + (front ? r.range(10, 120) : r.range(-30, 60)), rad = r.range(50, 95);
      const cx = ((ox - t * (front ? 40 : 22)) % (W + 240) + W + 240) % (W + 240) - 120;
      ball(x, cx, oy + Math.sin(t * 1.3 + i) * 6, rad, front ? ['#fff4e0', '#f2c08a', '#b8683e'] : ['#ffe2b8', '#d88a52', '#7a3f2a'], { sha: 0.35, rima: 0.3 });
    }
    if (front) { const g = x.createLinearGradient(0, G + 60, 0, 1280); g.addColorStop(0, 'rgba(232,163,106,0.9)'); g.addColorStop(1, 'rgba(106,47,34,1)'); x.fillStyle = g; x.fillRect(0, G + 90, W, 1280); }
    x.restore();
  }

  // ---------------- background per world ----------------
  function backdrop(x, W, H_, t, wd) {
    const z = 1 + 0.04 * Math.sin(t * 0.3) + (t - TL.intro) * 0.004;
    sky(x, W, H_, t, { x: t * SPEED[wd] * 0.06, y: 0, z });
    if (wd === 'earth') {
      // the race route: Moon, Mars, Jupiter pop in a row on "solar system"
      const items = [[170, PL.moon, 34, 0], [360, PL.mars, 40, 0.15], [550, PL.jupiter, 60, 0.3]];
      for (const [px, pal, pr, dt] of items) {
        const s = back(seg(t, TL.solar + dt, TL.solar + dt + 0.35), 1.6);
        if (s <= 0) continue;
        if (pal === PL.moon) moonGlow(x, px, 240, pr * s, 0.3);
        planet(x, px, 240 + Math.sin(t * 1.5 + px) * 5, pr * s, pal, { glowA: 0.3 });
      }
      const ar = eio(seg(t, TL.solar + 0.1, TL.solar + 0.8));
      arrow(x, [[110, 330], [260, 360], [460, 360], [610, 330]], ar, '#7ff0ff', 7, { dots: true, a: 0.8 });
    } else if (wd === 'moon') {
      earth(x, 610, 96, 42, { spin: t * 0.2, t });
    } else if (wd === 'mars') {
      sun(x, 600, 190, 26, t);
      planet(x, 120, 150, 14, PL.rock);
    } else {
      // Jupiter's moons in the sky
      planet(x, 600, 150, 22, PL.venus, { glowA: 0.2 });
      planet(x, 110, 220, 15, PL.ice);
    }
  }

  // ---------------- the runner ----------------
  function runner(x, t, wd, sinkY) {
    const { h, sq } = motion(t, wd);
    const foot = gy(BX) - h + sinkY;
    const sx = 1 + sq * 1.2, sy = 1 - sq;
    const lean = wd === 'jup' ? 0.05 : (wd === 'moon' && h > 40 ? -0.1 : 0.12);
    const hurt = wd === 'jup' && t > TL.slam;
    const scared = t > TL.ground - 0.1;
    // shadow on the ground
    if (sinkY <= 0) { const a = 0.35 * Math.max(0.15, 1 - h / 300); x.fillStyle = H.rgba('#0a0830', a); x.beginPath(); x.ellipse(BX, gy(BX) + 4, BR * (1.1 - Math.min(0.6, h / 500)), 10, 0, 0, TAU); x.fill(); }
    x.save(); x.translate(BX, foot); x.scale(sx, sy); x.rotate(lean);
    buddy(x, 0, -BR * 1.08, BR, { t, col: C.teal, look: scared ? [0, 0.9] : [0.9, -0.1], worry: (hurt || scared) ? 1 : 0, armUp: scared ? 0.7 + 0.2 * Math.sin(t * 9) : (h > 60 ? 0.5 : 0), ph: 0.4 });
    x.restore();
    // sweat drops after the slam
    if (hurt && t < TL.ground) for (let i = 0; i < 3; i++) {
      const u = ((t * 1.4 + i / 3) % 1), dx = (i - 1) * 34;
      x.fillStyle = H.rgba('#9ff7ff', 0.9 * (1 - u)); x.beginPath(); x.ellipse(BX + dx + (i - 1) * 20 * u, foot - BR * 2.3 - 10 + u * 40, 7, 10, 0, 0, TAU); x.fill();
    }
    // dust puffs at hard landings
    return { foot, h };
  }

  // ---------------- labels per beat ----------------
  const fadeOut = (t, t1) => 1 - seg(t, t1, t1 + 0.2);
  function labels(x, W, t, wd) {
    if (COLD && wd !== 'jup') return;
    // 1 Earth
    pill(x, BX, 650, '70 kg runner', 34, { s: popIn(t, TL.kg70, TL.sw1[0]), bg: '#ffffff' });
    // 2 Moon
    if (!COLD) {
      pill(x, W / 2, 140, 'THE MOON', 34, { s: popIn(t, TL.moon, TL.out2), bg: '#e8e6ff' });
      const g6 = popIn(t, TL.sixth - 0.05, TL.out2);
      if (g6 > 0) { x.save(); x.translate(W / 2, 280); x.scale(g6, g6); text(x, '1/6', 0, 0, 120, C.yellow); text(x, 'of Earth\'s gravity', 0, 86, 38, '#ffffff'); x.restore(); burst(x, W / 2, 280, (t - TL.sixth) * 1.1, 61, 220); }
      const k12 = popIn(t, TL.kg12 - 0.05, TL.out2);
      if (k12 > 0) { x.save(); x.translate(W / 2, 480); x.scale(k12, k12); text(x, 'you weigh 12 kg', 0, 0, 52, '#ffffff'); x.restore(); }
      // 3 launch
      badge(x, 590, 250, 52, false, popIn(t, TL.nope, TL.out3));
      const upA = eio(seg(t, TL.push, TL.push + 0.6)) * fadeOut(t, TL.out3);
      if (upA > 0) arrow(x, [[BX - 10, gy(BX) - 140], [BX - 60, 520], [BX - 40, 330], [BX + 20, 260]], upA, C.yellow, 8, { dots: true, a: upA });
      pill(x, 500, 520, 'UP, not forward', 36, { s: popIn(t, TL.up, TL.out3), bg: C.yellow });
      // 4 bunny hops
      pill(x, W / 2, 300, 'Apollo astronauts', 34, { s: popIn(t, TL.apollo, TL.out4), bg: '#ffffff' });
      const hp = popIn(t, TL.hopped, TL.out4);
      if (hp > 0) { x.save(); x.translate(W / 2, 200); x.scale(hp, hp); text(x, 'hop! hop! hop!', 0, 0, 72, C.yellow); x.restore(); }
      // 5 Mars
      pill(x, W / 2, 140, 'MARS', 34, { s: popIn(t, TL.mars, TL.out5), bg: '#ffc09a' });
      const m38 = popIn(t, TL.p38 - 0.05, TL.out5);
      if (m38 > 0) { x.save(); x.translate(W / 2, 290); x.scale(m38, m38); text(x, '38%', 0, 0, 120, C.yellow); text(x, 'of Earth\'s gravity', 0, 86, 38, '#ffffff'); x.restore(); burst(x, W / 2, 290, (t - TL.p38) * 1.1, 62, 220); }
      badge(x, BX + 150, 620, 44, true, popIn(t, TL.control, TL.out5));
      // 6 Jupiter
      pill(x, W / 2, 140, 'JUPITER', 34, { s: popIn(t, TL.jup, TL.out6), bg: '#ffe2b8' });
      const j25 = popIn(t, TL.x25 - 0.05, TL.out6);
      if (j25 > 0) { x.save(); x.translate(W / 2, 290); x.scale(j25, j25); text(x, '×2.5', 0, 0, 120, C.yellow); text(x, 'Earth\'s gravity', 0, 86, 38, '#ffffff'); x.restore(); burst(x, W / 2, 290, (t - TL.x25) * 1.1, 63, 220); }
      pill(x, W / 2, 190, 'every step', 36, { s: popIn(t, TL.step, TL.out7), bg: '#ffffff' });
    }
    // 7 THE KEY HIT (also the cold open)
    if (t > TL.slam - 0.05 && t < TL.out7 + 0.3) {
      const k = Math.max(0, 1 - Math.abs(t - TL.slam - 0.15) / 0.8);
      flare(x, W / 2, 340, k * 0.8, t);
      const o = fadeOut(t, TL.out7);
      x.save(); x.globalAlpha *= o; bigNumber(x, '177 kg', W / 2, 340, 132, t, TL.slam, { seed: 97, spread: 330 }); x.restore();
    }
    if (!COLD) {
      pill(x, BX + 150, 640, 'ouch!', 36, { s: popIn(t, TL.knees, TL.out7), bg: C.pink, fg: '#ffffff' });
      // 8 twist
      const tw = popIn(t, TL.twist, TL.s9 + 0.2);
      if (tw > 0) { x.save(); x.translate(W / 2, 200); x.scale(tw, tw); text(x, 'TWIST!', 0, 0, 80, '#ffffff'); x.restore(); }
      badge(x, W / 2 - 230, 330, 44, false, popIn(t, TL.ground, TL.s9 + 0.2));
      const ng = popIn(t, TL.ground, TL.s9 + 0.2);
      if (ng > 0) { x.save(); x.translate(W / 2 + 40, 330); x.scale(ng, ng); text(x, 'NO GROUND', 0, 0, 72, C.yellow); x.restore(); }
      // 9 sink
      const cl1 = popIn(t, TL.clouds - 0.05);
      if (cl1 > 0) { x.save(); x.translate(W / 2, 250); x.scale(cl1, cl1); text(x, 'just gas', 0, 0, 84, C.yellow); text(x, 'and clouds', 0, 84, 60, '#ffffff'); x.restore(); burst(x, W / 2, 280, (t - TL.clouds) * 1.1, 64, 260); }
    }
  }

  function draw(x, W, H_, t, T, L, o) {
    COLD = !!(o && o.cold);
    const wd = world(t);
    const sh = shake(t, TL.slam, 16, 0.5);
    x.save(); x.translate(sh, sh * 0.5);
    backdrop(x, W, H_, t, wd);
    const melt = wd === 'jup' ? eio(seg(t, TL.ground - 0.2, TL.ground + 0.8)) : 0;
    const sinkY = wd === 'jup' ? 300 * H.ease.inOut(seg(t, TL.sink - 0.1, TL.first + 0.3)) : 0;
    clouds(x, W, t, melt, false);
    ground(x, W, H_, t, wd, 1 - melt);
    runner(x, t, wd, sinkY);
    clouds(x, W, t, melt, true);
    // impact ring at the slam
    if (wd === 'jup' && t > TL.slam && t < TL.slam + 0.6) {
      const u = (t - TL.slam) / 0.6;
      x.strokeStyle = H.rgba('#fff6d0', 0.8 * (1 - u)); x.lineWidth = 10 * (1 - u); x.beginPath(); x.ellipse(BX, gy(BX), 60 + 240 * eo(u), 14 + 40 * eo(u), 0, 0, TAU); x.stroke();
      burst(x, BX, gy(BX) - 10, (t - TL.slam) * 1.4, 33, 160);
    }
    // the Moon launch: speed streaks while flying
    labels(x, W, t, wd);
    x.restore();
    // planet sweeps between worlds
    FLAT.sweep(x, W, H_, eio(seg(t, TL.sw1[0], TL.sw1[1])), PL.moon);
    FLAT.sweep(x, W, H_, eio(seg(t, TL.sw2[0], TL.sw2[1])), PL.mars);
    FLAT.sweep(x, W, H_, eio(seg(t, TL.sw3[0], TL.sw3[1])), PL.jupiter);
    // flashes: slam and twist
    FLAT.flash(x, W, H_, Math.max(0, 1 - Math.abs(t - TL.slam - 0.03) / 0.22));
    FLAT.flash(x, W, H_, 0.6 * Math.max(0, 1 - Math.abs(t - TL.twist) / 0.2), '#ffffff');
  }

  function sound(k, T, L, S) {
    const { backPeak, pan, pluck, boop, air, chord, shimmer, tocksAlong, hit, whoosh } = S;
    // 1 Earth: light running taps, route arrow
    for (let tt = TL.intro; tt < TL.sw1[0]; tt += 0.3) k.play('tick', tt, { f: 2400, gain: 0.25, minor: true });
    pluck(backPeak(TL.kg70, TL.kg70 + 0.3), 'E4', 0.9, pan(BX));
    [0, 0.15, 0.3].forEach((dt, i) => boop(backPeak(TL.solar + dt, TL.solar + dt + 0.35, 1.6), 380 + i * 90, 0.9, pan([170, 360, 550][i])));
    tocksAlong(TL.solar + 0.1, TL.solar + 0.8, 5, 600, 50, 0.3, 0);
    // sweeps
    whoosh(TL.sw1[0], 0.75); whoosh(TL.sw2[0], 0.75); whoosh(TL.sw3[0], 0.75);
    // 2 Moon
    pluck(backPeak(TL.moon, TL.moon + 0.3), 'G4', 0.7, 0, true);
    pluck(backPeak(TL.sixth - 0.05, TL.sixth + 0.25, 1.6), 'A3', 1.0, 0); pluck(backPeak(TL.sixth - 0.05, TL.sixth + 0.25, 1.6) + 0.07, 'E4', 0.8, 0);
    pluck(backPeak(TL.kg12 - 0.05, TL.kg12 + 0.25), 'C5', 0.8, 0);
    // 3 Nope + launch
    k.play('error', TL.nope, { gain: 0.8 });
    k.tone(TL.push, { f: [[0, 160], [0.5, 640]], type: 'triangle', dur: 0.6, gain: 0.14 });
    air(TL.push, TL.land - TL.push, 1500, 0.8, pan(BX), 0.5);
    pluck(backPeak(TL.up, TL.up + 0.3), 'D5', 0.7, pan(500), true);
    k.play('thud', TL.land, { f: 110, gain: 0.45 });
    // 4 hops: a boing on every take-off
    for (let tt = TL.hop0 + 0.8; tt < TL.sw2[0] - 0.2; tt += 0.8) k.tone(tt, { f: [[0, 220], [0.25, 520]], type: 'triangle', dur: 0.3, gain: 0.08, minor: true });
    pluck(backPeak(TL.apollo, TL.apollo + 0.3), 'E4', 0.6, 0, true);
    pluck(backPeak(TL.hopped, TL.hopped + 0.3), 'G4', 0.9, 0);
    // 5 Mars
    pluck(backPeak(TL.mars, TL.mars + 0.3), 'G4', 0.7, 0, true);
    pluck(backPeak(TL.p38 - 0.05, TL.p38 + 0.25, 1.6), 'A3', 1.0, 0); pluck(backPeak(TL.p38 - 0.05, TL.p38 + 0.25, 1.6) + 0.07, 'E4', 0.8, 0);
    k.play('success', TL.control + 0.1, { gain: 0.5 });
    // 6 Jupiter: heavy steps
    pluck(backPeak(TL.jup, TL.jup + 0.3), 'D4', 0.7, 0, true);
    pluck(backPeak(TL.x25 - 0.05, TL.x25 + 0.25, 1.6), 'A2', 1.0, 0); pluck(backPeak(TL.x25 - 0.05, TL.x25 + 0.25, 1.6) + 0.07, 'E3', 0.9, 0);
    for (let tt = TL.sw3[0] + 0.7; tt < TL.slam - 0.6; tt += 0.7) k.play('thud', tt, { f: 90, gain: 0.35, minor: true });
    pluck(backPeak(TL.step, TL.step + 0.3), 'E4', 0.6, 0, true);
    // 7 THE HIT (nothing else in the 0.3 s before)
    hit(TL.slam, 1);
    k.play('hurt', TL.knees, { gain: 0.6 });
    // 8 twist
    chord(TL.twist, ['D3', 'A3', 'F4'], 0.8, 1.2);
    k.play('error', TL.ground, { f: 'F3', gain: 0.7 });
    air(TL.ground - 0.2, 1.0, 900, 0.6, 0, 0.5, true);
    // 9 sinking
    k.tone(TL.sink, { f: [[0, 420], [1.2, 90]], type: 'triangle', dur: 1.3, gain: 0.12 });
    k.noise(TL.sink, { dur: 1.4, color: 'brown', filter: 'lowpass', f: 400, gain: 0.2, a: 0.4 });
    shimmer(TL.clouds + 0.1, ['E5', 'A5', 'C6', 'E6'], 0.6, 0);
  }

  SCENE({ init, cold: () => TL.slam - 0.12, coldSpeed: 0.35, draw, sound });
})();
