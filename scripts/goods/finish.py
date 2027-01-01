"""The glow round the flames, a calm dark top for the words, and the files the site shows. python finish.py <folder with lamps.png, powder.png, jug.png, cut.png>
Draw those first: python shots.py lamps|powder|jug|cut <out.png> 110 (Blender's own Python module, bpy)."""
import os, sys
import numpy as np
from PIL import Image, ImageFilter
src = sys.argv[1]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'media', 'goods')
os.makedirs(OUT, exist_ok=True)
def glow(im, over, rings):
    a = np.asarray(im).astype(float) / 255
    bright = Image.fromarray((a * np.clip((a.max(2) - over) / (1 - over), 0, 1)[..., None] * 255).astype('uint8'))
    light = sum(np.asarray(bright.filter(ImageFilter.GaussianBlur(r))).astype(float) / 255 * k for r, k in rings)
    return Image.fromarray((np.clip(1 - (1 - a) * (1 - np.clip(light, 0, 1)), 0, 1) * 255).astype('uint8'))
def dark_top(im, part):
    a = np.asarray(im).astype(float)
    ramp = np.linspace(0, 1, int(im.height * part))[:, None, None] ** 1.3
    a[:len(ramp)] *= ramp
    return Image.fromarray(a.astype('uint8'))
get = lambda n, mode='RGB': Image.open(os.path.join(src, n + '.png')).convert(mode)
put = lambda im, n, q=82: im.save(os.path.join(OUT, n + '.webp'), quality=q, method=6)
put(dark_top(glow(get('lamps'), .62, [(10, .5), (34, .55), (90, .5)]), .3), 'lamps')
put(dark_top(get('powder'), .28), 'powder')
put(get('jug'), 'jug')
put(get('cut', 'RGBA'), 'jug-cut', 84)
