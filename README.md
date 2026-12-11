# Personal Hub

Pathan Mansoor Ali Khan's personal portfolio and digital workspace.

The anime dashboard is published at the [GitHub Pages site](https://mansoorxcoder.github.io/hub/).
See [MEMORY_MAP.md](MEMORY_MAP.md) for the source and content map.

## Build and preview

1. Open the dashboard folder.
2. Run npm ci, then npm run dev to edit the dashboard locally.
3. Run npm run build, then python scripts/publish_pages.py to refresh the files that Pages serves from the repository root.
4. Commit the dashboard source, generated page HTML and assets/dashboard together so Pages receives a matching build.

## Site structure

Home is served from the repository root. About, Projects, Portfolio, Credentials,
and Connections have permanent URLs under /hub/pages/. Old certificate and
résumé links open the corresponding Credentials tab. Old Social and Tech Hub
links open the corresponding Connections category.

For customization, see [the dashboard guide](dashboard/README.md).
