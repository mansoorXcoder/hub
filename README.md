# Personal Digital Hub

Pathan Mansoor Ali Khan’s [portfolio and digital workspace](https://mansoorxcoder.github.io/hub/).
The six pages use React 18, React Router, Vite 6, Tailwind CSS, Lucide and
optional GSAP wallpaper motion. The site runs entirely in the browser.

## Development

Use Node 22.12+ or 24, npm and Python 3.12. From the repository root:

```sh
cd private
npm ci
python -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
npm run dev
```

Development uses `/`. Run the checks in [run.txt](docs/run.txt) and use
`npm run build` followed by `npm run preview` to check the production base
`/hub/`. See [MEMORY_MAP.md](docs/MEMORY_MAP.md) for editing content and
[TODO](docs/TODO.md) for open data questions.

## GitHub Pages

Source, build scripts, tests and browser bundles live in `private/`.
This name provides **no access control**. Keep credentials, sensitive documents
and unpublished personal data out of the repository.

For a branch-based release, run `python scripts/publish_pages.py` from
`private/` after building. This refreshes the root HTML, legacy entry points
and `private/bundles/` locally. The branch already contains the media used by
the build. Keep `.nojekyll` and include the source, public documents and
generated output together. Review the changes before publishing from the
root of the configured Pages branch. Get the owner's approval to push or deploy.

GSAP is loaded on demand for fine pointers. See the
[GSAP Standard License](https://gsap.com/community/standard-license/).
Font licenses are stored alongside the fonts.

## Scenic design

On Home, use the sliders icon to reveal Theme and Wallpaper. Choose Image,
Video or Portrait, preview the change and select Apply. Closing the panel
discards the preview. Uploads stay in this browser. The selected image remains
the fallback for video and the background for inner pages with shared scenery.

Edit the scrolling introduction in `private/src/data/introductions.js`.
The message cards and built-in artwork are in `private/src/data/welcome.js`.

## Public files

| Folder | Contents |
| --- | --- |
| `assets/resumes/` | Primary PDF `resume.pdf` and other résumé versions |
| `assets/certificates/` | Certificates and badges, including `py.png` |
| `assets/dp/` | About photo `mansoor.png` and selectable Home portraits |
| `assets/wallpapers/` | Still backgrounds in JPG, PNG or WebP |
| `assets/video_wallpapers/` | Optional MP4 and WebM backgrounds for Home |

Use lowercase file extensions. Rebuild and refresh the Pages files to include
new image and video choices. For new documents, add a record in
`private/src/data/credentials.js`. Owner Studio also accepts a certificate
filename in the logo, viewUrl or downloadUrl fields.

The active pages are in `pages/` and Home is at the root. Old addresses
contain short redirects for existing bookmarks. Edit the React source under
`private/src/` and regenerate the pages with the commands above.

## Owner studio

On your own computer, install dependencies as above and run `npm run admin`
inside private/. Open http://127.0.0.1:4356 on that machine and enter the
random session password printed in your terminal. Keep the terminal private.
Lock the page when finished and stop the process with Ctrl+C to invalidate
the password. Restart for a new password. Never forward this service publicly.

The profile form updates public text. Uploading a square photo replaces the
About avatar. Home artwork choices remain per-browser. Projects, Accounts,
Pages, Certificates, Messages and Resources use JSON. Keep field names, types
and unique IDs intact. Save each section before switching. All saved text and
photos are public after release. Never enter secrets as site content.
Review changes, run the checks and refresh Pages files before publishing.
Anyone with repository write access can also change files directly.

## Hosted owner login with GitHub Pages

GitHub Pages hosts the public build. Deploy the editor separately with Node 24
on a trusted HTTPS host with one process, a persistent disk and rate limiting
on /login. Run from private/ with npm ci --include=dev and npm run owner.
Keep the database outside the checkout and never serve the disk as static files.
Set these server environment variables only on the host.

- HUB_ORIGIN is the editor's exact HTTPS origin without a trailing slash.
- HUB_ADMIN_PASSWORD is a unique high-entropy password of at least 24 characters.
- HUB_DB is an absolute persistent path such as /data/hub.sqlite.
- HUB_SEED is the contents of Hub-seed.txt for first initialization only.
  Remove the variable after startup. The database remembers spent codes.
  After restoring an old backup immediately rotate codes using the password.
- PORT defaults to 4357. Terminate TLS at the platform proxy.

Generate a new initial pair locally if needed with
`node scripts/create-codes.js /absolute/secure/empty/folder` outside the repo.
Keep Hub-backup-codes.txt in your password manager. Never commit either file.

Build the Pages site from private/ with
`VITE_OWNER_ORIGIN=https://your-editor-host npm run build` using the actual
editor origin. Then run `python scripts/publish_pages.py` and publish the updated
site. Only this public origin belongs in the frontend. Repeat for future builds.

Open the editor HTTPS origin to log in with a password or one unused backup code.
The tenth code displays ten replacements once. Save them before leaving.
Replace all backup codes revokes all older codes and other sessions. Lock to
log out. Sessions expire after 15 minutes. The editor saves public changes
to the service disk, independently of Git. The public site reads /public on
page load and falls back to the built snapshot when unavailable. Treat every
edited field as public. Only enter credentials on the trusted owner origin.
