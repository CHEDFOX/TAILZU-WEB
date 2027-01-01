"""X0 looking about: the frames of studio.py (TOY_LOOK) packed into one strip a picture, media/toys/<name>-h.webp, and where each
strip belongs in its picture, heads.json. python heads.py <folder of the pictures> <folder of the frames> [names...]
A strip holds, side by side: X0 turned from its right to its left (the middle one is the picture itself), eyes half shut, eyes shut.
js/look.js lays them over the picture."""
import glob, json, os, sys
import numpy as np
from PIL import Image, ImageFilter
from pack import ROOT, soft

W, H, EDGE = 960, 800, 12
HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'heads.json')
base, looks, names = sys.argv[1], sys.argv[2], sys.argv[3:]
names = names or sorted(os.path.basename(f)[:-5] for f in glob.glob(looks + '/*.json'))
where = json.load(open(HERE)) if os.path.exists(HERE) else {}


def flat(p):
    """a picture at the size of the page's, its colours already times how much of them there is, so two can be mixed"""
    a = np.asarray(soft(Image.open(p).convert('RGBA').resize((W, H), Image.LANCZOS))).astype(float) / 255
    return np.dstack([a[..., :3] * a[..., 3:], a[..., 3]])


for n in names:
    a, b, c, d = json.load(open(f'{looks}/{n}.json'))
    x, y, r, s = max(0, int(a * W) - EDGE), max(0, int(b * H) - EDGE), min(W, int(c * W) + EDGE + 1), min(H, int(d * H) + EDGE + 1)
    w, h = r - x, s - y
    at = sorted(int(f.rsplit('~', 1)[1][:-4]) for f in glob.glob(f'{looks}/{n}~*.png'))
    still, rest = flat(f'{base}/{n}.png')[y:s, x:r], flat(f'{looks}/{n}~4.png')[y:s, x:r]
    # the frames end a little inside the strip: nothing is mixed from where they end, or a line would show there
    e = lambda k, lo, hi: np.clip((np.minimum(np.arange(k) - lo, hi - np.arange(k)) - 2) / 8, 0, 1)
    rim = e(h, b * H - y, d * H - y)[:, None] * e(w, a * W - x, c * W - x)[None, :]
    strip = Image.new('RGBA', (w * len(at), h))
    for i, k in enumerate(at):
        f = flat(f'{looks}/{n}~{k}.png')[y:s, x:r] if k != 4 else rest
        # only what has moved is taken from the frame: everything else stays the picture's own, grain and all
        moved = Image.fromarray((np.clip((np.abs(f - rest).max(2) - .02) / .05, 0, 1) * 255).astype('uint8'))
        m = np.asarray(moved.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(3))).astype(float) / 255 * rim
        v = still * (1 - m[..., None]) + f * m[..., None]; al = v[..., 3:]
        strip.paste(Image.fromarray((np.dstack([np.divide(v[..., :3], al, out=np.zeros_like(v[..., :3]), where=al > .002), al]).clip(0, 1) * 255).round().astype('uint8')), (i * w, 0))
    strip.save(f'{ROOT}/media/toys/{n}-h.webp', quality=78, method=4)
    where[n] = [x, y, w, h, len(at)]
json.dump(dict(sorted(where.items())), open(HERE, 'w'), separators=(',', ':'))
print(len(names), 'strips')
