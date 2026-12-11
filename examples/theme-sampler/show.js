// Theme sampler — the same tiny scene in any of the six theatres: add ?theme=woodland (carnival, woodland, abyss,
// midnight, clockwork, frost) to the URL. It shows what a theme owns (booth, cloth, ornament, light, grade, tune)
// and what it does not (the puppet and the set, which here take their colours from the theme's palette).

const Q = new URLSearchParams(location.search), name = Q.get('theme') || 'clockwork', where = Q.get('place'), night = Q.has('night');
const BLURB = {
  carnival: 'Aubergine wood, saffron cloth, a rose dusk: for players, fairs and tall tales.',
  woodland: 'Spruce, birch and rowan red: for folk tales, tricksters and beasts.',
  abyss: 'Indigo, sea-green and brass: for voyages, lighthouses and weather.',
  midnight: 'Ink blue, dusk violet and candle amber: for ghosts, old houses and mischief after dark.',
  clockwork: 'Soot, verdigris and copper: for automata, inventors and cities.',
  frost: 'Slate, lingonberry and cream: for winter tales and quiet endings.',
};

function usher(K) {
  const { S, Col, pal } = K;
  return K.humanoid({
    name: 'usher', h: 6.2, colors: { skin: pal.cream, top: pal.lead, bottom: pal.counter, shoe: pal.ink },
    parts: {
      head: {
        expressions: ['happy', 'wink', 'surprised'],
        shape: S.sym([[0, -0.04], [0.24, 0], [0.5, 0.36], [0.48, 0.86], [0.26, 1.16], [0, 1.2]]),
        paint: (p, mood) => { p.fill(Col.mix(pal.cream, pal.lead, 0.18)).facets({ strength: 0.4, chips: 3 }); p.cheek(-0.3, 0.42, 0.12, pal.lead, 0.6).cheek(0.3, 0.42, 0.12, pal.lead, 0.6); p.face(mood, { y: 0.72, gap: 0.22, r: 0.125, mouthY: 0.28, ink: pal.ink, blush: false }); p.poly([[0, 0.72], [0.1, 0.5], [0, 0.44], [-0.09, 0.5]], pal.counter); },
      },
      body: { paint: (p) => { p.fill(pal.lead).facets({ strength: 0.4 }); p.poly([[-0.14, 1.4], [0, 0.5], [0.14, 1.4]], pal.cream); for (const y of [1.0, 0.72, 0.44, 0.16]) p.circle(-0.3, y, 0.06, pal.trim).circle(0.3, y, 0.06, pal.trim); p.band(-0.14, 0, pal.trim); } },
      armL: { paint: (p) => p.fill(pal.lead).facets().band(-0.78, -0.62, pal.trim) }, armR: { paint: (p) => p.fill(pal.lead).facets().band(-0.78, -0.62, pal.trim) },
      legL: { paint: (p) => p.fill(pal.counter).facets().vband(-0.03, 0.03, pal.trim) }, legR: { paint: (p) => p.fill(pal.counter).facets().vband(-0.03, 0.03, pal.trim) },
    },
    extras: [
      { name: 'cap', parent: 'head', at: [0, 1.1], z: 2.5, brad: false, stiff: 3.2, lag: 0.3, shape: [[-0.5, 0], [0.62, 0], [0.86, -0.06], [0.6, 0.1], [0.5, 0.5], [-0.5, 0.5]], paint: (p) => p.fill(pal.counter).facets({ strength: 0.5 }).band(0.06, 0.2, pal.trim) },
      { name: 'tassel', parent: 'cap', at: [-0.3, 0.5], z: 2.7, stiff: 1.5, damp: 0.16, lag: 1.3, brad: { r: 0.035 }, shape: [[-0.03, 0], [0.03, 0], [0.03, -0.3], [0.12, -0.55], [-0.12, -0.55], [-0.03, -0.3]], paint: (p) => p.fill(pal.trim).facets() },
    ],
  });
}

export default {
  title: name[0].toUpperCase() + name.slice(1), kicker: 'Theme sampler', byline: BLURB[name] || '', theme: name, stage: where ? { w: 'auto', h: 13, frame: 'open' } : { w: 9, h: 13 },
  cast: (K) => ({ usher: K.puppet(usher(K)) }),
  acts: [{
    name: `The ${name} theatre`,
    mood: where ? (night ? 'night' : undefined) : undefined,
    set: (K) => {
      const { S, Col, flat, W, pal } = K;
      if (where) { K.place(where, { night }); return { sign: flat({ z: -4, x: 2.1, y: 8.2, hang: true, out: true, sway: { amp: 0.8, period: 5 }, shape: S.star(10, 1.25, 0.95), paint: (p) => { p.fill(pal.trim).facets({ strength: 0.4 }).circle(0, 0, 0.78, pal.frame[0]); K.theme.ornament(p, 0, 0, 0.46, 0); } }) }; }
      flat({ z: -5.6, shape: S.hill(W + 8, 3.4, 5, 6), paint: (p) => p.fill(Col.mix(pal.sky[0], pal.frame[1], 0.45)).facets({ axis: 'h', strength: 0.3 }).stripes({ angle: 10, w: 0.07, gap: 0.42, c: pal.frame[0], a: 0.35 }) });
      flat({ z: -3, shape: S.hill(W + 8, 1.5, 9, 8), paint: (p) => p.fill(Col.mix(pal.floor[0], pal.frame[0], 0.4)).facets({ axis: 'h', strength: 0.3 }) });
      const sign = flat({ z: -4, x: 2.1, y: 8.2, hang: true, out: true, sway: { amp: 0.8, period: 5 }, shape: S.star(10, 1.25, 0.95), paint: (p) => { p.fill(pal.trim).facets({ strength: 0.4 }).circle(0, 0, 0.78, pal.frame[0]); K.theme.ornament(p, 0, 0, 0.46, 0); } });
      flat({ z: 1.8, x: -3.4, haze: false, shape: S.peaks(3.2, 0.9, 8, 4, -0.6), paint: (p) => p.fill(Col.dark(pal.frame[0], 0.3)).facets({ axis: 'h', strength: 0.25 }) });
      return { sign };
    },
    beats: [
      { text: BLURB[name] || 'A theatre.', do: ({ usher, sign, at }) => { usher.enter('left', -0.8); sign.in(0.6); at(2.4, () => { usher.express('wink'); usher.act('present', { side: 'R', dur: 2.4 }); }); } },
      { text: 'Same puppet, same set, different house. The theme owns the booth, the light and the tune.', do: ({ usher }) => { usher.express('happy'); usher.act('bow'); } },
    ],
  }],
};
