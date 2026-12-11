# Themes: the theatre, not the story

A theme is the booth (wood, cloth, arch, ornament), the light (moods), the grade and the tune. A story picks the
theatre whose mood it needs; the sets and puppets then bring their own colours, chosen to sit inside it.

Contents: 1 the six theatres · 2 choosing · 3 adjusting one · 4 making your own · 5 palettes that hold up

## 1. The six theatres

| Theme | Booth | Light | Edge, arch | Suits |
|---|---|---|---|---|
| `carnival` | aubergine wood, saffron cloth, chalk pennants | dusk rose | dark, round | players, tall tales, comedy, fairs |
| `woodland` | spruce wood, birch-brown cloth, rowan acorns | misty day | dark, pointed | folk tales, tricksters, beasts |
| `abyss` | indigo, sea-green cloth, brass shells | night aqua | dark, scallop | sea, lighthouses, storms, drowned places |
| `midnight` | ink blue, dusk-violet cloth, amber keyholes | night, candle amber | dark, pointed | ghosts, old houses, bargains, mischief |
| `clockwork` | soot and walnut, verdigris cloth, copper gears | warm day | dark, square | automata, inventors, cities, machines |
| `frost` | slate blue, lingonberry cloth, cream snowflakes | pale dawn | pale, round | winter tales, journeys, quiet endings |

Each sets: `pal` (frame[3], curtain[3], trim, sky[2], floor[2], lead, counter, accent, ink, cream, haze, halo,
wall, string), `edge`, `arch`, `ornament(p, x, y, r, i)`, `moods`, `mood` (the default), `grade`, `music`, `font`.

## 2. Choosing

By the story's feeling, not its nouns: a sad sea story may want `frost`; a funny ghost story `carnival`. Then
check the lead puppet against the theme's sky: it must separate. A wide journey wants `stage: { w: 16, h: 10 }`.

## 3. Adjusting one

```js
theme: { base: 'woodland', arch: 'round', mood: 'dusk',
         pal: { trim: '#d9a648', sky: ['#7a4a2a', '#c98a4a'] },
         grade: { amount: 0.22 },
         moods: { firelight: { amb: ['#7a3a2a', 0.9], key: ['#ff9a4a', 2.2], foot: 1.2, halo: ['#ff6a2a', 0.6], vig: 0.8 } } }
```

Anything not given comes from the base. Moods you add are available to `stage.mood('firelight')` and `mood:`.

## 4. Making your own

`makeTheme({ name, edge, arch, pal, ornament, crest, moods, mood, grade, music, font })` (from `lib/themes.js`), or
pass the same object as `theme:`. Derive it from the story:

1. Pick the light first: the hour and weather of the main act gives the sky pair and the halo.
2. The booth is the sky's opposite, dark: `frame` three values of one hue, 12-35 % lightness.
3. The curtain is the third hue, between them in value; `trim` is a dull metal or a pale neutral.
4. `lead` and `counter` are for puppets; `accent` is the single loud colour.
5. `ornament` is one motif from the story's world (a shell, an acorn, a gear, a snowflake, a key, a leaf), drawn
   with 2-4 `p.poly` / `p.circle` calls; it is stamped round the arch, on the curtain and along the apron.
6. `grade`: `shadow` = the booth's hue, darker; `light` = the halo's hue; `sat` 0.88-0.92; `amount` 0.25-0.3.
7. `music`: `mode` for the feeling (major, dorian folk, lydian wonder, harmonicMinor uncanny, mixolydian jaunty),
   `bpm` 70-112, `voice`, `feel`.

## 5. Palettes that hold up

- Start from two hues about opposite each other; everything else is those two darkened, lightened and greyed,
  plus cream and ink.
- Keep puppet colours ~10-15 % more saturated and lighter than set colours of the same hue.
- Test: squint at a capture. The lead and the face should be the first things left.
- If it looks like a children's-TV palette, lower saturation and move the two hues closer to earth (ochre for
  yellow, terracotta for red, teal for blue, olive for green).
