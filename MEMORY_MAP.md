# Personal Hub memory map

| Location | Responsibility |
| --- | --- |
| index.html and pages/ | Static entry documents. Each folder has its own index for direct links and refreshes. |
| scripts/app.js | Data-driven page composition and event wiring. |
| scripts/loader.js and utils.js | JSON loading, relative URL resolution, and safe DOM helpers. |
| components/ | Navigation, footer, cards, search, theme, icons, project statuses, and feedback. |
| data/ | Owner-maintained public content. The profile retains public links. No employment history or certifications were supplied. |
| config/ | Navigation, page copy, owner links, theme colors, wallpaper, and animation preference. |
| styles/ | Shared layout, visual components, theme tokens, motion policy, and breakpoints. |
| assets/ | Profile picture, icon assets, wallpaper, animation definitions, project media, resumes, certificates, and fonts. |
| ui_compontents/ | Owner reference designs, kept outside runtime dependencies. |

Edit the matching JSON file to update content. Add optional assets to the matching assets directory and reference them with paths relative to the site root, such as assets/resumes/web-development.txt. Leave unavailable collections empty. Existing project entries need a real reference before publishing. Keep private documents and credentials out of every published folder.
