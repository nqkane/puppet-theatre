# Stagecraft: sets, mechanisms, light, camera

Contents: 1 the space · 2 building a set · 3 recipes · 4 mechanisms · 5 your own mechanism · 6 light as story ·
7 the lens · 8 sharing a set between acts

## 1. The space

x across (0 centre), y up, z toward the audience. The opening is `W` x `H` with its floor line at y = 0 on the
arch plane (z = 3). The floor is raked (it climbs 0.2 per unit of depth), so the kit measures every `y` from the
boards at that depth: `y: 0` stands on the floor anywhere.

| Lane | z | What lives there |
|---|---|---|
| backcloth | -7.5 | `K.backcloth(paint)`: sky, a wall, deep water, a painted distance |
| far | -6.8 .. -4 | sun and moon, stars, mountains, a skyline, far buildings (hazed by themselves) |
| mid | -3.5 .. -1.5 | hills, houses, trees, a ship, lamp posts, bunting |
| acting | -1 .. 1 | puppets (give two puppets different z, 0.4+ apart, so they overlap cleanly) |
| near | 1.5 .. 2.1 | the ground row: grass, rocks, crates, waves, a fence; an audience rising |

Flats must run out behind the wings: make ground rows `W + 8` wide. The dark wing legs at z 1.2, -1.8 and -4.6
hide the ends.

## 2. Building a set

`set(K)` in this order, capturing as you go:

1. **Backcloth**: a gradient in two close colours, a `mottle`, one big graphic idea (rays from the horizon, a
   glow, bands, a pattern), restrained: it sits behind everything.
2. **Far**: one or two large simple shapes that state the place.
3. **Mid**: the place's objects, overlapping, 3-6 of them, at 2-3 different depths.
4. **Hung**: what sways from the flies (sun, moon, clouds, lanterns, signs, bunting, birds).
5. **Near**: a dark ground row or prop at the lip, on one side or uneven across.
6. **Practicals**: lit windows and lamps (`glow: true`) with a `K.glow` bloom.
7. Return handles for everything a beat will touch.

Paint far things simpler and lower in contrast, near things darker. Haze does part of it for you.

## 3. Recipes

```js
// backcloth with rays from the horizon and a painted glow
K.backcloth((p) => p.gradient('#a5602c', '#dcae58', 90)
  .rays({ x: 0, y: K.horizon - 0.5, n: 30, c: '#ecd08a', a: 0.2, sweep: 180 })
  .mottle({ c: ['#ecd08a', '#96502a'], size: 0.9, a: 0.16 }).glow(0, K.horizon + 5, 7, '#f6dfa4', 0.5));

// a ground row
K.flat({ z: -3, shape: S.hill(W + 8, 1.2, 4, 7), paint: (p) => p.fill('#7a4a2a').facets({ axis: 'h', strength: 0.3 }) });

// a house with a lit window (the window is its own glow piece just in front)
K.flat({ z: -2.6, x: 2.4, shape: [[-1, 0], [1, 0], [1, 1.8], [0, 2.9], [-1, 1.8]], paint: (p) => p.fill('#6b4a3a').facets().scales({ r: 0.2, c: '#3d2a22', a: 0.6 }) });
K.flat({ z: -2.5, x: 2.4, y: 0.9, glow: true, edge: 'none', shape: S.chamfer(0.5, 0.6, 0.08), paint: (p) => p.fill('#ffd98a') });
K.glow({ z: -2.4, x: 2.4, y: 0.9, r: 1.2, color: '#ffcf7a', opacity: 0.4 });

// a hung moon that can be knocked
const moon = K.flat({ z: -4, x: 2.2, y: 9.3, rot: -24, hang: [[0.3, 1.1]], sway: { amp: 0.7, period: 5.5 }, glow: true, edge: 'none', shape: S.crescent(1.25, 0.56), paint: (p) => p.fill('#fff2c4') });
moon.nudge(12);

// the sea: three rows rocking out of phase, the nearest darkest, a boat between rows two and three
for (const [i, z, c] of [[0, -3, '#2f6f86'], [1, -2.2, '#245a70'], [2, 1.8, '#16324a']])
  K.flat({ z, y: -0.2 - i * 0.1, shape: S.waves(W + 8, 0.9, 8), haze: i < 2, rock: { x: 0.35, y: 0.1, period: 3.2, phase: i * 2.1 }, paint: (p) => p.fill(c).facets({ axis: 'h', strength: 0.3 }).stripes({ w: 0.05, gap: 0.3, c: '#9fd6d0', a: 0.3 }) });

// stars that wait in the flies and are lowered one after another
const stars = [...Array(8)].map((_, i) => K.flat({ z: -6.5, x: -4 + i * 1.1, y: 7 + (i * 37 % 5), hang: true, out: true, glow: true, edge: 'none', shape: S.star(5, 0.4, 0.16), paint: (p) => p.fill('#ffe9a0') }));
// in a beat:  stars.forEach((s, i) => at(i * 0.15, () => s.in()));

// a wheel that turns (holes must not touch each other or the rim)
K.flat({ z: -6, x: -2.7, y: 5.2, spin: 7, shape: S.ngon(24, 2.6), holes: [...Array(8)].map((_, i) => S.rot([[0.16, 0.62], [0.62, 2.12], [-0.62, 2.12], [-0.16, 0.62]], i * 45)), paint: (p) => p.fill('#2c6b68').facets({ strength: 0.3 }).ring(0, 0, 2.38, 0.2, '#cfa244') });
```

## 4. Mechanisms

| Mechanism | How | Use for |
|---|---|---|
| fly | `hang: true` (+ `out: true`), `.in()` / `.out()` | suns, moons, clouds, signs, chandeliers, a spider |
| slide | `enter: 'slide-left' | 'slide-right'`, `out: true` | a ship arriving, a wall closing, a train, a monster's shadow |
| rise | `enter: 'rise'`, `out: true` | plants growing, a crowd, a castle, gravestones, flames |
| rock | `rock: { x, y, rot, period, phase }` | waves, a boat, a cradle |
| sway | `sway` | everything hung; trees and lamp posts (0.3-0.6 degrees) |
| spin | `spin` | wheels, gears, a sun's rays, windmill sails |
| bob | `bob` | things floating, a waiting crowd |
| travel | `.to({ x, y, rot, scale }, seconds, easing)` | a thrown ball, a rising balloon, sunset |
| knock | `.nudge(deg)` | anything hung that gets hit or startled |

Entrances are staggered with `in(delay)` or `at()`: three things arriving 0.15-0.3 s apart read as stagecraft;
at once reads as a cut.

## 5. Your own mechanism

`stage.tick((dt, t) => { ... })` runs every step until the act ends. Write a flat's `home` directly:

```js
// three balls in a cascade between a puppet's hands
function juggle(K, pup, balls, height = 2.4) {
  let on = true; const t0 = K.stage.t; balls.forEach((b) => b.show());
  K.stage.tick((dt, t) => {
    if (!on) return;
    const l = pup.point('handL', [0, -0.2]), r = pup.point('handR', [0, -0.2]), fy = K.stage.floorY(0.6);
    balls.forEach((b, i) => {
      const ph = (t - t0) * 1.15 + i / 3, n = Math.floor(ph), u = ph - n, a = n % 2 ? r : l, c = n % 2 ? l : r;
      b.home.x = a.x + (c.x - a.x) * u; b.home.y = a.y + (c.y - a.y) * u - fy + height * 4 * u * (1 - u);
    });
  });
  return () => { on = false; };
}
```

`pup.point()` gives world coordinates; a flat's `home.y` is measured from the boards at its depth, hence the
`- fy`. Rain, snow, falling leaves: 20-40 small flats recycled by a ticker (move each down, wrap to the top).

## 6. Light as story

- One mood per act, set by `mood:` on the act; change it inside a beat when the story turns.
- Theme moods: `day dusk night storm dawn ember eerie dark`. Custom: pass any of
  `{ amb: [colour, k], key: [colour, k], foot: k, halo: [colour, k], vig: 0..1 }`.
- Lightning: `stage.mood({ key: ['#ffffff', 5] }, 0.05); at(0.12, () => stage.mood('storm', 0.4)); sound.thunder(); stage.shake(0.3, 0.6);`
- Follow the subject: `stage.spot(puppet.pos.x, 6)` when the action moves across the stage.
- A blackout inside an act: `stage.mood('dark', 0.5)`, change things, bring a mood back.

## 7. The lens

The reader's pointer (or phone tilt) shifts the camera a little, so depths slide against each other: that parallax
is why flats sit at real depths. `stage.view({ zoom, x, y })` pushes in; the caption card does not move. Use it
for faces at turning points and for small props; `stage.view()` returns.

## 8. Sharing a set between acts

Write the set as a function with options and call it from each act:

```js
function harbour(K, { night = false, shipIn = true } = {}) { /* build */ return { ship, lamp, waves }; }
acts: [{ set: (K) => harbour(K), ... }, { mood: 'night', set: (K) => harbour(K, { night: true, shipIn: false }), ... }]
```

Each act rebuilds from scratch, so what changed at the end of the last act (a moon gone, a door open) must be an
option of the next act's set, not leftover state.
