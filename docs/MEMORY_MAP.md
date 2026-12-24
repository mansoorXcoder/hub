# Personal Digital Hub memory map

All source paths below are relative to `private/`. Edit source first.
The generated HTML in the repository root and the `bundles/` directory are
replaced during release preparation. See [run.txt](run.txt).

## Routes and data flow

Vite loads `index.html` → `src/boot.js` → `src/main.jsx` → `src/App.jsx`.
React Router uses Vite’s base, normalizes old links and lazy-loads each page.
The router and `scripts/staticPages.js` share `src/config/routes.js`.
Development omits the production prefix `/hub`.

| Production URL | View under src/features | Editable records under src/data |
| --- | --- | --- |
| /hub/ | welcome/WelcomePage.jsx, MessageCarousel.jsx and WelcomeControls.jsx | welcome.js, introductions.js, profile.js |
| /hub/pages/about/ | dashboard/ProfileSections.jsx | profile.js, avatars.js, site.js |
| /hub/pages/projects/ | dashboard/ProjectsSection.jsx | projects.js, site.js |
| /hub/pages/portfolio/ | dashboard/Sections.jsx → PortfolioSection | site.js, showcase.js, projects.js |
| /hub/pages/credentials/ | credentials/CredentialsPage.jsx | credentials.js, site.js |
| /hub/pages/connections/ | connections/Connections.jsx | connections.js, social.js, techhub.js, site.js |

Older path and hash URLs resolve to the six main pages. Credentials supports
`#certificates` and `#resumes`. Connections keeps `#social`, `#gaming`
and `#tech-hub`. Generated alias pages use `src/legacy.js` to redirect old bookmarks
to the active `pages/` entries with the appropriate query and section.
Only canonical page entries and the 404 fallback load the app directly.
The old dashboard/dist tree is obsolete and excluded from Git.

## Shared behavior

- `src/components/` contains HubNavigation, ThemeControls, AppearanceSettings,
  ContactLinks, PlatformIcon, avatar, notifications and page fallbacks.
  Dashboard.jsx provides one top navigation with two rows on narrow screens. CSS lives in
  `src/index.css`, `features/dashboard/dashboard.css` and `features/welcome/welcome.css` under src.
- `src/lib/catalog.js` filters searchable fields and deduplicates platforms by
  ID and normalized URL. `src/lib/webUrl.js` validates link and asset protocols.
  Only active accounts with configured destinations appear.
- `src/features/dashboard/Carousel.jsx` shares native scroll snapping between
  Projects and Credentials. Projects defaults to Carousel, advances every five
  seconds and returns to the start. Hover, focus, an expanded project,
  hidden tabs and reduced motion pause it. Credentials stays manual.
  `src/lib/useMotion.js` provides shared motion and interaction hooks.
  Home has a compact, independently timed message carousel.
- `src/features/dashboard/profile.css` styles About and Portfolio. About groups
  the portrait and identity, with profile facts, study details and contact
  links. Portfolio pairs one portrait with skills and published project cards.
- Edit project metadata in projects.js. A badge includes a project in the
  portfolio. Set type, status, tech, details, githubUrl, demoUrl, image and
  imageAlt when known. Set repositoryPublic to false to retain an unavailable URL.
- The certificate schema is documented in credentials.js. Use local images
  or PDFs for previews and a separate verificationUrl. With no records the
  Certificates tab shows Education. The Python badge uses the original
  `../assets/certificates/py.png` without an inferred issuer, date or verification URL.
  Owner Studio edits certificateRecords with portable filenames.
- `../assets/resumes/resume.pdf` is the supplied PDF linked from Portfolio.
  Keep it independent of the three text-based versions. Run
  scripts/render_resumes.py only to regenerate PDFs from their matching .txt files.
- Register illustrations in artwork.js, page selections in site.js and
  built-in wallpaper and portrait choices in welcome.js. The same file scans
  `../assets/wallpapers/`, `../assets/dp/` and `../assets/video_wallpapers/`
  at build time. See the [public file guide](../README.md#public-files). Vite emits JavaScript and CSS under
  `private/bundles/` in dist. Media paths match tracked files under
  `private/src/assets/` and `assets/` at the repository root.
- Dependencies are locked in package-lock.json. React and React Router handle
  views and navigation, Tailwind and PostCSS build styles, Lucide provides
  UI icons, and useWallpaperDepth.js imports GSAP only on eligible devices.

## Browser state

| Key | Owner |
| --- | --- |
| hub_projects_v1 | features/projects/projectStore.js merges local entries with the project catalog in ProjectsSection |
| hub_theme_mode, hub_theme_palette | context/ThemeContext.jsx resolves Light, Dark or System and applies themes.js tokens |
| hub_welcome_preferences_v1 | features/welcome/preferences.js validates media IDs, wallpaperType, glass, accent, glow, animation, direction and interval |
| hub_welcome_images | IndexedDB store images, keys wallpaper, portrait and video, managed by features/welcome/uploads.js |
| hub-profile-animation-v1 | animations/config/animationRegistry.js reads older hub-active-profile-animation and hub-profile-animation-config as fallbacks |

WelcomeControls.jsx opens the theme, media and advanced appearance panels.
WallpaperControls.jsx sends drafts to useAppearance.js and saves only on Apply.
Reset media restores default selections while retaining the most recent local
uploads for reuse. Reset appearance restores media and appearance defaults.
Home displays a muted looping video above the still wallpaper when supported.
Hidden tabs pause playback. Reduced motion and disabled animations keep the
still image, a static introduction and manual message selection. The still
wallpaper and glass preferences carry to inner pages. Connections retains its
own artwork and wallpaper. Browser uploads and custom projects stay local.

The introduction loops the lines in src/data/introductions.js upward.
MessageCarousel.jsx uses indexed dots, swipe and keyboard input. Direction
controls horizontal or vertical entry and interval sets seconds per message.

## Owner edits

scripts/admin.js serves scripts/admin.html on loopback only. Each saved
section in src/data/owner.json overrides its entire default collection
in src/data. Remove a section key to restore defaults. The profile image
is ../assets/dp/mansoor.png. Use one editor session at a time.

Hosted mode uses scripts/hosted.js and a separate persistent SQLite store.
src/boot.js fetches only published content before loading React. src/data/owner.js
merges those sections over the local snapshot. See README for setup and rotation.

## Connections layout

- `src/data/connections.js` derives both docks and the card from active accounts
  and curated bookmarks. Fields include id, platform/title, username/uid,
  profileUrl/url, group/category, displayOrder, visible, active and optional
  logo URL. Missing links, hidden entries and duplicates are omitted.
- `src/features/connections/Connections.jsx` uses one selected group/index,
  native select, a looping vertical app list and a Kolkata clock. Legacy hashes
  select the relevant category. The artwork caption comes from
  `siteContent.connections.japaneseName`. The greeting is plain text on glass.
- On Connections, open Appearance settings in the header for Wallpaper and
  Artwork. DashboardContext passes the selected tool to `Images.jsx` for
  independent previews without buttons over the artwork. Local storage
  key `hub_connections_v1` holds IDs, position and scale. IndexedDB
  `hub_welcome_images/images` uses connections-wallpaper and connections-artwork.
  Reset then Apply restores defaults while keeping the last upload available.
- `connections.css` scopes the layout to Connections. The default transparent
  character is `src/assets/illustrations/leaf.png`. Add branded mark files
  to `src/assets/icons/connections/` using the platform id as filename.
