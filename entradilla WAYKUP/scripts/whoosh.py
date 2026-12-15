# Whoosh sutil sintetizado (ruido filtrado con barrido de frecuencia y paneo L->R)
import numpy as np, wave, sys
SR=48000; DUR=3.0; N=int(SR*DUR)
rng=np.random.default_rng(7)
t=np.arange(N)/SR
def smooth(x): return x*x*(3-2*x)
def env(t0,tp,t1):
    e=np.zeros(N)
    a=(t>=t0)&(t<tp); e[a]=smooth((t[a]-t0)/(tp-t0))
    b=(t>=tp)&(t<t1); e[b]=(1-smooth((t[b]-tp)/(t1-tp)))**1.6
    return e
def bandpass(x,fc,q):
    y=np.zeros_like(x); x1=x2=y1=y2=0.0
    for i in range(len(x)):
        w=2*np.pi*fc[i]/SR; al=np.sin(w)/(2*q); c=np.cos(w)
        b0=al; a0=1+al; a1=-2*c; a2=1-al
        yi=(b0*x[i]-b0*x2-a1*y1-a2*y2)/a0
        x2,x1=x1,x[i]; y2,y1=y1,yi; y[i]=yi
    return y
def event(t0,tp,t1,f0,f1,p0,p1,gain):
    e=env(t0,tp,t1)
    k=np.clip((t-t0)/(t1-t0),0,1); k=smooth(k)
    fc=f0*(f1/f0)**k
    noise=rng.standard_normal(N)
    s=bandpass(noise,fc,0.7)*0.7+bandpass(noise,fc*0.45,0.5)*0.5
    s*=e*gain
    pan=p0+(p1-p0)*k
    l=s*np.cos((pan+1)*np.pi/4); r=s*np.sin((pan+1)*np.pi/4)
    return l,r
l1,r1=event(0.02,0.85,1.65,220,1300,-0.7,0.6,1.0)
l2,r2=event(2.18,2.62,3.0,320,1900,-0.4,0.85,0.85)
L=l1+l2; R=r1+r2
# fundido final para que no haya clic
fade=np.ones(N); fade[-int(0.03*SR):]=np.linspace(1,0,int(0.03*SR)); L*=fade; R*=fade
peak=max(abs(L).max(),abs(R).max()); g=10**(-14/20)/peak
st=np.stack([L*g,R*g],1)
pcm=(st*32767).astype('<i2')
with wave.open(sys.argv[1],'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('ok')
