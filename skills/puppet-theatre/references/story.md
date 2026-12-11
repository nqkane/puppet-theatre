# Story: from an idea to beats

Contents: 1 the shape · 2 beats · 3 writing the lines · 4 staging a beat · 5 originality and borrowed material ·
6 kinds of story this suits

## 1. The shape

A puppet play here is 8-14 beats in 2-3 acts, 45-90 seconds read at leisure.

- **Act I**: the place, the lead, what they want or lack. End on the thing that goes wrong or the door that opens.
- **Act II**: the attempt, a helper or an obstacle, a low point or a discovery. The set or the light is different.
- **Act III**: the turn (use the biggest mechanism here), the consequence, the last image.

Each act changes something you can see: time of day, place, what hangs in the sky, who is on stage. If two acts
could share a capture, merge them.

Write the last image first (the moon back in the sky, the whale and the lighthouse side by side, the ghost
waving from the window). Everything else is how to get there.

## 2. Beats

A beat = one caption + one new thing on stage. Kinds of beat, and what they are for:

| Beat | Stage | 
|---|---|
| establish | the set alone, or a slow entrance; no gesture needed |
| introduce | entrance + one gesture that is the character (a bow, a strut, a shiver) |
| want | the lead with the thing they want: look at it, reach, sigh |
| turn | the mechanism: something flies in, falls, goes dark, arrives |
| speak | `who`, `say()`, one gesture from the speaker, a reaction face from the listener |
| try | a loop (juggle, row, dance) or a prop travelling |
| low | `droop`, `sad`, the light down, the other puppet turns away |
| idea | `think` then a sharp change: `express('joy')`, `cheer`, a `chime` |
| payoff | the biggest move, light up, things flying in |
| coda | a bow, a wave, a wink; the lens pushes in a little |

## 3. Writing the lines

- One or two sentences, under ~30 words. Concrete nouns and one verb doing the work.
- Narration in the past tense; speech in quotes with `who` set, at most a third of the beats.
- Let the stage carry what it can: do not caption "he was surprised" under a surprised face; caption what the
  face does not say.
- Rhythm: short beat after a long one; a one-line beat before the turn.
- Name the characters early, with a detail ("Madame Rook, who sold the tickets").
- End the last line on the image, not on a moral.
- Any language works; the vendored font covers Latin, extended Latin and Vietnamese. Keep quotes typographic.

## 4. Staging a beat

```js
{ text: '“You have knocked the light out of the sky,” croaked Madame Rook.', who: 'Madame Rook',
  do: ({ pim, rook, stage, at }) => {
    stage.mood('night', 2);                  // light first: it takes longest
    rook.enter('right', 2.3);                // arrivals
    at(1.6, () => { rook.say(4); rook.act(flapOneWing, { dur: 3.5 }); });      // then the speaker
    at(2.0, () => { pim.express('sad'); pim.act('droop', { dur: 3 }); });      // then the reaction, offset
  } }
```

- Start the long things at 0 (light, travel), the acting when the traveller has arrived (`enter` returns its
  seconds), reactions 0.3-0.6 s after what they react to.
- A beat must end in a state the next beat can start from even when skipped: every `at()` still runs.
- `place()` at the top of an act's first beat puts puppets where the story left them.
- `hold` only when the action outlasts the reading time (a three-toss sequence, a slow sunrise).

## 5. Originality and borrowed material

- Original stories and characters by default. Archetypes are free; specific protected ones are not.
- Public-domain sources (folk tales, fables, myths, nursery rhymes, old literature) may be retold: in your own
  words, with your own character designs. Do not reuse the look of a famous adaptation (a film studio's version
  of a fairy-tale character is protected even when the tale is not).
- Never use names, characters, costumes, logos, catchphrases, lyrics or plots from films, series, games, comics
  or brands in copyright, and do not imitate a living illustrator's or studio's recognisable characters.
- Reference images give craft only: how pieces are cut, pinned, painted and lit. Do not rebuild a character you
  see in one; change species, costume, palette and silhouette, not just the name.
- The user's own characters, brand and text are theirs to use: follow their designs exactly.
- Real people: no caricatures of private individuals; public figures only in clearly fictional, harmless roles
  the user asks for.
- If asked for a protected property, say so in one line and offer an original story with the same feeling.

## 6. Kinds of story this suits

Fables and bedtime tales; origin myths ("how the fox got its tail"); a product or company story told as a small
journey; a birthday, wedding or thank-you card with the recipient as hero; an explainer with a guide character and
objects that fly in; a poem, one stanza a beat; seasonal greetings. For each, the same spec, the same 8-14 beats.
