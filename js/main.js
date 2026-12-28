(function(){'use strict';
var Q=function(s){return document.querySelector(s)},A=function(s){return [].slice.call(document.querySelectorAll(s))},H=document.documentElement,d=Q('#xem'),k=Q('.khung');
// to sang muc dang xem tren thanh dieu huong
var ma=A('.thanh a'),dich=ma.map(function(a){return Q(a.getAttribute('href'))}),cho=0;
function xet(){cho=0;var n=-1;dich.forEach(function(e,i){if(e.getBoundingClientRect().top<innerHeight*.2)n=i});if(innerHeight+scrollY>=H.scrollHeight-4)n=dich.length-1;ma.forEach(function(a,i){a.classList.toggle('nay',i===n);if(i===n)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})}
addEventListener('scroll',function(){if(!cho)cho=requestAnimationFrame(xet)},{passive:true});addEventListener('resize',xet);xet();
// xem bao cao, phong to anh
function mo(n,ds,mot){Q('#xem-ten').textContent=n;k.textContent='';k.classList.toggle('mot',mot);ds.forEach(function(s,i){var g=new Image();g.alt=mot?n:n+', trang '+(i+1);if(!mot){g.width=1100;g.height=1424;g.loading=i>1?'lazy':'eager'}g.src=s;k.appendChild(g)});H.style.overflow='hidden';d.showModal();k.scrollTop=0}
A('[data-bao]').forEach(function(b){b.onclick=function(){var i=b.dataset.bao,ds=[];for(var t=1;t<=+b.dataset.trang;t++)ds.push('assets/trang/b'+i+'-'+t+'.webp');mo('Báo cáo Bài '+i,ds,false)}});
A('.mo').forEach(function(b){b.onclick=function(){mo(b.querySelector('img').alt,[b.dataset.anh],true)}});
Q('#dong').onclick=function(){d.close()};d.onclick=function(e){if(e.target===d)d.close()};d.addEventListener('close',function(){H.style.overflow='';k.textContent=''});
var it=matchMedia('(prefers-reduced-motion:reduce)').matches,chuot=matchMedia('(hover:hover) and (pointer:fine)').matches,tien=Q('.tien'),hero=Q('.hero');
// thanh tien do
function td(){tien.style.setProperty('--p',scrollY/Math.max(1,H.scrollHeight-innerHeight))}addEventListener('scroll',td,{passive:true});td();
// mo hinh xoay theo cuon, keo duoc
function khung(e,g){var n=((Math.round(g)%24)+24)%24;if(n===e._n)return;e._n=n;e.style.backgroundPosition=(n%6)*20+'% '+Math.floor(n/6)*33.3333+'%'}
var thay=new Set(),rf=0,cuonY=scrollY,io=new IntersectionObserver(function(l){l.forEach(function(x){x.isIntersecting?thay.add(x.target):thay.delete(x.target)});chay()},{rootMargin:'60px'});
A('.keo').forEach(function(e){e._g=0;e._v=0;io.observe(e);var x0,g0,xt;e.onpointerdown=function(v){x0=xt=v.clientX;g0=e._g;e._k=1;e.setPointerCapture(v.pointerId)};e.onpointermove=function(v){if(!e._k)return;e._v=(v.clientX-xt)*.06;xt=v.clientX;e._g=g0-(v.clientX-x0)/16;khung(e,e._g)};e.onpointerup=e.onpointercancel=function(){e._k=0;e._v=-e._v;chay()}});
function buoc(){rf=0;var dy=scrollY-cuonY,con=false;cuonY=scrollY;thay.forEach(function(e){if(e._k)return;if(!it)e._v+=dy*.0012;e._v*=.93;e._g+=e._v;if(Math.abs(e._v)<.05){e._v=0;var r=Math.round(e._g/24)*24;if(Math.abs(r-e._g)>.4){e._g+=(r-e._g)*.08;con=true}}else con=true;khung(e,e._g)});if(con)chay()}
function chay(){if(!rf)rf=requestAnimationFrame(buoc)}addEventListener('scroll',chay,{passive:true});
// chan dung nghieng, duong giong theo chuot, bam giay de trong cay
var chd=Q('.chd'),vuon=Q('.vuon'),ng=Q('.ngang'),dc=Q('.doc'),px=0,py=0,rr=0;
if(chuot&&!it){hero.addEventListener('pointermove',function(e){px=e.clientX;py=e.clientY;if(!rr)rr=requestAnimationFrame(function(){rr=0;var r=hero.getBoundingClientRect();hero.classList.add('co');ng.style.transform='translateY('+(py-r.top)+'px)';dc.style.transform='translateX('+px+'px)';chd.style.setProperty('--ry',(px/innerWidth-.5)*9+'deg');chd.style.setProperty('--rx',(.5-py/innerHeight)*6+'deg')})});hero.addEventListener('pointerleave',function(){hero.classList.remove('co')})}
var dem=0;function trong(x,y,s){var g=document.createElementNS('http://www.w3.org/2000/svg','svg'),u=document.createElementNS('http://www.w3.org/2000/svg','use');u.setAttribute('href','#c'+dem++%3);g.appendChild(u);g.style.cssText='left:'+x+'px;top:'+y+'px;width:'+s+'px;height:'+s+'px';vuon.appendChild(g);if(vuon.children.length>36)vuon.firstChild.remove();if(!it)g.animate([{transform:'translate(-50%,-50%) scale(0) rotate(-120deg)'},{transform:'translate(-50%,-50%) scale(1) rotate(0)'}],{duration:700,easing:'cubic-bezier(.3,1.7,.5,1)'})}
hero.addEventListener('click',function(e){if(e.target.closest('a'))return;var r=hero.getBoundingClientRect();trong(e.clientX-r.left,e.clientY-r.top,56+Math.random()*60)});
[[.03,.16,90],[.022,.42,56],[.5,.1,74],[.55,.93,96],[.045,.9,110],[.34,.95,60],[.965,.12,100],[.97,.9,84],[.57,.27,50]].forEach(function(c,i){setTimeout(function(){trong(c[0]*hero.clientWidth,c[1]*hero.clientHeight,c[2]*Math.min(1,.55+innerWidth/3200))},it?0:500+i*130)});
// lap mat bang: tung lo roi xuong
var mb=Q('.mb');if(!it){mb.classList.add('cho');new IntersectionObserver(function(l,o){if(!l[0].isIntersecting)return;o.disconnect();mb.classList.remove('cho');A('.mb li').forEach(function(e,i){e.animate([{transform:'translateY(-240px)',opacity:0},{transform:'translateY(0)',opacity:1,offset:.6},{transform:'translateY(-14px)',offset:.78},{transform:'none'}],{duration:850,delay:i*140,easing:'cubic-bezier(.45,0,.55,1)',fill:'backwards'})})},{threshold:.15}).observe(mb)}
// chuyen muc: to ban ve quet ngang
var ban=0,toi='';function den(h){var e=h==='#'?null:Q(h);window.scrollTo({top:e?e.getBoundingClientRect().top+scrollY-parseFloat(getComputedStyle(H).scrollPaddingTop):0,behavior:'instant'});cuonY=scrollY;history.replaceState(null,'',h==='#'?location.pathname+location.search:h);if(e){e.tabIndex=-1;e.focus({preventScroll:true});e.style.outline='none'}xet()}
document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a||a.className==='bo'||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();var h=a.getAttribute('href');toi=h;if(it)return den(h);if(ban)return;ban=1;var m=document.createElement('div');m.className='man';m.textContent=/^#bai-\d/.test(h)?'Bài '+h.slice(5):h==='#'?'':a.closest('.thanh,.nuts')?a.textContent:'';document.body.appendChild(m);m.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:340,easing:'cubic-bezier(.6,0,.3,1)',fill:'forwards'}).onfinish=function(){den(toi);m.animate([{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 0 0 100%)'}],{duration:420,delay:140,easing:'cubic-bezier(.6,0,.3,1)',fill:'forwards'}).onfinish=function(){m.remove();ban=0}}});
// cay lon moc len
var cl=Q('.cl'),tc=0;function moc(){cancelAnimationFrame(tc);var t0=0;(function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/2600);khung(cl,p*23);if(p<1)tc=requestAnimationFrame(f)})(performance.now())}
khung(cl,it?23:0);if(!it){new IntersectionObserver(function(l,o){if(l[0].isIntersecting){o.disconnect();setTimeout(moc,250)}},{threshold:.5}).observe(cl);Q('.cayl button').onclick=moc}
// do ben le: keo tha, cham thi lac
A('.do').forEach(function(e){var x0,y0,X=0,Y=0,k=0,m=e.firstChild;e.onpointerdown=function(v){k=1;x0=v.clientX-X;y0=v.clientY-Y;e.setPointerCapture(v.pointerId);v.preventDefault()};e.onpointermove=function(v){if(k){X=v.clientX-x0;Y=v.clientY-y0;e.style.translate=X+'px '+Y+'px'}};e.onpointerup=e.onpointercancel=function(){k=0};if(!it)e.onpointerenter=function(){if(!m.getAnimations().length)m.animate([{rotate:'0deg'},{rotate:'9deg'},{rotate:'-7deg'},{rotate:'4deg'},{rotate:'0deg'}],{duration:800,easing:'ease-in-out'})}});

})();
