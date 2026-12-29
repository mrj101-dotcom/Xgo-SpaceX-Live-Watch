# 🚀 Xgo SpaceX Live Watch — v1000.0

Watch SpaceX launches the official way: links to public webcasts, your own
countdown timer, a launch-day checklist and a step-by-step watch guide —
wrapped in a super tech 3D animated orbit hero you can zoom and pan —
big launch typography, pulsing LIVE WATCH badge, shooting stars, glowing
rocket trail/flare and countdown flare. Sound-free (no audio).

**Subscription: A$20/month · Phone-first · Left scrolling icon rail ·
3D pop-out animated icon buttons · Works offline (links need internet)

## Features

- **Animated orbit hero** — realistic procedural Earth (canvas only, no
  external images): detailed continent outlines projected on a sphere with
  Australia and Asia in view first, rotating with correct limb
  foreshortening, ocean shading and sun glint, biome detail, mountain
  ranges, swirling clouds, Arctic/Antarctic ice caps, night-side
  terminator with city lights, specular highlight and atmosphere rim.
  Starfield, 3 tilted orbit rings, satellites and a hero rocket with
  animated flame, HUD corners. Pinch, mouse-wheel, double-tap or +/−
  buttons to zoom (60%–500%), drag to pan, reset view, pause/play.
  Respects `prefers-reduced-motion`.
- **Realistic icon** — `icon.webp` (256×256, compressed, kept offline in
  package) and also embedded in `index.html` as a base64 data URI for
  the large transparent 3D realistic watermark behind the header writing (as big as
  the title block, low opacity, faded edges) and browser favicon, so
  the single-file preview shows it with no separate file load.
  **AI-generated illustration — not a SpaceX photo.**
- **Launch photo strip** — `launch-photo.webp` (1280×609, compressed,
  offline in package) shown as a bottom banner under the hero.
  **AI-generated illustration — not a SpaceX photo.**
- **Mission detail** — Falcon 9 and Starship mission-phase timelines
  (toggle), rocket stages in detail, telemetry explainer (speed, altitude,
  downrange, MECO/SECO, Max-Q), launch sites (Starbase, LC-39A, SLC-40,
  SLC-4E), Starship Flight 17 notes clearly labelled **unconfirmed**
  (reported late January 2027, could slip), viewing tips and a searchable
  glossary.
- **Official watch links** — prominent **Watch live (official)** cards in
  the Watch section: SpaceX Launches (spacex.com/launches) and SpaceX
  on X (x.com/SpaceX), plus NASA Live (nasa.gov/live) and
  NASASpaceflight clearly labelled **third party** in Links.
- **Space Station — humans in orbit** — ISS section with a dated crew
  snapshot (**28 Dec 2026: 7 people aboard, Expedition 75** — Pyotr
  Dubrov (Commander), Anil Menon, Anna Kikina, Jessica Watkins, Luke
  Delaney, Joshua Kutryk and Sergey Teteryatnikov), a note on the
  repair spacewalk planned no earlier than 29 Dec 2026, and station
  links: NASA Space Station (nasa.gov/station, **official**), NASA
  Live (nasa.gov/live, **official**) and an ISS position tracker
  (azmth.space/tracker/iss, clearly labelled **third party** — a
  calculated map, not a camera). Crew lists change; confirm on NASA.
- **SpaceX Projects** — Starship (spacex.com/vehicles/starship),
  Starlink (starlink.com), Falcon 9 and Dragon (spacex.com/vehicles),
  Moon lander / Artemis (nasa.gov/humans-in-space/artemis, official
  NASA), orbital refuelling (spacex.com/humanspaceflight/moon) and
  Mars (spacex.com/mars), each as a link card with a detail panel and
  Copy link button. **Starmind** orbital AI is labelled **reported**
  (first launches reported targeted for 2027, unconfirmed, none
  launched yet) and links to official SpaceX Launches. Future dates
  can slip; confirm on the official pages.
- **Link detail panels** — tapping a link card opens it in a new tab
  *and* shows an in-app panel with the full URL, what you'll see, a
  **Copy link** button and a fallback (paste the link in your browser)
  for previews/browsers that block new tabs.
- **Your countdown** — set mission name + date/time, T-minus/T-plus clock,
  +1 hour / +1 day test presets, saved in this browser only.
- **Launch checklist** — 10 items, progress bar, saved locally.
- **Watch guide** — step by step: find mission, join early, holds,
  milestones, onboard cameras, fake-stream warning, replays.

## Honest limits — read this

- This app does **not** tap into SpaceX cameras. SpaceX cameras are not
  public to access; the official webcast is the public way to watch
  onboard views.
- **No embedded or private feeds.** Links open the official sites in a
  new tab; you watch there.
- Streams are usually live **only near a launch** (often 15–45 minutes
  before liftoff). Nothing live between launches is normal.
- The countdown is **set by you**, not official. Always confirm the
  launch window on spacex.com/launches — times slip often.
- The orbit animation is stylised, not to scale, and not real tracking.
- **Not affiliated** with SpaceX, NASA, NASASpaceflight or the ISS tracker. Names belong
  to their owners.
- Privacy: countdown/checklist in localStorage only. No account, no
  tracking, no network calls except links you tap.

## Run it

Open `index.html` in any browser. No build step, no dependencies.

## Test

```sh
node test.js
```

## Files

`index.html` · `icon.webp` · `launch-photo.webp` · `README.md` · `LICENSE` · `CODEOWNERS` ·
`CONTRIBUTING.md` · `BRANCH-PROTECTION.md` · `CODE_OF_CONDUCT.md` · `test.js`
(10 files)

## Rules

© 2026 Joel Garland / Xgo — All Rights Reserved. Ask first before coding,
pull request only, at least one approval from moelzy, moelzy merges.
See `CONTRIBUTING.md`.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

