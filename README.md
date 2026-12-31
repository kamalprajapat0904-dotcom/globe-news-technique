# Globe News Technique

Original, reusable system for vertical (9:16) globe news / facts Shorts:
realistic 3D globe, flag-filled country shapes, glowing source→target arcs,
tiny premium 3D objects on the map, countdown hook, red number count-up,
top captions with red key words, and a bottom report box — map always visible.

> Built from technique study only. No copyrighted reel, footage, audio, script,
> logos or media from any reference creator is included. Bring your own
> licensed textures, flags, photos and voice.

## What it does
- **Hook (0–2s):** black space, globe ~85% width, title builds word-by-word,
  red digital countdown ticking over the globe, flag countries + arcs already
  visible in frame 0. Whole world + many stories + time pressure.
- **Camera is the transition:** rotate globe → dive zoom to country →
  story → pull back → glowing arc flies source→target → dive again.
  No hard cuts between stories. Framing alternates globe / continent /
  country / city, never the same twice, camera never static >2s.
- **Flag in shape:** flag texture clipped inside the exact country shape,
  full-bleed, slight glow edge. Both opponent countries flag-filled.
- **Tiny objects:** missiles, drone swarms, warships, jets, satellite,
  coins, buildings — 2–6% of frame width, placed at the exact place,
  animated (fly / swarm / orbit / pop / flicker). Object count matches
  the spoken number.
- **Number count-up:** big red number bottom-centre with small white label.
- **Report box:** bottom ~62% width, 16:9, black header (red dot +
  location/date + source), photo/video inside, map visible around it.
- **Captions:** top 8–14%, small white 2–4 words, key word/name red,
  word-timed, no heavy box.

## Quick start (sample)
```bash
# any static server
python3 -m http.server 8000
# open http://localhost:8000/src/index.html
```
Sample uses placeholder shapes/textures generated in code — replace with
your licensed Earth texture, Natural Earth country shapes and flag images.

## Structure
- `docs/TECHNIQUE.md` — full technique breakdown
- `docs/RENDER_PLAN.md` — frame render → voice → mux pipeline
- `src/index.html`, `src/main.js`, `src/style.css` — Three.js sample
- `examples/story.example.json` — story data format (5-story news example)
- `assets/README.md` — what licensed assets to supply

## Rules baked in
- Lines/arcs always source/actor → target, arrow/head at target. Check
  direction before drawing.
- Only spoken countries marked; flag properly inside exact shape.
- Objects tiny (2–6% width), only where the claim needs them.
- Sample photo first for a new format; judge before full build.
- Voice: one locked voice, one continuous take, video matched to voice.

## License
Code in this repo: MIT (see LICENSE). Assets you add keep their own licenses.
