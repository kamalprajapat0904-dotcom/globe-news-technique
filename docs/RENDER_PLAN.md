# Render plan

1. **Data first:** write `story.json` (see examples/) — stories, countries,
   source→target, objects+counts, numbers, report box source/date, captions
   with word timings placeholder.
2. **Sample photo:** render one frame (hook + one story) for judgement
   before full build.
3. **Voice:** one locked voice, one continuous take; get word timings.
   Video duration follows voice — never stretch/speed voice.
4. **Frames:** headless render (Three.js + Puppeteer/Playwright or
   Remotion) at 1080×1920, 30fps, deterministic time `t` per frame.
   Camera path keyframed per story from story.json timings.
5. **Mux:** ffmpeg frames + voice + event-locked SFX only (short, under
   voice, silence between). Single final encode, high bitrate.
6. **Upload file:** lanczos upscale 1440×2560 CRF18 for VP9 where needed.
7. **QA gate:** frames start/middle/end + every country flag fit, arc
   direction source→target, object size 2–6%, captions word-exact no
   overlap, voice second-by-second, no vignette/dark bands, thumbnail
   with date for daily news.
8. **Publish:** only on owner word / set slot; checklist verified 3×
   (channel, title+hashtags, description, tags, thumbnail, likes hidden,
   AI disclosure as directed, HD, comments replied).
