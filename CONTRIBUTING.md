# Contributing to Puppet Theater

Thank you for helping. This project is a Claude skill (`skills/puppet-theater`) plus example shows (`examples/`).
Contributions of every size are welcome: a bug fix, a new place or theme, a gesture, a sharper paragraph in the docs,
or a whole new example play.

## Ground rules

1. **Originality comes first.** Every character, story, set and motif must be your own, or a public-domain tale told
   in your own words with your own designs. Do not add anything from a film, show, game, book, brand or artist's
   portfolio that is still protected: no recognisable characters, costumes, names, logos, titles, plots or signature
   styles, and no traced or copied artwork. Reference pictures may teach a technique; they must not be reproduced.
   Pull requests that copy protected work will be closed.
2. **No assets you cannot license.** The kit draws everything in code. Do not add images, audio, fonts or libraries
   unless they are your own work or carry a licence compatible with this project's (MIT, BSD, Apache 2.0, OFL,
   CC0, CC BY), and include that licence file next to them under `assets/vendor/`.
3. **No network at runtime.** Shows must run offline from the files in the repository: no CDNs, analytics,
   trackers or remote fonts.
4. **Keep the credit.** Do not remove the end-card credit or the licence headers from the kit.
5. **Be kind.** Discuss ideas, not people. Assume good faith in reviews and issues.

## Getting set up

You need a modern browser, Node 22 or newer, and Chrome or Chromium (only for the capture script). Nothing to install.

```bash
git clone https://github.com/nqkane/puppet-theater.git
cd puppet-theater
python3 -m http.server 8000          # any static server; ES modules do not load from file://
# open http://localhost:8000/examples/
```

## Where things live

| Path | What it is |
|---|---|
| `skills/puppet-theater/SKILL.md` | the skill: the rules Claude follows, the workflow, the checklist |
| `skills/puppet-theater/references/*.md` | detailed guides: `api`, `puppets`, `places`, `stagecraft`, `look`, `story`, `themes`, `process` |
| `skills/puppet-theater/assets/lib/` | the kit: `paint.js` (shapes, painter, faces), `puppet.js` (rigs, gestures), `stage.js` (theatre, flats, curtain, light), `places.js` (settings), `themes.js`, `show.js` (runner and UI), `sound.js`, `theatre.css` |
| `skills/puppet-theater/assets/template/` | the starter show that `new_show.sh` copies |
| `skills/puppet-theater/assets/vendor/` | three.js and the Fraunces font, with their licences; do not edit |
| `skills/puppet-theater/scripts/` | `capture.mjs` (headless frames and contact sheets), `new_show.sh` |
| `index.html` | the playbill: a card for each example |
| `examples/` | one folder per show |

## Making a change

1. **Open an issue first** for anything larger than a small fix (a new place, theme, rig or API change), so we can
   agree on the shape before you build it.
2. **Branch** from `main`: `fix/curtain-hem`, `feat/place-desert`, `docs/places-tone`, `example/the-paper-boat`.
3. **Follow the kit's style.**
   - Plain ES modules, no build step, no dependencies beyond the vendored three.js.
   - Units are stage units (the opening is about 9 to 24 wide and 10 to 13 high); `y` is measured from the boards.
   - Write sets against `K.W`, never a fixed width; keep the action within `x = ±3.6`.
   - Every scenic piece moves by a mechanism (`rock`, `sway`, `bob`, `spin`, `drift`, `hang`).
   - Keep existing options working; add new behaviour behind an option with a sensible default.
   - Match the surrounding code: short helpers, comments that say why, no dead code.
4. **Document it** in the same pull request: the option in `references/api.md`, the how-to in the matching reference,
   and a line in `SKILL.md` if it changes how Claude should work.
5. **Look at it.** There are no unit tests; the check is the picture. Capture before and after:

   ```bash
   node skills/puppet-theater/scripts/capture.mjs examples/juggler-and-the-moon all --sheet
   node skills/puppet-theater/scripts/capture.mjs examples/juggler-and-the-moon all --sheet --size wide
   node skills/puppet-theater/scripts/capture.mjs examples/theme-sampler beat=0@4 --query "theme=abyss&place=sea"
   ```

   The run must end with `page: no errors`. Check portrait and wide, and mid-motion frames (`beat=3@0.6`,
   `curtain=0.4`) for anything that moves. Look at the frames at full size, not only the contact sheet.
6. **Check every example still plays.** Kit changes can break shows you did not touch: capture each folder in
   `examples/` with `all --sheet`.

## Adding an example show

```bash
skills/puppet-theater/scripts/new_show.sh examples/my-show
```

Then point its `index.html` at the shared kit (copy the imports from an existing example), fill in the PUPPET SPEC
block at the top of `show.js`, and follow the workflow in `SKILL.md`. Add a gallery image
(`skills/puppet-theater/assets/gallery/<folder>.jpg`) and a card in the playbill, `index.html` at the top of the project. A good example teaches
something the others do not: a new place, a new rig, a new mechanism.

## Pull request checklist

- [ ] Original work only; no protected characters, stories, artwork or styles (rule 1)
- [ ] No new assets, or each has a compatible licence included (rule 2)
- [ ] Runs offline; no external requests (rule 3)
- [ ] Credit and licence headers untouched (rule 4)
- [ ] Docs updated for any new or changed option
- [ ] Captures attached (before and after; portrait and wide), each ending `page: no errors`
- [ ] All examples still play

Generated frames (`frames/`) are ignored by git; attach the ones that matter to the pull request instead.

## Reporting bugs

Open an issue with: what you did, what you expected, what happened, the browser and OS, and if possible a capture
(`capture.mjs <show> beat=N`) or a screenshot. For a show-specific bug, give the folder and beat number.

## Licence of contributions

By submitting a contribution you confirm that you wrote it (or have the right to submit it) and agree that it is
licensed under this project's MIT License in `LICENSE`. Contributors are thanked in release notes.
