from PIL import Image, ImageDraw
from pathlib import Path
files = sorted(Path('.tmp-thumbs/extra').glob('*.jpg'))
files = [f for f in files if f.stat().st_size > 20000]
cols, rows, cw, ch = 5, 3, 320, 230
sheet = Image.new('RGB', (cols*cw, rows*ch), 'white')
d = ImageDraw.Draw(sheet)
for j, f in enumerate(files):
    im = Image.open(f).convert('RGB'); im.thumbnail((cw, ch-24))
    x, y = (j % cols)*cw, (j // cols)*ch
    sheet.paste(im, (x + (cw-im.width)//2, y)); d.text((x+4, y+ch-20), f.stem[:34], fill='black')
sheet.save('.tmp-thumbs/extra_sheet.jpg', quality=82)
print(len(files))
