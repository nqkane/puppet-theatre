# Kit API

Everything in `assets/lib/`. A show file needs no imports: `cast(K)` and `set(K)` receive the kit as `K`, and a
beat's `do(ctx)` receives the cast, the set's handles and the stage.

Contents: 1 the show object · 2 outlines `S` · 3 the painter · 4 `piece` · 5 puppets · 6 the stage and flats ·
7 beats, time and sound · 8 `K` · 9 URL parameters and the capture hook

## 1. The show object

```js
export default {
  title: 'The Juggler and the Moon',   // on the closed curtain
  kicker: 'A puppet play in three acts', byline: 'for one juggler and a borrowed moon',
  endTitle: 'The End', endNote: 'optional line under it',
  theme: 'carnival',                   // a name | a theme object | { base: 'carnival', pal: {...}, grade: {...} }
  stage: { w: 9, h: 13, arch: 'round', wings: true, motes: true },   // all optional
  seed: 7,                             // changes every seeded choice in the theatre
  music: { bpm: 96, mode: 'dorian' },  // overrides the theme's tune; false = no music
  cast: (K) => ({ pim: K.puppet(spec) }),          // puppets live for the whole show
  acts: [{ name, mood, music, set: (K, cast) => handles, beats: [{ text, who, hold, do }] }],
};
```

- `set(K, cast)` builds the act's set and returns an object of handles (flats, values, functions). It runs again
  whenever the act is entered, including when the reader goes back.
- A beat: `text` (the caption), `who` (speaker label; the text is set in italics), `hold` (seconds before
  autoplay moves on; default = reading time), `do(ctx)`.
- `ctx` = every cast member by name + every set handle by name + `{ cast, set, stage, sound, K, at }`.
  `at(seconds, fn)` runs `fn` that long after the beat starts. If the reader skips, pending `at`s run at once.

## 2. Outlines: `S`

Arrays of `[x, y]`, units, y up. `(0,0)` is the pivot: the joint of a puppet part, the foot of a standing flat.

| Call | Gives |
|---|---|
| `S.rect(w, h, cx, cy)` · `S.chamfer(w, h, c, cx, cy)` | rectangle · with cut corners (`c` number or 4 values) |
| `S.ngon(n, r, rotDeg, cx, cy)` · `S.circle(r, cx, cy)` · `S.ellipse(rx, ry, cx, cy)` | polygons |
| `S.star(points, r1, r2, rotDeg, cx, cy)` · `S.gear(teeth, r1, r2)` · `S.heart(r)` | emblems |
| `S.limb(len, w0, w1)` | a limb hanging down from `(0,0)` to `(0,-len)` |
| `S.leaf(len, w)` | leaf / flame / feather pointing up from `(0,0)` |
| `S.blob(r, seed, n, jitter)` | a lumpy disc |
| `S.crescent(r, bite)` | a moon |
| `S.hill(w, h, seed, bumps, rough, base)` | ground row: flat base (extends to `base` below 0), lumpy top |
| `S.peaks(w, h, n, seed, base, lean)` | jagged row: mountains, grass, flames |
| `S.scallops(w, h, n, base, steps, sharp)` | row of arcs: clouds, shingles, a shell |
| `S.waves(w, h, n, base)` | curling wave crests |
| `S.cloud(w, h, seed, lobes)` | flat-bottomed cloud |
| `S.arch(w, h, kind)` | the stage opening shapes: round, pointed, square, scallop |
| `S.sym(half)` | mirror a right-hand half outline (bottom to top, x >= 0) into a symmetric shape |
| `S.move(p, dx, dy)` · `S.scale(p, sx, sy)` · `S.rot(p, deg)` · `S.mirror(p)` | transforms |
| `S.smooth(p, iters)` · `S.rough(p, amt, seed)` | soften corners · hand-cut wobble |
| `S.bbox(p)` · `S.area(p)` | measure |

## 3. The painter

`paint: (p, mood) => { ... }` draws inside the outline, in the outline's own coordinates. Calls chain. Order =
paint order. `mood` is the expression name when the part lists `expressions`, else `'neutral'`.

Geometry of the piece: `p.x0 p.x1 p.y0 p.y1 p.w p.h p.cx p.cy`, `p.at(fx, fy)` (fractions of the box).

| Base | |
|---|---|
| `p.fill(c)` | base colour (also the reference for `facets`) |
| `p.gradient(c0, c1, angle = 90, mid)` | 90 = bottom to top |
| `p.glow(x, y, r, c, a)` | soft painted light |
| `p.facets({ light, dark, strength = 0.5, chips = 2, axis = 'auto', seed })` | **the carved planes: call after `fill`** |
| `p.plane(x, y, normalDeg, c, a)` | one carved plane placed by hand |

| Marks | |
|---|---|
| `p.poly(pts, c, a)` · `p.rect(x, y, w, h, c, a)` · `p.circle(x, y, r, c, a)` · `p.ellipse(x, y, rx, ry, c, a, rot)` | fills |
| `p.line(pts, w, c, a)` · `p.ring(x, y, r, w, c, a)` · `p.arc(x, y, r, a0, a1, w, c, a)` | strokes (keep `w` >= 0.03) |
| `p.band(y0, y1, c, a)` · `p.vband(x0, x1, c, a)` | full-width / full-height bands |
| `p.star(x, y, r, c, { n, inner, rot, a })` | |
| `p.clip(pts, () => { ... })` | paint only inside a sub-region (a vest panel, a hat band) |

| Ornament | |
|---|---|
| `p.stripes({ w, gap, angle, c, a, offset })` | angle 0 = horizontal stripes, 90 = vertical |
| `p.diamonds({ size: [w, h], c, c2, a, angle, ox, oy })` | harlequin |
| `p.checker({ size, c, a, angle })` · `p.dots({ r, gap, c, a, stagger, angle })` | |
| `p.scales({ r, c, a, w, fill, up })` | feathers, fish, shingles |
| `p.zigzag({ y, h, period, c, a })` | a toothed hem or collar |
| `p.woodgrain({ c, a, angle, wobble, w, knots })` | |
| `p.rays({ x, y, n, c, a, r, start, sweep })` | sunburst |
| `p.rings({ x, y, r, n, c, a, w })` · `p.spiral({ x, y, r, turns, w, c, a, dir })` | |
| `p.mottle({ c: [..], size, a })` | blotchy painted cloth, for backcloths |
| `p.scatter(n, (x, y, i, R) => ..., margin)` | seeded positions for your own motif |
| `p.speckle(a)` | extra tooth (pieces get grain by themselves) |

| Faces | |
|---|---|
| `p.face(mood, { x, y, gap, r, mouthY, mouthW, ink, white, iris, lid, brow, side, blush, lineW })` | a whole expression: eyes, brows, mouth. `y` = eye line, `gap` = half the eye distance, `r` = eye size, `side: true` = one eye (profile) |
| `p.eye(x, y, r, { white, iris, lid, look, shape, ring, tilt })` | one eye, for creatures and fixed faces |
| `p.cheek(x, y, r, c, a)` | |

Moods: `neutral happy joy sad surprised scared angry worried sleepy asleep smug wink`. Your own:
`EXPRESSIONS.dizzy = { eyes: 'squint', brow: [0.3, 0.4], mouth: 'wavy' }` (eyes: open wide half squint closed
happy wink; mouth: smile grin frown flat smirk wavy o gasp grit; extras: `blush tear sweat look`).

Colour helpers `Col`: `mix(a, b, t)`, `light(c, t)`, `dark(c, t)` (toward warm cream / warm ink, never white or
black), `a(c, alpha)`, `hue(c, deg)`, `sat(c, k)`, `ramp(c)` -> `[dark, mid, light]`.

## 4. `piece(opts)` -> mesh

`shape`, `holes`, `paint`, `seed`, `thick` (0.07), `ppu` (150 texture px per unit; lower it for big quiet pieces),
`edge` (`'pale'` raw cut rim | `'dark'` inked | `'none'`; default from the theme), `edgeW`, `bevel` (0..1 lip),
`grain` (0..1), `glow` (unlit), `shadow` (false = casts none). You rarely call it yourself: `K.flat` and puppet
parts take the same options.

## 5. Puppets

`K.puppet(spec)` builds a puppet and adds it to the theatre (hidden until placed).

**`K.humanoid(o)` -> spec** with the standard skeleton, so the gesture library works:
`body` (root) · `head` · `armL foreL handL` · `armR foreR handR` · `legL shinL footL` · `legR shinR footR`.

```js
K.humanoid({
  name: 'pim', h: 6.2, faces: 'front', walk: 'walk',
  build: { head: 1.3, torso: 1.35, shoulder: 1.15, hip: 0.62, arm: 0.34, leg: 0.4, upper: 0.8, fore: 0.74, thigh: 0.86, shin: 0.84 },
  colors: { skin, top, bottom, shoe, trim },                  // for parts you do not override
  parts: { head: { shape, paint, expressions }, body: { shape, paint }, armL: { paint }, ... },   // overrides
  extras: [ { name: 'hat', parent: 'head', at: [0, 1.1], z: 2.4, shape, paint }, ... ],          // new parts
})
```

Units inside a humanoid are its own (about 4.6 tall); `h` scales the whole figure. The body's `(0,0)` is the hip
centre, the head's is the neck, a limb's is its top joint.

**A raw spec** (animals, creatures, objects that act): `{ name, scale, faces, walk, speed, parts: [...] }`,
parents before children. Part fields:

| Field | Meaning |
|---|---|
| `name`, `parent` | the first part has no parent |
| `at: [x, y]` | joint position in the parent's coordinates |
| `shape`, `paint`, `holes`, `thick`, `edge`, `glow` | the piece |
| `expressions: ['neutral', 'happy', ...]` | cut once per name; `paint(p, name)`; swapped by `express()` |
| `z` | layer: higher is nearer the audience |
| `rest` | resting angle, degrees |
| `stiff` (Hz, 2.4) · `damp` (0.38) · `lag` (0.6) | spring: lower = floppier; `lag` = how much it trails travel |
| `side` | -1 / 1 outward direction (taken from an L / R name ending) |
| `limits: [a, b]` | clamp |
| `brad` | `false` hides the pin; `{ r, color }` styles it |
| `string: [x, y]` | tie a string here |

A part named `jaw` flaps when the puppet `say()`s.

**Methods** (all return the puppet unless noted; "seconds" = returns how long it takes):

| Staging | |
|---|---|
| `place(x, y = 0, z)` | put it there at once |
| `enter(side, x, { y, z, speed })` · `exit(side)` | walk on from / off into a wing (seconds) |
| `moveTo(x, { y, speed, face })` | travel (seconds). Sided puppets turn to face the way they go |
| `flyIn(x, { y, speed })` · `flyOut()` | lowered from / hauled into the flies (seconds) |
| `hide()` | vanish at once |
| `face('left' | 'right' | 'front' | 'flip')` | turn the flat figure about its strings (needs `faces` in the spec) |

| Acting | |
|---|---|
| `express(name)` | swap the face |
| `pose({ armR: 60, head: -8 })` · `set({...})` · `pose()` | the held pose · merge into it · relax |
| `act(name | fn, { dur, delay, side, ... })` | a gesture over everything else (seconds) |
| `loop(name | fn | null)` | an endless clip |
| `say(seconds)` | talk (jaw or nod) |
| `limp(0..1)` · `lean(deg)` | slacken the strings · lean, held |
| `hold(mesh, partName, [x, y], { z, rot })` · `drop(mesh)` | pin a prop to a part |
| `point(partName, [x, y])` | world position of a point on a part (Vector3) |

Gestures (`GESTURES`): `wave cheer bow shrug point reach think hips droop startle nod shake clap present hop spin
shiver`. Options: `side: 'L' | 'R'` for wave / point / present, `up` for point, `height` for hop.
Loops (`LOOPS`): `dance sway sleep tremble float sit juggle row`.
Your own, on any rig: `p.act((t, o, u) => ({ wingR: 60 * Math.sin(t * 9) }), { dur: 2 })`,
`p.loop((t) => ({ tail: 20 * Math.sin(t * 3) }))`. Pose keys are part names in degrees, plus `_y` (lift, units),
`_tilt` (lean, degrees), `_turn` (degrees about the vertical).

Properties: `pos.x pos.y`, `height`, `width`, `parts[name]`, `z` (its depth lane: set with `place`).

## 6. The stage and flats

`stage.W stage.H` (opening), `stage.horizon` (floor line in backcloth coordinates), `stage.floorDepth`,
`stage.floorY(z)`, `stage.flyY`, `stage.t` (seconds), `stage.theme`.

**`K.backcloth(paint)`**: the far cloth. Coordinates: x across (0 centre), y up; `y = K.horizon` is where the floor
meets it, `y = H + 2` the top of what shows. No argument = the theme's sky.
**`K.floor(paint)`**: the boards. x across, y = 0 at the footlights to `stage.floorDepth` at the back.

**`K.flat(opts)` -> Flat**: everything `piece` takes, plus:

| Option | Meaning |
|---|---|
| `x, y, z` | across, height above the boards at that depth, depth lane (-7 far .. 2.1 near; default -3) |
| `rot`, `scale` | |
| `hang` | `true` or `[[x, y], ...]` attach points: hung on strings, sways as a pendulum |
| `sway` | degrees or `{ amp, period }` idle swing |
| `rock` | `{ x, y, rot, period, phase }` wave rows, boats |
| `bob` | units or `{ amp, period }` |
| `spin` | degrees per second |
| `enter` | `'fly'` (default if hung) `'slide-left'` `'slide-right'` `'rise'` (default otherwise) |
| `out: true` | start off stage, wait for `.in()` |
| `haze` | 0..1 fade into the theme's haze (default by depth), `false` for none |

Flat methods: `in(delay)`, `out(delay)`, `to({ x, y, z, rot, scale }, seconds, easing)`, `nudge(deg)` (a knock: it
swings and settles), `show()`, `hide()`, `settle()`; `flat.home` is `{ x, y, z, rot, scale }` and may be written
directly (in a ticker).

**`K.glow({ x, y, z, r, color, opacity, ... })` -> Flat**: an additive bloom (lamp, moon haze, magic).

**Light, lens, time** (on `stage`):

| Call | |
|---|---|
| `mood(name | { amb, key, foot, halo, vig }, seconds)` | names: `day dusk night storm dawn ember eerie dark` + the theme's own |
| `spot(x, y, seconds)` | aim the pool and the halo |
| `view({ zoom, x, y, speed })` · `view()` | push in on a point · back to the full stage |
| `shake(amount, seconds)` | a jolt |
| `curtain(open)` | the runner does this between acts; call it only for a mid-act blackout |
| `tween(seconds, (u) => ..., easing)` | your own eased change |
| `tick((dt, t) => ...)` | your own mechanism, every step until the act ends |

## 7. Sound

`sound.step() clack() thud() whoosh(dur) creak() chime(n, baseMidi) bell(midi) splash() thunder() whistle(dir)
tick()`, and `sound.music({ mode, root, bpm, voice, feel, level })` (`false` stops it). Modes: major minor dorian
lydian mixolydian harmonicMinor pentatonic phrygian. Voices: musicbox organ glass celesta kalimba. Feels: waltz
march arp drone. Footsteps are automatic.

## 8. `K`

`K.stage K.sound K.pal K.theme K.W K.H K.horizon` · `K.S K.Col K.rng(seed)` · `K.piece K.glowDisc` ·
`K.humanoid K.Puppet K.puppet(spec)` · `K.flat K.glow K.backcloth K.floor` · `K.GESTURES K.LOOPS K.EXPRESSIONS
K.mirrorPose`.

## 9. URL parameters and the capture hook

`?beat=7` start there with the stage as it would be · `?auto=0` wait for taps · `?mute` · `?capture` fixed clock.
Keys: space / right = next, left = back, `p` autoplay, `m` sound, `f` fullscreen.

`window.__show`: `ready`, `count`, `beats`, `goto(i, seconds)`, `step(seconds)`, `title()`, `end()`, `stage`,
`cast`. `scripts/capture.mjs` drives exactly this.

## Places, ambient, open stage (details in places.md)

- `stage: { w: 'auto' | number, h, frame: 'open' | 'booth', minW, maxW }`
- `K.place(kind, { night, tone, wings, lip, air, clouds, fish, window, seed })` returns `{ rows, wings, lip, air, tone, ... }`
- `K.ambient(kind, { n, color, size, opacity, speed })`: dust, snow, rain, bubbles, leaves, fireflies, embers, stars
- `K.flat({ drift: speed | { speed, margin } })`: crosses the stage and wraps. `rock` also takes `rot`.
- `stage.refit()` is called for you on resize.
- `curtain: 'drop' | 'sides'` on the show object: `drop` (default) falls from the top to close and is hauled up to open, eased, middle first; `sides` closes from left and right and parts to open. The viewer can override with `?curtain=drop` or `?curtain=sides`.
- Capture shot `curtain=0.4` shows the curtain 40 % raised over beat 0.
- `credit: false` on the show object hides the end card's "Built with Puppet Theatre by nqkane" link.
