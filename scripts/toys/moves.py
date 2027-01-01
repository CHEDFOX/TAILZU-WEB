"""The small movement of each picture: the frames of studio.py (TOY_MOVE) packed into one strip, media/toys/<name>-m.webp, and where
the strip belongs in its picture, in how many frames and how it goes, moves.json. js/toy.js lays them over the picture.
python moves.py <folder of the pictures and their frames> [names...]"""
import glob, json, os, sys
from multiprocessing import Pool
import numpy as np
from PIL import Image, ImageFilter
from pack import ROOT, soft

W, H, EDGE = 960, 800, 12
HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'moves.json')
base, names = sys.argv[1], sys.argv[2:]
names = names or sorted(os.path.basename(f)[:-5] for f in glob.glob(base + '/*.json'))
where = json.load(open(HERE)) if os.path.exists(HERE) else {}


def flat(p):
    """a picture at the size of the page's, its colours already times how much of them there is, so two can be mixed"""
    a = np.asarray(soft(Image.open(p).convert('RGBA').resize((W, H), Image.LANCZOS))).astype(float) / 255
    return np.dstack([a[..., :3] * a[..., 3:], a[..., 3]])


def strip(n):
    a, b, c, d, how, turn = json.load(open(f'{base}/{n}.json'))
    x, y, r, s = max(0, int(a * W) - EDGE), max(0, int(b * H) - EDGE), min(W, int(c * W) + EDGE + 1), min(H, int(d * H) + EDGE + 1)
    w, h = r - x, s - y
    many = len(glob.glob(f'{base}/{n}~*.png'))
    still, rest = flat(f'{base}/{n}.png')[y:s, x:r], flat(f'{base}/{n}~0.png')[y:s, x:r]
    # the frames end a little inside the strip: nothing is mixed from where they end, or a line would show there
    e = lambda k, lo, hi: np.clip((np.minimum(np.arange(k) - lo, hi - np.arange(k)) - 2) / 8, 0, 1)
    rim = e(h, b * H - y, d * H - y)[:, None] * e(w, a * W - x, c * W - x)[None, :]
    out = Image.new('RGBA', (w * many, h))
    for i in range(many):
        f = flat(f'{base}/{n}~{i}.png')[y:s, x:r] if i else rest
        # only what has moved is taken from the frame: everything else stays the picture's own, grain and all
        moved = Image.fromarray((np.clip((np.abs(f - rest).max(2) - .02) / .05, 0, 1) * 255).astype('uint8'))
        m = np.asarray(moved.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(3))).astype(float) / 255 * rim
        v = still * (1 - m[..., None]) + f * m[..., None]; al = v[..., 3:]
        out.paste(Image.fromarray((np.dstack([np.divide(v[..., :3], al, out=np.zeros_like(v[..., :3]), where=al > .002), al]).clip(0, 1) * 255).round().astype('uint8')), (i * w, 0))
    out.save(f'{ROOT}/media/toys/{n}-m.webp', quality=78, method=4)
    return [x, y, w, h, many, how, *([turn] if turn else [])]


if __name__ == '__main__':
    with Pool(4) as p: where.update(zip(names, p.map(strip, names)))
    json.dump(dict(sorted(where.items())), open(HERE, 'w'), separators=(',', ':'))
    print(len(names), 'strips')
