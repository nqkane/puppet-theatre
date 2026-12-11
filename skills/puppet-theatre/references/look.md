# The look: numbers and tells

Contents: 1 the piece · 2 colour · 3 light · 4 composition · 5 starting values · 6 ban list

## 1. The piece

- Thickness 0.07 units for puppets and flats, 0.02-0.05 for cloth and the backcloth, 0.3 for the booth front.
- Outlines: 6-12 points for a part, up to ~40 for a ground row. Straight cuts and chamfers; one `S.smooth` pass at
  most. A perfectly round head or a spline-smooth limb reads as vector art, not wood.
- Paint order: base -> facets -> one ornament -> details. The kit then adds grain, a lit lip on edges facing the
  upper left, a shaded lip opposite, and the cut edge.
- **Edge**: `pale` shows the raw cut (a cream rim round every piece: bold, folk, sticker-like, best on dark
  sets); `dark` inks it (richer, quieter, best on bright sets). One choice per theme; a glow piece takes `none`.
- Facet strength 0.35-0.5 on puppets, 0.25-0.35 on big flats, 0 on cloth (use fold stripes instead).

## 2. Colour

- Two families and three neutrals: lead, counter (its opposite on the wheel), cream, wood / mid neutral, ink.
  One accent, small: under ~3 % of the frame.
- Saturation 35-60 % for the families, 15-30 % for sets behind the action. Values: sets mid to dark, puppets one
  step lighter than what is behind them, the face the lightest large shape.
- No pure white, no pure black: cream `#ecdcb6`-ish and a warm or cool ink `#150f12`-ish (`Col.light` and
  `Col.dark` already mix toward those).
- The theme's `grade` finishes it: canvas saturation ~0.9 and a soft-light split tone (cool shadows, warm
  lights, amount 0.25-0.3). Do not fight it with louder paint; if a frame looks flat, raise value contrast.
- Night: paint a night backcloth (deep blue-green, not navy-black) and use the `night` mood. Blue light on an
  orange cloth gives grey.

## 3. Light

- The key comes through the arch from the upper left; cast shadows fall down-right onto the flats behind. That
  shadow is half of the depth: keep 0.5-2 units between a puppet and the flat behind it.
- The pool: bright at centre stage, falling off toward the top and the wings; the vignette does the rest.
- The halo is an additive glow on the backcloth behind the action; `stage.spot(x, y)` moves pool and halo.
- Practicals: `glow: true` pieces (windows, lamps, moons, eyes) plus a `K.glow` bloom behind or in front of them.
  At night two or three practicals carry the frame.
- Mood changes take 1.5-3 s; a shock takes 0.3-0.5 s (`stage.mood('dark', 0.4)`) with a `shake`.

## 4. Composition

- Portrait frame: the opening is ~62 % of the frame height; the caption card sits on the apron below it.
- Lead off-centre (x -1.5..1.5), second character on the other side, a gap between them you could fit a head in.
- Three depth bands visible at once behind the puppet; a dark shape at the lip on one side (never symmetric).
- Hung things in the top third, never level with each other.
- Push in (`stage.view({ zoom: 1.2-1.5, x, y })`) for a face or a small prop; return to `view()` within a beat or
  two. Never zoom past 1.8: textures soften.
- A wide stage (`stage: { w: 16, h: 10 }`) suits journeys, seas and chases; the booth and the card adapt.

## 5. Starting values

| Thing | Value |
|---|---|
| opening | 9 x 13 (portrait), 16 x 10 (wide) |
| lead height | 5.5-7 |
| piece thickness | 0.07 |
| layer gap | 0.09 |
| joint spring | 2.4 Hz, damping 0.38; loose bits 1.5 Hz / 0.16 |
| walking speed | 2.6 units/s |
| hung sway | 0.5-1.2 degrees, period 4-6 s |
| wave rock | x 0.3, y 0.1, period 3 s, rows half a period apart |
| wheel spin | 5-10 degrees/s |
| fly-in | settles in ~1.3 s with one overshoot |
| beat | 3.5-7 s; text under 30 words |
| texture | 150 px/unit puppets, 64-96 cloth and big flats |

## 6. Ban list (tells that break the style)

| Tell | Fix |
|---|---|
| Flat single-colour pieces | `facets()` + an ornament on every piece |
| Smooth gradients and soft airbrush on puppets | planes and hard-edged marks; gradients only on cloths |
| Outlines drawn as thin black lines | the cut edge is the outline; remove ink contours |
| Limbs that bend, squash or scale | split into two pinned parts |
| Puppet floating clear of the floor, or feet below it | `y: 0`; check `place`/`enter` targets |
| No strings, or strings to nowhere | 2-5 `string` points per puppet |
| Small puppet in a big empty arch | `h` 5.5+, more flats, a ground row |
| Poster-bright colour, pure white or black | section 2 |
| Grey shadows, flat even light | use a mood; keep the vignette |
| Symmetric, centred everything | off-centre the lead, uneven hung heights |
| Text-heavy cards | cut to one or two sentences |
| A set with nothing moving | two idle motions and a mechanism |
| Faces as dots and a line | `p.face` at the sizes in `puppets.md` section 5 |
| Emoji, photos, web fonts from a CDN, UI chrome inside the arch | everything inside the arch is a cut piece |
