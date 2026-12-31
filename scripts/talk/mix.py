"""the takes that were kept -> media/day/talk.mp3 (the whole talk, in one small room at night) and talk.json (when each line and word is said, and how loud it is)"""
import json,os,subprocess,numpy as np,librosa,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
SR,FPS=44100,25; OUT=os.path.dirname(os.path.abspath(__file__))+'/../../media/day/talk'
# take, from and until (seconds of the take), pause before it, level in dB, parts to turn down [from, until, dB], when each word begins in the take
TALK=[
 [('y1-0',.06,.86,.5,-24,[],[.13,.35])],
 [('x2-1',.04,1.66,.8,-19,[],[.10,.86,1.02])],
 [('y3-4',.05,4.2,.5,-20,[(0,.75,-8)],[1.0,1.08,1.36,1.6,1.7,2.9,3.02,3.26,3.55,3.65])],
 [('x4-1',.1,2.7,.3,-19,[],[.48,.68,1.27,1.42,1.52,1.62,1.8,1.95,2.14])],
 [('y5-2',.05,2.2,.42,-20,[(0,.7,-3)],[.82,1.08,1.17,1.42,1.5])],
 [('x6-1',.05,3.62,.3,-18,[(0,1.16,-3)],[1.25,2.41,2.56,2.7,3.25])],
 [('y7-2',.06,1.65,.28,-19,[],[.12,.28,.62,.72,.95,1.12])],
 [('x8-1',.05,2.95,.28,-18.5,[],[.11,.5,1.66,1.82,2.1,2.4])],
 [('y9-4',.05,2.15,.0,-20,[],[.72,1.25,1.38,1.46,1.74])],
 [('x10a-4',.05,.95,.45,-20,[],[.1,.3,.42]),('x10b-3',.06,2.4,.5,-22,[],[.11,.42,1.25,1.42,1.62,1.75,1.88])],
]
g=np.random.default_rng(7); db=lambda v:10**(v/20)
def room(secs,high):
    n=int(SR*secs*1.6); t=np.arange(n)/SR; h=g.standard_normal((2,n))*np.exp(-6.9*t/secs); h=sosfilt(butter(2,[180,high],'band',fs=SR,output='sos'),h); d=int(.011*SR); h=np.pad(h,((0,0),(d,0))); return h/np.sqrt((h**2).sum(1,keepdims=True))
ROOM={'x':(room(.24,5200),-19,(.5,.5)),'y':(room(.34,3800),-15.5,(.56,.44))}
cut=[]; lines=[]; t=0.
for parts in TALK:
    a0=None; words=[]
    for name,a,b,gap,lvl,duck,ws in parts:
        t+=gap; x,_=librosa.load(f'takes/{name}.wav',sr=SR); x=sosfilt(butter(2,75,'high',fs=SR,output='sos'),x)
        for p,q,d in duck:
            k=np.zeros(len(x)); k[int(p*SR):int(q*SR)]=1; k=np.convolve(k,np.hanning(int(.05*SR)),'same')/np.hanning(int(.05*SR)).sum(); x*=db(d*k)
        x=x[int(a*SR):int(b*SR)].copy(); f=int(.02*SR); x[:f]*=np.linspace(0,1,f); x[-3*f:]*=np.linspace(1,0,3*f)
        r=librosa.feature.rms(y=x,frame_length=1024,hop_length=512)[0]; x*=db(lvl)/np.sqrt((r[r>r.max()*.12]**2).mean()); cut.append((t,name[0],x)); a0=t if a0 is None else a0; words+=[round(t+w-a,2) for w in ws]; t+=len(x)/SR
    lines.append([round(a0,2),round(t,2),words])
secs=t+1.5; n=int(secs*SR); dry=np.zeros(n); mix=np.zeros((2,n+SR))
for s,who,x in cut:
    i=int(s*SR); dry[i:i+len(x)]+=x; h,wet,pan=ROOM[who]
    for c in(0,1): mix[c,i:i+len(x)]+=x*pan[c]*2; y=fftconvolve(x,h[c])*db(wet); mix[c,i:i+len(y)]+=y[:mix.shape[1]-i]
mix=mix[:,:n]; hush=sosfilt(butter(1,420,'low',fs=SR,output='sos'),g.standard_normal((2,n))); hush*=db(-63)/hush.std(); e=np.ones(n); e[:SR//3]=np.linspace(0,1,SR//3); e[-SR:]=np.linspace(1,0,SR); mix+=hush*e
import pyloudnorm as ln
mix*=db(-17.5-ln.Meter(SR).integrated_loudness(mix.T)); top=db(-1.5); mix=np.where(np.abs(mix)>top*.7,np.sign(mix)*(top*.7+top*.3*np.tanh((np.abs(mix)-top*.7)/(top*.3))),mix)
sf.write('talk.wav',mix.T,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','talk.wav','-codec:a','libmp3lame','-b:a','96k','-map_metadata','-1',OUT+'.mp3'],check=True)
r=np.array([np.sqrt((dry[max(0,int((i-.6)/FPS*SR)):int((i+.6)/FPS*SR)]**2).mean()) for i in range(int(secs*FPS)+1)]); v=np.clip((r/np.percentile(r[r>r.max()*.1],92)),0,1)**.7
json.dump(dict(secs=round(secs,2),fps=FPS,lines=lines,loud=''.join(chr(48+int(round(40*q))) for q in v)),open(OUT+'.json','w')); print(round(secs,2),'s',lines,round(float(np.abs(mix).max()),2),os.path.getsize(OUT+'.mp3')//1024,'KB')
