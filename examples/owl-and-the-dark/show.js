// The Owlet Who Counted the Dark — an original puppet play in three acts. Open stage, woodland palette.
//
// PUPPET SPEC
//   STORY       Tuppence the owlet dreads the night because she is sure the dark is empty; an old hedgehog makes her
//               come down and count what is in it (a glow-worm, fireflies, a drifting seed, the stars) until she runs
//               out of numbers. Last image: the owlet asleep under lowered stars, the pale seed standing on her head.
//   THEATRE     open full-screen stage (w 'auto' x 13, frame 'open'), woodland theme for light, grade and card (its
//               ornament swapped for an oak leaf, trim dulled, haze pulled to grey-teal). Pale cut edge.
//               Palette: rust #b5622f + ochre #cf9a45 (warm family: owl, dusk) against teal #2f5f66 + deep
//               blue-green #17323c + moss #3c4f3c (cool family: night, wood), cream #eadbb8, umber #4a3226,
//               ink #141014, one accent: glow-worm green #cfe26a (small, lights only)
//   CAST        Tuppence: a front-facing owlet, head wider than her body, two cream face discs with huge eyes, a
//                 chevron bib; known by the two loose ear tufts that swing a beat late. Rust / cream / ochre.
//                 5.6 tall, own rig (wings named armL/R + foreL/R so the gesture library drives them), hops.
//                 Expressions: happy, worried, scared, shut, surprised, joy, sleepy, asleep.
//               Old Burdock: a hedgehog in profile, a saw-toothed dome of quills, brass spectacles, a teal scarf
//                 whose loose end trails. Umber / tan / teal. 3.4 tall, own rig with a jaw, slow walk.
//                 Expressions: neutral, happy.
//               the Seed: one dandelion seed on one string, a dark grain on a stalk under a pale glowing parasol of
//                 nine filaments that rocks as it drifts. 1.7 tall, floats.
//   SETS        I  K.place('forest') toned to dusk (apricot-to-teal cloth, trunks, canopy, falling leaves) + a far
//                  hill, the sun, the oak with a lit hollow and the bough the owlet stands on, a russet bush, three
//                  hung leaves, toadstools at the lip, and the night cloth waiting in the flies
//               II K.place('forest', night) toned blue-green, air empty + four hung vines, a fern with a glow-worm,
//                  fireflies under the floor, a log at the lip
//               III K.place('meadow', night) + two firs, a stump with a glow-worm, six dandelion clocks, fireflies,
//                  glow-worms in the lip grass, a sky-wide row of stars waiting in the flies
//   MECHANISMS  the sun sinks behind the hill; the night is lowered as a cloth from the flies; a glow-worm lamp
//               switches on; fireflies rise through the floor and wander on a ticker; the seed is flown in on its
//               string; the stars are let down one by one. Idle: every scenic flat sways, rocks or bobs except the
//               oak and its bough (the owlet's floor). Sets are written against K.W; action stays inside x = +-3.6.
//   LIGHT       I dusk -> sunset dim -> night; II gloom -> glimmer as the lights arrive; III glimmer -> starlit.
//               The spot follows the owlet; pushes in on the glow-worm and on the last image.
//   BEATS       0 establish: owlet on her bough, a preen                         | happy
//               1 want: the sun sinks, she watches it go                          | worried        | creak
//               2 turn: the night cloth comes down, she trembles                  | scared         | whoosh, thud
//               3 speak: Burdock walks on below and beckons                       | surprised      | steps
//               4 try: she flaps down with her eyes shut                          | shut           | whoosh, thud
//               5 speak: "One" - the glow-worm lights, push in                    | worried -> surprised | chime
//               6 speak: fireflies rise, the light lifts                          | surprised -> happy   | chimes
//               7 turn: the seed is flown in and lands on her head                | surprised -> joy     | bell
//               8 travel: the seed leads them into the clearing                   | happy
//               9 payoff: the stars are lowered on strings                        | surprised -> joy     | chimes
//               10 coda: she counts with one wing                                 | happy
//               11 last image: asleep, seed on her head, push in                  | sleepy -> asleep     | bell
//   QA          title; all 12 beats settled in portrait AND wide; mid-motion 1@1.2 (sun half down), 3@1.2 (hedgehog
//               entering), 6@1.0 (fireflies rising), 9@1.6 (stars coming down). Each must show: owlet ~43 % of the
//               stage height, face readable, pins and strings, three depth bands, a dark lip, night dark but legible.

const INK = '#141014', CREAM = '#eadbb8', RUST = '#b5622f', OCHRE = '#cf9a45', UMBER = '#4a3226', TAN = '#c9a577';
const TEAL = '#2f5f66', DEEP = '#17323c', MOSS = '#3c4f3c', GLOW = '#cfe26a', STAR = '#f6e9b8', DISC = '#e3cfa2', EYEW = '#f4ebd2';
const OX = -2.0, BX = 2.3;      // where the owlet and the hedgehog stand on the forest floor

// ------------------------------------------------------------------ cast
/** one owl eye, drawn by hand so the beak can stay a beak: kind = open | wide | half | worried | happy | asleep | shut */
function owlEye(p, K, cx, cy, R, s, kind, look = [0, 0]) {
  const { S, Col } = K, lid = Col.dark(DISC, 0.28);
  if (kind === 'happy') return p.arc(cx, cy - R * 0.35, R * 0.8, 25, 155, 0.1, INK);
  if (kind === 'asleep') return p.arc(cx, cy + R * 0.5, R * 0.8, 205, 335, 0.1, INK);
  if (kind === 'shut') return p.line([[cx + s * R * 0.75, cy + R * 0.5], [cx - s * R * 0.45, cy], [cx + s * R * 0.75, cy - R * 0.5]], 0.1, INK);
  const wide = kind === 'wide', rr = wide ? R * 1.12 : R;
  p.circle(cx, cy, rr * 1.13, UMBER).circle(cx, cy, rr, EYEW);
  const ix = cx + look[0] * rr * 0.3, iy = cy + look[1] * rr * 0.3;
  p.circle(ix, iy, rr * (wide ? 0.5 : 0.72), OCHRE).circle(ix, iy, rr * (wide ? 0.27 : 0.47), INK).circle(ix - rr * 0.16, iy + rr * 0.18, rr * 0.13, EYEW, 0.95);
  if (kind === 'half') p.clip(S.circle(rr * 1.13, cx, cy), () => p.rect(cx - R * 1.4, cy + R * 0.02, R * 2.8, R * 1.4, lid)).line([[cx - R * 1.08, cy + R * 0.02], [cx + R * 1.08, cy + R * 0.02]], 0.06, UMBER);
  if (kind === 'worried') { const xi = cx - s * R * 1.3, xo = cx + s * R * 1.3; p.clip(S.circle(rr * 1.13, cx, cy), () => p.poly([[xi, cy + R * 0.86], [xo, cy + R * 0.2], [xo, cy + R * 1.5], [xi, cy + R * 1.5]], lid)).line([[xi + s * R * 0.35, cy + R * 0.78], [xo - s * R * 0.2, cy + R * 0.24]], 0.06, UMBER); }
  return p;
}
const OWL_FACE = {
  happy: { eyes: 'open', brow: [1.16, 1.2], smile: true, blush: true },
  worried: { eyes: 'worried', brow: [1.27, 1.1], look: [0.6, -0.5], wavy: true, sweat: true },
  scared: { eyes: 'wide', brow: [1.34, 1.14], gape: 0.3, sweat: true },
  shut: { eyes: 'shut', brow: [1.1, 1.2], wavy: true },
  surprised: { eyes: 'wide', brow: [1.32, 1.3], gape: 0.18 },
  joy: { eyes: 'happy', brow: [1.24, 1.3], gape: 0.24, blush: true },
  sleepy: { eyes: 'half', brow: [1.1, 1.14], look: [0, -0.7], flat: true },
  asleep: { eyes: 'asleep', brow: [1.08, 1.12], smile: true, blush: true },
};
function owlFace(p, K, mood) {
  const { S, Col } = K, E = OWL_FACE[mood] || OWL_FACE.happy, ey = 0.78, gap = 0.44, R = 0.29;
  p.fill(RUST).facets({ strength: 0.42, chips: 3 });
  p.poly([[-0.62, 1.5], [0, 1.02], [0.62, 1.5]], Col.dark(RUST, 0.35), 0.85);                        // the dark widow's peak
  for (const s of [-1, 1]) p.circle(s * gap, ey - 0.04, 0.5, DISC);                                    // two face discs
  p.poly([[-0.74, 0.52], [0, -0.04], [0.74, 0.52], [0, 0.95]], DISC);
  p.plane(-0.5, 0.9, 135, EYEW, 0.35).plane(0.55, 0.3, -45, Col.dark(DISC, 0.3), 0.35);
  for (const s of [-1, 1]) p.arc(s * gap, ey - 0.04, 0.5, s > 0 ? -70 : 110, s > 0 ? 70 : 250, 0.05, Col.dark(RUST, 0.3), 0.8);
  if (E.blush) p.cheek(-0.64, 0.36, 0.12, '#c9644e', 0.45).cheek(0.64, 0.36, 0.12, '#c9644e', 0.45);
  for (const s of [-1, 1]) owlEye(p, K, s * gap, ey, R, s, E.eyes, E.look);
  for (const s of [-1, 1]) p.line([[s * 0.13, E.brow[0]], [s * 0.72, E.brow[1]]], 0.1, UMBER);         // feather brows
  // the beak: shut is one diamond; open drops a lower half and shows the dark inside
  const g = E.gape || 0;
  if (g) p.poly([[-0.12, 0.44], [0.12, 0.44], [0, 0.26 - g]], '#5a2420').poly([[-0.08, 0.36 - g], [0.08, 0.36 - g], [0, 0.22 - g]], Col.dark(OCHRE, 0.3));
  const tip = g ? 0.36 : 0.26;
  p.poly([[-0.14, 0.56], [0, 0.63], [0.14, 0.56], [0, tip]], OCHRE).poly([[-0.14, 0.56], [0, 0.63], [0, tip]], Col.light(OCHRE, 0.4), 0.7);
  if (E.smile) p.arc(0, 0.37, 0.27, 222, 318, 0.055, UMBER);
  if (E.flat) p.line([[-0.12, 0.14], [0.12, 0.14]], 0.055, UMBER);
  if (E.wavy) p.line([[-0.2, 0.13], [-0.1, 0.18], [0, 0.11], [0.1, 0.18], [0.2, 0.13]], 0.055, UMBER);
  if (E.sweat) p.poly(S.move(S.leaf(0.24, 0.13), 0.84, 0.98), '#b9d6d2', 0.9);
}

function owl(K) {
  const { S, Col } = K;
  const feather = (p) => p.fill(RUST).scales({ r: 0.15, c: Col.dark(RUST, 0.4), a: 0.75, w: 0.035 }).facets({ strength: 0.4 });
  const wingA = [[-0.2, 0.12], [0.12, 0.18], [0.3, -0.1], [0.28, -0.74], [0.06, -0.9], [-0.16, -0.72], [-0.26, -0.2]];
  const wingB = [[-0.2, 0.1], [0.2, 0.12], [0.26, -0.5], [0.14, -0.42], [0.08, -0.72], [-0.03, -0.5], [-0.1, -0.78], [-0.2, -0.46]];
  const tipPaint = (p) => p.fill(Col.dark(RUST, 0.25)).stripes({ w: 0.07, gap: 0.1, c: CREAM, a: 0.75 }).facets({ strength: 0.4 });
  const foot = [[-0.1, 0.06], [0.1, 0.06], [0.3, -0.14], [0.12, -0.08], [0.02, -0.2], [-0.1, -0.08], [-0.28, -0.14]];
  const legPaint = (p) => p.fill(OCHRE).facets({ strength: 0.45 });
  const tuft = S.leaf(0.62, 0.34), tuftPaint = (p) => p.fill(Col.dark(RUST, 0.3)).facets({ strength: 0.45 }).line([[0, 0.06], [0, 0.5]], 0.04, OCHRE, 0.8);
  const bib = S.sym([[0, 0.1], [0.4, 0.2], [0.55, 0.8], [0.4, 1.4], [0, 1.56]]);
  return {
    name: 'owl', scale: 1.45, faces: 'front', walk: 'hop', speed: 2.6, brad: { color: '#c9a24a' },
    parts: [
      { name: 'body', z: 0, shape: S.sym([[0, 0], [0.5, 0.04], [0.8, 0.45], [0.86, 1.0], [0.7, 1.5], [0.4, 1.8], [0, 1.84]]), paint: (p) => { feather(p); p.poly(bib, DISC).clip(bib, () => { for (let i = 0; i < 6; i++) { const y = 0.34 + i * 0.2; p.line([[-0.16, y + 0.08], [0, y], [0.16, y + 0.08]], 0.06, RUST, 0.9); } p.plane(-0.3, 1.2, 135, EYEW, 0.3); }); } },
      { name: 'tail', parent: 'body', at: [0, 0.16], z: -1.5, lag: 0.9, stiff: 2, brad: false, shape: [[-0.3, 0.1], [0.3, 0.1], [0.42, -0.26], [0.14, -0.2], [0, -0.32], [-0.14, -0.2], [-0.42, -0.26]], paint: tipPaint },
      { name: 'legL', parent: 'body', at: [-0.3, 0.08], z: -1, brad: false, shape: S.limb(0.22, 0.2, 0.16, 0.06), paint: legPaint },
      { name: 'footL', parent: 'legL', at: [0, -0.2], z: 0.6, stiff: 3, lag: 0.2, brad: { r: 0.035 }, shape: foot, paint: legPaint },
      { name: 'legR', parent: 'body', at: [0.3, 0.08], z: -1, brad: false, shape: S.limb(0.22, 0.2, 0.16, 0.06), paint: legPaint },
      { name: 'footR', parent: 'legR', at: [0, -0.2], z: 0.6, stiff: 3, lag: 0.2, brad: { r: 0.035 }, shape: S.mirror(foot), paint: legPaint },
      { name: 'head', parent: 'body', at: [0, 1.7], z: 2, stiff: 2.8, damp: 0.42, lag: 0.25, brad: false, string: [0, 1.46], expressions: ['happy', 'worried', 'scared', 'shut', 'surprised', 'joy', 'sleepy', 'asleep'],
        shape: S.sym([[0, -0.12], [0.45, -0.06], [0.86, 0.3], [1.0, 0.8], [0.92, 1.2], [0.6, 1.42], [0, 1.48]]), paint: (p, mood) => owlFace(p, K, mood) },
      { name: 'armL', parent: 'body', at: [-0.72, 1.42], z: 3, side: -1, shape: S.mirror(wingA), paint: feather },
      { name: 'armR', parent: 'body', at: [0.72, 1.42], z: 3, side: 1, shape: wingA, paint: feather },
      { name: 'foreL', parent: 'armL', at: [-0.04, -0.7], z: 2.6, stiff: 2, damp: 0.3, lag: 0.9, limits: [-60, 60], string: [0, -0.6], shape: S.mirror(wingB), paint: tipPaint },
      { name: 'foreR', parent: 'armR', at: [0.04, -0.7], z: 2.6, stiff: 2, damp: 0.3, lag: 0.9, limits: [-60, 60], string: [0, -0.6], shape: wingB, paint: tipPaint },
      { name: 'tuftL', parent: 'head', at: [-0.72, 1.3], z: 1.7, rest: 24, stiff: 1.5, damp: 0.16, lag: 1.3, brad: { r: 0.04 }, shape: tuft, paint: tuftPaint },
      { name: 'tuftR', parent: 'head', at: [0.72, 1.3], z: 1.7, rest: -24, stiff: 1.5, damp: 0.16, lag: 1.3, brad: { r: 0.04 }, shape: tuft, paint: tuftPaint },
    ],
  };
}

function burdock(K) {
  const { S, Col } = K, QUILL = '#3f2b24';
  const back = [[-1.0, 0], [0.7, 0], [1.0, 0.3], [1.05, 0.75], [0.8, 1.05], [0.62, 1.5], [0.5, 1.2], [0.28, 1.7], [0.14, 1.32], [-0.1, 1.76], [-0.24, 1.34], [-0.5, 1.66], [-0.6, 1.24], [-0.88, 1.46], [-0.92, 1.04], [-1.2, 1.14], [-1.14, 0.76], [-1.38, 0.7], [-1.2, 0.4], [-1.32, 0.2]];
  const belly = [[-0.8, 0], [0.7, 0], [1.0, 0.3], [1.05, 0.75], [0.8, 1.05], [0.45, 0.72], [-0.2, 0.45], [-0.9, 0.28]];
  const skin = (p) => p.fill(TAN).facets({ strength: 0.42 });
  const foot = [[-0.12, 0.06], [0.12, 0.06], [0.42, -0.1], [0.4, -0.18], [-0.14, -0.18]];
  const scarf = (p) => p.fill(TEAL).stripes({ w: 0.07, gap: 0.12, c: CREAM, a: 0.85 }).facets({ strength: 0.38 });
  return {
    name: 'burdock', scale: 1.5, faces: 'right', walk: 'walk', speed: 2.2, brad: { color: '#b89a5a' },
    parts: [
      { name: 'body', z: 0, shape: back, paint: (p) => { p.fill(QUILL).stripes({ angle: 62, w: 0.05, gap: 0.15, c: OCHRE, a: 0.5 }).facets({ strength: 0.4 }); p.poly(belly, TAN).plane(0.5, 0.5, -45, Col.dark(TAN, 0.4), 0.4).plane(0, 0.2, 135, Col.light(TAN, 0.3), 0.35); } },
      { name: 'legL', parent: 'body', at: [-0.55, 0.08], z: -1, brad: false, shape: S.limb(0.26, 0.28, 0.22, 0.06), paint: (p) => p.fill(Col.dark(TAN, 0.25)).facets() },
      { name: 'footL', parent: 'legL', at: [0, -0.24], z: -0.8, stiff: 3, lag: 0.2, brad: { r: 0.035 }, shape: foot, paint: (p) => p.fill(Col.dark(TAN, 0.3)).facets() },
      { name: 'legR', parent: 'body', at: [0.32, 0.08], z: 1, brad: false, shape: S.limb(0.26, 0.28, 0.22, 0.06), paint: skin },
      { name: 'footR', parent: 'legR', at: [0, -0.24], z: 1.2, stiff: 3, lag: 0.2, brad: { r: 0.035 }, shape: foot, paint: skin },
      { name: 'head', parent: 'body', at: [0.82, 0.86], z: 2, stiff: 2.6, damp: 0.5, lag: 0.25, string: [-0.05, 0.58], expressions: ['neutral', 'happy'],
        shape: [[-0.36, -0.3], [0.3, -0.32], [0.95, -0.12], [1.03, 0.02], [0.9, 0.13], [0.4, 0.42], [0.0, 0.6], [-0.36, 0.46], [-0.5, 0.1]],
        paint: (p, mood) => {
          skin(p); p.poly([[-0.5, 0.1], [-0.36, 0.46], [0, 0.6], [0.2, 0.52], [-0.12, 0.3], [-0.2, -0.05]], QUILL).poly([[-0.2, 0.34], [-0.02, 0.56], [0.14, 0.36], [0, 0.24]], Col.dark(TAN, 0.3));
          if (mood === 'happy') p.arc(0.3, 0.14, 0.11, 20, 160, 0.06, INK).cheek(0.44, -0.04, 0.09, '#c9644e', 0.45);
          else p.eye(0.3, 0.18, 0.105, { shape: 'round', white: EYEW, iris: INK, look: [0.4, 0.1] });
          p.ring(0.3, 0.18, 0.18, 0.04, OCHRE).line([[0.12, 0.2], [-0.2, 0.3]], 0.035, OCHRE);                  // spectacles
          p.circle(0.96, 0.02, 0.1, INK).circle(0.93, 0.05, 0.03, CREAM, 0.6).line([[0.5, -0.2], [0.72, -0.14]], 0.045, UMBER);
        } },
      { name: 'jaw', parent: 'head', at: [0.3, -0.22], z: 1.8, stiff: 5, damp: 0.5, lag: 0, limits: [-24, 2], brad: false, shape: [[-0.1, 0.06], [0.46, 0.04], [0.58, -0.04], [0.3, -0.15], [-0.1, -0.13]], paint: (p) => p.fill(Col.dark(TAN, 0.22)).facets({ strength: 0.4 }) },
      { name: 'wrap', parent: 'body', at: [0.74, 0.96], z: 2.4, rest: -38, stiff: 5, lag: 0.1, brad: false, shape: S.chamfer(0.3, 0.74, 0.07), paint: scarf },
      { name: 'scarfEnd', parent: 'body', at: [0.6, 0.86], z: 2.6, rest: -8, stiff: 1.5, damp: 0.16, lag: 1.3, brad: { r: 0.04 }, shape: [[-0.12, 0.06], [0.12, 0.06], [0.18, -0.62], [0.03, -0.5], [-0.14, -0.66]], paint: scarf },
      // a sided puppet turned with face() shows its back and its layers reverse, so the paw and the scarf exist on
      // both faces: the far copies (z < 0) are the ones you see when he looks left
      { name: 'wrapB', parent: 'body', at: [0.58, 0.9], z: -2.4, rest: -38, stiff: 5, lag: 0.1, brad: false, shape: S.chamfer(0.28, 0.6, 0.07), paint: scarf },
      { name: 'scarfB', parent: 'body', at: [0.46, 0.8], z: -2.6, rest: -8, stiff: 1.5, damp: 0.16, lag: 1.3, brad: { r: 0.04 }, shape: [[-0.12, 0.06], [0.12, 0.06], [0.18, -0.62], [0.03, -0.5], [-0.14, -0.66]], paint: scarf },
      { name: 'armL', parent: 'body', at: [0.3, 0.72], z: -3, side: 1, shape: S.limb(0.62, 0.22, 0.17, 0.08), paint: skin },
      { name: 'armR', parent: 'body', at: [0.3, 0.72], z: 3, side: 1, string: [0, -0.56], shape: S.limb(0.62, 0.22, 0.17, 0.08), paint: skin },
    ],
  };
}

function seed(K) {
  const PALE = '#eef0c8';
  // the parasol: nine filaments fanned over the top of the stalk, cut as one piece
  const fan = [[0.03, 0]]; for (let k = 0; k < 9; k++) { const a = ((14 + k * 19) * Math.PI) / 180, b = ((23.5 + k * 19) * Math.PI) / 180; fan.push([Math.cos(a) * 0.74, Math.sin(a) * 0.74]); if (k < 8) fan.push([Math.cos(b) * 0.2, Math.sin(b) * 0.2]); } fan.push([-0.03, 0]);
  return {
    name: 'seed', scale: 1.5, faces: 'front', walk: 'float', speed: 3,
    parts: [
      { name: 'body', z: 0, string: [0, 0.5], shape: [[0, -0.62], [0.09, -0.46], [0.07, -0.2], [0.025, -0.14], [0.025, 0.5], [-0.025, 0.5], [-0.025, -0.14], [-0.07, -0.2], [-0.09, -0.46]], paint: (p) => p.fill(TAN).facets({ strength: 0.4 }).clip([[-0.2, -0.7], [0.2, -0.7], [0.2, -0.16], [-0.2, -0.16]], () => p.fill(UMBER).stripes({ w: 0.04, gap: 0.07, c: OCHRE, a: 0.7 })) },
      { name: 'crown', parent: 'body', at: [0, 0.44], z: -0.6, stiff: 1.8, damp: 0.25, lag: 1.0, brad: { r: 0.03 }, glow: true, edge: 'none', shape: fan, paint: (p) => p.fill(PALE).circle(0, 0, 0.2, '#fbf6dc').arc(0, 0, 0.46, 0, 180, 0.03, '#c2cc9c', 0.8) },
    ],
  };
}
const flutter = (t) => ({ crown: 14 * Math.sin(t * 2.6), _tilt: 9 * Math.sin(t * 1.7), _y: 0.14 * Math.sin(t * 2.3) });
const fold = (t) => ({ crown: 5 * Math.sin(t * 1.6), _tilt: 3 * Math.sin(t * 1.3) });
const flapDown = (t) => ({ armR: 74 + 44 * Math.sin(t * 9), armL: -74 - 44 * Math.sin(t * 9), foreR: 22 * Math.sin(t * 9 - 1), foreL: -22 * Math.sin(t * 9 - 1) });
const beckon = (t) => ({ armR: 140 + 24 * Math.sin(t * 6), armL: 140 + 24 * Math.sin(t * 6), head: 7 });
const pointUp = (t) => ({ armR: 172 + 6 * Math.sin(t * 5), armL: 172 + 6 * Math.sin(t * 5), head: 12 });
/** walking pace that still gets a puppet from the edge of ANY screen width to x in about 2.4 s */
const pace = (K, x, base) => Math.max(base, (K.W / 2 + 3 - Math.abs(x)) / 2.3);

// ------------------------------------------------------------------ shared stagecraft
/** K.glow, made visible: the kit hands the bloom's plane a material ARRAY, which three.js does not draw on a geometry
 *  without groups, so unwrap it (kit bug worked around here) */
const glow = (K, o) => { const g = K.glow(o); if (Array.isArray(g.mesh.material) && !g.mesh.geometry.groups.length) g.mesh.material = g.mesh.material[0]; return g; };
/** small lights that rise through the floor and wander on a ticker. spots: [x, y, z]; more are added outside the
 *  action area on a wide screen. Returns { in(stagger), list } */
function fireflies(K, spots, { out = true, seed = 300 } = {}) {
  const X = K.rng(seed + 99); spots = spots.slice();
  for (let i = 0, n = Math.round(Math.max(0, K.W - 9) * 0.8); i < n; i++) { const s = i % 2 ? 1 : -1; spots.push([s * X.range(4.2, K.W / 2), X.range(1.4, 9), X.range(-4.4, -1.2)]); }
  const list = spots.map(([x, y, z], i) => {
    const R = K.rng(seed + i);
    const core = K.flat({ name: 'fly' + i, x, y, z, out, enter: 'rise', glow: true, edge: 'none', haze: false, shadow: false, thick: 0.03, shape: K.S.ngon(6, 0.075), paint: (p) => p.fill('#f4f7b8') });
    const bloom = glow(K, { x, y, z: z - 0.03, r: 0.5, color: GLOW, opacity: 0.7, out, enter: 'rise' });
    return { core, bloom, x, y, ph: R() * 6.28, f: 0.45 + R() * 0.5 };
  });
  K.stage.tick((dt, t) => {
    for (const f of list) {
      const x = f.x + 0.45 * Math.sin(t * f.f + f.ph) + 0.15 * Math.sin(t * f.f * 2.7 + f.ph * 2), y = f.y + 0.3 * Math.sin(t * f.f * 1.3 + f.ph * 3);
      f.core.home.x = f.bloom.home.x = x; f.core.home.y = f.bloom.home.y = y;
      f.bloom.home.scale = 0.8 + 0.25 * Math.sin(t * 2.2 * f.f + f.ph);
    }
  });
  return { list, in: (step = 0.2, at0 = 0) => list.forEach((f, i) => { f.core.in(at0 + i * step); f.bloom.in(at0 + i * step); }) };
}
/** a soft bloom that travels with the seed */
function seedLight(K, m) {
  const g = glow(K, { x: 0, y: 20, z: 0.3, r: 1.4, color: '#e4efb0', opacity: 0.4 });
  K.stage.tick(() => { const w = m.point('crown', [0, 0]); g.mesh.visible = m.root.visible; g.home.z = m.z - 0.06; g.home.x = w.x; g.home.y = w.y - K.stage.floorY(g.home.z); });
  return g;
}
/** where the seed must be to stand on the owlet's head (y is above the boards at the seed's depth) */
const perch = (owl, stage, mz) => { const top = owl.point('head', [0, 1.46]); return { x: top.x, y: top.y - stage.floorY(mz) - 0.12 }; };
const nightPaint = (p) => p.gradient('#21434a', '#0e1f2b', 90).mottle({ c: ['#2d5a62', '#0a161e'], size: 1.1, a: 0.2 }).glow(0, 6, 7, '#3f7078', 0.3).scatter(40, (x, y, i, R) => p.circle(x, y, 0.03 + R() * 0.04, '#cfdcc8', 0.25 + R() * 0.3));
const DARK = { edge: 'none', haze: false };       // the nearest layer is a plain dark silhouette

// ------------------------------------------------------------------ Act I: the hollow oak at dusk
function oakAtDusk(K) {
  const { S, Col, flat, W, H } = K;
  const pl = K.place('forest', { seed: 3, air: 'leaves', tone: { sky: ['#cf9658', '#3c5f66'], far: '#66776c', mid: '#4f4a3a', near: '#1d1714', accent: '#b9773a', glow: '#f3cf8e' } });
  // the night itself: a painted cloth that waits in the flies
  const night = flat({ name: 'night', z: -7.25, y: -1, out: true, enter: 'fly', edge: 'none', haze: false, shadow: false, thick: 0.03, ppu: 40, grain: 0.1, shape: S.rect(W + 12, H + 6, 0, (H + 6) / 2), paint: nightPaint });
  const sun = flat({ name: 'sun', z: -7.0, x: 1.9, y: 3.6, hang: [[0, 0.95]], sway: { amp: 0.5, period: 6 }, glow: true, edge: 'none', shape: S.ngon(14, 1.0), paint: (p) => p.fill('#f4d08c').ring(0, 0, 0.72, 0.1, '#e9a964', 0.7).circle(0, 0, 0.4, '#f8e2ae') });
  const sunGlow = glow(K, { x: 1.9, y: 3.6, z: -6.95, r: 3.4, color: '#f6c684', opacity: 0.4 });
  flat({ name: 'hill', z: -6.75, rock: { x: 0.12, y: 0.03, period: 9 }, shape: S.hill(W + 12, 3.2, 3, Math.round(W * 0.7), 0.3), paint: (p) => p.fill('#6d7f76').facets({ axis: 'h', strength: 0.28 }).stripes({ angle: 6, w: 0.06, gap: 0.42, c: '#4f625c', a: 0.5 }) });
  flat({ name: 'bush', z: -3.0, x: 3.3, sway: { amp: 0.5, period: 5.5 }, pivot: 0, shape: S.scallops(4.6, 1.2, 3, -1), paint: (p) => p.fill('#8c5c38').facets({ axis: 'h', strength: 0.3 }).dots({ r: 0.07, gap: 0.4, c: '#c98f4c', a: 0.6 }) });
  // the oak, its lit hollow and the bough the owlet lives on (the bough is her floor: it alone stays still)
  flat({ name: 'oak', z: -1.8, x: -4.3, shape: [[-2.4, -0.4], [2.1, -0.4], [1.55, 0.5], [1.25, 2], [1.2, 6], [1.4, 9], [2.6, 17], [-2.4, 17]], paint: (p) => { p.fill(UMBER).woodgrain({ c: '#2a1c17', a: 0.5, angle: 90, wobble: 0.06, w: 0.04, knots: 2 }).facets({ strength: 0.3, axis: 'v' }); p.poly(S.sym([[0, 0], [0.42, 0], [0.42, 0.62], [0, 1.12]]).map(([x, y]) => [x + 0.62, y + 4.5]), '#231712'); } });
  flat({ name: 'hollow', z: -1.74, x: -3.68, y: 4.6, glow: true, edge: 'none', shadow: false, shape: S.sym([[0, 0], [0.3, 0], [0.3, 0.5], [0, 0.9]]), paint: (p) => p.fill('#f0bd68').poly([[-0.3, 0], [0.3, 0], [0.3, 0.2], [-0.3, 0.12]], RUST) });
  glow(K, { x: -3.68, y: 5.0, z: -1.7, r: 1.4, color: '#f2b25a', opacity: 0.45, bob: { amp: 0.04, period: 2.2 } });
  flat({ name: 'bough', z: -0.5, x: -4.5, y: 2.2, haze: false, shape: [[-1, -0.55], [2, -0.4], [4.2, -0.14], [5.5, 0.1], [6.7, 0.3], [6.0, 0.42], [5.7, 1.05], [5.4, 1.0], [5.25, 0.34], [3.6, 0.3], [2, 0.3], [-1, 0.42]], paint: (p) => p.fill('#5a3d2c').woodgrain({ c: '#2a1c17', a: 0.5, angle: 4, wobble: 0.04, w: 0.035, knots: 1 }).facets({ strength: 0.32, axis: 'h' }) });
  flat({ name: 'sprig', z: -0.42, x: 1.1, y: 3.1, rot: -18, sway: { amp: 3, period: 3.6 }, pivot: 0, haze: false, shape: S.leaf(0.95, 0.56), paint: (p) => p.fill('#b9773a').facets({ strength: 0.45 }).line([[0, 0.05], [0, 0.8]], 0.04, UMBER, 0.7) });
  // hung: three leaves that never hang level
  for (const [i, x, y, c] of [[0, 2.5, 8.6, '#b9773a'], [1, 3.3, 10.0, OCHRE], [2, 0.9, 10.6, '#9a5a34']]) flat({ name: 'leaf' + i, z: -1.5 + i * 0.25, x, y, rot: 180 + (i - 1) * 14, hang: [[0, 0]], sway: { amp: 1.3, period: 3.4 + i * 0.7 }, shape: S.leaf(0.8, 0.46), paint: (p) => p.fill(c).facets({ strength: 0.45 }).line([[0, 0.05], [0, 0.66]], 0.04, UMBER, 0.7) });
  // near: toadstools at the lip
  flat({ name: 'toadstools', z: 1.8, x: -3.3, y: -0.1, ...DARK, sway: { amp: 0.5, period: 4.6 }, pivot: 0, shape: [[-1.2, -0.6], [1.3, -0.6], [1.3, 0.1], [0.75, 0.1], [0.75, 0.5], [1.15, 0.56], [0.9, 0.9], [0.5, 1.0], [0.1, 0.9], [-0.1, 0.56], [0.3, 0.5], [0.3, 0.1], [-0.3, 0.1], [-0.3, 0.9], [0.2, 1.0], [-0.1, 1.45], [-0.6, 1.6], [-1.1, 1.4], [-1.3, 0.96], [-0.8, 0.9], [-0.8, 0.1], [-1.2, 0.1]], paint: (p) => p.fill('#2a1d1c').facets({ strength: 0.3 }).circle(-0.7, 1.3, 0.09, CREAM, 0.6).circle(-0.3, 1.18, 0.07, CREAM, 0.6).circle(0.5, 0.78, 0.07, CREAM, 0.6) });
  return { night, sun, sunGlow, place: pl };
}

// ------------------------------------------------------------------ Act II: the dark wood
function darkWood(K) {
  const { S, flat } = K;
  const pl = K.place('forest', { night: true, seed: 5, air: false, tone: { sky: ['#21434a', '#0e1f2b'], far: '#3a6068', mid: '#284a4a', near: '#0d181a', accent: '#6f8a4a', glow: '#3f7078' } });
  // hung: vines at four lengths
  const vine = (len) => { const n = Math.round(len / 0.62), L = [], Rr = []; for (let i = 0; i <= n; i++) { const y = -(i * len) / n; L.push([-0.05, y]); if (i < n) L.push([-0.36, y - 0.22], [-0.06, y - 0.38]); } L.push([0, -len - 0.14]); for (let i = n; i >= 0; i--) { const y = -(i * len) / n; if (i < n) Rr.push([0.06, y - 0.5], [0.38, y - 0.34]); Rr.push([0.05, y]); } return L.concat(Rr); };
  for (const [i, x, z, len] of [[0, -2.9, -1.0, 6.2], [1, -0.9, -2.5, 4.4], [2, 1.5, -1.7, 5.4], [3, 3.2, -1.2, 7.0]]) flat({ name: 'vine' + i, x, z, y: 15.5 - (3 - z) * 0.2, hang: [[0, 0]], sway: { amp: 1.1 + i * 0.2, period: 4.2 + i * 0.6 }, shape: vine(len), paint: (p) => p.fill(i % 2 ? '#35584a' : MOSS).facets({ strength: 0.35, axis: 'v' }) });
  // the fern and the glow-worm under it
  flat({ name: 'fern', z: -0.9, x: 0.5, sway: { amp: 0.6, period: 5 }, pivot: 0, haze: false, shape: S.peaks(2.4, 2.0, 5, 2, -0.5, 0.45), paint: (p) => p.fill('#35604e').facets({ strength: 0.32, axis: 'h' }).stripes({ angle: 60, w: 0.04, gap: 0.2, c: '#22443a', a: 0.6 }) });
  const worm = flat({ name: 'worm', z: -0.8, x: 0.62, y: 0.52, rot: 14, bob: { amp: 0.03, period: 2 }, glow: true, edge: 'none', shadow: false, shape: S.chamfer(0.5, 0.18, 0.07), paint: (p) => p.fill('#eef59e').stripes({ angle: 90, w: 0.03, gap: 0.09, c: '#a9c24a', a: 0.8 }) }).hide();
  const wormGlow = glow(K, { x: 0.62, y: 0.56, z: -0.76, r: 1.3, color: GLOW, opacity: 0.75, scale: 0.1 }).hide();
  const flies = fireflies(K, [[-3.1, 3.4, -2.4], [-0.5, 5.4, -3.0], [1.4, 2.6, -1.4], [3.0, 4.6, -2.6], [-2.0, 6.9, -3.6], [0.4, 7.6, -2.2], [2.3, 7.0, -3.2], [-3.3, 1.6, 1.3], [-0.1, 1.5, 1.4], [3.2, 2.0, 1.3], [-1.2, 8.6, -4.4], [1.9, 9.2, -4.6]]);
  // near: a log at the lip
  flat({ name: 'log', z: 1.7, x: -3.4, y: -0.15, ...DARK, rock: { x: 0, y: 0, rot: 0.8, period: 7 }, shape: S.chamfer(3.2, 1.2, 0.3, 0, 0.2), paint: (p) => p.fill('#1a1416').woodgrain({ c: '#0f0b0c', a: 0.6, angle: 0, w: 0.04 }).facets({ strength: 0.28, axis: 'h' }).rings({ x: 1.15, y: 0.2, r: 0.42, n: 3, c: '#4a3a34', a: 0.7, w: 0.04 }) });
  return { worm, wormGlow, flies, place: pl };
}

// ------------------------------------------------------------------ Act III: the clearing of lights
function clearing(K) {
  const { S, Col, flat, W } = K;
  const pl = K.place('meadow', { night: true, seed: 2, clouds: false, air: false, tone: { sky: ['#27494f', '#0e1f2b'], far: '#34565a', mid: '#27443f', near: '#0f1b1a', accent: '#8a9a5a', glow: '#cfe0c0' } });
  const fir = (h, w, tiers) => { const half = [[0, -0.5], [w * 0.07, -0.5], [w * 0.07, h * 0.1]]; for (let i = 0; i < tiers; i++) { const y0 = h * (0.1 + (0.9 * i) / tiers), y1 = h * (0.1 + (0.9 * (i + 1)) / tiers), ww = w * 0.5 * (1 - (i / tiers) * 0.82); half.push([ww, y0], [ww * 0.38 + 0.03, y1 - 0.05]); } half.push([0, h]); return S.sym(half); };
  const firPaint = (c) => (p) => p.fill(c).facets({ strength: 0.32 }).zigzag({ y: 2.2, h: 0.3, period: 0.5, c: Col.dark(c, 0.4), a: 0.6 }).zigzag({ y: 4.6, h: 0.3, period: 0.5, c: Col.dark(c, 0.4), a: 0.6 }).zigzag({ y: 7, h: 0.3, period: 0.5, c: Col.dark(c, 0.4), a: 0.6 });
  flat({ name: 'firA', z: -5.2, x: -3.4, sway: { amp: 0.4, period: 6 }, pivot: 0, ppu: 80, shape: fir(7.6, 3.4, 6), paint: firPaint('#2c4c4a') });
  flat({ name: 'firB', z: -3.4, x: 4.1, sway: { amp: 0.35, period: 7 }, pivot: 0, ppu: 80, shape: fir(9.5, 4.0, 7), paint: firPaint('#20393a') });
  // a stump with a glow-worm, and dandelion clocks that nod
  flat({ name: 'stump', z: -1.3, x: -3.5, haze: false, sway: { amp: 0.15, period: 8 }, pivot: 0, shape: [[-0.9, -0.4], [0.9, -0.4], [0.62, 0.3], [0.56, 1.25], [0.3, 1.4], [0.1, 1.25], [-0.2, 1.46], [-0.56, 1.3], [-0.62, 0.3]], paint: (p) => p.fill('#3a2c2a').woodgrain({ c: '#1a1314', a: 0.5, angle: 90, w: 0.04 }).facets({ strength: 0.3, axis: 'v' }) });
  flat({ name: 'stumpWorm', z: -1.24, x: -3.4, y: 1.52, rot: -8, bob: { amp: 0.03, period: 2.4 }, glow: true, edge: 'none', shadow: false, shape: S.chamfer(0.4, 0.15, 0.06), paint: (p) => p.fill('#eef59e') });
  glow(K, { x: -3.4, y: 1.55, z: -1.2, r: 0.9, color: GLOW, opacity: 0.6 });
  const clock = (h, r) => { const o = [[-0.04, -0.3], [0.04, -0.3]]; for (let k = 0; k <= 13; k++) { const a = ((-84 + (k * 348) / 13) * Math.PI) / 180; o.push([Math.cos(a) * r, h + Math.sin(a) * r]); } return o; };
  for (const [i, x, z, h, r] of [[0, 0.3, -1.9, 3.3, 0.5], [1, 0.95, -1.7, 4.3, 0.62], [2, 3.5, -1.2, 2.7, 0.46], [3, -2.9, -2.2, 3.7, 0.5], [4, W / 2 - 0.6, -1.5, 3.9, 0.56], [5, -W / 2 + 0.9, -2.0, 4.4, 0.6]])
    flat({ name: 'clock' + i, x, z, sway: { amp: 1.3 + (i % 3) * 0.3, period: 3.6 + i * 0.45 }, pivot: 0, shape: clock(h, r), paint: (p) => { p.fill('#3d6252').clip(S.circle(r + 0.05, 0, h), () => p.fill('#c9cfb0').rays({ x: 0, y: h, n: 18, c: '#eef0d0', a: 0.75, r: r * 1.2 }).circle(0, h, r * 0.2, '#8a8f6a')); p.facets({ strength: 0.3 }); } });
  // fireflies came along; the stars wait in the flies, right across the sky however wide it is
  const flies = fireflies(K, [[-2.9, 2.6, -2.2], [-0.2, 3.9, -2.9], [2.9, 3.0, -1.6], [1.7, 5.4, -3.4], [-3.4, 5.0, -3.2], [3.3, 1.5, 1.3], [-0.6, 1.3, 1.4]], { out: false, seed: 500 });
  const stars = [], starGlows = [], n = Math.round(W * 1.55), X = K.rng(700);
  for (let i = 0; i < n; i++) {
    const x = -W / 2 + 0.7 + ((i + 0.2 + X() * 0.6) / n) * (W - 1.4), y = 6.3 + ((i * 5) % 7) * 0.78 + X() * 0.5, r = [0.26, 0.36, 0.24, 0.46, 0.28, 0.3][i % 6], z = -6.9 + (i % 4) * 0.5;
    stars.push(flat({ name: 'star' + i, x, y, z, hang: true, out: true, glow: true, edge: 'none', shadow: false, sway: { amp: 1.2, period: 3 + X() * 2.4 }, shape: S.star(i % 3 ? 5 : 4, r, r * (i % 3 ? 0.42 : 0.3), 90 + X.range(-14, 14)), paint: (p) => p.fill(STAR).plane(0, 0, 135, '#fffbe6', 0.7) }));
    if (r >= 0.36) starGlows.push(glow(K, { x, y, z: z + 0.05, r: r * 3.2, color: '#f3e6a8', opacity: 0.34, hang: true, out: true }));
  }
  // near: three glow-worms in the lip grass
  for (const [x, y] of [[-2.4, 0.42], [1.5, 0.5], [3.4, 0.36]]) { flat({ name: 'lipWorm', z: 2.12, x, y, bob: { amp: 0.03, period: 2.2 }, glow: true, edge: 'none', haze: false, shadow: false, shape: S.chamfer(0.3, 0.12, 0.05), paint: (p) => p.fill('#eef59e') }); glow(K, { x, y, z: 2.16, r: 0.6, color: GLOW, opacity: 0.55 }); }
  return { flies, stars, starGlows, place: pl };
}

/** the theatre's ornament: an oak leaf (five lobes cut straight) */
function K_leaf(p, x, y, r, i, c) { const h = [[0, -1.1], [0.16, -0.7], [0.5, -0.62], [0.4, -0.3], [0.72, -0.1], [0.5, 0.2], [0.6, 0.55], [0.26, 0.6], [0, 1.1]], a = ((i * 23) % 40 - 20) * Math.PI / 180, pts = h.concat(h.slice(1, -1).reverse().map(([u, v]) => [-u, v])).map(([u, v]) => [x + (u * Math.cos(a) - v * Math.sin(a)) * r, y + (u * Math.sin(a) + v * Math.cos(a)) * r]); p.poly(pts, c); }

// ------------------------------------------------------------------ the play
export default {
  title: 'The Owlet Who Counted the Dark', kicker: 'A puppet play in three acts', byline: 'for one owlet, one hedgehog and a great many small lights',
  endTitle: 'The End', endNote: 'Goodnight, Tuppence.',
  theme: {
    base: 'woodland', mood: 'dusk', pal: { haze: '#7f9a9a', trim: '#b9a35a' },
    ornament: (p, x, y, r, i = 0) => { const l = (c, k) => K_leaf(p, x, y, r * k, i, c); l('#b9a35a', 1); l('#2b1a10', 0.45); },
    moods: {
      sunset: { amb: ['#a8705f', 0.9], key: ['#e59a6a', 1.8], foot: 0.7, halo: ['#d8703a', 0.4], vig: 0.7 },
      gloom: { amb: ['#35566a', 0.85], key: ['#8fb0d8', 1.25], foot: 0.2, halo: ['#2f5a70', 0.14], vig: 0.78 },
      glimmer: { amb: ['#3d5a78', 0.85], key: ['#a4b8e8', 1.4], foot: 0.35, halo: ['#c8dc7a', 0.22], vig: 0.74 },
      starlit: { amb: ['#4a6088', 0.95], key: ['#c0ccf0', 1.7], foot: 0.45, halo: ['#e8e0a0', 0.3], vig: 0.66 },
    },
  },
  stage: { w: 'auto', h: 13, frame: 'open' }, curtain: 'drop', seed: 11,
  cast: (K) => ({ owl: K.puppet(owl(K)), burdock: K.puppet(burdock(K)), seed: K.puppet(seed(K)) }),
  acts: [
    {
      name: 'Act I · The Hollow Oak', mood: 'dusk',
      set: (K, cast) => { const s = oakAtDusk(K); cast.owl.place(-0.6, 2.55, 0); return s; },
      beats: [
        { text: 'At the top of a hollow oak lived Tuppence, an owlet with very large eyes and one small trouble.',
          do: ({ owl, stage, at }) => { stage.spot(-0.6, 7); at(1.0, () => owl.act((t) => ({ armR: 34 + 12 * Math.sin(t * 10), armL: -34 - 12 * Math.sin(t * 10), head: 6 * Math.sin(t * 3) }), { dur: 1.8 })); } },
        { text: 'Every evening the sun slid down behind the hill, and every evening she wished it would not.', hold: 6,
          do: ({ owl, sun, sunGlow, stage, sound, at }) => { sound.creak(); sun.to({ y: -2.2 }, 3.6); sunGlow.to({ y: -2.2 }, 3.6); stage.mood('sunset', 3.4); owl.pose({ head: -9 }); at(1.2, () => { owl.express('worried'); owl.act('droop', { dur: 2.6 }); }); } },
        { text: 'Because after the sun came the dark, and the dark, she was quite sure, had nothing in it at all.', hold: 6.5,
          do: ({ owl, night, stage, sound, at }) => { sound.whoosh(1.6); night.in(); stage.mood('night', 2.2); owl.pose(); at(0.9, () => { owl.express('scared'); owl.act('startle', { dur: 0.8 }); sound.thud(); }); at(1.8, () => owl.loop('tremble')); } },
        { text: '“Nothing in it?” puffed Old Burdock the hedgehog, down among the roots. “Come down, small owl, and we shall count.”', who: 'Old Burdock', hold: 8,
          do: ({ owl, burdock, stage, at, K }) => { const t = burdock.enter('right', BX, { z: 0.8, speed: pace(K, BX, 2.2) }); stage.spot(0.8, 4.5, 2); at(1.3, () => { owl.loop(null); owl.express('surprised'); owl.pose({ head: -11 }); }); at(t, () => { burdock.express('happy'); burdock.say(4); burdock.act(beckon, { dur: 3.2 }); }); at(t + 1.6, () => owl.express('worried')); } },
      ],
    },
    {
      name: 'Act II · The Dark Wood', mood: 'gloom',
      set: (K, cast) => { const s = darkWood(K); cast.burdock.place(BX, 0, 0.8).face('left'); s.seedGlow = seedLight(K, cast.seed); return s; },
      beats: [
        { text: 'Down she came, one flap at a time, with both eyes shut tight.', hold: 5.5,
          do: ({ owl, stage, sound, at }) => { owl.place(OX, 7.2, 0).express('shut'); const t = owl.moveTo(OX, { y: 0, speed: 3.6 }); owl.act(flapDown, { dur: t - 0.3 }); sound.whoosh(1.8); stage.spot(OX, 5); at(t - 0.4, () => { sound.thud(); owl.loop('tremble'); }); } },
        { text: '“One,” said Burdock. Under a fern, a glow-worm had switched on its small green lamp.', who: 'Old Burdock', hold: 6.5,
          do: ({ owl, burdock, worm, wormGlow, stage, sound, at }) => { burdock.say(1.2); burdock.act(pointUp, { dur: 1.6 }); at(0.7, () => { worm.show(); wormGlow.show(); wormGlow.to({ scale: 1 }, 0.9); sound.chime(1, 76); stage.spot(0.2, 3, 1.2); }); at(1.3, () => { owl.loop(null); owl.express('worried'); }); at(2.1, () => { owl.express('surprised'); stage.view({ zoom: 1.22, x: -0.2, y: 3.6 }); }); } },
        { text: '“Two. Three. Eleven.” Fireflies came up out of the grass like sparks from a fire nobody had lit.', who: 'Old Burdock', hold: 7,
          do: ({ owl, burdock, flies, stage, sound, at, K }) => { stage.view(); K.ambient('fireflies', { color: '#d8f0a0', n: 22, opacity: 0.7 }); stage.mood('glimmer', 3); stage.spot(0, 5.5, 2); flies.in(0.16, 0.2); burdock.say(2.6); burdock.express('happy'); burdock.act(pointUp, { dur: 2.8 }); for (let i = 0; i < 5; i++) at(0.3 + i * 0.32, () => sound.chime(1, 72 + i * 2)); at(1.4, () => { owl.express('surprised'); owl.act('startle', { dur: 0.7 }); }); at(2.3, () => { owl.express('happy'); owl.pose({ armR: 26, armL: -26, head: -6 }); }); } },
        { text: 'Then something soft and pale drifted down onto her head, and Tuppence forgot to be afraid.', hold: 7,
          do: ({ owl, seed, stage, sound, at }) => { owl.pose(); const mz = 0.35, s = perch(owl, stage, mz); seed.loop(flutter); const t = seed.flyIn(s.x, { y: s.y, z: mz, speed: 5.4 }); stage.spot(OX, 6.5, 1.5); at(t - 0.3, () => { seed.loop(fold); owl.express('surprised'); sound.bell(79); }); at(t + 0.9, () => { owl.express('joy'); owl.act((u) => ({ armR: 46 + 8 * Math.sin(u * 7), armL: -46 - 8 * Math.sin(u * 7) }), { dur: 2.4 }); }); } },
      ],
    },
    {
      name: 'Act III · The Clearing of Lights', mood: 'glimmer',
      set: (K, cast) => { const s = clearing(K); cast.burdock.place(-0.6, 0, 0.8); cast.seed.place(1.0, 6.4, 0.35).loop(flutter); s.seedGlow = seedLight(K, cast.seed); return s; },
      beats: [
        { text: 'The seed drifted on, and they followed it to a clearing where the trees stood back and the whole sky leaned in.', hold: 6.5,
          do: ({ owl, burdock, seed, stage, K, at }) => { seed.moveTo(0.4, { y: 7.2, speed: 1.4 }); at(burdock.moveTo(BX + 0.1), () => burdock.face('left')); owl.enter('left', OX, { speed: pace(K, OX, 2.6) }); owl.express('happy'); stage.spot(0, 6, 2); } },
        { text: '“And those,” said Burdock, “I have never once finished counting.” One by one the stars were let down on their strings.', who: 'Old Burdock', hold: 8,
          do: ({ owl, burdock, stars, starGlows, stage, sound, at }) => { burdock.face('left'); burdock.say(3.4); burdock.express('happy'); at(0.4, () => burdock.act(pointUp, { dur: 3.6 })); stage.mood('starlit', 3.5); stage.spot(0, 7.5, 2.5); stars.forEach((s, i) => { s.in(0.5 + ((i * 0.618) % 1) * 3.2); }); starGlows.forEach((g, i) => g.in(0.7 + ((i * 0.618) % 1) * 3.2)); for (let i = 0; i < 7; i++) at(0.6 + i * 0.34, () => sound.chime(1, 74 + (i * 3) % 10)); at(1.3, () => { owl.express('surprised'); owl.pose({ head: 5 }); }); at(2.3, () => { owl.express('joy'); owl.act('cheer', { dur: 2.2 }); }); } },
        { text: 'So Tuppence counted lights until she ran out of numbers,', hold: 5.5,
          do: ({ owl, burdock, seed, stars, stage, sound, at }) => { owl.express('happy'); owl.pose({ head: 6 }); owl.act((t) => ({ armR: 128 + 7 * Math.sin(t * 6), foreR: 10 }), { dur: 3.6 }); seed.moveTo(OX + 1.5, { y: 6.6, speed: 1.6 }); for (let i = 0; i < 4; i++) at(0.5 + i * 0.6, () => { stars[(i * 3) % stars.length].nudge(7); sound.tick(); }); at(1.6, () => burdock.act('nod', { dur: 1.2 })); } },
        { text: 'and fell asleep in the dark, which had been full all along.', hold: 8,
          do: ({ owl, burdock, seed, stage, sound, at }) => { owl.pose(); owl.express('sleepy'); owl.loop((t) => ({ head: 8 + 1.5 * Math.sin(t * 1.4), _y: -0.16 + 0.03 * Math.sin(t * 1.4), armR: -4, armL: 4 })); at(0.9, () => { owl.express('asleep'); const mz = 0.35, s = perch(owl, stage, mz); seed.moveTo(s.x, { y: s.y, speed: 2.4 }); }); at(2.0, () => { seed.loop(fold); sound.bell(72); burdock.pose({ head: -6 }); }); stage.spot(OX, 5.5, 2); at(1.2, () => stage.view({ zoom: 1.14, x: -0.6, y: 5.6 })); } },
      ],
    },
  ],
};
