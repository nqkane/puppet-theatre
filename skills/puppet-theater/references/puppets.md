# Designing and building puppets

Contents: 1 design first · 2 proportions · 3 layering · 4 painting a part · 5 faces and expressions ·
6 animals and creatures · 7 strings and pins · 8 motion · 9 props · 10 mistakes seen

## 1. Design first

Write three things before any outline:

- **The silhouette idea**: what you would recognise if the puppet were cut from black card. A crescent hat with
  two bells. A top hat on a crow. A lantern for a head. If the black shape is "a person", the design is not done.
- **Three colours and an accent**: one lead, one opposite, one neutral (cream / wood / ink), one small loud spot.
  Pick them so the puppet separates from the set's backcloth in both value and hue.
- **The feature that moves by itself**: something loose that swings a beat behind the body (bells, a tail, long
  ears, a scarf end, a pendulum, a beard). Give it `stiff` 1.4-1.8, `damp` 0.15-0.2, `lag` 1-1.4. It is the
  cheapest way to make a puppet feel hung on strings.

Avoid the default mannequin: a humanoid built only from defaults fails the skill. At minimum redraw the head and
the body, repaint the limbs and add two extras.

## 2. Proportions

Toy proportions: head 1/4 to 1/3 of the height, hands and feet a little large, limbs thin. Inside a humanoid the
figure is ~4.6 units; `h` scales it to the stage.

| Role | `h` in a 9 x 13 opening |
|---|---|
| lead | 5.5-7 |
| second lead, tall or looming | 6-8 (may be cut by the valance: fine) |
| child, small animal, sidekick | 3.5-4.8 |
| tiny (a mouse, a bird on a shoulder) | 1.5-2.5, and give it a close-up with `stage.view` |

`build` moves the skeleton: `shoulder` and `hip` widths, limb lengths (`upper fore thigh shin`), limb widths
(`arm leg`), `head`, `torso`. Long thin limbs read comic and lanky; short thick ones read sturdy or childlike.

## 3. Layering

`z` is the stacking order (nearer the audience is higher). The humanoid's order, back to front: armL (-2),
legL (-1), body (0), legR (1), head (2), armR (3); forearms and hands sit a little in front of their upper parts.
Extras: collar or bow 2.6 (over the head's neck edge), hat 2.4-2.5 on the head, a tail -1.5, a cape -3, a nose or
beak 2.2 on the head.

Overlap parts at joints by a real amount (the limb helper's rounded end does it): a pin needs wood on both sides.

## 4. Painting a part

Recipe: `fill` -> `facets` -> one ornament -> details -> (the kit adds grain, the lip and the cut edge).

```js
paint: (p) => p.fill(TEAL)
  .diamonds({ size: [0.36, 0.56], c: MUSTARD, a: 0.95 })   // ornament that contrasts with the base
  .facets({ strength: 0.4 })                               // planes OVER the ornament carve the whole thing
  .band(-0.2, -0.08, RED)                                  // a hem
```

- Facets before the ornament keep the ornament crisp; facets after it make it look carved in. Both are right; use
  after for cloth (vests, sleeves), before for painted emblems.
- Limbs take stripes across (`stripes({ w: 0.09, gap: 0.11 })`) or along (`angle: 90`), never both.
- One ornament per part. A part with stripes, dots and diamonds is noise.
- Use `p.clip(region, () => ...)` to keep an ornament to a panel.
- Ornament must be countable at stage distance: stripes >= 0.08 wide, diamonds >= 0.3, dots >= 0.03 radius.

## 5. Faces and expressions

The face is most of the acting. Make it large and simple.

```js
head: {
  expressions: ['happy', 'joy', 'surprised', 'scared', 'sad', 'worried', 'smug', 'wink'],
  shape: S.sym([[0, -0.04], [0.2, 0], [0.42, 0.3], [0.52, 0.74], [0.46, 1.04], [0.24, 1.2], [0, 1.24]]),
  paint: (p, mood) => {
    p.fill(SKIN).facets({ strength: 0.42, chips: 3 });
    p.cheek(-0.3, 0.42, 0.13, RED, 0.8).cheek(0.3, 0.42, 0.13, RED, 0.8);
    p.face(mood, { y: 0.74, gap: 0.23, r: 0.125, mouthY: 0.27, mouthW: 0.2, ink: INK, brow: PLUM, blush: false });
    p.poly([[0, 0.74], [0.12, 0.5], [0, 0.42], [-0.1, 0.5]], RED);        // the nose, over the face
  },
}
```

- The first name in `expressions` is the resting face. List only what the beats use.
- `r` (eye size) 0.11-0.14 on a head ~1 unit wide; `gap` 0.2-0.25; mouth 0.4-0.5 below the eye line.
- Everything that is not expression (hair, nose, cheeks, moustache, scars) is drawn the same for every mood, in
  the same `paint`; draw noses and moustaches after `p.face` so they sit on top.
- A profile head (a bird, a fish, a fox seen from the side): `p.face(mood, { side: true, x, y, ... })` draws one
  eye and a mouth shifted forward; or use `p.eye` and switch only the lid and brow by `mood` yourself.
- Change expression at the turn of a beat: `at(1.2, () => hero.express('surprised'))`. Pair it with a gesture
  (`startle`, `droop`, `cheer`): face plus body reads; either alone is weak.
- `express()` gives the head a small jolt by itself; do not add a nod for it.
- Other parts can carry expressions too (ears up / down, a lantern lit / dark): any part may list `expressions`,
  and one `express(name)` call switches every part that has that name.

| Mood | Reads as | Good with |
|---|---|---|
| happy / joy | content / delighted (closed arcs, grin) | `wave`, `cheer`, `dance` |
| sad | lids down, brows up at the centre, a tear | `droop`, `limp(0.4)` |
| surprised / scared | wide eyes, o / gasp | `startle`, `tremble` |
| angry | squint, brows down, gritted teeth | `hips`, `point` |
| worried | wavy mouth, a bead of sweat | `think`, `shiver` |
| sleepy / asleep | half lids / closed | `loop('sleep')` |
| smug / wink | one brow, a smirk | `hips`, `bow` |

## 6. Animals and creatures

Write a raw spec. Decide the view (most animals read best in profile: set `faces: 'right'`), then cut it into
5-10 parts at the places it would bend.

- **Bird**: body, head, beak (fixed, `stiff: 6, lag: 0`), `jaw` (the lower beak, `limits: [-30, 2]`), wingL (back,
  z -2), wingR (front, z 3), legL / legR + feet, tail. `walk: 'hop'`. Flap with a custom `act`.
- **Fish / whale**: body, `jaw`, tail (two segments for a big one), fin. `walk: 'float'`; a `loop` that waves the
  tail; `place` it at a height (`y`), behind a wave row.
- **Four legs** (fox, horse, bear on all fours): body, head on a neck, four legs each of two segments named
  `legL shinL legR shinR` for the near pair (the walk clip drives those) and anything for the far pair with a
  custom loop, tail.
- **Ghost / spirit**: body with a ragged hem, head, two arms, two or three loose hem strips (`lag` 1.2);
  `walk: 'float'`, `loop('float')`.
- **Objects that act** (a moon, a kettle, a house): one or two parts and a face with expressions is enough.

Name parts with the humanoid's names where they mean the same thing (`head`, `jaw`, `legL` ...): the walk clip,
`say()` and several gestures then work by themselves. Keys for parts a puppet does not have are ignored.

## 7. Strings and pins

- Strings: head top, both hands (or wing tips), both knees for a lead; head + one more for a small creature. Put
  `string: [x, y]` at the outer end of the part. Two to five strings a puppet; more is a cage.
- Pins show by default on every child part. Hide them (`brad: false`) on parts that are glued, not jointed
  (a hat, a beak, a collar). Small parts take a small pin: `brad: { r: 0.035 }`.
- Pin colour comes from the spec (`brad: { color }`): brass on warm puppets, dull steel or bone on cold ones.

## 8. Motion

Springs do the animating; you choose targets and timing (see `api.md` section 5 for the calls).

- **Travel**: `enter`, `moveTo`, `exit`. The body swings under the unseen hand and limbs trail. Walking speed
  2-3 units/s; slower reads tired or sneaking, 4+ reads running.
- **One gesture per sentence.** A beat usually wants: arrive or turn, one gesture, one expression change.
- **Loops** are for states that last (juggling, sleeping, trembling, dancing). Stop them (`loop(null)`) when the
  state ends.
- **Stagger**: never start two puppets' gestures on the same frame; offset the second by 0.3-0.6 s with `at`.
- **Limp** (`limp(0.6)`) for exhaustion, fainting, being carried; back to `limp(0)` to recover.
- **Floppier or stiffer**: per part `stiff` / `damp`. An old stiff character: `damp` 0.6. A rag doll: `stiff` 1.6,
  `damp` 0.2 everywhere.
- **Custom moves**: `act((t, o, u) => pose, { dur })`. Use sines for flaps and shakes, `u` (0..1) for one-shot
  arcs. Keep amplitudes under ~170 degrees per joint.

## 9. Props

- Held: `hero.hold(K.piece({ shape, paint }), 'handR', [0, -0.3])`; `drop` it to let go.
- Free (thrown, falling, flying): a flat (`K.flat`) moved with `to()` or a ticker; read a hand's position with
  `hero.point('handR')`.
- Give props the same finish as puppets (facets, ornament, pale or dark edge) or they read as clip-art.

## 10. Mistakes seen

- Tiny faces: features drawn at 0.05 units vanish. Eyes `r >= 0.11`.
- The same colour as the backcloth: the puppet dissolves. Check value contrast on the capture.
- Outline points listed clockwise on one half and counter-clockwise on the other: use `S.sym` for symmetric parts.
- Joint `at` placed at the part's centre instead of where it pins: the limb orbits instead of swinging.
- Every part with a string: unreadable. Every part without a pin: a paper doll, not a marionette.
- A sided design (`faces: 'right'`) placed on the right half of the stage looking off: `face('left')` it.
