import json,time,math,sys,os
import numpy as np, torch, torch.nn as nn, torch.nn.functional as F
torch.set_num_threads(int(os.environ.get('TH','3'))); torch.manual_seed(1); np.random.seed(1)
G='/tmp/claude-0/s/371507992290/scratchpad/gec/'; J=json.load(open(G+'vocab.json')); V=J['V']; NC=J['NC']; NV=len(V); BOS=1
def load(n):
    z=np.load(G+n); return z['flat'].astype(np.int64),z['idx'],z['w']
class LM(nn.Module):
    def __init__(s,nv,e=128,h=384):
        super().__init__(); s.emb=nn.Embedding(nv,e); s.gru=nn.GRU(e,h,batch_first=True); s.pr=nn.Linear(h,e); s.b=nn.Parameter(torch.zeros(nv)); nn.init.normal_(s.emb.weight,std=.08); s.dr=nn.Dropout(.15)
    def forward(s,x,n=None):
        o,_=s.gru(s.dr(s.emb(x))); o=s.dr(s.pr(s.dr(o))); w=s.emb.weight if n is None else s.emb.weight[:n]; b=s.b if n is None else s.b[:n]; return o@w.t()+b
def batches(ds,bs,rng):
    fl,ix,w=ds; L=np.diff(ix); order=np.argsort(L+rng.random(len(L))*1.5,kind='stable'); B=[order[i:i+bs] for i in range(0,len(order),bs)]; rng.shuffle(B)
    for b in B:
        m=int(L[b].max()); x=np.zeros((len(b),m+1),np.int64); x[:,0]=BOS
        for k,i in enumerate(b): x[k,1:1+L[i]]=fl[ix[i]:ix[i+1]]
        yield torch.from_numpy(x),torch.from_numpy(np.minimum(w[b],3).astype(np.float32))
def ev(m,ds,n):
    m.eval(); t=0;c=0;rng=np.random.default_rng(0)
    with torch.no_grad():
        for x,w in batches(ds,512,rng):
            lo=m(x[:,:-1],n); y=x[:,1:]; l=F.cross_entropy(lo.reshape(-1,lo.shape[-1]),y.reshape(-1),ignore_index=0,reduction='sum'); t+=l.item(); c+=(y>0).sum().item()
    m.train(); return t/c
def run(m,sets,ep,lr,n,tag,held,bs=192):
    opt=torch.optim.AdamW(m.parameters(),lr=lr,weight_decay=1e-5,betas=(.9,.99)); tot=ep*sum(math.ceil((len(d[1])-1)/bs) for d in sets); k=0; t0=time.time(); rng=np.random.default_rng(3)
    for e in range(ep):
        its=[batches(d,bs,rng) for d in sets]; cnt=[math.ceil((len(d[1])-1)/bs) for d in sets]; pick=np.concatenate([np.full(c,i) for i,c in enumerate(cnt)]); rng.shuffle(pick); acc=0;ac=0
        for i in pick:
            x,w=next(its[i]); r=k/tot; g=lr*min(1,k/600+.05)*(.5+.5*math.cos(math.pi*r))+1e-5
            for q in opt.param_groups: q['lr']=g
            lo=m(x[:,:-1],n); y=x[:,1:]; l=F.cross_entropy(lo.reshape(-1,lo.shape[-1]),y.reshape(-1),ignore_index=0,reduction='none').reshape(y.shape); ms=(y>0).float()*w[:,None]; l=(l*ms).sum()/ms.sum(); opt.zero_grad(set_to_none=True); l.backward(); nn.utils.clip_grad_norm_(m.parameters(),1.); opt.step(); k+=1; acc+=l.item();ac+=1
            if k%1500==0: print(tag,e,k,'/',tot,'loss %.3f'%(acc/ac),'%.0fs'%(time.time()-t0),flush=True); acc=ac=0
        print(tag,'epoch',e,'held nll %.4f'%ev(m,held,NC),'%.0fs'%(time.time()-t0),flush=True); torch.save(m.state_dict(),G+tag+'.pt')
if __name__=='__main__':
    op=load('open.npz'); cl=load('closed.npz'); he=load('held.npz'); m=LM(NV); print('params closed model',sum(p.numel() for n,p in m.named_parameters() if n not in('emb.weight','b'))+NC*129,flush=True)
    run(m,[op,cl],int(os.environ.get('E1','2')),2.6e-3,None,'s1',he,256)
    run(m,[cl],int(os.environ.get('E2','4')),1.6e-3,NC,'s2',he,256)
    print('完成',flush=True)
