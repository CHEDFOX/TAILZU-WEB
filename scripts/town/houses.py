"""Buildings: a front made of piers, sills and real window recesses, a roof, and what stands on it."""
from kit import *
TONES=['pl0','pl1','pl2','pl3','pl4','pl5','br0','br1']
def materials():
    for i,c in enumerate((.62,.5,.7,.4,.56,.3)): M(f'pl{i}',c,.85,'plaster')
    M('br0',.26,.85,'brick'); M('br1',.17,.85,'brick'); M('trim',.74,.7,'plaster',var=.08); M('stone',.46,.8,'concrete'); M('conc',.56,.8,'concrete',var=.09); M('dark',.03,.5); M('black',.012,.45,coat=.4); M('steel',.35,.35,metal=.8); M('iron',.02,.5)
    M('tile0',.17,.75,'tile'); M('tile1',.11,.75,'tile'); M('tile2',.25,.8,'tile'); M('slate',.085,.5,'slate'); M('flat',.3,.9,'concrete'); M('white',.8,.5); M('frame',.72,.45); M('frameb',.03,.4); M('shut',.12,.6,'louvre'); M('shut1',.33,.6,'louvre'); M('door',.04,.35,coat=.6); M('cloth',.86,.9,var=.05); M('clothb',.02,.9); M('shop',.62,.6,emit=('lamp',1.1)); M('panel',.9,.5,var=0,emit=('desk',1.)); M('screen',.02,.2,var=0,emit=('desk',.32))
    for i in range(8): pane(f'g{i}',(.012,.02,.3,.012,.5,.015,.2,.012)[i],(.05,.14,.3,.42,.6,9,9,9)[i],(1.0,.55,.32,.8,.42,1,1,1)[i])
def window(f,u,v,w,h,r,style='sash',det=2):
    fr='frameb' if style=='black' else 'frame'; B(f,f'g{int(r.random()*8)}',u,u+w,v,v+h,-.22,-.19)
    if det:
        t=.065; B(f,fr,u,u+t,v,v+h,-.2,-.12); B(f,fr,u+w-t,u+w,v,v+h,-.2,-.12); B(f,fr,u,u+w,v+h-t,v+h,-.2,-.12); B(f,fr,u,u+w,v,v+t,-.2,-.12); B(f,fr,u+w/2-.03,u+w/2+.03,v,v+h,-.2,-.13)
        if det>1: B(f,fr,u,u+w,v+h*.68-.025,v+h*.68+.025,-.2,-.135)
    B(f,'trim',u-.1,u+w+.1,v-.1,v,-.2,.13)
def front(f,w,h,floors,gh,fh,wall,r,style,det=2,nb=None,ww=1.12,wh=1.78):
    """the upper floors of a front, f on its face; the ground floor is made by whoever calls"""
    nb=nb or max(2,round(w/2.55)); p=w/nb; ww=min(ww,p*.62); low=gh
    hood=r.random(); shut=r.random()<.3; bal=r.random()<.35; st='black' if r.random()<.3 else 'sash'
    for k in range(floors-1):
        v0=gh+fh*k+(.42 if bal and k==0 else .78); hh=wh+(.36 if bal and k==0 else 0); B(f,wall,0,w,low,v0,-.3,0); low=v0+hh
        for i in range(nb+1): B(f,wall,(i-1)*p+(p+ww)/2 if i else 0,i*p+(p-ww)/2 if i<nb else w,v0,v0+hh,-.3,0)
        for i in range(nb):
            u=i*p+(p-ww)/2; window(f,u,v0,ww,hh,r,st,det)
            if det>1:
                if hood<.6: B(f,'trim',u-.14,u+ww+.14,v0+hh,v0+hh+.2,-.05,.07); 
                if hood<.3: B(f,'trim',u-.24,u+ww+.24,v0+hh+.2,v0+hh+.3,-.05,.2)
            if shut and det: s=ww*.5; m='shut' if hood<.5 else 'shut1'; B(f,m,u-s-.03,u-.03,v0,v0+hh,.01,.06); B(f,m,u+ww+.03,u+ww+s+.03,v0,v0+hh,.01,.06)
            if bal and k==0 and det:
                B(f,'trim',u-.3,u+ww+.3,v0-.16,v0-.02,0,.62)
                for q in range(int((ww+.56)/.13)+1): x=u-.28+q*.13; B(f,'iron',x,x+.022,v0,v0+.86,.56,.582)
                B(f,'iron',u-.3,u+ww+.3,v0+.84,v0+.89,.55,.595); [B(f,'iron',u+a,u+a+.03,v0,v0+.88,0,.58) for a in (-.3,ww+.27)]
    B(f,wall,0,w,low,h,-.3,0)
def cornice(f,w,h,det=2):
    B(f,'trim',-.12,w+.12,h-.16,h+.06,-.3,.42); B(f,'trim',-.06,w+.06,h-.36,h-.16,-.3,.2)
    if det>1: [B(f,'trim',i*.36+.08,i*.36+.22,h-.3,h-.16,.18,.36) for i in range(int(w/.36))]
def chimney(f,u,n,v,h,r):
    B(f,'br0',u-.32,u+.32,v,v+h,n-.62,n+.62); B(f,'trim',u-.4,u+.4,v+h,v+h+.12,n-.7,n+.7)
    for i in range(3): q=n-.4+i*.4; B(f,'tile2',u-.11,u+.11,v+h+.12,v+h+.62,q-.11,q+.11)
def gable(f,w,d,h,rise,m,wall,r,det=2):
    """a roof whose ridge runs along the street"""
    o=.42; s=rise/(d/2); y=h-o*s; t=.16
    for a,b in ((o,-d/2),(-d-o,-d/2)): hexa(f,m,[(-.08,y,a),(w+.08,y,a),(w+.08,h+rise,b),(-.08,h+rise,b),(-.08,y-t,a),(w+.08,y-t,a),(w+.08,h+rise-t,b),(-.08,h+rise-t,b)])
    for u in (0,w-.3): poly(wall,[at(f,*q) for q in [(u,h-.05,0),(u,h-.05,-d),(u,h+rise-t,-d/2),(u+.3,h-.05,0),(u+.3,h-.05,-d),(u+.3,h+rise-t,-d/2)]],[(0,1,2),(5,4,3),(0,3,4,1),(1,4,5,2),(2,5,3,0)])
    B(f,'tile1',-.1,w+.1,h+rise-.08,h+rise+.1,-d/2-.14,-d/2+.14); B(f,'iron',-.1,w+.1,y-.14,y+.02,o-.02,o+.12)
    chimney(f,r.choice((.4,w-.4)),-d/2+r.uniform(-1.5,1.5),h+rise*.55,rise*.45+1.1,r)
    if r.random()<.75:
        nd=max(1,int(w/4)); 
        for i in range(nd):
            u=(i+.5)*w/nd; a=-d*.17; v=h+(-a)*s
            if r.random()<.5: # a dormer
                B(f,wall,u-.85,u+.85,v-.3,v+1.45,a-2.2,a); B(f,f'g{int(r.random()*8)}',u-.52,u+.52,v+.12,v+1.25,a,a+.03); [B(f,'frame',u+q-.035,u+q+.035,v+.1,v+1.3,a,a+.08) for q in (-.55,0,.55)]; B(f,'frame',u-.58,u+.58,v+1.25,v+1.32,a,a+.08); B(f,'trim',u-.65,u+.65,v,v+.1,a,a+.14)
                hexa(f,m,[(u-1.05,v+1.38,a+.25),(u,v+2.05,a+.25),(u,v+2.05,a-3),(u-1.05,v+1.38,a-3),(u-1.05,v+1.26,a+.25),(u,v+1.93,a+.25),(u,v+1.93,a-3),(u-1.05,v+1.26,a-3)]); hexa(f,m,[(u,v+2.05,a+.25),(u+1.05,v+1.38,a+.25),(u+1.05,v+1.38,a-3),(u,v+2.05,a-3),(u,v+1.93,a+.25),(u+1.05,v+1.26,a+.25),(u+1.05,v+1.26,a-3),(u,v+1.93,a-3)])
                poly(wall,[at(f,*q) for q in [(u-.85,v+1.4,a),(u+.85,v+1.4,a),(u,v+1.96,a)]],[(0,1,2)])
            else: # a skylight
                q=-d*.24; hexa(f,'g5',[(u-.45,h-q*s-.45*s+.05,q+.45),(u+.45,h-q*s-.45*s+.05,q+.45),(u+.45,h-q*s+.45*s+.05,q-.45),(u-.45,h-q*s+.45*s+.05,q-.45),(u-.45,h-q*s-.45*s-.05,q+.45),(u+.45,h-q*s-.45*s-.05,q+.45),(u+.45,h-q*s+.45*s-.05,q-.45),(u-.45,h-q*s+.45*s-.05,q-.45)])
def flat(f,w,d,h,wall,r):
    B(f,wall,0,w,h,h+.7,-.25,0); B(f,wall,0,w,h,h+.7,-d,-d+.25); B(f,wall,0,.25,h,h+.7,-d,0); B(f,wall,w-.25,w,h,h+.7,-d,0); B(f,'trim',-.05,w+.05,h+.7,h+.8,-.3,.06); B(f,'flat',.2,w-.2,h,h+.06,-d+.2,-.2)
    for _ in range(int(w*d/55)+1): u=r.uniform(1,w-2.4); n=-r.uniform(2,d-2); a=r.uniform(.8,1.9); B(f,r.choice(('steel','conc','trim')),u,u+a,h,h+r.uniform(.7,1.6),n-a*.8,n)
    if r.random()<.5: u=r.uniform(1,w-3.2); B(f,wall,u,u+2.6,h,h+2.6,-d*.6-2.4,-d*.6); B(f,'dark',u+.7,u+1.5,h,h+2.05,-d*.6,-d*.6+.03)
def shopfront(f,w,gh,wall,r,name=None,awn=None):
    B(f,wall,0,.35,0,gh,-.3,0); B(f,wall,w-.35,w,0,gh,-.3,0); B(f,wall,0,w,gh-.35,gh,-.3,0); fas=r.choice(('black','door','trim','shut1')); B(f,fas,.35,w-.35,gh-1.0,gh-.35,-.3,.08); B(f,'trim',.25,w-.25,gh-.35,gh-.25,-.1,.2)
    dw=1.05; dx=r.choice((.6,w-.6-dw,w/2-dw/2)); B(f,'shop',.35,w-.35,.0,gh-1.0,-.62,-.58); B(f,'door',.35,w-.35,0,.55,-.3,-.05)
    B(f,'g3',.35,w-.35,.55,gh-1.0,-.2,-.19) if r.random()<.5 else B(f,'g0',.35,w-.35,.55,gh-1.0,-.2,-.19)
    n=max(2,int((w-.7)/1.5)); [B(f,'frameb',.35+i*(w-.7)/n-.035,.35+i*(w-.7)/n+.035,.55,gh-1.0,-.22,-.1) for i in range(n+1)]; B(f,'door',dx,dx+dw,.02,2.25,-.24,-.12); B(f,'g1',dx+.16,dx+dw-.16,.35,2.05,-.12,-.1); B(f,'trim',dx+dw-.14,dx+dw-.09,.95,1.25,-.1,-.05)
    if awn or (awn is None and r.random()<.55): awning(f,.3,w-.3,gh-1.0,1.35,r.random()<.5)
def awning(f,u0,u1,v,out_,stripes=True,m=('cloth','clothb'),drop=.62):
    k=max(3,int((u1-u0)/.34)); s=(u1-u0)/k
    for i in range(k):
        a,b=u0+i*s,u0+(i+1)*s; c=m[i%2] if stripes else m[1]; hexa(f,c,[(a,v,.08),(b,v,.08),(b,v-drop,out_),(a,v-drop,out_),(a,v-.03,.08),(b,v-.03,.08),(b,v-drop-.03,out_),(a,v-drop-.03,out_)]); B(f,c,a,b,v-drop-.26+(.05 if i%2 else 0),v-drop,out_-.02,out_)
def ground(f,w,gh,wall,r,nb):
    """a house at street level: a door and windows"""
    p=w/nb; d=r.randrange(nb); B(f,'stone',0,w,0,.45,-.28,.05)
    for i in range(nb):
        u=i*p; a=1.1
        if i==d: q=(p-1.15)/2; B(f,wall,u,u+q,0,gh,-.3,0); B(f,wall,u+q+1.15,u+p,0,gh,-.3,0); B(f,wall,u+q,u+q+1.15,2.75,gh,-.3,0); B(f,'door',u+q,u+q+1.15,.15,2.3,-.24,-.16); B(f,'g0',u+q,u+q+1.15,2.36,2.75,-.22,-.19); B(f,'stone',u+q-.1,u+q+1.25,0,.15,-.3,.35); [B(f,'trim',u+q+e,u+q+e+.14,0,2.85,-.05,.1) for e in (-.14,1.15)]; B(f,'trim',u+q-.25,u+q+1.4,2.85,3.02,-.05,.32)
        else: q=(p-a)/2; B(f,wall,u,u+q,0,gh,-.3,0); B(f,wall,u+q+a,u+p,0,gh,-.3,0); B(f,wall,u+q,u+q+a,0,1.05,-.3,0); B(f,wall,u+q,u+q+a,2.8,gh,-.3,0); window(f,u+q,1.05,a,1.75,r)
def terrace(f,w,d,floors,r,det=2,roof=None,shop=None,wall=None):
    wall=wall or r.choice(TONES); gh=r.uniform(3.5,3.9); fh=r.uniform(2.95,3.2); h=gh+fh*(floors-1)+.45; nb=max(2,round(w/2.55))
    B(f,wall,0,w,0,h,-d,-.3)
    if det>1 and (shop if shop is not None else r.random()<.6): shopfront(f,w,gh,wall,r)
    elif det: ground(f,w,gh,wall,r,nb)
    else: B(f,wall,0,w,0,gh,-.3,0)
    front(f,w,h,floors,gh,fh,wall,r,'',det,nb)
    if det>1: B(f,'trim',-.02,w+.02,gh-.02,gh+.16,-.1,.12); B(f,'iron',w-.12,w-.02,.2,h-.4,0,.1)
    # windows on the back and the sides are only holes in the wall
    bk=turn(f,w,-d,math.pi); [B(bk,f'g{int(r.random()*8)}',(i+.3)*w/nb,(i+.7)*w/nb,1+fh*k,2.7+fh*k,0,.03) for i in range(nb) for k in range(floors)]
    if roof=='flat' or (roof is None and r.random()<.16): cornice(f,w,h,det); flat(f,w,d,h,wall,r)
    else: cornice(f,w,h-.1,det); gable(f,w,d,h,r.uniform(2.6,3.5)*(d/11),r.choice(('tile0','tile0','tile1','tile2','slate')),wall,r,det)
    return h
def hotel(f,w,d,r):
    """the grand one: a portico, balconies, a steep slate roof"""
    gh=4.6; fh=3.35; fl=5; h=gh+fh*(fl-1)+.5; wall='pl2'; B(f,wall,0,w,0,h,-d,-.3); nb=11; p=w/nb
    front(f,w,h,fl,gh,fh,wall,r,'',2,nb,1.25,2.05); cornice(f,w,h)
    for i in range(1,nb,2): B(f,'trim',i*p-.16,i*p+.16,gh+.2,h-.4,0,.1)
    [B(f,'trim',-.05,w+.05,gh+fh*k-.04,gh+fh*k+.12,-.1,.12) for k in range(fl-1)]
    for i in range(nb):  # tall lit rooms at street level
        u=i*p+.28; B(f,wall,i*p,u,0,gh,-.3,0); B(f,wall,u+p-.56,(i+1)*p,0,gh,-.3,0); B(f,wall,u,u+p-.56,3.7,gh,-.3,0); B(f,'shop' if i!=5 else 'dark',u,u+p-.56,.1,3.7,-.5,-.46); B(f,'g0',u,u+p-.56,.1,3.7,-.2,-.19); [B(f,'frameb',u+e*(p-.56)-.03,u+e*(p-.56)+.03,.1,3.7,-.22,-.12) for e in (0,.33,.67,1)]; B(f,'frameb',u,u+p-.56,2.7,2.78,-.22,-.12)
    # the roof
    H=3.4; i_=1.5; hexa(f,'slate',[(-.1,h,.1),(w+.1,h,.1),(w-i_,h+H,-i_),(i_,h+H,-i_),(-.1,h,-d-.1),(w+.1,h,-d-.1),(w-i_,h+H,-d+i_),(i_,h+H,-d+i_)]); B(f,'trim',i_-.1,w-i_+.1,h+H-.02,h+H+.14,-d+i_-.1,-i_+.1); B(f,'tile1',i_+.3,w-i_-.3,h+H+.1,h+H+.2,-d+i_+.3,-i_-.3)
    for i in range(nb):
        if i%2: continue
        u=(i+.5)*p; B(f,'trim',u-.8,u+.8,h+.5,h+2.5,-1.6,-.1); B(f,f'g{int(r.random()*8)}',u-.5,u+.5,h+.75,h+2.2,-.1,-.07); [B(f,'frame',u+q-.035,u+q+.035,h+.7,h+2.25,-.1,-.02) for q in(-.52,0,.52)]; hexa(f,'slate',[(u-.95,h+2.45,.1),(u,h+3.05,.1),(u,h+3.05,-2),(u-.95,h+2.45,-2),(u-.95,h+2.35,.1),(u,h+2.95,.1),(u,h+2.95,-2),(u-.95,h+2.35,-2)]); hexa(f,'slate',[(u,h+3.05,.1),(u+.95,h+2.45,.1),(u+.95,h+2.45,-2),(u,h+3.05,-2),(u,h+2.95,.1),(u+.95,h+2.35,.1),(u+.95,h+2.35,-2),(u,h+2.95,-2)]); poly('trim',[at(f,*q) for q in[(u-.8,h+2.4,-.1),(u+.8,h+2.4,-.1),(u,h+2.98,-.1)]],[(0,1,2)])
    for u in (3,w/2-5,w/2+5,w-3): chimney(f,u,-d/2,h+H,1.8,r)
    # the portico, its lamps, the carpet
    c=w/2; [put(lathe([(.0,0),(.34,0),(.34,.16),(.25,.24),(.235,1.8),(.2,3.5),(.27,3.62),(.32,3.72),(.32,3.85),(0,3.85)],28,name='col'),'trim',at(f,c+x,.3,3.3)) for x in(-4,-2.4,2.4,4)]; [put(lathe([(.0,0),(.34,0),(.34,.16),(.25,.24),(.2,3.5),(.32,3.72),(.32,3.85),(0,3.85)],28,name='col'),'trim',at(f,c+x,.3,.4)) for x in(-4,4)]
    B(f,'trim',c-4.7,c+4.7,4.15,4.75,0,3.9); B(f,'trim',c-4.85,c+4.85,4.75,4.95,0,4.05); [B(f,'stone',c-4.8-k*.35,c+4.8+k*.35,.3-.15*(k+1),.3-.15*k,0,3.9+k*.35) for k in range(2)]; B(f,'clothb',c-1.1,c+1.1,.29,.312,0,4.4)
    for x in(-4.6,4.6): B(f,'iron',c+x-.03,c+x+.03,4.95,5.7,3.8,3.86)
    for q in range(40): x=c-4.7+q*.24; B(f,'trim',x-.05,x+.05,4.95,5.65,3.72,3.86)
    B(f,'trim',c-4.8,c+4.8,5.62,5.78,3.66,3.94); words('HOTEL',.62,at(f,c,4.45,3.93),(math.pi/2,0,math.atan2(f[4],f[3])),'black',.03)
    # its name on the roof, on a steel frame
    y=h+H+.3
    for x in range(-6,7,2): B(f,'iron',c+x-.05,c+x+.05,y,y+2.9,-3.05,-2.95); hexa(f,'iron',[(c+x-.04,y,-5),(c+x+.04,y,-5),(c+x+.04,y+2.4,-3),(c+x-.04,y+2.4,-3),(c+x-.04,y,-5.08),(c+x+.04,y,-5.08),(c+x+.04,y+2.32,-3),(c+x-.04,y+2.32,-3)])
    [B(f,'iron',c-6.2,c+6.2,y+q,y+q+.07,-3.0,-2.92) for q in(.5,2.6)]; words('GRAND HOTEL',2.05,at(f,c,y+1.55,-2.86),(math.pi/2,0,0),'sign',.06)
def room(f,w,v0,v1,r):
    """a floor of desks, late in the afternoon"""
    B(f,'pl2',.3,w-.3,v0,v1,-8.2,-8.15); B(f,'flat',.3,w-.3,v0-.02,v0,-8.2,-.7); B(f,'white',.3,w-.3,v1-.03,v1,-8.2,-.7); [B(f,'pl2',a,a+.05,v0,v1,-8.2,-.7) for a in(.3,w-.35)]
    for i in range(7): u=1.6+i*3.5; [B(f,'panel',u,u+1.9,v1-.06,v1-.03,n,n+.22) for n in(-2.6,-5.4)]
    for i in range(6):
        u=1.2+i*4.1
        for n in(-3.4,-6.2):
            B(f,'white',u,u+3.0,v0+.7,v0+.74,n-.75,n); [B(f,'steel',u+a,u+a+.04,v0,v0+.7,n-.7,n-.05) for a in(.05,2.9)]
            for j in range(2): q=u+.35+j*1.45; B(f,'black',q,q+.62,v0+.86,v0+1.22,n-.4,n-.37); B(f,'screen',q+.02,q+.6,v0+.88,v0+1.2,n-.405,n-.4); B(f,'black',q+.28,q+.34,v0+.74,v0+.9,n-.42,n-.36); B(f,'paper',q+.7,q+.92,v0+.74,v0+.742+r.random()*.05,n-.4,n-.1)
    for u in(.9,w-1.4,w/2): B(f,'black',u,u+.45,v0,v0+1.9,-8.1,-7.7)
    B(f,'wood',w*.3,w*.3+1.1,v0,v0+2.15,-8.14,-8.1); B(f,'wood',w*.72,w*.72+1.1,v0,v0+2.15,-8.14,-8.1)
def office(f,w,d,floors,r):
    """concrete and glass: everybody is still at their desks"""
    gh=5; fh=3.5; nx=11; p=w/nx; h=gh+fh*floors; y0,y1=gh+fh*3,gh+fh*4; B(f,'conc',.3,w-.3,gh-.3,y0+.2,-d,-.9); B(f,'conc',.3,w-.3,y1-.1,h,-d,-.9); B(f,'conc',.3,w-.3,y0,y1,-d,-8.2); room(f,w,y0+.2,y1-.1,r); B(f,'conc',0,w,h,h+1.1,-d-.1,.15); B(f,'flat',.5,w-.5,h+1.1,h+1.15,-d+.4,-.4)
    for k in range(floors+1): B(f,'conc',0,w,gh+fh*k-.35,gh+fh*k+.2,-1,.12)
    for side,ln in ((f,w),(turn(f,w,0),d)):
        n=round(ln/p)
        for i in range(n+1): B(side,'conc',i*ln/n-.17,i*ln/n+.17,0,h,-.9,.2)
        for k in range(floors):
            for i in range(n):
                u=i*ln/n+.17; q=ln/n-.34; v=gh+fh*k+.2; vv=fh-.55; m='vitrine' if k==3 and side is f else f'g{int(r.random()*3)}' if r.random()<.3 else f'g{5+int(r.random()*3)}'
                B(side,m,u,u+q,v,v+vv,-.62,-.6); [B(side,'frameb',u+e*q-.025,u+e*q+.025,v,v+vv,-.62,-.52) for e in(0,.5,1)]; B(side,'frameb',u,u+q,v+.75,v+.79,-.62,-.52)
                if r.random()<.35 and m!='vitrine': B(side,'cloth',u+.03,u+q-.03,v+vv*r.uniform(.3,.8),v+vv,-.59,-.57)
    B(f,'shop',.4,w-.4,.1,gh-.4,-3.2,-3.1); B(f,'g0',.3,w-.3,.1,gh-.4,-1.2,-1.18); [B(f,'frameb',i*1.5+.3,i*1.5+.36,.1,gh-.4,-1.22,-1.1) for i in range(int(w/1.5))]; B(f,'frameb',.3,w-.3,2.6,2.68,-1.22,-1.1); [B(f,'conc',i*p-.3,i*p+.3,0,gh,-.75,-.1) for i in range(0,nx+1,2)]
    for _ in range(7): u=r.uniform(2,w-5); n=-r.uniform(3,d-4); a=r.uniform(1.4,3.4); B(f,r.choice(('steel','trim','conc')),u,u+a,h+1.1,h+1.1+r.uniform(1,2.4),n-a*.7,n)
    return h
def tower(f,w,d,h,r):
    """the far shore: only its weight and its windows count"""
    k=r.randrange(4); m=f'tw{k}'; B(f,m,0,w,0,h,-d,0)
    if r.random()<.6: a=w*r.uniform(.12,.25); B(f,m,a,w-a,h,h*1.12+3,-d+a,-a)
    if r.random()<.35: B(f,'iron',w/2-.15,w/2+.15,h,h*1.12+r.uniform(8,20),-d/2-.15,-d/2+.15)
    B(f,'conc',-.2,w+.2,h,h+1.2,-d-.2,.2)
def towers():
    for i,(c,bx,bz,gx,gz) in enumerate(((.5,2.2,3.3,.42,.5),(.24,1.5,3.3,.2,.42),(.4,2.6,3.2,.3,.58),(.62,1.9,3.4,.5,.45))):
        m=bpy.data.materials.new(f'tw{i}'); m.use_nodes=True; k=N(m.node_tree); p=k.n['Principled BSDF']; MAT[f'tw{i}']=m; x,y,z=k.xyz(k.pos()); a=k.m('DIVIDE',k.m('ADD',x,y),bx); b=k.m('DIVIDE',z,bz)
        glass=k.m('MULTIPLY',k.m('GREATER_THAN',k.m('FRACT',a),gx),k.m('GREATER_THAN',k.m('FRACT',b),gz)); wn=k.new('TexWhiteNoise',noise_dimensions='2D'); k.l.new(k.vec(k.m('FLOOR',a),k.m('FLOOR',b),0.0),wn.inputs['Vector']); v=wn.outputs[0]; wn2=k.new('TexWhiteNoise',noise_dimensions='2D'); k.l.new(k.vec(k.m('FLOOR',b),k.m('FLOOR',a),0.0),wn2.inputs['Vector'])
        col=k.m('ADD',k.m('MULTIPLY',k.m('SUBTRACT',1.0,glass),c),k.m('MULTIPLY',glass,k.m('MULTIPLY',v,.09))); q=k.new('CombineColor'); [k.l.new(col,q.inputs[j]) for j in range(3)]; k.l.new(q.outputs[0],p.inputs['Base Color']); k.l.new(k.m('SUBTRACT',.75,k.m('MULTIPLY',glass,.65)),p.inputs['Roughness'])
        p.inputs['Emission Color'].default_value=(1,1,1,1); on=k.m('LESS_THAN',v,k.m('MULTIPLY',k.g('lit'),.34)); k.l.new(k.m('MULTIPLY',k.m('MULTIPLY',on,glass),k.m('ADD',.12,k.m('MULTIPLY',wn2.outputs[0],.5))),p.inputs['Emission Strength']); hazed(m,p.outputs[0])
