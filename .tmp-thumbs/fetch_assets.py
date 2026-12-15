import io, subprocess
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path('public/images')
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126 Safari/537.36'

generated = {
    'portrait-pavan.webp': ('https://www.codebuff.com/api/v1/generate-image/e9a9f4ab-5122-4306-b727-e604ea08918a.jpg', 1000),
    'bim/bim-structure.webp': ('https://www.codebuff.com/api/v1/generate-image/5a91cd8b-3e2e-4ab3-b257-0eb032abe300.jpg', 1600),
    'bim/bim-foundation.webp': ('https://www.codebuff.com/api/v1/generate-image/1b254594-7de7-42d9-bf5b-2cfb2cecf192.jpg', 1600),
    'bim/bim-rebar.webp': ('https://www.codebuff.com/api/v1/generate-image/6cc7014a-0a3d-4b16-888c-e2adc82e4420.jpg', 1600),
}

# name -> (unsplash photo id or 'photo-...' path, max width)
stock = {
    'about-drafting.webp': ('old:1503387762-592deb58ef4e', 1400),
    'projects/residential.webp': ('old:1600047509807-ba8f99d2cdde', 1600),
    'projects/commercial.webp': ('old:1486406146926-c627a92ad1ab', 1600),
    'projects/concrete.webp': ('old:1504307651254-35680f356dfd', 1600),
    'projects/steel.webp': ('new:dSRhwPe6v9c', 1600),
    'projects/bridge.webp': ('new:DCdm_ae-gFA', 1600),
    'projects/industrial.webp': ('old:1513828583688-c52646db42da', 1600),
    'projects/bim.webp': ('local:bim/bim-structure.webp', 0),
    'projects/documentation.webp': ('old:1581092160562-40aa08e78837', 1600),
    'bim/bim-framing.webp': ('new:js4X2tJPmT8', 1600),
    'bim/bim-coordination.webp': ('old:1581092580497-e0d23cbdf1dc', 1600),
    'gallery/golden-gate.webp': ('old:1501594907352-04cda38ebc29', 1800),
    'gallery/manhattan-bridge.webp': ('old:1518391846015-55a9cc003b25', 1800),
    'gallery/cable-stayed.webp': ('new:GlIoShgt2PQ', 1600),
    'gallery/suspension-kyiv.webp': ('new:50vvwcNFFzU', 1600),
    'gallery/clifton-bridge.webp': ('new:piMSVR0oT6A', 1800),
    'gallery/ravenel-bridge.webp': ('new:q86md0sqdBA', 1800),
    'gallery/steel-truss.webp': ('new:XDPl4S3wQhQ', 1600),
    'gallery/bridge-underside.webp': ('new:hWBPDlbDstQ', 1600),
    'gallery/rebar-columns.webp': ('old:1531834685032-c34bf0d84c77', 1600),
    'gallery/foundation-crew.webp': ('old:1541888946425-d81bb19240f5', 1800),
    'gallery/skyscraper-grid.webp': ('old:1481253127861-534498168948', 1600),
    'gallery/financial-district.webp': ('old:1511818966892-d7d671e672a2', 1600),
    'gallery/tower-cranes.webp': ('old:1565008447742-97f6f38c985c', 1600),
    'gallery/concrete-frame.webp': ('old:1517581177682-a085bb7ffb15', 1400),
    'gallery/steel-welding.webp': ('old:1504328345606-18bbc8c9d7d1', 1600),
    'gallery/city-skyline.webp': ('old:1477959858617-67f85cf4f1df', 1800),
    'personal/studio-workspace.webp': ('old:1581094794329-c8112a89af12', 1400),
    'personal/sketch-plan.webp': ('old:1581094288338-2314dddb7ece', 1400),
    'personal/studio-interior.webp': ('old:1497366754035-f200968a6e72', 1400),
    'personal/concrete-detail.webp': ('new:21poVtJsNMA', 1400),
    'gallery/skyline-hero.webp': ('old:1444723121867-7a241cacace9', 1800),
}

def fetch(url, ua=True):
    cmd = ['curl', '-sL', '-m', '60'] + (['-A', UA] if ua else []) + [url]
    r = subprocess.run(cmd, capture_output=True)
    if r.returncode != 0 or len(r.stdout) < 5000:
        raise RuntimeError(f'fetch failed {url} ({len(r.stdout)} bytes)')
    return r.stdout

def save_webp(data, dest, max_w):
    im = Image.open(io.BytesIO(data))
    im = ImageOps.exif_transpose(im).convert('RGB')
    if max_w and im.width > max_w:
        h = round(im.height * max_w / im.width)
        im = im.resize((max_w, h), Image.Resampling.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, 'WEBP', quality=80, method=6)
    print(f'{dest} {im.width}x{im.height} {dest.stat().st_size//1024}KB')

for name, (url, max_w) in generated.items():
    try:
        save_webp(fetch(url), ROOT / name, max_w)
    except Exception as e:
        print('ERROR', name, e)

for name, (src, max_w) in stock.items():
    dest = ROOT / name
    if dest.exists():
        print('exists', dest)
        continue
    try:
        if src.startswith('old:'):
            url = f'https://images.unsplash.com/photo-{src[4:]}?auto=format&fit=crop&w={max_w}&q=80'
        elif src.startswith('new:'):
            url = f'https://unsplash.com/photos/{src[4:]}/download?force=true&w={max_w}'
        else:
            continue
        save_webp(fetch(url, ua=not src.startswith('new:')), dest, max_w)
    except Exception as e:
        print('ERROR', name, e)
