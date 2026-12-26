# 把語料整理成「一個字一個號碼」，給小語言模型學（只在這台電腦用；上線的只有學好的小模型）
import re,glob,collections,random,json
import numpy as np
S='/tmp/claude-0/s/371507992290/scratchpad/'
random.seed(7)
voc=[l.rstrip('\n').split('\t') for l in open(S+'gec/voc2.txt',encoding='utf8')]
W={v[0].replace('’',"'"):v[1] for v in voc}
ANI=[k for k,c in W.items() if 'Z' in c]
extra=[l.strip() for l in open(S+'gec/extra.txt',encoding='utf8') if l.strip() and l[0]!='#']
XTR=[w for l in extra for w in l.split()]
PL={'mice','puppies','bunnies','ponies','butterflies','foxes','sheeps'}
def ispl(w): return w in PL or (w.endswith('s') and w not in('hamsters-',) and w[:-1] in ANI)
PETS={w for w in ANI if ispl(w)}; PET={w for w in ANI if w not in PETS}|{'kitty','doggy','calf','deer','wolf','elephant','camel','donkey','swan','goose','turkey','spider','ant','bee','bat','otter','seal','kangaroo','puppy','animal'}
PETS|={'kitties','wolves','elephants','camels','donkeys','swans','geese','spiders','ants','bees','bats','otters','seals','kangaroos','animals'}
IRR={"i'm":'i am',"you're":'you are',"we're":'we are',"they're":'they are',"i'll":'i will',"you'll":'you will',"he'll":'he will',"she'll":'she will',"we'll":'we will',"they'll":'they will',"it'll":'it will',"that'll":'that will',"there'll":'there will',"i've":'i have',"you've":'you have',"we've":'we have',"they've":'they have',"don't":'do not',"doesn't":'does not',"didn't":'did not',"can't":'can not',"cannot":'can not',"won't":'will not',"isn't":'is not',"aren't":'are not',"wasn't":'was not',"weren't":'were not',"wouldn't":'would not',"couldn't":'could not',"shouldn't":'should not',"haven't":'have not',"hasn't":'has not',"hadn't":'had not',"mustn't":'must not',"let's":"let's","o'clock":"o'clock",'goodbye':'goodbye','ok':'okay','alright':'okay','everyday':'every day'}
SS={"he's","she's","it's","that's","there's","what's","who's","where's","how's","here's","when's","why's","everything's","everyone's","something's","nothing's","somebody's","someone's","this's"}
DD={"i'd","you'd","he'd","she'd","we'd","they'd","it'd"}
BADT={"ain't",'gonna','wanna','gotta',"'em","'cause","y'all",'dunno','lemme','gimme','em','cuz','thou','thee','thy','ya','yer','goin','nothin','doin','talkin','somethin','lookin','comin'}
PP={'been','got','gotten','had','gone','become','taken','given','grown','done','already','never','always','forgotten','lost','left','finished','changed','started','decided'}
def norm(t):
    t=t.replace('’',"'").replace('‘',"'").replace('“','').replace('”','').replace('"','')
    toks=re.findall(r"[A-Za-z]+(?:'[A-Za-z]+)*|[0-9]+|[,;:.!?]|--|\(|\)",t); out=[]; n=len(toks)
    for i,w in enumerate(toks):
        l=w.lower()
        if l in(',',';'): out.append(','); continue
        if l in(':','--','(',')'): return None
        if l in('.','!','?'): out.append(l); continue
        if l in BADT: return None
        if l.isdigit(): out.append('<num>'); continue
        nx=toks[i+1].lower() if i+1<n else ''
        if l in IRR: out+=IRR[l].split(); continue
        if l in SS: out+=[l[:-2],'has' if nx in('been','got','gotten','had','become','gone') else 'is']; continue
        if l in DD: out+=[l[:-2],'had' if nx in('better','been','had','never','already') else 'would']; continue
        if l.endswith("'s"):
            b=l[:-2]; out+=[(b if (b in W or not w[0].isupper()) else '<name>'),"'s"]; continue
        if "'" in l: return None
        if w[0].isupper() and i>0 and toks[i-1] not in('.','!','?') and l!='i' and l not in W: out.append('<name>'); continue
        out.append(l)
    return out
NAMES=set('tom mary john sami layla ziri yanni mennad alice bob kate jack jane jim bill mike george david ken paul peter nancy emily susan linda jamal rima skura amastan boris leon dan marta igor claudio alberto edmundo fadil james robert michael anna lucy betty fred frank ann sarah emma lisa max sam ben joe harry charlie henry jessica jennifer karen kevin steve tony adam eric kelly rachel laura maria martha helen walter louis ray jerry dave danny johnny jimmy bobby billy eddie joey nick leo oliver ted ralph roger ed al lou annie sally judy julie amy carol diane ellen ruth rose sue tim gina lily mia coco lucky'.split())
def clean(tok):
    o=[]; i=0
    while i<len(tok):
        w=tok[i]
        if w=='guinea' and i+1<len(tok) and tok[i+1] in('pig','pigs'): o.append('<pet>' if tok[i+1]=='pig' else '<pets>'); i+=2; continue
        if w in NAMES and w not in W: w='<name>'
        elif w in PET: w='<pet>'
        elif w in PETS: w='<pets>'
        if w=='<name>' and o and o[-1]=='<name>': i+=1; continue
        o.append(w); i+=1
    return o
def sents(tok):
    cur=[]; 
    for w in tok:
        if w in('.','!','?'):
            while cur and cur[-1]==',': cur.pop()
            if cur: yield cur,('?' if w=='?' else '</s>')
            cur=[]
        else:
            if w==',' and not cur: continue
            cur.append(w)
    if cur: yield cur,'</s>'
import pickle,os
CP=S+'gec/D.pkl'
if os.path.exists(CP): D=pickle.load(open(CP,'rb')); cnt=None
else:
    nat=set(['CK'])
    for l in open(S+'tat/x/user_languages.csv',encoding='utf-8',errors='ignore'):
        f=l.rstrip('\n').split('\t')
        if len(f)>=3 and f[0]=='eng' and f[1]=='5': nat.add(f[2])
    D=collections.Counter(); cnt=collections.Counter(); seen=set()
    def add(txt,src):
        t=norm(txt)
        if not t: return
        t=clean(t)
        for s,e in sents(t):
            if 1<=len(s)<=22: D[' '.join(s)+' '+e]+=1
    for l in open(S+'tat/x/eng.tsv',encoding='utf-8'):
        f=l.rstrip('\n').split('\t')
        if len(f)>=4 and f[3] in nat: add(f[2],'t')
    print('tatoeba native unique',len(D)); 
    for p in glob.glob(S+'tat/cor/**/movie_lines.txt',recursive=True):
        if '__MACOSX' in p: continue
        for l in open(p,encoding='latin-1'):
            f=l.rstrip('\n').split(' +++$+++ ')
            if len(f)>=5 and '...' not in f[4] and '--' not in f[4] and '<' not in f[4]: add(f[4],'c')
    print('all unique',len(D))
    pickle.dump(D,open(CP,'wb'))
closed=set()
for w in list(W)+XTR:
    if w in PET or w in PETS: continue
    t=norm(w)
    if t: closed|=set(clean(t))
closed|={'<pet>','<pets>','<name>',',','</s>','?',"'s",'not','has','would','must'}
wc=collections.Counter()
for s,c in D.items():
    for w in s.split(): wc[w]+=min(c,3)
big=[w for w,c in wc.most_common(4200)]
def suf(w):
    if w in ('<num>',): return w
    if w.endswith('ing'): return '<u-ing>'
    if w.endswith('ed'): return '<u-ed>'
    if w.endswith('ly'): return '<u-ly>'
    if w.endswith('s') and not w.endswith('ss'): return '<u-s>'
    return '<u>'
CL=sorted(closed); V=['<pad>','<s>']+CL+[w for w in big if w not in closed]+[x for x in('<num>','<u-ing>','<u-ed>','<u-ly>','<u-s>','<u>')]
V=list(dict.fromkeys(V)); ix={w:i for i,w in enumerate(V)}; NC=2+len(CL)
print('closed',len(CL),'V',len(V)); miss=[w for w in CL if wc[w]<5]; print('rare closed',miss)
A=[];B=[]
POS={k for k,c in W.items() if 'P' in c}
for s_,c in D.items():
    ws=s_.split(); t=[ix.get(w,-1) for w in ws]; no=sum(1 for i in t if not 0<=i<NC)
    t=[i if i>=0 else ix[suf(w)] for i,w in zip(t,ws)]
    if no==0: B.append((t,min(c,3)+(1 if any(w in POS for w in ws) and ('you' in ws or 'we' in ws or 'my' in ws) else 0)))
    elif no==1 and 3<=len(t)<=16: A.append((t,1))
print('open1',len(A),'closed',len(B)); random.shuffle(A); A=A[:520000]
random.shuffle(A);random.shuffle(B)
def pack(L,name):
    idx=[0];flat=[];w=[]
    for t,c in L: flat+=t; idx.append(len(flat)); w.append(c)
    np.savez(S+'gec/'+name,flat=np.array(flat,np.int32),idx=np.array(idx,np.int64),w=np.array(w,np.int16))
nh=6000; pack(A,'open.npz'); pack(B[nh:],'closed.npz'); pack(B[:nh],'held.npz')
json.dump({'V':V,'NC':NC},open(S+'gec/vocab.json','w'))
