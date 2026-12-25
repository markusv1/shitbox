import json,urllib.request,sys
from pyproj import Transformer
from PIL import Image
import io
T=Transformer.from_crs(3301,4326,always_xy=True).transform
g=lambda u:urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'generic research client'}),timeout=60).read()
for ln in open(sys.argv[1]):
    a=ln.split()
    if len(a)<3: continue
    n,x,z=a[0],float(a[1]),float(a[2]);lo,la=T(542000+x,6588000-z)
    j=json.loads(g(f'https://fotoladu.maaruum.ee/paring_db_cluster.php?l=1&a_lat={la-.0035}&a_lng={lo-.007}&u_lat={la+.0035}&u_lng={lo+.007}&m=17').strip())
    F=j['features'];F=[f for f in F if f['properties']['date']>='2023'] or F
    d=lambda f:((f['geometry']['coordinates'][0]-lo)*.51)**2+(f['geometry']['coordinates'][1]-la)**2
    F.sort(key=d);done=set()
    for f in F:
        p=f['properties'];k=p['file'].split('_')[-1]
        if k in done: continue
        done.add(k);
        try: b=g(f"https://fotoladu.maaruum.ee/data/{p['dir']}/hd/{p['file']}")
        except Exception as e: print(n,k,e);continue
        k=k.replace('.jpg','')[:8];open(f'ae/{n}_{k}.jpg','wb').write(b);print(n,k,p['date'],f['geometry']['coordinates'],len(b))
        if len(done)>=(int(a[3]) if len(a)>3 else 1): break
