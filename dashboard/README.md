# Personal Digital Hub

An anime-inspired personal portfolio for Pathan Mansoor Ali Khan. The
published site uses permanent URLs under `/hub/` on GitHub Pages.

## Develop and verify

Run `npm ci` and `npm run dev` from the dashboard source directory. Run
`npm run build` followed by `npm run preview` to test the production
routes under `/hub/`. Run `npm run verify:js` for
browser-independent checks and `python -m pytest tests/test_hub_data.py`
for the data checks.

## Edit content

Update names, biography and study details in `src/data/profile.js`. The
avatar source and alternatives are in `src/data/avatars.js`. Use
`src/data/site.js` for page descriptions, the optional background and artwork
selections. Register local images in
`src/data/artwork.js`; the Connections artwork lives at
`src/assets/illustrations/connections.jpg`. Projects may optionally include
`image` and `imageAlt` values, and fall back to their category art.

Use the collections under `src/data/` to update projects, credentials,
résumés, platform profiles and bookmarks. See [MEMORY_MAP.md](../MEMORY_MAP.md)
for file ownership and publishing details.

For the welcome homepage, change messages, the handwritten name and
image presets in `src/data/welcome.js`. The wallpaper panel
previews changes until Apply. Settings and custom uploads stay in the browser.

## Motion and interaction

Each page loads its own content on demand. CSS handles entrance transitions,
typography, and card feedback. The welcome wallpaper uses GSAP only after a
mouse moves on an eligible fine-pointer device. It keeps the selected artwork
static for touch, reduced motion, or when homepage animations are disabled.
The app uses native scrolling and keeps the carousel's native scroll snap.

Review the [GSAP Standard License](https://gsap.com/community/standard-license/)
before reusing its code elsewhere. The project uses GSAP core and its bundled
CSS support for wallpaper motion.
