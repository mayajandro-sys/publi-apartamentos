import numpy as np, wave
SR=44100; DUR=25.0; N=int(SR*DUR)
BPM=96; BEAT=60/BPM; BAR=4*BEAT
rng=np.random.default_rng(7)
L=np.zeros(N); R=np.zeros(N)
def mt(m): return 440*2**((m-69)/12)
def add(sig,start,pan=0.0,gain=1.0):
    i=int(start*SR); 
    if i>=N: return
    s=sig[:N-i]*gain
    L[i:i+len(s)]+=s*np.sqrt((1-pan)/2); R[i:i+len(s)]+=s*np.sqrt((1+pan)/2)
def spectral(x,lo=None,hi=None):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); g=np.ones_like(f)
    if lo: g*=1/(1+(lo/np.maximum(f,1))**4)
    if hi: g*=1/(1+(f/hi)**4)
    return np.fft.irfft(X*g,len(x))
# Progression (F major): Fmaj7, Dm9, Bbmaj7, Csus->C
chords=[[53,57,60,64],[50,57,60,64],[46,57,62,65],[48,55,62,64]]
roots=[41,38,46,48]
def pad(notes,dur):
    t=np.arange(int(dur*SR))/SR; s=np.zeros_like(t)
    for m in notes:
        for d in (-0.08,0.08):
            f=mt(m+12)*2**(d/12)
            s+=np.sin(2*np.pi*f*t)+0.3*np.sin(4*np.pi*f*t)+0.12*np.sin(6*np.pi*f*t)
    env=np.minimum(1,t/0.6)*np.minimum(1,(dur-t)/0.5)
    return s*env*0.018
def ep(m,dur=1.2):
    t=np.arange(int(dur*SR))/SR; f=mt(m)
    I=1.6*np.exp(-t/0.25)
    s=np.sin(2*np.pi*f*t+I*np.sin(2*np.pi*f*t))
    return s*np.exp(-t/0.45)*np.minimum(1,t/0.004)*0.11
def bass(m,dur):
    t=np.arange(int(dur*SR))/SR; f=mt(m)
    s=np.sin(2*np.pi*f*t)+0.25*np.sin(4*np.pi*f*t)
    return s*np.exp(-t/0.9)*np.minimum(1,t/0.01)*np.minimum(1,(dur-t)/0.05)*0.26
def kick():
    t=np.arange(int(0.35*SR))/SR
    f=48+90*np.exp(-t/0.03); ph=2*np.pi*np.cumsum(f)/SR
    return np.sin(ph)*np.exp(-t/0.12)*0.5
def shaker(dur=0.09):
    n=rng.standard_normal(int(dur*SR)); n=spectral(n,lo=6000,hi=12000)
    t=np.arange(len(n))/SR
    return n*np.minimum(1,t/0.008)*np.exp(-t/0.03)*0.09
def rim():
    n=rng.standard_normal(int(0.2*SR)); n=spectral(n,lo=1200,hi=5000)
    t=np.arange(len(n))/SR
    return n*np.exp(-t/0.05)*0.16
arp=[0,2,1,3,2,1,3,2]
nbars=int(np.ceil(DUR/BAR))
for b in range(nbars):
    t0=b*BAR; c=chords[b%4]
    add(pad(c,BAR+0.3),t0,0,1.0)
    full = t0>=2.4
    # electric piano arpeggio (8ths), sparser in intro
    for k in range(8):
        if not full and k%2: continue
        add(ep(c[arp[k]]+12,1.0),t0+k*BEAT/2,(-0.4 if k%2 else 0.4),0.9 if full else 0.7)
    if full:
        add(bass(roots[b%4],BEAT*1.4),t0,0)
        add(bass(roots[b%4],BEAT*0.9),t0+2.5*BEAT,0,0.8)
        add(bass(roots[b%4]+7,BEAT*0.9),t0+3.5*BEAT,0,0.6)
        for k in range(4):
            if k in (0,2): add(kick(),t0+k*BEAT,0)
            if k in (1,3): add(rim(),t0+k*BEAT,0.15)
        for k in range(8):
            add(shaker(),t0+k*BEAT/2+(0.02 if k%2 else 0),0.3,1.0 if k%2 else 0.6)
# riser into the CTA (soft noise swell) and a cymbal-ish wash at 20.2
sw=rng.standard_normal(int(1.2*SR)); sw=spectral(sw,lo=2000,hi=9000); ts=np.arange(len(sw))/SR
add(sw*(ts/1.2)**2*0.05,19.0,0)
# reverb: convolution with decaying noise
def reverb(x):
    n=int(1.8*SR); t=np.arange(n)/SR
    ir=rng.standard_normal(n)*np.exp(-t/0.45); ir=spectral(ir,hi=6000); ir/=np.sqrt(np.sum(ir**2))
    M=len(x)+n; F=1<<int(np.ceil(np.log2(M)))
    y=np.fft.irfft(np.fft.rfft(x,F)*np.fft.rfft(ir,F),F)[:len(x)]
    return y
wl,wr=reverb(L),reverb(R)
L2=L+0.35*wl; R2=R+0.35*wr
# master: fade in/out, soft clip, normalize
t=np.arange(N)/SR
env=np.minimum(1,t/0.3)*np.clip((DUR-t)/2.0,0,1)
L2*=env; R2*=env
peak=max(np.abs(L2).max(),np.abs(R2).max()); L2/=peak; R2/=peak
L2=np.tanh(1.3*L2)/np.tanh(1.3); R2=np.tanh(1.3*R2)/np.tanh(1.3)
out=(np.stack([L2,R2],1)*0.89*32767).astype(np.int16)
with wave.open('/tmp/music/musica.wav','wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes())
print("ok")
