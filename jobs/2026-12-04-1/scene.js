// "What If the Dino Asteroid Missed?"
// Scene A (space): the asteroid slams into Earth, fire spreads, 3 of 4 species die. Then REWIND: it flies past.
// Scene B (dino land): dinosaurs keep ruling, our tiny shrew ancestor hides, so: no apes, no cities, no humans.
// Scene C (space): dino Earth spins on for 66 million more years; "you" fade out; "WHAT IF?" loops to the start.
// Cold open: the impact itself in slow motion.
(function () {
  const { TAU, cl, lerp, seg, eo, eio, back, C, PL, rr, glow, spark, ball, arrow, line, text, pill, flare, burst,
    sky, planet, earth, rock, trail, buddy, badge, popIn, shake } = FLAT;
  let TL = null, COLD = false;

  // ---------------- timeline ----------------
  function init(T) {
    const s = T.s, w = (q, i, fb) => T.word(q, i, fb);
    TL = {
      s1: s(1), s2: s(2), s3: s(3), s4: s(4), s5: s(5), s6: s(6), s7: s(7), s8: s(8), D: T.D,
      // 1 the rock
      rockIn: s(1) - 0.4, mya: w('66', 1, s(1)), km: w('kilometer', 1, T.at(1, 0.4)), impact: w('slammed', 1, T.at(1, 0.7)) + 0.15,
      mexico: w('mexico', 1, T.at(1, 0.85)),
      // 2 the blast
      billion: w('billion', 2, T.at(2, 0.35)), bombs: w('bombs', 2, T.at(2, 0.45)), out: w('out', 2, T.at(2, 0.6)),
      species: w('species', 2, T.at(2, 0.8)), died: w('died', 2, T.at(2, 0.9)),
      // 3 rewind + miss
      rewind: w('rewind', 3, s(3)), fly: w('fly', 3, T.at(3, 0.6)), past: w('past', 3, T.at(3, 0.85)),
      // 4 dinosaurs rule
      white: [s(4) - 0.4, s(4) + 0.35], ruling: w('ruling', 4, T.at(4, 0.25)), n165: w('165', 4, T.at(4, 0.65)),
      // 5 our ancestors
      back5: [s(5) - 0.3, s(5) + 0.5], anc: w('ancestors', 5, T.at(5, 0.1)), tiny: w('tiny', 5, T.at(5, 0.3)),
      shrew: w('shrew', 5, T.at(5, 0.45)), giant: w('giant', 5, T.at(5, 0.75)), pred: w('predators', 5, T.at(5, 0.85)),
      // 6 no humans
      room: w('room', 6, s(6)), grow: w('grow', 6, T.at(6, 0.2)), apes: w('apes', 6, T.at(6, 0.5)),
      cities: w('cities', 6, T.at(6, 0.7)), humans: w('humans', 6, T.at(6, 0.9)),
      // 7 dino Earth
      sw7: [s(7) - 0.3, s(7) + 0.45], n66: w('66', 7, T.at(7, 0.3)), years7: w('years', 7, T.at(7, 0.7)), evolve: w('evolve', 7, T.at(7, 0.9)),
      // 8 loop
      missed: w('missed', 8, T.at(8, 0.3)), you: w('you', 8, T.at(8, 0.45)), wouldnt: w('wouldnt', 8, T.at(8, 0.55)), what: w('what', 8, T.at(8, 0.85)),
    };
    TL.rewEnd = TL.fly - 0.12;                    // rock is back at the start
    TL.miss = [TL.fly - 0.12, s(4) - 0.25];        // the new path that misses Earth
  }

  // ---------------- shapes ----------------
  const DINO = ['#b6f5c4', '#3fbf7f', '#14525a'];
  const REX = ['#ffc09a', '#ff6a4a', '#7a1f4f'];
  function grad(x, x0, y0, x1, y1, col) {
    const g = x.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, col[0]); g.addColorStop(0.5, col[1]); g.addColorStop(1, col[2]); return g;
  }
  function smallEye(x, ex, ey, r, worry) {
    x.fillStyle = '#ffffff'; x.beginPath(); x.arc(ex, ey, r, 0, TAU); x.fill();
    x.fillStyle = '#141638'; x.beginPath(); x.arc(ex + r * 0.2, ey + r * 0.05, r * (worry ? 0.42 : 0.58), 0, TAU); x.fill();
    x.fillStyle = '#ffffff'; x.beginPath(); x.arc(ex, ey - r * 0.2, r * 0.2, 0, TAU); x.fill();
  }
  // long-neck dinosaur; (cx, cy) = between the feet; faces right; walk = leg phase
  function sauropod(x, cx, cy, s, o = {}) {
    if (s <= 0.01) return;
    const walk = o.walk || 0, col = o.col || DINO;
    x.save(); x.translate(cx, cy); x.scale(s * (o.flip ? -1 : 1), s);
    const leg = (lx, ph, dark) => { const sw = Math.sin(walk + ph) * 10; x.fillStyle = dark ? H.rgba(H.mix(col[1], col[2], 0.55)) : col[1]; rr(x, lx - 17 + sw, -118, 34, 118, 15); x.fill(); };
    leg(-62, 0, true); leg(48, Math.PI, true);
    // tail
    x.fillStyle = grad(x, -240, -150, 0, -60, col); x.beginPath(); x.moveTo(-70, -150); x.quadraticCurveTo(-170, -130, -250, -55 + Math.sin(walk * 0.5) * 6); x.quadraticCurveTo(-160, -95, -70, -80); x.fill();
    // neck
    x.strokeStyle = grad(x, 60, -300, 120, -100, col); x.lineCap = 'round'; x.lineWidth = 36;
    x.beginPath(); x.moveTo(60, -135); x.quadraticCurveTo(130, -170, 150, -290); x.stroke();
    // body
    x.fillStyle = grad(x, -60, -200, 60, -50, col); x.beginPath(); x.ellipse(0, -125, 105, 62, 0, 0, TAU); x.fill();
    x.fillStyle = 'rgba(255,255,255,0.22)'; x.beginPath(); x.ellipse(-15, -160, 70, 18, -0.08, 0, TAU); x.fill();
    x.fillStyle = H.rgba(col[2], 0.35); x.beginPath(); x.ellipse(5, -88, 85, 22, 0, 0, TAU); x.fill();
    // spots
    x.fillStyle = 'rgba(20,82,90,0.35)'; for (const [sx, sy, r] of [[-40, -140, 12], [-5, -150, 9], [30, -135, 11], [-60, -115, 8]]) { x.beginPath(); x.arc(sx, sy, r, 0, TAU); x.fill(); }
    leg(-40, Math.PI, false); leg(70, 0, false);
    // head
    x.fillStyle = col[1]; x.beginPath(); x.ellipse(165, -298, 34, 21, 0.15, 0, TAU); x.fill();
    x.fillStyle = 'rgba(255,255,255,0.25)'; x.beginPath(); x.ellipse(160, -308, 20, 7, 0.15, 0, TAU); x.fill();
    smallEye(x, 170, -304, 8, o.worry);
    x.strokeStyle = H.rgba(col[2], 0.8); x.lineWidth = 3; x.beginPath(); x.arc(182, -292, 9, 0.2, 1.2); x.stroke();
    // crown
    if ((o.crown || 0) > 0.01) {
      x.save(); x.translate(160, -322); x.scale(o.crown, o.crown); x.rotate(0.15);
      glow(x, 0, -14, 50, C.yellow, 0.45);
      x.fillStyle = C.yellow; x.beginPath(); x.moveTo(-24, 0); x.lineTo(-26, -30); x.lineTo(-12, -16); x.lineTo(0, -36); x.lineTo(12, -16); x.lineTo(26, -30); x.lineTo(24, 0); x.closePath(); x.fill();
      x.fillStyle = '#ff8d3f'; x.fillRect(-24, -6, 48, 6);
      x.fillStyle = '#ff5d8f'; x.beginPath(); x.arc(0, -36, 5, 0, TAU); x.fill();
      x.restore();
    }
    x.restore();
  }
  // big predator (T. rex-like), faces left by default; roar 0..1 opens the jaw
  function rex(x, cx, cy, s, o = {}) {
    if (s <= 0.01) return;
    const walk = o.walk || 0, roar = o.roar || 0, col = REX;
    x.save(); x.translate(cx, cy); x.scale(-s, s);   // drawn facing right, mirrored to face left
    const leg = (lx, ph, dark) => {
      const sw = Math.sin(walk + ph) * 14;
      x.fillStyle = dark ? H.rgba(H.mix(col[1], col[2], 0.55)) : col[1];
      x.beginPath(); x.ellipse(lx, -110, 34, 52, 0.2, 0, TAU); x.fill();
      rr(x, lx - 12 + sw * 0.5, -90, 24, 90, 10); x.fill();
      x.beginPath(); x.ellipse(lx + 10 + sw * 0.5, -6, 26, 9, 0, 0, TAU); x.fill();
    };
    leg(-10, Math.PI, true);
    // tail
    x.fillStyle = grad(x, -260, -200, 0, -100, col); x.beginPath(); x.moveTo(-40, -205); x.quadraticCurveTo(-170, -190, -270, -140 + Math.sin(walk * 0.5) * 6); x.quadraticCurveTo(-160, -130, -40, -125); x.fill();
    // body
    x.save(); x.translate(10, -165); x.rotate(-0.3);
    x.fillStyle = grad(x, -60, -60, 60, 60, col); x.beginPath(); x.ellipse(0, 0, 95, 58, 0, 0, TAU); x.fill();
    x.fillStyle = 'rgba(255,255,255,0.22)'; x.beginPath(); x.ellipse(-10, -35, 60, 14, 0, 0, TAU); x.fill();
    x.fillStyle = 'rgba(255,226,190,0.55)'; x.beginPath(); x.ellipse(20, 30, 60, 18, 0, 0, TAU); x.fill();
    x.restore();
    // stripes
    x.strokeStyle = H.rgba(col[2], 0.45); x.lineWidth = 9; x.lineCap = 'round';
    for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(-50 + i * 32, -222 + i * 8); x.lineTo(-40 + i * 32, -196 + i * 8); x.stroke(); }
    leg(30, 0, false);
    // tiny arm
    x.strokeStyle = col[1]; x.lineWidth = 12; x.beginPath(); x.moveTo(80, -170); x.lineTo(108, -150 + Math.sin(walk) * 4); x.stroke();
    // head + jaw
    x.save(); x.translate(95, -250);
    x.fillStyle = col[1]; x.save(); x.translate(10, 22); x.rotate(0.35 * roar); rr(x, -20, -8, 120, 28, 12); x.fill();
    x.fillStyle = '#ffffff'; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(20 + i * 18, -8); x.lineTo(28 + i * 18, -20); x.lineTo(36 + i * 18, -8); x.fill(); }
    x.restore();
    x.fillStyle = grad(x, -20, -50, 120, 30, col); rr(x, -30, -40, 140, 62, 26); x.fill();
    x.fillStyle = '#ffffff'; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(28 + i * 18, 20); x.lineTo(36 + i * 18, 32); x.lineTo(44 + i * 18, 20); x.fill(); }
    x.fillStyle = 'rgba(255,255,255,0.25)'; rr(x, -10, -34, 80, 10, 5); x.fill();
    smallEye(x, 22, -14, 11, false);
    x.fillStyle = H.rgba(col[2], 0.9); x.beginPath(); x.moveTo(6, -30); x.lineTo(40, -24); x.lineTo(8, -20); x.fill();   // angry brow
    x.restore();
    x.restore();
  }
  // tiny furry mammal (our shrew-sized ancestor), faces right
  const FUR = ['#f4d2aa', '#b07a50', '#4a2a3a'];
  function shrew(x, cx, cy, r, t, o = {}) {
    if (r <= 0.5) return;
    x.save(); x.translate(cx, cy); x.scale(o.flip ? -1 : 1, 1);
    const tr = o.tremble ? Math.sin(t * 50) * r * 0.05 * o.tremble : 0;
    x.translate(tr, 0);
    x.strokeStyle = FUR[1]; x.lineWidth = r * 0.14; x.lineCap = 'round'; x.beginPath(); x.moveTo(-r * 0.9, -r * 0.4); x.quadraticCurveTo(-r * 1.7, -r * 0.6, -r * 1.8, -r * 1.2); x.stroke();
    for (const fx of [-0.45, 0.45]) { x.fillStyle = FUR[2]; x.beginPath(); x.ellipse(fx * r, -r * 0.08, r * 0.2, r * 0.1, 0, 0, TAU); x.fill(); }
    ball(x, 0, -r * 0.75, r, FUR, { sha: 0.45 });
    x.fillStyle = FUR[1]; x.beginPath(); x.arc(r * 0.15, -r * 1.55, r * 0.3, 0, TAU); x.fill();
    x.fillStyle = '#ffb0b8'; x.beginPath(); x.arc(r * 0.15, -r * 1.55, r * 0.16, 0, TAU); x.fill();
    x.fillStyle = FUR[0]; x.beginPath(); x.ellipse(r * 0.75, -r * 0.7, r * 0.42, r * 0.3, 0.2, 0, TAU); x.fill();
    x.fillStyle = '#ff7a9a'; x.beginPath(); x.arc(r * 1.12, -r * 0.62, r * 0.12, 0, TAU); x.fill();
    smallEye(x, r * 0.45, -r * 0.98, r * 0.24, o.worry);
    x.restore();
  }
  function apeIcon(x, cx, cy, r) {
    const A = ['#e8b08a', '#8a5a3a', '#3a2030'];
    for (const sd of [-1, 1]) { ball(x, cx + sd * r * 0.92, cy - r * 0.05, r * 0.28, A, { sha: 0.4 }); }
    ball(x, cx, cy, r, A, { sha: 0.4 });
    x.fillStyle = '#f6d2b0'; x.beginPath(); x.ellipse(cx, cy + r * 0.2, r * 0.62, r * 0.52, 0, 0, TAU); x.fill();
    x.beginPath(); x.ellipse(cx - r * 0.28, cy - r * 0.2, r * 0.3, r * 0.26, 0, 0, TAU); x.ellipse(cx + r * 0.28, cy - r * 0.2, r * 0.3, r * 0.26, 0, 0, TAU); x.fill();
    smallEye(x, cx - r * 0.28, cy - r * 0.2, r * 0.15); smallEye(x, cx + r * 0.28, cy - r * 0.2, r * 0.15);
    x.fillStyle = '#3a2030'; x.beginPath(); x.arc(cx - r * 0.1, cy + r * 0.15, r * 0.05, 0, TAU); x.arc(cx + r * 0.1, cy + r * 0.15, r * 0.05, 0, TAU); x.fill();
    x.strokeStyle = '#3a2030'; x.lineWidth = r * 0.07; x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy + r * 0.28, r * 0.2, 0.2 * Math.PI, 0.8 * Math.PI); x.stroke();
  }
  function cityIcon(x, cx, cy, r) {
    glow(x, cx, cy, r * 1.6, C.cyan, 0.25);
    const B = [[-0.95, 0.9, 0.5, '#46309a'], [-0.42, 1.5, 0.55, '#5a3fc0'], [0.17, 1.15, 0.45, '#3a2a8c'], [0.6, 0.75, 0.38, '#4a36a8']];
    for (const [bx, bh, bw, col] of B) {
      const X = cx + bx * r, top = cy + r * 0.75 - bh * r;
      x.fillStyle = col; rr(x, X, top, bw * r, bh * r, 6); x.fill();
      for (let wy = top + 10; wy < cy + r * 0.65; wy += 16) for (let wx = X + 7; wx < X + bw * r - 9; wx += 13) { x.fillStyle = ((wx * 7 + wy * 3) % 5) < 3 ? 'rgba(255,214,90,0.95)' : 'rgba(150,230,255,0.7)'; rr(x, wx, wy, 6, 8, 2); x.fill(); }
    }
    x.fillStyle = '#2d2478'; rr(x, cx - r * 1.05, cy + r * 0.72, r * 2.1, r * 0.14, 5); x.fill();
  }

  // ================= SCENE A: space, the impact, the rewind, the miss =================
  const E = [360, 880], ER = 290, PANG = -1.95;
  const P = [E[0] + Math.cos(PANG) * ER, E[1] + Math.sin(PANG) * ER];
  const S0 = [820, -160];
  const MISS = [S0, [560, 260], [260, 430], [-280, 430]];
  const bez = (Q, u) => FLAT.bez(Q, u);
  function rockState(t) {
    // returns {p:[x,y], ang, r, a, trailA} or null
    if (t < TL.impact) {
      const u = seg(t, TL.rockIn, TL.impact), k = u * u * (1.6 - 0.6 * u);
      const p = [lerp(S0[0], P[0], k), lerp(S0[1], P[1], k)];
      return { p, ang: Math.atan2(P[1] - S0[1], P[0] - S0[0]), r: lerp(30, 44, u), trailA: 1, len: lerp(160, 300, u) };
    }
    if (t < TL.s3) return null;
    if (t < TL.rewEnd) {
      const u = 1 - eio(seg(t, TL.s3, TL.rewEnd));
      const p = [lerp(S0[0], P[0], u), lerp(S0[1], P[1], u)];
      return { p, ang: Math.atan2(S0[1] - P[1], S0[0] - P[0]), r: lerp(30, 44, u), trailA: 0.6, len: 200 };
    }
    const u = eio(seg(t, TL.miss[0], TL.miss[1]));
    if (u >= 1) return null;
    const p = bez(MISS, u), q = bez(MISS, Math.min(1, u + 0.02));
    return { p, ang: Math.atan2(q[1] - p[1], q[0] - p[0]), r: 44, trailA: 1, len: 320 };
  }
  const devast = (t) => eo(seg(t, TL.impact, TL.impact + 1.4)) * (1 - eio(seg(t, TL.s3, TL.rewEnd)));
  function exA(x, W, H_, t) {
    const sh = shake(t, TL.impact, 18, 0.7);
    x.save(); x.translate(sh, sh * 0.5);
    const z = 1 + 0.06 * seg(t, 0, TL.s4) + 0.05 * Math.max(0, 1 - Math.abs(t - TL.impact) / 0.6);
    sky(x, W, H_, t, { x: t * 10, y: -t * 4, z });
    planet(x, 84, 560, 24, PL.coral, { glowA: 0.2 });
    const dv = devast(t);
    // Earth
    x.save(); x.translate(E[0], E[1]); x.scale(z, z); x.translate(-E[0], -E[1]);
    earth(x, E[0], E[1], ER, { spin: 2.1 + t * 0.05, t, glowA: 0.3 });
    if (dv > 0) {
      x.save(); x.beginPath(); x.arc(E[0], E[1], ER, 0, TAU); x.clip();
      x.fillStyle = H.rgba('#2a0c30', 0.55 * dv); x.fillRect(E[0] - ER, E[1] - ER, ER * 2, ER * 2);
      const rad = lerp(20, 520, eo(seg(t, TL.impact, TL.impact + 2.6))) * (1 - eio(seg(t, TL.s3, TL.rewEnd)) * 0.0);
      for (const [lw, col, al] of [[70, '#ff3b1c', 0.35], [34, '#ff8d3f', 0.8], [12, '#ffe28a', 0.95]]) {
        x.strokeStyle = H.rgba(col, al * dv); x.lineWidth = lw; x.beginPath(); x.arc(P[0], P[1], rad, 0, TAU); x.stroke();
      }
      glow(x, P[0], P[1], 260, '#ff7a3c', 0.8 * dv);
      x.restore();
      // smoke puffs on the limb
      const q = H.rng(44);
      for (let i = 0; i < 9; i++) {
        const a = PANG + q.range(-0.9, 0.9), d = ER + q.range(-6, 30) * dv, r0 = q.range(22, 46) * dv * (0.8 + 0.2 * Math.sin(t * 2 + i));
        ball(x, E[0] + Math.cos(a) * d, E[1] + Math.sin(a) * d, r0, ['#7a6a8a', '#4a3a5a', '#1e1430'], { sha: 0.4, rima: 0.15 });
      }
    }
    x.restore();
    // impact fireball
    if (t > TL.impact - 0.02 && dv > 0) {
      const k = Math.max(0, 1 - (t - TL.impact) / 1.6);
      glow(x, P[0], P[1], 340 * (0.4 + 0.6 * eo(seg(t, TL.impact, TL.impact + 0.5))), '#fff3b0', 0.9 * k * dv);
      burst(x, P[0], P[1], (t - TL.impact) * 1.1, 13, 360);
      flare(x, P[0], P[1], k * 0.9 * dv, t);
    }
    // the rock
    const R = rockState(t);
    if (R) {
      glow(x, R.p[0], R.p[1], R.r * 2.6, '#ff9a50', 0.5 * R.trailA);
      trail(x, R.p[0], R.p[1], R.ang, R.len, R.r * 1.9, '#ffb070', R.trailA);
      trail(x, R.p[0], R.p[1], R.ang, R.len * 0.6, R.r * 1.1, '#fff3b0', R.trailA);
      rock(x, R.p[0], R.p[1], R.r, 7, t * 2);
    }
    x.restore();
    // flash on impact
    FLAT.flash(x, W, H_, Math.max(0, 1 - Math.abs(t - TL.impact - 0.03) / 0.35) * (t > TL.impact - 0.1 ? 1.6 : 0));

    if (COLD) return;
    // ---- labels ----
    // "66 million years ago"
    const my = popIn(t, TL.mya - 0.1, TL.impact - 0.25);
    if (my > 0) { x.save(); x.translate(W / 2, 170); x.scale(my, my); text(x, '66 million', 0, 0, 84, C.yellow); text(x, 'years ago', 0, 72, 46, '#ffffff'); x.restore(); }
    // "10 km" on the rock
    if (R && t < TL.impact) pill(x, R.p[0] + 100, R.p[1] - 40, '10 km wide', 30, { s: popIn(t, TL.km, TL.impact - 0.2), bg: '#ffffff' });
    // Mexico
    pill(x, P[0] - 20, P[1] - 120, 'Mexico', 34, { s: popIn(t, TL.mexico, TL.billion - 0.3), bg: C.orange[0], ptr: true });
    // 1 billion atomic bombs
    const bs = back(seg(t, TL.billion - 0.05, TL.billion + 0.25), 1.6) * (1 - seg(t, TL.out - 0.3, TL.out - 0.1));
    if (bs > 0) {
      const pop = 1 + 0.2 * Math.sin(seg(t, TL.billion, TL.billion + 0.35) * Math.PI);
      x.save(); x.translate(W / 2, 190); x.scale(bs * pop, bs * pop); text(x, '1 BILLION', 0, 0, 100, C.yellow); x.restore();
      x.save(); x.translate(W / 2, 278); const b2 = back(seg(t, TL.bombs - 0.1, TL.bombs + 0.2)) * (1 - seg(t, TL.out - 0.3, TL.out - 0.1)); x.scale(b2, b2); text(x, 'atomic bombs', 0, 0, 48, '#ffffff'); x.restore();
      burst(x, W / 2, 190, (t - TL.billion) * 1.0, 31, 300);
    }
    // 3 of 4 species: a row of little dinosaurs, 3 get crossed out (and come back on the rewind)
    const rowA = popIn(t, TL.out - 0.1) * (1 - seg(t, TL.rewEnd - 0.1, TL.rewEnd + 0.2));
    if (rowA > 0) {
      const ta = rowA * (1 - seg(t, TL.s3 - 0.2, TL.s3)); x.save(); x.translate(W / 2, 200); x.scale(ta, ta); text(x, '3 of 4 species', 0, 0, 62, '#ffffff'); x.restore();
      const xs = [138, 286, 434, 582];
      xs.forEach((dx, i) => {
        const s = popIn(t, TL.out + i * 0.08) * 0.3 * rowA;
        sauropod(x, dx + 4, 470, s, { walk: t * 4 + i, worry: i < 3 && t > TL.died });
        const bk = popIn(t, TL.died + i * 0.12) * (1 - eio(seg(t, TL.s3 + 0.1, TL.rewEnd - 0.2)));
        if (i < 3) badge(x, dx + 38, 410, 24, false, bk);
      });
    }
    // REWIND
    const rw = popIn(t, TL.rewind - 0.05, TL.fly);
    if (rw > 0) { pill(x, W / 2, 330, '◀◀  REWIND', 44, { s: rw, bg: '#ffffff' }); }
    if (t > TL.s3 && t < TL.rewEnd) FLAT.speedLines(x, W, H_, 0.35 * Math.sin(seg(t, TL.s3, TL.rewEnd) * Math.PI), t, '#bfe9ff');
    // it misses!
    const ms = popIn(t, TL.past, TL.s4 - 0.35);
    if (ms > 0) { x.save(); x.translate(W / 2, 230); x.scale(ms, ms); text(x, 'MISSED!', 0, 0, 96, C.green); x.restore(); badge(x, E[0], E[1] - ER - 70, 34, true, ms); }
  }

  // ================= SCENE B: the dinosaur world =================
  function land(x, W, H_, t, dim) {
    sky(x, W, H_, t, { x: 300 + t * 6, y: 30 });
    const hg = x.createLinearGradient(0, 520, 0, 860); hg.addColorStop(0, 'rgba(255,141,63,0)'); hg.addColorStop(1, 'rgba(255,141,63,0.45)');
    x.fillStyle = hg; x.fillRect(0, 520, W, 340);
    // volcano
    const vx = 590 - t * 2;
    glow(x, vx, 610, 160, '#ff7a3c', 0.45 + 0.1 * Math.sin(t * 3));
    x.fillStyle = '#5a2a6a'; x.beginPath(); x.moveTo(vx - 190, 840); x.lineTo(vx - 40, 620); x.lineTo(vx + 40, 620); x.lineTo(vx + 200, 840); x.fill();
    x.fillStyle = '#ff8d3f'; x.beginPath(); x.moveTo(vx - 40, 620); x.lineTo(vx - 18, 660); x.lineTo(vx, 640); x.lineTo(vx + 20, 670); x.lineTo(vx + 40, 620); x.fill();
    for (let i = 0; i < 4; i++) { const u = (t * 0.25 + i / 4) % 1; ball(x, vx + Math.sin(i * 2 + u * 3) * 20 + u * 50, 600 - u * 220, 20 + u * 34, ['#8a7aa0', '#5a4a70', '#2a1e40'], { sha: 0.3, rima: 0.12 }); }
    // hills
    const hill = (y0, amp, f, ph, col) => { x.fillStyle = col; x.beginPath(); x.moveTo(0, H_); for (let i = 0; i <= 30; i++) { const px = (i / 30) * W; x.lineTo(px, y0 + Math.sin(px * f + ph) * amp); } x.lineTo(W, H_); x.fill(); };
    hill(800, 26, 0.012, 1 + t * 0.02, '#27606a');
    hill(860, 20, 0.018, 3 + t * 0.04, '#2f8a6a');
    hill(915, 10, 0.02, 0.5 + t * 0.06, '#3cae74');
    // ferns
    const q = H.rng(12);
    for (let i = 0; i < 7; i++) {
      const fx = ((q.range(0, 1) * (W + 200) - t * 14) % (W + 200) + W + 200) % (W + 200) - 100, fy = q.range(890, 1000), fs = q.range(0.7, 1.2);
      for (let k = -3; k <= 3; k++) { x.strokeStyle = k % 2 ? '#1f7a56' : '#2a9a62'; x.lineWidth = 9 * fs; x.lineCap = 'round'; x.beginPath(); x.moveTo(fx, fy); x.quadraticCurveTo(fx + k * 18 * fs, fy - 50 * fs, fx + k * 30 * fs, fy - (60 - Math.abs(k) * 8) * fs + Math.sin(t * 2 + k) * 3); x.stroke(); }
    }
    if (dim > 0) { x.fillStyle = H.rgba('#0a0830', 0.55 * dim); x.fillRect(0, 0, W, H_); }
  }
  function exB(x, W, H_, t) {
    const ps = t > TL.pred ? shake(t, TL.pred, 12, 0.5) : 0;
    x.save(); x.translate(ps, ps * 0.6);
    const dim = eio(seg(t, TL.room + 0.6, TL.apes - 0.1));
    land(x, W, H_, t, 0);
    // sauropod: walks in, wears the crown, then steps back into the distance
    const wi = eo(seg(t, TL.s4 - 0.4, TL.s4 + 1.4)), bk = eio(seg(t, TL.back5[0], TL.back5[1]));
    const sx = lerp(lerp(880, 400, wi), 600, bk), sy = lerp(905, 835, bk), ss = lerp(1.0, 0.5, bk);
    sauropod(x, sx, sy, ss, { walk: t * (wi < 1 ? 7 : 2.5), crown: back(seg(t, TL.ruling, TL.ruling + 0.35), 1.8) });
    // the predator stomps in
    const rin = eo(seg(t, TL.giant - 0.5, TL.pred + 0.1));
    if (rin > 0) {
      const roar = Math.max(Math.max(0, 1 - Math.abs(t - TL.pred - 0.25) / 0.5), Math.max(0, 1 - Math.abs(t - TL.grow - 0.1) / 0.45));
      rex(x, lerp(900, 480, rin), 940, 1.05, { walk: rin < 1 ? t * 9 : 0, roar });
    }
    // our tiny ancestor + its rock
    const shIn = back(seg(t, TL.anc - 0.1, TL.anc + 0.25), 1.6);
    const hide = eio(seg(t, TL.pred, TL.pred + 0.4));
    const growK = Math.sin(seg(t, TL.room - 0.1, TL.grow + 0.15) * Math.PI) * (t < TL.grow ? 1 : 1 - seg(t, TL.grow, TL.grow + 0.3));
    const tinyK = 1 - 0.25 * Math.sin(seg(t, TL.tiny, TL.tiny + 0.4) * Math.PI);
    const shr = 40 * shIn * tinyK * (1 + 0.7 * growK);
    shrew(x, lerp(200, 150, hide), 920, shr, t, { worry: t > TL.giant, tremble: hide });
    ball(x, 92, 935, 62, ['#a89ab8', '#6a5a8a', '#2a2050'], { sha: 0.45 });
    if (!COLD && dim < 0.9) {
      pill(x, 210, 780, 'our ancestor', 32, { s: popIn(t, TL.anc, TL.shrew - 0.1) * (1 - dim), bg: '#ffffff', ptr: true });
      pill(x, 210, 780, '~10 cm long', 34, { s: popIn(t, TL.shrew, TL.room) * (1 - dim), bg: C.yellow, ptr: true });
    }
    x.restore();
    if (dim > 0) { x.fillStyle = H.rgba('#0a0830', 0.6 * dim); x.fillRect(0, 0, W, H_); }
    if (COLD) return;
    // 165 million years
    const n = back(seg(t, TL.n165 - 0.05, TL.n165 + 0.3), 1.6) * (1 - seg(t, TL.s5 - 0.2, TL.s5 + 0.1));
    if (n > 0) {
      const v = Math.round(lerp(0, 165, eo(seg(t, TL.n165 - 0.05, TL.n165 + 0.6))));
      x.save(); x.translate(W / 2, 200); x.scale(n, n); text(x, v + ' million', 0, 0, 86, C.yellow); text(x, 'years of dinosaurs', 0, 74, 42, '#ffffff'); x.restore();
    }
    pill(x, W / 2, 240, 'ruling Earth', 40, { s: popIn(t, TL.ruling + 0.1, TL.n165 - 0.25), bg: C.yellow });
    // "no room to grow"
    pill(x, W / 2, 230, 'no room to grow', 40, { s: popIn(t, TL.room, TL.apes - 0.25), bg: '#ff8fb8', fg: '#ffffff' });
    // no apes, no cities, no humans
    const icons = [[140, TL.apes, 'ape'], [360, TL.cities, 'city'], [580, TL.humans, 'you']];
    for (const [ix, tw, kind] of icons) {
      const s = back(seg(t, tw - 0.15, tw + 0.2), 1.6);
      if (s <= 0) continue;
      x.save(); x.translate(ix, 330); x.scale(s, s);
      if (kind === 'ape') apeIcon(x, 0, 0, 60); else if (kind === 'city') cityIcon(x, 0, 0, 64); else buddy(x, 0, 0, 58, { t, worry: 1 });
      x.restore();
      badge(x, ix + 48, 380, 28, false, back(seg(t, tw + 0.15, tw + 0.4), 1.8));
      const lb = kind === 'ape' ? 'apes' : kind === 'city' ? 'cities' : 'humans';
      text(x, lb, ix, 440, 34, '#ffffff', {});
    }
    // THE key hit: NO HUMANS
    if (t > TL.humans - 0.05) {
      const k = Math.max(0, 1 - Math.abs(t - TL.humans - 0.2) / 0.8);
      flare(x, W / 2, 600, k * 0.9, t);
      const pop = 1 + 0.22 * Math.sin(seg(t, TL.humans, TL.humans + 0.35) * Math.PI);
      const s = back(seg(t, TL.humans - 0.05, TL.humans + 0.25), 1.6) * pop;
      x.save(); x.translate(W / 2 + shake(t, TL.humans, 10), 600); x.scale(s, s); text(x, 'NO', 0, -70, 84, '#ffffff'); text(x, 'HUMANS', 0, 40, 124, C.yellow); x.restore();
      burst(x, W / 2, 600, (t - TL.humans) * 1.0, 97, 340);
    }
  }

  // ================= SCENE C: dino Earth keeps spinning; you vanish; WHAT IF? =================
  function exC(x, W, H_, t) {
    const sh8 = eio(seg(t, TL.s8 - 0.2, TL.s8 + 0.6));
    sky(x, W, H_, t, { x: 800 + t * 12, y: 20, z: 1 + 0.08 * seg(t, TL.s7, TL.D) });
    planet(x, 610, 470, 26, PL.coral, { glowA: 0.2 });
    const ecx = 360, ecy = lerp(650, 520, sh8), er = lerp(230, 170, sh8);
    const spinK = eio(seg(t, TL.n66, TL.evolve));
    earth(x, ecx, ecy, er, { spin: t * 0.2 + spinK * 9, t });
    // the dino on top of the world
    const ds = back(seg(t, TL.evolve - 0.1, TL.evolve + 0.3), 1.5);
    sauropod(x, ecx - 8, ecy - er + 6, ds * er / 230 * 0.55, { walk: t * 3, crown: 1 });
    // the asteroid flies past again (the loop)
    const mu = eio(seg(t, TL.missed - 0.3, TL.missed + 0.9));
    if (mu > 0 && mu < 1) {
      const p = [lerp(820, -160, mu), lerp(80, 300, mu)], ang = Math.atan2(220, -980);
      glow(x, p[0], p[1], 90, '#ff9a50', 0.5);
      trail(x, p[0], p[1], ang, 280, 60, '#ffb070'); trail(x, p[0], p[1], ang, 170, 34, '#fff3b0');
      rock(x, p[0], p[1], 32, 7, t * 2);
    }
    // you
    const ys = back(seg(t, TL.you - 0.1, TL.you + 0.25), 1.6), fade = eio(seg(t, TL.wouldnt, TL.wouldnt + 0.7));
    if (ys > 0) {
      x.save(); x.globalAlpha = 1 - 0.78 * fade;
      buddy(x, 360 + Math.sin(t * 6) * 6 * fade, 800 - fade * 20, 66 * ys, { t, worry: fade > 0.2 ? 1 : 0, look: [0, -0.4] });
      x.restore();
      pill(x, 360, 690, 'you', 34, { s: popIn(t, TL.you, TL.wouldnt + 0.2), bg: C.yellow, ptr: true });
    }
    if (COLD) return;
    // +66 million years
    const n = back(seg(t, TL.n66 - 0.05, TL.n66 + 0.3), 1.6) * (1 - seg(t, TL.s8 - 0.2, TL.s8 + 0.1));
    if (n > 0) {
      const v = Math.round(lerp(0, 66, eo(seg(t, TL.n66, TL.years7 + 0.3))));
      x.save(); x.translate(W / 2, 170); x.scale(n, n); text(x, '+' + v + ' million', 0, 0, 84, C.yellow); text(x, 'more years', 0, 70, 44, '#ffffff'); x.restore();
    }
    pill(x, W / 2, 300, 'dino world', 36, { s: popIn(t, TL.evolve + 0.1, TL.s8 - 0.2), bg: C.green });
    // WHAT IF?
    const wi = back(seg(t, TL.what - 0.05, TL.what + 0.3), 1.6);
    if (wi > 0) {
      x.save(); x.translate(W / 2, 200); x.scale(wi, wi); text(x, 'WHAT IF?', 0, 0, 112, C.yellow); x.restore();
      if (t > TL.what + 0.3) for (let i = 0; i < 7; i++) { const q = H.rng(500 + i); spark(x, q.range(60, 660), q.range(90, 330), q.range(8, 15) * (0.5 + 0.5 * Math.sin(t * 3 + i)), '#ffffff', seg(t, TL.what + 0.3, TL.what + 0.7)); }
    }
  }

  function draw(x, W, H_, t, T, L, o) {
    COLD = !!(o && o.cold);
    const sw = eio(seg(t, TL.sw7[0], TL.sw7[1]));
    if (t < TL.s4) exA(x, W, H_, t);
    else if (t < TL.sw7[0] || (t < TL.sw7[1] && !FLAT.sweepMid(sw, W))) exB(x, W, H_, t);
    else exC(x, W, H_, t);
    FLAT.sweep(x, W, H_, sw, PL.teal || PL.coral);
    FLAT.whiteout(x, W, H_, seg(t, TL.white[0], TL.s4) * (1 - seg(t, TL.s4, TL.white[1])));
  }

  function sound(k, T, L, S) {
    const { backPeak, pan, pluck, boop, air, chord, shimmer, tocksAlong, whoosh } = S;
    // 1 the rock falls
    air(TL.rockIn, TL.impact - TL.rockIn, 1800, 0.9, 0.2, 0.9);
    k.play('riser', TL.impact - 1.2, { dur: 1.2, gain: 0.6 });
    pluck(backPeak(TL.mya - 0.1, TL.mya + 0.2), 'E4', 0.9, 0);
    pluck(backPeak(TL.km, TL.km + 0.3), 'C5', 0.6, pan(560), true);
    k.play('impact', TL.impact, { gain: 0.95, pan: pan(P[0]) });
    k.play('thud', TL.impact + 0.02, { f: 60, gain: 0.7 });
    k.noise(TL.impact, { dur: 2.2, color: 'brown', filter: 'lowpass', f: [[0, 600], [2.2, 150]], gain: 0.32, a: 0.02, verb: 0.3 });
    chord(TL.impact, ['A2', 'E3', 'A3', 'C4'], 1.0, 1.8);
    pluck(backPeak(TL.mexico, TL.mexico + 0.3), 'D4', 0.7, pan(P[0]), true);
    // 2 a billion bombs, 3 of 4 species
    pluck(backPeak(TL.billion - 0.05, TL.billion + 0.25, 1.6), 'A3', 1.0, 0); pluck(backPeak(TL.billion - 0.05, TL.billion + 0.25, 1.6) + 0.07, 'E4', 0.8, 0);
    k.play('impact', TL.billion, { gain: 0.45 });
    pluck(backPeak(TL.bombs - 0.1, TL.bombs + 0.2), 'C5', 0.5, 0, true);
    for (let i = 0; i < 4; i++) boop(backPeak(TL.out + i * 0.08, TL.out + i * 0.08 + 0.3, 1.6), 420 + i * 60, 0.6, pan(138 + i * 148));
    for (let i = 0; i < 3; i++) k.tone(TL.died + i * 0.12 + 0.15, { f: ['E3', 'D3', 'C3'][i], type: 'triangle', dur: 0.35, gain: 0.16, a: 0.01, filter: 'lowpass', f2: 900, pan: pan(176 + i * 148) });
    // 3 rewind + miss
    k.noise(TL.s3, { dur: TL.rewEnd - TL.s3, color: 'pink', filter: 'bandpass', f: [[0, 3200], [TL.rewEnd - TL.s3, 500]], q: 1.2, gain: 0.22, a: 0.05 });
    k.tone(TL.s3, { f: [[0, 900], [TL.rewEnd - TL.s3, 150]], type: 'sawtooth', dur: TL.rewEnd - TL.s3, gain: 0.04, filter: 'lowpass', f2: 1600 });
    pluck(backPeak(TL.rewind - 0.05, TL.rewind + 0.25), 'G4', 0.7, 0);
    whoosh(TL.miss[0] + 0.1, 0.9, 1.1);
    const mp = backPeak(TL.past, TL.past + 0.3, 1.6);
    chord(mp, ['C3', 'G3', 'C4', 'E4', 'G4'], 1.0, 1.6); pluck(mp, 'C5', 0.9, 0); pluck(mp + 0.08, 'G5', 0.7, 0.1);
    // whiteout into the dino world
    air(TL.white[0], TL.white[1] - TL.white[0] + 0.1, 2200, 1.0, 0, 0.55);
    chord(TL.s4, ['F3', 'C4', 'A4'], 0.6, 1.4);
    // 4 dinosaurs rule
    for (let i = 0; i < 4; i++) k.play('thud', TL.s4 - 0.2 + i * 0.45, { f: 70, gain: 0.3 });
    k.play('sparkle', backPeak(TL.ruling, TL.ruling + 0.35, 1.8), { gain: 0.8, n: 6 });
    pluck(backPeak(TL.ruling + 0.1, TL.ruling + 0.4), 'E4', 0.7, 0, true);
    tocksAlong(TL.n165 - 0.05, TL.n165 + 0.6, 6, 520, 40, 0.3, 0);
    pluck(backPeak(TL.n165 - 0.05, TL.n165 + 0.3, 1.6), 'A4', 0.9, 0);
    // 5 our ancestor, the predator
    k.play('swish', TL.back5[0], { gain: 0.35, minor: true });
    boop(backPeak(TL.anc - 0.1, TL.anc + 0.25, 1.6), 700, 0.9, pan(200));
    pluck(backPeak(TL.anc, TL.anc + 0.3), 'G4', 0.6, pan(210), true);
    k.tone(TL.tiny, { f: [[0, 1200], [0.2, 900]], dur: 0.22, gain: 0.08, a: 0.005 });
    pluck(backPeak(TL.shrew, TL.shrew + 0.3), 'C5', 0.6, pan(210), true);
    for (let i = 0; i < 3; i++) k.play('thud', TL.giant - 0.5 + i * 0.3, { f: 55, gain: 0.45 + i * 0.1 });
    k.play('impact', TL.pred, { gain: 0.55 });
    k.noise(TL.pred + 0.1, { dur: 0.7, color: 'brown', filter: 'bandpass', f: [[0, 300], [0.3, 180], [0.7, 120]], q: 1.2, gain: 0.35, a: 0.08, verb: 0.3 });   // roar
    // 6 no room to grow, no apes, no cities, no humans
    k.tone(TL.room, { f: [[0, 400], [0.4, 800]], type: 'triangle', dur: 0.45, gain: 0.06, a: 0.05 });
    k.noise(TL.grow + 0.05, { dur: 0.5, color: 'brown', filter: 'bandpass', f: 200, q: 1, gain: 0.3, a: 0.05 });
    k.tone(TL.grow + 0.05, { f: [[0, 800], [0.3, 300]], type: 'triangle', dur: 0.32, gain: 0.06, a: 0.01 });
    for (const tw of [TL.apes, TL.cities]) { boop(backPeak(tw - 0.15, tw + 0.2, 1.6), 380, 0.8, 0); k.tone(tw + 0.3, { f: 'D3', type: 'triangle', dur: 0.3, gain: 0.15, a: 0.01, filter: 'lowpass', f2: 900 }); }
    S.hit(TL.humans);
    // 7 dino Earth
    whoosh(TL.sw7[0], 0.8, 1.0);
    air(TL.n66, TL.evolve - TL.n66, 1300, 0.6, 0, 0.6, true);
    tocksAlong(TL.n66, TL.years7 + 0.3, 7, 500, 45, 0.3, 0);
    pluck(backPeak(TL.n66 - 0.05, TL.n66 + 0.3, 1.6), 'E4', 0.9, 0);
    boop(backPeak(TL.evolve - 0.1, TL.evolve + 0.3, 1.5), 330, 1.0, 0, false);
    k.play('sparkle', TL.evolve + 0.2, { gain: 0.6, n: 5 });
    // 8 loop
    whoosh(TL.missed - 0.3, 1.0, 0.9);
    boop(backPeak(TL.you - 0.1, TL.you + 0.25, 1.6), 450, 1.0, 0, false);
    k.tone(TL.wouldnt, { f: [[0, 660], [0.7, 220]], type: 'triangle', dur: 0.75, gain: 0.07, a: 0.05, verb: 0.4 });
    const wp = backPeak(TL.what - 0.05, TL.what + 0.3, 1.6);
    chord(wp, ['C3', 'G3', 'C4', 'E4', 'G4', 'D5'], 1.1, 2.4); pluck(wp, 'C4', 1.0, 0);
    k.play('sparkle', wp + 0.1, { gain: 0.8, n: 7 });
  }

  SCENE({
    init,
    // cold open: the asteroid hitting Earth, in slow motion, then the rewind to the start
    cold: () => TL.impact - 0.22,
    coldSpeed: 0.35,
    draw,
    sound,
  });
})();
