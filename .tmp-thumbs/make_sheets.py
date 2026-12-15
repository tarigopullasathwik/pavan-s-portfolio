from PIL import Image, ImageDraw
from pathlib import Path
files = sorted(Path('.tmp-thumbs').glob('*.jpg'))
cols, rows, cw, ch = 5, 4, 320, 230
for page in range((len(files)+cols*rows-1)//(cols*rows)):
    sheet = Image.new('RGB', (cols*cw, rows*ch), 'white')
    d = ImageDraw.Draw(sheet)
    for j, f in enumerate(files[page*cols*rows:(page+1)*cols*rows]):
        try:
            im = Image.open(f).convert('RGB')
            im.thumbnail((cw, ch-24))
            x, y = (j % cols)*cw, (j // cols)*ch
            sheet.paste(im, (x + (cw-im.width)//2, y))
            d.text((x+4, y+ch-20), f.stem[:34], fill='black')
        except Exception as e:
            print('bad', f, e)
    sheet.save(f'.tmp-thumbs/sheet{page+1}.jpg', quality=82)
    print('saved', page+1)
