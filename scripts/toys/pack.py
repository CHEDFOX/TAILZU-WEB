"""The pictures the pages ask for, as .webp in media/made and media/toys.
python pack.py [-f] <folder of designs/shoot.cjs> <folder of scenes.py>...   (of two scenes with one name the later folder's is taken; -f: all again)"""
import glob, os, re, sys
import numpy as np
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')


def soft(i):
    """the floor's shadow fades out before the picture ends, so no edge shows on the white page; what stands on the floor is left alone"""
    a = np.asarray(i).astype(float); h, w = a.shape[:2]; x = np.minimum(np.arange(w), np.arange(w)[::-1]) / w; y = np.arange(h)[::-1] / h
    ease = lambda t, k: (lambda u: u * u * (3 - 2 * u))(np.clip(t / k, 0, 1))
    m = ease(x, .2)[None, :] * ease(y, .14)[:, None]
    shade = np.clip((255 - a[..., 3]) / 90, 0, 1)  # the more can be seen through it, the more of a shadow it is
    a[..., 3] *= 1 - shade + shade * m
    return Image.fromarray(a.astype('uint8'))


def whole(p):
    try: Image.open(p).load(); return True
    except Exception: return False


def main():
    args = [a for a in sys.argv[1:] if a != '-f']
    again, designs, sets = '-f' in sys.argv, args[0], args[1:]
    asked = set()
    for page in glob.glob(ROOT + '/products/*.html') + [ROOT + '/products.html', ROOT + '/day.html']:
        asked |= set(re.findall(r'/media/(made|toys)/([\w-]+)\.webp', open(page).read()))
    missing = []
    for kind, name in sorted(asked):
        small = kind == 'toys' and name.endswith('-s')
        have = [f for f in [f'{d}/{name[:-2] if small else name}.png' for d in (sets if kind == 'toys' else [designs, *sets])] if whole(f)]
        if not have: missing.append(name); continue
        src, out = have[-1], f'{ROOT}/media/{kind}/{name}.webp'; os.makedirs(os.path.dirname(out), exist_ok=True)
        if not again and os.path.exists(out) and os.path.getmtime(out) > os.path.getmtime(src): continue
        if kind == 'made':  # on the grey of a tile, where it can be seen through
            i = Image.open(src).convert('RGBA'); i = Image.alpha_composite(Image.new('RGBA', i.size, (244, 244, 245, 255)), i).convert('RGB'); w = min(i.width, 960 if i.width > i.height * 1.15 else 720)
        else: i = soft(Image.open(src).convert('RGBA')); w = 320 if small else min(960, i.width)
        i.resize((w, round(i.height * w / i.width)), Image.LANCZOS).save(out, quality=78 if small else 84, method=4)
    print(len(asked), 'pictures; missing:', missing or 'none')


if __name__ == '__main__': main()
