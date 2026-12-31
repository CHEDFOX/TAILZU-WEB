"""out/*.exr -> the site's pictures. export.py [name ...]"""
import sys,os,glob,json,numpy as np
from PIL import Image
from look import read,grade
D=os.path.dirname(os.path.abspath(__file__))+'/../../media/town/'; os.makedirs(D,exist_ok=True)
G={'cake-1':1.0,'cake-2':2.35,'table-1':.95,'table-2':.92,'time-1':1.05,'time-2':1.3,'leave-1':1.55,'leave-2':1.5,'say-1':1.35,'say-2':1.6,'say-3':1.6,'dusk':1.2,'night':1.5,'flash':1.5,'golden':1.12}
B={'cake-1':.045,'cake-2':.05,'table-1':.035,'table-2':.03,'time-1':.06,'time-2':.022,'leave-1':.008,'leave-2':.01,'say-2':.002,'say-3':.002}
T=json.load(open('tones.json')) if os.path.exists('tones.json') else {}
if __name__=='__main__':
  for f in ([f'out/{n}.exr' for n in sys.argv[1:]] or sorted(glob.glob('out/*.exr'))):
      n=os.path.basename(f)[:-4]; k,t=n.rsplit('-',1); L=read(f); big=k in('wide','along'); night=int(n in('leave-1','leave-2','say-1','say-2','say-3') or t in('dusk','night','flash')); g=G.get(n,G.get(t,1.)) if big else G[n]
      if not big: a=grade(L,g,night,.010,7,B.get(n,0)); Image.fromarray(a).save(D+n+'.webp',quality=84,method=6)
      else:
          a=grade(L,g,night,.005); im=Image.fromarray(a); W=im.width
          for w in ((2400,1400) if k=='wide' else (1080,720)): (im if w==W else im.resize((w,round(im.height*w/W)),Image.LANCZOS)).save(f'{D}{k}-{t}-{w}.webp',quality=88 if w>1500 else 84,method=6)
          T[n]=[int(np.median(a[:6])),int(np.median(a[-6:])),im.width,im.height]
      print(n,a.shape,T.get(n,''),os.path.getsize(D+n+'.webp')//1024 if not big else [os.path.getsize(x)//1024 for x in glob.glob(f'{D}{k}-{t}-*.webp')],flush=True)
  json.dump(T,open('tones.json','w'))
