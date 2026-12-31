"""the look of a photograph: look.py <in.exr> <out.png> [gain] [night 0|1]"""
import sys,numpy as np,OpenEXR
from PIL import Image
from scipy.ndimage import gaussian_filter
def read(p):
    f=OpenEXR.File(p); c=f.channels(); k=next(iter(c)); a=c[k].pixels; return np.asarray(a,np.float32) if a.ndim==2 else np.asarray(a[...,0],np.float32)
def grade(L,gain=1.,night=0,grain=.012,seed=1,black=0.):
    H,W=L.shape; L=np.nan_to_num(L)*gain; q=np.clip(1-L/.5,0,1); L=np.maximum(0,L-black*q); hi=np.clip(L-(.9 if not night else .55),0,6); L=L+gaussian_filter(hi,W/420)*(.3 if not night else .55)+gaussian_filter(hi,W/70)*(.10 if not night else .3)
    # a film curve: a soft shoulder that reaches white at 1, a short toe
    x=np.clip(L,0,None); y=np.where(x<.55,x,.55+(1-.55)*(1-np.exp(-(x-.55)/(1-.55)))); y=np.clip(y*1.045,0,1)**(1/2.2)
    y=np.clip((y-.035)/.965,0,1); y=y+(y*y*(3-2*y)-y)*(.42 if not night else .3)
    n=gaussian_filter(np.random.default_rng(seed).normal(0,1,(H,W)).astype(np.float32),.6)*1.7; y=y+n*grain*(1-y**3)
    return (np.clip(y,0,1)*255).astype(np.uint8)
if __name__=='__main__': Image.fromarray(grade(read(sys.argv[1]),float(sys.argv[3]) if len(sys.argv)>3 else 1,int(sys.argv[4]) if len(sys.argv)>4 else 0)).save(sys.argv[2])
