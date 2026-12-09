// "What If Gravity Turned Off for 1 Second?"  Flat style, structure copied from flat/examples/moon-closer.
// A "1 second" timer ring runs top-left for the whole story.
// Scene A (street): the ground springs up, you and the cars drift upward; camera tilts up to zipping air molecules.
// Whiteout -> Scene B (Earth from space): the air leaks off into space, a cutaway shows the squeezed core, Earth swells.
// Zoom out -> Scene C (orbit): Earth races around the Sun (KEY HIT 107,000 km/h), flies off on a straight line,
// a magnifier shows it is only 3 mm off course. Sweep back to the street: gravity returns, everything drops (loops).
(function () {
  const { TAU, lerp, seg, eo, eio, back, C, PL, rr, glow, spark, ball, arrow, line, text, pill, flare, burst,
    sky, earth, city, sun, buddy, badge, bigNumber, trail, speedLines } = FLAT;
  let TL = null, COLD = false;
  const G = 880;                // ground line (scene A, world)
  const HMAX = 335;             // how high things float
  const SUN = [-120, 760], ORB = 520, TH0 = -0.75;

  function init(T) {
    const s = T.s, w = (q, i) => T.word(q, i);
    TL = {
      s1: s(1), spring: w('springs', 1), mattress: w('mattress', 1),
      you: w('you', 2), cars: w('cars', 2), upward: w('upward', 2),
      pan: [s(3) - 0.2, s(3) + 0.9], mol: s(3) - 0.1, molW: w('molecules', 3), n1700: w('1,700', 3),
      white: [s(4) - 0.35, s(4) + 0.35], cutB: s(4), leak: w('leaking', 4), space: w('space', 4),
      deep: w('deep', 5), n36: w('3.6', 5), atm: w('atmospheres', 5), expand: w('expand', 5),
      zoom: [s(6) - 0.3, s(6) + 0.7], sunW: w('sun', 6), n107: w('107,000', 6),
      without: w('without', 7), flies: w('flies', 7), straight: w('straight', 7),
      s8: s(8), course: w('course', 8), mm: w('millimeters', 8),
      sweep: [s(9) - 0.25, s(9) + 0.5], cutA2: s(9) + 0.12, snaps: w('snaps', 9), drops: w('drops', 9), nothing: w('nothing', 9),
      D: T.D,
    };
    TL.land = TL.drops + 0.05;
    TL.stop = TL.s8 + 0.3;
  }

  // ---------- the 1-second timer ----------
  function timer(x, t) {
    const u = seg(t, TL.spring, TL.snaps), done = t > TL.snaps;
    const cx = 100, cy = 96, r = 46, a = COLD ? 1 : back(seg(t, TL.s1 - 0.3, TL.s1), 1.4);
    if (a <= 0) return;
    x.save(); x.translate(cx, cy); x.scale(a, a);
    glow(x, 0, 0, r * 1.9, done ? C.green : C.yellow, 0.25);
    x.fillStyle = 'rgba(10,8,46,0.75)'; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.fill();
    x.strokeStyle = 'rgba(255,255,255,0.15)'; x.lineWidth = 9; x.beginPath(); x.arc(0, 0, r - 7, 0, TAU); x.stroke();
    x.strokeStyle = done ? C.green : C.yellow; x.lineCap = 'round'; x.beginPath(); x.arc(0, 0, r - 7, -Math.PI / 2, -Math.PI / 2 + TAU * Math.max(0.001, COLD ? 0.3 : u)); x.stroke();
    text(x, (COLD ? 0.3 : u).toFixed(1) + 's', 0, 2, 28, '#ffffff');
    x.restore();
  }

  // ---------- street props ----------
  function car(x, cx, by, w, col, rot) {
    x.save(); x.translate(cx, by); x.rotate(rot || 0);
    // cabin
    x.fillStyle = H.rgba(H.mix(col[1], col[2], 0.25)); rr(x, -w * 0.28, -w * 0.46, w * 0.52, w * 0.22, w * 0.09); x.fill();
    x.fillStyle = '#bff4ff'; rr(x, -w * 0.22, -w * 0.42, w * 0.19, w * 0.13, w * 0.04); x.fill(); rr(x, 0.01 * w, -w * 0.42, w * 0.18, w * 0.13, w * 0.04); x.fill();
    // body
    const g = x.createLinearGradient(0, -w * 0.32, 0, -w * 0.08); g.addColorStop(0, col[0]); g.addColorStop(0.5, col[1]); g.addColorStop(1, col[2]);
    x.fillStyle = g; rr(x, -w / 2, -w * 0.3, w, w * 0.2, w * 0.09); x.fill();
    x.fillStyle = 'rgba(255,255,255,0.35)'; rr(x, -w * 0.42, -w * 0.27, w * 0.5, w * 0.035, w * 0.02); x.fill();
    x.fillStyle = '#fff3b0'; rr(x, w * 0.42, -w * 0.25, w * 0.07, w * 0.05, w * 0.02); x.fill();
    for (const sd of [-1, 1]) { ball(x, sd * w * 0.29, -w * 0.09, w * 0.1, ['#5a5680', '#2a2650', '#141230'], { sha: 0.3 }); x.fillStyle = '#b8b4e0'; x.beginPath(); x.arc(sd * w * 0.29, -w * 0.09, w * 0.04, 0, TAU); x.fill(); }
    x.restore();
  }
  // height above the ground of a floating thing (f = its own factor)
  function lift(t, f) {
    if (t < TL.spring) return 0;
    if (t < TL.cutA2) return f * (55 * eo(seg(t, TL.spring, TL.spring + 0.6)) + 280 * eio(seg(t, TL.you - 0.15, TL.pan[0] + 0.4)));
    const u = seg(t, TL.drops - 0.42, TL.land);
    return f * HMAX * (1 - u * u) + (u === 0 ? f * 8 * Math.sin(t * 2.2 + f * 5) : 0);
  }
  const groundBump = (t) => 16 * Math.sin(Math.PI * seg(t, TL.spring - 0.05, TL.spring + 0.45)) * (t < TL.cutB ? 1 : 0)
    + 10 * Math.sin(Math.PI * seg(t, TL.mattress, TL.mattress + 0.4));

  // ================= SCENE A: the street =================
  function exA(x, W, H_, t) {
    const second = t >= TL.cutA2;
    const ein = eo(seg(t, TL.s1 - 0.4, TL.s1 + 0.6));
    const panY = second ? 0 : 380 * eio(seg(t, TL.pan[0], TL.pan[1]));
    const landK = second ? Math.max(0, 1 - (t - TL.land) / 0.45) * (t > TL.land ? 1 : 0) : 0;
    const shk = Math.sin(t * 61) * 12 * landK;
    sky(x, W, H_, t, { z: 1 + 0.5 * (1 - ein) * (second ? 0 : 1), x: t * 8, y: -panY * 0.4 });
    glow(x, W / 2, G - 80 + panY, 620, '#6a4cff', 0.35);
    x.save();
    const z = (second ? lerp(1.25, 1, eo(seg(t, TL.cutA2 - 0.1, TL.cutA2 + 0.6))) : lerp(1.3, 1, ein)) * (1 + 0.012 * Math.sin(t * 0.8));
    x.translate(W / 2 + shk, 640 + panY + shk * 0.4); x.scale(z, z); x.translate(-W / 2, -640);
    // buildings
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
    // ground (springs up)
    const gb = groundBump(t), gy = (px) => G - gb * Math.exp(-Math.pow((px - 360) / 330, 2));
    x.fillStyle = '#2a2070'; x.beginPath(); x.moveTo(-60, 1400);
    for (let i = 0; i <= 30; i++) { const px = -60 + (i / 30) * 840; x.lineTo(px, gy(px)); }
    x.lineTo(780, 1400); x.closePath(); x.fill();
    x.strokeStyle = '#5a46c8'; x.lineWidth = 10; x.beginPath();
    for (let i = 0; i <= 30; i++) { const px = -60 + (i / 30) * 840; i ? x.lineTo(px, gy(px)) : x.moveTo(px, gy(px)); }
    x.stroke();
    x.fillStyle = 'rgba(255,214,90,0.5)';
    for (let i = 0; i < 8; i++) { const px = 20 + i * 100; rr(x, px, gy(px + 25) + 50, 50, 8, 4); x.fill(); }
    // spring arrows out of the ground
    const sa = eio(seg(t, TL.spring, TL.spring + 0.4)) * (1 - seg(t, TL.you - 0.2, TL.you + 0.1));
    if (!COLD && !second && sa > 0) for (const px of [120, 360, 600]) arrow(x, line([px, G - 10], [px, G - 120]), sa, C.cyan, 8, { dots: true, a: 0.85 });
    // floating things: pebbles, a ball, the cars, you
    const r = H.rng(71);
    for (let i = 0; i < 9; i++) {
      const px = r.range(30, 690), f = r.range(0.5, 1.25), sz = r.range(6, 12), h = lift(t, f);
      const ph = r.range(0, 6);
      x.save(); x.translate(px, G - sz - h); x.rotate(h * 0.01 * Math.sin(ph)); ball(x, 0, 0, sz, ['#cfc9f5', '#8a82c0', '#40387a'], { sha: 0.4 }); x.restore();
    }
    const hb = lift(t, 1.1);
    ball(x, 600, G - 22 - hb, 22, C.orange, { sha: 0.4 });
    const hc1 = lift(t, 0.85), hc2 = lift(t, 0.7);
    car(x, 470, G + 2 - hc1, 170, ['#ffb0c8', '#ff5d8f', '#a8285a'], 0.12 * (hc1 / HMAX) * Math.sin(t * 1.1));
    car(x, 110, G + 2 - hc2, 140, ['#a4fbef', '#3ccbdc', '#1d64b0'], -0.15 * (hc2 / HMAX) * Math.sin(t * 0.9 + 1));
    const hy = lift(t, 1), kf = hy / HMAX;
    const happy = second && t > TL.nothing;
    buddy(x, 280, G - 56 - hy, 50, { t, col: C.teal, worry: kf > 0.15 && !happy ? 1 : 0, happy, armUp: kf > 0.1 && !happy ? 1 : 0, rot: 0.25 * kf * Math.sin(t * 1.3), look: kf > 0.1 ? [0, -0.6] : null });
    // landing dust
    if (second && t > TL.land) {
      const age = t - TL.land;
      for (const px of [110, 280, 470, 600]) for (let k = -1; k <= 1; k += 2) glow(x, px + k * (30 + age * 120), G - 10 - age * 20, 40 + age * 40, '#cfc9f5', 0.5 * Math.max(0, 1 - age / 0.7));
    }
    x.restore();

    // air molecules zipping around (tilted-up view)
    const ma = seg(t, TL.mol, TL.mol + 0.5) * (second ? 0 : 1) * (1 - seg(t, TL.white[0], TL.cutB));
    if (ma > 0) {
      const q = H.rng(902), cols = [['#bff4ff', '#56e8ff', '#1d64b0'], ['#ffe3f0', '#ff8fb8', '#a8285a'], ['#fff6d0', '#ffd23f', '#c48a10']];
      const lift2 = 80 * eio(seg(t, TL.white[0] - 0.8, TL.cutB));
      for (let i = 0; i < 26; i++) {
        const a = q.range(0, TAU), sp = q.range(160, 280), x0 = q.range(0, 720), y0 = q.range(120, 860), sz = q.range(9, 15);
        const px = ((x0 + Math.cos(a) * sp * t) % 800 + 800) % 800 - 40, py = ((y0 + Math.sin(a) * sp * t - 100) % 820 + 820) % 820 + 80 - lift2;
        x.save(); x.globalAlpha *= ma;
        trail(x, px, py, a, 70, sz * 1.4, '#bff4ff', 0.45);
        ball(x, px, py, sz, q.pick(cols), { sha: 0.35 });
        x.restore();
      }
    }

    if (COLD) return;
    // ---------- labels ----------
    if (!second) {
      const sp = back(seg(t, TL.spring, TL.spring + 0.3)) * (1 - seg(t, TL.mattress - 0.1, TL.mattress + 0.1));
      pill(x, W / 2, 360, 'the ground springs up', 36, { s: sp, bg: C.cyan });
      const mt = back(seg(t, TL.mattress, TL.mattress + 0.3)) * (1 - seg(t, TL.you - 0.25, TL.you));
      pill(x, W / 2, 360, 'like a squeezed mattress', 36, { s: mt, bg: '#ffffff' });
      const fl = back(seg(t, TL.upward, TL.upward + 0.35), 1.6) * (1 - seg(t, TL.pan[0], TL.pan[0] + 0.3));
      if (fl > 0) { x.save(); x.translate(W / 2, 330); x.scale(fl, fl); text(x, 'FLOATING!', 0, 0, 92, C.yellow); x.restore(); }
      const mp = back(seg(t, TL.molW, TL.molW + 0.3)) * (1 - seg(t, TL.white[0] - 0.2, TL.white[0]));
      pill(x, W / 2, 400, 'air molecules', 34, { s: mp, bg: C.cyan });
      if (t < TL.white[0]) {
        bigNumber(x, '1,700 km/h', W / 2, 300, 86, t, TL.n1700, { seed: 17, spread: 260 });
      }
    } else {
      pill(x, W / 2, 230, 'gravity is back', 38, { s: back(seg(t, TL.snaps, TL.snaps + 0.3)), bg: C.green });
      const l2 = back(seg(t, TL.nothing, TL.nothing + 0.4));
      x.save(); x.translate(W / 2, 330); x.scale(l2, l2); text(x, '…like nothing', 0, 0, 62, '#ffffff'); text(x, 'happened', 0, 72, 62, C.yellow); x.restore();
      if (t > TL.nothing + 0.4) for (let i = 0; i < 7; i++) { const q = H.rng(400 + i); spark(x, q.range(60, 660), q.range(160, 480), q.range(8, 15) * (0.5 + 0.5 * Math.sin(t * 3 + i)), '#ffffff', seg(t, TL.nothing + 0.4, TL.nothing + 0.8)); }
    }
  }

  // ================= SCENE B + C: Earth from space, then its orbit =================
  const orbPos = (th) => [SUN[0] + Math.cos(th) * ORB, SUN[1] + Math.sin(th) * ORB];
  function earthAt(t) {
    const u = eio(seg(t, TL.zoom[0], TL.zoom[1]));
    const thF = TH0 + 0.035 * (TL.flies - TL.zoom[1]);
    let th = TH0 + 0.035 * (Math.min(t, TL.flies) - TL.zoom[1]);
    let [ox, oy] = orbPos(th);
    if (t > TL.flies) {
      const tx = -Math.sin(thF), ty = Math.cos(thF), d = 48 * (Math.min(t, TL.stop) - TL.flies) + 25 * eo(seg(t, TL.flies, TL.flies + 0.6));
      [ox, oy] = orbPos(thF); ox += tx * d; oy += ty * d;
    }
    const bin = eo(seg(t, TL.cutB - 0.1, TL.cutB + 0.8));
    const ex = 1 + 0.07 * eio(seg(t, TL.expand, TL.expand + 0.5)) + 0.02 * Math.sin((t - TL.expand) * 14) * Math.max(0, 1 - Math.abs(t - TL.expand - 0.3) / 0.6) * (t > TL.expand ? 1 : 0);
    const rB = lerp(270, 200, bin) * ex;
    return { x: lerp(360, ox, u), y: lerp(640, oy, u), r: lerp(rB, 48, u), u, thF };
  }
  function exBC(x, W, H_, t) {
    const E = earthAt(t), u = E.u;
    const hitK = Math.max(0, 1 - Math.abs(t - TL.n107 - 0.15) / 0.75) * (t > TL.n107 ? 1 : 0);
    const shk = t > TL.n107 ? Math.sin(t * 61) * 12 * Math.max(0, 1 - (t - TL.n107) / 0.5) : 0;
    x.save(); x.translate(shk, shk * 0.4);
    sky(x, W, H_, t, { z: lerp(1.25, 1, u) + 0.03 * Math.sin(t * 0.3), x: 300 + t * 10 + u * 120, y: 40 });
    // the Sun + orbit (scene C)
    if (u > 0) {
      sun(x, lerp(-700, SUN[0], u), SUN[1], 230, t);
      const offA = seg(t, TL.without, TL.without + 0.5);
      x.save(); x.globalAlpha *= u * (1 - 0.65 * offA);
      x.strokeStyle = H.rgba(H.mix('#7ff0ff', '#ff3b5c', offA)); x.lineWidth = 7; x.lineCap = 'round'; x.setLineDash([0.01, 18]);
      x.beginPath(); x.arc(SUN[0], SUN[1], ORB, 0, TAU); x.stroke(); x.setLineDash([]); x.restore();
      // the straight line it flies off on
      if (t > TL.flies - 0.1) {
        const [px, py] = orbPos(E.thF), tx = -Math.sin(E.thF), ty = Math.cos(E.thF);
        arrow(x, line([px, py], [px + tx * 380, py + ty * 380]), eio(seg(t, TL.straight - 0.1, TL.straight + 0.4)), C.yellow, 9, { dots: true, a: 0.95 * (1 - seg(t, TL.s8, TL.s8 + 0.3) * 0.6) });
      }
    }
    // atmosphere leaking off (scene B)
    const lk = seg(t, TL.leak - 0.7, TL.leak) * (1 - u);
    if (lk > 0) {
      const q = H.rng(515);
      for (let i = 0; i < 26; i++) {
        const a = q.range(0, TAU), ph = ((t - TL.leak) * 0.55 + i / 26) % 1, p = ph < 0 ? ph + 1 : ph;
        const d = E.r * (1.05 + 0.85 * p);
        glow(x, E.x + Math.cos(a) * d, E.y + Math.sin(a) * d, 30 + 40 * p, '#9ff3ff', 0.55 * lk * (1 - p));
      }
    }
    glow(x, E.x, E.y, E.r * 1.45, '#7fe8ff', 0.3 * (1 - 0.5 * seg(t, TL.leak, TL.leak + 1.5) * (1 - u)));
    if (u > 0 && t > TL.n107 - 0.3) {
      const ang = t > TL.flies ? Math.atan2(Math.cos(E.thF), -Math.sin(E.thF)) : TH0 + 0.035 * (t - TL.zoom[1]) + Math.PI / 2;
      trail(x, E.x - Math.cos(ang) * 40, E.y - Math.sin(ang) * 40, ang, 150, 70, '#7ff0ff', 0.5 * (1 - seg(t, TL.stop, TL.stop + 0.4)));
    }
    earth(x, E.x, E.y, E.r, { spin: t * 0.25, t });
    // cutaway: the squeezed inside (scene B)
    const op = eio(seg(t, TL.deep, TL.deep + 0.6)) * (1 - seg(t, TL.zoom[0], TL.zoom[0] + 0.4));
    if (op > 0) {
      const a0 = -Math.PI / 2, a1 = a0 + op * Math.PI / 2;
      x.save(); x.beginPath(); x.moveTo(E.x, E.y); x.arc(E.x, E.y, E.r + 1, a0, a1); x.closePath(); x.clip();
      for (const [f, c0, c1] of [[1, '#b07a50', '#6a3a2a'], [0.96, '#ffb066', '#e2562e'], [0.55, '#ffd27a', '#ff9a3c'], [0.2, '#ffffff', '#fff0a0']]) {
        const g = x.createRadialGradient(E.x, E.y, 0, E.x, E.y, E.r * f); g.addColorStop(0, c0); g.addColorStop(1, c1);
        x.fillStyle = g; x.beginPath(); x.arc(E.x, E.y, E.r * f, 0, TAU); x.fill();
      }
      x.restore();
      glow(x, E.x, E.y, E.r * 0.5, '#fff6d0', 0.6 * op * (0.8 + 0.2 * Math.sin(t * 6)));
    }
    // Earth swells: arrows out of it
    const xa = eio(seg(t, TL.expand, TL.expand + 0.45)) * (1 - seg(t, TL.zoom[0], TL.zoom[0] + 0.3));
    if (xa > 0) for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU + 0.2;
      arrow(x, line([E.x + Math.cos(a) * E.r * 1.08, E.y + Math.sin(a) * E.r * 1.08], [E.x + Math.cos(a) * E.r * 1.38, E.y + Math.sin(a) * E.r * 1.38]), xa, C.orange[0], 8, { dots: true });
    }
    // Sun's pull on Earth (scene C)
    if (u > 0.5) {
      const ga = eio(seg(t, TL.sunW, TL.sunW + 0.4)) * (1 - seg(t, TL.without + 0.1, TL.without + 0.5));
      const dx = SUN[0] - E.x, dy = SUN[1] - E.y, dl = Math.hypot(dx, dy), nx = dx / dl, ny = dy / dl;
      arrow(x, line([E.x + nx * 62, E.y + ny * 62], [E.x + nx * 200, E.y + ny * 200]), ga, C.cyan, 9, { dots: true });
      if (!COLD) {
        pill(x, E.x + nx * 130 + 70, E.y + ny * 130 + 10, 'gravity', 30, { s: back(seg(t, TL.sunW + 0.2, TL.sunW + 0.5)) * (1 - seg(t, TL.without + 0.1, TL.without + 0.4)), bg: C.cyan });
        badge(x, E.x + nx * 130, E.y + ny * 130, 26, false, back(seg(t, TL.without, TL.without + 0.3)) * (1 - seg(t, TL.s8 - 0.3, TL.s8)));
      }
    }
    // magnifier: only 3 mm off course
    const mg = back(seg(t, TL.s8, TL.s8 + 0.35), 1.3);
    if (mg > 0 && !COLD) {
      const bx = 400, by = 745, br = 150;
      x.strokeStyle = 'rgba(255,255,255,0.8)'; x.lineWidth = 12; x.lineCap = 'round';
      x.beginPath(); x.moveTo(E.x + 20, E.y + 40); x.lineTo(lerp(E.x + 20, bx - 60, mg), lerp(E.y + 40, by - br + 10, mg)); x.stroke();
      x.save(); x.translate(bx, by); x.scale(mg, mg);
      glow(x, 0, 0, br * 1.5, '#7ff0ff', 0.25);
      x.fillStyle = '#0d0f3a'; x.beginPath(); x.arc(0, 0, br, 0, TAU); x.fill();
      x.save(); x.beginPath(); x.arc(0, 0, br - 6, 0, TAU); x.clip();
      const lp = eio(seg(t, TL.s8 + 0.25, TL.course));
      arrow(x, line([-130, 40], [140, 40]), lp, C.yellow, 9, { dots: true });
      arrow(x, [[-130, 40], [-40, 42], [50, 52], [140, 74]], lp, '#7ff0ff', 9, { dots: true });
      if (t > TL.mm - 0.1) { x.strokeStyle = '#ffffff'; x.lineWidth = 4; x.beginPath(); x.moveTo(110, 50); x.lineTo(110, 66); x.stroke(); }
      x.restore();
      x.strokeStyle = '#ffffff'; x.lineWidth = 10; x.beginPath(); x.arc(0, 0, br, 0, TAU); x.stroke();
      x.restore();
      bigNumber(x, '3 mm', bx, by - 52, 84, t, TL.mm, { seed: 33, spread: 200 });
      pill(x, bx, by + 112, 'off course', 28, { s: back(seg(t, TL.course, TL.course + 0.3)) * mg, bg: '#ffffff' });
    }
    x.restore();

    if (COLD) return;
    // ---------- labels ----------
    const ap = back(seg(t, TL.leak, TL.leak + 0.3)) * (1 - seg(t, TL.deep - 0.25, TL.deep));
    pill(x, W / 2, 300, 'air escapes to space', 38, { s: ap, bg: C.cyan });
    const nOut = 1 - seg(t, TL.zoom[0] - 0.1, TL.zoom[0] + 0.2);
    if (t < TL.zoom[0] + 0.2) {
      x.save(); x.globalAlpha *= nOut; bigNumber(x, '3.6 million', W / 2, 240, 88, t, TL.n36, { seed: 36, spread: 260 }); x.restore();
      const as = back(seg(t, TL.atm, TL.atm + 0.3)) * nOut;
      if (as > 0) { x.save(); x.translate(W / 2, 320); x.scale(as, as); text(x, 'atmospheres of pressure', 0, 0, 38, '#ffffff'); x.restore(); }
      const xs = back(seg(t, TL.expand, TL.expand + 0.3)) * nOut;
      pill(x, W / 2, 935 - 60, 'the rock expands', 34, { s: xs, bg: C.orange[0] });
    }
    // KEY HIT
    if (t > TL.n107 - 0.05) {
      const ko = 1 - seg(t, TL.without - 0.2, TL.without + 0.1);
      flare(x, W / 2, 230, hitK * 0.8, t);
      const pop = 1 + 0.22 * Math.sin(seg(t, TL.n107, TL.n107 + 0.35) * Math.PI);
      const sc = back(seg(t, TL.n107 - 0.05, TL.n107 + 0.25), 1.6) * pop * ko;
      x.save(); x.translate(W / 2 + 20, 225); x.scale(sc, sc); text(x, '107,000', 0, 0, 124, C.yellow); x.restore();
      const ws = back(seg(t, TL.n107 + 0.35, TL.n107 + 0.65)) * ko;
      x.save(); x.translate(W / 2 + 20, 305); x.scale(ws, ws); text(x, 'km per hour', 0, 0, 46, '#ffffff'); x.restore();
      burst(x, W / 2, 225, (t - TL.n107) * 1.0, 97, 320);
      speedLines(x, W, H_, 0.35 * hitK, t);
    }
    const sl = back(seg(t, TL.straight, TL.straight + 0.3)) * (1 - seg(t, TL.s8 - 0.2, TL.s8));
    pill(x, W / 2 + 40, 250, 'a straight line!', 40, { s: sl, bg: C.yellow });
    const fla = Math.max(0, 1 - Math.abs(t - (TL.n107 + 0.05)) / 0.25);
    if (fla > 0) { x.fillStyle = H.rgba('#fff6d0', 0.35 * fla); x.fillRect(0, 0, W, H_); }
  }

  function draw(x, W, H_, t, T, L, o) {
    COLD = !!(o && o.cold);
    const sw = eio(seg(t, TL.sweep[0], TL.sweep[1]));
    if (t < TL.cutB || t >= TL.cutA2) exA(x, W, H_, t);
    else exBC(x, W, H_, t);
    if (sw > 0 && sw < 1) FLAT.sweep(x, W, H_, sw, PL.neptune);
    FLAT.whiteout(x, W, H_, seg(t, TL.white[0], TL.cutB) * (1 - seg(t, TL.cutB, TL.white[1])));
    timer(x, t);
  }

  function sound(k, T, L, S) {
    const { backPeak, pan, pluck, boop, air, chord, shimmer, tocksAlong } = S;
    // the 1-second clock ticks every 0.1 s of story time
    for (let i = 1; i <= 9; i++) k.play('tick', lerp(TL.spring, TL.snaps, i / 10), { f: 2400, gain: 0.18, minor: true });
    // 1 the ground springs
    boop(TL.s1 - 0.2, 300, 0.8, 0, false);
    k.play('thud', TL.spring, { f: 90, gain: 0.5 });
    k.tone(TL.spring + 0.02, { f: [[0, 160], [0.28, 460]], type: 'triangle', dur: 0.32, gain: 0.13, a: 0.01 });
    tocksAlong(TL.spring, TL.spring + 0.4, 3, 600, 80, 0.3, 0);
    pluck(backPeak(TL.spring, TL.spring + 0.3), 'E4', 0.7, 0, true);
    k.tone(TL.mattress, { f: [[0, 220], [0.2, 520], [0.4, 300]], type: 'triangle', dur: 0.42, gain: 0.1, a: 0.01 });
    pluck(backPeak(TL.mattress, TL.mattress + 0.3), 'G4', 0.6, 0, true);
    // 2 floating
    air(TL.you - 0.15, 2.2, 1000, 0.6, 0, 0.6, true);
    pluck(TL.you, 'C4', 0.6, pan(280)); pluck(TL.cars, 'E4', 0.6, pan(470));
    const fl = backPeak(TL.upward, TL.upward + 0.35, 1.6);
    chord(fl, ['C3', 'G3', 'C4', 'E4', 'G4'], 0.9, 1.4); pluck(fl, 'C5', 0.8, 0);
    // 3 tilt up, molecules
    air(TL.pan[0], TL.pan[1] - TL.pan[0], 1300, 0.8, 0, 0.5);
    { const r = H.rng(61); for (let tt = TL.mol + 0.2; tt < TL.white[0] - 0.2; tt += 0.11 + r() * 0.08) k.play('tick', tt, { f: 1800 + r() * 2200, gain: 0.2, pan: (r() - 0.5) * 0.8, minor: true }); }
    pluck(backPeak(TL.molW, TL.molW + 0.3), 'D4', 0.6, 0, true);
    pluck(backPeak(TL.n1700 - 0.05, TL.n1700 + 0.25, 1.6), 'A3', 1.0, 0); pluck(backPeak(TL.n1700 - 0.05, TL.n1700 + 0.25, 1.6) + 0.08, 'E4', 0.8, 0);
    // whiteout to space
    air(TL.white[0], TL.white[1] - TL.white[0] + 0.1, 2200, 1.2, 0, 0.55);
    chord(TL.cutB, ['A2', 'E3', 'C4'], 0.6, 1.4);
    // 4 the air leaks away
    k.noise(TL.leak - 0.7, { dur: 2.2, color: 'pink', filter: 'bandpass', f: [[0, 400], [1.5, 2400]], q: 0.6, gain: 0.16, a: 0.8, verb: 0.35 });
    pluck(backPeak(TL.leak, TL.leak + 0.3), 'G4', 0.7, 0, true);
    // 5 inside the Earth
    k.play('swish', TL.deep, { gain: 0.45, minor: true });
    k.play('thud', TL.deep + 0.1, { f: 60, gain: 0.5 });
    pluck(backPeak(TL.n36 - 0.05, TL.n36 + 0.25, 1.6), 'A3', 1.0, 0); pluck(backPeak(TL.n36 - 0.05, TL.n36 + 0.25, 1.6) + 0.08, 'E4', 0.8, 0);
    pluck(backPeak(TL.atm, TL.atm + 0.3), 'C5', 0.5, 0, true);
    k.noise(TL.expand, { dur: 1.0, color: 'brown', filter: 'lowpass', f: 200, gain: 0.25, a: 0.1, hold: 0.4 });
    k.tone(TL.expand, { f: [[0, 70], [0.5, 110]], type: 'triangle', dur: 0.7, gain: 0.12, a: 0.05 });
    // zoom out to the orbit
    S.whoosh(TL.zoom[0], 0.9, 0.9);
    boop(backPeak(TL.sunW, TL.sunW + 0.4), 360, 0.8, pan(100), false);
    // KEY HIT (quiet gap before)
    S.hit(TL.n107);
    pluck(backPeak(TL.n107 + 0.35, TL.n107 + 0.65), 'E4', 0.6, 0, true);
    // 7 flies off
    k.play('error', TL.without, { gain: 0.45 });
    S.whoosh(TL.flies, 0.7, 0.8);
    tocksAlong(TL.straight - 0.1, TL.straight + 0.4, 5, 600, 60, 0.3, 0);
    pluck(backPeak(TL.straight, TL.straight + 0.3), 'D5', 0.6, 0, true);
    // 8 magnifier
    boop(backPeak(TL.s8, TL.s8 + 0.35, 1.3), 420, 0.9, 0, false);
    const mm = backPeak(TL.mm - 0.05, TL.mm + 0.25, 1.6);
    pluck(mm, 'E5', 0.9, 0); pluck(mm + 0.07, 'B5', 0.6, 0); k.play('sparkle', mm, { gain: 0.6, n: 5 });
    // 9 gravity is back: everything drops
    S.whoosh(TL.sweep[0], 0.8, 1);
    pluck(backPeak(TL.snaps, TL.snaps + 0.3), 'G4', 0.8, 0);
    k.tone(TL.drops - 0.42, { f: [[0, 900], [0.45, 200]], type: 'triangle', dur: 0.46, gain: 0.08, a: 0.02 });
    k.play('impact', TL.land, { gain: 0.6 });
    k.play('thud', TL.land + 0.03, { f: 70, gain: 0.6 });
    const l2 = backPeak(TL.nothing, TL.nothing + 0.4);
    chord(l2, ['C3', 'G3', 'C4', 'E4', 'G4', 'D5'], 1.1, 2.4); pluck(l2, 'C4', 1.0, 0);
    k.play('sparkle', l2 + 0.05, { gain: 0.8, n: 6 });
  }

  SCENE({
    init,
    // cold open: everything floating off the street (the timer at 0.3 s), in slow motion
    cold: () => TL.pan[0] - 0.05,
    coldSpeed: 0.35,
    draw,
    sound,
  });
})();
