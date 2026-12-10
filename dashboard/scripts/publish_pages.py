from pathlib import Path
import shutil

dashboard = Path(__file__).resolve().parents[1]
root = dashboard.parent
dist = dashboard / 'dist'
assets = dist / 'assets' / 'dashboard'
destination = root / 'assets' / 'dashboard'

if not all((dist / page).is_file() for page in ('index.html', '404.html')) or not assets.is_dir():
    raise SystemExit('Run npm run build inside dashboard before copying the output.')
if not (root / 'classic.html').is_file():
    raise SystemExit('Run this script from the Personal Hub repository.')

destination.mkdir(parents=True, exist_ok=True)
for asset in assets.iterdir():
    shutil.copy2(asset, destination / asset.name)
for page in ('index.html', '404.html'):
    content = (dist / page).read_bytes().replace(b'\r\r\n', b'\n').replace(b'\r\n', b'\n')
    (root / page).write_bytes(b'\n'.join(line.rstrip() for line in content.split(b'\n')))
for old_asset in destination.iterdir():
    if old_asset.is_file() and not (assets / old_asset.name).exists():
        old_asset.unlink()
