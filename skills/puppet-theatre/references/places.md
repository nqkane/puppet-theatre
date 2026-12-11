# Places, the open stage and stage machinery

The world round the puppets comes from WHERE the story is, not from the theatre. Read this before designing a set.

## 1. The open stage (default for new shows)

```js
stage: { w: 'auto', h: 13, frame: 'open' }     // the scene fills the screen; no booth, arch or valance
stage: { w: 9, h: 13 }                          // the classic booth (frame: 'booth'), a fixed opening inside an arch
```

- `w: 'auto'` fits the opening to the screen: about 9 units wide on a portrait phone, 17 to 24 on a desktop
  (`minW`, `maxW` clamp it; default 9 and 24). On resize the stage refits and the current beat is rebuilt.
- So a set must be written against `K.W`, never a literal width. Keep the ACTION within x = ±3.6 (always visible);
  dress everything outside that with scenery that can be cropped. Ground rows should span `K.W + 12`.
- The curtain still closes between acts. Strings, pins, the pool of light, the grade and the caption card are unchanged.
- Use the booth only when the story is itself about a theatre, fair or show-within-a-show.

## 2. `K.place(kind, options)`

Call it first in an act's `set(K)`. It paints the backcloth and boards, stands ground rows across the screen, frames the
sides with that world's own things, puts dark pieces on the front lip, starts its machinery and fills the air.

| kind | what you get | machinery running |
|---|---|---|
| `meadow` | sky, three rows of hills, a leaning tree each side, grass at the lip | clouds crossing on strings, trees swaying, dust or fireflies |
| `forest` | trunks at three depths, undergrowth, canopy hanging in, ferns | canopy and ferns swaying, leaves falling (fireflies at night) |
| `sea` | sky, four boards of curling waves, rocks at the sides | wave boards rocking in opposite directions and rising as neighbours fall, clouds crossing |
| `underwater` | light shafts, reefs, weed, rock arches, coral | weed swaying, fish crossing and wagging, bubbles rising |
| `room` | papered wall with dado, floorboards, arched window, drapes | dust in the light |
| `cave` | rock wall, stone teeth above and below, pillars | dust |
| `snow` | pale sky, drifts, snow-laden pines | pines swaying, clouds crossing, snow falling |
| `town` | skyline, a row of houses, a corner and a street lamp | lamp swaying, clouds crossing; windows lit at night |
| `sky` | cloud banks at every depth, hanging clouds | banks sliding against each other |

Options: `night` (the painted after-dark version; pair with `mood: 'night'`), `tone: { sky: [bottom, top], far, mid,
near, accent, glow }` to recolour, `wings: false`, `lip: false`, `air: false | 'snow' | 'rain' | ...`,
`clouds: false`, `fish: n | false`, `window: false`, `seed`.

It returns handles: `{ rows, wings, lip, air, tone, clouds?, fish?, weeds?, canopy?, window? }`. A place is a
STARTING set. Add the story's own flats between its layers (rows sit near z -6, -4, -2; wings at 1.5; lip at 2), and
use `tone` so your pieces match. Change place per act: the story moving is the best reason for a curtain.

To act IN the water, stand the puppet between wave boards: `sea().rows` are at z -6, -3.8, -1.6 and 1.9, so a boat
at z -1 with `rock` sits behind the front board and in front of the third.

## 3. Machinery: everything on stage is worked by a mechanism

Nothing in a toy theatre is still, and nothing moves by itself: each piece is on a rocker, a pendulum, a wheel, a
track or a string. Give every scenic flat one of these (options of `K.flat`):

| option | mechanism | use for |
|---|---|---|
| `rock: { x, y, rot, period, phase }` | a rocker: slides side to side while rising and falling | wave rows, boats, cloud banks |
| `sway: { amp, period }` + `pivot` | a pendulum about its base (or its string, with `hang`) | trees, weed, lamps, signs, hanging stars |
| `bob: { amp, period }` | lifts and drops | floating things, buoys, lanterns |
| `spin: degPerSec` | a wheel | suns, gears, mill sails, wheels |
| `drift: { speed, margin }` | a track: crosses the stage and comes round again | clouds, fish, birds, far ships, a train |
| `hang: true` | shows its two strings up to the flies | anything in the air |

Rules that make it read as machinery rather than animation:
- Neighbouring rows move in OPPOSITE phase (`phase` differs by about 1.6, `x` alternates sign) and a little faster
  the nearer they are. That is what makes cut waves look like water.
- Periods of 3 to 9 seconds, small amplitudes; a storm doubles the amplitude and halves the period
  (`row.rock.x *= 2`, or `flat.to({ ... })` in a beat).
- Combine them: a fish drifts, bobs and wags (`rock.rot`); a boat rocks and bobs.
- Tie machinery to the story in `do(ctx)`: stop the wheel when the fair closes, make the sea rise when the storm comes.

`K.ambient(kind, { n, color, size, opacity, speed })` adds the air: `dust`, `snow`, `rain`, `bubbles`, `leaves`,
`fireflies`, `embers`, `stars`. Places start one; add or replace per act. It is cleared with the set.
