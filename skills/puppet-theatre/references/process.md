# Process: build, capture, check, finish

Contents: 1 the loop · 2 capture.mjs · 3 reading a frame, and fixes · 4 performance · 5 delivering · 6 reporting

## 1. The loop

1. Spec (SKILL.md section 3). 2. Lead puppet alone, captured. 3. First set, captured with the puppet.
4. All beats' text. 5. Staging, expressions, light, sound. 6. `all --sheet`, plus mid-motion frames.
7. Fix the worst three things. At most three rounds of 6-7.

With a time box: reach a full `--sheet` by half of it. A finished short show beats a long one with a mannequin.

## 2. capture.mjs

```bash
node scripts/capture.mjs <project> all --sheet           # title + every beat settled (2.5 s in) + frames/sheet.jpg
node scripts/capture.mjs <project> beat=3 beat=3@0.6     # one beat settled, and mid-motion
node scripts/capture.mjs <project> title end --size wide # other frames: reel phone square wide tablet or WxH
```

It serves the project, loads `index.html?capture`, drives `window.__show` on a fixed clock and writes JPEGs to
`<project>/frames/`. Deterministic: same command, same picture. It prints page errors and exits 1 on any.
The warning "PCFSoftShadowMap has been removed" from three.js is harmless.

Open `sheet.jpg` first (the whole show at a glance), then single frames at full size for faces and edges.

## 3. Reading a frame, and fixes

| You see | Cause | Fix |
|---|---|---|
| Black or see-through patch on a piece | holes touch each other or the rim; outline crosses itself; clockwise half | shrink holes; `S.sym`; check point order |
| A piece is missing | off stage (`out: true` never `in()`), behind the valance (y too high), behind a nearer flat | check z and y; hung things below ~H - 3 |
| Puppet sunk in or above the floor | placed with a `y`, or a part extends below the soles | `place(x)`; the kit stands it on its lowest point |
| Limb pointing the wrong way | sign: + is counter-clockwise on screen; L / R are screen sides | negate, or `mirrorPose` |
| Puppet dissolves into the set | same value as the cloth behind | lighten the puppet or darken / haze the flat; move the halo |
| Grey, washed night | blue light on a warm cloth | paint a night cloth for that act |
| Top of the stage dark | it is the edge of the pool | fine for mood; keep faces below ~0.8 H |
| Flat's cut end visible | too narrow | `W + 8` wide, or tuck it behind a wing |
| Face unreadable | too small / low contrast | bigger `r`, darker ink, lighter skin |
| Everything centred and still | no idle motion | sway, rock, spin; off-centre the lead |
| Caption overflows the card | too long | cut words (not font size) |
| Error: unknown gesture / mood / part | a typo, or a humanoid part name in `parts` that is new | new parts go in `extras` |

Mid-motion frames (`@0.4`-`@1.0`) show whether entrances arrive from the right side, whether strings stay
attached, and whether a mechanism passes through something it should not.

## 4. Performance

A show is ~100-250 meshes with small textures: fine on phones. Costs to watch: texture area (keep big flats at
`ppu` 64-96), puppet count on stage (4-5 at once is plenty), `tick` work (keep it O(pieces)). Build time is paid
at act start: an act with 60+ flats takes a noticeable moment; reuse shapes and lower `ppu` for far pieces.

## 5. Delivering

- A show folder made by `new_show.sh` is self-contained (`index.html`, `show.js`, `lib/`, `vendor/`): any static
  host serves it. It needs http(s), not `file://`.
- Sound starts on the reader's first tap (browsers require it); the page works muted.
- Portrait is the native frame; on a wide screen the booth stands in the middle of the auditorium wall.
- For a video, screen-record the page, or step `__show.step(1/30)` and capture frames (no audio that way).

## 6. Reporting

Say what you captured and looked at (which frames, which sizes), what you changed after looking, and what you
could not check: sound and music are synthesised live and are not captured; real-device performance and touch
were not tested unless you did. Do not claim the motion "feels" right from stills: say which mid-motion frames
you checked.
