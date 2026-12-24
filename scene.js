// Scène d'accueil et jeu des dix amis. Aucun suivi, aucun stockage, aucun appel à un autre site.
{
const LG=document.body.dataset.langue||'',AR=LG==='ar';
const $=q=>document.querySelector(q),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const now=()=>performance.now()/1000,since=(t,a,d)=>cl((t-a)/d);
// ---- petits sons, seulement quand on touche
let ac;const note=(f,d=.35,type='triangle',v=.16,to)=>{try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume();const o=ac.createOscillator(),a=ac.createGain(),n=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+d);a.gain.setValueAtTime(v,n);a.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(a).connect(ac.destination);o.start();o.stop(n+d)}catch{}};
const GAMME=[262,294,330,392,440,523,587,659,784,880];
// ---- accueil
const cv=$('#scene'),x2=cv.getContext('2d'),fond=document.createElement('canvas');
let w,h,dpr,L,seen=true,look=[-.4,-.1],pops=Array(8).fill(-9),bits=[],saut=-9,zsaut=-9,col=5,colA=-9,colFrom='#3f8cf4',colTo='#3f8cf4';
const COL=['#ef3350','#ff8a1f','#f5b800','#4cbf4a','#17b0a2','#3f8cf4','#9457e8','#ff5fa2'];
function place(){
 const r=cv.getBoundingClientRect();w=r.width;h=r.height;dpr=Math.min(devicePixelRatio||1,w>900?1.5:2);
 cv.width=fond.width=w*dpr;cv.height=fond.height=h*dpr;
 if(w<1000){const bas=$('.hero .mots').getBoundingClientRect().bottom-r.top,s=Math.min(w*.93/1090,(h-bas-46)/860);L={s,x:w*.5,y:h-44,zx:w*.12,zy:h-10,zs:s*.68,mer:h-44-250*s,am:[[0,w*.86,h-10,s*.62]]}}
 else if(AR){const s=Math.min(w*.52/1090,(h*.93-84)/860);L={s,x:w*.31,y:h*.91,zx:w*.6,zy:h*.955,zs:s*.8,zf:1,mer:h*.91-215*s,am:[[0,w*.1,h*.965,s*.62],[1,w*.045,h*.95,s*.62]]}}
 else{const s=Math.min(w*.52/1090,(h*.93-84)/860);L={s,x:w*.69,y:h*.91,zx:w*.4,zy:h*.955,zs:s*.8,mer:h*.91-215*s,am:[[0,w*.9,h*.965,s*.62],[1,w*.955,h*.95,s*.62]]}}
 // décor fixe, dessiné une seule fois
 g=fond.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);
 g.fillStyle=lg(0,0,0,L.mer,'#2f9fe8','#86d6f6','#e6f8f3');g.fillRect(0,0,w,h);
 const R=600*L.s,ep=52*L.s;g.lineWidth=ep+1;['#ef3350','#ff8a1f','#ffc922','#5bc24a','#3f8cf4','#9457e8'].forEach((c,i)=>{g.strokeStyle=c;g.beginPath();g.arc(L.x,L.mer+20,R-i*ep,PI,0);g.stroke()});
 g.fillStyle=lg(0,L.mer,0,L.mer+150*L.s,'#22b3cf','#1590c4');g.fillRect(0,L.mer,w,h);
 const sable=(y,a,l,p,c)=>{g.beginPath();g.moveTo(0,h);for(let x=0;x<=w+20;x+=20)g.lineTo(x,y+a*S(x/l+p));g.lineTo(w,h);g.fillStyle=c;g.fill()};
 const y=L.mer+95*L.s;sable(y-7,7,w/7,1,'#d9fbff');sable(y,7,w/7,1,'#f3c878');sable(y+34*L.s,9,w/5,2.4,'#ffd98a');
 for(let i=0;i<26;i++)E(rnd(i)*w,y+60*L.s+rnd(i*3)*(h-y),7*rnd(i*5)+3,2.5,'rgba(190,125,40,.28)');
}
const etat=t=>{const j=S(since(t,saut,.7)*PI),c=lerpc(colFrom,colTo,sm(since(t,colA,.45))),chante=.35+.35*S(t*5.2)*S(t*1.7+1),b=(t%3.7)/.16;
 return{T:{t,c,up:[1,1,1,1,1,1,1,1],by:-190*j-8*hop(t),sq:1+.03*C(beat(t)*2*PI)+.1*j,m:{o:Math.max(j,chante),w:.3+.3*S(t*3)},brow:.5+.5*j,blink:b<1?S(b*PI):0,look,happy:t-saut<1.1&&t-saut>.1,lean:.035*sw(t)},j}};
function draw(t){
 g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.drawImage(fond,0,0);g.setTransform(dpr,0,0,dpr,0,0);
 const k=w<1000?.42:.8;for(const[i,y,s]of[[0,.2,1],[.38,.36,.62],[.72,.16,.85]])cloud(((i*w*1.25+t*7)%(w+360*k))-180*k,h*y+(w<1000?40:20),k*s);
 g.lineCap='round';g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=2.5;for(let i=0;i<16;i++){const x=rnd(i)*w+14*S(t+i),y=L.mer+(10+70*rnd(i*3))*L.s,l=10+22*rnd(i*5);g.beginPath();g.moveTo(x,y);g.lineTo(x+l,y);g.stroke()}
 const{T}=etat(t);
 for(let i=0;i<8;i++){const u=el(since(t,pops[i]+1.8,.9));if(t-pops[i]<1.8||u<=0)continue;const[bx,by]=tikoBal(L.x,L.y,L.s,T,i),[hx,hy]=tikoHand(L.x,L.y,L.s,T,i);balloon(bx,by,84*L.s*u,i,hx,hy,t)}
 tiko8(L.x,L.y,L.s,T);
 const z=S(since(t,zsaut,.8)*PI);
 for(const[i,x,y,s]of L.am)friend(i,x,y,s,{t,by:-40*hop(t+i*.3),look,blink:(t+i)%4<.13?1:0,m:{o:.3+.3*S(t*4+i),w:.3}});
 ziwziw(L.zx,L.zy,L.zs,{t,flip:L.zf,by:-90*z-12*hop(t),look:[L.zf?-look[0]:look[0],look[1]],m:{o:.35+.4*S(t*5.2+1)*S(t*1.3),w:.2},wing:.2+.15*hop(t),w1:z,hat:120*z,hatr:.25*z,head:.05*sw(t),blink:(t+1.4)%4.3<.14?1:0});
 bits=bits.filter(b=>t-b.t<1.1);for(const b of bits){const u=t-b.t,q=1-u/1.1;g.save();g.translate(b.x+b.vx*u,b.y+b.vy*u+340*u*u);g.rotate(b.r+u*7);g.globalAlpha=q;g.fillStyle=b.c;g.fillRect(-b.k,-b.k*.6,b.k*2,b.k*1.2);g.restore()}
}
const eclat=(x,y,t,c)=>{for(let i=0;i<16;i++){const a=i/16*2*PI,v=110+rnd(i+t)*150;bits.push({x,y,t,vx:C(a)*v,vy:S(a)*v-70,r:a,k:3+rnd(i*3)*5,c:i%3?c:'#fff'})}};
const cible=(x,y,t)=>{const{T}=etat(t);for(let i=7;i>=0;i--)if(t-pops[i]>2.6){const[bx,by]=tikoBal(L.x,L.y,L.s,T,i);if(Math.hypot(x-bx,y-by)<Math.max(26,105*L.s))return i}
 if(Math.abs(x-L.zx)<150*L.zs&&y<L.zy&&y>L.zy-670*L.zs)return'z';if(Math.abs(x-L.x)<190*L.s&&y<L.y+20&&y>L.y-400*L.s)return't';return null};
const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
cv.addEventListener('click',e=>{const t=now(),[x,y]=pos(e),q=cible(x,y,t);if(q===null)return;
 if(q==='t'){saut=colA=t;colFrom=COL[col];col=(col+1)%COL.length;colTo=COL[col];note(330,.4,'sine',.2,660)}
 else if(q==='z'){zsaut=t;note(700,.14,'triangle',.12,980);setTimeout(()=>note(880,.2,'triangle',.12,1250),130)}
 else{const[bx,by]=tikoBal(L.x,L.y,L.s,etat(t).T,q);pops[q]=t;eclat(bx,by,t,CM[q]);note(GAMME[q],.5);note(900,.07,'square',.05,120)}
 if(calm)for(const d of[0,300,1200,3000])setTimeout(()=>draw(now()),d)});
addEventListener('pointermove',e=>{const[x,y]=pos(e),dx=x-L.x,dy=y-(L.y-200*L.s),m=Math.hypot(dx,dy)||1,f=Math.min(1,m/220);look=[dx/m*f,dy/m*f];if(e.target===cv)cv.style.cursor=cible(x,y,now())!==null?'pointer':''},{passive:true});
// ---- les dix amis
const AMIS=[['وَاحِد','One','أَرْنَب','rabbit',350,200],['اِثْنَان','Two','قِطَّة','cat',315,230],['ثَلَاثَة','Three','جَمَل','camel',490,430,-55],['أَرْبَعَة','Four','سُلَحْفَاة','turtle',225,360,-42],['خَمْسَة','Five','عُصْفُور','bird',195,220],['سِتَّة','Six','سَمَكَة','fish',185,250,20],['سَبْعَة','Seven','نَحْلَة','bee',235,190],['ثَمَانِيَة','Eight','خَرُوف','sheep',320,260],['تِسْعَة','Nine','فِيل','elephant',440,500],['عَشَرَة','Ten','نَمْلَة','ant',210,270,15]];
const FONCE=['#d42343','#b85300','#8a6300','#2a7f2c','#0b7a70','#2260c8','#7439c9','#cc2874','#4d7a08','#8f5a00'];
$('#amis').innerHTML=AMIS.map((a,i)=>`<button type="button" style="--c:${FONCE[i]}"><canvas width="340" height="300" aria-hidden="true"></canvas><b>${i+1}</b>${LG==='en'?'':`<span lang="ar" dir="rtl">${a[0]} · ${a[2]}</span>`}${AR?'':`<span lang="en">${a[1]} · ${a[3]}</span>`}</button>`).join('');
const fc=[...document.querySelectorAll('#amis button')].map((b,i)=>{const o={i,c:b.firstChild.getContext('2d'),t:-9,vu:false};b.addEventListener('click',()=>{o.t=now();note(GAMME[i],.55);if(calm)ami(o,now()+.2)});return o});
function ami(o,t){const[,,,,ht,lw,dx=0]=AMIS[o.i],s=Math.min(235/ht,290/lw),u=since(t,o.t,1),j=S(u*2*PI)**2*(1-u*.4);g=o.c;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,340,300);friend(o.i,170+dx*s,284,s,{t,by:-34/s*j-5*hop(t+o.i*.17),sq:1+.03*C(beat(t+o.i*.17)*2*PI),m:{o:u<1?.8:.15,w:.4},happy:u<1&&u>0,look:[0,0],blink:(t+o.i*.7)%4<.13?1:0,fly:u<1})}
// ---- Tiko et ses cartes de mots, pour les parents
const mc=$('#mots').getContext('2d'),CARTES=AR?[['أَزْرَق','#2260c8'],['أَرْنَب','#d42343'],['لَيْمُون','#8a6300'],['سَمَكَة','#0b7a70']]:[['blue','#2260c8'],[LG?'rabbit':'أَرْنَب','#d42343'],['orange','#b85300'],[LG?'fish':'سَمَكَة','#0b7a70']];
function cartes(t){g=mc;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,1000,560);const o={t,up:[1,1,1,1,0,0,0,0],by:-6*hop(t),m:{o:.25+.25*S(t*4),w:.4},brow:.5,look:[.5*S(t*.8),-.3],blink:t%3.9<.13?1:0};tiko8(500,535,.88,o);
 CARTES.forEach(([m,c],i)=>{const[x,y]=tikoHand(500,535,.88,o,i);g.save();g.translate(x+(i%2?-52:52),y-20);g.rotate((i%2?-1:1)*(.07+.03*S(t*1.6+i)));g.fillStyle='rgba(42,29,78,.2)';g.beginPath();g.roundRect(-108,-46,216,104,22);g.fill();g.fillStyle='#fff';g.beginPath();g.roundRect(-108,-54,216,104,22);g.fill();g.font='800 56px B';g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(m,0,0);g.restore()})}
// ---- boucle : arrêtée hors de l'écran
let motsVus=false,amisVus=false,raf=0;const tour=()=>{raf=0;if(document.hidden)return;const t=now();if(seen)draw(t);if(amisVus)for(const o of fc)ami(o,t);if(motsVus)cartes(t);if((seen||amisVus||motsVus)&&!calm)raf=requestAnimationFrame(tour)},go=()=>{if(!raf)raf=requestAnimationFrame(tour)};
new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;go()}).observe(cv);
new IntersectionObserver(e=>{amisVus=e.at(-1).isIntersecting;go()}).observe($('#amis'));
new IntersectionObserver(e=>{motsVus=e.at(-1).isIntersecting;go()}).observe($('#mots'));
document.addEventListener('visibilitychange',go);
new ResizeObserver(()=>{place();draw(now())}).observe(cv);
place();draw(now());document.fonts.load('800 40px B','1').then(()=>{place();go()});
// ---- l'épisode programmé devient un lien le jour de sa sortie
for(const a of document.querySelectorAll('[data-sortie]'))if(Date.now()>=Date.parse(a.dataset.sortie)){a.href=a.dataset.lien;a.classList.remove('attente');a.querySelector('em').remove()}
}
