# Technique

## Hook (0–2s)
Black space, 3D globe centre ~85% width, title builds word-by-word top,
red digital countdown box ticking fast over globe. Flag-filled countries
and glowing arc lines visible frame 0.

## Camera / globe / map
One continuous globe: rotate to country → zoom dive to satellite map →
story → pull back → arc flies to next country → dive again.
Zoom levels alternate globe/continent/country/city. Slow push-in during
story; camera never static >2s; easing smooth.

## Flag in country shape
Flag texture clipped inside exact shape (Natural Earth GeoJSON →
triangulated mesh / canvas texture), full-bleed, glow edge.
Small white country label, city label smaller with dot.

## Arcs
Thin glowing great-circle arcs, animated draw-on with bright head dot,
source→target direction verified before drawing. Long arcs = reach/threat,
short arcs = strikes.

## Tiny objects (key learning)
2–6% frame width, on map at exact place, soft shadow, animated:
missile+smoke, drone swarm (dozens), warship/tanker, jet, satellite+orbit,
server stack, gold coins, capitol+crowd, mine, fire dots, rain/snow,
explosion puffs. Count matches spoken number; instancing for swarms.

## Number count-up
Big red bold number bottom-centre counts up to spoken figure,
small white label under it. Separate from captions.

## Report box
Bottom centre ~62% width 16:9, black header: red dot + LOCATION, DATE,
source right. Photo/video inside, thin border, shadow, slide/fade in.
Optional headline card stacked above. Never full-screen.

## Captions
Top 8–14%, white sans 2–4 words, key word/name red, fade/slide,
word-timed to voice, leaves before next.

## Rhythm
Story 8–12s (news top-5: compress to 40–50s total), visual change
every 1.5–3s. Outro: follow card + globe with all flags/arcs.

## Apply
- News: countdown hook, arc travel between stories, object swarm = count,
  red count-up, headline card, red key-word captions.
- Facts/rankings: flag-in-shape + tiny object per country + arc to next
  country + count-up box with understandable real counts.
