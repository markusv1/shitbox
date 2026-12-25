const {T,L,kork}=require('./inv.js');const R=[];for(const [k,d] of T){const [i,j]=k.split('_').map(Number);d.r.forEach((r,n)=>{const p=[];for(let m=0;m<r[4].length;m+=2)p.push([i*256+r[4][m]/10,j*256+r[4][m+1]/10]);R.push({k,n,c:r[0],w:r[1]/10,l:r[2],s:L.tanavad[r[3]]||'',p});});}
module.exports={R,T,L,kork};
if(require.main===module){

const lx=(a,b,c,d)=>{const D=(b[0]-a[0])*(d[1]-c[1])-(b[1]-a[1])*(d[0]-c[0]);if(Math.abs(D)<1e-9)return null;const u=((c[0]-a[0])*(d[1]-c[1])-(c[1]-a[1])*(d[0]-c[0]))/D,v=((c[0]-a[0])*(b[1]-a[1])-(c[1]-a[1])*(b[0]-a[0]))/D;return u>.0&&u<1&&v>.0&&v<1?[a[0]+u*(b[0]-a[0]),a[1]+u*(b[1]-a[1]),u,v]:null;};
const S=R.filter(r=>r.l);let no=0;for(const r of S){let len=0;const X=[];for(let m=1;m<r.p.length;m++){const a=r.p[m-1],b=r.p[m],l=Math.hypot(b[0]-a[0],b[1]-a[1]);for(const q of R){if(q===r||q.l===r.l)continue;for(let n=1;n<q.p.length;n++){const c=q.p[n-1],d=q.p[n];if(Math.max(c[0],d[0])<Math.min(a[0],b[0])||Math.min(c[0],d[0])>Math.max(a[0],b[0])||Math.max(c[1],d[1])<Math.min(a[1],b[1])||Math.min(c[1],d[1])>Math.max(a[1],b[1]))continue;const h=lx(a,b,c,d);if(h)X.push([Math.round(len+h[2]*l),'c'+q.c+'l'+q.l,kork(h[0],h[1]).toFixed(1)].join(':'));}}len+=l;}
const e=r.p[r.p.length-1],f=r.p[0];console.log(r.k+'#'+r.n,r.l>0?'B':'T','c'+r.c,'w'+r.w,r.s,Math.round(len)+'m',f.map(Math.round).join(','),'>',e.map(Math.round).join(','),kork(...f).toFixed(1),kork(...e).toFixed(1),'|',X.join(' ')||'-');}

}