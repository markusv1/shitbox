#!/usr/bin/env python3
# The raw data of lisa.py: TOORED=folder, run in that folder: python lisa_lae.py transportation segment subtype,class,... (columns as in lisa.py)
# Overture Maps (open data, public bucket): the rows of one type that touch the box, by row-group statistics
import sys,io,re,requests,pickle,os,threading,time
import pyarrow.parquet as pq, pyarrow.compute as pc, pyarrow as pa
from concurrent.futures import ThreadPoolExecutor
H='https://overturemaps-us-west-2.s3.us-west-2.amazonaws.com/';REL='release/2026-12-16.0/';B=(26.66,58.05,27.12,58.36);L=threading.local()
def ses():
    if not hasattr(L,'s'): L.s=requests.Session()
    return L.s
def get(u,h=None):
    for k in range(5):
        try:
            r=ses().get(u,headers=h or {},timeout=30)
            if r.status_code in(200,206): return r
        except Exception as e: err=e
        time.sleep(1+k)
    raise OSError(u)
class F(io.RawIOBase):
    def __init__(s,u,n,tail=None): s.u=u;s.n=n;s.p=0;s.tail=tail
    def seekable(s): return True
    def readable(s): return True
    def seek(s,o,w=0): s.p=o if w==0 else s.p+o if w==1 else s.n+o; return s.p
    def tell(s): return s.p
    def read(s,k=-1):
        if k<0: k=s.n-s.p
        if k==0: return b''
        t=s.n-len(s.tail) if s.tail else s.n
        d=s.tail[s.p-t:s.p-t+k] if s.p>=t else get(s.u,{'Range':f'bytes={s.p}-{s.p+k-1}'}).content
        s.p+=len(d); return d
def main(theme,typ,cols):
    out=f'{typ}.pkl'
    if os.path.exists(out): return
    l=[];tok=''
    while 1:
        x=get(H+f'?list-type=2&prefix={REL}theme={theme}/type={typ}/'+(f'&continuation-token={requests.utils.quote(tok,safe="")}' if tok else '')).text
        l+=[(a,int(b)) for a,b in re.findall(r'<Key>([^<]*)</Key>.*?<Size>(\d+)',x)]; m=re.search('<NextContinuationToken>([^<]*)',x)
        if not m: break
        tok=m[1]
    def one(q):
        k,n=q;u=H+k;tail=get(u,{'Range':f'bytes={max(0,n-600000)}-{n-1}'}).content;f=F(u,n,tail);p=pq.ParquetFile(f);R=[];ix={}
        for i in range(len(p.schema)): ix[p.schema.column(i).path]=i
        for g in range(p.metadata.num_row_groups):
            m=p.metadata.row_group(g);st=lambda c:m.column(ix['bbox.'+c]).statistics
            if st('xmin').min>B[2] or st('xmax').max<B[0] or st('ymin').min>B[3] or st('ymax').max<B[1]: continue
            t=p.read_row_group(g,columns=[c for c in cols if c in p.schema_arrow.names]+['geometry','bbox','id']);b=t['bbox'].combine_chunks()
            t=t.filter(pc.and_(pc.and_(pc.less(b.field('xmin'),B[2]),pc.greater(b.field('xmax'),B[0])),pc.and_(pc.less(b.field('ymin'),B[3]),pc.greater(b.field('ymax'),B[1]))));R+=t.drop(['bbox']).to_pylist()
        return R
    with ThreadPoolExecutor(12) as ex: R=[r for q in ex.map(one,l) for r in q]
    pickle.dump(R,open(out,'wb'));print(typ,len(l),'files',len(R),'rows',flush=True)
main(sys.argv[1],sys.argv[2],sys.argv[3].split(','))
