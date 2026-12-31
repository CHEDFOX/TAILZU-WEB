"""the look: deep blacks, light that spills, a soft corner, grain. grade.py <in dir> <out dir> [W H]"""
import sys,os,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
i_,o_=sys.argv[1:3]; W,H=(int(x) for x in sys.argv[3:5]) if len(sys.argv)>4 else (1280,536)
os.makedirs(o_,exist_ok=True)
yy,xx=np.mgrid[-1:1:H*1j,-1:1:W*1j]; vig=1-.42*np.clip((xx**2*.8+yy**2*.5),0,1)**1.3
fs=[f for f in sorted(os.listdir(i_)) if f.endswith('.png')]
for f in fs:
    im=Image.open(f'{i_}/{f}'); a=np.asarray(im).astype(np.float32); a/=65535 if a.max()>255 else 255
    a=np.asarray(Image.fromarray(a).resize((W,H),Image.LANCZOS)).clip(0,1); L=a**2.2
    hi=np.clip(L-.42,0,None); bl=gaussian_filter(hi,W/190)*.55+gaussian_filter(hi,W/48)*.5+gaussian_filter(hi,(W/300,W/11))*.22
    L=L+bl; L=L*(1.0/(1+L*.42))*1.32; a=np.clip(L,0,1)**(1/2.2)
    a=np.clip((a-.055)/.93,0,1); a=a*a*(3-2*a)*.45+a*.55; a*=vig
    n=np.random.default_rng(int(f[:4])).normal(0,1,(H,W)).astype(np.float32); n=gaussian_filter(n,.62)*1.7; a+=n*.020*(.35+1.3*np.sqrt(np.clip(a,0,1))*(1.1-a))
    Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)).save(f'{o_}/{f}')
