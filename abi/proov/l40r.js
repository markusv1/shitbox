// tile dump around x,z radius
const fs=require('fs'),D=process.cwd()+'/l4/andmed',L=JSON.parse(fs.readFileSync(D+'/linn.json'));const [X,Z,R]=process.argv.slice(2).map(Number);const A='sea lake forest park sand square carpark sport cemetery bare yard field reeds runway'.split(' ');
for(const [i,j] of L.tiles){const f=`${D}/t/${i}_${j}.json`;if(Math.abs(i*256+128-X)>R+300||Math.abs(j*256+128-Z)>R+300||!fs.existsSync(f))continue;const t=JSON.parse(fs.readFileSync(f)),P=p=>{const o=[];for(let m=0;m<p.length;m+=2)o.push([+(i*256+p[m]/10).toFixed(1),+(j*256+p[m+1]/10).toFixed(1)]);return o},near=p=>p.some(q=>Math.hypot(q[0]-X,q[1]-Z)<R);
for(const b of t.b){const p=P(b[10]);if(near(p))console.log('B',b[0],(L.tanavad[b[6]]||'-')+' '+b[7],b[8]||'','k'+b[1]+' s'+b[2]+' f'+b[3]+' h'+b[4]/10+' y'+b[5],'DOOR',b[9].map((v,m)=>m%3==0?(i*256+v/10).toFixed(1):m%3==1?(j*256+v/10).toFixed(1):v).join(','),'PTS',p.map(q=>q.join(',')).join(' '))}
for(const r of t.r){const p=P(r[4]);if(near(p))console.log('R c'+r[0]+' w'+r[1]/10+' l'+r[2],L.tanavad[r[3]]||'-',p.map(q=>q.join(',')).join(' '))}
for(const a of t.a){const p=P(a[1]);if(near(p))console.log('A',A[a[0]],p.map(q=>q.join(',')).join(' '))}
for(const o of t.o||[]){const p=[i*256+o[1]/10,j*256+o[2]/10];if(near([p]))console.log('O',o[0],p.join(','),o[3],o[4])}
const tr=P(t.t).filter(q=>Math.hypot(q[0]-X,q[1]-Z)<R);if(tr.length)console.log('T',tr.map(q=>q.join(',')).join(' '));}
