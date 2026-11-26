(function(){
var c=document.getElementById('bg'),x=c.getContext('2d'),W,H,D=Math.min(window.devicePixelRatio||1,2);
function rs(){W=innerWidth;H=innerHeight;c.width=W*D;c.height=H*D;x.setTransform(D,0,0,D,0,0)}
addEventListener('resize',rs);rs();
var sy=0,tg=0,bar=document.getElementById('bar'),sp=document.getElementById('sp');
function mx(){return Math.max(1,document.documentElement.scrollHeight-innerHeight)}
function frame(t){
  tg=scrollY;sy+=(tg-sy)*.09;
  var pr=Math.min(1,Math.max(0,sy/mx()));
  bar.style.width=(pr*100)+'%';sp.textContent=Math.round(Math.min(320,Math.abs(tg-sy)*5));
  var hue=270+pr*150,hz=H*.52,i,k,N=18,off=sy/140+t/6000;
  var g=x.createLinearGradient(0,0,0,hz);
  g.addColorStop(0,'hsl('+hue+',70%,6%)');g.addColorStop(1,'hsl('+(hue+50)+',85%,28%)');
  x.fillStyle=g;x.fillRect(0,0,W,hz);
  for(i=0;i<60;i++){var a=(i*97.3)%W,b=(i*53.7)%(hz*.8);x.fillStyle='rgba(255,255,255,'+(.3+.4*Math.sin(t/700+i))+')';x.fillRect(a,b,1.5,1.5)}
  var r=Math.min(W,H)*(.16+.08*pr),sg=x.createLinearGradient(0,hz-r,0,hz);
  sg.addColorStop(0,'hsl('+(hue+90)+',100%,65%)');sg.addColorStop(1,'hsl('+(hue+20)+',100%,55%)');
  x.fillStyle=sg;x.beginPath();x.arc(W/2,hz-r*.15,r,Math.PI,0);x.fill();
  x.fillStyle='hsl('+hue+',60%,7%)';x.beginPath();x.moveTo(0,hz);
  for(i=0;i<=W;i+=20){x.lineTo(i,hz-(Math.sin(i/90+sy/900)*.5+Math.sin(i/37)*.3+.8)*H*.05)}
  x.lineTo(W,hz);x.fill();
  x.fillStyle='hsl('+hue+',55%,5%)';x.fillRect(0,hz,W,H-hz);
  x.lineWidth=1.5;x.strokeStyle='hsla('+(hue+120)+',100%,60%,.55)';
  for(i=0;i<N;i++){var p=((i+off)%N)/N,y=hz+(H-hz)*p*p;x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke()}
  for(k=-14;k<=14;k++){x.beginPath();x.moveTo(W/2+k*8,hz);x.lineTo(W/2+k*W*.14,H);x.stroke()}
  x.fillStyle='hsl('+hue+',30%,9%)';x.beginPath();x.moveTo(W/2-W*.03,hz);x.lineTo(W/2+W*.03,hz);x.lineTo(W/2+W*.5,H);x.lineTo(W/2-W*.5,H);x.fill();
  x.strokeStyle='hsl('+(hue+150)+',100%,65%)';x.lineWidth=3;
  x.beginPath();x.moveTo(W/2-W*.03,hz);x.lineTo(W/2-W*.5,H);x.moveTo(W/2+W*.03,hz);x.lineTo(W/2+W*.5,H);x.stroke();
  x.fillStyle='#fff';
  for(i=0;i<N;i++){var p0=((i+off)%N)/N,p1=p0+.45/N,y0=hz+(H-hz)*p0*p0,y1=hz+(H-hz)*p1*p1,w0=2+p0*p0*W*.02,w1=2+p1*p1*W*.02;
    x.beginPath();x.moveTo(W/2-w0,y0);x.lineTo(W/2+w0,y0);x.lineTo(W/2+w1,y1);x.lineTo(W/2-w1,y1);x.fill()}
  var v=Math.abs(tg-sy);x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=1;
  for(i=0;i<Math.min(40,v*.6);i++){var ax=(i*131.7)%W,ay=(i*71.3+t*.8)%H;x.beginPath();x.moveTo(ax,ay);x.lineTo(ax,ay+v*1.2);x.stroke()}
  var vg=x.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.9);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');
  x.fillStyle=vg;x.fillRect(0,0,W,H);
  requestAnimationFrame(frame)}
requestAnimationFrame(frame);
var secs=document.querySelectorAll('section'),dots=document.getElementById('dots');
secs.forEach(function(s,j){var b=document.createElement('button');b.setAttribute('aria-label','Section '+(j+1));b.onclick=function(){s.scrollIntoView({behavior:'smooth'})};dots.appendChild(b)});
var so=new IntersectionObserver(function(e){e.forEach(function(n){if(n.isIntersecting){var j=Array.prototype.indexOf.call(secs,n.target);Array.prototype.forEach.call(dots.children,function(d,k){d.classList.toggle('on',k===j)})}})},{threshold:.5});
secs.forEach(function(s){so.observe(s)});
var Q=[['Quel est mon jeu préféré ?',['Need for Speed','Gran Turismo','Formule 1'],1],['Quelle société a créé Gran Turismo ?',['Nintendo','Polyphony Digital','Ubisoft'],1],['Dans quel pays se déroulent les 24 Heures du Mans ?',['L’Italie','L’Allemagne','La France'],2],
['Quelle écurie de F1 a un cheval cabré comme logo ?',['Ferrari','McLaren','Red Bull'],0],
['À peu près à quelle vitesse maximale peut aller une F1 ?',['150 km/h','350 km/h','800 km/h'],1],
['Combien dure un arrêt aux stands très rapide en F1 (4 pneus changés) ?',['Environ 20 secondes','Environ 2 minutes','Environ 2 secondes'],2],
['Le drift, cette glisse contrôlée en virage, vient de quel pays ?',['Le Japon','Les États-Unis','L’Italie'],0],
['À quoi sert le retour de force (force feedback) d’un volant de jeu ?',['À faire vibrer le téléphone','À changer la musique','À sentir la route dans les mains'],2],
['En quelle année le premier Gran Turismo est-il sorti ?',['1987','1997','2007'],1]];
var qi=0,sc=0,qb=document.getElementById('qq');
function showQ(){qb.innerHTML='';
 if(qi>=Q.length){var f=document.createElement('p');f.textContent='Score : '+sc+' / '+Q.length+(sc===Q.length?' — Bravo, tu me connais parfaitement ! 🏁':' — Pas mal, essaie encore !');var rb=document.createElement('button');rb.className='qb';rb.textContent='Rejouer';rb.onclick=function(){qi=0;sc=0;showQ()};qb.appendChild(f);qb.appendChild(rb);return}
 var q=Q[qi],h=document.createElement('p');h.style.color='#fff';h.textContent=(qi+1)+'. '+q[0];qb.appendChild(h);
 q[1].forEach(function(o,j){var b=document.createElement('button');b.className='qb';b.textContent=o;
  b.onclick=function(){if(j===q[2]){sc++;b.classList.add('ok')}else{b.classList.add('no')}
   Array.prototype.forEach.call(qb.querySelectorAll('button'),function(z){z.disabled=true});
   setTimeout(function(){qi++;showQ()},900)};qb.appendChild(b)})}
showQ();
var io=new IntersectionObserver(function(e){e.forEach(function(n){if(n.isIntersecting)n.target.classList.add('v')})},{threshold:.2});
document.querySelectorAll('.r').forEach(function(el){io.observe(el)});
})();
