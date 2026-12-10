# Personal Digital Hub

An anime-inspired personal portfolio for Pathan Mansoor Ali Khan. The
published site uses permanent URLs under `/hub/` on GitHub Pages.

## Develop and verify

Run `npm ci` and `npm run dev` from the dashboard source directory. Run
`npm run build` followed by `npm run preview` to test the production
routes under `/hub/`. Run `node --test tests/hub_behavior.test.js` for
browser-independent checks and `python -m pytest tests/test_hub_data.py`
for the data checks.

## Edit content

Update names, biography and study details in `src/data/profile.js`. The
avatar source and alternatives are in `src/data/avatars.js`. Use
`src/data/site.js` for page descriptions, the optional background, social
shortcuts and artwork selections. Register local images in
`src/data/artwork.js`; the Connections artwork lives at
`src/assets/illustrations/connections.jpg`. Projects may optionally include
`image` and `imageAlt` values, and fall back to their category art.

Use the collections under `src/data/` to update projects, credentials,
résumés, platform profiles and bookmarks. See [MEMORY_MAP.md](MEMORY_MAP.md)
for file ownership and publishing details.

For the welcome homepage, change messages, the handwritten name, social
icons and image presets in `src/data/welcome.js`. The wallpaper panel
previews changes until Apply. Settings and custom uploads stay in the browser.
