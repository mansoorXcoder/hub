# Personal Digital Hub memory map

The Hub is a static React and Vite site for GitHub Pages at `/hub/`.
Each major view has a permanent URL and a generated HTML entry point.
The theme, navigation, keyboard focus and error boundary are shared.

## Published repository

The dashboard source is in the dashboard folder. Paths in the source table are
relative to that folder. The generated Home, 404, permanent pages, legacy URL
entries and assets/dashboard directory ship from the repository root.
The original searchable pages live in classic-pages with navigation from
classic.html. Resources retains the original pages/resources directory.

## Dashboard source

| Location | Responsibility |
| --- | --- |
| `src/features/welcome/` | Homepage glass layout, live image previews, carousel and local appearance controls |
| `src/config/routes.js`, `src/main.jsx`, `src/App.jsx` | Browser routing, canonical paths, historical URL aliases and page selection |
| `scripts/staticPages.js`, `vite.config.js` | Emit standalone HTML for canonical pages, legacy paths and the Pages 404 |
| `src/features/dashboard/Dashboard.jsx`, `dashboard.css` | Shared layout, navigation and responsive theme styling |
| `src/features/dashboard/ProfileSections.jsx`, `Sections.jsx`, `ProjectsSection.jsx` | Independent page contents |
| `src/features/dashboard/Carousel.jsx`, `src/components/PageStatus.jsx`, `src/lib/webUrl.js` | Shared carousels, empty states, errors, image fallbacks and link validation |
| `src/data/site.js`, `src/data/artwork.js`, `src/data/profile.js` | Editable page copy, profile, artwork, backgrounds and links |
| `src/data/projects.js`, `credentials.js`, `showcase.js`, `social.js`, `techhub.js` | Editable records, verified accounts, case studies, résumé and tools |
| `src/assets` | Bundled assets, including `illustrations/connections.jpg` |
| `src/features/projects/projectStore.js`, `src/context`, `src/animations` | Browser-local projects, appearance and animation preferences |

Home is `/hub/`. About, Projects, Portfolio, Certificates, Résumés,
Connections, Animations, and Contact live under `/hub/pages/`. Historical
hash URLs and old Social and Tech Hub paths forward to the matching new page.
Connections renders separate Social Media, Gaming and Tech Hub groups.

Change descriptions and artwork assignments in `src/data/site.js`. Register
bundled assets in `src/data/artwork.js`. Edit names and biography in
`src/data/profile.js` and avatar choices in `src/data/avatars.js`.
The Certificates page selects the first populated category by default.
The Résumés page contains the general résumé and the two role-specific files.
Custom projects still use the `hub_projects_v1` browser key.

Run `npm run build` and upload the contents of `dist/` to a Pages artifact,
or use the branch-published repository’s `dashboard/scripts/publish_pages.py`
to copy the generated pages and assets into the published repository root.
See [README.md](README.md) for preview and verification commands.

## Homepage preferences

Edit the message slides, media choices, display signature and social dock in
`src/data/welcome.js`. Settings use `hub_welcome_preferences_v1` in
localStorage. Applied uploads are resized and stored in `hub_welcome_images`
in IndexedDB. The shared `hub_theme_mode` preference supports light, dark
and system modes. Homepage-specific settings apply only to the welcome page.
