# Hub development rules

- Read [MEMORY_MAP.md](MEMORY_MAP.md), [README.md](README.md), and the [dashboard guide](dashboard/README.md) before changing the app. Audit the entry points and current behavior before planning edits.
- Keep the existing folder structure and feature boundaries. Preserve working behavior, editable records, canonical routes, legacy aliases, and stored preference keys.
- Follow the Karpathy coding guidelines where applicable. State consequential assumptions, choose the smallest correct change, reuse existing components, and verify observable outcomes. Ask before destructive edits.
- Put React source and editable data under dashboard/. Treat root HTML and assets/dashboard/ as generated output. Keep generated files aligned with the source when preparing a publish.
- Verify compatibility, licensing, bundle impact, and accessibility before adding a package. Keep decorative motion optional, respect reduced motion, retain keyboard and touch controls, and clean up timers, media listeners, and animation contexts.
- Test the production build at /hub/ as well as the development entry point. Verify legacy URLs, light/dark/system modes, responsive layouts, downloads, and local storage when affected.
- Obtain explicit approval before pushing or deploying.
