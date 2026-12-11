---
name: puppet-theater
description: >-
  Builds interactive storytelling web pages as a marionette show in a toy theatre, with three.js: jointed cut-wood
  puppets pinned at the joints and hung on strings, carved-facet painting, swappable facial expressions, a booth
  front with an arch and curtains, painted flats at real depths that fly, slide, rise and rock, a warm pool of
  light with coloured shadows, a muted split-tone grade, captions on a placard, synthesised music and wooden
  noises. Portrait (9:16) by default, any frame possible. Use when a story, fable, bedtime tale, explainer,
  greeting or product story should be told by puppets or look like a puppet show, marionette theatre, toy theatre,
  cut-out stage or "string puppet" animation. Not for real puppet-making plans, rigged 3D character animation or
  papercraft pop-up scenes.
license: MIT, see LICENSE
compatibility: Runs in any modern browser. three.js r187 and the Fraunces font are vendored in assets/vendor (no network needed). scripts/capture.mjs needs Node 22+ and any Chrome or Chromium; no other dependencies.
metadata:
  version: "0.1.0"
---

# Puppet theater

One style, any story: a marionette show watched through the arch of a toy theatre. Flat pieces cut from painted
wood are pinned together at the joints and hang on strings from a hand nobody sees. Behind them, painted flats
stand at real depths on a raked floor; a warm lamp makes one pool of light and real shadows; the story is printed
on a placard under the stage and the reader turns it one beat at a time.

This skill is a method plus a kit. The method is what makes a frame read as a puppet show (section 1) and how to
turn a story into a cast, sets and beats (sections 3-5). The kit in `assets/lib/` is the plumbing (cut pieces,
painter, rig and springs, stage, runner, sound): you import it and write your own puppets, sets and story on top.
`assets/gallery/` shows shows built this way: look at them for the quality bar, never for content.


## The stage follows the story (read `references/places.md`)

- New shows use the OPEN stage: `stage: { w: 'auto', h: 13, frame: 'open' }`. The scene fills the screen and is wider
  on wide screens; write sets against `K.W`, keep the action within x = ±3.6.
- Start each act's set with `K.place(kind)` chosen from where the scene happens (`meadow forest sea underwater room
  cave snow town sky`), then add the story's own pieces. Do not put an outdoor or underwater story inside the booth
  arch; the booth (`frame: 'booth'`) is only for stories that are about a theatre or fair.
- Every scenic piece is worked by a mechanism (`rock sway bob spin drift hang`): wave boards rock against each other,
  clouds cross on strings, weed sways, wheels turn. A still set is a bug.

## 1. What makes it read as a puppet show

Hold every frame against these. Numbers and the ban list are in `references/look.md`.

1. **Everything is a flat cut piece with thickness.** A piece is an outline plus paint; `piece()` extrudes it
   (0.07 units), so edges catch light and pieces shadow each other. Nothing is sculpted, nothing bends, nothing
   scales to animate. Shapes are whittled: chamfers and straight cuts, 6-12 points, not smooth blobs.
2. **Puppets are pinned and strung.** Limbs are separate pieces overlapping at visible brass pins; strings run
   from head, hands and knees straight up out of the frame. Take either away and it is a cartoon character.
3. **Paint is carved planes plus bold ornament.** Every piece: a base colour, `facets()` (a lit plane toward the
   upper left, a shade plane, a chip or two), then one countable ornament that contrasts with the base (diamonds,
   stripes, scales, dots, a band, a star), a quiet grain, and the cut edge. Never a flat fill, never a gradient
   blob, never thin line drawing.
4. **Motion is rotation at pins, driven by springs.** You set targets (a pose, a gesture, a place to walk to);
   under-damped springs carry the parts there, so limbs lag, overshoot and settle, the body swings under the hand
   when it travels, and strings slant. Marionettes hop when they walk. Never tween a joint directly.
5. **Faces are painted, and swapped.** A head is cut once per expression (`expressions: [...]`,
   `p.face(mood)`), and `puppet.express('sad')` swaps the plate with a small jolt. Change the face at the
   emotional turn of a beat, not constantly: 4-8 expressions per lead, 1-3 per side character.
6. **A booth frames it.** Arch, mouldings, crest, valance, tied-back drapes, footlights, a main curtain that
   opens on the first act and closes between acts. The theme owns all of that; the story never redraws it.
7. **Depth is layers.** Backcloth (z -7.5), far flats (-6..-4), mid flats (-3..-1.5), puppets (-1..1), a dark
   ground row at the lip (1.5..2.1). Far things drift toward the haze colour by themselves. 6-12 flats per set,
   overlapping, edges running out behind the wings. An empty backcloth with one puppet is the commonest failure.
8. **One pool of light.** A warm key through the arch, a halo on the backcloth behind the action, footlights,
   heavy vignette. Shadows take the world's colour, never grey. Light changes tell the story: `stage.mood()`.
9. **Muted, split-toned colour.** Two families (a lead and its opposite) plus cream, ink and one small loud
   accent; saturation mostly 35-60 %; shadows lean cool, lights lean warm (the theme's `grade`). Poster-bright
   primaries, pure white and pure black all read as digital. `references/themes.md`.
10. **Things hang and things work.** Moons, stars, clouds, signs on strings that sway; wave rows that rock;
    wheels that turn; set pieces that fly in, slide from the wings or rise through the floor. Every set has at
    least two idle motions and one mechanism the story uses.
11. **The puppet is big.** The lead is 42-55 % of the opening's height (5.5-7 units in a 9 x 13 opening). Small
    puppets on a big stage lose the faces, the pins and the point.
12. **Words are few.** One or two sentences a beat (under ~30 words), 8-14 beats, 2-3 acts. The stage shows what
    the words do not say; a beat whose stage does nothing new is a beat to cut.

## 2. Originality (read before choosing a story)

Write original stories and design original characters. Retelling a public-domain folk tale, fable or myth is
fine: tell it in your own words with your own designs. Never reproduce a character, costume, name, logo, title or
plot from a film, show, game, book or brand still in copyright, and never copy a reference image's character:
take the craft from references (the cut, the pins, the palette logic, the light), not the cast. Archetypes are
free (a juggler, a crow, a lighthouse keeper, a ghost); a specific famous one is not. When the user names a
protected property, offer an original story in the same spirit instead.

**When the user supplies reference pictures**, they are evidence of a technique, not a brief to match. Take only what
is common craft (jointed flat figures, strings, a lit stage). Then change at least these five things on purpose and
say so in the spec: (1) the cast: no figure that shares species + costume + pose with a reference; (2) the palette:
do not reuse a reference's dominant colour pairing; pick your own from the story; (3) the motifs: none of the
reference's ornaments or props; (4) the composition: a different stage, framing and background idea; (5) the finish:
the kit's own dark inked edge, open full-screen stage and place machinery, not the reference's outline or frame.
Never trace, never name the artist or studio in the page, and never use an artist's signature look as a preset.

**Credit.** Every show ends with a small "Built with Puppet Theater by nqkane" link on the end card. Leave it in
unless the user asks to remove it; `credit: false` on the show object hides it.

## 3. Before code: write the puppet spec

Put this block at the top of `show.js` and fill every line. Then ask: would I write this exact spec for any other
story? If yes, push the cast, sets and mechanisms toward what only this story has.

```text
STORY       one line: who wants what, what stands in the way, how it turns (and the last image)
THEATRE     theme or own palette (8-12 hex with roles), opening w x h, arch, edge (pale | dark)
CAST        per puppet: silhouette idea, 3 colours, the one feature you would know it by, height, rig
            (humanoid or own), expressions it needs, how it travels (walk | hop | float)
SETS        per act: backcloth, far / mid / near flats (6-12), what hangs, what is lit from inside
MECHANISMS  what flies, slides, rises, rocks, spins; tickers of your own (juggling, rain, a chase)
LIGHT       mood per act, changes inside beats, where the spot goes
BEATS       8-14 lines: text | what the stage does | expression changes | sound
QA          the frames you will capture (title, every beat, 2-3 mid-motion) and what each must show
```

## 4. Build

```bash
scripts/new_show.sh my-show        # copies the template + kit: my-show/{index.html, show.js, lib/, vendor/}
node scripts/capture.mjs my-show all --sheet      # every beat as a frame + one contact sheet (frames/sheet.jpg)
python3 -m http.server -d my-show 8000            # to watch it live: http://localhost:8000
```

`show.js` exports one object (full API: `references/api.md`):

```js
export default {
  title, kicker, byline, theme: 'carnival', stage: { w: 9, h: 13 },
  cast: (K) => ({ pim: K.puppet(pimSpec(K)) }),            // built once, shared by all acts
  acts: [{
    name: 'Act I · The Empty Fairground', mood: 'dusk',
    set: (K) => { /* K.backcloth(paint); K.flat({...}); */ return { moon, stars }; },   // rebuilt each act
    beats: [
      { text: 'One or two sentences.', who: 'optional speaker',
        do: ({ pim, moon, stage, sound, at }) => { pim.enter('left', -1); at(2, () => pim.express('joy')); } },
    ],
  }],
};
```

Read as you go (all in `references/`):

| Doing | Read | Kit |
|---|---|---|
| Any build: the first read | `api.md` | everything, with signatures |
| Designing a puppet: proportions, layering, faces, expressions, animals and creatures | `puppets.md` | `humanoid`, `Puppet`, `p.face`, `EXPRESSIONS`, `GESTURES`, `LOOPS` |
| Painting pieces; outlines | `look.md`, `api.md` 2-3 | `S.*`, `Painter`, `piece` |
| Sets, depth, mechanisms, light, camera | `stagecraft.md` | `K.flat`, `K.glow`, `K.backcloth`, `K.floor`, `stage.mood / spot / view / tick` |
| Writing the story and the beats; originality | `story.md` | the show object, `at()` |
| Choosing or making a theme and palette | `themes.md` | `THEMES`, `makeTheme`, `{ base, pal }` |
| Checking, capturing, finishing | `process.md` | `scripts/capture.mjs` |

Order of work that holds up:

1. **Spec**, then the **lead puppet alone** on the theme's default stage: one beat that places it and cycles its
   expressions. Capture, look at 100 %. Fix silhouette, layering, face size and pin placement here.
2. **One set**: backcloth, far to near, then what hangs. Capture with the puppet in it: does the puppet separate
   from what is behind it (value and hue), is the lip framed, is anything bare?
3. **The beats**: text first, all of them; then the staging of each; then expressions, light and sound cues.
4. **Capture everything** (`all --sheet`), plus mid-motion frames (`beat=3@0.6`) of entrances and mechanisms. Fix
   the worst three things. Repeat at most three rounds.
5. **Report honestly** what you captured and looked at, and what you did not (sound cannot be captured: say so).

## 5. Check the frames

- [ ] Title frame: the closed curtain, the title readable, nothing clipped.
- [ ] Every beat: the lead is 42-55 % of the opening height and stands on the boards (not floating, not sunk).
- [ ] Pins visible at joints; strings visible and running straight up; no limb detached or wildly rotated.
- [ ] Faces readable at phone size: eyes at least 4 % of the head's width each, the mouth a bold shape. The
      expression matches the beat.
- [ ] The puppet separates from the set behind it; the caption's subject is what the light is on.
- [ ] 6-12 flats in at least three depths; no bare backcloth over ~1/3 of the opening; a dark ground row or
      prop at the lip; nothing shows its cut end inside the arch (flats run out behind the wings).
- [ ] No black or missing patches on a piece (overlapping holes, self-crossing outline: `process.md` section 3).
- [ ] Night and storm scenes are dark but legible: paint a night backcloth, do not rely on blue light over a day one.
- [ ] Palette: two families + cream + ink + one accent; nothing poster-bright; no pure white or black.
- [ ] Something sways, something turns or rocks, and the story uses at least one mechanism.
- [ ] Captions under ~30 words; act names on first beats; the last beat lands an image, then the curtain.
- [ ] `capture.mjs` ends with "page: no errors".
- [ ] Nothing borrowed: no protected character, name, logo or plot (section 2).

## 6. Gotchas

- **ES modules need a server.** Opening `index.html` from disk shows nothing; serve the folder.
- **`y` is height above the boards at that depth** (the floor is raked). `y: 0` always stands on the floor.
- **L and R are screen left and right**, and + angles are counter-clockwise on screen: a right arm lifts with +,
  a left arm with -. `mirrorPose()` flips a pose.
- **Sets are rebuilt every act** and when the reader steps back; keep `set()` pure (no state outside what it
  returns), and put scheduled things in `at()` so skipping ahead still ends each beat in its final state.
- **Holes must not touch** each other or the outline, and outlines must not cross themselves.
- **Glow pieces ignore the light** (`glow: true`): right for moons, lamps and windows, wrong for anything else.
- **The caption card is HTML**, so it stays put when `stage.view()` pushes in. Keep faces above the lip.
