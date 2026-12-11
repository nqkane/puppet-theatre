// The Juggler and the Moon — an original puppet play in three acts. Theme: carnival.
//
// PUPPET SPEC
//   STORY    a forgotten juggler knocks the moon out of the sky and has to throw it back
//   THEATRE  open stage that fills the screen; aubergine, saffron and sea-blue
//   CAST     Pim: lanky juggler, flat cap with a feather, patched blue coat, striped sleeves, curled shoes (6.2 tall)
//            Madame Rook: a crow in a top hat who sells the tickets (4.2 tall, faces right, beak opens)
//            the Moon: a hung crescent that can be knocked, dropped, juggled and thrown
//   SETS     the fairground at dusk / the same after dark / the same under a returned moon
//   MECHANISMS  big wheel turning, bunting swaying, moon on strings, three juggling balls on a ticker,
//            stars lowered from the flies, an audience of heads rising at the lip
//   LIGHT    dusk -> dark -> night with a moon halo -> dusk-gold finale

const SKIN = '#d6a676', RED = '#7a3f6a', TEAL = '#2f5a86', MUSTARD = '#d9a548', CREAM = '#ecdcb6', INK = '#150f12', PLUM = '#2a2433';

// ------------------------------------------------------------------ cast
function pim(K) {
  const { S, Col } = K;
  const stripedSleeve = (p) => p.fill(CREAM).stripes({ w: 0.09, gap: 0.11, c: RED, a: 0.9 }).facets({ strength: 0.38 });
  const stocking = (p) => p.fill(CREAM).stripes({ w: 0.1, gap: 0.1, c: TEAL, a: 0.9 }).facets({ strength: 0.38 });
  const trouser = (p) => p.fill(MUSTARD).stripes({ angle: 90, w: 0.05, gap: 0.12, c: Col.dark(MUSTARD, 0.4), a: 0.6 }).facets({ strength: 0.45 });
  const glove = (p) => p.fill(CREAM).facets().line([[-0.2, 0.0], [0.2, 0.0]], 0.05, RED);
  return K.humanoid({
    name: 'pim', h: 6.2, build: { shoulder: 1.2, hip: 0.6, arm: 0.3, leg: 0.42, upper: 0.86, fore: 0.8, thigh: 0.8, shin: 0.92 },
    parts: {
      body: {
        shape: [[-0.42, -0.2], [0.42, -0.2], [0.52, 0.3], [0.66, 0.9], [0.6, 1.26], [0.3, 1.38], [-0.3, 1.38], [-0.6, 1.26], [-0.66, 0.9], [-0.52, 0.3]],
        paint: (p) => {
          p.fill(TEAL).stripes({ angle: 90, w: 0.03, gap: 0.16, c: Col.dark(TEAL, 0.35), a: 0.6 }).facets({ strength: 0.4 }).rect(-0.52, 0.5, 0.3, 0.3, MUSTARD, 0.95).rect(0.2, 0.02, 0.28, 0.26, RED, 0.95).line([[-0.52, 0.65], [-0.22, 0.65]], 0.025, INK, 0.6).line([[0.2, 0.15], [0.48, 0.15]], 0.025, INK, 0.6);
          p.poly([[-0.2, 1.4], [0, 0.72], [0.2, 1.4]], CREAM).poly([[-0.34, 1.4], [-0.2, 1.4], [0, 0.72], [-0.1, 0.6]], INK, 0.8).poly([[0.34, 1.4], [0.2, 1.4], [0, 0.72], [0.1, 0.6]], INK, 0.8);
          for (const y of [0.46, 0.2, -0.04]) p.circle(0, y, 0.065, RED).circle(-0.015, y + 0.015, 0.025, CREAM, 0.7);
          p.band(-0.2, -0.08, RED).zigzag({ y: -0.08, h: 0.1, period: 0.18, c: RED });
        },
      },
      head: {
        at: [0, 1.36], expressions: ['happy', 'joy', 'surprised', 'scared', 'sad', 'worried', 'smug', 'wink'],
        shape: S.sym([[0, -0.04], [0.2, 0], [0.42, 0.3], [0.52, 0.74], [0.46, 1.04], [0.24, 1.2], [0, 1.24]]),
        paint: (p, mood) => {
          p.fill(SKIN).facets({ strength: 0.42, chips: 3 });
          p.poly([[-0.56, 0.6], [-0.3, 0.92], [-0.42, 1.24], [-0.6, 1.1]], PLUM).poly([[0.56, 0.6], [0.3, 0.92], [0.42, 1.24], [0.6, 1.1]], PLUM);
          p.cheek(-0.3, 0.42, 0.11, '#c9705a', 0.45).cheek(0.3, 0.42, 0.11, '#c9705a', 0.45);
          p.face(mood, { y: 0.74, gap: 0.23, r: 0.125, mouthY: 0.27, mouthW: 0.2, ink: INK, iris: '#24393a', lid: Col.dark(SKIN, 0.4), brow: PLUM, blush: false });
          p.poly([[0, 0.74], [0.12, 0.5], [0, 0.42], [-0.1, 0.5]], Col.dark(SKIN, 0.22)).poly([[0, 0.74], [0.12, 0.5], [0, 0.54]], Col.light(SKIN, 0.3), 0.8);
          p.poly([[-0.07, 0.0], [0.07, 0.0], [0, 0.1]], PLUM);
        },
      },
      armL: { paint: stripedSleeve }, foreL: { paint: stripedSleeve }, armR: { paint: stripedSleeve }, foreR: { paint: stripedSleeve },
      handL: { paint: glove }, handR: { paint: glove },
      legL: { shape: S.limb(0.8, 0.52, 0.44), paint: trouser }, legR: { shape: S.limb(0.8, 0.52, 0.44), paint: trouser },
      shinL: { paint: stocking }, shinR: { paint: stocking },
      footL: { shape: [[-0.5, -0.02], [-0.62, 0.18], [-0.46, 0.12], [-0.3, -0.06], [-0.1, 0.12], [0.12, 0.12], [0.2, -0.08], [0.14, -0.22], [-0.36, -0.22]], paint: (p) => p.fill(TEAL).facets().band(-0.22, -0.16, INK) },
      footR: { shape: S.mirror([[-0.5, -0.02], [-0.62, 0.18], [-0.46, 0.12], [-0.3, -0.06], [-0.1, 0.12], [0.12, 0.12], [0.2, -0.08], [0.14, -0.22], [-0.36, -0.22]]), paint: (p) => p.fill(TEAL).facets().band(-0.22, -0.16, INK) },
    },
    extras: [
      { name: 'bow', parent: 'body', at: [0, 1.34], z: 2.6, stiff: 3.2, lag: 0.3, shape: [[0, 0.08], [0.46, 0.26], [0.5, -0.22], [0, -0.08], [-0.5, -0.22], [-0.46, 0.26]], paint: (p) => p.fill(RED).facets({ strength: 0.5 }) .circle(0, 0, 0.09, MUSTARD) },
      { name: 'hat', parent: 'head', at: [0, 1.1], z: 2.4, stiff: 3, damp: 0.4, lag: 0.35, shape: [[-0.5, -0.1], [0.5, -0.1], [0.92, -0.06], [0.96, 0.06], [0.52, 0.12], [0.46, 0.36], [0.1, 0.5], [-0.34, 0.42], [-0.56, 0.16]], paint: (p) => p.fill(TEAL).facets({ strength: 0.5 }).band(-0.1, 0.02, Col.dark(TEAL, 0.4)).stripes({ angle: 60, w: 0.03, gap: 0.16, c: MUSTARD, a: 0.5 }) },
      { name: 'feather', parent: 'hat', at: [-0.3, 0.34], z: 2.7, stiff: 1.6, damp: 0.2, lag: 1.2, rest: 18, shape: [[-0.05, 0], [0.05, 0], [0.16, 0.4], [0.06, 0.8], [-0.1, 0.5]], paint: (p) => p.fill(MUSTARD).facets().line([[0, 0], [0.04, 0.75]], 0.025, INK, 0.6), brad: { r: 0.03 } },
    ],
  });
}

function rook(K) {
  const { S, Col } = K, F = '#34304a', F2 = '#514a6e';
  const feather = (p) => p.fill(F).facets({ strength: 0.4 }).scales({ r: 0.2, c: F2, a: 0.8, w: 0.035 });
  const wing = [[0, 0.16], [0.3, 0.02], [0.42, -0.6], [0.3, -1.25], [0.1, -1.0], [-0.02, -1.4], [-0.2, -1.05], [-0.32, -1.3], [-0.4, -0.6], [-0.26, 0]];
  const wingPaint = (p) => p.fill(Col.dark(F, 0.2)).facets({ strength: 0.45 }).scales({ r: 0.17, c: F2, a: 0.9, w: 0.035 }).band(-0.02, 0.2, RED);
  const leg = (p) => p.fill(MUSTARD).facets().stripes({ w: 0.03, gap: 0.09, c: Col.dark(MUSTARD, 0.5), a: 0.7 });
  const foot = [[-0.08, 0.06], [0.08, 0.06], [0.42, -0.14], [0.12, -0.08], [0.3, -0.2], [0, -0.1], [-0.2, -0.2], [-0.1, -0.06]];
  return {
    name: 'rook', scale: 1.25, faces: 'right', walk: 'hop', speed: 2.2,
    parts: [
      { name: 'body', shape: S.sym([[0, -0.1], [0.4, -0.02], [0.7, 0.4], [0.74, 0.95], [0.5, 1.5], [0.2, 1.72], [0, 1.74]]), z: 0, brad: false, paint: (p) => { feather(p); p.poly(S.sym([[0, 0.05], [0.3, 0.15], [0.44, 0.7], [0.3, 1.25], [0, 1.4]]), CREAM, 0.92).clip(S.sym([[0, 0.05], [0.3, 0.15], [0.44, 0.7], [0.3, 1.25], [0, 1.4]]), () => p.scales({ r: 0.16, c: Col.dark(CREAM, 0.3), a: 0.9, w: 0.03 })); p.poly([[-0.5, 1.5], [0.5, 1.5], [0.2, 1.74], [-0.2, 1.74]], RED).zigzag({ y: 1.36, h: 0.14, period: 0.2, c: RED }); } },
      { name: 'tail', parent: 'body', at: [-0.5, 0.35], z: -1.5, lag: 0.9, stiff: 2, shape: [[0.1, 0.2], [0.14, -0.14], [-0.5, -0.74], [-0.62, -0.5], [-0.84, -0.62], [-0.8, -0.3], [-1.0, -0.26], [-0.4, 0.22]], paint: (p) => p.fill(Col.dark(F, 0.25)).facets().stripes({ angle: 40, w: 0.04, gap: 0.14, c: F2, a: 0.8 }) },
      { name: 'legL', parent: 'body', at: [-0.22, 0.04], z: -1, shape: S.limb(0.62, 0.13, 0.1, 0.05), paint: leg },
      { name: 'footL', parent: 'legL', at: [0, -0.62], z: -0.8, stiff: 3, lag: 0.2, shape: foot, paint: leg, brad: { r: 0.04 } },
      { name: 'legR', parent: 'body', at: [0.24, 0.04], z: 1, shape: S.limb(0.62, 0.13, 0.1, 0.05), paint: leg },
      { name: 'footR', parent: 'legR', at: [0, -0.62], z: 1.2, stiff: 3, lag: 0.2, shape: foot, paint: leg, brad: { r: 0.04 } },
      { name: 'wingL', parent: 'body', at: [-0.42, 1.3], z: -2, side: -1, shape: wing, paint: wingPaint },
      { name: 'head', parent: 'body', at: [0.12, 1.66], z: 2, stiff: 2.8, lag: 0.25, brad: false, string: [0, 1.02], shape: [[-0.3, -0.08], [0.3, -0.08], [0.56, 0.2], [0.6, 0.62], [0.36, 0.94], [-0.1, 1.0], [-0.5, 0.74], [-0.56, 0.3]], paint: (p) => { p.fill(F).facets({ strength: 0.45 }); p.poly([[-0.56, 0.3], [-0.5, 0.74], [-0.1, 1.0], [-0.2, 0.5]], F2, 0.6); p.eye(0.2, 0.56, 0.15, { shape: 'round', white: MUSTARD, iris: INK, ring: Col.dark(F, 0.5), look: [0.4, -0.1] }); p.line([[0, 0.84], [0.42, 0.74]], 0.06, INK); } },
      { name: 'beak', parent: 'head', at: [0.5, 0.42], z: 2.2, stiff: 6, lag: 0, brad: false, shape: [[-0.08, 0.2], [0.5, 0.1], [0.98, -0.08], [0.4, -0.06], [-0.08, -0.04]], paint: (p) => p.fill('#d9a23a').facets({ strength: 0.5 }).circle(0.14, 0.08, 0.03, INK) },
      { name: 'jaw', parent: 'head', at: [0.46, 0.36], z: 1.8, stiff: 5, damp: 0.5, lag: 0, limits: [-30, 2], brad: false, shape: [[-0.06, 0.04], [0.42, 0.0], [0.8, -0.1], [0.3, -0.2], [-0.06, -0.14]], paint: (p) => p.fill('#b8822a').facets({ strength: 0.5 }) },
      { name: 'hat', parent: 'head', at: [-0.06, 0.92], z: 2.4, stiff: 3.5, lag: 0.4, rest: -8, brad: false, shape: [[-0.6, 0], [0.6, 0], [0.6, 0.12], [0.36, 0.12], [0.4, 0.9], [-0.4, 0.9], [-0.36, 0.12], [-0.6, 0.12]], paint: (p) => p.fill(INK).facets({ strength: 0.35, light: '#5a5068' }).band(0.12, 0.3, RED).poly([[0.14, 0.34], [0.34, 0.34], [0.34, 0.62], [0.14, 0.62]], CREAM).line([[0.18, 0.5], [0.3, 0.5]], 0.035, RED) },
      { name: 'wingR', parent: 'body', at: [0.3, 1.3], z: 3, side: 1, string: [0, -0.9], shape: wing, paint: wingPaint },
    ],
  };
}

// ------------------------------------------------------------------ the fairground (shared by the three acts)
function fairground(K, { night = false, moonUp = true } = {}) {
  const { S, Col, flat, stage, W, H, pal } = K, hz = K.horizon;
  K.backcloth((p) => {
    if (night) { p.gradient('#2f4a66', '#101c33', 90).rays({ x: 0, y: hz - 0.5, n: 30, c: '#4f7488', a: 0.2, sweep: 180 }).mottle({ c: ['#4f7488', '#0b1326'], size: 0.9, a: 0.2 }); p.scatter(70, (x, y, i, R) => p.star(x, y, 0.05 + R() * 0.07, '#cfd6ff', { n: 4, a: 0.7 })); return; }
    p.gradient('#a85f5c', '#e6b481', 90).mottle({ c: ['#f0cfa0', '#8a4a52'], size: 1.1, a: 0.16 });
    for (let i = 0; i < 6; i++) p.band(hz + 1.2 + i * 1.5, hz + 1.45 + i * 1.5 + (i % 2) * 0.3, '#f3d6a6', 0.13);
    p.glow(0, hz + 5, 7, '#f6dfa4', 0.5);
  });
  // far: the big wheel
  const wheelY = 5.2;
  const spokes = []; for (let i = 0; i < 8; i++) spokes.push(S.rot([[0.16, 0.62], [0.62, 2.12], [-0.62, 2.12], [-0.16, 0.62]], i * 45));
  flat({ name: 'frame', z: -6.2, x: -2.7, y: 0, shape: [[-1.8, 0], [-1.3, 0], [0, wheelY - 0.2], [1.3, 0], [1.8, 0], [0.2, wheelY + 0.4], [-0.2, wheelY + 0.4]], paint: (p) => p.fill('#7a3a28').facets() });
  flat({ name: 'wheel', z: -6.1, x: -2.7, y: wheelY, spin: 7, shape: S.ngon(24, 2.6), holes: spokes, paint: (p) => { p.fill(TEAL).facets({ strength: 0.3 }); p.ring(0, 0, 2.38, 0.2, MUSTARD).circle(0, 0, 0.5, RED).circle(0, 0, 0.2, MUSTARD); for (let i = 0; i < 8; i++) { const a = ((i * 45 + 22.5) * Math.PI) / 180; p.circle(Math.cos(a) * 2.38, Math.sin(a) * 2.38, 0.2, i % 2 ? RED : CREAM); } } });
  // far tents
  const tent = (x, z, w, h, c1, c2, seed) => flat({ name: 'tent' + seed, x, z, y: 0, seed, shape: [[-w / 2, -0.5], [w / 2, -0.5], [w / 2, h * 0.42], [w * 0.5 + 0.2, h * 0.47], [0.1, h], [0.1, h + 0.75], [0.6, h + 0.55], [0.1, h + 0.35], [-0.1, h], [-w * 0.5 - 0.2, h * 0.47], [-w / 2, h * 0.42]], paint: (p) => { p.fill(c1); p.clip([[-w, -1], [w, -1], [w, h * 0.42], [-w, h * 0.42]], () => p.stripes({ angle: 90, w: w / 9, gap: w / 9, c: c2, a: 0.95 })); p.clip([[-w, h * 0.42], [w, h * 0.42], [0, h * 1.02]], () => p.rays({ x: 0, y: h, n: 14, c: c2, a: 0.95, start: 180, sweep: 180 })); p.facets({ strength: 0.28 }).band(h * 0.4, h * 0.48, MUSTARD).zigzag({ y: h * 0.3, h: 0.14, period: 0.3, c: MUSTARD }); p.poly([[-w * 0.12, -0.5], [0, h * 0.26], [w * 0.12, -0.5]], INK, 0.85).poly([[0.1, h + 0.35], [0.6, h + 0.55], [0.1, h + 0.75]], RED); } });
  tent(2.6, -5.2, 3.6, 4.6, CREAM, RED, 11); tent(-3.6, -4.2, 2.6, 3.2, MUSTARD, TEAL, 12); tent(4.4, -3.4, 2.2, 2.6, CREAM, TEAL, 13);
  // mid: a low rise and lamp posts
  flat({ name: 'rise', z: -3, y: 0, shape: S.hill(W + 8, 1.0, 4, 7, 0.4), paint: (p) => p.fill('#8a4a26').facets({ strength: 0.3, axis: 'h' }).stripes({ angle: 8, w: 0.05, gap: 0.24, c: '#5a2e1a', a: 0.5 }) });
  const lamp = (x, z, seed) => {
    flat({ name: 'lamp' + seed, x, z, y: 0, seed, sway: { amp: 0.5, period: 5 }, shape: [[-0.09, -0.3], [0.09, -0.3], [0.07, 3.3], [0.34, 3.5], [0.4, 4.1], [0.2, 4.36], [-0.2, 4.36], [-0.4, 4.1], [-0.34, 3.5], [-0.07, 3.3]], paint: (p) => { p.fill(PLUM).facets({ strength: 0.3 }); p.poly([[-0.24, 3.6], [0.24, 3.6], [0.28, 4.1], [-0.28, 4.1]], '#ffe19a').band(1.2, 1.3, MUSTARD); } });
    return K.glow({ x, z: z + 0.1, y: 3.85, r: 1.5, color: '#ffcf7a', opacity: night ? 0.75 : 0.35 });
  };
  lamp(-3.5, -1.9, 1); lamp(3.6, -2.3, 2);
  // bunting across the top
  const flags = [[-5.4, 0.14], [-5.4, 0]]; for (let i = 0; i < 9; i++) { const x = -5.4 + i * 1.2; flags.push([x + 0.6, -0.9 - (i % 2) * 0.12], [x + 1.2, 0]); } flags.push([5.4, 0.14]);
  flat({ name: 'bunting', z: -2.4, y: 9.2, hang: [[-5, 0.1], [5, 0.1]], sway: { amp: 0.5, period: 6 }, shape: flags, paint: (p) => { p.fill(CREAM); for (let i = 0; i < 9; i++) p.vband(-5.4 + i * 1.2, -4.2 + i * 1.2, [RED, MUSTARD, TEAL][i % 3]); p.facets({ strength: 0.3, axis: 'v' }).band(0, 0.14, CREAM); } });
  // the moon and its halo
  const moonHome = { x: 2.2, y: 9.3 };
  const moon = flat({ name: 'moon', z: -4, x: moonHome.x, y: moonUp ? moonHome.y : -4, rot: -24, hang: [[0.3, 1.1]], sway: { amp: 0.7, period: 5.5 }, glow: true, edge: 'none', shape: S.crescent(1.25, 0.56), paint: (p) => p.fill('#fff2c4').plane(0.7, 0, 0, '#f3d77a', 0.8).circle(0.72, 0.4, 0.13, '#e6c25c', 0.7).circle(0.8, -0.35, 0.09, '#e6c25c', 0.7).circle(0.55, -0.75, 0.06, '#e6c25c', 0.7) });
  const moonGlow = K.glow({ x: moonHome.x + 0.4, y: moonUp ? moonHome.y : -4, z: -4.2, r: 3.2, color: '#ffe9a0', opacity: night ? 0.5 : 0.28 });
  moon.glowFlat = moonGlow;
  moon.go = (t, secs, easing) => { moon.to(t, secs, easing); const g = {}; if (t.x != null) g.x = t.x + 0.4; if (t.y != null) g.y = t.y; moonGlow.to(g, secs, easing); };
  // stars wait in the flies
  const stars = [];
  for (let i = 0; i < 9; i++) { const R = K.rng(50 + i); stars.push(flat({ name: 'star' + i, z: -6.6 + (i % 3) * 0.3, x: -4.2 + i * 1.05 + R.range(-0.3, 0.3), y: 7.2 + R.range(0, 4.6), hang: true, out: true, glow: true, edge: 'none', sway: { amp: 1.2, period: 3 + R() * 2 }, shape: S.star(5, 0.36 + R() * 0.16, 0.15, 90 + R.range(-15, 15)), paint: (p) => p.fill('#ffe9a0').plane(0, 0, 135, '#fff8dc', 0.7) })); }
  // near: crates and grass at the lip
  flat({ name: 'crates', z: 1.7, x: -3.9, y: -0.2, scale: 0.8, haze: false, shape: [[-1.3, -0.6], [1.1, -0.6], [1.1, 0.8], [0.3, 0.8], [0.3, 1.5], [-0.8, 1.5], [-0.8, 0.8], [-1.3, 0.8]], paint: (p) => { p.fill('#3d2a22').facets({ strength: 0.3 }).woodgrain({ a: 0.4, angle: 0 }); p.line([[-1.3, 0.8], [1.1, 0.8]], 0.06, INK).line([[-0.8, 1.5], [0.3, 0.8]], 0.07, INK, 0.7).line([[-1.3, 0.8], [1.1, -0.6]], 0.07, INK, 0.6).star(-0.25, 1.15, 0.2, RED); } });
  flat({ name: 'tufts', z: 1.9, x: 3.3, y: 0, haze: false, shape: S.peaks(3.4, 0.9, 9, 3, -0.6), paint: (p) => p.fill('#1f2b24').facets({ strength: 0.25, axis: 'h' }) });
  // three balls, parked off stage until someone juggles
  const balls = [RED, MUSTARD, CREAM].map((c, i) => flat({ name: 'ball' + i, z: 0.6, x: 0, y: -3, haze: false, shape: S.ngon(10, 0.27), paint: (p) => p.fill(c).facets({ strength: 0.5 }).star(0, 0, 0.13, i === 2 ? RED : CREAM) }));
  // the audience waits under the lip
  const heads = [[-4.1, 0.9, 0.5], [-3, 1.25, 0.56], [-1.9, 0.8, 0.48], [-0.8, 1.15, 0.52], [0.4, 0.85, 0.5], [1.5, 1.3, 0.58], [2.7, 0.9, 0.5], [3.8, 1.2, 0.54]];
  let crowdShape = [[-5.5, -1.4], [5.5, -1.4], [5.5, 0.2]];
  for (const [x, y, r] of heads.slice().reverse()) { crowdShape.push([x + r * 1.5, y - r * 1.3]); for (let k = 0; k <= 8; k++) { const a = (k / 8) * Math.PI; crowdShape.push([x + Math.cos(a) * r, y + Math.sin(a) * r * 1.05]); } crowdShape.push([x - r * 1.5, y - r * 1.3]); }
  crowdShape.push([-5.5, 0.2]);
  const crowd = flat({ name: 'crowd', z: 2.15, y: -0.5, out: true, enter: 'rise', haze: false, edge: 'none', shape: crowdShape, bob: { amp: 0.05, period: 1.3 }, paint: (p) => { p.fill('#161016'); for (const [x, y, r] of heads) p.arc(x, y, r * 0.82, 30, 150, 0.06, '#5a3a3a', 0.8); } });
  return { moon, moonGlow, moonHome, stars, balls, crowd };
}

/** three balls in a cascade over a puppet's hands; returns stop() */
function juggle(K, pim, balls, { height = 2.4 } = {}) {
  let on = true, t0 = K.stage.t;
  balls.forEach((b) => b.show());
  K.stage.tick((dt, t) => {
    if (!on) return;
    const l = pim.point('handL', [0, -0.2]), r = pim.point('handR', [0, -0.2]), fy = K.stage.floorY(0.6);
    balls.forEach((b, i) => {
      const ph = (t - t0) * 1.15 + i / 3, n = Math.floor(ph), u = ph - n, a = n % 2 ? r : l, c = n % 2 ? l : r;
      b.home.x = a.x + (c.x - a.x) * u; b.home.y = a.y + (c.y - a.y) * u - fy + height * 4 * u * (1 - u); b.home.rot = ph * 220;
    });
  });
  return () => { on = false; };
}

// ------------------------------------------------------------------ the play
export default {
  title: 'The Juggler and the Moon', kicker: 'A puppet play in three acts', byline: 'for one juggler, one crow and a borrowed moon',
  theme: 'carnival', stage: { w: 'auto', h: 13, frame: 'open' }, curtain: 'drop', /* or 'sides' */ seed: 7,
  cast: (K) => ({ pim: K.puppet(pim(K)), rook: K.puppet(rook(K)) }),
  acts: [
    {
      name: 'Act I · The Empty Fairground', mood: 'dusk',
      set: (K) => fairground(K),
      beats: [
        { text: 'At the edge of town stood a fairground that nobody visited any more.', do: ({ stage }) => stage.view({ zoom: 1.0 }) },
        { text: 'Its last performer was Pim, a juggler with three balls and no audience at all.', do: ({ pim, at }) => { pim.enter('left', -0.6); at(2.6, () => { pim.express('wink'); pim.act('bow'); }); } },
        { text: 'So every evening he juggled for the only one who ever watched: the Moon.', do: ({ pim, balls, K, set, at, stage }) => { pim.express('joy'); pim.loop('juggle'); set.stop = juggle(K, pim, balls); at(1, () => stage.view({ zoom: 1.18, x: 0, y: 6.4 })); } },
        {
          text: 'But tonight he threw one ball a little too high —', hold: 5,
          do: ({ pim, balls, moon, moonGlow, set, stage, sound, at }) => {
            set.stop && set.stop(); pim.loop(null); pim.express('surprised'); pim.act('reach', { dur: 2.2 }); stage.view({ zoom: 1 });
            const b = balls[0], fy = stage.floorY(0.6); balls[1].hide(); balls[2].hide(); sound.whistle(1);
            b.to({ x: moon.home.x - 0.3, y: moon.home.y + stage.floorY(-4) - fy - 0.6, rot: 900 }, 1.0);
            at(1.0, () => { sound.clack(); stage.shake(0.12, 0.3); moon.nudge(16); b.to({ x: 5.8, y: 3, rot: 1500 }, 0.9); });
            at(1.9, () => { b.hide(); sound.whistle(-1); moon.go({ y: -5, rot: 60 }, 1.3, (u) => u * u); });
            at(3.2, () => { sound.thud(); stage.shake(0.3, 0.5); stage.mood('dark', 0.5); pim.express('scared'); pim.act('startle'); moonGlow.hide(); });
          },
        },
      ],
    },
    {
      name: 'Act II · A Night Without a Moon', mood: 'dark',
      set: (K) => { const s = fairground(K, { night: true, moonUp: false }); s.moon.hide(); s.moonGlow.hide(); return s; },
      beats: [
        { text: 'The sky went out like a lamp. Somewhere behind the tents, something heavy said thump.', do: ({ pim }) => { pim.place(-0.8).express('scared').loop('tremble'); } },
        { text: '“You have knocked the light out of the sky,” croaked Madame Rook, who sold the tickets. “I expect you will be wanting to put it back.”', who: 'Madame Rook', do: ({ pim, rook, stage, at }) => { pim.loop(null); pim.express('worried'); stage.mood('night', 2); rook.enter('right', 2.3); at(1.6, () => { rook.say(4.5); rook.act((t) => ({ wingR: 46 + 10 * Math.sin(t * 6), head: -6 }), { dur: 3.5 }); pim.express('sad'); pim.act('droop', { dur: 3 }); }); } },
        { text: 'They found it behind the big top: dented, sulking, and glowing with embarrassment.', do: ({ pim, rook, moon, moonGlow, stage, sound, at }) => { moon.show(); moonGlow.show(); moon.home.x = 0.9; moon.home.y = 1.2 - stage.floorY(-4) + stage.floorY(0.8); moon.home.z = 0.8; moon.home.rot = 62; moon.o.hang = false; moon.strings.forEach((s) => (s.m.visible = false)); moon.strings = []; moonGlow.home.x = 0.9; moonGlow.home.y = 1.4; moonGlow.home.z = 0.6; pim.moveTo(-1.6); rook.moveTo(3.1); stage.spot(0.6, 3); at(1.4, () => { pim.express('surprised'); pim.act('point', { side: 'R', up: -40, dur: 2.4 }); sound.chime(3, 70); stage.view({ zoom: 1.25, x: 0.5, y: 4 }); }); } },
        { text: 'Pim had no ladder. But he had two hands, and a great deal of practice.', do: ({ pim, rook, stage, at }) => { stage.view({ zoom: 1 }); pim.express('smug'); pim.act('think', { dur: 2.2 }); at(2.3, () => { pim.express('joy'); pim.act('cheer', { dur: 1.4 }); rook.act((t) => ({ wingR: 70, wingL: -70, _y: 0.3 * Math.abs(Math.sin(t * 9)) }), { dur: 1.2 }); }); } },
      ],
    },
    {
      name: 'Act III · The Longest Throw', mood: 'night',
      set: (K) => { const s = fairground(K, { night: true, moonUp: false }); const st = K.stage, m = s.moon; m.home.z = 0.8; m.home.x = 0.2; m.home.y = 3.0; m.home.rot = 20; m.o.hang = false; m.strings.forEach((x) => (x.m.visible = false)); m.strings = []; s.moonGlow.home.z = 0.6; s.moonGlow.home.x = 0.2; s.moonGlow.home.y = 3.2; return s; },
      beats: [
        {
          text: 'One — two — three! He juggled the Moon itself, a little higher every time,', hold: 6.5,
          do: ({ pim, rook, moon, stage, sound, at }) => {
            pim.place(-0.4).express('happy'); rook.place(3.3); rook.face('left'); pim.pose({ armR: 60, foreR: 70, armL: -60, foreL: -70 });
            const toss = (t, y, x) => { at(t, () => { pim.act('hop', { height: 0.35 }); sound.whistle(1); moon.go({ y, x, rot: moon.home.rot + 180 }, 0.75, (u) => 1 - (1 - u) * (1 - u)); }); at(t + 0.8, () => moon.go({ y: 3.1, x: -x * 0.4, rot: moon.home.rot + 180 }, 0.7, (u) => u * u)); at(t + 1.5, () => sound.clack()); };
            toss(0.3, 5.6, 0.5); toss(2.1, 7.4, -0.4); toss(3.9, 9.2, 0.4);
            stage.spot(0, 6);
          },
        },
        {
          text: 'until the sky reached down and caught it.', hold: 5.5,
          do: ({ pim, moon, moonGlow, moonHome, stars, stage, sound, at }) => {
            pim.pose(); pim.express('surprised'); pim.act('reach', { dur: 3 }); sound.whistle(1);
            moon.go({ y: 10.6, x: 1.6, rot: 336 }, 1.4, (u) => 1 - (1 - u) ** 3);
            at(1.4, () => { sound.chime(5, 74); moonGlow.home.z = -4.2; moon.home.z = -4; moon.home.rot = -24; moon.home.x = moonHome.x; moon.home.y = moonHome.y; moonGlow.home.x = moonHome.x + 0.4; moonGlow.home.y = moonHome.y; moon.nudge(8); stage.spot(0, 6.5); });
            stars.forEach((s, i) => at(1.8 + i * 0.16, () => s.in()));
          },
        },
        { text: 'All over town, people looked up. And for the first time in years, somebody clapped.', hold: 6, do: ({ crowd, pim, rook, stage, sound, at }) => { stage.mood({ amb: ['#7a5f78', 1.0], key: ['#ffcf96', 2.2], halo: ['#ffc65c', 0.5], foot: 0.9, vig: 0.66 }, 3); crowd.in(); pim.express('surprised'); pim.act('startle', { dur: 0.8 }); at(1.6, () => pim.express('joy')); for (let i = 0; i < 14; i++) at(1.6 + i * 0.24 + (i % 3) * 0.05, () => sound.clack()); at(1.6, () => rook.act((t) => ({ wingR: 60 + 30 * Math.sin(t * 16), wingL: -60 - 30 * Math.sin(t * 16) }), { dur: 3.4 })); } },
        { text: 'Pim took his bow. They say the Moon still winks at him, every evening, just before the show.', hold: 7, do: ({ pim, moon, stage, at }) => { pim.express('happy'); pim.act('bow', { dur: 2.6 }); at(2.8, () => { pim.express('wink'); pim.act('wave', { side: 'R', dur: 3 }); moon.nudge(10); }); stage.view({ zoom: 1.12, x: 0, y: 6 }); } },
      ],
    },
  ],
};
