# Personal Digital Hub memory map

A static React portfolio for GitHub Pages at `/hub/`. Vite builds the site,
React Router handles hash routes, and Tailwind supports the shared controls and
animation studio. There is no backend.

## Repository layout

| Location | Responsibility |
| --- | --- |
| dashboard/ | Dashboard source. Paths in the next table are relative to this folder. |
| index.html, 404.html, assets/dashboard/ | Published dashboard output. Build and copy using dashboard/scripts/publish_pages.py. |
| classic.html, pages/, components/, scripts/, styles/ | Original searchable Hub pages and their shared frontend. |
| data/, config/, assets/ outside assets/dashboard/ | Original Hub content, appearance, portrait and documents. |

## Dashboard source

| Location | Responsibility |
| --- | --- |
| `src/main.jsx`, `src/App.jsx`, `src/config/routes.js` | App entry, router and route paths |
| `src/features/dashboard/Dashboard.jsx`, `dashboard.css` | One-page portfolio layout, navigation, responsive styling |
| `src/features/dashboard/ProjectsSection.jsx`, `src/features/projects/projectStore.js` | Published project filters and browser-local additions |
| `src/features/dashboard/Sections.jsx`, `contactDraft.js` | Portfolio, credentials, social accounts, Tech Hub and email drafts |
| `src/data` | Profile, projects, verified accounts, credentials, résumé and curated links |
| `src/assets/illustrations`, `src/assets/landscapes`, `src/assets/icons`, `src/assets/fonts`, `src/assets/resumes` | Anime art, platform marks, handwriting font and role-specific résumés |
| `src/features/animations`, `src/animations` | Image studio, animation playground, presets and preferences |
| `src/components`, `src/context`, `src/data/themes.js` | Shared controls, theme palettes and browser-local appearance |
| `public/404.html`, `vite.config.js` | GitHub Pages base path and direct-route recovery |
| `tests`, `scripts/validate_hub_data.py` | Node and Python verification |

Dashboard route paths are also section links. The existing `/social`,
`/showcase`, `/projects` and `/techhub` routes open the matching section.
Both `/animations` and `/demo/animations` open the existing animation studio.
The dashboard renders the applied preset beside the profile avatar.

Published projects and their categories live in `src/data/projects.js`.
Browser-added projects use the original `hub_projects_v1` storage key and
appear under Other. Credentials live in `src/data/credentials.js`. The résumé
uses the existing text in `src/data/showcase.js`. The contact form opens an
email draft with the local mail application.
