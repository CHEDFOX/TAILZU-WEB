"""a moving close-up: the still ground, the part that moves laid on it, developed like the stills. comp.py <clip folder> <name> [out.mp4 | sheet.png] [every]"""
import sys,json,glob,os,subprocess,numpy as np
from PIL import Image
from look import read,grade
from export import G,B
D,n,o=sys.argv[1:4]; J=json.load(open(D+'/clip.json')); base=read(D+'/base.exr'); H,W=base.shape; night=int(n[0] in 'ls'); x0,x1,y0,y1=J['box']; lamp=np.maximum(read(D+'/lamp.exr')-base,0) if os.path.exists(D+'/lamp.exr') else None; fs=sorted(glob.glob(D+'/0*.exr'))
def lay(f):
    a=read(f); h,w=a.shape; X=min(W-w,int(x0*W+.5)); Y=min(H-h,int((1-y1)*H+.5)); F=max(3,W//90)
    m=np.ones((h,w),np.float32); r=np.linspace(0,1,F,dtype=np.float32)
    if x0>0: m[:,:F]*=r[None]
    if x1<1: m[:,-F:]*=r[None,::-1]
    if y1<1: m[:F]*=r[:,None]
    if y0>0: m[-F:]*=r[::-1,None]
    L=base.copy(); L[Y:Y+h,X:X+w]=L[Y:Y+h,X:X+w]*(1-m)+a*m
    if lamp is not None: t=int(os.path.basename(f)[:4])/J['n']*6.28318; L=L+lamp*(1+.2*np.sin(2*t+1)+.16*np.sin(3*t)+.12*np.sin(5*t+2)) # candle light comes and goes
    return L
if o.endswith('.png'):
    I=[Image.fromarray(grade(lay(f),G[n],night,.006,7,B.get(n,0))) for f in fs]; s=Image.new('L',(W*2,H*((len(I)+1)//2)),128); [s.paste(i,(k%2*W,k//2*H)) for k,i in enumerate(I)]; s.save(o)
else:
    c=['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','gray','-s',f'{W}x{H}','-r',str(J['fps']),'-i','-','-an','-c:v','libx264','-preset','slow','-crf',os.environ.get('CRF','25'),'-pix_fmt','yuv420p','-movflags','+faststart',o]
    p=subprocess.Popen(c,stdin=subprocess.PIPE); seq=[lay(f) for f in fs]
    if n in('table-2','say-2'): # water without a beginning: the end dissolves into the start
        K=16; seq=[seq[i] if i>=K else seq[i]*(i/K)+seq[len(seq)-K+i]*(1-i/K) for i in range(len(seq)-K)]
    [p.stdin.write(grade(L,G[n],night,.005,seed=i%7,black=B.get(n,0)).tobytes()) for i,L in enumerate(seq)]; p.stdin.close(); p.wait(); print(n,len(seq),os.path.getsize(o)//1024,'KB')
