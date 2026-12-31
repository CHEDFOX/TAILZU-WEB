"""the small pictures of the day from the film's own frames: python stills.py <graded dir>"""
import sys,os,glob,numpy as np
from PIL import Image,ImageOps
from scipy.ndimage import gaussian_filter
D=sys.argv[1]; O=os.path.dirname(os.path.abspath(__file__))+'/../../media/day/'
def near(n): fs=sorted(glob.glob(D+'/*.png')); return min(fs,key=lambda f:abs(int(f[-8:-4])-n))
def sketch(f,out,seed,g=1.,wash=0):
    a=np.asarray(Image.open(f).convert('L').resize((960,402),Image.LANCZOS)).astype(float)/255; a=gaussian_filter(a**g,1.1)
    e=np.zeros_like(a)
    for s,k,g in ((1.1,1.6,26),(2.2,1.6,15)): d=gaussian_filter(a,s)-gaussian_filter(a,s*k); e=np.maximum(e,np.clip(-d*g-.05,0,1))
    r=np.random.default_rng(seed); tooth=gaussian_filter(r.normal(0,1,a.shape),.8); tooth/=tooth.std()
    yy,xx=np.mgrid[0:402,0:960]
    hatch=lambda ang,p,w:(np.abs(((xx*np.cos(ang)+yy*np.sin(ang)+1.4*gaussian_filter(r.normal(0,1,a.shape),9)*14)%p)/p-.5)<w).astype(float)
    dark=gaussian_filter(1-a,2); h=np.clip((dark-.62)*3,0,1)*hatch(.8,7,.16)*.55+np.clip((dark-.82)*5,0,1)*hatch(-.7,6,.18)*.6
    h=h+wash*np.clip((dark-.66)*5,0,1)*(.8+.2*tooth)
    ink=np.clip(e*1.15+h*(.75+.25*tooth),0,1)*np.clip(.86+.16*tooth,0,1)
    p=.952-.004*tooth; o=p*(1-ink)+.12*ink; Image.fromarray((np.clip(o,0,1)*255).astype('uint8')).save(O+out,quality=78,method=6)
# drawn at 960 wide; the site carries them at 640
for i,(n,g,w) in enumerate(((36,1.,.25),(76,.62,.62),(150,1.,.25))): sketch(near(n),f'sketch-{i+1}.webp',i,g,w)
Image.open(near(40)).convert('L').resize((960,402),Image.LANCZOS).save(O+'shot-1.webp',quality=76,method=6)
def crop(im,cx,cy,h,out):
    w=h*46/56; W,H=im.size; b=(cx*W-w*H/2,cy*H-h*H/2,cx*W+w*H/2,cy*H+h*H/2); im.convert('L').crop([round(v) for v in b]).resize((138,168),Image.LANCZOS).save(O+out,quality=80,method=6)
crop(Image.open(near(40)),.5,.5,.98,'p1.webp'); crop(Image.open(near(92)),.62,.5,.98,'p2.webp'); crop(Image.open(near(170)),.44,.5,.98,'p3.webp')
T=os.path.dirname(os.path.abspath(__file__))+'/../../media/town/'
crop(Image.open(T+'say-2.webp'),.5,.62,.62,'p4.webp'); crop(Image.open(T+'cake-2.webp'),.5,.55,.8,'p5.webp'); crop(Image.open(T+'leave-2.webp'),.45,.6,.72,'p6.webp')
