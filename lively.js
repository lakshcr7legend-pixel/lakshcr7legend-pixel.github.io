(function(){
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var hero=document.querySelector('.hero');
if(hero){
 hero.insertAdjacentHTML('afterbegin','<div class="aurora" aria-hidden="true"><i></i><i></i><i></i></div><div class="spot" aria-hidden="true"></div>');
 hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();hero.style.setProperty('--mx',(e.clientX-r.left)+'px');hero.style.setProperty('--my',(e.clientY-r.top)+'px')});
 var h=document.getElementById('hero-h');
 if(h&&!rm){var sp=h.querySelector('[aria-hidden="true"]');if(sp){var ws=sp.textContent.trim().split(/\s+/);sp.innerHTML=ws.map(function(w,i){return '<span class="w" style="--i:'+i+'">'+w+'</span>'}).join('')}}
 if(!rm){
  var c=document.createElement('canvas');c.id='sand';hero.insertBefore(c,hero.children[2]);
  var x=c.getContext('2d'),W,H,P=[],cols=['#B06C47','#C28B84','#EBD6D1','#F6EDE6'],m={x:-999,y:-999};
  var mk=function(r){return{x:Math.random()*W,y:r?Math.random()*H:-5,v:.25+Math.random()*.9,s:.6+Math.random()*1.9,c:cols[Math.random()*cols.length|0],a:.3+Math.random()*.6,d:Math.random()*6}};
  var size=function(){W=c.width=hero.clientWidth;H=c.height=hero.clientHeight;P=[];for(var i=0,n=Math.round(W*H/8000);i<n;i++)P.push(mk(true))};
  hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top});
  hero.addEventListener('pointerleave',function(){m.x=m.y=-999});
  var vis=true;new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(hero);
  var t=function(T){if(vis){x.clearRect(0,0,W,H);for(var i=0;i<P.length;i++){var p=P[i];p.y+=p.v;p.x+=Math.sin(T/1500+p.d)*.25;var dx=p.x-m.x,dy=p.y-m.y,q=dx*dx+dy*dy;if(q<9000){var f=(1-q/9000)*3,r=Math.sqrt(q+1);p.x+=dx/r*f;p.y+=dy/r*f}if(p.y>H+5){P[i]=mk(false);continue}x.globalAlpha=p.a*(.55+.45*Math.sin(T/380+p.d*3));x.fillStyle=p.c;x.fillRect(p.x,p.y,p.s,p.s)}}requestAnimationFrame(t)};
  size();addEventListener('resize',size);requestAnimationFrame(t);
 }
}
// 3D tilt cards
if(!rm&&matchMedia('(hover:hover)').matches){document.querySelectorAll('.pc,.biz-tile,.sp-card,.gift-text').forEach(function(el){el.classList.add('tilt');
 el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;el.style.setProperty('--ry',((px-.5)*10)+'deg');el.style.setProperty('--rx',((.5-py)*8)+'deg');el.style.setProperty('--gx',(px*100)+'%');el.style.setProperty('--gy',(py*100)+'%');el.classList.add('on')});
 el.addEventListener('pointerleave',function(){el.classList.remove('on')})})}
// floating dock
var d=document.createElement('nav');d.className='dock';d.setAttribute('aria-label','Quick navigation');
d.innerHTML='<a href="#ritual">Ritual</a><a href="#range">Range</a><a href="#gift">Gift</a><a class="cta" href="#waitlist">Waitlist</a>';document.body.appendChild(d);
var links=[].slice.call(d.querySelectorAll('a'));
d.addEventListener('pointermove',function(e){links.forEach(function(a){var r=a.getBoundingClientRect(),dist=Math.abs(e.clientX-(r.left+r.width/2));a.style.setProperty('--s',(1+Math.max(0,1-dist/110)*.16).toFixed(3))})});
d.addEventListener('pointerleave',function(){links.forEach(function(a){a.style.setProperty('--s',1)})});
var bar=document.createElement('div');bar.className='sbar';document.body.appendChild(bar);
var ids=['ritual','range','gift','waitlist'];
function sc(){var y=scrollY,h=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?y/h:0)+')';d.classList.toggle('show',y>innerHeight*.7);
 var cur='';ids.forEach(function(i){var e=document.getElementById(i);if(e&&e.getBoundingClientRect().top<innerHeight*.45)cur=i});links.forEach(function(a){a.classList.toggle('act',a.getAttribute('href')==='#'+cur)})}
addEventListener('scroll',sc,{passive:true});sc();
})();
