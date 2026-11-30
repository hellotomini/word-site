const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ADM=typeof ADMINS!=='undefined'?ADMINS:['25fordth'];
const customU=()=>JSON.parse(localStorage.getItem('bh_users')||'{}');
const setCustom=c=>localStorage.setItem('bh_users',JSON.stringify(c));
const ALL=()=>({...USERS,...customU()});
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const blank=()=>({xp:0,coins:0,sec:0,s:{},ach:{},last:'',streak:0,hs:{},ttt:{w:0,l:0,d:0},rps:{w:0,l:0,d:0}});
let U=localStorage.getItem('bh_user');
const loadD=()=>{let r=localStorage.getItem('bh_'+U);if(!r&&U==='25fordth')r=localStorage.getItem('bh');return r?JSON.parse(r):blank()};
let D=U&&Object.hasOwn(ALL(),U)?loadD():blank();
let on=localStorage.getItem('bh_auth')==='1'&&Object.hasOwn(ALL(),U),cur=null;
const save=()=>U&&localStorage.setItem('bh_'+U,JSON.stringify(D));
const rnd=n=>Math.floor(Math.random()*n);
function beep(f=440,d=.1){try{const c=beep.c||(beep.c=new AudioContext),o=c.createOscillator(),g=c.createGain();o.frequency.value=f;o.connect(g);g.connect(c.destination);g.gain.value=.05;o.start();o.stop(c.currentTime+d)}catch(e){}}
function toast(m){const t=document.createElement('div');t.className='t';t.textContent=m;$('#toasts').append(t);setTimeout(()=>t.remove(),3800)}
const lvl=()=>{let x=D.xp,l=1;while(x>=l*100){x-=l*100;l++}return[l,x,l*100]};
const mins=()=>Math.floor(D.sec/60);
// achievements
const A=[];
const add=(i,n,d,k,list)=>list.forEach(t=>A.push({i,n:n.replace('#',t),d:d.replace('#',t),k,t}));
add('🏆','# Wins','Win # games','wins',[1,10,25,50,100,250]);
add('🎮','# Games Played','Play # games','played',[5,25,50,100,250,500]);
add('⭐','# Points','Earn # total score','score',[100,500,1000,5000,10000,25000]);
add('🔥','# Day Streak','Claim daily rewards # days in a row','streak',[2,3,5,7,14,30]);
add('📈','Level #','Reach level #','lvl',[2,5,10,15,20,30]);
add('🪙','# Coins','Collect # coins','coins',[50,200,500,1000,5000]);
add('⏱️','# Minutes','Spend # minutes on W0rd','min',[5,15,30,60,120]);
add('🐍','Snake Master #','Score # in Snake','snake',[10,25,50]);
add('❌','Tic Tac Pro #','Beat the AI # times','ttt',[1,10,25]);
add('✂️','RPS Veteran #','Win # rounds of Rock Paper Scissors','rps',[1,10,25]);
add('🔢','Mind Reader #','Win # number guessing games','guess',[1,10,25]);
add('⚡','Fast Reflexes #','Get # reaction times under 300 ms','fast',[1,5,20]);
add('🔨','Mole Hunter #','Whack # moles in one round','mole',[10,20,30]);
add('🔑','Persistent Player #','Log in # times','logins',[1,10,25]);
add('💾','Author #','Save # documents from the word processor','saves',[1,5]);
add('🥚','Secret Finder','Find the hidden easter egg (click the logo 7 times)','egg',[1]);
const val=k=>k=='lvl'?lvl()[0]:k=='min'?mins():(D.s[k]||0);
function addXP(n){const b=lvl()[0];D.xp+=n;if(lvl()[0]>b){toast('Level up! You are now level '+lvl()[0]);beep(880,.3)}check();render();save()}
function addCoins(n){D.coins+=n;D.s.coins=(D.s.coins||0)+n;check();render();save()}
function check(){if(!on)return;A.forEach((a,i)=>{if(!D.ach[i]&&val(a.k)>=a.t){D.ach[i]=1;toast(a.i+' Achievement: '+a.n+' (+25 XP)');beep(660,.25);D.xp+=25}})}
function inc(k,n=1){D.s[k]=(D.s[k]||0)+n;check();render();save()}
function mx(k,v){if(v>(D.s[k]||0)){D.s[k]=v;check()}save()}
function end(g,won,pts=0){inc('played');if(won)inc('wins');inc('score',pts);addXP(won?15:5);addCoins(won?5:1);beep(won?700:200,.2)}
// render
function render(){document.body.classList.toggle('in',on);document.body.classList.toggle('adm',on&&ADM.includes(U));if(!on)return;
const[l,x,n]=lvl();$('#chip').innerHTML=`<span>${U}, level ${l}</span><span>🪙 ${D.coins}</span><button id="lo">Logout</button>`;$('#lo').onclick=logout;
$('#dash').innerHTML=[['Username',U],['Level',l],['XP',D.xp],['Achievements',Object.keys(D.ach).length+'/'+A.length],['Games played',D.s.played||0],['Total wins',D.s.wins||0],['Total score',D.s.score||0],['Coins',D.coins],['Time on site',mins()+' min'],['Daily streak',D.streak]].map(a=>`<div>${a[0]}<b>${a[1]}</b></div>`).join('');
$('#xpb').style.width=x/n*100+'%';$('#xpt').textContent=x+' / '+n+' XP to level '+(l+1);
const ok=D.last===new Date().toDateString();$('#daily').textContent=ok?'Daily reward claimed':'Claim daily reward';$('#daily').disabled=ok;
$('#ac').textContent=Object.keys(D.ach).length+' of '+A.length+' unlocked';
$('#agrid').innerHTML=A.map((a,i)=>{const u=D.ach[i],h=a.k=='egg'&&!u,p=Math.min(100,val(a.k)/a.t*100);return`<div class="a ${u?'u':''}"><i>${h?'❓':a.i}</i> <b>${h?'Secret':a.n}</b><p>${h?'Keep exploring.':a.d}</p><div class="pb"><div style="width:${p}%"></div></div></div>`}).join('')}
// login
const modal=$('#modal');
$('#adv').onclick=()=>{if(on)return toast('You are already logged in.');modal.classList.add('show');$('#u').focus()};
$('#cl').onclick=()=>modal.classList.remove('show');
$('#lf').onsubmit=e=>{e.preventDefault();const u=$('#u').value.trim();if(Object.hasOwn(ALL(),u)&&ALL()[u]===$('#p').value){U=u;localStorage.setItem('bh_user',u);D=loadD();on=true;localStorage.setItem('bh_auth','1');modal.classList.remove('show');$('#err').textContent='';$('#p').value='';inc('logins');addXP(10);toast('Welcome back, '+U+'! Scroll down for your arcade.');render();adminUI();openGame('Snake')}else{$('#err').textContent='Wrong username or password.';const f=$('#lf');f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake');beep(150,.2)}};
function logout(){on=false;localStorage.removeItem('bh_auth');localStorage.removeItem('bh_user');cur&&cur();cur=null;U=null;D=blank();render();toast('Logged out.')}
// daily, facts, wheel, egg
$('#daily').onclick=()=>{const y=new Date(Date.now()-864e5).toDateString();D.streak=D.last===y?D.streak+1:1;D.last=new Date().toDateString();const x=20+Math.min(D.streak,10)*5;toast(`Day ${D.streak} streak! +${x} XP and bonus coins`);addCoins(10+D.streak*2);addXP(x)};
const F=['Honey never spoils.','Octopuses have three hearts.','A day on Venus is longer than its year.','Bananas are berries; strawberries are not.','The Eiffel Tower grows in summer heat.','Sharks are older than trees.','Wombat droppings are cube-shaped.','There are more stars than grains of sand on Earth, by most estimates.'];
$('#fact').onclick=()=>toast('Fact: '+F[rnd(F.length)]);
$('#wheel').onclick=()=>{if(D.coins<20)return toast('You need 20 coins.');D.coins-=20;const p=[0,10,20,40,100][rnd(5)];toast(p?`The wheel landed on ${p} coins!`:'The wheel landed on nothing. Try again.');beep(520,.3);p?addCoins(p):(render(),save())};
$('#logo').onclick=()=>{$('#logo').n=($('#logo').n||0)+1;if($('#logo').n==7&&on){inc('egg');toast('You found the secret!')}};
setInterval(()=>{if(on){D.sec++;if(D.sec%60==0){render();check()}if(D.sec%120==0)toast(['Nice work. Keep going!','Take a stretch break soon.','You are on a roll.'][rnd(3)]);save()}},1000);
// admin panel
const isAdmin=()=>on&&ADM.includes(U);
function adminUI(){if(!isAdmin())return;const c=customU();
$('#ul').innerHTML=Object.entries(ALL()).map(([u,p])=>`<tr><td>${esc(u)}</td><td>${esc(p)}</td><td>${ADM.includes(u)?'Admin':Object.hasOwn(c,u)?'Added here':'In users.js'}</td><td>${Object.hasOwn(c,u)?`<button data-u="${esc(u)}">Delete</button>`:''}</td></tr>`).join('');
$$('#ul [data-u]').forEach(b=>b.onclick=()=>{const c=customU();delete c[b.dataset.u];setCustom(c);adminUI();toast('User removed.')})}
$('#af').onsubmit=e=>{e.preventDefault();if(!isAdmin())return;const u=$('#nu').value.trim(),p=$('#np').value;
if(u.length<3||!p||u==='__proto__')return toast('Enter a username (3+ characters) and a password.');
if(Object.hasOwn(ALL(),u))return toast('That username already exists.');
const c=customU();c[u]=p;setCustom(c);$('#nu').value=$('#np').value='';adminUI();toast('Added '+u+'. They can log in on this browser now.')};
$('#dl').onclick=()=>{if(!isAdmin())return;const t='// To add someone, copy a line below, change the name and password, and keep the comma at the end.\nconst USERS={\n'+Object.entries(ALL()).map(([u,p])=>'  '+JSON.stringify(u)+':'+JSON.stringify(p)+',').join('\n')+'\n};\n// Admins see the admin panel after logging in.\nconst ADMINS='+JSON.stringify(ADM)+';\n';
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/javascript'}));a.download='users.js';a.click()};
// word processor
const ed=$('#ed'),dt=$('#dt');document.execCommand('defaultParagraphSeparator',0,'p');
ed.innerHTML=localStorage.getItem('bh_doc')||'';dt.value=localStorage.getItem('bh_title')||'Document 1';
let rg;document.addEventListener('selectionchange',()=>{const s=getSelection();if(s.rangeCount&&ed.contains(s.anchorNode))rg=s.getRangeAt(0)});
const ex=(c,v)=>{ed.focus();if(rg){const s=getSelection();s.removeAllRanges();s.addRange(rg)}document.execCommand(c,0,v);count()};
$$('[data-c]').forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>ex(b.dataset.c)});
$$('[data-b]').forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>ex('formatBlock',b.dataset.b)});
$('#fc').oninput=e=>ex('foreColor',e.target.value);
$('#hc').oninput=e=>ex('hiliteColor',e.target.value);
$('#ff').onchange=e=>ex('fontName',e.target.value);
const SZ=[8,9,10,11,12,14,16,18,20,24,28,36];
const sz=p=>{ex('fontSize',7);ed.querySelectorAll('font[size="7"]').forEach(f=>{f.removeAttribute('size');f.style.fontSize=p+'pt'});$('#fs').value=p;count()};
$('#fs').onchange=e=>sz(e.target.value);
$('#gu').onclick=()=>sz(SZ[Math.min(SZ.length-1,SZ.indexOf(+$('#fs').value)+1)]);
$('#gd').onclick=()=>sz(SZ[Math.max(0,SZ.indexOf(+$('#fs').value)-1)]);
$$('.tab').forEach(t=>t.onclick=()=>{$$('.tab').forEach(x=>x.classList.toggle('on',x==t));$$('.rib').forEach(r=>r.hidden=r.dataset.t!=t.dataset.t)});
$('#fd').onclick=()=>{const q=prompt('Find in document:');if(q&&!window.find(q))toast('No matches for "'+q+'".')};
$('#id').onclick=()=>ex('insertText',new Date().toLocaleDateString());
$('#zm').onchange=e=>ed.style.zoom=e.target.value;
$('#pg').onclick=()=>ed.classList.toggle('light');
function count(){const t=ed.innerText.trim();$('#wc').textContent=t?t.split(/\s+/).length:0;$('#cc').textContent=t.length;localStorage.setItem('bh_doc',ed.innerHTML)}
ed.oninput=count;dt.oninput=()=>localStorage.setItem('bh_title',dt.value);count();
$('#nw2').onclick=()=>{if(confirm('Start a new blank document? The current one will be cleared.')){ed.innerHTML='';dt.value='Document 1';localStorage.setItem('bh_title','Document 1');count()}};
$('#sv').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ed.innerHTML],{type:'text/html'}));a.download=(dt.value||'document')+'.html';a.click();if(on)inc('saves')};
$('#ld').onclick=()=>$('#fl').click();
$('#fl').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const d=new DOMParser().parseFromString(r.result,'text/html');d.querySelectorAll('script,iframe,object,embed').forEach(n=>n.remove());d.body.querySelectorAll('*').forEach(n=>[...n.attributes].forEach(a=>/^on/i.test(a.name)&&n.removeAttribute(a.name)));ed.innerHTML=d.body.innerHTML;count()};r.readAsText(f)};
// games
const G={};
const tabs=$('#tabs');
function openGame(n){cur&&cur();$$('#tabs button').forEach(b=>b.classList.toggle('on',b.textContent==n));cur=G[n]($('#stage'))}
Object.keys({Snake:1,'Tic Tac Toe':1,'Rock Paper Scissors':1,'Number Guess':1,Reaction:1,'Whack-a-Mole':1}).forEach(n=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>openGame(n);tabs.append(b)});
G.Snake=el=>{el.innerHTML=`<p>Score <b id=sc>0</b>, best <b id=bs>${D.hs.snake||0}</b>. Arrow keys or buttons.</p><canvas id=cv width=300 height=300></canvas><div class=row style="justify-content:center"><button data-d=L>Left</button><button data-d=U>Up</button><button data-d=D>Down</button><button data-d=R>Right</button></div><button class=btn id=go>Start</button>`;
const c=$('#cv').getContext('2d'),V={L:[-1,0],R:[1,0],U:[0,-1],D:[0,1]};let s,d,f,sc,t;
const fd=()=>{do f={x:rnd(20),y:rnd(20)};while(s.some(p=>p.x==f.x&&p.y==f.y))};
const dr=()=>{c.clearRect(0,0,300,300);c.fillStyle='#fff';c.fillRect(f.x*15,f.y*15,14,14);s.forEach((p,i)=>{c.fillStyle=i?'#9aa0aa':'#e8ecf2';c.fillRect(p.x*15,p.y*15,14,14)})};
const turn=k=>{const n=V[k];if(n&&(n[0]+d[0]||n[1]+d[1]))d=n};
const key=e=>{const m={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',ArrowDown:'D'}[e.key];if(m){e.preventDefault();turn(m)}};
const stop=()=>{clearInterval(t);document.removeEventListener('keydown',key)};
$$('[data-d]').forEach(b=>b.onclick=()=>turn(b.dataset.d));
$('#go').onclick=()=>{stop();s=[{x:10,y:10}];d=[1,0];sc=0;fd();$('#sc').textContent=0;document.addEventListener('keydown',key);
t=setInterval(()=>{const h={x:s[0].x+d[0],y:s[0].y+d[1]};if(h.x<0||h.y<0||h.x>19||h.y>19||s.some(p=>p.x==h.x&&p.y==h.y)){stop();if(sc>(D.hs.snake||0)){D.hs.snake=sc;$('#bs').textContent=sc}mx('snake',sc);end('snake',sc>=10,sc);return}
s.unshift(h);if(h.x==f.x&&h.y==f.y){sc++;$('#sc').textContent=sc;beep(600,.05);fd()}else s.pop();dr()},110);dr()};
return stop};
G['Tic Tac Toe']=el=>{let b=Array(9).fill(''),over=0;const st=D.ttt,W=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const win=b=>{for(const[a,c,d]of W)if(b[a]&&b[a]==b[c]&&b[a]==b[d])return b[a];return b.includes('')?0:'D'};
const mm=(b,p)=>{const w=win(b);if(w)return w=='O'?1:w=='X'?-1:0;let r=p=='O'?-2:2;b.forEach((v,i)=>{if(!v){b[i]=p;const q=mm(b,p=='O'?'X':'O');b[i]='';r=p=='O'?Math.max(r,q):Math.min(r,q)}});return r};
const ai=()=>{const e=b.map((v,i)=>v?-1:i).filter(i=>i>=0);if(Math.random()<.3)return e[rnd(e.length)];let bi=e[0],bs=-2;e.forEach(i=>{b[i]='O';const q=mm(b,'X');b[i]='';if(q>bs){bs=q;bi=i}});return bi};
const fin=()=>{const w=win(b);if(!w)return;over=1;if(w=='X'){st.w++;end('ttt',1,30);inc('ttt');$('#m').textContent='You win!'}else if(w=='O'){st.l++;end('ttt',0,0);$('#m').textContent='AI wins.'}else{st.d++;end('ttt',0,10);$('#m').textContent='Draw.'}draw()};
const draw=()=>{$('#bd').innerHTML=b.map((v,i)=>`<button data-i=${i}>${v}</button>`).join('');$$('#bd button').forEach(x=>x.onclick=()=>{const i=+x.dataset.i;if(over||b[i])return;b[i]='X';beep(500,.05);fin();if(!over){b[ai()]='O';fin()}draw()});$('#st').textContent=`Wins ${st.w}, losses ${st.l}, draws ${st.d}`};
el.innerHTML='<p>You are X. The AI is O.</p><div class=board id=bd></div><p id=m></p><p class=muted id=st></p><button class=btn id=nw>New game</button>';$('#nw').onclick=()=>{b=Array(9).fill('');over=0;$('#m').textContent='';draw()};draw();return()=>{}};
G['Rock Paper Scissors']=el=>{const st=D.rps,o=['Rock','Paper','Scissors'];el.innerHTML='<div class=row style="justify-content:center">'+o.map((x,i)=>`<button class=btn data-i=${i}>${x}</button>`).join('')+'</div><p id=m>Pick one.</p><p class=muted id=st></p>';
const s=()=>$('#st').textContent=`Wins ${st.w}, losses ${st.l}, draws ${st.d}`;s();
$$('[data-i]').forEach(b=>b.onclick=()=>{const p=+b.dataset.i,c=rnd(3),r=(p-c+3)%3;if(r==0){st.d++;end('rps',0,2)}else if(r==1){st.w++;end('rps',1,10);inc('rps')}else{st.l++;end('rps',0,0)}$('#m').textContent=`You: ${o[p]}. AI: ${o[c]}. ${['Draw.','You win!','You lose.'][r]}`;s()});return()=>{}};
G['Number Guess']=el=>{const M={Easy:[50,10],Medium:[100,8],Hard:[500,9]};let mode='Medium',n,at;
el.innerHTML=`<select id=df>${Object.keys(M).map(k=>`<option ${k==mode?'selected':''}>${k}</option>`)}</select> <button class=btn id=ns>New game</button><p id=m></p><input id=gv type=number> <button id=gb>Guess</button><p class=muted id=bst></p>`;
const bst=()=>$('#bst').textContent='Best (fewest attempts): '+Object.keys(M).map(k=>k+' '+(D.hs['g'+k]||'-')).join(', ');
const ns=()=>{mode=$('#df').value;n=1+rnd(M[mode][0]);at=0;$('#m').textContent=`Guess a number from 1 to ${M[mode][0]}. ${M[mode][1]} attempts.`;bst()};ns();$('#ns').onclick=ns;
$('#gb').onclick=()=>{const g=+$('#gv').value;if(!g||at>=M[mode][1]||n<0)return;at++;const left=M[mode][1]-at;
if(g==n){const k='g'+mode;if(!D.hs[k]||at<D.hs[k])D.hs[k]=at;$('#m').textContent=`Correct in ${at} attempts!`;n=-1;end('guess',1,50-at*3);inc('guess');bst()}
else if(!left){$('#m').textContent='Out of attempts. It was '+n;n=-1;end('guess',0,0)}else $('#m').textContent=`${g<n?'Higher':'Lower'}. ${left} attempts left.`;$('#gv').value=''};return()=>{}};
G.Reaction=el=>{el.innerHTML=`<div class=rbox id=rb>Click to start</div><p id=m class=muted>Personal best: ${D.hs.react?D.hs.react+' ms':'none yet'}</p>`;let st=0,t,ts;const b=$('#rb');
b.onclick=()=>{if(st==0){st=1;b.style.background='#7a2e2e';b.textContent='Wait for green...';t=setTimeout(()=>{st=2;ts=performance.now();b.style.background='#2e7a4a';b.textContent='Click now!'},1000+rnd(3000))}
else if(st==1){clearTimeout(t);st=0;b.style.background='#33363c';b.textContent='Too early. Click to retry.';beep(150,.2)}
else{const ms=Math.round(performance.now()-ts);st=0;b.style.background='#33363c';b.textContent=ms+' ms. Click to retry.';if(!D.hs.react||ms<D.hs.react)D.hs.react=ms;if(ms<300)inc('fast');end('react',ms<400,Math.max(0,500-ms)/5|0);$('#m').textContent='Personal best: '+D.hs.react+' ms'}};return()=>clearTimeout(t)};
G['Whack-a-Mole']=el=>{el.innerHTML=`<p>Score <b id=sc>0</b>, time <b id=tm>30</b>, best <b>${D.hs.mole||0}</b></p><div class=moles id=mg>${'<button></button>'.repeat(9)}</div><button class=btn id=go>Start</button>`;
const h=$$('#mg button');let sc,tl,a,b,up=-1;const stop=()=>{clearInterval(a);clearInterval(b)};
h.forEach((x,i)=>x.onclick=()=>{if(i==up){up=-1;x.textContent='';sc++;$('#sc').textContent=sc;beep(700,.05)}});
$('#go').onclick=()=>{stop();sc=0;tl=30;$('#sc').textContent=0;$('#tm').textContent=30;
b=setInterval(()=>{h.forEach(x=>x.textContent='');up=rnd(9);h[up].textContent='🐹'},750);
a=setInterval(()=>{$('#tm').textContent=--tl;if(!tl){stop();h.forEach(x=>x.textContent='');if(sc>(D.hs.mole||0))D.hs.mole=sc;mx('mole',sc);end('mole',sc>=15,sc*2);toast('Time up! You whacked '+sc)}},1000)};return stop};
// background particles
const cv=$('#bg'),cx=cv.getContext('2d');let P=[];const rs=()=>{cv.width=innerWidth;cv.height=innerHeight;P=Array.from({length:50},()=>({x:rnd(cv.width),y:rnd(cv.height),r:Math.random()*2+.5,v:Math.random()*.4+.1}))};rs();addEventListener('resize',rs);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)(function f(){cx.clearRect(0,0,cv.width,cv.height);cx.fillStyle='rgba(210,216,226,.35)';P.forEach(p=>{p.y-=p.v;if(p.y<0)p.y=cv.height;cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill()});requestAnimationFrame(f)})();
render();adminUI();if(on)openGame('Snake');
