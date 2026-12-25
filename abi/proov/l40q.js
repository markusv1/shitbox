const fs=require('fs'),D=process.cwd()+'/l4/andmed',L=JSON.parse(fs.readFileSync(D+'/linn.json'));
for(const [i,j,k] of L.tiles){if(i>0||i<-4||j<-10||j>-7)continue;const f=`${D}/t/${i}_${j}.json`;if(!fs.existsSync(f))continue;const t=JSON.parse(fs.readFileSync(f));
for(const b of t.b)if(b[8]||[3,4].includes(b[1]))console.log('B',b[0],L.tanavad[b[6]]||'-',b[7],b[8],'k'+b[1],'s'+b[2],b[3]+'k',b[4]/10,(i*256+b[10][0]/10)|0,(j*256+b[10][1]/10)|0);
for(const o of t.o||[])if(o[4]&&o[0]!=11)console.log('O',o[0],o[4],i*256+o[1]/10|0,j*256+o[2]/10|0,o[3])}
