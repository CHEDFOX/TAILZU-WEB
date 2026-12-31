"""the talk at night, said out loud: say.py [takes of each line] -> takes/<line>-<n>.wav. Keep the best ones, name them in mix.py, and run that.
Needs chatterbox-tts and kokoro-onnx, Chatterbox Turbo's files in m/chatterbox-turbo (MIT) and Kokoro's model.onnx and voices in m/kokoro (Apache 2.0).
The two voices are nobody's: each is a blend of two synthetic ones."""
import sys,os,torch,numpy as np,soundfile as sf,pyloudnorm as ln
from kokoro_onnx import Kokoro
from chatterbox.tts_turbo import ChatterboxTurboTTS
K='m/kokoro/'; v=lambda n:np.fromfile(K+n+'.bin',dtype=np.float32).reshape(-1,1,256)
VOICE={'x':(.6*v('af_heart')+.4*v('af_bella'),"Oh, hey! No, no, I was awake. Honestly? I was just thinking about you. Okay, so tell me everything. Wait, what? No way! That is the best thing I've heard all week."),
       'y':(.6*v('am_puck')+.4*v('am_michael'),"Hey. So, okay, something really stupid happened today. I don't know, I just keep thinking about it. And the worst part is, everybody saw. Yeah. I'm never going back there again.")}
SAY=[('y1','[whispering] You up?'),('y3',"[sigh] I waved back at someone. They weren't waving at me."),('y5','[groan] Turned it into a stretch.'),('y7',"[sarcastic] You're supposed to say it's fine."),('y9',"[chuckle] Okay. It's a bit funny."),
     ('x2','[happy] Always. What happened?'),('x4','[gasp] Oh no. What did you do with the hand?'),('x6',"[laugh] Flawless. I'd have believed it."),('x8',"It's fine. [chuckle] It's also very funny."),('x10a','[happy] There you are.'),('x10b',"[whispering] Now sleep. I'll ring you at seven.")]
os.makedirs('takes',exist_ok=True); np.savez(K+'v.npz',**{k:a for k,(a,_) in VOICE.items()}); k=Kokoro(K+'model.onnx',K+'v.npz')
for n,(_,text) in VOICE.items():
    a,sr=k.create(text,voice=n,speed=.98,lang='en-us'); sf.write(f'voice-{n}.wav',(a*10**((-27-ln.Meter(sr).integrated_loudness(a))/20)).astype(np.float32),sr,subtype='FLOAT')
m=ChatterboxTurboTTS.from_local('m/chatterbox-turbo','cpu'); who=None
for n,text in SAY:
    if n[0]!=who: who=n[0]; m.prepare_conditionals(f'voice-{who}.wav',norm_loudness=False)
    for i in range(int(sys.argv[1]) if len(sys.argv)>1 else 6): torch.manual_seed(sum(map(ord,n))*31+i); sf.write(f'takes/{n}-{i}.wav',m.generate(text,temperature=.75 if n[:3]=='x10' else .8).squeeze().numpy(),m.sr)
