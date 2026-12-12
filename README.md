# Personal Hub

Pathan Mansoor Ali Khan's personal portfolio and digital workspace.

The anime dashboard is published at the [GitHub Pages site](https://mansoorxcoder.github.io/hub/).
See [MEMORY_MAP.md](MEMORY_MAP.md) for the source and content map and [AGENTS.md](AGENTS.md) for development rules.

## Build and preview

1. Open the dashboard folder and run npm ci, then npm run dev.
2. Run npm run verify:js and python -m pytest -q. Run npm run build and npm run preview to check the production site at /hub/.
3. When preparing a GitHub Pages publish, run python scripts/publish_pages.py from dashboard to refresh the generated root HTML and assets/dashboard. Commit the source and matching output together. Push and deploy with the owner's approval.

## Site structure

Home is served from the repository root. About, Projects, Portfolio, Credentials,
and Connections have permanent URLs under /hub/pages/. Old certificate and
résumé links open the corresponding Credentials tab. Old Social and Tech Hub
links open the corresponding Connections category.

For customization, see [the dashboard guide](dashboard/README.md).
