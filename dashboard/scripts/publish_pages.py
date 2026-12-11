from argparse import ArgumentParser
from pathlib import Path
import shutil

dashboard = Path(__file__).resolve().parents[1]
root = dashboard.parent
parser = ArgumentParser(description='Copy a Vite build to the GitHub Pages repository root.')
parser.add_argument('--dist', type=Path, default=dashboard / 'dist')
dist = parser.parse_args().dist.resolve()
assets = dist / 'assets' / 'dashboard'
destination = root / 'assets' / 'dashboard'

if not all((dist / page).is_file() for page in ('index.html', '404.html')) or not assets.is_dir():
    raise SystemExit('Run npm run build inside dashboard before copying the output.')
if not (root / '.nojekyll').is_file() or not (dashboard / 'package.json').is_file():
    raise SystemExit('Run this script from the Personal Hub repository.')

destination.mkdir(parents=True, exist_ok=True)
for asset in assets.iterdir():
    shutil.copy2(asset, destination / asset.name)
for page in dist.rglob('*.html'):
    output = root / page.relative_to(dist)
    output.parent.mkdir(parents=True, exist_ok=True)
    content = page.read_bytes().replace(b'\r\r\n', b'\n').replace(b'\r\n', b'\n')
    output.write_bytes(b'\n'.join(line.rstrip() for line in content.split(b'\n')))
for old_asset in destination.iterdir():
    if old_asset.is_file() and not (assets / old_asset.name).exists():
        old_asset.unlink()
