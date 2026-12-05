// "Why Is Space Silent?"  Flat-style scene, built on the moon-closer pattern (PIPELINE.md section 4).
// Scenes: A molecules -> dominoes (seg 1-2) | sweep | B empty space + sugar cubes (seg 3-5) | whiteout |
//         C planet explodes in silence + radio (seg 6-7, also the cold open) | sweep | D humming black hole (seg 8)
(function () {
  const { TAU, cl, lerp, seg, eo, eio, back, C, PL, rr, glow, spark, ball, bez, arrow, line, text, pill, flare, burst,
    sky, planet, buddy, badge, rock, blackhole, shake } = FLAT;
  let TL = null, COLD = false;

  function init(T) {
    const s = T.s, w = (q, i) => T.word(q, i);
    TL = {
      s1: s(1), push: w('push', 1), passed: w('passed', 1), next: w('next', 1),
      dom: w('dominoes', 2), away: w('away', 2), push2: w('push', 2), dead: w('dead', 2),
      sw1: [s(3) - 0.3, s(3) + 0.45], s3: s(3), empty: w('nothing', 3),
      cube: w('sugar', 4), air: w('air', 4), n25: w('25', 4), mol: w('molecules', 4),
      s5: s(5), deep: w('deep', 5), same: w('same', 5), one: w('1', 5), atom: w('atom', 5),
      white: [s(6) - 0.4, s(6) + 0.35], cut: s(6),
      boom: w('explode', 6), near: w('next', 6), quiet: w('nothing', 6),
      s7: s(7), astro: w('astronauts', 7), radio: w('radio', 7), light: w('light', 7), noair: w('air', 7),
      sw2: [s(8) - 0.3, s(8) + 0.45], s8: s(8), hum: w('hum', 8), o57: w('57', 8), oct: w('octaves', 8), deep8: w('deep', 8),
      D: T.D,
    };
  }

  // ---------- helpers ----------
  // flat isometric cube: front square + top + right face. inner() draws inside the front face (clipped)
  function cube(x, cx, cy, s, pal, inner) {
    if (s < 2) return;
    const d = s * 0.28, fx = cx - s / 2 - d / 2, fy = cy - s / 2 + d / 2;
    glow(x, cx, cy, s * 1.1, pal.glow, 0.35);
    // right face
    x.fillStyle = pal.right; x.beginPath(); x.moveTo(fx + s, fy); x.lineTo(fx + s + d, fy - d); x.lineTo(fx + s + d, fy + s - d); x.lineTo(fx + s, fy + s); x.closePath(); x.fill();
    // top face
    x.fillStyle = pal.top; x.beginPath(); x.moveTo(fx, fy); x.lineTo(fx + d, fy - d); x.lineTo(fx + s + d, fy - d); x.lineTo(fx + s, fy); x.closePath(); x.fill();
    // front face
    const g = x.createLinearGradient(fx, fy, fx + s, fy + s); g.addColorStop(0, pal.f0); g.addColorStop(1, pal.f1);
    x.fillStyle = g; rr(x, fx, fy, s, s, s * 0.04); x.fill();
    if (inner) { x.save(); rr(x, fx, fy, s, s, s * 0.04); x.clip(); inner(fx, fy, s); x.restore(); }
    x.fillStyle = 'rgba(255,255,255,0.28)'; rr(x, fx + s * 0.06, fy + s * 0.06, s * 0.5, s * 0.05, s * 0.025); x.fill();
  }
  const AIRC = { glow: '#56e8ff', right: 'rgba(60,150,220,0.75)', top: 'rgba(190,245,255,0.85)', f0: 'rgba(150,235,255,0.55)', f1: 'rgba(60,120,220,0.55)' };
  const SPC = { glow: '#8b5cff', right: 'rgba(70,40,150,0.8)', top: 'rgba(170,140,255,0.7)', f0: 'rgba(60,40,140,0.75)', f1: 'rgba(25,15,80,0.8)' };
  // antenna on a buddy's head
  function antenna(x, bx, by, r, t) {
    x.strokeStyle = '#cfe4ff'; x.lineWidth = r * 0.08; x.lineCap = 'round';
    x.beginPath(); x.moveTo(bx + r * 0.3, by - r * 0.85); x.lineTo(bx + r * 0.45, by - r * 1.5); x.stroke();
    glow(x, bx + r * 0.45, by - r * 1.5, r * 0.5, C.cyan, 0.5 + 0.3 * Math.sin(t * 6));
    ball(x, bx + r * 0.45, by - r * 1.5, r * 0.14, ['#ffffff', C.cyan, '#1d64b0']);
  }

  // ================= SCENE A: sound = molecules pushing each other, then dominoes =================
  const NM = 6, MX0 = 215, MDX = 78, MY = 600;
  function exA(x, W, H_, t) {
    const zin = 1 + 0.5 * (1 - eo(seg(t, TL.s1 - 0.4, TL.s1 + 0.9)));
    sky(x, W, H_, t, { z: zin * (1 + 0.04 * (t - TL.s1)), x: t * 10 });
    glow(x, W / 2, 1150, 700, '#3ccbdc', 0.25);
    const ein = eo(seg(t, TL.s1 - 0.4, TL.s1 + 0.5));
    // the buddy shouting on the left
    const bs = back(seg(t, TL.s1 - 0.4, TL.s1 + 0.1), 1.4);
    buddy(x, lerp(-80, 100, ein), MY - 10, 64 * bs, { col: C.teal, look: [1, 0], happy: t > TL.s1 ? 0 : 1, armUp: 0.3 + 0.2 * Math.sin(t * 8), t });
    // sound arcs coming out of the buddy
    if (t > TL.push - 0.3 && t < TL.away) for (let k = 0; k < 3; k++) {
      const u = ((t - TL.push + k * 0.33) % 1);
      x.strokeStyle = H.rgba('#9ff7ff', 0.8 * (1 - u)); x.lineWidth = 6; x.lineCap = 'round';
      x.beginPath(); x.arc(150, MY - 10, 22 + u * 36, -0.6, 0.6); x.stroke();
    }
    // molecules -> dominoes
    const mk = eio(seg(t, TL.dom - 0.1, TL.dom + 0.35));
    const fall0 = TL.push2 - 0.35;
    for (let i = 0; i < NM; i++) {
      const xi = MX0 + i * MDX;
      const pin = back(seg(t, TL.s1 - 0.3 + i * 0.05, TL.s1 + 0.1 + i * 0.05), 1.6);
      if (pin <= 0) continue;
      // push wave travelling along the row (only while they are molecules)
      let disp = 0;
      if (t > TL.push && mk < 1) { const ph = (t - TL.push) % 1.4, p = 140 + ph * 420; disp = 30 * Math.exp(-Math.pow((xi - p) / 46, 2)) * (1 - mk); }
      const jig = Math.sin(t * 7 + i * 2.1) * 3 * (1 - mk);
      // dominoes taken away (i >= 3)
      let fly = 0; if (i >= 3) fly = eio(seg(t, TL.away + (i - 3) * 0.07, TL.away + 0.45 + (i - 3) * 0.07));
      if (fly >= 1) continue;
      // falling dominoes (0..2): each tips into the next, the last one falls into the gap
      let ang = 0;
      if (i < 3) { const u = eio(seg(t, fall0 + i * 0.2, fall0 + i * 0.2 + 0.24)); ang = u * (i < 2 ? 0.62 : 1.5); }
      const wd = lerp(64, 42, mk), ht = lerp(64, 150, mk), rad = lerp(32, 10, mk);
      x.save(); x.globalAlpha *= 1 - fly;
      x.translate(xi + disp + jig + wd / 2, MY + ht / 2 - fly * 320 + jig * 0.4); x.rotate(ang + fly * 1.2); x.scale(pin, pin);
      if (mk < 0.5) {
        glow(x, -wd / 2, -ht / 2, 70, C.cyan, 0.3);
        ball(x, -wd / 2, -ht / 2, 32, C.teal, { sha: 0.45 });
      } else {
        const g = x.createLinearGradient(-wd, -ht, 0, 0); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#c9c2f5');
        x.fillStyle = g; rr(x, -wd, -ht, wd, ht, rad); x.fill();
        x.fillStyle = 'rgba(106,95,176,0.55)'; rr(x, -wd * 0.25, -ht, wd * 0.25, ht, rad); x.fill();
        x.fillStyle = '#3a2f8c'; x.fillRect(-wd + 4, -ht / 2 - 2, wd - 8, 4);
        for (const py of [-ht * 0.75, -ht * 0.25]) { x.beginPath(); x.arc(-wd / 2, py, 5.5, 0, TAU); x.fill(); }
      }
      x.restore();
    }
    // "passed" arrow under the row
    const pa = eio(seg(t, TL.passed, TL.next + 0.2)) * (1 - seg(t, TL.dom - 0.2, TL.dom + 0.1));
    arrow(x, line([MX0, MY + 120], [MX0 + (NM - 1) * MDX + 20, MY + 120]), pa, '#7ff0ff', 9, { dots: true, a: 0.9 });
    // labels
    pill(x, W / 2, 380, 'sound = a push', 40, { s: back(seg(t, TL.push, TL.push + 0.3)) * (1 - seg(t, TL.dom - 0.2, TL.dom + 0.1)), bg: C.cyan });
    pill(x, W / 2, 380, 'dominoes', 40, { s: back(seg(t, TL.dom + 0.1, TL.dom + 0.4)) * (1 - seg(t, TL.dead - 0.1, TL.dead + 0.1)), bg: '#ffffff' });
    const gx = MX0 + 3.7 * MDX;
    badge(x, gx, MY - 40, 50, false, back(seg(t, TL.dead, TL.dead + 0.3), 1.8));
    pill(x, W / 2, 380, 'no molecules = no sound', 36, { s: back(seg(t, TL.dead + 0.1, TL.dead + 0.4)), bg: C.yellow });
  }

  // ================= SCENE B: empty space, then the two sugar cubes =================
  let DOTS = null;
  function dots() { if (DOTS) return DOTS; const r = H.rng(515); DOTS = []; for (let i = 0; i < 170; i++) DOTS.push({ u: r(), v: r(), ph: r.range(0, TAU), s: r.range(0.022, 0.04), c: r.pick([C.teal, C.teal, ['#ffffff', '#cfe4ff', '#6a7fc0']]) }); return DOTS; }
  function exB(x, W, H_, t) {
    const sh = shake(t, TL.one, 14, 0.5);
    x.save(); x.translate(sh, sh * 0.5);
    sky(x, W, H_, t, { z: 1.1 + 0.12 * seg(t, TL.s3, TL.cut), x: 300 + t * 12, y: 30 });
    // a few lonely particles drifting
    for (let i = 0; i < 6; i++) { const q = H.rng(900 + i); spark(x, (q.range(60, 660) + t * q.range(-12, 12) + 720) % 720, q.range(200, 900), 7, '#cfe4ff', 0.6); }
    // floating astronaut trying to push on nothing
    const out = eio(seg(t, TL.cube - 0.35, TL.cube + 0.25));
    if (out < 1) {
      const bx = lerp(W / 2, -140, out), by = 600 + Math.sin(t * 1.5) * 14;
      buddy(x, bx, by, 82, { col: ['#ffb0d0', C.pink, '#a8306a'], look: [Math.sin(t * 2) * 0.8, 0.2], worry: 1, armUp: 0.6 + 0.4 * Math.sin(t * 5), rot: Math.sin(t * 0.8) * 0.15, t });
      pill(x, W / 2, 380, 'almost empty', 40, { s: back(seg(t, TL.empty, TL.empty + 0.3)) * (1 - out), bg: '#ffffff' });
    }
    // AIR cube: pops in, fills with molecules, then slides to the corner
    const ap = back(seg(t, TL.cube, TL.cube + 0.35), 1.4), sl = eio(seg(t, TL.s5 - 0.1, TL.s5 + 0.55));
    const acx = lerp(W / 2 - 20, 170, sl), acy = lerp(650, 790, sl), as = lerp(270, 118, sl) * ap;
    const nfill = Math.floor(dots().length * eio(seg(t, TL.air - 0.1, TL.air + 0.7)));
    cube(x, acx, acy, as, AIRC, (fx, fy, s) => {
      for (let i = 0; i < nfill; i++) { const d = dots()[i]; ball(x, fx + d.u * s + Math.sin(t * 9 + d.ph) * s * 0.02, fy + d.v * s + Math.cos(t * 8 + d.ph) * s * 0.02, d.s * s, d.c, { sha: 0.4 }); }
    });
    pill(x, W / 2, 380, '1 sugar cube of air', 36, { s: back(seg(t, TL.air, TL.air + 0.3)) * (1 - seg(t, TL.s5 - 0.2, TL.s5)), bg: C.cyan });
    pill(x, acx, acy + as * 0.5 + 52, 'air', 30, { s: back(seg(t, TL.s5 + 0.3, TL.s5 + 0.6)), bg: C.cyan });
    // 25 billion billion
    const nOut = seg(t, TL.s5 - 0.2, TL.s5 + 0.1);
    if (t > TL.n25 - 0.1 && nOut < 1) {
      x.save(); x.globalAlpha *= 1 - nOut;
      const s1 = back(seg(t, TL.n25 - 0.05, TL.n25 + 0.25), 1.6) * (1 + 0.15 * Math.sin(seg(t, TL.n25, TL.n25 + 0.35) * Math.PI));
      x.save(); x.translate(W / 2, 200); x.scale(s1, s1); text(x, '25 billion billion', 0, 0, 70, C.yellow); x.restore();
      const s2 = back(seg(t, TL.mol, TL.mol + 0.3));
      x.save(); x.translate(W / 2, 282); x.scale(s2, s2); text(x, '25,000,000,000,000,000,000', 0, 0, 33, '#ffffff'); x.restore();
      burst(x, W / 2, 200, (t - TL.n25) * 1.0, 31, 260);
      x.restore();
    }
    // SPACE cube: same size, nearly empty
    const sp = back(seg(t, TL.deep, TL.deep + 0.4), 1.4);
    const scx = W / 2 + 60, scy = 610, ss = 280 * sp;
    cube(x, scx, scy, ss, SPC, (fx, fy, s) => {
      const q = H.rng(5); for (let i = 0; i < 14; i++) spark(x, fx + q() * s, fy + q() * s, q.range(3, 6), '#ffffff', 0.5 + 0.4 * Math.sin(t * 3 + i));
      // the one atom
      const a = back(seg(t, TL.one - 0.02, TL.one + 0.3), 2.0);
      if (a > 0) { const ax = fx + s * 0.5, ay = fy + s * 0.5; glow(x, ax, ay, 90 * a, '#fff6d0', 0.6); ball(x, ax, ay, 22 * a, ['#ffffff', C.yellow, '#d27a2a'], { sha: 0.4 }); }
    });
    pill(x, scx, 380, 'same cube, deep space', 34, { s: back(seg(t, TL.same, TL.same + 0.3)) * (1 - seg(t, TL.one - 0.35, TL.one - 0.15)), bg: '#c9b8ff' });
    // KEY HIT: 1 atom
    if (t > TL.one - 0.05) {
      const k = Math.max(0, 1 - Math.abs(t - TL.one - 0.15) / 0.8);
      flare(x, W / 2, 220, k * 0.8, t);
      const s = back(seg(t, TL.one - 0.05, TL.one + 0.25), 1.7) * (1 + 0.22 * Math.sin(seg(t, TL.one, TL.one + 0.35) * Math.PI));
      x.save(); x.translate(W / 2, 220); x.scale(s, s); text(x, '1 ATOM', 0, 0, 118, C.yellow); x.restore();
      burst(x, W / 2, 220, (t - TL.one) * 1.0, 97, 330);
      arrow(x, [[W / 2 + 60, 300], [W / 2 + 120, 360], [scx + 40, 420], [scx + 8, scy - 40]], eio(seg(t, TL.atom, TL.atom + 0.4)), C.yellow, 7, { dots: true });
    }
    x.restore();
    const fl = Math.max(0, 1 - Math.abs(t - (TL.one + 0.05)) / 0.25);
    if (fl > 0) { x.fillStyle = H.rgba('#fff6d0', 0.35 * fl); x.fillRect(0, 0, W, H_); }
  }

  // ================= SCENE C: the planet explodes in total silence, then radio =================
  const PX = 360, PY = 570, PR = 165;
  let FR = null;
  function frags() { if (FR) return FR; const r = H.rng(321); FR = []; for (let i = 0; i < 34; i++) FR.push({ a: r.range(0, TAU), v: r.range(120, 520), s: r.range(10, 34), spin: r.range(-3, 3), seed: 10 + i, d0: r.range(0, 0.7) }); return FR; }
  function exC(x, W, H_, t) {
    const age = t - TL.boom, bd = t >= TL.boom;
    const sh = shake(t, TL.boom, 16, 0.6);
    x.save(); x.translate(sh, sh * 0.6);
    sky(x, W, H_, t, { z: 1.15 + 0.05 * Math.sin(t * 0.3) + (bd ? 0.06 * eo(cl(age / 1.5)) : 0), x: 700 + t * 9, y: 40 });
    // distant planet for depth
    planet(x, 600 - t * 2, 230, 30, PL.teal, { glowA: 0.2 });
    if (!bd) {
      const ck = seg(t, TL.boom - 0.9, TL.boom);
      glow(x, PX, PY, PR * 1.8, '#ff8d3f', 0.25 + 0.4 * ck);
      const wob = 1 + 0.02 * Math.sin(t * 40) * ck;
      planet(x, PX, PY, PR * wob, PL.coral, { inner: () => {
        if (ck <= 0) return;
        const q = H.rng(44); x.lineCap = 'round'; x.lineJoin = 'round';
        for (let i = 0; i < 6; i++) {
          let px = PX + q.range(-0.5, 0.5) * PR, py = PY + q.range(-0.5, 0.5) * PR, a = q.range(0, TAU);
          x.strokeStyle = H.rgba('#fff6d0', ck); x.lineWidth = PR * 0.05; x.beginPath(); x.moveTo(px, py);
          for (let k = 0; k < 3; k++) { a += q.range(-0.8, 0.8); px += Math.cos(a) * PR * 0.3 * ck; py += Math.sin(a) * PR * 0.3 * ck; x.lineTo(px, py); }
          x.stroke();
        }
      } });
    } else {
      // fireball, shockwave ring, flying chunks
      const fade = Math.max(0, 1 - age / 2.2);
      glow(x, PX, PY, 420, '#ff8d3f', 0.6 * fade);
      glow(x, PX, PY, 220, '#fff6d0', 0.9 * Math.max(0, 1 - age / 0.9));
      flare(x, PX, PY, Math.max(0, 1 - age / 1.0), t);
      for (const [dl, col] of [[0, '#fff6d0'], [0.18, '#ffb070']]) {
        const u = age - dl; if (u <= 0 || u > 1.6) continue;
        x.strokeStyle = H.rgba(col, 0.8 * (1 - u / 1.6)); x.lineWidth = 14 * (1 - u / 1.6) + 2;
        x.beginPath(); x.ellipse(PX, PY, PR + u * 520, (PR + u * 520) * 0.82, 0, 0, TAU); x.stroke();
      }
      const da = t > TL.s7 ? 1 - 0.55 * seg(t, TL.s7, TL.s7 + 0.8) : 1;
      x.save(); x.globalAlpha *= da;
      for (const f of frags()) {
        const d = PR * f.d0 + f.v * (1 - Math.exp(-age * 1.4)) / 1.4 + 18 * age;
        const fx = PX + Math.cos(f.a) * d, fy = PY + Math.sin(f.a) * d * 0.9;
        if (age < 1.2) { const tl = 60 * Math.max(0, 1 - age / 1.2); x.save(); x.globalAlpha *= 0.7; FLAT.trail(x, fx, fy, f.a, tl + f.s, f.s * 1.3, '#ffb070'); x.restore(); }
        rock(x, fx, fy, f.s, f.seed, f.spin * age);
        if (age < 0.8) glow(x, fx, fy, f.s * 2, '#ffcf5a', 0.6 * (1 - age / 0.8));
      }
      x.restore();
      burst(x, PX, PY, age * 0.9, 77, 380);
    }
    // buddy A (you): covers ears, then looks puzzled
    const BAx = 140, BAy = 835 + Math.sin(t * 1.4) * 6;
    const ears = seg(t, TL.boom + 0.08, TL.boom + 0.35) * (1 - seg(t, TL.quiet + 0.3, TL.quiet + 0.7));
    const puzz = t > TL.quiet + 0.3 && t < TL.s7 + 0.2;
    buddy(x, BAx, BAy, 58, { col: C.teal, look: puzz ? [0.3, -0.9] : [0.7, -0.6], worry: ears > 0.3 ? 1 : 0, armUp: ears * 1.0, happy: t > TL.light ? 1 : 0, t });
    if (t > TL.astro - 0.2) antenna(x, BAx, BAy, 58, t);
    if (puzz) { const q = back(seg(t, TL.quiet + 0.3, TL.quiet + 0.6), 1.8); x.save(); x.translate(BAx + 62, BAy - 86); x.scale(q, q); text(x, '?', 0, 0, 64, '#ffffff'); x.restore(); }
    // labels (hidden in the cold open)
    if (!COLD) {
      const zo = 1 - seg(t, TL.s7 - 0.2, TL.s7 + 0.1);
      const z = back(seg(t, TL.quiet - 0.05, TL.quiet + 0.25), 1.6) * zo;
      if (z > 0) { x.save(); x.translate(W / 2, 205); x.scale(z, z); text(x, '0 sound', 0, 0, 96, C.yellow); x.restore(); }
      pill(x, W / 2, 300, 'no air = nothing carries it', 32, { s: back(seg(t, TL.quiet + 0.35, TL.quiet + 0.65)) * zo, bg: '#ffffff' });
    }
    // buddy B + radio link
    const bin = eo(seg(t, TL.astro - 0.2, TL.astro + 0.5));
    if (bin > 0) {
      const BBx = lerp(820, 560, bin), BBy = 820 + Math.sin(t * 1.2 + 1) * 6;
      buddy(x, BBx, BBy, 58, { col: ['#ffb0d0', C.pink, '#a8306a'], look: [-0.8, -0.2], happy: t > TL.light ? 1 : 0, t, ph: 1.3 });
      antenna(x, BBx, BBy, 58, t);
      const P = [[BAx + 26, BAy - 95], [260, 560], [440, 560], [BBx + 26, BBy - 95]];
      const pr = eio(seg(t, TL.radio, TL.radio + 0.5));
      arrow(x, P, pr, '#7ff0ff', 8, { dots: true, a: 0.85, head: true });
      if (pr >= 1) for (let k = 0; k < 3; k++) { const u = ((t - TL.radio) * 0.9 + k / 3) % 1, p = bez(P, u); glow(x, p[0], p[1], 40, '#fff6d0', 0.7); spark(x, p[0], p[1], 12, '#ffffff', 1); }
      pill(x, W / 2, 470, 'radio', 40, { s: back(seg(t, TL.radio, TL.radio + 0.3)) * (1 - seg(t, TL.light - 0.15, TL.light)), bg: C.cyan });
      pill(x, W / 2, 470, 'radio = light', 40, { s: back(seg(t, TL.light, TL.light + 0.3)), bg: C.yellow });
      badge(x, W / 2, 680, 44, true, back(seg(t, TL.noair, TL.noair + 0.3), 1.8));
    }
    x.restore();
  }

  // ================= SCENE D: the black hole that hums =================
  function exD(x, W, H_, t) {
    sky(x, W, H_, t, { z: 1.2 + 0.15 * seg(t, TL.s8, TL.D), x: 900 + t * 8, y: 20 });
    const zi = eo(seg(t, TL.sw2[0] + 0.2, TL.s8 + 0.9));
    const BX = W / 2, BY = 600, BR = lerp(30, 70, zi);
    // hot gas cloud + pressure ripples
    glow(x, BX, BY, 520, '#8b5cff', 0.35);
    glow(x, BX, BY, 330, '#ff5d8f', 0.18);
    const rk = 0.3 + 0.7 * seg(t, TL.hum - 0.2, TL.hum + 0.4);
    for (let k = 0; k < 6; k++) {
      const u = ((t - TL.s8) * 0.45 + k / 6) % 1, R = BR * 1.6 + u * 420;
      x.strokeStyle = H.rgba(k % 2 ? '#9ff7ff' : '#ffb0d0', 0.65 * rk * Math.sin(u * Math.PI)); x.lineWidth = 10 * (1 - u) + 3;
      x.beginPath(); x.ellipse(BX, BY, R, R * 0.9, 0, 0, TAU); x.stroke();
    }
    blackhole(x, BX, BY, BR, t, { tilt: -0.18 });
    // 57 octaves
    const s = back(seg(t, TL.o57 - 0.05, TL.o57 + 0.25), 1.6) * (1 + 0.18 * Math.sin(seg(t, TL.o57, TL.o57 + 0.35) * Math.PI));
    if (s > 0) { x.save(); x.translate(W / 2, 205); x.scale(s, s); text(x, '57 octaves', 0, 0, 100, C.yellow); x.restore(); burst(x, W / 2, 205, (t - TL.o57) * 1.0, 57, 280); }
    pill(x, W / 2, 300, 'below middle C', 34, { s: back(seg(t, TL.oct + 0.1, TL.oct + 0.4)), bg: '#ffffff' });
    pill(x, W / 2, 880, 'too deep to hear', 36, { s: back(seg(t, TL.deep8, TL.deep8 + 0.3)), bg: C.pink, fg: '#ffffff' });
    if (t > TL.hum) pill(x, BX + 150, BY - 150, 'hot gas', 28, { s: back(seg(t, TL.hum, TL.hum + 0.3)) * (1 - seg(t, TL.o57 - 0.2, TL.o57)), bg: '#ffb0d0' });
  }

  function draw(x, W, H_, t, T, L, o) {
    COLD = !!(o && o.cold);
    const u1 = eio(seg(t, TL.sw1[0], TL.sw1[1])), u2 = eio(seg(t, TL.sw2[0], TL.sw2[1]));
    if (t < TL.sw1[0] || (t < TL.sw1[1] && !FLAT.sweepMid(u1, W))) exA(x, W, H_, t);
    else if (t < TL.cut) exB(x, W, H_, t);
    else if (t < TL.sw2[0] || (t < TL.sw2[1] && !FLAT.sweepMid(u2, W))) exC(x, W, H_, t);
    else exD(x, W, H_, t);
    FLAT.sweep(x, W, H_, u1, PL.teal);
    FLAT.sweep(x, W, H_, u2, PL.neptune);
    FLAT.whiteout(x, W, H_, seg(t, TL.white[0], TL.cut) * (1 - seg(t, TL.cut, TL.white[1])));
  }

  function sound(k, T, L, S) {
    const { backPeak, pan, pluck, boop, air, chord, shimmer, tocksAlong, hit, whoosh } = S;
    // 1 molecules
    boop(backPeak(TL.s1 - 0.4, TL.s1 + 0.1, 1.4), 420, 0.9, pan(92));
    for (let i = 0; i < NM; i += 2) k.play('tock', TL.s1 - 0.1 + i * 0.05, { f: 600 + i * 40, gain: 0.25, minor: true });
    pluck(backPeak(TL.push, TL.push + 0.3), 'E4', 0.9, 0);
    for (let p = 0; p < 2; p++) tocksAlong(TL.push + p * 1.4, TL.push + p * 1.4 + 1.1, 6, 500, 50, 0.3, 0);
    tocksAlong(TL.passed, TL.next + 0.2, 5, 620, 40, 0.25, 0);
    // 2 dominoes
    pluck(backPeak(TL.dom + 0.1, TL.dom + 0.4), 'G4', 0.8, 0);
    k.play('swish', TL.away, { gain: 0.5, minor: true });
    for (let i = 0; i < 3; i++) k.play('tock', TL.push2 - 0.35 + i * 0.2 + 0.24, { f: 380 - i * 40, gain: 0.5, minor: true });
    k.play('thud', TL.dead, { f: 90, gain: 0.5 });
    boop(backPeak(TL.dead, TL.dead + 0.3, 1.8), 260, 0.9, 0);
    // sweep into space
    whoosh(TL.sw1[0], TL.sw1[1] - TL.sw1[0] + 0.2);
    pluck(backPeak(TL.empty, TL.empty + 0.3), 'C5', 0.6, 0, true);
    // 4 air cube
    boop(backPeak(TL.cube, TL.cube + 0.35, 1.4), 380, 1.0, 0, false);
    k.play('sparkle', TL.air, { gain: 0.7, n: 7 });
    pluck(backPeak(TL.n25 - 0.05, TL.n25 + 0.25, 1.6), 'A3', 1.0, 0); pluck(backPeak(TL.n25 - 0.05, TL.n25 + 0.25, 1.6) + 0.08, 'E4', 0.8, 0);
    tocksAlong(TL.mol, TL.mol + 0.5, 6, 700, 40, 0.25, 0);
    // 5 space cube + KEY HIT (quiet gap right before it)
    air(TL.s5 - 0.1, 0.7, 1100, 0.6, 0, 0.5, true);
    boop(backPeak(TL.deep, TL.deep + 0.4, 1.4), 300, 0.9, pan(430));
    pluck(backPeak(TL.same, TL.same + 0.3), 'D4', 0.6, 0, true);
    hit(TL.one);
    // whiteout into the planet scene
    air(TL.white[0], TL.white[1] - TL.white[0] + 0.1, 2200, 1.1, 0, 0.55);
    chord(TL.cut, ['C3', 'G3', 'E4'], 0.6, 1.2);
    // 6 the explosion: a riser... then NOTHING (the joke of the Short). Only a soft tick after.
    k.play('riser', TL.boom - 1.0, { dur: 0.98, gain: 0.7 });
    k.play('tick', TL.boom + 0.6, { f: 1800, gain: 0.25, minor: true });
    pluck(backPeak(TL.quiet - 0.05, TL.quiet + 0.25, 1.6), 'E4', 0.8, 0);
    pluck(backPeak(TL.quiet + 0.35, TL.quiet + 0.65), 'B4', 0.5, 0, true);
    // 7 radio
    air(TL.astro - 0.2, 0.7, 900, 0.5, pan(560), 0.6, true);
    boop(TL.astro + 0.3, 460, 0.8, pan(560));
    tocksAlong(TL.radio, TL.radio + 0.5, 5, 900, 60, 0.3, 0);
    for (let i = 0; i < 4; i++) k.tone(TL.radio + 0.5 + i * 0.36, { f: 1320, dur: 0.06, gain: 0.04, a: 0.003, minor: true });
    pluck(backPeak(TL.light, TL.light + 0.3), 'C5', 0.8, 0);
    pluck(backPeak(TL.noair, TL.noair + 0.3, 1.8), 'G4', 0.8, 0); pluck(backPeak(TL.noair, TL.noair + 0.3, 1.8) + 0.07, 'C5', 0.6, 0);
    // 8 black hole hum
    whoosh(TL.sw2[0], TL.sw2[1] - TL.sw2[0] + 0.2);
    k.tone(TL.hum - 0.1, { f: 55, type: 'triangle', dur: TL.D - TL.hum, gain: 0.14, a: 0.4, filter: 'lowpass', f2: 300 });
    k.tone(TL.hum - 0.1, { f: 82.4, dur: TL.D - TL.hum, gain: 0.05, a: 0.6 });
    pluck(backPeak(TL.o57 - 0.05, TL.o57 + 0.25, 1.6), 'A3', 1.0, 0); pluck(backPeak(TL.o57 - 0.05, TL.o57 + 0.25, 1.6) + 0.08, 'E4', 0.8, 0);
    chord(backPeak(TL.o57 - 0.05, TL.o57 + 0.25, 1.6), ['A2', 'E3', 'A3', 'C4'], 0.7, 2.0);
    pluck(backPeak(TL.oct + 0.1, TL.oct + 0.4), 'G4', 0.6, 0, true);
    shimmer(backPeak(TL.deep8, TL.deep8 + 0.3), ['E5', 'A5', 'C6'], 0.6, 0);
  }

  SCENE({
    init,
    // cold open: the planet bursts apart, in slow motion, while the hook line plays
    cold: () => TL.boom - 0.15,
    coldSpeed: 0.35,
    draw,
    sound,
  });
})();
