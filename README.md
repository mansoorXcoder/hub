# Personal Hub

Pathan Mansoor Ali Khan's personal portfolio and digital workspace.

The anime dashboard is published at the [GitHub Pages site](https://mansoorxcoder.github.io/hub/).
The original searchable pages remain available through [Classic Hub](classic.html).
See [MEMORY_MAP.md](MEMORY_MAP.md) for the source and content map.

## Build and preview

1. Open the dashboard folder.
2. Run npm ci, then npm run dev to edit the dashboard locally.
3. Run npm run build, then python scripts/publish_pages.py to refresh the files that Pages serves from the repository root.
4. Commit the dashboard source, generated page HTML and assets/dashboard together so Pages receives a matching build.

## Site structure

Home is served from the repository root. The main dashboard pages use permanent
URLs under /hub/pages/, including About, Projects, Portfolio, Certificates,
Resumes, Connections, Animations and Contact. Old hash links and standalone
Social and Tech Hub URLs open the corresponding Connections categories.

The original searchable pages are available through Classic Hub. The original
Resources page keeps its existing URL. For customization, see
[the dashboard guide](dashboard/README.md).
