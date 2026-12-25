// Plays level 4 as a person does: real taps, real stick, the plain page. Written for testers (Claude sessions). How to: qa/LOEMIND.md
const http=require('http'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const os=require('os'),ROOT=path.resolve(process.env.PUU||path.join(__dirname,'..')),S=process.env.QATMP||path.join(os.tmpdir(),'shitbox-qa'),D=S+'/run';fs.mkdirSync(D,{recursive:true});
const [,,a0,...rest]=process.argv;
const HELP=`node qa/mang.js start NAME phone|land|oma|kitsas|pc [--test]   opens level4.html fresh (phone 390x664 touch, land 734x343 touch, oma 863x360 touch, kitsas 360x640 touch, pc 1280x720)
   PUU=folder  another copy of the game      --test  the clock stands still, only the commands move it
node qa/mang.js NAME CMD:
 state                what the player sees: buttons, todo, arrow, toasts, speech, money, mode, faults
 shot [file]          screenshot (returns path; Read it)
 who habe|kerb|euro|vargas|boge ; go ; cont           menu
 tap TEXT             real tap on the visible button containing TEXT (any button on the page)
 press TEXT           real tap on a WHITE action button only, .4 s of game pass
 hit TEXT             the same, no time passes: with --test press at the right moment: step .05, look, hit
 step SEC             game goes on (with --test in steps of 1/30 s, drawn)
 wait SEC             the same
 stick X Y SEC        hold the joystick (x right, y forward, -1..1); pc: WASD
 follow [SEC]         walk/drive the way the on-screen arrow points till near / stuck / new button / SEC game seconds
 drive [SEC] [KMH]    in a car: steer by the on-screen arrow like a careful player, backs off when against something; default 45 km/h
 to X Z [SEC]         walk towards city coordinates in straight line
 room X Z [SEC]       walk towards room-local metres (inside a place)
 look DX DY           drag the picture
 jump ; key CODE [SEC]
 close                closes the page and opens again with the save (then: cont)
 eval 'JS'            window.game G S P W available as game.* (READ ONLY use in play)
 log                  console errors, page errors, 404s, plugin faults
 quit`;
if(!a0){console.log(HELP);process.exit()}
const sock=n=>`${D}/${n}.port`;
if(a0=='start'){const [n,...o]=rest;try{fs.unlinkSync(sock(n))}catch{};const l=fs.openSync(`${D}/${n}.log`,'w');spawn(process.execPath,[__filename,'__d',n,...o],{detached:true,stdio:['ignore',l,l]}).unref();const t=Date.now();const w=setInterval(()=>{if(fs.existsSync(sock(n))){console.log('ready');clearInterval(w)}else if(Date.now()-t>55000||/Error/.test(fs.readFileSync(`${D}/${n}.log`,'utf8'))){console.log(fs.readFileSync(`${D}/${n}.log`,'utf8'));process.exit(1)}},300)}
else if(a0=='__d')daemon();
else{const [c,...a]=rest;const r=http.request({port:+fs.readFileSync(sock(a0),'utf8'),method:'POST'},q=>{let s='';q.on('data',d=>s+=d);q.on('end',()=>console.log(s))});r.on('error',e=>console.log('daemon gone: '+e.message));r.end(JSON.stringify([c||'state',a]))}
// the two fonts of the page, fetched once, so that texts are as wide as for the players
function fondid(){const F=S+'/font',f=F+'/local.css';if(fs.existsSync(f))return fs.readFileSync(f,'utf8');try{const {execFileSync}=require('child_process'),curl=a=>execFileSync('curl',['-fsS','--max-time','20',...a]);fs.mkdirSync(F,{recursive:true});let c=String(curl(['-A','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130 Safari/537.36','https://fonts.googleapis.com/css2?family=Lilita+One&family=PT+Sans:wght@400;700&display=swap'])),i=0;c=c.replace(/https:\/\/fonts\.gstatic[^)]*/g,u=>{fs.writeFileSync(`${F}/${++i}.woff2`,curl([u]));return`/__font/${i}.woff2`});fs.writeFileSync(f,c);return c}catch{console.log('no fonts: texts may be a little wider or narrower');return''}}
async function daemon(){
 const [n,size='phone',...f]=rest,test=f.includes('--test');const {server,nimekiri}=require(ROOT+'/tools/l4/pilt.js');const pw=require('playwright');
 const nk=nimekiri(ROOT),css=fondid();
 // the plain page: same loop, real time; when the software renderer is slow the game does several steps per picture so that a game second stays a second. window.game always there for reading
 const muuda=(f,d)=>{if(f=='l4/nimekiri.json')return nk.json;if(f.startsWith('__font/'))return fs.readFileSync(S+'/font/'+f.slice(7));if(f=='level4.html')return String(d).replace(/https:\/\/fonts\.googleapis[^"]*/,'/__font.css');if(f=='__font.css')return css;
  if(f=='level4.js'){let s=String(d);const r=(a,b)=>{if(!s.includes(a))throw Error('patch: '+a);s=s.replace(a,()=>b)};
   r('if (TEST) window.game =','window.game =');
   r(s.includes("last = n; requestAnimationFrame(loop); frame(dt); }")?"function loop(n) { const dt = Math.min(.05, (n - last) / 1000); last = n; requestAnimationFrame(loop); frame(dt); }":"function loop(n) { const dt = Math.min(.05, (n - last) / 1000); last = n; frame(dt); requestAnimationFrame(loop); }","function loop(n) { let left = Math.min(.8, (n - last) / 1000); last = n; while (left > .001) { const dt = Math.min(.05, left); left -= dt; window.__nodraw = left > .001; window.__gt = (window.__gt || 0) + dt; window.__bot?.(dt); frame(dt); } requestAnimationFrame(loop); }");
   if(s.includes('function pilt() { '))r('function pilt() { ','function pilt() { if (window.__nodraw) return; ');else r('if (!TEST) { W.joonista(R, cam);','if (!TEST && !window.__nodraw) { W.joonista(R, cam);');return s}
  return null};
 const s=await server(ROOT,muuda),U=`http://127.0.0.1:${s.address().port}/`;const V={phone:[390,664,1],land:[734,343,1],oma:[863,360,1],kitsas:[360,640,1],pc:[1280,720,0]}[size];
 const b=await pw.chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
 const c=await b.newContext({viewport:{width:V[0],height:V[1]},...(V[2]?{hasTouch:true,isMobile:true}:{})});let p,cdp,bad=[];
 async function open(){p=await c.newPage();p.setDefaultTimeout(30000);bad=[];p.on('pageerror',e=>bad.push('pageerror '+e.message+' '+String(e.stack).slice(0,300)));p.on('console',m=>m.type()=='error'&&bad.push('console '+m.text().slice(0,300)));p.on('response',r=>r.status()>399&&!r.url().includes('favicon')&&bad.push('404 '+r.url()));cdp=await c.newCDPSession(p);await p.goto(U+'level4.html'+(test?'#test':''));await p.waitForFunction(()=>window.game&&!document.getElementById('load'),null,{timeout:45000}).catch(async e=>{throw Error('did not open: '+bad.join(' ; ')+' load='+await p.evaluate(()=>document.getElementById('load')?.textContent+' game='+!!window.game))});await p.evaluate(LIB)}
 const LIB=()=>{const Q=window.QA={T:[]};const seen=new WeakSet();new MutationObserver(()=>{for(const e of document.querySelectorAll('#toasts div,#fx div,#fx span,#big,#kainus'))if(e.textContent.trim()&&(!seen.has(e)||e.__t!=e.textContent)){seen.add(e);e.__t=e.textContent;Q.T.push(e.textContent.trim());if(Q.T.length>60)Q.T.shift()}for(const e of document.querySelectorAll('#says div'))if(e.textContent.trim()&&e.__t!=e.textContent){e.__t=e.textContent;Q.T.push('"'+e.textContent.trim()+'"')}}).observe(document.body,{childList:true,subtree:true,characterData:true});
  Q.vis=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>3&&r.height>3&&s.visibility!='hidden'&&s.display!='none'&&+s.opacity>.05&&r.right>0&&r.bottom>0&&r.left<innerWidth&&r.top<innerHeight};
  Q.btn=()=>[...document.querySelectorAll('button,[role=button]')].filter(Q.vis).map(e=>{const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,h=document.elementFromPoint(Math.min(innerWidth-1,Math.max(0,x)),Math.min(innerHeight-1,Math.max(0,y)));return{t:e.textContent.replace(/\s+/g,' ').trim(),id:e.id,x:Math.round(x),y:Math.round(y),r:[r.left,r.top,r.right,r.bottom].map(Math.round),cov:h&&(e===h||e.contains(h)||h.contains(e))?0:(h?(h.id||h.tagName+':'+h.textContent.slice(0,20)):'offscreen')}});
  Q.arrow=()=>{const e=document.getElementById('suund');if(!e||e.hidden||!Q.vis(e))return null;const i=e.querySelector('i'),m=new DOMMatrix(getComputedStyle(i).transform),m2=new DOMMatrix(getComputedStyle(i).rotate&&getComputedStyle(i).rotate!='none'?`rotate(${getComputedStyle(i).rotate})`:'none');return{t:e.textContent.trim(),deg:Math.round(Math.atan2(m.b,m.a)*57.3+Math.atan2(m2.b,m2.a)*57.3)}};
  Q.bot={on:0,k:45,v:0,back:0,still:0,n:0,hits:0,why:''};
  // a careful driver at the stick, every frame: arrow for the way, brakes for what moves in front, looks for walls
  window.__bot=dt=>{const D=Q.bot,g=game,P=g.P,c=g.car,J=g.joy;if(!D.on)return;if(!P.car||g.S.mode!='play'||P.sc){J.x=J.y=0;return}
   const v=c.s*3.6,V=Math.abs(v);if(Math.abs(c.s-(D.ps??c.s))>3)D.hits++;D.ps=c.s;
   if(D.stop){J.x=0;J.y=V<1.5?0:v>0?-1:1;return}
   D.at=(D.at||0)-dt;if(D.at<0){D.at=.1;const a=Q.arrow();D.w=a?g.cv.yaw-a.deg/57.3:D.w}if(D.w==null){J.x=0;J.y=V>1?-1:0;return}
   let r=Math.atan2(Math.sin(D.w-c.face),Math.cos(D.w-c.face));
   if(D.back>0){D.back-=dt;J.x=r>0?1:-1;J.y=-1;return}
   const free=(da,L)=>{for(let s=2.8;s<L;s+=1.2){const a=c.face+da,x=c.p.x+Math.sin(a)*s,z=c.p.z+Math.cos(a)*s;if(World.hits(x,c.p.y+.7,z,.9,.6))return s}return L};
   let L=Math.max(7,V/3.6*1.3+5);const f0=free(0,L),fr=free(r>0?.35:-.35,8),l=free(.35,8),rr=free(-.35,8);if(f0<L&&Math.abs(r)<.5)r=l>rr?.5:-.5;else if(fr<4.5)r*=.3;
   let lim=Math.abs(r)>.9?14:Math.abs(r)>.45?22:Math.abs(r)>.22?34:D.k;if(f0<L)lim=Math.min(lim,Math.max(8,f0*2.2));
   let ees=0;for(const o of World.liikuv){if(o===c||!o.p||Math.abs((o.p.y??c.p.y)-c.p.y)>4)continue;const dx=o.p.x-c.p.x,dz=o.p.z-c.p.z,q=dx*Math.sin(c.face)+dz*Math.cos(c.face),k=Math.abs(dx*Math.cos(c.face)-dz*Math.sin(c.face));if(q>1&&q<6+V*.35+(o.l||1)&&k<1.05+(o.w||.5)+q*.015){ees=1;lim=Math.min(lim,q<6+(o.l||1)?0:12)}}
   if(V<2)D.still+=dt;else D.still=0;if(D.still>(ees?7:1.8)){D.still=0;D.back=1.6;D.n++}
   J.x=Math.max(-1,Math.min(1,-r*1.5));J.y=V>lim+4?-.8:V>lim?0:.9};
  Q.state=()=>{const g=game,S=g.S,P=g.P,B=Q.btn(),over=[];for(let i=0;i<B.length;i++)for(let j=0;j<i;j++){const a=B[i].r,b=B[j].r,w=Math.min(a[2],b[2])-Math.max(a[0],b[0]),h=Math.min(a[3],b[3])-Math.max(a[1],b[1]);if(w>3&&h>3)over.push(B[i].t+' x '+B[j].t+` ${w}x${h}`)}
   let loc='';if(World.tuba){const l=World.kohalik(World.tuba,P.p.x,P.p.z);loc=` room ${World.tuba.r.id}:${World.tuba.r.room??World.tuba.r.n} local ${l.map(v=>v.toFixed(1))}`}
   const o=['mode '+S.mode+' who '+g.who+' eur '+S.eur+' points '+(document.getElementById('score')?.textContent)+' kell '+S.kell.toFixed(1)+' drunk '+S.drunk.toFixed(1)+' gametime '+(window.__gt||0).toFixed(0),
   'pos '+[P.p.x,P.p.y,P.p.z].map(v=>v.toFixed(1))+(P.car?' IN CAR':'')+(P.sc?' HELD(P.sc)':'')+loc+(g.siire?' TRANSITION':'')+(World.ilm?' WORLD '+World.ilm.id:''),
   'mission '+(S.lugu?JSON.stringify(S.lugu).slice(0,400):'none')+'  done '+JSON.stringify(S.tehtud),
   'TODO: '+[...document.querySelectorAll('#todoMain li,#todoMain p')].map(e=>e.textContent.trim()).filter((v,i,a)=>a.indexOf(v)==i).join(' | ').slice(0,300),
   'ARROW: '+JSON.stringify(Q.arrow()),
   'BUTTONS: '+B.map(b=>`[${b.t||b.id}]@${b.x},${b.y}${b.cov?' COVERED BY '+b.cov:''}`).join(' '),over.length?'OVERLAP: '+over.join('; '):'',
   'TEXT PANELS: '+[...document.querySelectorAll('body>div,body>section')].filter(e=>!['says','toasts','fx','top','todo','use','tags','lipud','joy','pad','load','menu','inv'].includes(e.id)&&Q.vis(e)&&e.innerText?.trim()).map(e=>'#'+e.id+'.'+e.className+': '+e.innerText.trim().replace(/\n+/g,' / ').slice(0,300)).join('\n  ')+(document.getElementById('inv').hidden?'':' INV: '+document.getElementById('inv').firstChild?.textContent),
   'SINCE LAST: '+Q.T.splice(0).join(' | '),(game.vead||[]).length?'VEAD: '+JSON.stringify(game.vead).slice(0,600):''];return o.filter(Boolean).join('\n')}};
 await open();
 const st=()=>p.evaluate(()=>QA.state()),gt=()=>p.evaluate(()=>window.__gt||0);
 const step=async sec=>{if(test){await p.evaluate(async s=>{for(let i=0;i<s*30;i++){window.__gt=(window.__gt||0)+1/30;game.frame(1/30);if(i%6==5||i+1>=s*30){game.render();await new Promise(r=>setTimeout(r))}}},sec);return}const t0=await gt(),w=Date.now();while(await gt()-t0<sec&&Date.now()-w<sec*6000+8000)await p.waitForTimeout(60)};
 let jd=false,J=null;const stick=async(x,y)=>{if(!V[2]){for(const [k,on] of [['KeyW',y>.35],['KeyS',y<-.35],['KeyD',x>.35],['KeyA',x<-.35]])on?await p.keyboard.down(k):await p.keyboard.up(k);jd=!!(x||y);return}
  if(!x&&!y){if(jd)await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});jd=false;return}
  if(!jd){J=await p.evaluate(()=>{const e=document.getElementById('joy');if(!QA.vis(e))return null;const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width/2]});if(!J)return'joystick not visible'}
  const q=[{x:J[0]+x*J[2],y:J[1]-y*J[2],id:1}];await cdp.send('Input.dispatchTouchEvent',{type:jd?'touchMove':'touchStart',touchPoints:jd?q:[{x:J[0],y:J[1],id:1}]});if(!jd)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:q});jd=true};
 const walk=async(dir,sec,near)=>{const t0=await gt();let last=null,stuck=0,b0=await p.evaluate(()=>[...document.querySelectorAll('#use button')].map(b=>b.textContent).join()),why='time';while(await gt()-t0<sec){const q=await p.evaluate(dir);if(q.stop){why=q.stop;break}const s=await stick(q.x,q.y);if(s){why=s;break}test?await step(.1):await p.waitForTimeout(90);const pos=await p.evaluate(()=>[(game.P.car?game.car:game.P).p.x,(game.P.car?game.car:game.P).p.z,window.__gt||0,[...document.querySelectorAll('#use button')].map(b=>b.textContent).join()]);
   if(pos[3]!=b0){b0=pos[3];if(b0&&!near){why='buttons changed: '+b0;break}}if(!last||Math.hypot(pos[0]-last[0],pos[1]-last[1])>.8)last=pos;else if(pos[2]-last[2]>(String(dir).includes('__dr')?9:3)){why='STUCK at '+pos.slice(0,2).map(v=>v.toFixed(1));break}}await stick(0,0);return'stopped: '+why+` after ${(await gt()-t0).toFixed(1)} s of game\n`+await st()};
 const C={state:st,async shot(f){f=f||`${D}/${n}-${Date.now()%1e6}.png`;await p.screenshot({path:f});return f},
  async who(w){await p.click(`#who [data-w=${w}]`);return st()},async go(){await C.tap('Mine linna');await p.waitForFunction(()=>game.S.mode=='play',null,{timeout:90000}).catch(()=>{});await step(1);return st()},
  async cont(){await C.tap('Jätka');await p.waitForFunction(()=>game.S.mode=='play',null,{timeout:90000}).catch(()=>{});await step(1.5);return st()},
  async tap(...t){t=t.join(' ');await p.evaluate(t=>{const e=[...document.querySelectorAll('#inv button')].find(b=>b.textContent.toLowerCase().includes(t.toLowerCase()));if(e&&!e.classList.contains('kinni'))e.scrollIntoView({block:'center'})},t);const l=await p.evaluate(()=>QA.btn()),W=new Set(await p.evaluate(()=>[...document.querySelectorAll('#use button')].filter(QA.vis).map(b=>b.textContent.replace(/\s+/g,' ').trim()))),b=l.find(b=>b.t==t)||l.find(b=>W.has(b.t)&&b.t.toLowerCase().includes(t.toLowerCase()))||l.find(b=>b.t.toLowerCase().includes(t.toLowerCase()))||l.find(b=>b.id==t);if(!b)return'NO SUCH BUTTON; '+await st();const x=Math.min(V[0]-2,Math.max(1,b.x)),y=Math.min(V[1]-2,Math.max(1,b.y));V[2]?await p.touchscreen.tap(x,y):await p.mouse.click(x,y);await step(.4);return(b.cov?'!! was covered by '+b.cov+'\n':'')+await st()},
  async press(...t){return C.white(t.join(' '),.4)},async hit(...t){return C.white(t.join(' '),0)},async step(s=.1){await step(+s);return st()},
  async white(t,sec){const q=await p.evaluate(t=>{const b=[...document.querySelectorAll('#use button')].filter(QA.vis).find(b=>b.textContent.toLowerCase().includes(t.toLowerCase()));if(!b)return null;const r=b.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,+b.dataset.i]},t);if(!q)return'NO WHITE BUTTON '+t+'; '+await st();/* on a computer the mouse is locked while playing: there the number keys press */V[2]?await p.touchscreen.tap(q[0],q[1]):await p.keyboard.press('Digit'+(q[2]+1));if(sec)await step(sec);return st()},
  async at(x,y){V[2]?await p.touchscreen.tap(+x,+y):await p.mouse.click(+x,+y);await step(.3);return st()},
  async wait(s=1){await step(+s);return st()},async stick(x,y,s=1){const e=await stick(+x,+y);if(e)return e;await step(+s);await stick(0,0);return st()},
  async follow(s=40){return walk(()=>{if(game.S.mode!='play')return{stop:'mode '+game.S.mode};const a=QA.arrow();if(!a)return{stop:'no arrow'};const r=a.deg/57.3;return{x:Math.sin(r),y:Math.cos(r)}},+s)},
  async bot(on='1',k=45){await p.evaluate(([o,k])=>{Object.assign(QA.bot,{on:+o,k:+k,stop:0});if(!+o)game.joy.x=game.joy.y=0},[on,k]);return'ok'},
  async drive(s=45,kmh=45){let back=0,still=0,lt=0;await p.evaluate(k=>{window.__dr={back:0,still:0,t:window.__gt||0,k,n:0,log:[]}},+kmh);const r=await walk(()=>{const D=window.__dr,g=game,c=g.car,dt=(window.__gt||0)-D.t;D.t=window.__gt||0;if(!g.P.car)return{stop:'not in a car'};if(g.S.mode!='play')return{stop:'mode '+g.S.mode};const a=QA.arrow();if(!a)return{stop:'no arrow'};let r=(g.cv.yaw+0-(a.deg/57.3));r=Math.atan2(Math.sin(r-c.face),Math.cos(r-c.face));const v=Math.abs(c.s)*3.6;if(D.back>0){D.back-=dt;return{x:r>0?1:-1,y:-1}}if(v<3)D.still+=dt;else D.still=0;if(D.still>1.6){D.still=0;D.back=1.5;D.n++;if(D.n>8)return{stop:'STUCK in the car, backed off 8 times'}}const lim=Math.abs(r)>.9?14:Math.abs(r)>.4?25:D.k;return{x:Math.max(-1,Math.min(1,-r*1.6)),y:v>lim+6?-.7:v>lim?0:1}},+s,1);return'backed off '+await p.evaluate(()=>window.__dr.n)+' times; '+r},
  async to(x,z,s=30){await p.evaluate(q=>window.__to=q,[+x,+z]);return walk(()=>{const P=game.P,[X,Z]=window.__to,dx=X-P.p.x,dz=Z-P.p.z;if(Math.hypot(dx,dz)<.7)return{stop:'there'};const r=game.cv.yaw-Math.atan2(dx,dz);return{x:Math.sin(r),y:Math.cos(r)}},+s,1)},
  async room(x,z,s=20){await p.evaluate(q=>window.__to=q,[+x,+z]);return walk(()=>{const P=game.P;if(!World.tuba)return{stop:'not in a room'};const [X,Z]=World.linna(World.tuba,...window.__to),dx=X-P.p.x,dz=Z-P.p.z;if(Math.hypot(dx,dz)<.5)return{stop:'there'};const r=game.cv.yaw-Math.atan2(dx,dz);return{x:Math.sin(r),y:Math.cos(r)}},+s,1)},
  async look(dx,dy=0){const x=V[0]*.6,y=V[1]*.4;if(V[2]){await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:2}]});for(let i=1;i<6;i++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+dx*i/5,y:y+dy*i/5,id:2}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}else{await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+ +dx,y+ +dy,{steps:5});await p.mouse.up()}await step(.2);return'yaw '+await p.evaluate(()=>game.cv.yaw)},
  async jump(){if(V[2])return C.tap('Hüppa');await p.keyboard.press('Space');await step(.5);return st()},async key(k,s=.1){await p.keyboard.down(k);await step(+s);await p.keyboard.up(k);return st()},
  async close(){await p.close({runBeforeUnload:true}).catch(()=>{});await new Promise(r=>setTimeout(r,500));await open();return'page closed and opened again; now cont'},
  async eval(...e){const r=await p.evaluate(e.join(' '));return typeof r=='string'?r:JSON.stringify(r)},async log(){return JSON.stringify({bad,vead:await p.evaluate(()=>game.vead)},null,1)},
  async quit(){setTimeout(async()=>{await b.close();process.exit()},50);return'bye'}};
 let chain=Promise.resolve();const h=http.createServer((q,r)=>{let d='';q.on('data',x=>d+=x);q.on('end',()=>{chain=chain.then(async()=>{let o;try{const [k,a]=JSON.parse(d);o=C[k]?await C[k](...a):'unknown '+k+'\n'+HELP}catch(e){await stick(0,0).catch(()=>{});o='ERROR '+e.message.slice(0,500)}r.end(String(o??'ok'))})})});h.listen(0,'127.0.0.1',()=>fs.writeFileSync(sock(n),String(h.address().port)));
 setTimeout(()=>process.exit(),5*3600e3)}
