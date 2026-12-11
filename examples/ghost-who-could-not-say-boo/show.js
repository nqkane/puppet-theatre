// The Ghost Who Could Not Say Boo — an original puppet play in three acts. Open stage, theme: midnight (adjusted).
//
// PUPPET SPEC
//   STORY       Thimble, a small shy ghost, has practised his BOO for a hundred years and it always comes out
//               wrong; Odile, a child who fears nothing, walks into his house with a lantern and takes him up to
//               the roof, where one small true "boo" empties the chimney of bats. Last image: a girl, a lantern
//               and a ghost sitting on the roof under an enormous moon.
//   THEATRE     the open stage (w: 'auto', h: 13, frame: 'open'), { base: 'midnight' } with an amber halo / grade
//               light and five moods of its own, pale edge. Sets are written against stage.W; the action stays
//               within x = +-3.6 and wide screens get extra dressing (W > 12). Palette: violet family (INK #140d1c,
//               PLUM #33254a, VIOLET #5c4486, LILAC #9482bc) against an ochre family (OCHRE #c2903f, RUST #9c5536,
//               AMBER #f2c66e glow), BONE #ded7be and CREAM #ece5cd for the ghost, SKIN #d6a580, one accent:
//               absinthe #a9cf58 (a patch, bat and cat eyes).
//   CAST        Thimble (lead, 6.2 tall, own rig): a bell of bone-white sheet with a toothed hem, a striped
//               nightcap whose tip and bobble trail behind him, three loose hem strips; known by the nightcap.
//               Expressions neutral worried sad surprised happy joy + "spooky" (his trying-to-be-scary face:
//               wide eyes, furious brows, a huge gasp and a bead of sweat). Travels: float.
//               Odile (4.5 tall, humanoid): A-line ochre duffle coat with toggles, a lilac beret, two braids that
//               swing, striped stockings, and a lantern pinned to her right hand that always hangs plumb.
//               Expressions happy joy surprised neutral. Travels: walk.
//   SETS        I  K.place('town', night) toned rose-to-violet (skyline, lit houses, corner, swaying lamp, crossing
//                  clouds) + the haunted house over the roofs with lit windows, bare trees, railings, gate pillars
//                  and an iron gate, headstones, bats on strings and bats on a track, dark cross and grass.
//               II K.place('room', night) toned plum and brass (papered wall, dado, boards, moonlit window, drapes)
//                  + hung portraits, a long-case clock with a pendulum, stairs and balustrade, a chandelier,
//                  cobwebs stirring in the corners, a dark armchair and candle table.
//               III K.place('sky', night) (cloud banks sliding at every depth, hung clouds, stars in the air) with
//                  slates for boards + an enormous hung moon, town roofs, a turret and weathervane, a lit dormer,
//                  the ridge, a brick chimney stack with bats, gutter, chimney pot and a cat at the lip.
//   MECHANISMS  headstones rise (and shiver); the gate slides into the wing; portraits tip away; the pendulum
//               swings; Odile climbs the stairs; the moon is flown in; the weathervane is knocked; the bats are
//               hauled out; stars are lowered. Tickers: the ghost's aura and the lantern's bloom follow them,
//               and the lantern is kept plumb.
//   LIGHT       gate (amber dusk, violet shadow) -> hall (warm) -> hallLow at the low point -> hall;
//               roof (cool moonlight) -> roofWarm for the last image. Push-in on the ghost before the Boo.
//   BEATS       0 establish: the stones rise | 1 Thimble floats in, spooky then worried | 2 gate slides, Odile
//               enters, Thimble startles and hides | 3 he rises, "...Bee?", she laughs, he droops
//               4 hall: "Moo", portraits tip | 5 Odile speaks, lantern up | 6 low: he sinks on the stair, light
//               down | 7 she climbs the stairs, he follows
//               8 roof: the moon is lowered | 9 push in, breath, spooky | 10 "Boo.": shake, moon and vane knocked,
//               he surprises himself | 11 bats leave, Odile jumps, joy | 12 they sit; warm light, stars, a wave.
//   QA          title + all 13 beats settled, in portrait (1080x1920) and wide (1920x1080); mid-motion: beat 2@1.2
//               (gate + entrance), 7@4.5 (the climb), 11@0.6 (bats leaving, the jump), 12@5 (the wave).

const INK = '#140d1c', PLUM = '#33254a', VIOLET = '#5c4486', LILAC = '#9482bc', BONE = '#ded7be', CREAM = '#ece5cd';
const OCHRE = '#c2903f', RUST = '#9c5536', AMBER = '#f2c66e', SKIN = '#d6a580', HAIR = '#5b2f2c', ACCENT = '#a9cf58';

// ------------------------------------------------------------------ cast
// WORKAROUND (kit): p.face() draws brow tilt with the opposite sign to its docs ("tilt + = inner ends up"), so the
// stock sad / worried faces come out scowling. Until paint.js is fixed, faces here are painted from a copy of the
// expression with the tilt negated. Set BROW_FIX to 1 when the kit is corrected.
const BROW_FIX = 1;
const feel = (K, mood) => { const E = K.EXPRESSIONS[mood] || K.EXPRESSIONS.neutral; return E.brow ? { ...E, brow: [E.brow[0], E.brow[1] * BROW_FIX] } : E; };
function thimble(K) {
  const { S, Col } = K, SHADE = Col.mix(BONE, LILAC, 0.45);
  // the trying-to-be-scary face: everything turned up too far, and it costs him a bead of sweat
  K.EXPRESSIONS.spooky = { eyes: 'wide', brow: [0.15, -1.1], mouth: 'gasp', sweat: true };
  const sheet = (p) => p.fill(BONE).stripes({ angle: 90, w: 0.05, gap: 0.3, c: SHADE, a: 0.5 }).facets({ strength: 0.36 });
  const strip = (len) => [[-0.2, 0.12], [0.2, 0.12], [0.25, -len * 0.5], [0.12, -len], [0.01, -len * 0.72], [-0.13, -len * 1.04], [-0.25, -len * 0.5]];
  const sleeve = [[-0.19, 0.1], [0.19, 0.1], [0.25, -0.5], [0.13, -0.8], [0.02, -0.6], [-0.1, -0.84], [-0.25, -0.5]];
  const loose = { stiff: 1.5, damp: 0.18, lag: 1.2 };
  return {
    name: 'thimble', scale: 1.12, faces: 'front', walk: 'float', speed: 3.2, brad: { color: '#b9b2a0' },
    parts: [
      { name: 'body', z: 0,
        shape: S.sym([[0, -1.42], [0.2, -1.7], [0.4, -1.38], [0.62, -1.74], [0.84, -1.36], [1.04, -1.62], [1.0, -0.8], [0.84, 0.1], [0.66, 0.72], [0.44, 1.02], [0, 1.1]]),
        paint: (p) => {
          sheet(p);
          p.band(-1.16, -0.98, LILAC, 0.9).zigzag({ y: -0.98, h: 0.14, period: 0.26, c: LILAC, a: 0.9 });
          p.poly([[0.2, -0.62], [0.62, -0.54], [0.56, -0.14], [0.14, -0.22]], ACCENT).line([[0.2, -0.62], [0.62, -0.54], [0.56, -0.14], [0.14, -0.22], [0.2, -0.62]], 0.035, PLUM, 0.8);
          p.line([[0.3, -0.46], [0.46, -0.3]], 0.04, PLUM, 0.8).line([[0.3, -0.3], [0.46, -0.46]], 0.04, PLUM, 0.8);
        } },
      { name: 'tail', parent: 'body', at: [0, -1.3], z: -1.6, ...loose, shape: strip(1.15), paint: (p) => p.fill(SHADE).facets({ strength: 0.3 }).stripes({ w: 0.08, gap: 0.2, c: LILAC, a: 0.6 }), brad: false },
      { name: 'legL', parent: 'body', at: [-0.6, -1.3], z: -1, ...loose, shape: strip(0.9), paint: sheet, brad: { r: 0.045 } },
      { name: 'legR', parent: 'body', at: [0.6, -1.3], z: -1.2, ...loose, shape: S.mirror(strip(0.8)), paint: sheet, brad: { r: 0.045 } },
      { name: 'armL', parent: 'body', at: [-0.58, 0.76], z: 2.8, rest: -12, shape: S.limb(0.72, 0.46, 0.38), paint: sheet },
      { name: 'foreL', parent: 'armL', at: [0, -0.72], z: 3.0, stiff: 1.9, damp: 0.26, lag: 1.0, shape: sleeve, paint: sheet, string: [0, -0.5] },
      { name: 'head', parent: 'body', at: [0, 0.92], z: 2, stiff: 2.8, damp: 0.42, lag: 0.25, brad: false,
        expressions: ['neutral', 'worried', 'sad', 'surprised', 'happy', 'joy', 'spooky'],
        shape: S.sym([[0, -0.1], [0.34, -0.06], [0.66, 0.2], [0.78, 0.66], [0.7, 1.06], [0.42, 1.34], [0, 1.42]]),
        paint: (p, mood) => {
          p.fill(CREAM).facets({ strength: 0.34, chips: 3, dark: SHADE });
          p.cheek(-0.5, 0.42, 0.14, LILAC, 0.5).cheek(0.5, 0.42, 0.14, LILAC, 0.5);
          p.face(feel(K, mood), { y: 0.76, gap: 0.3, r: 0.17, mouthY: 0.3, mouthW: 0.24, ink: INK, white: '#f7f2e0', iris: '#2c2340', lid: SHADE, brow: PLUM, blush: false });
        } },
      { name: 'cap', parent: 'head', at: [0, 1.2], z: 2.4, stiff: 3.5, lag: 0.3, brad: false, string: [0.05, 0.5],
        shape: [[-0.68, -0.14], [0.68, -0.14], [0.72, 0.1], [0.52, 0.16], [0.64, 0.52], [0.92, 0.84], [0.62, 0.94], [0.2, 0.72], [-0.3, 0.42], [-0.54, 0.16], [-0.72, 0.1]],
        paint: (p) => p.fill(LILAC).stripes({ w: 0.11, gap: 0.15, angle: -18, c: VIOLET, a: 0.9 }).facets({ strength: 0.4 }).band(-0.14, 0.08, CREAM).band(-0.14, -0.08, SHADE) },
      { name: 'capTip', parent: 'cap', at: [0.74, 0.84], z: 2.5, rest: -18, ...loose, shape: S.limb(0.62, 0.28, 0.14), paint: (p) => p.fill(LILAC).stripes({ w: 0.11, gap: 0.15, c: VIOLET, a: 0.9 }).facets({ strength: 0.4 }), brad: { r: 0.04 } },
      { name: 'pom', parent: 'capTip', at: [0, -0.62], z: 2.7, stiff: 1.4, damp: 0.16, lag: 1.4, shape: S.move(S.ngon(8, 0.21), 0, -0.17), paint: (p) => p.fill(OCHRE).facets({ strength: 0.5 }).circle(0, -0.17, 0.07, CREAM, 0.8), brad: { r: 0.035 } },
      { name: 'armR', parent: 'body', at: [0.58, 0.76], z: 3, rest: 12, shape: S.limb(0.72, 0.46, 0.38), paint: sheet },
      { name: 'foreR', parent: 'armR', at: [0, -0.72], z: 3.2, stiff: 1.9, damp: 0.26, lag: 1.0, shape: S.mirror(sleeve), paint: sheet, string: [0, -0.5] },
    ],
  };
}

function odile(K) {
  const { S, Col } = K;
  const sleeveP = (p) => p.fill(OCHRE).stripes({ angle: 90, w: 0.04, gap: 0.09, c: Col.dark(OCHRE, 0.35), a: 0.5 }).facets({ strength: 0.4 });
  const cuff = (p) => sleeveP(p).band(p.y0, p.y0 + 0.2, RUST);
  const stocking = (p) => p.fill(CREAM).stripes({ w: 0.09, gap: 0.1, c: VIOLET, a: 0.9 }).facets({ strength: 0.38 });
  const mitten = (p) => p.fill(RUST).facets({ strength: 0.45 }).band(-0.02, 0.08, CREAM);
  const boot = (p) => p.fill(PLUM).facets({ strength: 0.45, light: LILAC }).band(-0.2, -0.14, INK).band(0.04, 0.12, LILAC, 0.8);
  const braid = (p) => p.fill(HAIR).stripes({ angle: 35, w: 0.06, gap: 0.08, c: Col.light(HAIR, 0.35), a: 0.8 }).facets({ strength: 0.3 }).band(-0.62, -0.5, LILAC);
  return K.humanoid({
    name: 'odile', h: 4.5, build: { head: 1.3, torso: 1.2, shoulder: 1.0, hip: 0.52, arm: 0.3, leg: 0.32, upper: 0.64, fore: 0.6, thigh: 0.62, shin: 0.66 },
    parts: {
      body: {
        shape: [[-0.66, -0.44], [0.66, -0.44], [0.58, 0.3], [0.5, 0.86], [0.42, 1.12], [0.2, 1.2], [-0.2, 1.2], [-0.42, 1.12], [-0.5, 0.86], [-0.58, 0.3]],
        paint: (p) => {
          p.fill(OCHRE).stripes({ angle: 90, w: 0.04, gap: 0.1, c: Col.dark(OCHRE, 0.35), a: 0.45 }).facets({ strength: 0.4 });
          p.line([[0.02, 1.2], [0.02, -0.44]], 0.035, Col.dark(OCHRE, 0.5), 0.7);
          for (const y of [0.62, 0.3, -0.02]) p.line([[-0.22, y], [0.22, y]], 0.04, INK, 0.8).poly([[-0.09, y - 0.06], [0.09, y - 0.045], [0.09, y + 0.045], [-0.09, y + 0.06]], CREAM);
          p.band(-0.44, -0.3, RUST).poly([[0.3, -0.06], [0.52, -0.08], [0.5, -0.24], [0.3, -0.22]], Col.dark(OCHRE, 0.3), 0.8);
        },
      },
      head: {
        expressions: ['happy', 'joy', 'surprised', 'neutral'],
        shape: S.sym([[0, -0.04], [0.24, 0], [0.5, 0.26], [0.6, 0.66], [0.54, 1.0], [0.3, 1.2], [0, 1.24]]),
        paint: (p, mood) => {
          p.fill(SKIN).facets({ strength: 0.4, chips: 3 });
          p.poly([[-0.62, 0.6], [-0.56, 1.0], [-0.3, 1.26], [0.3, 1.26], [0.56, 1.0], [0.62, 0.6], [0.5, 0.94], [0.2, 1.06], [-0.05, 0.99], [-0.3, 1.07], [-0.5, 0.94]], HAIR);
          p.cheek(-0.34, 0.34, 0.12, RUST, 0.6).cheek(0.34, 0.34, 0.12, RUST, 0.6);
          p.face(feel(K, mood), { y: 0.6, gap: 0.24, r: 0.125, mouthY: 0.22, mouthW: 0.19, ink: INK, iris: '#3a2a22', lid: Col.dark(SKIN, 0.4), brow: HAIR, blush: false });
          p.poly([[0, 0.5], [0.07, 0.38], [-0.06, 0.38]], Col.dark(SKIN, 0.35));
          for (const [x, y] of [[-0.22, 0.44], [-0.14, 0.4], [0.16, 0.42], [0.24, 0.45]]) p.circle(x, y, 0.022, RUST, 0.8);
        },
      },
      armL: { paint: sleeveP }, armR: { paint: sleeveP }, foreL: { paint: cuff }, foreR: { paint: cuff },
      handL: { paint: mitten }, handR: { paint: mitten },
      legL: { paint: stocking }, shinL: { paint: stocking }, footL: { paint: boot },
      legR: { z: -0.9, paint: stocking }, shinR: { z: -0.5, paint: stocking }, footR: { z: -0.3, paint: boot },
    },
    extras: [
      { name: 'braidL', parent: 'head', at: [-0.52, 0.56], z: 1.8, rest: -10, stiff: 1.6, damp: 0.18, lag: 1.3, shape: S.limb(0.62, 0.2, 0.17), paint: braid, brad: { r: 0.035 } },
      { name: 'braidR', parent: 'head', at: [0.52, 0.56], z: 1.85, rest: 10, stiff: 1.6, damp: 0.18, lag: 1.3, shape: S.limb(0.62, 0.2, 0.17), paint: braid, brad: { r: 0.035 } },
      { name: 'beret', parent: 'head', at: [0.02, 1.06], z: 2.4, rest: -7, stiff: 3.2, lag: 0.3, brad: false, shape: [[-0.64, -0.04], [0.64, -0.04], [0.78, 0.18], [0.52, 0.42], [0.1, 0.5], [0.08, 0.66], [-0.04, 0.66], [-0.06, 0.5], [-0.42, 0.44], [-0.76, 0.2]], paint: (p) => p.fill(LILAC).facets({ strength: 0.45 }).band(-0.04, 0.08, VIOLET) },
      { name: 'scarf', parent: 'body', at: [0, 1.14], z: 2.6, stiff: 3, lag: 0.4, brad: false, shape: [[-0.44, 0.1], [0.44, 0.1], [0.46, -0.12], [0.1, -0.2], [0.02, -0.66], [-0.26, -0.62], [-0.2, -0.2], [-0.46, -0.12]], paint: (p) => p.fill(CREAM).stripes({ w: 0.08, gap: 0.1, c: VIOLET, a: 0.9 }).facets({ strength: 0.35 }) },
      { name: 'lantern', parent: 'handR', at: [0, -0.26], z: 3.9, stiff: 1.9, damp: 0.3, lag: 0.5, brad: { r: 0.04 },
        shape: [[-0.045, 0.02], [0.045, 0.02], [0.045, -0.12], [0.2, -0.18], [0.27, -0.3], [0.22, -0.36], [0.22, -0.76], [0.28, -0.8], [0.28, -0.88], [-0.28, -0.88], [-0.28, -0.8], [-0.22, -0.76], [-0.22, -0.36], [-0.27, -0.3], [-0.2, -0.18], [-0.045, -0.12]],
        paint: (p) => p.fill(PLUM).facets({ strength: 0.5, light: LILAC }).band(-0.88, -0.8, OCHRE).circle(0, -0.2, 0.04, OCHRE) },
      { name: 'flame', parent: 'lantern', at: [0, -0.56], z: 4.0, stiff: 9, lag: 0, brad: false, glow: true, edge: 'none', shape: S.chamfer(0.36, 0.36, 0.05),
        paint: (p) => p.fill(AMBER).poly(S.move(S.leaf(0.26, 0.16), 0, -0.14), '#fff4d0').vband(-0.02, 0.02, PLUM, 0.5).line([[-0.18, -0.16], [0.18, -0.16]], 0.03, PLUM, 0.5) },
    ],
  });
}

// arms up and out, fingers of sheet fluttering: the loom that is meant to be dreadful
const loom = (t) => ({ armR: 112 + 8 * Math.sin(t * 7), foreR: 40 + 10 * Math.sin(t * 9), armL: -112 - 8 * Math.sin(t * 7 + 1), foreL: -40 - 10 * Math.sin(t * 9 + 1), head: 4 * Math.sin(t * 5), legR: 16, legL: -16, tail: 10 * Math.sin(t * 6), _y: 0.2 });

/** what follows the two of them through every act: the ghost's faint aura, the lantern's bloom, and gravity on the lantern */
function companions(K, { thimble: gh, odile: od }) {
  const st = K.stage;
  const aura = K.glow({ x: 0, y: -9, z: -1.5, r: 3.3, color: '#cfd6c4', opacity: 0.2 });
  const bloom = K.glow({ x: 0, y: -9, z: 1, r: 1.5, color: '#ffc46a', opacity: 0.6 });
  st.tick(() => {
    aura.mesh.visible = gh.root.visible; bloom.mesh.visible = od.root.visible;
    const h = gh.point('head', [0, 0.3]); aura.home.z = gh.z - 0.45; aura.home.x = h.x; aura.home.y = h.y - 0.6 - st.floorY(aura.home.z);
    const l = od.point('flame'); bloom.home.z = od.z + 0.5; bloom.home.x = l.x; bloom.home.y = l.y - st.floorY(bloom.home.z);
    // keep the lantern plumb whatever the arm does: its rest angle cancels everything above it
    const P = od.parts; P.lantern.rest = -(P.armR.a + P.foreR.a + P.handR.a + od.swing.a + (od._tilt || 0));
  });
  return { aura, bloom };
}
const HOLD = { armR: 20, foreR: 46 };   // Odile's lantern arm, a little out in front

const batShape = [[0, -0.12], [0.14, -0.02], [0.3, -0.16], [0.48, 0.0], [0.66, -0.14], [0.8, 0.1], [0.5, 0.3], [0.2, 0.2], [0.12, 0.34], [0.06, 0.22], [-0.06, 0.22], [-0.12, 0.34], [-0.2, 0.2], [-0.5, 0.3], [-0.8, 0.1], [-0.66, -0.14], [-0.48, 0.0], [-0.3, -0.16], [-0.14, -0.02]];
const bat = (K, i, x, y, z, s = 1) => K.flat({ name: 'bat' + i, x, y, z, scale: s, rot: (i % 2 ? 1 : -1) * 7, hang: [[0, 0.2]], sway: { amp: 2.2, period: 2.6 + (i % 3) * 0.5 }, bob: { amp: 0.08, period: 1.1 + i * 0.13 }, shape: batShape,
  paint: (p) => p.fill('#241a38').facets({ strength: 0.4, light: VIOLET }).circle(-0.05, 0.12, 0.035, ACCENT).circle(0.05, 0.12, 0.035, ACCENT) });

// ------------------------------------------------------------------ Act I: the graveyard gate at dusk
function graveyard(K, cast) {
  const { S, Col, flat } = K, W = K.stage.W, wide = W > 12;
  // the street outside: a town at dusk, recoloured rose-to-violet, its lamp swaying and its clouds crossing
  const town = K.place('town', { night: true, seed: 4, tone: { sky: ['#a8705f', '#281f46'], far: '#3a2d56', mid: '#463a60', near: '#17111f', accent: '#e0b062', glow: '#eab27a' } });
  // far: the haunted house stands over the roofs, with two lit windows; a bare tree
  const hx = 1.9, hy = 0, hs = 1.75;
  flat({ name: 'house', z: -5.4, x: hx, y: hy, rot: -2, scale: hs, ppu: 90,
    shape: [[-1.5, -0.6], [1.5, -0.6], [1.5, 2.3], [1.75, 2.3], [1.05, 3.5], [0.6, 2.9], [0.6, 3.6], [0.85, 3.6], [0.2, 5.0], [-0.45, 3.6], [-0.2, 3.6], [-0.2, 2.9], [-0.6, 2.9], [-1.0, 3.6], [-1.0, 4.1], [-1.25, 4.1], [-1.25, 3.3], [-1.75, 2.3], [-1.5, 2.3]],
    paint: (p) => { p.fill('#2c2244').facets({ strength: 0.3 }).stripes({ w: 0.05, gap: 0.22, c: '#1d1630', a: 0.5 }); p.band(2.3, 2.42, '#4a3a66'); for (const [x, y] of [[0.75, 1.3], [-0.2, 0.5], [0.8, 0.3]]) p.rect(x - 0.2, y - 0.3, 0.4, 0.6, '#161024'); p.poly([[-1.1, -0.6], [-1.1, 0.5], [-0.85, 0.8], [-0.6, 0.5], [-0.6, -0.6]], '#161024'); } });
  for (const [x, y, w, h] of [[0.06, 4.0, 0.34, 0.6], [-0.85, 1.55, 0.44, 0.62]]) {
    flat({ name: 'win' + x, z: -5.3, x: hx + x * hs, y: hy + y * hs, scale: hs, glow: true, edge: 'none', shape: [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h * 0.2], [0, h / 2], [-w / 2, h * 0.2]], paint: (p) => p.fill(AMBER).vband(-0.025, 0.025, '#5a3a2a').band(-0.03, 0.02, '#5a3a2a') });
    K.glow({ z: -5.2, x: hx + x * hs, y: hy + y * hs, r: 1.4, color: '#ffc46a', opacity: 0.4 });
  }
  const treeShape = [[-0.35, -0.5], [0.35, -0.5], [0.22, 1.6], [0.5, 2.6], [1.3, 3.3], [1.9, 3.2], [1.35, 3.6], [0.75, 3.35], [0.45, 3.9], [0.7, 5.0], [1.2, 5.6], [0.55, 5.3], [0.2, 4.4], [0.05, 5.4], [-0.3, 6.2], [-0.25, 5.2], [-0.15, 4.2], [-0.6, 4.6], [-1.4, 4.8], [-0.75, 4.2], [-0.3, 3.3], [-0.25, 2.4], [-0.9, 2.9], [-1.6, 2.8], [-0.8, 2.4], [-0.28, 1.6]];
  flat({ name: 'tree', z: -3.4, x: -3.3, sway: { amp: 0.5, period: 5 }, shape: treeShape, scale: 1.25, paint: (p) => p.fill('#2a1f3a').facets({ strength: 0.35 }).woodgrain({ a: 0.3 }) });
  if (wide) flat({ name: 'tree2', z: -3.1, x: W * 0.36, sway: { amp: 0.4, period: 6.2 }, shape: S.mirror(treeShape), scale: 1.45, paint: (p) => p.fill('#2a1f3a').facets({ strength: 0.35 }).woodgrain({ a: 0.3 }) });
  // mid: the wall and its railings, the gate
  const rail = (w, h, n, wall) => { const o = [[-w / 2, -0.4], [w / 2, -0.4], [w / 2, wall]], d = w / n; for (let i = n - 1; i >= 0; i--) { const x = -w / 2 + (i + 0.5) * d; o.push([x + 0.09, wall], [x + 0.09, h - 0.28], [x, h], [x - 0.09, h - 0.28], [x - 0.09, wall]); } o.push([-w / 2, wall]); return o; };
  flat({ name: 'railings', z: -2.5, ppu: 80, shape: rail(W + 12, 2.7, Math.round((W + 12) / 0.65), 1.0), paint: (p) => { p.fill('#1f1830'); p.clip([[-20, -1], [20, -1], [20, 1.0], [-20, 1.0]], () => p.fill('#4c4068').stripes({ w: 0.04, gap: 0.3, c: '#2c2344', a: 0.7 }).stripes({ angle: 90, w: 0.04, gap: 0.7, c: '#2c2344', a: 0.5 })); p.facets({ axis: 'h', strength: 0.25 }).band(0.92, 1.0, '#6a5c88'); } });
  const pillar = (x) => flat({ name: 'pillar' + x, z: -2.0, x, shape: [[-0.4, -0.5], [0.4, -0.5], [0.4, 3.7], [0.52, 3.7], [0.52, 4.0], [0.24, 4.0], [0.3, 4.3], [0.16, 4.56], [-0.16, 4.56], [-0.3, 4.3], [-0.24, 4.0], [-0.52, 4.0], [-0.52, 3.7], [-0.4, 3.7]],
    paint: (p) => p.fill('#57496f').facets({ strength: 0.35 }).stripes({ w: 0.04, gap: 0.5, c: '#33294a', a: 0.7 }).band(3.7, 4.0, '#6c5e8a').circle(0, 4.3, 0.12, '#33294a') });
  pillar(-3.35); pillar(-0.75);
  const bars = [-0.6, -0.2, 0.2, 0.6].map((x) => S.rect(0.24, 1.9, x, 1.35));
  const gate = flat({ name: 'gate', z: -2.1, x: -2.05, shape: [[-0.95, 0.1], [0.95, 0.1], [0.95, 2.7], [0.5, 3.2], [0, 3.5], [-0.5, 3.2], [-0.95, 2.7]], holes: bars,
    paint: (p) => p.fill('#1b1428').facets({ strength: 0.4, light: VIOLET }).band(2.42, 2.52, OCHRE, 0.7).ring(0, 2.86, 0.2, 0.06, OCHRE, 0.8) });
  // the headstones wait under the floor
  const slab = (w, h) => [[-w / 2, -0.5], [w / 2, -0.5], [w / 2, h - w * 0.32], [w * 0.26, h], [-w * 0.26, h], [-w / 2, h - w * 0.32]];
  const cross = [[-0.22, -0.5], [0.22, -0.5], [0.22, 1.3], [0.7, 1.3], [0.7, 1.72], [0.22, 1.72], [0.22, 2.3], [-0.22, 2.3], [-0.22, 1.72], [-0.7, 1.72], [-0.7, 1.3], [-0.22, 1.3]];
  const stoneP = (w, h, c) => (p) => { p.fill(c).facets({ strength: 0.4 }); for (let i = 0; i < 3; i++) p.line([[-w * 0.26 + i * 0.03, h * 0.62 - i * 0.24], [w * 0.26 - i * 0.07, h * 0.62 - i * 0.24]], 0.05, Col.dark(c, 0.45), 0.8); p.circle(0, h - w * 0.26, w * 0.1, Col.dark(c, 0.45), 0.8).band(-0.5, 0.14, '#3f4a3a', 0.55); };
  const shiver = (i) => ({ amp: 0.9, period: 0.5 + i * 0.07 });
  const stones = [
    flat({ name: 'stoneA', z: -1.6, x: -0.55, rot: -4, out: true, sway: shiver(0), shape: slab(1.05, 1.8), paint: stoneP(1.05, 1.8, '#6c6088') }),
    flat({ name: 'stoneB', z: -1.3, x: 0.95, rot: 3, out: true, sway: shiver(1), shape: cross, paint: (p) => p.fill('#7a6e94').facets({ strength: 0.4 }).band(-0.5, 0.14, '#3f4a3a', 0.55) }),
    flat({ name: 'stoneC', z: -1.7, x: 3.5, rot: 5, out: true, sway: shiver(2), shape: slab(1.1, 2.0), paint: stoneP(1.1, 2.0, '#62567e') }),
    flat({ name: 'stoneD', z: -0.3, x: 2.6, rot: -2, out: true, haze: false, shape: slab(2.6, 3.1), paint: stoneP(2.6, 3.1, '#5a4e76') }),
  ];
  if (wide) for (const [k, x] of [[0, -W * 0.3], [1, W * 0.27], [2, W * 0.4], [3, -W * 0.42]]) flat({ name: 'stoneX' + k, z: -1.5 - k * 0.2, x, rot: k % 2 ? 5 : -6, sway: shiver(k + 3), shape: k % 2 ? cross : slab(1.1, 1.7 + k * 0.15), paint: k % 2 ? (p) => p.fill('#7a6e94').facets({ strength: 0.4 }).band(-0.5, 0.14, '#3f4a3a', 0.55) : stoneP(1.1, 1.7 + k * 0.15, '#655a82') });
  // hung: three bats on strings, and two more on a track that cross the sky and come round again
  const bats = [bat(K, 0, -1.9, 8.3, -4.4, 1.1), bat(K, 1, 0.7, 9.4, -3.6, 0.9), bat(K, 2, 3.0, 7.6, -2.4, 1.2)];
  for (const [i, y, sp] of [[5, 10.2, 0.7], [6, 8.9, -0.45]]) flat({ name: 'flier' + i, z: -4.8 + i * 0.1, x: i * 3 - 16, y, scale: 0.8, drift: { speed: sp }, bob: { amp: 0.25, period: 1.7 }, rock: { x: 0, y: 0, rot: 9, period: 0.7 }, shape: batShape, paint: (p) => p.fill('#241a38').facets({ strength: 0.4, light: VIOLET }) });
  // near: a leaning cross and dry grass at the lip
  flat({ name: 'nearCross', z: 1.7, x: -3.75, rot: 9, haze: false, edge: 'none', scale: 0.9, sway: { amp: 0.5, period: 6 }, shape: cross, paint: (p) => p.fill('#1b1428').facets({ strength: 0.3, light: VIOLET }) });
  flat({ name: 'grass', z: 1.9, x: 3.1, haze: false, edge: 'none', sway: { amp: 0.6, period: 4.5 }, shape: S.peaks(3.8, 0.9, 10, 3, -0.6), paint: (p) => p.fill('#17111f').facets({ strength: 0.25, axis: 'h', light: VIOLET }) });
  if (wide) flat({ name: 'grass2', z: 2.0, x: -W * 0.3, haze: false, edge: 'none', sway: { amp: 0.6, period: 5.2 }, shape: S.peaks(W * 0.3, 0.8, 12, 8, -0.6), paint: (p) => p.fill('#17111f').facets({ strength: 0.25, axis: 'h', light: VIOLET }) });
  return { stones, gate, bats, town, ...companions(K, cast) };
}

// ------------------------------------------------------------------ Act II: the great hall
function hall(K, cast) {
  const { S, Col, flat } = K, W = K.stage.W, H = K.stage.H, wide = W > 12;
  // indoors: papered wall, dado, boards, a moonlit window and heavy drapes, recoloured plum and brass
  const room = K.place('room', { night: true, windowX: wide ? -W * 0.27 : -1.9, tone: { sky: ['#3d2c58', '#241a3c'], far: '#2b203e', mid: '#4c3b5c', near: '#1d1529', accent: '#8a7040', glow: '#8f96d0' } });
  const sitter = (skin, coat, hat) => (p) => {
    p.fill('#7d6236').facets({ strength: 0.4 });
    const w = p.w, h = p.h; p.rect(-w / 2 + 0.16, -h / 2 + 0.16, w - 0.32, h - 0.32, '#241a30');
    p.clip([[-w / 2 + 0.16, -h / 2 + 0.16], [w / 2 - 0.16, -h / 2 + 0.16], [w / 2 - 0.16, h / 2 - 0.16], [-w / 2 + 0.16, h / 2 - 0.16]], () => {
      p.poly([[-w * 0.36, -h / 2], [w * 0.36, -h / 2], [w * 0.22, -h * 0.12], [-w * 0.22, -h * 0.12]], coat);
      p.poly(S.chamfer(w * 0.36, h * 0.42, 0.1, 0, h * 0.06), skin).poly([[-w * 0.24, h * 0.22], [w * 0.24, h * 0.22], [w * 0.14, h * 0.4], [-w * 0.14, h * 0.4]], hat);
      p.eye(-w * 0.08, h * 0.1, 0.07, { look: [0.8, 0], iris: INK }).eye(w * 0.08, h * 0.1, 0.07, { look: [0.8, 0], iris: INK });
      p.line([[-w * 0.07, -h * 0.06], [w * 0.07, -h * 0.06]], 0.04, INK, 0.8);
    });
  };
  const portraits = [
    flat({ name: 'portA', z: -6.2, x: -0.2, y: 6.2, hang: true, sway: { amp: 0.6, period: 4.6 }, shape: S.chamfer(1.5, 1.9, 0.12), paint: sitter('#b59a86', RUST, '#3a2a48') }),
    flat({ name: 'portB', z: -6.2, x: 1.55, y: 7.5, hang: true, sway: { amp: 0.7, period: 5.3 }, shape: S.ngon(8, 0.86, 22.5), paint: sitter('#a89488', VIOLET, CREAM) }),
    flat({ name: 'portC', z: -6.1, x: 3.2, y: 5.9, hang: true, sway: { amp: 0.5, period: 4.1 }, shape: S.chamfer(1.3, 1.6, 0.12), paint: sitter('#b8a08a', '#4a5a4a', HAIR) }),
  ];
  if (wide) for (const [k, x, y] of [[0, -W * 0.33, 6.6], [1, -W * 0.44, 5.4], [2, W * 0.3, 8.4]]) flat({ name: 'portX' + k, z: -6.2, x, y, hang: true, sway: { amp: 0.6, period: 4.4 + k * 0.5 }, shape: k % 2 ? S.ngon(8, 0.8, 22.5) : S.chamfer(1.4, 1.8, 0.12), paint: sitter('#b09886', k % 2 ? RUST : VIOLET, k % 2 ? CREAM : '#3a2a48') });
  flat({ name: 'clock', z: -4.4, x: -3.45, shape: [[-0.7, -0.5], [0.7, -0.5], [0.7, 0.5], [0.52, 0.6], [0.52, 3.9], [0.78, 4.0], [0.78, 5.3], [0.5, 5.5], [0, 5.95], [-0.5, 5.5], [-0.78, 5.3], [-0.78, 4.0], [-0.52, 3.9], [-0.52, 0.6], [-0.7, 0.5]],
    paint: (p) => { p.fill('#4a3446').facets({ strength: 0.35 }).woodgrain({ a: 0.25 }); p.rect(-0.3, 0.9, 0.6, 2.7, '#1a1224').circle(0, 4.65, 0.52, CREAM).ring(0, 4.65, 0.52, 0.07, OCHRE); p.line([[0, 4.65], [0, 5.02]], 0.05, INK).line([[0, 4.65], [0.26, 4.5]], 0.05, INK).circle(0, 4.65, 0.05, INK); } });
  flat({ name: 'pendulum', z: -4.3, x: -3.45, y: 3.5, sway: { amp: 9, period: 1.8 }, shape: [[-0.04, 0], [-0.04, -1.5], [-0.2, -1.6], [-0.26, -1.8], [-0.2, -2.0], [0.2, -2.0], [0.26, -1.8], [0.2, -1.6], [0.04, -1.5], [0.04, 0]], paint: (p) => p.fill(OCHRE).facets({ strength: 0.5 }) });
  // mid: the stairs (behind Odile) and the balustrade (in front of her)
  const x0 = 0.6, sw = 0.8, sh = 0.62, N = Math.ceil((W / 2 + 3 - x0) / sw), xr = x0 + N * sw + 0.5, slope = sh / sw;
  const steps = [[x0, -0.5], [xr, -0.5], [xr, N * sh]]; for (let i = N - 1; i >= 0; i--) { steps.push([x0 + i * sw, (i + 1) * sh]); if (i > 0) steps.push([x0 + i * sw, i * sh]); }
  flat({ name: 'stairs', z: -1.75, ppu: 90, shape: steps, paint: (p) => { p.fill('#46334e').stripes({ angle: 90, w: 0.05, gap: 0.75, c: '#2c2036', a: 0.6 }).facets({ strength: 0.3 }); for (let i = 0; i < N; i++) p.rect(x0 + i * sw, (i + 1) * sh - 0.13, sw + 0.02, 0.13, RUST).rect(x0 + i * sw, (i + 1) * sh - 0.2, sw, 0.07, '#2c2036', 0.7); } });
  const ry = (x) => (x - x0) * slope + 0.5, gaps = [];
  for (let x = x0 + 0.26; x < xr - 0.6; x += 0.62) gaps.push([[x, ry(x) + 0.22], [x + 0.4, ry(x + 0.4) + 0.22], [x + 0.4, ry(x + 0.4) + 1.34], [x, ry(x) + 1.34]]);
  flat({ name: 'balustrade', z: -0.7, ppu: 90, haze: false, shape: [[x0, ry(x0)], [xr, ry(xr)], [xr, ry(xr) + 1.6], [x0, ry(x0) + 1.6]], holes: gaps, paint: (p) => p.fill('#5a4060').facets({ strength: 0.35 }).woodgrain({ angle: 38, a: 0.25 }) });
  flat({ name: 'newel', z: -0.65, x: x0 - 0.05, haze: false, shape: [[-0.24, -0.5], [0.24, -0.5], [0.2, 2.2], [0.3, 2.3], [0.3, 2.46], [0.16, 2.56], [0.22, 2.8], [0, 3.0], [-0.22, 2.8], [-0.16, 2.56], [-0.3, 2.46], [-0.3, 2.3], [-0.2, 2.2]], paint: (p) => p.fill('#5a4060').facets({ strength: 0.45 }).band(0.5, 0.62, OCHRE, 0.7).band(1.7, 1.82, OCHRE, 0.7) });
  // hung: the chandelier
  const chandelier = flat({ name: 'chandelier', z: -2.6, x: -1.3, y: 8.2, hang: [[0, 0.9]], sway: { amp: 0.8, period: 5.2 },
    shape: [[-0.08, 0.9], [-0.08, 0.3], [-0.3, 0.1], [-0.9, 0.0], [-1.5, 0.25], [-1.5, 0.6], [-1.54, 0.6], [-1.54, 0.98], [-1.62, 1.26], [-1.7, 0.98], [-1.7, 0.6], [-1.78, 0.6], [-1.78, 0.1], [-1.0, -0.3], [-0.3, -0.3], [-0.12, -0.6], [0, -0.82], [0.12, -0.6], [0.3, -0.3], [1.0, -0.3], [1.78, 0.1], [1.78, 0.6], [1.7, 0.6], [1.7, 0.98], [1.62, 1.26], [1.54, 0.98], [1.54, 0.6], [1.5, 0.6], [1.5, 0.25], [0.9, 0.0], [0.3, 0.1], [0.08, 0.3], [0.08, 0.9]],
    paint: (p) => { p.fill('#8a7040').facets({ strength: 0.45 }); for (const s of [-1, 1]) p.rect(s * 1.62 - 0.09, 0.6, 0.18, 0.4, CREAM).poly([[s * 1.62 - 0.08, 0.98], [s * 1.62, 1.28], [s * 1.62 + 0.08, 0.98]], AMBER); p.circle(0, -0.5, 0.1, RUST); } });
  for (const s of [-1, 1]) K.glow({ z: -2.5, x: -1.3 + s * 1.62, y: 9.3, r: 1.1, color: '#ffc46a', opacity: 0.55 });
  // cobwebs in the top corners, stirring; an armchair and a candle table at the lip, both dark
  const web = [[0, 0], [3.4, 0], [2.7, -0.5], [2.3, -0.2], [1.9, -1.2], [1.4, -0.9], [1.1, -2.0], [0.7, -1.6], [0.3, -2.9], [0, -3.4]];
  for (const s of [-1, 1]) flat({ name: 'web' + s, z: 1.2, x: s * (W / 2 - 0.9), y: H + 0.2, haze: false, edge: 'none', sway: { amp: 1.4, period: 4.5 + s }, pivot: 0, shape: s < 0 ? web : S.mirror(web),
    paint: (p) => { p.fill('#2a2038'); for (let a = 0; a <= 90; a += 18) p.line([[0, 0], [s * -4 * Math.cos((a * Math.PI) / 180) * -1, -4 * Math.sin((a * Math.PI) / 180)]], 0.035, '#9a8fb4', 0.7); for (const r of [0.8, 1.5, 2.2, 2.9]) p.ring(0, 0, r, 0.03, '#9a8fb4', 0.55); } });
  flat({ name: 'chair', z: 1.8, x: wide ? -W * 0.37 : -3.9, haze: false, edge: 'none', scale: 0.85, shape: [[-1.2, -0.6], [1.0, -0.6], [1.0, 0.9], [0.66, 1.12], [0.3, 1.0], [0.3, 2.3], [0.0, 2.8], [-0.8, 2.9], [-1.2, 2.5]], paint: (p) => p.fill('#1d1529').facets({ strength: 0.3, light: VIOLET }).dots({ r: 0.04, gap: 0.3, c: VIOLET, a: 0.5 }) });
  flat({ name: 'table', z: 1.9, x: wide ? W * 0.3 : 3.75, haze: false, edge: 'none', shape: [[-0.8, -0.6], [0.8, -0.6], [0.8, 0.5], [0.12, 0.5], [0.12, 0.62], [0.24, 0.7], [0.08, 0.78], [0.08, 1.2], [-0.08, 1.2], [-0.08, 0.78], [-0.24, 0.7], [-0.12, 0.62], [-0.12, 0.5], [-0.8, 0.5]], paint: (p) => p.fill('#1a1326').facets({ strength: 0.3, light: VIOLET }).band(0.36, 0.5, '#33254a') });
  return { portraits, chandelier, room, ...companions(K, cast) };
}

// ------------------------------------------------------------------ Act III: the roof under the moon
function roof(K, cast) {
  const { S, Col, flat } = K, W = K.stage.W, wide = W > 12;
  // up among the weather: night cloud banks sliding against each other at every depth, hanging clouds, stars in the air
  const sky = K.place('sky', { night: true, lip: false, seed: 6, tone: { sky: ['#343a72', '#15143a'], far: '#3c4074', mid: '#54588e', near: '#1c1a38', glow: '#8f96d8' } });
  // its hanging clouds would cross the face of the moon: hang them over the chimney side instead
  sky.rows.slice(3).forEach((c, i) => { c.home.x = (wide ? W * 0.14 : 0.6) + i * (wide ? W * 0.1 : 1.3); c.home.y = 9.6 + (i % 2) * 1.5; });
  K.floor((p) => p.gradient('#463c60', '#1f1a30', 90).scales({ r: 0.55, c: '#15101f', a: 0.6, w: 0.06 }));
  // far: the moon waits in the flies; the town
  const moon = flat({ name: 'moon', z: -7.0, x: -1.7, y: 6.9, hang: [[0, 2.2]], out: true, glow: true, edge: 'none', sway: { amp: 0.35, period: 6 }, shape: S.ngon(22, 2.3, 8),
    paint: (p) => p.fill('#efe4bc').plane(0.5, -0.4, -35, '#dccd9c', 0.7).circle(-0.8, 0.7, 0.42, '#dccd9c', 0.8).circle(0.7, 0.9, 0.24, '#dccd9c', 0.8).circle(-0.2, -1.0, 0.32, '#dccd9c', 0.8).circle(1.2, -0.3, 0.16, '#d0c08c', 0.8) });
  const moonGlow = K.glow({ z: -7.1, x: -1.7, y: 6.9, r: 4.6, color: '#e6dcb4', opacity: 0.36, enter: 'fly', out: true });
  flat({ name: 'town', z: -5.0, ppu: 64, shape: S.peaks(W + 12, 2.3, Math.round(W * 1.3), 5, -1), paint: (p) => { p.fill('#2a2750').facets({ axis: 'h', strength: 0.25 }); p.scatter(Math.round(W * 2), (x, y) => { if (y < 0.5 && y > -0.6) p.rect(x, y, 0.1, 0.14, OCHRE, 0.8); }); } });
  // mid: a turret with a weathervane, a dormer with a lit pane, the ridge, the chimney stack
  flat({ name: 'turret', z: -4.4, x: -3.0, shape: [[-0.85, -0.5], [0.85, -0.5], [0.85, 2.4], [1.05, 2.4], [0, 4.5], [-1.05, 2.4], [-0.85, 2.4]], paint: (p) => { p.fill('#3a3358').facets({ strength: 0.3 }); p.clip([[-1.1, 2.4], [1.1, 2.4], [0, 4.6]], () => p.scales({ r: 0.2, c: '#211c38', a: 0.8, w: 0.04 })); p.band(2.3, 2.44, '#5a5280').rect(-0.2, 0.9, 0.4, 0.7, '#191428'); } });
  const vane = flat({ name: 'vane', z: -4.3, x: -3.0, y: 4.4, sway: { amp: 6, period: 2.8 }, shape: [[-0.04, 0], [0.04, 0], [0.04, 0.7], [0.7, 0.7], [0.7, 0.58], [1.0, 0.78], [0.7, 0.98], [0.7, 0.86], [0.04, 0.86], [0.04, 1.15], [-0.04, 1.15], [-0.04, 0.86], [-0.6, 0.86], [-0.75, 1.0], [-0.75, 0.56], [-0.6, 0.7], [-0.04, 0.7]], paint: (p) => p.fill('#8a7040').facets({ strength: 0.5 }) });
  flat({ name: 'dormer', z: -3.5, x: -0.5, shape: [[-0.9, -0.5], [0.9, -0.5], [0.9, 1.25], [1.12, 1.25], [0, 2.3], [-1.12, 1.25], [-0.9, 1.25]], paint: (p) => { p.fill('#40385e').facets({ strength: 0.3 }).band(1.16, 1.28, '#5a5280'); p.clip([[-1.2, 1.28], [1.2, 1.28], [0, 2.4]], () => p.scales({ r: 0.18, c: '#211c38', a: 0.8, w: 0.04 })); } });
  flat({ name: 'pane', z: -3.4, x: -0.5, y: 0.66, glow: true, edge: 'none', shape: S.chamfer(0.86, 0.86, 0.1), paint: (p) => p.fill(AMBER).vband(-0.03, 0.03, '#5a3a2a').band(-0.03, 0.03, '#5a3a2a') });
  K.glow({ z: -3.3, x: -0.5, y: 0.66, r: 1.3, color: '#ffc46a', opacity: 0.4 });
  flat({ name: 'ridge', z: -3.0, y: 0.45, ppu: 80, shape: S.scallops(W + 12, 0.32, Math.round((W + 12) / 0.95), -1.2, 5), paint: (p) => p.fill('#3a3256').facets({ axis: 'h', strength: 0.3 }).scales({ r: 0.24, c: '#1d1832', a: 0.7, w: 0.05 }) });
  flat({ name: 'stack', z: -2.3, x: 2.95, shape: [[-0.9, -0.5], [0.9, -0.5], [0.9, 3.3], [1.05, 3.3], [1.05, 3.7], [0.7, 3.7], [0.7, 4.3], [0.55, 4.5], [0.25, 4.5], [0.1, 4.3], [0.1, 3.7], [-0.15, 3.7], [-0.15, 4.0], [-0.3, 4.15], [-0.6, 4.15], [-0.75, 4.0], [-0.75, 3.7], [-1.05, 3.7], [-1.05, 3.3], [-0.9, 3.3]],
    paint: (p) => { p.fill('#6b4450'); p.clip([[-0.9, -0.5], [0.9, -0.5], [0.9, 3.3], [-0.9, 3.3]], () => { p.stripes({ w: 0.04, gap: 0.26, c: '#3a2434', a: 0.8 }); for (let r = 0; r < 13; r++) for (let x = -1 + (r % 2) * 0.3; x < 1; x += 0.6) p.rect(x, -0.5 + r * 0.3, 0.04, 0.26, '#3a2434', 0.8); }); p.facets({ strength: 0.35 }).band(3.3, 3.7, '#4c3a56'); p.clip([[-1, 3.7], [1, 3.7], [1, 4.6], [-1, 4.6]], () => p.fill('#8a6a44').facets({ strength: 0.4 })); } });
  // hung: five bats about the chimney, and six stars that wait in the flies
  const bats = [bat(K, 0, 1.7, 6.2, -1.9, 1.0), bat(K, 1, 2.6, 7.4, -2.6, 1.15), bat(K, 2, 3.5, 5.6, -1.7, 0.9), bat(K, 3, 3.9, 8.0, -3.0, 1.0), bat(K, 4, 0.9, 8.4, -3.4, 0.85)];
  const stars = [...Array(6)].map((_, i) => { const R = K.rng(70 + i); return flat({ name: 'star' + i, z: -6.4 + (i % 3) * 0.2, x: 0.4 + i * 0.75 + R.range(-0.2, 0.2), y: 6.6 + ((i * 37) % 5) * 0.8, hang: true, out: true, glow: true, edge: 'none', sway: { amp: 1.2, period: 3 + R() * 2 }, shape: S.star(4, 0.34 + R() * 0.12, 0.12, R.range(-10, 10) + 90), paint: (p) => p.fill('#f4e9c0') }); });
  if (wide) { for (const [k, x] of [[0, -W * 0.36], [1, W * 0.34], [2, W * 0.45]]) flat({ name: 'stackX' + k, z: -3.6 + k * 0.4, x, sway: { amp: 0.25, period: 7 + k }, shape: [[-0.6, -0.5], [0.6, -0.5], [0.6, 2.6 + k * 0.5], [0.75, 2.6 + k * 0.5], [0.75, 2.95 + k * 0.5], [0.3, 2.95 + k * 0.5], [0.24, 3.6 + k * 0.5], [-0.24, 3.6 + k * 0.5], [-0.3, 2.95 + k * 0.5], [-0.75, 2.95 + k * 0.5], [-0.75, 2.6 + k * 0.5], [-0.6, 2.6 + k * 0.5]], paint: (p) => p.fill('#5c3c4a').stripes({ w: 0.04, gap: 0.26, c: '#3a2434', a: 0.8 }).facets({ strength: 0.35 }) }); }
  // near: the gutter, a chimney pot, and a cat who has seen it all before
  flat({ name: 'gutter', z: 1.95, y: -0.1, haze: false, edge: 'none', shape: S.hill(W + 12, 0.5, 9, Math.round(W), 0.6, -0.8), paint: (p) => p.fill('#15101f').facets({ axis: 'h', strength: 0.25, light: VIOLET }) });
  flat({ name: 'pot', z: 1.7, x: 3.8, haze: false, edge: 'none', shape: [[-0.5, -0.6], [0.5, -0.6], [0.44, 0.9], [0.56, 0.9], [0.56, 1.14], [-0.56, 1.14], [-0.56, 0.9], [-0.44, 0.9]], paint: (p) => p.fill('#1d1529').facets({ strength: 0.3, light: VIOLET }).band(0.9, 1.14, '#2c2140') });
  flat({ name: 'catTail', z: 1.75, x: -3.05, y: 0.12, haze: false, edge: 'none', sway: { amp: 9, period: 3.4 }, shape: [[-0.1, 0], [0.1, -0.06], [0.42, 0.4], [0.46, 0.9], [0.3, 1.12], [0.3, 0.86], [0.24, 0.5]], paint: (p) => p.fill('#1a1326').facets({ strength: 0.3, light: VIOLET }) });
  flat({ name: 'cat', z: 1.8, x: -3.6, haze: false, edge: 'none', shape: [[-0.6, -0.5], [0.6, -0.5], [0.62, 0.3], [0.4, 0.9], [0.36, 1.3], [0.42, 1.78], [0.2, 1.58], [-0.14, 1.58], [-0.36, 1.78], [-0.34, 1.3], [-0.5, 0.8], [-0.66, 0.2]], paint: (p) => p.fill('#1a1326').facets({ strength: 0.3, light: VIOLET }).circle(-0.1, 1.36, 0.05, ACCENT).circle(0.18, 1.36, 0.05, ACCENT) });
  return { moon, moonGlow, vane, bats, stars, sky, ...companions(K, cast) };
}

// ------------------------------------------------------------------ the play
export default {
  title: 'The Ghost Who Could Not Say Boo', kicker: 'A puppet play in three acts', byline: 'for one small ghost, one child and a lantern',
  endNote: 'He says hello now. Somebody always answers.',
  theme: {
    base: 'midnight', pal: { halo: '#e6bf7c' }, grade: { light: '#f0d2a0', amount: 0.26 },
    moods: {
      gate: { amb: ['#8a6a9a', 1.05], key: ['#ffd2a0', 2.1], foot: 0.6, halo: ['#e8a060', 0.4], vig: 0.68 },
      hall: { amb: ['#6a5a96', 1.0], key: ['#ffdcae', 2.0], foot: 0.7, halo: ['#c89a5a', 0.26], vig: 0.74 },
      hallLow: { amb: ['#4a4a86', 0.8], key: ['#b9b6e6', 1.3], foot: 0.3, halo: ['#6a6ab0', 0.18], vig: 0.84 },
      roof: { amb: ['#5560a6', 0.95], key: ['#d4dcff', 1.75], foot: 0.35, halo: ['#8f9ae0', 0.28], vig: 0.74 },
      roofWarm: { amb: ['#7a6a9a', 1.05], key: ['#ffe2b8', 2.0], foot: 0.7, halo: ['#e8c080', 0.36], vig: 0.66 },
    },
  },
  stage: { w: 'auto', h: 13, frame: 'open' }, curtain: 'sides', seed: 13, music: { mode: 'dorian', bpm: 84 },
  cast: (K) => ({ thimble: K.puppet(thimble(K)), odile: K.puppet(odile(K)) }),
  acts: [
    {
      name: 'Act I · The Gate at Dusk', mood: 'gate',
      set: (K, cast) => graveyard(K, cast),
      beats: [
        { text: 'A house so haunted that even its headstones were nervous.',
          do: ({ stones, stage, sound, at }) => { stage.spot(1.2, 5); stones.forEach((s, i) => at(0.4 + i * 0.35, () => { s.in(); sound.creak(); })); } },
        { text: 'Its only ghost was Thimble, who had practised his BOO for a hundred years and never once got it out.', hold: 7,
          do: ({ thimble, sound, at }) => {
            thimble.place(0.5, -7, -0.9).loop('float'); const t = thimble.moveTo(0.5, { y: 0.5, speed: 4.2 });   // up through the graveyard floor
            at(t - 0.6, () => { thimble.express('spooky'); thimble.act(loom, { dur: 2.2 }); sound.whoosh(0.8); });
            at(t + 1.9, () => { thimble.express('worried'); thimble.act('droop', { dur: 2.4 }); });
          } },
        { text: 'That evening the gate slid open. In walked Odile, with a lantern and no fear whatsoever.', hold: 6.5,
          do: ({ thimble, odile, gate, stage, sound, at }) => {
            gate.to({ x: gate.home.x - 1.8 }, 1.3); sound.creak(); odile.pose(HOLD);
            const far = stage.W / 2 + 2.2 - 2.2, t = odile.enter('left', -2.2, { z: 0.5, speed: Math.max(2.6, far / 1.7) });   // the same walk-on time on any screen
            at(0.5, () => { thimble.express('surprised'); thimble.act('startle'); });
            at(1.3, () => thimble.moveTo(2.6, { y: -1.75, speed: 4.5 }));
            at(t, () => odile.act('present', { side: 'R', dur: 2.6 }));
            at(t + 0.5, () => thimble.express('worried'));
          } },
        { text: 'Thimble rose from behind a headstone, spread his arms and said, in his most dreadful voice: “…Bee?”', hold: 7.5,
          do: ({ thimble, odile, stage, sound, at }) => {
            thimble.moveTo(2.6, { y: 1.5, speed: 6 }); thimble.express('spooky'); thimble.act(loom, { dur: 2.8 }); sound.whoosh(0.7); stage.shake(0.06, 0.3); stage.spot(1.6, 6);
            at(2.8, () => { thimble.express('worried'); thimble.say(0.7); });
            at(3.3, () => { odile.express('joy'); odile.act('hop', { height: 0.3 }); sound.chime(3, 74); });
            at(4.2, () => { thimble.express('sad'); thimble.pose({ head: 16, armR: -8, armL: 8 }); thimble.moveTo(2.6, { y: 0.9, speed: 0.8 }); });
          } },
      ],
    },
    {
      name: 'Act II · The Great Hall', mood: 'hall',
      set: (K, cast) => hall(K, cast),
      beats: [
        { text: 'He tried again in the hall. “Moo.” The portraits looked away.', hold: 7,
          do: ({ thimble, odile, portraits, chandelier, stage, sound, at }) => {
            odile.place(-2.3, 0, -1.1).pose(HOLD); thimble.place(1.3, 0.5, -0.2).loop('float'); stage.spot(0.6, 5.5);
            thimble.express('spooky'); thimble.act(loom, { dur: 2.8 }); chandelier.nudge(4);
            at(2.8, () => { thimble.express('worried'); thimble.say(0.6); });
            [14, -11, 16].forEach((r, i) => at(3.1 + i * 0.22, () => { portraits[i].to({ rot: r }, 0.35); portraits[i].nudge(r * 0.3); sound.creak(); }));
            at(3.9, () => odile.express('joy'));
          } },
        { text: '“The face is very good,” said Odile kindly. “It’s only the word that keeps going wrong.”', who: 'Odile',
          do: ({ thimble, odile, at }) => {
            odile.express('happy'); odile.say(4); odile.act('present', { side: 'R', dur: 3.4 });
            at(0.5, () => { thimble.express('worried'); thimble.act('think', { dur: 3 }); });
          } },
        { text: 'Thimble sank onto the bottom stair. A hundred years of haunting, and not one single fright.', hold: 6.5,
          do: ({ thimble, odile, chandelier, stage, at }) => {
            stage.mood('hallLow', 2.2); stage.spot(0.8, 3, 2);
            thimble.express('sad'); thimble.limp(0.5); thimble.pose({ head: 18, armR: -10, armL: 10 }); thimble.lean(-4); thimble.moveTo(1.0, { y: -0.55, speed: 1.1 });
            chandelier.nudge(2); at(1.2, () => odile.express('neutral'));
          } },
        { text: '“Come on. I know where words come out easier.” And up they went.', who: 'Odile', hold: 8,
          do: ({ thimble, odile, stage, at }) => {
            stage.mood('hall', 1.8); stage.spot(2, 6, 2);
            odile.express('happy'); odile.say(2.2); odile.set({ armR: 70, foreR: 40 });
            const t = odile.moveTo(0.3, { speed: 2.8 });
            const top = stage.W / 2 + 2.4;
            at(t - 0.3, () => odile.moveTo(top, { y: (top - 0.3) * 0.775, speed: 2.2 }));
            at(1.0, () => { thimble.express('surprised'); thimble.limp(0); thimble.pose(); thimble.lean(0); });
            at(2.0, () => { thimble.express('happy'); thimble.moveTo(top + 1, { y: top * 0.775 + 1.1, speed: 2.4 }); });
          } },
      ],
    },
    {
      name: 'Act III · The Roof', mood: 'roof',
      set: (K, cast) => roof(K, cast),
      beats: [
        { text: 'Out on the roof the moon was enormous, and nobody at all was listening.',
          do: ({ thimble, odile, moon, moonGlow, stage, sound, at }) => {
            odile.place(-1.4, 0, 0.5).pose(HOLD); thimble.place(1.5, 0.5, -0.4).loop('float'); stage.spot(-0.4, 7);
            moon.in(0.2); moonGlow.in(0.2); sound.chime(4, 62);
            at(1.2, () => { odile.express('joy'); odile.act('point', { side: 'L', up: 46, dur: 3.2 }); });
            at(1.6, () => thimble.express('surprised'));
          } },
        { text: 'Thimble took a breath he did not need, and aimed one very small word at the sky.', hold: 6,
          do: ({ thimble, odile, stage, at }) => {
            odile.express('happy'); stage.view({ zoom: 1.28, x: 1.0, y: 5.6 });
            thimble.express('worried'); thimble.moveTo(1.2, { y: 1.0, speed: 1.4 });
            thimble.act((t, o, u) => ({ armR: -14, armL: 14, head: -8 * u, _y: 0.3 * u }), { dur: 2.1 });
            at(2.0, () => { thimble.express('spooky'); thimble.pose({ armR: 108, foreR: 36, armL: -108, foreL: -36 }); });
          } },
        { text: '“Boo.”', who: 'Thimble', hold: 4.5,
          do: ({ thimble, moon, vane, stage, sound, at }) => {
            stage.view(); thimble.say(0.5); thimble.act(loom, { dur: 1.0 }); sound.bell(50); stage.shake(0.22, 0.5); moon.nudge(8); vane.nudge(30);
            at(1.0, () => { thimble.pose(); thimble.express('surprised'); thimble.act('startle', { dur: 0.7 }); });
          } },
        { text: 'Every bat left the chimney at once. And Odile, who was afraid of nothing, jumped. Only a little — but she jumped.', hold: 7.5,
          do: ({ thimble, odile, bats, sound, at }) => {
            bats.forEach((b, i) => { b.nudge(i % 2 ? 16 : -16); b.out(0.15 + i * 0.14); }); sound.whoosh(1.4);
            at(0.2, () => { odile.express('surprised'); odile.act('startle', { dur: 1.1 }); });
            at(1.7, () => { odile.express('joy'); odile.act('hop', { height: 0.35 }); });
            at(2.0, () => { thimble.express('joy'); thimble.act('cheer', { dur: 2.4 }); sound.chime(5, 72); });
          } },
        { text: 'They sat on the roof until morning: a girl, a lantern, and a ghost who had frightened somebody, once.', hold: 8,
          do: ({ thimble, odile, moon, stars, stage, at }) => {
            stage.mood('roofWarm', 3); stage.spot(0, 5.5, 2); stage.view({ zoom: 1.1, x: 0, y: 5.8 });
            odile.express('happy'); odile.moveTo(-1.0); odile.loop('sit');
            thimble.express('happy'); thimble.lean(5); thimble.moveTo(1.0, { y: 0.15, speed: 1.4 });
            stars.forEach((s, i) => at(0.6 + i * 0.2, () => s.in())); moon.nudge(3);
            at(3.2, () => { thimble.express('joy'); thimble.act('wave', { side: 'R', dur: 3 }); });
          } },
      ],
    },
  ],
};
