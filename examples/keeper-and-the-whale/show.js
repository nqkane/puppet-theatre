// The Keeper and the Whale — an original puppet play in three acts. Theme: abyss, on the wide stage.
//
// PUPPET SPEC
//   STORY       an old lighthouse keeper wants his lamp to keep the boats off the stones; a storm puts it out with a
//               boat running in; the silent whale who watches the light every dusk carries his hand lantern out on
//               her fin and leads the boat home. Last image: lamp turning again, whale beside the rock, a fountain.
//   THEATRE     abyss theme (dark inked edge, sea-green curtain), OPEN stage: w 'auto' x h 10, no booth. The sets
//               are written against K.W (9 on a phone, 24 on a desktop) and the action stays within x = +-3.6.
//               Palette: sea family  #14303f #2f5f6a #4d8288, foam #a9cdbf (+ whale slate #7393a3)
//                        warm family #c59a45 ochre, #a5553b rust, #5a3a2c umber
//                        cream #e8dcbc, ink #10131c, one small accent: lamp yellow #f4dc92 (lamp, lantern, window)
//   CAST        Tobias Brine, the keeper: drooping sou'wester brim over a wedge of loose white beard, a lantern
//               hanging plumb from his fist. Ochre oilskin, rust trim, slate sea-boots. 6.0 tall (60 % of the
//               opening), humanoid, walks. Faces: neutral happy joy worried scared surprised sad.
//               Hush, the whale: a blunt slab of a head with a pale grooved belly, hooked dorsal fin, two-segment
//               tail. Slate blue, cream, ink. About 9 long, own rig (body, jaw, eye, fin, dorsal, tail1, tail2),
//               faces right, floats. Eye: neutral happy worried.
//   SETS        every act starts from K.place('sea') (four rocking wave boards, side rocks, clouds on a track) and
//               adds Gull Rock: the keeper's rock painted on the boards with a cut rim, the striped lighthouse on
//               its island between boards 1 and 2, lamp glass + bloom + beam, pots and a buoy, the sun.
//               I   evening: teal sky, low coral sun, a boat far out, gulls crossing.
//               II  storm: a painted night cloth with cloud and rain, the sea darker and rocking harder, storm
//                   clouds hung low, K.ambient('rain'), lightning, the boat far out and then close in.
//               III dawn: a pale peach sky, the sun climbing, the boat moored behind the rock, gulls back.
//   MECHANISMS  wave rows rocking out of phase (and harder as the weather turns); the beam turning about the lamp;
//               boat rocking and sliding; clouds flown in; rain; a lightning flat; the lantern hanging plumb from
//               whoever carries it, with its bloom following; the whale rising through the sea; a spout rising.
//   LIGHT       evening -> brewing (inside I) | gale, one white flash, lamp out (II) | morning (III).
//               The spot follows the boat, then the lantern.
//   BEATS       0  the rock and its lamp            | beam turns, boat rocks                  | -          | -
//               1  the keeper                       | enters left with lantern, tips a wave   | happy      | steps
//               2  the whale called Hush            | rises between the wave rows             | joy / happy| splash
//               3  the sky comes in                 | storm clouds fly in, sun sinks, sea up  | worried    | thunder
//               4  the lamp goes out                | lightning, lamp + beam die              | scared     | thunder
//               5  the boat                         | boat slides in, spot goes to it         | surprised  | creak
//               6  a very small light               | lantern held high, lens pushes in       | worried>sad| -
//               7  the sea stands up                | whale rises beside the rock             | surprised  | splash
//               8  the lantern on her fin           | lantern changes hands, whale swims out  | happy      | clack
//               9  the boat follows                 | whale leads boat in round the stones    | joy        | bell
//               10 morning                          | sun climbs, lamp relit                  | happy      | chime
//               11 the fountain                     | spout rises, keeper waves, lens in      | joy        | chime
//   QA          title + every beat settled, at wide (1920x1080) AND portrait (1080x1920); mid-motion 4@0.6 (flash),
//               8@5 (whale swimming out with the lantern), 11@1.2 (whale and spout rising).

const DEEP = '#14303f', SEA = '#2f5f6a', TEAL = '#4d8288', FOAM = '#a9cdbf', WHALE = '#7393a3';
const OCHRE = '#c59a45', RUST = '#a5553b', UMBER = '#5a3a2c', SLATE = '#27384a';
const CREAM = '#e8dcbc', INK = '#10131c', LAMP = '#f4dc92', SKIN = '#cfa27e', ROCK = '#4a4950';
const DEG = Math.PI / 180;

// ------------------------------------------------------------------ cast
function keeper(K) {
  const { S, Col } = K;
  const sleeve = (p) => p.fill(OCHRE).facets({ strength: 0.42 }).stripes({ angle: 90, w: 0.03, gap: 0.2, c: Col.dark(OCHRE, 0.45), a: 0.5 });
  const cuff = (p) => { sleeve(p); p.band(-0.86, -0.54, RUST).band(-0.54, -0.5, CREAM, 0.8); };
  const skirt = (p) => p.fill(OCHRE).facets({ strength: 0.42 }).stripes({ angle: 90, w: 0.03, gap: 0.2, c: Col.dark(OCHRE, 0.45), a: 0.5 }).band(-0.9, -0.62, RUST);
  const boot = (p) => p.fill(SLATE).facets({ strength: 0.45 }).band(-0.2, -0.06, CREAM, 0.85).stripes({ w: 0.04, gap: 0.2, c: INK, a: 0.35, offset: 0.3 });
  const sole = (p) => p.fill(SLATE).facets({ strength: 0.4 }).band(-0.22, -0.14, INK);
  const mitt = (p) => p.fill(RUST).facets({ strength: 0.45 }).line([[-0.2, 0.0], [0.2, 0.0]], 0.06, CREAM);
  return K.humanoid({
    name: 'tobias', h: 6.0, build: { head: 1.3, torso: 1.45, shoulder: 1.3, hip: 0.7, arm: 0.36, leg: 0.44, upper: 0.78, fore: 0.72, thigh: 0.74, shin: 0.8 },
    parts: {
      body: {
        shape: [[-0.5, -0.3], [0.5, -0.3], [0.56, 0.3], [0.72, 0.95], [0.66, 1.34], [0.32, 1.48], [-0.32, 1.48], [-0.66, 1.34], [-0.72, 0.95], [-0.56, 0.3]],
        paint: (p) => {
          p.fill(OCHRE).stripes({ angle: 90, w: 0.03, gap: 0.24, c: Col.dark(OCHRE, 0.45), a: 0.5 }).facets({ strength: 0.42 });
          p.poly([[-0.04, 1.5], [0.3, 1.5], [0.22, -0.3], [-0.04, -0.3]], Col.light(OCHRE, 0.22), 0.7);        // the storm flap
          for (const y of [1.0, 0.62, 0.24]) p.rect(-0.02, y - 0.06, 0.3, 0.12, CREAM).circle(0.04, y, 0.035, INK).circle(0.22, y, 0.035, INK);   // toggles
          p.poly([[-0.4, 1.5], [0.4, 1.5], [0, 1.02]], RUST).band(-0.3, -0.16, RUST);
        },
      },
      head: {
        at: [0, 1.44], expressions: ['neutral', 'happy', 'joy', 'worried', 'scared', 'surprised', 'sad'],
        shape: S.sym([[0, -0.04], [0.22, 0], [0.44, 0.28], [0.54, 0.74], [0.5, 1.1], [0.28, 1.28], [0, 1.3]]),
        paint: (p, mood) => {
          p.fill(SKIN).facets({ strength: 0.42, chips: 3 });
          p.poly([[0.58, 0.9], [0.36, 0.7], [0.4, 0.34], [0.2, 0.0], [0.5, 0.2]], CREAM).poly([[-0.58, 0.9], [-0.36, 0.7], [-0.4, 0.34], [-0.2, 0.0], [-0.5, 0.2]], CREAM);   // side whiskers
          p.cheek(-0.3, 0.5, 0.11, RUST, 0.55).cheek(0.3, 0.5, 0.11, RUST, 0.55);
          p.face(mood, { y: 0.76, gap: 0.22, r: 0.12, mouthY: 0.42, mouthW: 0.16, ink: INK, iris: '#27404a', lid: Col.dark(SKIN, 0.35), brow: '#39434e', blush: false });
          p.poly([[0, 0.78], [0.11, 0.58], [0, 0.52], [-0.1, 0.58]], RUST).poly([[0, 0.78], [0.11, 0.58], [0, 0.6]], Col.light(RUST, 0.4), 0.8);
        },
      },
      armL: { paint: sleeve }, armR: { paint: sleeve }, foreL: { paint: cuff }, foreR: { paint: cuff }, handL: { paint: mitt }, handR: { paint: mitt },
      legL: { shape: S.limb(0.74, 0.58, 0.52), paint: skirt }, legR: { shape: S.limb(0.74, 0.58, 0.52), paint: skirt },
      shinL: { paint: boot }, shinR: { paint: boot }, footL: { paint: sole }, footR: { paint: sole },
    },
    extras: [
      // the beard: pinned just under the mouth so it stays on the face, swinging a little a beat behind him
      { name: 'beard', parent: 'head', at: [0, 0.3], z: 2.3, stiff: 2.6, damp: 0.3, lag: 0.7, limits: [-7, 7], brad: { r: 0.04, color: '#8d7a4a' },
        shape: [[0, -0.72], [0.26, -0.6], [0.5, -0.22], [0.6, 0.18], [0.4, 0.03], [0.2, -0.02], [0, 0.01], [-0.2, -0.02], [-0.4, 0.03], [-0.6, 0.18], [-0.5, -0.22], [-0.26, -0.6]],
        paint: (p) => p.fill(CREAM).facets({ strength: 0.4, chips: 3 }).stripes({ angle: 90, w: 0.035, gap: 0.15, c: Col.dark(CREAM, 0.4), a: 0.55 }) },
      // the sou'wester: a low crown and a brim that droops past the ears
      { name: 'hat', parent: 'head', at: [0, 1.08], z: 2.4, stiff: 3.2, damp: 0.42, lag: 0.3, brad: false,
        shape: [[-0.92, -0.2], [-0.62, 0.03], [-0.44, 0.1], [-0.38, 0.42], [-0.17, 0.6], [0.17, 0.6], [0.38, 0.42], [0.44, 0.1], [0.62, 0.03], [0.92, -0.2], [0.5, -0.1], [0, -0.04], [-0.5, -0.1]],
        paint: (p) => p.fill(OCHRE).facets({ strength: 0.5 }).band(0.08, 0.2, RUST).line([[-0.92, -0.2], [-0.5, -0.1], [0, -0.04], [0.5, -0.1], [0.92, -0.2]], 0.05, Col.dark(OCHRE, 0.5), 0.8) },
    ],
  });
}

function whale(K) {
  const { S, Col } = K, BELLY = '#d6d0b4', W2 = Col.dark(WHALE, 0.3);
  const grooves = (p) => p.stripes({ angle: 8, w: 0.05, gap: 0.17, c: W2, a: 0.6 });
  const belly = [[-1.9, 0.1], [-0.9, -0.4], [0.3, -0.55], [0.7, -0.5], [0.85, 0.05], [0.3, 0.32], [-0.9, 0.36]];
  const hide = (p) => p.fill(WHALE).facets({ strength: 0.36, chips: 3 });
  return {
    name: 'hush', scale: 1.15, faces: 'right', walk: 'float', speed: 2.0, brad: { r: 0.07, color: '#9a8f76' },
    parts: [
      { name: 'body', z: 0, brad: false, string: [1.5, 2.08],
        shape: [[-2.5, 0.75], [-1.9, 0.1], [-0.9, -0.4], [0.3, -0.55], [0.7, -0.5], [0.85, 0.05], [2.75, 0.42], [2.95, 1.0], [2.8, 1.6], [2.2, 2.0], [0.9, 2.15], [-0.6, 1.95], [-1.8, 1.45]],
        paint: (p) => {
          hide(p); p.poly(belly, BELLY); p.clip(belly, () => grooves(p));
          p.poly([[-2.5, 0.75], [-1.8, 1.45], [-0.6, 1.95], [0.9, 2.15], [0.6, 1.8], [-0.7, 1.55], [-1.7, 1.1]], W2, 0.55);       // the dark back
          p.line([[2.75, 0.42], [0.85, 0.05], [0.62, 0.3]], 0.06, INK, 0.85);                                              // the mouth line and its corner
          for (const [x, y, r] of [[2.3, 1.62, 0.09], [2.52, 1.4, 0.06], [2.08, 1.78, 0.055], [1.3, 1.9, 0.05]]) p.circle(x, y, r, BELLY, 0.9);   // barnacles
          p.ellipse(1.75, 2.02, 0.16, 0.05, INK, 0.7);                                                                     // the blowhole
        } },
      { name: 'jaw', parent: 'body', at: [0.8, 0.05], z: -0.5, stiff: 4, damp: 0.5, lag: 0.05, limits: [-24, 2], brad: false,
        shape: [[-0.45, 0.0], [0.0, 0.03], [1.95, 0.4], [2.05, 0.2], [1.6, -0.3], [0.7, -0.62], [-0.4, -0.6]],
        paint: (p) => { p.fill(BELLY).facets({ strength: 0.3 }); grooves(p); } },
      { name: 'eye', parent: 'body', at: [1.85, 0.98], z: 0.5, stiff: 9, damp: 0.7, lag: 0, brad: false, edge: 'none', thick: 0.03, expressions: ['neutral', 'happy', 'worried'],
        shape: S.ngon(12, 0.36),
        paint: (p, mood) => {
          p.fill(W2);
          if (mood === 'happy') p.ellipse(0, 0, 0.25, 0.15, CREAM).arc(0, -0.1, 0.2, 25, 155, 0.09, INK).line([[-0.3, 0.26], [0.12, 0.34]], 0.06, INK, 0.7);
          else if (mood === 'worried') p.eye(0, 0, 0.21, { shape: 'round', white: CREAM, iris: INK, look: [-0.5, -0.6] }).line([[-0.32, 0.2], [0.14, 0.36]], 0.07, INK, 0.85);
          else p.eye(0, 0, 0.21, { shape: 'round', white: CREAM, iris: INK, look: [0.4, 0.1] });
        } },
      // kit quirk: face('left') turns the board over, so layers reverse; the far face needs its own eye
      { name: 'eyeB', parent: 'body', at: [1.85, 0.98], z: -0.5, stiff: 9, damp: 0.7, lag: 0, brad: false, edge: 'none', thick: 0.03, expressions: ['neutral', 'happy', 'worried'],
        shape: S.ngon(12, 0.36),
        paint: (p, mood) => {
          p.fill(W2);
          if (mood === 'happy') p.ellipse(0, 0, 0.25, 0.15, CREAM).arc(0, -0.1, 0.2, 25, 155, 0.09, INK).line([[-0.3, 0.26], [0.12, 0.34]], 0.06, INK, 0.7);
          else if (mood === 'worried') p.eye(0, 0, 0.21, { shape: 'round', white: CREAM, iris: INK, look: [-0.5, -0.6] }).line([[-0.32, 0.2], [0.14, 0.36]], 0.07, INK, 0.85);
          else p.eye(0, 0, 0.21, { shape: 'round', white: CREAM, iris: INK, look: [0.4, 0.1] });
        } },
      { name: 'tail1', parent: 'body', at: [-2.3, 0.85], z: -1, stiff: 1.8, damp: 0.25, lag: 1.0, string: [-1.1, 0.3],
        shape: [[0.5, 0.6], [0.55, -0.5], [-0.6, -0.28], [-1.5, -0.12], [-1.55, 0.3], [-0.6, 0.55]],
        paint: (p) => hide(p).stripes({ angle: 90, w: 0.08, gap: 0.3, c: W2, a: 0.6 }) },
      { name: 'tail2', parent: 'tail1', at: [-1.4, 0.1], z: -1.5, stiff: 1.5, damp: 0.18, lag: 1.3,
        shape: [[0.25, 0.2], [-0.45, 0.3], [-1.35, 1.05], [-1.0, 0.0], [-1.35, -1.05], [-0.45, -0.3], [0.25, -0.2]],
        paint: (p) => hide(p).rays({ x: 0.2, y: 0, n: 16, c: W2, a: 0.6 }) },
      { name: 'dorsal', parent: 'body', at: [0.9, 2.04], z: -0.3, stiff: 5, damp: 0.5, lag: 0.1, brad: false,
        shape: [[-0.5, -0.1], [0.45, -0.1], [0.25, 0.3], [-0.1, 0.62], [-0.6, 0.8], [-0.4, 0.4]],
        paint: (p) => p.fill(W2).facets({ strength: 0.4 }) },
      { name: 'fin', parent: 'body', at: [0.1, 0.0], z: 1.2, stiff: 1.6, damp: 0.2, lag: 1.2,
        shape: [[-0.25, 0.2], [0.3, 0.15], [0.25, -0.45], [-0.35, -1.2], [-0.8, -1.25], [-0.55, -0.45]],
        paint: (p) => p.fill(W2).facets({ strength: 0.4 }).stripes({ angle: 60, w: 0.05, gap: 0.2, c: WHALE, a: 0.6 }) },
    ],
  };
}
const swim = (t) => ({ tail1: 9 * Math.sin(t * 1.9), tail2: 16 * Math.sin(t * 1.9 - 0.9), fin: 9 * Math.sin(t * 1.3), _y: 0.1 * Math.sin(t * 1.1), _tilt: 1.6 * Math.sin(t * 0.8) });

// the hand lantern: unlit frame, glowing glass. Hangs from its ring at (0,0).
function lanternPiece(K, k = 1) {
  const { S } = K;
  return K.piece({ glow: true, edge: 'dark', thick: 0.06, seed: 31,
    shape: S.scale([[-0.07, 0.0], [0.07, 0.0], [0.09, -0.12], [0.2, -0.2], [0.2, -0.64], [0.13, -0.7], [-0.13, -0.7], [-0.2, -0.64], [-0.2, -0.2], [-0.09, -0.12]], k),
    paint: (p) => p.fill('#2a2a30').poly(S.scale([[-0.13, -0.26], [0.13, -0.26], [0.13, -0.6], [-0.13, -0.6]], k), LAMP).poly(S.scale([[-0.05, -0.56], [0.05, -0.56], [0, -0.36]], k), '#e9a04e').line(S.scale([[0, -0.26], [0, -0.6]], k), 0.03 * k, '#2a2a30', 0.6) });
}

// ------------------------------------------------------------------ Gull Rock (shared by the three acts)
// Depth plan, back to front. The sea place stands wave boards at z -6, -3.8, -1.6 and 1.9; the story goes between.
//   -7 sun | -6 waves | -5.2 far boat | -4.9 lighthouse on its island | -3.8 waves | -2.8 whale | -2.2 boat |
//   -1.6 waves | -0.5 rim of the keeper's rock | 0.4 keeper | 1.2 pots | 1.9 waves at the lip
const LX = -3.6, LZ = -4.9, LY = 1.3, LS = 1.2, LAMPY = LY + 4.63 * LS;   // the lighthouse and the centre of its lamp room
const TONES = {
  evening: { sky: ['#7fa69a', '#1c4654'], far: TEAL, mid: SEA, near: '#1f4553', accent: FOAM, glow: '#d99a78' },
  storm: { sky: ['#1f4853', '#0b1a29'], far: '#2a5868', mid: '#1b4050', near: '#12303f', accent: '#9fc4c0', glow: '#5f8f98' },
  dawn: { sky: ['#e9c9a6', '#7fa7a8'], far: '#6f9f9c', mid: '#4b7f84', near: '#2f5d68', accent: '#eef0dc', glow: '#f6e2bd' },
};

function gullRock(K, cast, { time = 'evening', lampLit = true } = {}) {
  const { S, Col, flat, stage, W } = K, hz = K.horizon, storm = time === 'storm', dawn = time === 'dawn', t = TONES[time];
  const tone = (c) => (storm ? Col.mix(c, '#0c1c2c', 0.42) : dawn ? Col.mix(c, '#b9cfc4', 0.2) : c);

  // 1 the place: sky, four rocking wave boards, rocks at the sides, clouds crossing on strings
  const sea = K.place('sea', { night: storm, tone: t, clouds: !storm, wings: W > 13, seed: 4 });
  const rows = sea.rows;
  // the lip board would hide the keeper's boots, so it is slid right to start at the corner of his rock
  rows[3].home.x = (W + 16) / 2 + 1.5; rows[3].rock.x = 0.45;
  if (storm) {
    for (const r of rows) { r.rock.x *= 1.5; r.rock.y *= 1.8; r.rock.period *= 0.6; }
    K.ambient('rain', { color: '#a9c8c8' });
    // the place's night sky is clear and starry; a storm wants cloud and rain painted on the cloth
    K.backcloth((p) => {
      p.gradient(t.sky[0], t.sky[1], 90).mottle({ c: ['#2f6470', '#081420'], size: 1.6, a: 0.3 });
      for (const [fx, y, fw, h, s] of [[-0.3, 9.4, 0.7, 2.6, 3], [0.28, 8.2, 0.75, 2.4, 5], [0, 11, 1, 3, 7]]) p.poly(S.move(S.scale(S.cloud(W * fw + 4, h, s, 5), 1, -1), W * fx, y + 2), '#0a1622', 0.55);
      p.glow(2.5, hz + 1.4, 6, '#3d7480', 0.4).stripes({ angle: 68, w: 0.04, gap: 0.55, c: '#7fb0b4', a: 0.16 });
    });
  }
  // the boards again: the place's sea, plus the keeper's rock painted along the front left
  const rockShape = [[-W, -9], [1.9, -9], [2.3, 0.8], [1.8, 1.9], [2.0, 2.9], [1.5, 3.62], [-W, 3.62]];
  K.floor((p) => {
    p.gradient(Col.dark(t.near, 0.45), t.mid, 90).stripes({ w: 0.08, gap: 0.42, c: t.accent, a: 0.12 }).stripes({ angle: 3, w: 0.05, gap: 0.7, c: t.near, a: 0.4 });
    p.poly(rockShape, tone(ROCK)).clip(rockShape, () => p.mottle({ c: [tone('#6a6468'), tone('#2e3038')], size: 0.9, a: 0.4 }).stripes({ angle: 12, w: 0.05, gap: 0.5, c: INK, a: 0.25 }));
  });

  // 2 far: the sun, half behind the farthest board
  const sunC = dawn ? '#f1dcaa' : '#d99a78';
  const sun = flat({ name: 'sun', z: -7.0, x: Math.min(6.2, W / 2 - 2.3), y: storm ? -5 : dawn ? 1.0 : 1.9, glow: true, edge: 'none', haze: false, shape: S.ngon(18, 1.2), paint: (p) => p.fill(sunC).plane(0, 0, 135, Col.light(sunC, 0.4), 0.6) });
  const sunGlow = K.glow({ z: -6.9, x: sun.home.x, y: sun.home.y, r: 3.6, color: sunC, opacity: storm ? 0 : 0.3 });
  sun.go = (y, secs) => { sun.to({ y }, secs); sunGlow.to({ y }, secs); };

  // 3 the island and the lighthouse, between the first and second boards
  flat({ name: 'island', z: LZ + 0.12, x: LX, y: 0, ppu: 64, shape: [[-W - 4, -1.5], [3.3, -1.5], [3.1, 0.3], [2.4, 0.95], [1.6, 1.15], [1.0, 1.6], [0.2, 1.75], [-0.8, 1.6], [-1.5, 1.95], [-2.6, 1.7], [-4.4, 1.85], [-W - 4, 1.5]],
    paint: (p) => p.fill(tone(ROCK)).facets({ strength: 0.34, chips: 4 }).stripes({ angle: -14, w: 0.05, gap: 0.34, c: INK, a: 0.3 }) });
  const tower = [[-1.0, -0.6], [1.0, -0.6], [0.66, 4.0], [-0.66, 4.0]];
  flat({ name: 'lighthouse', z: LZ, x: LX, y: LY, scale: LS, haze: 0.14,
    shape: [[-1.0, -0.6], [1.0, -0.6], [0.66, 4.0], [0.92, 4.0], [0.92, 4.22], [0.5, 4.22], [0.5, 5.05], [0.7, 5.05], [0.12, 5.75], [0.12, 6.0], [-0.12, 6.0], [-0.12, 5.75], [-0.7, 5.05], [-0.5, 5.05], [-0.5, 4.22], [-0.92, 4.22], [-0.92, 4.0], [-0.66, 4.0]],
    paint: (p) => {
      p.fill(CREAM); p.clip(tower, () => p.stripes({ angle: 16, w: 0.62, gap: 0.66, c: RUST, a: 0.95 })); p.facets({ strength: 0.3, axis: 'v' });
      p.rect(-0.95, 3.98, 1.9, 0.26, SLATE).rect(-0.5, 4.22, 1.0, 0.83, '#1d2c38').rect(-0.4, 4.3, 0.8, 0.68, '#2f4c58');
      for (const x of [-0.14, 0.14]) p.line([[x, 4.3], [x, 4.98]], 0.04, '#1d2c38');
      p.poly([[-0.7, 5.05], [0.7, 5.05], [0.12, 5.75], [0.12, 6.0], [-0.12, 6.0], [-0.12, 5.75]], Col.dark(RUST, 0.35));
      p.poly([[-0.24, -0.6], [0.24, -0.6], [0.24, 0.5], [0, 0.72], [-0.24, 0.5]], SLATE).rect(-0.12, 1.9, 0.24, 0.36, SLATE).rect(-0.1, 3.0, 0.2, 0.3, SLATE);
    } });
  // the lamp: lit glass, bloom and beam are separate so the storm can put them out
  const lit = flat({ name: 'lampLit', z: LZ + 0.05, x: LX, y: LAMPY, glow: true, edge: 'none', shape: S.rect(0.8 * LS, 0.68 * LS), paint: (p) => { p.fill(LAMP).circle(0, 0, 0.2, '#fff3c8'); for (const x of [-0.16, 0.16]) p.line([[x, -0.5], [x, 0.5]], 0.045, '#1d2c38'); } });
  const bloom = K.glow({ z: LZ + 0.1, x: LX, y: LAMPY, r: 2.8, color: LAMP, opacity: storm ? 0.6 : dawn ? 0.34 : 0.5 });
  const beam = flat({ name: 'beam', z: LZ + 0.08, x: LX, y: LAMPY, glow: true, edge: 'none', bevel: 0, grain: 0, haze: false, ppu: 40, shape: [[0, 0.14], [6.6, 1.0], [6.6, -1.0], [0, -0.14]], paint: (p) => p.gradient(LAMP, '#2a2410', 0) });
  // kit gap: pieces have no opacity / additive option, so the beam's material is set by hand (2 = additive)
  for (const m of beam.mesh.material) { m.transparent = true; m.opacity = storm ? 0.42 : dawn ? 0.2 : 0.3; m.depthWrite = false; m.blending = 2; }
  beam.mesh.material[1].opacity = 0; beam.mesh.renderOrder = 4;
  stage.tick((dt, tt) => { beam.mesh.rotation.y = tt * 0.75 + 0.5; });   // the beam turns about the lamp, edge-on twice a turn
  const lamp = { on: () => { lit.show(); bloom.show(); beam.show(); }, off: () => { lit.hide(); bloom.hide(); beam.hide(); } };
  if (!lampLit) lamp.off();

  // 4 the boat: one cut, used far out (I, II) and near (II, III), each riding its own gap between boards
  const boatCut = (o) => flat({ haze: 0.1, ...o,
    shape: [[-1.0, -0.5], [0.95, -0.5], [1.5, 0.42], [0.62, 0.34], [0.62, 0.95], [0.16, 0.95], [0.16, 2.7], [0.04, 2.7], [-1.1, 0.62], [-0.06, 0.62], [-0.06, 0.36], [-1.35, 0.44]],
    paint: (p) => {
      p.fill(UMBER).facets({ strength: 0.35 }).band(0.16, 0.28, CREAM, 0.9);
      const sail = [[0.04, 2.7], [-1.1, 0.62], [0.04, 0.62]];
      p.poly(sail, CREAM).clip(sail, () => p.stripes({ w: 0.16, gap: 0.3, c: RUST, a: 0.85 }).plane(-0.3, 1.3, 135, '#fff3d4', 0.3));
      p.rect(0.16, 0.36, 0.46, 0.59, RUST).rect(0.27, 0.56, 0.24, 0.24, LAMP).rect(0.04, 0.62, 0.12, 2.1, INK);
    } });
  const k = storm ? 2 : 1;
  const farBoat = boatCut({ name: 'farBoat', z: -5.2, x: storm ? 3.0 : 2.9, y: 1.0, scale: 0.8, haze: 0.3, out: storm || dawn, enter: 'slide-right', rock: { x: -0.3 * k, y: 0.14 * k, rot: 3.5 * k, period: 3.2 / (storm ? 1.6 : 1), phase: 1.2 } });
  const boat = boatCut({ name: 'boat', z: -2.2, x: 0.2, y: 0.95, out: !dawn, enter: 'slide-right', rock: { x: 0.3 * k, y: 0.14 * k, rot: 3 * k, period: 3.0 / (storm ? 1.6 : 1), phase: 0.4 } });

  // 5 hung: gulls crossing on their track; storm clouds waiting in the flies (already down in II)
  const gulls = [], dark = [];
  if (!storm) {
    const bird = [[0, 0.02], [0.25, 0.12], [0.7, 0.36], [1.05, 0.2], [0.72, 0.2], [0.3, -0.06], [0, -0.16], [-0.3, -0.06], [-0.72, 0.2], [-1.05, 0.2], [-0.7, 0.36], [-0.25, 0.12]];
    for (const [x, y, z, sc, v] of [[0.6, 6.6, -3.2, 0.62, 0.45], [2.6, 7.6, -4.4, 0.5, -0.3]]) gulls.push(flat({ name: 'gull' + z, x, y, z, scale: sc, hang: [[0, 0.1]], drift: { speed: v }, bob: { amp: 0.14, period: 2.2 }, shape: bird, paint: (p) => p.fill(CREAM).facets({ strength: 0.4 }).vband(-1.1, -0.66, SLATE).vband(0.66, 1.1, SLATE) }));
  }
  for (const [fx, y, z, fw, h, s] of [[-0.3, 8.5, -5.6, 0.66, 1.9, 4], [0.3, 8.7, -4.3, 0.7, 2.1, 6], [0.12, 9.4, -2.0, 0.56, 1.7, 9]]) {
    const c = Col.mix('#243646', '#0d1a26', (s % 3) * 0.3), w = W * fw + 1.5;
    dark.push(flat({ name: 'storm' + s, x: W * fx, y, z, hang: [[-w * 0.3, 0], [w * 0.3, 0]], out: !storm, haze: 0.1, sway: { amp: 0.3, period: 5 + s * 0.2 }, ppu: 64, shape: S.scale(S.cloud(w, h, s, Math.max(3, Math.round(w / 2.9))), 1, -1), paint: (p) => p.fill(c).facets({ strength: 0.3, axis: 'h' }).stripes({ angle: 68, w: 0.06, gap: 0.34, c: '#5f8a94', a: 0.25 }) }));
  }

  // 6 near: the back rim of the keeper's rock and his pots
  flat({ name: 'rim', z: -0.5, y: -0.1, haze: false, ppu: 64, shape: [[-W, -0.6], [1.75, -0.6], [1.55, -0.1], [0.9, 0.22], [0.1, 0.3], [-0.9, 0.22], [-2.2, 0.44], [-3.6, 0.3], [-5, 0.52], [-W, 0.4]], paint: (p) => p.fill(tone(ROCK)).facets({ strength: 0.34, chips: 4, axis: 'h' }).stripes({ angle: 10, w: 0.04, gap: 0.3, c: INK, a: 0.3 }) });
  flat({ name: 'pot', z: 1.15, x: -3.9, y: 0, haze: false, shape: [[-0.8, 0], [0.62, 0], [0.62, 0.66], [0.46, 0.82], [-0.64, 0.82], [-0.8, 0.66]], paint: (p) => p.fill(tone(UMBER)).facets({ strength: 0.3 }).checker({ size: 0.2, c: INK, a: 0.4 }).band(0.66, 0.74, tone(CREAM), 0.8) });
  flat({ name: 'buoy', z: 1.25, x: -3.1, y: 0, rot: -14, haze: false, shape: [[-0.3, 0], [0.3, 0], [0.4, 0.42], [0.22, 0.78], [0.06, 0.84], [0.06, 1.1], [-0.06, 1.1], [-0.06, 0.84], [-0.22, 0.78], [-0.4, 0.42]], paint: (p) => p.fill(tone(RUST)).facets({ strength: 0.45 }).band(0.3, 0.5, tone(CREAM)) });

  flat({ name: 'corner', z: 2.05, x: 1.6, y: -0.3, haze: false, edge: 'none', shape: [[-1.6, -0.9], [1.7, -0.9], [1.5, 0.1], [0.9, 0.55], [0.3, 0.45], [-0.1, 1.05], [-0.7, 1.2], [-1.1, 0.7], [-1.6, 0.5]], paint: (p) => p.fill('#141d26').facets({ strength: 0.3, chips: 3 }).stripes({ angle: 20, w: 0.04, gap: 0.3, c: INK, a: 0.4 }) });

  // 7 effects: the lightning, and the whale's fountain (it rises behind her head)
  const bolt = flat({ name: 'bolt', z: -6.6, x: 1.0, y: 2.6, glow: true, edge: 'none', haze: false, shape: [[0.5, 5.6], [0.9, 5.6], [0.3, 3.5], [0.8, 3.6], [-0.1, 1.5], [0.35, 1.6], [-0.5, 0], [-0.25, 2.0], [-0.7, 1.9], [-0.05, 3.9], [-0.5, 3.8]], paint: (p) => p.fill('#eef3da') }).hide();
  const spout = flat({ name: 'spout', z: WZ - 0.06, x: WX - 2.0, y: 2.9, out: true, enter: 'rise', haze: false, sway: { amp: 1.2, period: 2.6 }, shape: S.sym([[0, -1.2], [0.16, -1.2], [0.18, 1.5], [0.7, 1.45], [1.15, 1.0], [1.3, 0.5], [1.5, 1.1], [1.2, 1.8], [0.6, 2.3], [0.25, 2.45], [0, 2.75]]), paint: (p) => p.fill('#d9e6d6').facets({ strength: 0.3, axis: 'v' }).stripes({ angle: 90, w: 0.05, gap: 0.2, c: TEAL, a: 0.45 }) });

  // 8 the hand lantern: one cut for the keeper's fist, one for the whale's fin; whoever has it, it hangs plumb
  const { keeper: kp, whale: wh } = cast, lk = lanternPiece(K, 1), lw = lanternPiece(K, 1.2), HOOK = [-0.56, 0.74];
  const lglow = K.glow({ z: 0.7, x: 0, y: -8, r: 1.5, color: LAMP, opacity: storm ? 0.6 : 0.4 });
  const lantern = { with: null,
    toKeeper() { wh.drop(lw); kp.hold(lk, 'handR', [0, -0.26]); this.with = kp; },
    toWhale() { kp.drop(lk); wh.hold(lw, 'dorsal', HOOK, { z: 1.4 }); this.with = wh; } };
  stage.tick(() => {
    const sum = (pup, names) => names.reduce((a, n) => a + pup.parts[n].a, pup.swing.a + (pup._tilt || 0));
    lk.rotation.z = -sum(kp, ['body', 'armR', 'foreR', 'handR']) * DEG; lw.rotation.z = -sum(wh, ['body', 'dorsal']) * DEG;
    const h = lantern.with;
    if (!h || !h.root.visible) { lglow.home.y = -8; return; }
    const v = h === kp ? kp.point('handR', [0, -0.26]) : wh.point('dorsal', HOOK);
    lglow.home.x = v.x; lglow.home.z = h.z + 0.3; lglow.home.y = v.y - 0.55 - stage.floorY(lglow.home.z);
  });

  return { rows, sea, sun, lamp, boat, farBoat, gulls, dark, bolt, spout, lantern };
}

const KZ = 0.4;                                         // the keeper's lane
const WZ = -2.8, WX = 3.6, UP = -0.7, LOW = -1.5, DOWN = -4.8;   // the whale's lane, her mark, and her heights in the water
const carry = { armR: 20, foreR: 42 };                  // the lantern arm, at rest

// ------------------------------------------------------------------ the play
export default {
  title: 'The Keeper and the Whale', kicker: 'A puppet play in three acts', byline: 'for one keeper, one whale and a very small lantern',
  endNote: 'Gull Rock, lit nightly',
  theme: { base: 'abyss', moods: {
    evening: { amb: ['#b9907a', 1.05], key: ['#ffd2a0', 2.4], foot: 0.7, halo: ['#ffb87a', 0.32], vig: 0.6 },
    brewing: { amb: ['#5f6f86', 0.95], key: ['#b9c6d8', 1.7], foot: 0.4, halo: ['#8fb0c0', 0.2], vig: 0.72 },
    gale: { amb: ['#4a6890', 1.2], key: ['#b4cce6', 2.1], foot: 0.25, halo: ['#6fa0b8', 0.2], vig: 0.78 },
    morning: { amb: ['#e8bfae', 1.15], key: ['#ffe0c4', 2.4], foot: 0.5, halo: ['#ffd9b0', 0.4], vig: 0.5 },
  } },
  stage: { w: 'auto', h: 10, frame: 'open' }, curtain: 'sides', seed: 11,
  cast: (K) => ({ keeper: K.puppet(keeper(K)), whale: K.puppet(whale(K)) }),
  acts: [
    {
      name: 'Act I · The Lamp on Gull Rock', mood: 'evening', music: { mode: 'lydian', bpm: 72, feel: 'arp' },
      set: (K, cast) => gullRock(K, cast, { time: 'evening' }),
      beats: [
        { text: 'Every night, the lamp on Gull Rock kept the boats off the stones.', do: ({ stage }) => stage.spot(-2, 6, 0) },
        { text: 'Its keeper was old Tobias Brine, who had lit it nine thousand times and never once been late.',
          do: ({ keeper, lantern, stage, at }) => { lantern.toKeeper(); keeper.pose(carry); const t = keeper.enter('left', -1.9, { z: KZ, speed: 2.4 }); stage.spot(-1, 5); at(t, () => { keeper.express('happy'); keeper.act('wave', { side: 'L', dur: 2.2 }); }); } },
        { text: 'Each dusk a whale came by to watch the light turn. He called her Hush, because she never said a word.', hold: 6.5,
          do: ({ keeper, whale, stage, sound, at }) => {
            whale.place(WX, DOWN, WZ).face('left').loop(swim); whale.moveTo(WX, { y: UP, speed: 2.6, face: false }); sound.splash(); stage.spot(1, 4.5);
            at(1.5, () => { whale.express('happy'); keeper.express('joy'); keeper.act('point', { side: 'R', up: 34, dur: 3 }); });
          } },
        { text: 'Then the sky came in low and black, and the sea forgot its manners.', hold: 6,
          do: ({ keeper, whale, dark, sea, gulls, sun, rows, stage, sound, at }) => {
            stage.mood('brewing', 3); sun.go(-2, 3); sea.clouds.forEach((c, i) => c.out(i * 0.3)); gulls.forEach((g, i) => g.out(i * 0.2));
            dark.forEach((c, i) => at(0.3 + i * 0.35, () => c.in()));
            const r0 = rows.map((r) => ({ ...r.rock }));
            stage.tween(3, (u) => rows.forEach((r, i) => { r.rock.x = r0[i].x * (1 + 0.5 * u); r.rock.y = r0[i].y * (1 + 0.8 * u); }));   // the sea gets up
            keeper.express('worried'); keeper.act('think', { dur: 3.5 });
            at(0.8, () => { whale.express('worried'); whale.moveTo(WX, { y: LOW, speed: 0.8, face: false }); });
            at(2.4, () => { sound.thunder(); stage.shake(0.1, 0.5); });
          } },
      ],
    },
    {
      name: 'Act II · The Night the Lamp Went Out', mood: 'gale', music: { mode: 'phrygian', bpm: 84, feel: 'drone' },
      set: (K, cast) => gullRock(K, cast, { time: 'storm' }),
      beats: [
        { text: 'The storm hit like a shoulder. One flash, and the lamp went out, and every match on Gull Rock was soaked.', hold: 7,
          do: ({ keeper, lantern, lamp, bolt, stage, sound, at }) => {
            lantern.toKeeper(); keeper.place(-1.9, 0, KZ).pose(carry).express('worried'); stage.spot(-2, 6, 0);
            at(0.5, () => { bolt.show(); stage.mood({ key: ['#ffffff', 5] }, 0.05); sound.thunder(); stage.shake(0.3, 0.6); keeper.express('scared'); keeper.act('startle'); });
            at(0.62, () => stage.mood('gale', 0.4));
            at(0.8, () => { bolt.hide(); lamp.off(); });
            at(1.5, () => keeper.loop('tremble'));
          } },
        { text: 'Out in the dark a fishing boat was running for home, straight at the stones.',
          do: ({ keeper, farBoat, stage, sound, at }) => { farBoat.in(); sound.creak(); stage.spot(3, 4.5, 1.5); keeper.loop(null).pose(carry); at(1.3, () => { keeper.express('surprised'); keeper.act('point', { side: 'R', up: 8, dur: 3 }); }); } },
        { text: 'Tobias held his lantern as high as an old arm goes. It was a very small light for a very large night.', hold: 7,
          do: ({ keeper, stage, at }) => { keeper.express('worried').pose({ armR: 152, foreR: 14, head: -7, armL: -14 }); stage.spot(-0.5, 6, 1.2); stage.view({ zoom: 1.2, x: 0, y: 5 }); at(3, () => { keeper.express('sad'); keeper.set({ armR: 124, foreR: 30, head: 10 }); }); } },
        { text: 'Then the sea beside the rock stood up, and it had an eye in it.', hold: 6,
          do: ({ keeper, whale, stage, sound, at }) => {
            stage.view(); keeper.pose(carry); whale.place(WX, DOWN, WZ).face('left').loop(swim); whale.moveTo(WX, { y: UP + 0.3, speed: 2.4, face: false }); sound.splash(); stage.shake(0.12, 0.5); stage.spot(1.5, 4.5);
            at(1.2, () => { keeper.express('surprised'); keeper.act('startle'); });
          } },
        { text: 'He hung the lantern on her fin, and Hush carried it out through the waves like a low, slow star.', hold: 8,
          do: ({ keeper, whale, lantern, farBoat, stage, sound, at }) => {
            const t = keeper.moveTo(-0.5, { speed: 2.2 }); whale.moveTo(WX, { y: UP, speed: 1, face: false });
            at(t - 0.2, () => keeper.act('point', { side: 'R', up: -4, dur: 1.5 }));
            at(t + 0.7, () => { lantern.toWhale(); sound.clack(); keeper.pose().express('happy'); whale.express('happy'); });
            at(t + 1.8, () => { whale.moveTo(WX + 1.6, { y: UP - 0.2, speed: 1.1 }); stage.spot(3.5, 4.5, 3); keeper.act('wave', { side: 'R', dur: 2.6 }); });
            at(t + 3.4, () => farBoat.out());
          } },
        { text: 'The boat turned to follow the little light, and the little light led it home around the stones.', hold: 7.5,
          do: ({ keeper, whale, boat, stage, sound, at }) => {
            whale.moveTo(WX, { y: UP - 0.3, speed: 0.9 }); boat.in(0.8); const t = keeper.moveTo(-2.1, { speed: 2.4 }); stage.spot(2, 4.5, 4); stage.mood({ halo: ['#e9c890', 0.3], amb: ['#56749a', 1.25] }, 4);
            at(1.2, () => sound.bell(64));
            at(Math.max(2.2, t), () => { keeper.express('joy'); keeper.act('cheer', { dur: 2.4 }); });
          } },
      ],
    },
    {
      name: 'Act III · Morning on Gull Rock', mood: 'morning', music: { mode: 'lydian', bpm: 76, feel: 'arp' },
      set: (K, cast) => gullRock(K, cast, { time: 'dawn', lampLit: false }),
      beats: [
        { text: 'By morning the sea had found its manners, and Tobias his matches.', hold: 7,
          do: ({ keeper, lamp, sun, stage, sound, at }) => {
            keeper.place(-1.9, 0, KZ).express('neutral'); sun.go(3.6, 6); stage.spot(-2, 6, 0);
            at(0.8, () => keeper.act('point', { side: 'L', up: 46, dur: 2.6 }));
            at(1.8, () => { lamp.on(); sound.chime(4, 72); keeper.express('happy'); });
          } },
        { text: 'The light went round again. And Hush, who never said a word, sent up a tall white fountain to say good morning for her.', hold: 9,
          do: ({ keeper, whale, lantern, spout, stage, sound, at }) => {
            lantern.toWhale(); whale.place(WX, DOWN, WZ).face('left').loop(swim).express('happy'); whale.moveTo(WX, { y: UP, speed: 2.6, face: false }); sound.splash(); stage.spot(1, 5, 2);
            at(1.0, () => { keeper.express('surprised'); });
            at(1.7, () => { spout.in(); sound.whoosh(1.2); sound.chime(5, 76); });
            at(2.2, () => { keeper.express('joy'); keeper.act('wave', { side: 'R', dur: 4 }); stage.view({ zoom: 1.08, x: 0.6, y: 4.8 }); });
          } },
      ],
    },
  ],
};
