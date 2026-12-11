# Puppet Theatre

**Tell a story as a marionette show, in the browser.** Puppet Theatre is a Claude skill and a small three.js kit for
building interactive storytelling pages that look and move like a toy theatre: jointed cut-wood puppets pinned at
the joints and hung on strings, faces that change expression, painted scenery that sways, rocks and drifts on stage
machinery, a warm pool of light, a curtain, captions on a placard and music written live in code.

No image generation, no asset files, no build step. A show is one `show.js` file.

**[▶ Watch the plays live](https://nqkane.github.io/puppet-theatre/)**

![The Keeper and the Whale: a lighthouse keeper puppet, a whale and a boat on rocking paper waves at dawn](docs/screenshots/keeper-morning.jpg)

| | | |
|---|---|---|
| ![Juggler and crow at the fairground at night](docs/screenshots/juggler-phone.jpg) | ![Owlet and hedgehog in the dark wood](docs/screenshots/owl-phone.jpg) | ![A small ghost and a girl with a lantern in a great hall](docs/screenshots/ghost-phone.jpg) |

## Contents

- [What you get](#what-you-get)
- [See the examples](#see-the-examples)
- [Use it with Claude](#use-it-with-claude)
- [Make a show by hand](#make-a-show-by-hand)
- [Places: scenery from the setting](#places-scenery-from-the-setting)
- [Curtains, themes, faces and sound](#curtains-themes-faces-and-sound)
- [Checking a show without a browser](#checking-a-show-without-a-browser)
- [Playing a show](#playing-a-show)
- [Project layout](#project-layout)
- [Licence](#licence) and [Contributing](#contributing)

## What you get

- **Puppets.** A ready jointed figure (`K.humanoid`) or any rig of your own: parts cut from outlines, pinned with brass
  brads, hung on strings, with springy joints, a walk, gestures (`wave`, `bow`, `shrug`, `point`, `clap`, `spin`...)
  and loops (`dance`, `sway`, `sleep`, `float`, `juggle`, `row`...).
- **Faces.** Twelve expressions built in (`happy`, `joy`, `sad`, `surprised`, `scared`, `angry`, `worried`, `sleepy`,
  `asleep`, `smug`, `wink`, `neutral`), swapped mid-line with `puppet.express('surprised')`, plus your own.
- **Places.** `K.place('sea')` builds the whole world round the action: `meadow`, `forest`, `sea`, `underwater`,
  `room`, `cave`, `snow`, `town`, `sky`, each with a night version.
- **Stage machinery.** Every piece of scenery moves the way a real toy theatre's would: wave boards rock against each
  other, clouds and fish cross on tracks, trees and weed sway, wheels turn, things are flown in on strings.
- **Fits any screen.** The open stage fills the window: about 9 units wide on a phone, 20 or more on a desktop, and it
  refits when the window changes.
- **Six theatres** (colour, light, ornament and music): `carnival`, `woodland`, `abyss`, `midnight`, `clockwork`,
  `frost`, or your own palette.
- **A show runner.** Acts and beats, captions that write themselves in, a title and an end card, autoplay, keyboard
  and touch controls, a curtain between acts, and deep links to any beat.
- **Sound.** Generative music and wooden stage noises, synthesised in the browser; no recordings.
- **A capture script** that renders any beat to an image in headless Chrome, for checking work without opening a
  browser.

## See the examples

Watch them online at **<https://nqkane.github.io/puppet-theatre/>**, or run them on your own machine:

```bash
git clone https://github.com/nqkane/puppet-theatre.git
cd puppet-theatre
python3 -m http.server 8000
```

Open <http://localhost:8000/> for the playbill. Any static server works; the pages use ES modules, so they
will not load from `file://`.

| Show | Setting | What it shows off |
|---|---|---|
| [The Juggler and the Moon](examples/juggler-and-the-moon/) | a fairground, dusk to night | a humanoid and a bird rig, eight expressions, a juggling ticker, a moon knocked down and thrown back |
| [The Owlet Who Counted the Dark](examples/owl-and-the-dark/) | `forest`, `meadow` at night | creature rigs, glowing pieces, fireflies, stars let down on strings |
| [The Ghost Who Could Not Say Boo](examples/ghost-who-could-not-say-boo/) | `town`, `room`, `sky` at night | a floating rig, a custom expression, a lantern carried through three places, side curtain |
| [The Keeper and the Whale](examples/keeper-and-the-whale/) | `sea`, calm, storm and dawn | wave boards rocking, a storm with rain, a whale riding between the waves, side curtain |
| [Theme sampler](examples/theme-sampler/?theme=abyss&place=sea) | any theme and place | `?theme=frost&place=snow`, `?theme=midnight&place=town&night` ... |

![The Juggler and the Moon on a wide screen](docs/screenshots/juggler-wide.jpg)

| | |
|---|---|
| ![The owlet under the stars in a clearing](docs/screenshots/owl-wide.jpg) | ![The ghost and the girl on the roof under a huge moon](docs/screenshots/ghost-wide.jpg) |
| ![The whale carries the keeper's lantern through the storm](docs/screenshots/keeper-storm.jpg) | ![The juggler takes his bow under a returned moon](docs/screenshots/juggler-night.jpg) |

## Use it with Claude

The skill teaches Claude how to plan, build and check a puppet show: the style rules, the kit's API, staging, story
craft and originality rules.

**Claude Code.** Link or copy the skill into your skills folder:

```bash
git clone https://github.com/nqkane/puppet-theatre.git
ln -s "$PWD/puppet-theatre/skills/puppet-theatre" ~/.claude/skills/puppet-theatre
```

**Claude apps.** Zip the `skills/puppet-theatre` folder and upload it as a custom skill in Claude's settings.

Then just ask. For example:

> Make a puppet show for my niece's 6th birthday: a shy dragon who can only breathe bubbles. Three short acts,
> ending at a party.

> Tell the story of how our bakery started as a puppet show for the website's About page. Town at dawn, then the
> kitchen. Keep it under ten beats.

> Turn this fable into a puppet play: the wind and the sun argue over who can make a traveller take off his coat.

> A bedtime story under the sea: a lighthouse fish who is afraid of the dark. Use the underwater place and the drop
> curtain.

Claude writes a short spec (story, cast, sets, mechanisms, light), builds the lead puppet first, captures frames to
check its own work, and delivers a folder you can open or host anywhere.

## Make a show by hand

```bash
skills/puppet-theatre/scripts/new_show.sh my-show     # copies the starter, the kit and three.js into my-show/
cd my-show && python3 -m http.server 8000             # open http://localhost:8000
```

The folder is self-contained: host it on any static host (GitHub Pages, Netlify, S3...) as it is.

A show is a plain object. This is the whole starter, minus the puppet's drawing:

```js
export default {
  title: 'A Small Play', kicker: 'A puppet play', byline: 'in one act',
  theme: 'carnival',
  stage: { w: 'auto', h: 13, frame: 'open' },   // fill the screen
  curtain: 'drop',                              // or 'sides'
  cast: (K) => ({ hero: K.puppet(wanderer(K)) }),
  acts: [{
    name: 'The Hill', mood: 'dusk',
    set: (K) => {
      K.place('meadow');                        // sky, hills, swaying trees, drifting clouds
      const sun = K.flat({ z: -6.5, x: 1.8, y: 7.5, hang: true, out: true, spin: 6, glow: true, edge: 'none',
        shape: K.S.star(12, 1.3, 0.95), paint: (p) => p.fill('#f6dfa4').circle(0, 0, 0.7, '#f2c26a') });
      return { sun };                           // anything returned here is handed to every beat
    },
    beats: [
      { text: 'A traveller came over the hill at the end of a long day.',
        do: ({ hero }) => hero.enter('left', -1) },
      { text: 'And the sun, which had been waiting, came down for a closer look.',
        do: ({ hero, sun, sound, at }) => { sun.in(); sound.creak(); at(1.2, () => { hero.express('surprised'); hero.act('startle'); }); } },
      { text: '“Good evening,” said the traveller.', who: 'The traveller',
        do: ({ hero }) => { hero.express('happy'); hero.act('bow'); } },
    ],
  }],
};
```

![The starter show: a traveller in a meadow as the sun comes down](docs/screenshots/template.jpg)

A puppet is drawn in code. Each part is an outline plus a paint recipe:

```js
function wanderer(K) {
  const { S } = K;
  return K.humanoid({
    name: 'wanderer', h: 6,
    colors: { skin: '#d6a676', top: '#a8442f', bottom: '#2c6b68', shoe: '#150f12' },
    parts: {
      head: {
        expressions: ['neutral', 'happy', 'surprised', 'sad'],
        shape: S.sym([[0, -0.04], [0.22, 0], [0.46, 0.34], [0.5, 0.8], [0.3, 1.16], [0, 1.22]]),
        paint: (p, mood) => { p.fill('#d6a676').facets({ strength: 0.42 }); p.face(mood, { y: 0.72, gap: 0.22, r: 0.12 }); },
      },
    },
    extras: [{ name: 'hat', parent: 'head', at: [0, 1.12], z: 2.5, shape: [/* ... */], paint: (p) => p.fill('#2c6b68').facets() }],
  });
}
```

The full API is in [`references/api.md`](skills/puppet-theatre/references/api.md); puppet design and rigging in
[`references/puppets.md`](skills/puppet-theatre/references/puppets.md).

## Places: scenery from the setting

Start each act with the place where it happens, then add the story's own pieces between its layers. Every place has
its own machinery running.

| | | |
|---|---|---|
| ![meadow](docs/screenshots/places/meadow.jpg) `meadow` | ![forest](docs/screenshots/places/forest.jpg) `forest` | ![sea](docs/screenshots/places/sea.jpg) `sea` |
| ![underwater](docs/screenshots/places/underwater.jpg) `underwater` | ![room](docs/screenshots/places/room.jpg) `room` | ![cave](docs/screenshots/places/cave.jpg) `cave` |
| ![snow](docs/screenshots/places/snow.jpg) `snow` | ![town at night](docs/screenshots/places/town.jpg) `town` (night) | ![sky](docs/screenshots/places/sky.jpg) `sky` |

```js
const sea = K.place('sea', { night: true });          // returns handles: rows, wings, lip, clouds, air, tone ...
K.flat({ z: -1, rock: { x: 0.4, y: 0.15, period: 3 }, /* a boat between the wave rows */ });
sea.rows.forEach((r) => { r.rock.x *= 2; r.rock.period *= 0.6; });   // the storm comes
K.ambient('rain');
```

Options: `night`, `tone` (recolour), `wings`, `lip`, `air`, `clouds`, `fish`, `window`, `seed`. Machinery on any piece:
`rock`, `sway`, `bob`, `spin`, `drift`, `hang`. Details in
[`references/places.md`](skills/puppet-theatre/references/places.md).

## Curtains, themes, faces and sound

**Curtain.** Choose per show, or let viewers choose with `?curtain=drop` / `?curtain=sides`:

| `curtain: 'drop'` (default): falls from the top, hauled up to open | `curtain: 'sides'`: closes from left and right, parts to open |
|---|---|
| ![drop curtain half raised](docs/screenshots/curtain-drop.jpg) | ![side curtain half open](docs/screenshots/curtain-sides.jpg) |

**Themes.** `carnival` (aubergine, saffron, sea-blue), `woodland` (spruce, birch, rowan), `abyss` (indigo, sea-green,
brass), `midnight` (ink blue, violet, candle amber), `clockwork` (soot, verdigris, copper), `frost` (slate,
lingonberry, cream). Each sets the palette, light moods, colour grade, ornament and music; make your own with
`makeTheme` or `{ base: 'frost', pal: { ... } }`. See [`references/themes.md`](skills/puppet-theatre/references/themes.md).

**Light.** Each act and beat can change the mood: `day`, `dusk`, `night`, `storm`, `dawn`, `ember`, `eerie`, `dark`.

**Faces.** Give a part `expressions: [...]` and call `puppet.express(name)` from any beat. Add your own before the
cast is built: `K.EXPRESSIONS.dizzy = { eyes: 'squint', brow: [0.3, 0.4], mouth: 'wavy' }`.

**Sound.** `music: { mode, root, bpm, voice, feel }` on the show; effects from any beat: `sound.step()`, `clack()`,
`thud()`, `whoosh()`, `creak()`, `chime()`, `bell()`, `splash()`, `thunder()`, `whistle()`, `tick()`.

## Checking a show without a browser

`capture.mjs` drives headless Chrome with a fixed clock, so frames are identical on every run. It needs Node 22+ and
any Chrome or Chromium; nothing to install.

```bash
C=skills/puppet-theatre/scripts/capture.mjs
node $C examples/juggler-and-the-moon all --sheet                # title + every beat + a contact sheet
node $C examples/juggler-and-the-moon beat=4@0.6 --size wide     # beat 4 (0-indexed), 0.6 s in, 1920x1080
node $C examples/juggler-and-the-moon curtain=0.4                # the curtain 40 % raised
node $C examples/theme-sampler beat=0@4 --query "theme=frost&place=snow"
```

Sizes: `reel` (default 1080x1920), `phone`, `square`, `wide`, `tablet` or `WxH`. Frames go to `<show>/frames/`
unless you pass `--out`. The run ends with `page: no errors` or a list of what went wrong.

## Playing a show

| Input | Does |
|---|---|
| tap or click the stage, `space`, `→`, `Enter` | next beat (tapping the left third goes back) |
| `←` | previous beat |
| `p` | autoplay on or off |
| `m` | sound on or off |
| `f` | fullscreen |

URL options: `?beat=5` (jump straight to a beat), `?auto=0` (start paused), `?mute`, `?curtain=sides`.

## Project layout

```text
skills/puppet-theatre/
  SKILL.md                 the skill: style laws, originality rules, spec template, workflow, checklist
  references/              api, puppets, places, stagecraft, look, story, themes, process
  assets/lib/              the kit: paint, puppet, stage, places, themes, show, sound, theatre.css
  assets/template/         the starter show
  assets/vendor/           three.js r187 and the Fraunces font, with their licences
  assets/gallery/          one picture per example
  scripts/                 capture.mjs, new_show.sh
index.html                 the playbill: links to every example
examples/                  the example plays
docs/screenshots/          the pictures in this README
```

## Licence

Puppet Theatre is released under the [MIT License](LICENSE).

## Contributing

Ideas, fixes, places, themes and new example plays are welcome. Read [`CONTRIBUTING.md`](CONTRIBUTING.md) first,
especially the originality rules.

Made by [nqkane](https://github.com/nqkane).
