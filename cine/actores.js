/* Los monitos: Fran, Gonza y Molly, con brazos articulados, gestos y edades. */
(function(){
'use strict';
var C=window.CINE,U=C.u,sin=Math.sin,cos=Math.cos,abs=Math.abs,PI=Math.PI,TAU=PI*2;
var ROPA={morado:{t:'#7b45b8',p:'#7f9cc7',k:'tee'},vestido:{t:'#c8304a',p:'#efc39d',k:'ves'},crema:{t:'#f3e7d6',p:'#e9dfd2',k:'tir'},gris:{t:'#b9bcc6',p:'#4a5068',k:'hoo'},cafe:{t:'#6a4a50',p:'#6d8fc4',k:'tir'},lila:{t:'#c9a5ee',p:'#5b6fa0',k:'hoo'},nina:{t:'#f58ab4',p:'#8a6fc0',k:'hoo',sc:1},navF:{t:'#1f7a4a',p:'#33323f',k:'nav'},pijF:{t:'#d9c2f2',p:'#d9c2f2',k:'pij'},blancoF:{t:'#f7f1ee',p:'#6d8fc4',k:'tee'},
 azul:{t:'#2f55b5',p:'#aeb4bd',k:'tee'},rosa:{t:'#d9728f',p:'#9db3cc',k:'hoo'},blanca:{t:'#f1f2f6',p:'#8d93a3',k:'tee'},negro:{t:'#2b2a33',p:'#7d9cc8',k:'tee'},navG:{t:'#c22740',p:'#33323f',k:'nav'},pijG:{t:'#4f6da8',p:'#4f6da8',k:'pij'},camisa:{t:'#a9cdea',p:'#3a3f55',k:'cam'},
 viejaF:{t:'#8a5fb0',p:'#5b5570',k:'cha'},viejoG:{t:'#4e7a62',p:'#54505a',k:'cha'},piel:{t:'#e3ad84',p:'#6d8fc4',k:'nada'}};
C.ROPA=ROPA;
function osc(c,k){return U.mix(c,'#2a1020',k)}
function ik(S,T,e,l1,l2){var dx=T[0]-S[0],dy=T[1]-S[1],d=Math.hypot(dx,dy)||.01,m=l1+l2-.05;if(d>m){dx*=m/d;dy*=m/d;d=m}var a=Math.atan2(dy,dx),q=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))));var E=[S[0]+cos(a+e*q)*l1,S[1]+sin(a+e*q)*l1];return[E,[S[0]+dx,S[1]+dy]]}
function brazo(g,lado,sp,fi,piel,o){var sx=lado==='L'?1:-1,S=[sx*(o.fr?6.7:7.4),-28.2],l1=8.4,l2=8.2,E,H;
  if(sp.to||sp.l){var T=sp.l||U.local(sp.to[0],sp.to[1]);var r=ik(S,T,sx*(sp.cod||-1)*-1*(T[0]*sx<S[0]*sx?1:1),l1,l2);E=r[0];H=r[1]}
  else{var a=sp.a||0,b=a+(sp.b||0);E=[S[0]+sx*sin(a)*l1,S[1]+cos(a)*l1];H=[E[0]+sx*sin(b)*l2,E[1]+cos(b)*l2]}
  var larga=/hoo|nav|pij|cam|cha/.test(fi.k),nada=fi.k==='tir'||fi.k==='nada'||fi.k==='ves',W=o.fr?4.7:5.5;g.lineCap='round';g.lineJoin='round';
  var ang=Math.atan2(H[1]-E[1],H[0]-E[0]);
  g.strokeStyle=piel;g.lineWidth=W*.86;g.beginPath();g.moveTo(S[0],S[1]);g.quadraticCurveTo(E[0],E[1],(E[0]+H[0])/2,(E[1]+H[1])/2);g.lineTo(H[0],H[1]);g.stroke();
  if(!nada){g.strokeStyle=fi.t;g.lineWidth=W*1.12;g.beginPath();g.moveTo(S[0],S[1]);if(larga){g.quadraticCurveTo(E[0],E[1],(E[0]+H[0])/2,(E[1]+H[1])/2);g.lineTo(H[0]-cos(ang)*1.7,H[1]-sin(ang)*1.7)}else g.lineTo(U.L(S[0],E[0],.62),U.L(S[1],E[1],.62));g.stroke();
    if(larga){g.strokeStyle='rgba(20,5,20,.12)';g.lineWidth=.8;g.beginPath();g.arc(E[0],E[1],1.8,0,3);g.stroke()}}
  g.save();g.translate(H[0],H[1]);g.rotate(ang);g.fillStyle=piel;g.beginPath();g.ellipse(1,0,3,2.6,0,0,TAU);g.fill();g.beginPath();g.ellipse(1.2,-sx*2.1,1.8,1,-sx*.5,0,TAU);g.fill();
  if(o.pul&&(lado==='L')){var q=larga?-1.2:-2.2;g.strokeStyle='#e0243f';g.lineWidth=1.05;g.beginPath();g.moveTo(q,-W*.5);g.quadraticCurveTo(q+.8,0,q,W*.5);g.stroke();g.lineWidth=.55;g.beginPath();g.moveTo(q+.3,0);g.lineTo(q+1.6,1.6);g.moveTo(q+.3,0);g.lineTo(q+2.2,.6);g.stroke()}
  g.restore();return U.mundo(H[0]-cos(ang)*(larga?1.2:2.2),H[1]-sin(ang)*(larga?1.2:2.2))}
function rizos(g,c,esp){(esp?[[-8.5,-38,5.6],[-7,-44,5.8],[-2,-48,6],[4,-47.5,5.8],[8,-42,5.8],[8,-36,5],[-5,-33,5],[4,-32.5,5.2],[0,-40,9]]:[[-10,-44,3.7],[-10.4,-47.6,3.2],[-8.2,-50.4,4.3],[-3.7,-53.6,4.7],[1.4,-54.2,4.8],[6.2,-52,4.6],[9.4,-48,4],[10.3,-44.2,3.1],[-5.4,-49.6,3.8],[0,-50.4,3.9],[5.2,-49.2,3.6]]).forEach(function(q){U.O(q[0],q[1],q[2],c)});g.strokeStyle='rgba(255,255,255,.13)';g.lineWidth=.9;(esp?[[-5,-42],[3,-44],[6,-37],[-4,-35],[1,-38]]:[[-7,-51],[-2,-54.5],[3,-54.5],[7.4,-50.5],[0,-50.5]]).forEach(function(q){g.beginPath();g.arc(q[0],q[1],2.3,3.4,5.8);g.stroke()})}
function cara(g,o,fr,piel,hy){
  g.save();g.beginPath();g.ellipse(0,-42,10.6,10.4,0,0,TAU);g.clip();var dx=(o.hx||0)*.82,dy=o.hy||0,t=C.t,e=o.ojos||'o',b=o.boca||'son',par=(t+(fr?0:1.37)+(o.x||0)*.01)%3.9<.13,ed=o.ed;
  var ru=o.rubor==null?.34:o.rubor;g.fillStyle='rgba(255,96,120,'+ru+')';g.beginPath();g.ellipse(-6.2+dx*.75,-38.3+dy,2.4,1.7,0,0,TAU);g.fill();g.beginPath();g.ellipse(6.2+dx*.75,-38.3+dy,2.4,1.7,0,0,TAU);g.fill();
  g.strokeStyle=g.fillStyle='#2a1719';g.lineCap='round';var ex=3.9,ey=-41.6+dy;
  [-1,1].forEach(function(k){var x=k*ex*(1-abs(dx)*.035)+dx,ce=e==='cerr'||e==='feliz'||(par&&e!=='sorp'&&e!=='triste');
    if(e==='cora'){U.cor(x,ey,1.9,'#e0243f');return}
    g.strokeStyle='#2a1719';
    if(ce){g.lineWidth=1.05;g.beginPath();if(e==='feliz')g.arc(x,ey+.9,1.9,PI+.25,TAU-.25);else g.arc(x,ey-.6,1.9,.25,PI-.25);g.stroke();if(fr&&e!=='feliz'){g.lineWidth=.6;g.beginPath();g.moveTo(x+k*1.8,ey+.1);g.lineTo(x+k*2.9,ey+.7);g.stroke()}}
    else{var ry=e==='sorp'?2.5:2.05,rx=e==='sorp'?1.9:1.6;g.fillStyle='#2a1719';g.beginPath();g.ellipse(x,ey,rx,ry,0,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+.55+(o.mx||0)*.3,ey-.8,.62,0,TAU);g.fill();g.beginPath();g.arc(x-.5,ey+.7,.3,0,TAU);g.fill();if(e==='bri'){g.beginPath();g.arc(x-.6,ey+.6,.6,0,TAU);g.fill()}
      if(fr){g.lineWidth=.7;g.beginPath();g.moveTo(x+k*1.1,ey-1.6);g.lineTo(x+k*2.7,ey-2.6);g.moveTo(x+k*1.5,ey-.9);g.lineTo(x+k*2.9,ey-1.4);g.stroke()}}
    g.lineWidth=fr?.7:1;g.strokeStyle=ed==='vi'?'#b9b4bc':'#2a1719';var cj=o.cejas||(e==='triste'?1.3:0),by=ey-(e==='sorp'?5.3:4.3);g.beginPath();g.moveTo(x-1.7,by-(k*cj)*.8);g.quadraticCurveTo(x,by-.8,x+1.7,by+(k*cj)*.8);g.stroke();
    if(o.lag){var u=(t*.45+(k>0?.5:0))%1;g.fillStyle='rgba(150,205,255,.95)';g.beginPath();g.arc(x+k*.8,ey+2+u*7,.95*(1-u*.4)*o.lag,0,TAU);g.fill()}
    if(ed==='vi'){g.strokeStyle='#8d6a3a';g.lineWidth=.65;g.beginPath();g.arc(x,ey+.1,3,0,TAU);g.stroke()}});
  if(ed==='vi'){g.beginPath();g.moveTo(dx-.9,ey);g.lineTo(dx+.9,ey);g.stroke();g.strokeStyle='rgba(120,60,50,.28)';g.lineWidth=.5;[-1,1].forEach(function(k){g.beginPath();g.moveTo(k*7+dx*.8,ey+1.6);g.lineTo(k*8.4+dx*.8,ey+1);g.moveTo(k*7+dx*.8,ey+2.4);g.lineTo(k*8.3+dx*.8,ey+2.6);g.stroke()})}
  g.strokeStyle='rgba(120,50,45,.4)';g.lineWidth=.6;g.beginPath();g.arc(dx*1.15,-39.4+dy,.7,.3,2.8);g.stroke();
  var lc=fr?'#c2405a':'#8a3f36',mx=dx*1.05,my=-36.7+dy;g.strokeStyle=lc;g.lineWidth=.95;
  if(b==='son'){g.beginPath();g.arc(mx,my-1.4,2.3,.35,2.8);g.stroke()}
  else if(b==='gran'){g.fillStyle='#7d1f33';g.beginPath();g.moveTo(mx-2.9,my-.9);g.quadraticCurveTo(mx,my-.2,mx+2.9,my-.9);g.quadraticCurveTo(mx+2.2,my+2.9,mx,my+2.9);g.quadraticCurveTo(mx-2.2,my+2.9,mx-2.9,my-.9);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(mx-2.4,my-.7);g.quadraticCurveTo(mx,my-.1,mx+2.4,my-.7);g.lineTo(mx+2,my+.3);g.quadraticCurveTo(mx,my+.7,mx-2,my+.3);g.fill();g.fillStyle='#f0768c';g.beginPath();g.ellipse(mx,my+2.1,1.3,.7,0,0,TAU);g.fill()}
  else if(b==='o'){g.fillStyle='#7d1f33';g.beginPath();g.ellipse(mx,my+.2,1.25,1.6,0,0,TAU);g.fill()}
  else if(b==='triste'){g.beginPath();g.arc(mx,my+1.6,2,PI+.4,TAU-.4);g.stroke()}
  else if(b==='seria'){g.beginPath();g.moveTo(mx-1.8,my);g.lineTo(mx+1.8,my);g.stroke()}
  else if(b==='pu'){g.fillStyle=lc;g.beginPath();g.ellipse(mx,my,1.5,1,0,0,TAU);g.fill()}
  else if(b==='beso'){g.fillStyle=lc;g.beginPath();g.ellipse(mx+(dx>0?.9:dx<0?-.9:0),my-.2,1.15,1.35,0,0,TAU);g.fill()}
  else if(b==='onda'){g.beginPath();g.moveTo(mx-2.4,my);g.quadraticCurveTo(mx-1.2,my-1.3,mx,my);g.quadraticCurveTo(mx+1.2,my+1.3,mx+2.4,my);g.stroke()}
  g.restore()}
/* o: x,y,s, ropa, pos, paso(fase), L,R (brazos), cab(inclinación), rot, hx,hy, ojos, boca, ed, pul */
function actor(w,o){
  var g=U.g(),t=C.t,fr=w==='ella',ed=o.ed||'ad',fi=ROPA[o.ropa||(ed==='vi'?(fr?'viejaF':'viejoG'):ed==='ni'?'nina':fr?'morado':'azul')],piel=fr?'#f0c4a0':'#e3ad84',pelo=ed==='vi'?(fr?'#dcd6df':'#c9c6cf'):'#1f1719',pos=o.pos||'pie',ph=o.paso,wk=ph!=null?sin(ph):0,by=ph!=null?abs(cos(ph))*1.3:sin(t*1.9+(fr?0:1.4))*.35;
  by+=o.salto||0;var A={R:o.R||{a:.16,b:-.06},L:o.L||{a:.16,b:-.06}},ret={};if(ph!=null){if(!o.R)A.R={a:.12,b:.1+wk*.3};if(!o.L)A.L={a:.12,b:.1-wk*.3}}
  g.save();g.translate(o.x||0,o.y||0);if(o.alfa!=null)g.globalAlpha*=o.alfa;var s=(o.s||6);g.scale(s,s);if(!fr&&ed!=='ni')g.scale(1.05,1.08);if(o.esp)g.scale(-1,1);if(ed==='ni')g.scale(.7,.7);
  if(!o.solo&&pos==='pie'&&o.sombra!==0){g.fillStyle='rgba(30,8,24,'+(.22/(1+(o.salto||0)*.2))+')';g.beginPath();g.ellipse(0,.6,11,2.3,0,0,TAU);g.fill()}
  if(o.rot){g.translate(0,o.piv||0);g.rotate(o.rot);g.translate(0,-(o.piv||0))}
  if(pos==='sit')g.translate(0,8);if(pos==='rod')g.translate(0,7);if(o.enc)g.translate(0,0);g.translate(0,-by);
  if(ed==='vi'&&!o.solo)g.rotate((o.curva==null?0:o.curva));
  if(o.solo){ret[o.solo]=brazo(g,o.solo,A[o.solo],fi,piel,{fr:fr,pul:o.pul});g.restore();return ret}
  var ho=fi.k==='hoo',cab=function(fn){g.save();g.translate(0,-33);g.rotate((o.cab||0)+sin(t*1.13+(fr?0:2)+(o.x||0)*.01)*.026);if(ed==='ni')g.scale(1.22,1.22);g.translate(0,33);fn();g.restore()};
  /* pelo de atrás */
  cab(function(){if(fr){if(ed==='vi'){U.O(0,-55,5.2,pelo);U.O(0,-43,11.6,pelo)}else if(ed==='ni'){U.O(0,-43,11.6,pelo);[-1,1].forEach(function(k){g.fillStyle=pelo;g.beginPath();g.moveTo(k*9,-46);g.quadraticCurveTo(k*19,-47,k*16+sin(t*3)*.8,-31);g.quadraticCurveTo(k*12,-34,k*9,-41);g.fill();U.O(k*11.4,-45.5,1.9,'#ff7fae')})}
    else{var v=(o.viento||0)*(1+.3*sin(t*3))+sin(t*1.27+(o.x||0)*.01)*.1,q=wk*1.2+v*7;g.fillStyle=pelo;g.beginPath();g.moveTo(-11.6,-45);g.bezierCurveTo(-15.5,-34,-13.5+q*.5,-24,-12+q,-15);g.quadraticCurveTo(-6+q,-12.5,0+q,-13);g.quadraticCurveTo(6+q,-12.5,12+q,-15);g.bezierCurveTo(13.5+q*.5,-24,15.5,-34,11.6,-45);g.closePath();g.fill()}}});
  if(ho&&o.cap!==1){g.fillStyle=osc(fi.t,.16);g.beginPath();g.ellipse(0,-31.5,9.4,4.6,0,0,TAU);g.fill()}
  if(o.cap===1)cab(function(){U.O(0,-42.5,13.2,osc(fi.t,.1))});
  if(o.atras){ret[o.atras]=brazo(g,o.atras,A[o.atras],fi,piel,{fr:fr,pul:o.pul})}
  /* piernas */
  var pc=fi.p,zap=o.desc?piel:ed==='vi'?'#5a4a52':'#fdfcfb',falda=fi.k==='ves';
  function pie(x,y,r){g.save();g.translate(x,y);g.rotate(r||0);U.R(-3.4,-2.6,7,3.6,1.8,zap);if(!o.desc)U.R(-3.4,.2,7,.9,.4,'rgba(60,40,60,.25)');g.restore()}
  if(o.piernas===0){}else if(pos==='pie'){[-1,1].forEach(function(k){var a=ph!=null?sin(ph+(k>0?PI:0)):0,al=ph!=null?Math.max(0,cos(ph+(k>0?PI:0)))*2.2:0;g.save();g.translate(k*3.8,-15.5);var w0=a*.42*(o.lat?1:.35);g.strokeStyle=falda?piel:pc;g.lineWidth=falda?4.4:6.3;g.lineCap='round';g.beginPath();g.moveTo(0,0);var fx=sin(w0)*13+(o.pier||0)*k,fy=12.6-al;g.quadraticCurveTo(k*.6+sin(w0)*7+al*.6,7-al*.4,fx,fy);g.stroke();pie(fx+(o.dir||0)*.9,fy+2.6,al*.08);g.restore()})}
  else if(pos==='sit'){[-1,1].forEach(function(k){g.strokeStyle=falda?piel:osc(pc,.08);g.lineWidth=falda?4.4:6;g.lineCap='round';var bal=o.bal?sin(t*2.6+k)*1.6:0;g.beginPath();g.moveTo(k*4.4,-10.5);g.lineTo(k*4.7+bal*.4,-1.8);g.stroke();pie(k*4.8+bal,.4);g.fillStyle=falda?piel:pc;g.beginPath();g.ellipse(k*4.3,-13,3.9,3.7,0,0,TAU);g.fill()})}
  else if(pos==='piso'){[-1,1].forEach(function(k){g.strokeStyle=falda?piel:pc;g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(k*3.6,-13);g.quadraticCurveTo(k*13,-14,k*9.5,-6);g.lineTo(k*-1.5,-4.5);g.stroke();pie(k*-3.5,-3.6)})}
  else if(pos==='rod'){U.R(-8.5,-14,8,7.5,3,pc);g.strokeStyle=pc;g.lineWidth=6;g.beginPath();g.moveTo(4,-14);g.lineTo(7.5,-9.5);g.stroke();pie(8.5,-6.6);U.R(-9,-9.5,9,3,1.5,osc(pc,.15))}
  /* torso */
  var tt=pos==='pie'?-13.4:-12.4,lg=g.createLinearGradient(-9,0,9,0),tc=fi.t;lg.addColorStop(0,U.mix(tc,'#ffffff',.1));lg.addColorStop(.55,tc);lg.addColorStop(1,osc(tc,.17));g.fillStyle=lg;var h2=fr?7.4:8.7,ci=fr?6.5:8.4;
  g.beginPath();g.moveTo(-h2+1.5,-31);g.quadraticCurveTo(-h2-1,-30.6,-h2-.6,-27);g.quadraticCurveTo(-ci,-21,-h2-.2,tt+1.4);g.quadraticCurveTo(0,tt+3,h2+.2,tt+1.4);g.quadraticCurveTo(ci,-21,h2+.6,-27);g.quadraticCurveTo(h2+1,-30.6,h2-1.5,-31);g.quadraticCurveTo(0,-32.4,-h2+1.5,-31);g.fill();
  if(falda){g.beginPath();g.moveTo(-6.8,-21);g.quadraticCurveTo(-9,-13,-13.5+wk,-7);g.quadraticCurveTo(0,-3.6,13.5+wk,-7);g.quadraticCurveTo(9,-13,6.8,-21);g.fill();g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=.9;g.beginPath();g.moveTo(-12.6+wk,-8.6);g.quadraticCurveTo(0,-5.2,12.6+wk,-8.6);g.stroke();U.R(-6.7,-21.6,13.4,1.7,.8,osc(tc,.3))}
  if(fi.k==='tir'||falda){g.fillStyle=piel;g.beginPath();g.moveTo(-h2-1,-31.6);g.lineTo(h2+1,-31.6);g.lineTo(h2+.6,-29);g.quadraticCurveTo(0,-25.4,-h2-.6,-29);g.fill();g.strokeStyle=tc;g.lineWidth=1.3;[-1,1].forEach(function(k){g.beginPath();g.moveTo(k*4.4,-31.6);g.lineTo(k*4.8,-27);g.stroke()})}
  if(fi.k==='hoo'){U.R(-5,-20.4,10,5.2,2,osc(tc,.12));g.strokeStyle='#fff';g.lineWidth=.8;g.beginPath();g.moveTo(-2,-30);g.lineTo(-2.3,-25);g.moveTo(2,-30);g.lineTo(2.3,-25.6);g.stroke();g.strokeStyle=osc(tc,.2);g.lineWidth=1.3;g.beginPath();g.moveTo(-h2+.4,tt+1.2);g.quadraticCurveTo(0,tt+2.6,h2-.4,tt+1.2);g.stroke()}
  if(fi.k==='nav'){U.R(-h2-.6,-24.6,h2*2+1.2,1.4,0,'#fff');for(var i=0;i<5;i++)U.cor(-6+i*3,-20.6,1.1,'#fff')}
  if(fi.k==='pij'){g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=.6;[-4.5,4.5].forEach(function(x){g.beginPath();g.moveTo(x,-30);g.lineTo(x,tt+1);g.stroke()});[-28,-24,-20].forEach(function(y){U.O(0,y,.7,'#fff')})}
  if(fi.k==='cam'){g.strokeStyle='rgba(60,90,130,.5)';g.lineWidth=.6;g.beginPath();g.moveTo(0,-30);g.lineTo(0,tt+1);g.stroke();[-27,-23,-19].forEach(function(y){U.O(0,y,.65,'#fff')});U.PO([[-3.4,-31.8],[0,-28.6],[-4.2,-28]],'#fff');U.PO([[3.4,-31.8],[0,-28.6],[4.2,-28]],'#fff')}
  if(fi.k==='cha'){g.fillStyle='#f5efe6';g.beginPath();g.moveTo(-3,-31.8);g.lineTo(3,-31.8);g.lineTo(0,-20);g.fill();g.strokeStyle=osc(tc,.3);g.lineWidth=.7;g.beginPath();g.moveTo(0,-20);g.lineTo(0,tt+1.6);g.stroke();[-18,-15].forEach(function(y){U.O(1.4,y,.7,'#f2dca4')})}
  if(fi.k==='nada'){g.strokeStyle='rgba(130,70,45,.3)';g.lineWidth=.7;g.beginPath();g.arc(-3.7,-26,3,.4,2.6);g.stroke();g.beginPath();g.arc(3.7,-26,3,.5,2.7);g.stroke();g.beginPath();g.moveTo(0,-24);g.lineTo(0,-17);g.stroke()}
  if(!fr&&fi.k==='tee'||fr&&fi.k==='tee'){g.strokeStyle=osc(tc,.2);g.lineWidth=.8;g.beginPath();g.arc(0,-32.4,3.9,.35,2.8);g.stroke()}
  if(o.cora){var hb=Math.pow(Math.max(0,sin(t*o.cora)),6);U.halo(1.8,-25,7+hb*5,'#ff4460',.7);U.cor(1.8,-25.4,1.9+hb*.8,'#ff3355')}
  /* cabeza */
  U.R(-2.7,-35,5.4,5.4,2,osc(piel,.1));
  cab(function(){
    if(!fr||ed==='vi')[-1,1].forEach(function(k){U.O(k*10.4+(o.hx||0)*-.3,-41,2,osc(piel,.06))});
    var fg=g.createRadialGradient(-3,-45,2,0,-41,13);fg.addColorStop(0,U.mix(piel,'#ffffff',.16));fg.addColorStop(1,piel);g.fillStyle=fg;g.beginPath();g.ellipse(0,-42,10.6,10.4,0,0,TAU);g.fill();
    cara(g,o,fr,piel);
    var dx=(o.hx||0)*.35;
    if(fr){g.fillStyle=pelo;
      if(ed==='ni'){g.beginPath();g.arc(0,-43,11.4,PI-.12,TAU+.12);g.quadraticCurveTo(9,-46,6+dx,-45);g.quadraticCurveTo(0,-43.6,-6+dx,-45);g.quadraticCurveTo(-9,-46,-11.4,-41.6);g.fill()}
      else{g.beginPath();g.arc(0,-43,11.5,PI-.16,TAU+.16);g.bezierCurveTo(10.6,-45.5,7+dx,-50,1+dx,-53);g.bezierCurveTo(-5+dx,-50,-10.4,-45.5,-11.4,-41);g.fill();
        if(ed!=='vi'){[-1,1].forEach(function(k){g.beginPath();g.moveTo(k*11.7,-44);g.quadraticCurveTo(k*12.6,-34,k*10.4,-25.5);g.quadraticCurveTo(k*8.8,-30,k*8.9,-38);g.quadraticCurveTo(k*9.4,-42,k*9.4,-45);g.fill()});if(o.moño!==0){g.save();g.translate(-8,-48.8);g.rotate(-.6);U.R(-3,-1.2,6,2.4,1.2,'#ff8fb1');g.restore()}}}
      g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=1;g.beginPath();g.arc(0,-43,8.8,3.7,4.5);g.stroke()}
    else rizos(g,pelo);
    if(o.gorro){g.fillStyle='#d12b45';g.beginPath();g.moveTo(-11,-49);g.quadraticCurveTo(0,-74,15.5,-60+sin(t*2));g.quadraticCurveTo(8,-56,11,-49);g.fill();U.R(-12.6,-51.6,25.2,5,2.5,'#fff');U.O(15.5,-59+sin(t*2),3.3,'#fff')}
    if(o.cap===1){g.strokeStyle=osc(fi.t,.04);g.lineWidth=3;g.beginPath();g.arc(0,-42.5,11.9,2.5,TAU+.64);g.stroke()}
    ret.cab=U.mundo(0,-42);ret.boca=U.mundo((o.hx||0)*1.05,-36.7+(o.hy||0));ret.alto=U.mundo(0,-58)});
  ret.cor=U.mundo(1.8,-25);if(o.obj){g.save();o.obj(g);g.restore()}
  ['R','L'].forEach(function(k){if(o.atras!==k&&o.sin!==k)ret[k]=brazo(g,k,A[k],fi,piel,{fr:fr,pul:o.pul})});
  g.restore();return ret}
/* de espaldas (para el cine y la banca). Muñeca izquierda = lado izquierdo de la pantalla */
function espal(w,o){var g=U.g(),t=C.t,fr=w==='ella',vi=o.ed==='vi',fi=ROPA[o.ropa||(vi?(fr?'viejaF':'viejoG'):fr?'morado':'azul')],piel=fr?'#f0c4a0':'#e3ad84',pelo=vi?(fr?'#dcd6df':'#c9c6cf'):'#1f1719';g.save();g.translate(o.x,o.y);g.scale(o.s||6,o.s||6);g.rotate(o.rot||0);g.translate(0,sin(t*1.8+(fr?0:1.4))*.3);
  var lg=g.createLinearGradient(-12,0,12,0);lg.addColorStop(0,osc(fi.t,.1));lg.addColorStop(.5,fi.t);lg.addColorStop(1,osc(fi.t,.2));g.fillStyle=lg;g.beginPath();g.moveTo(-14,6);g.quadraticCurveTo(-14.5,-22,-5,-25);g.lineTo(5,-25);g.quadraticCurveTo(14.5,-22,14,6);g.fill();
  if(fi.k==='hoo'){g.fillStyle=osc(fi.t,.16);g.beginPath();g.ellipse(0,-22,9,6,0,0,TAU);g.fill()}
  U.R(-3,-29,6,6,2,osc(piel,.1));g.save();g.translate(0,-27);g.rotate(o.cab||0);g.translate(0,27);
  if(!fr){[-1,1].forEach(function(k){U.O(k*10,-37,2,piel)});g.save();g.translate(0,2);rizos(g,pelo,1);g.restore()}
  else if(vi){U.O(0,-37,11.4,pelo);U.O(0,-49,5.4,pelo);g.strokeStyle='rgba(120,100,130,.3)';g.lineWidth=.8;g.beginPath();g.arc(0,-49,3.2,0,4);g.stroke();U.O(0,-49,1.4,'#a77be0')}
  else{g.fillStyle=pelo;g.beginPath();g.arc(0,-37,11.6,PI,TAU);g.bezierCurveTo(14.5,-26,12,-14,11,-4);g.quadraticCurveTo(0,0,-11,-4);g.bezierCurveTo(-12,-14,-14.5,-26,-11.6,-37);g.fill();g.strokeStyle='rgba(255,255,255,.1)';g.lineWidth=1;[-6,-2,3,7].forEach(function(q){g.beginPath();g.moveTo(q*.7,-46);g.quadraticCurveTo(q*1.4,-26,q,-6);g.stroke()});if(o.moño!==0)U.R(5,-45,5.4,2.4,1.2,'#ff8fb1')}
  var r={cab:U.mundo(0,-37),alto:U.mundo(0,-52)};g.restore();r.L=U.mundo(-13,-2);r.R=U.mundo(13,-2);g.restore();return r}
/* Molly, la calicó */
function molly(o){var g=U.g(),t=C.t,po=o.pos||'sit',wk=o.paso,Oo='#cb7631',B='#2b211f',W='#fffaf3',r={};g.save();g.translate(o.x,o.y);var s=o.s||5;g.scale((o.dir<0?-1:1)*s,s);if(o.rot)g.rotate(o.rot);
  if(po!=='col'&&o.sombra!==0){g.fillStyle='rgba(30,8,24,.2)';g.beginPath();g.ellipse(0,.4,12,1.8,0,0,TAU);g.fill()}
  function cola(x,y,a){g.strokeStyle=B;g.lineWidth=4.2;g.lineCap='round';g.beginPath();g.moveTo(x,y);var k=sin(t*2.2)*3;g.bezierCurveTo(x-7,y+1,x-11,y-5,x-7+k,y-13+a);g.stroke();g.strokeStyle=Oo;g.lineWidth=4.2;g.beginPath();g.moveTo(x-8.2+k*.7,y-9+a);g.lineTo(x-7+k,y-13+a);g.stroke()}
  function cab(z){g.fillStyle=B;g.beginPath();g.moveTo(-7,-2.6);g.lineTo(-6.6,-11.6);g.lineTo(-.6,-6.4);g.fill();g.fillStyle=Oo;g.beginPath();g.moveTo(7,-2.6);g.lineTo(6.6,-11.6);g.lineTo(.6,-6.4);g.fill();U.PO([[-5.6,-5.4],[-5.6,-9.4],[-2.9,-6.8]],'#f2a7b5');U.PO([[5.6,-5.4],[5.6,-9.4],[2.9,-6.8]],'#f2a7b5');
    g.save();g.beginPath();g.ellipse(0,0,7.8,7,0,0,TAU);g.clip();g.fillStyle=B;g.fillRect(-9,-9,9,18);g.fillStyle=Oo;g.fillRect(0,-9,9,18);g.fillStyle=W;g.beginPath();g.moveTo(.4,-6);g.quadraticCurveTo(3,1,8,4.6);g.lineTo(6,9);g.lineTo(-6,9);g.lineTo(-7,4.6);g.quadraticCurveTo(-2.4,1,.4,-6);g.fill();g.restore();
    if(z||o.ojos==='cerr'||(t+1)%4.3<.14){g.strokeStyle=z||o.ojos==='cerr'?'#e8d9c8':'#fff';g.lineWidth=.9;g.beginPath();g.arc(-3,-.8,1.7,.2,2.9);g.stroke();g.beginPath();g.arc(3,-.8,1.7,.2,2.9);g.stroke()}
    else{var ex=(o.mx||0)*.6,ey=(o.my||0)*.5;[-3,3].forEach(function(x){U.O(x,-.7,2,'#ecd86a');g.fillStyle='#121012';g.beginPath();g.ellipse(x+ex,-.7+ey,o.pup||.95,1.65,0,0,TAU);g.fill();U.O(x+ex+.4,-1.4+ey,.45,'#fff')})}
    U.PO([[-1.2,1.7],[1.2,1.7],[0,3]],'#f08ba4');g.strokeStyle='#8a5a58';g.lineWidth=.5;g.beginPath();g.arc(-1,3,1,.1,2.8);g.stroke();g.beginPath();g.arc(1,3,1,.3,3);g.stroke();g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=.3;[-1,1].forEach(function(k){for(var i=0;i<3;i++){g.beginPath();g.moveTo(k*4,2.2+i*.7);g.lineTo(k*10.5,1+i*1.6);g.stroke()}});
    if(o.gorro){g.fillStyle='#d12b45';g.beginPath();g.moveTo(-6,-6.4);g.quadraticCurveTo(0,-22,10,-13);g.quadraticCurveTo(5,-10.5,6,-6.4);g.fill();U.R(-7.4,-8.2,14.8,3.1,1.5,'#fff');U.O(10,-12.6,2.2,'#fff')}
    U.R(-5,6.2,10,1.7,.8,'#ff7fae');U.cor(0,8.3,1.3,'#ffd36b');r.cab=U.mundo(0,0)}
  if(po==='duer'){var br=sin(t*1.8)*.5;g.fillStyle=Oo;g.beginPath();g.ellipse(0,-6,13,7+br,0,0,TAU);g.fill();g.fillStyle=B;g.beginPath();g.ellipse(-5,-8.4,6.6,4.4,.3,0,TAU);g.fill();g.fillStyle=W;g.beginPath();g.ellipse(4,-2.8,7,3.2,0,0,TAU);g.fill();g.strokeStyle=B;g.lineWidth=4.2;g.lineCap='round';g.beginPath();g.moveTo(-11,-4);g.quadraticCurveTo(-4,2.4,7,-.6);g.stroke();g.translate(9,-7.4);g.rotate(.18);cab(1)}
  else if(po==='sit'||po==='pata'){cola(-7,-3,0);g.fillStyle=Oo;g.beginPath();g.ellipse(-1.4,-8.4,8.6,9,0,0,TAU);g.fill();g.fillStyle=B;g.beginPath();g.ellipse(-5.2,-8.6,4.6,7,.2,0,TAU);g.fill();g.fillStyle=W;g.beginPath();g.ellipse(3.6,-8,4.2,7.4,0,0,TAU);g.fill();U.R(.6,-3.4,3.4,3.6,1.6,W);if(po==='pata'){g.strokeStyle=W;g.lineWidth=3.4;g.lineCap='round';g.beginPath();g.moveTo(6,-9);var py=o.py||0;g.lineTo(13+sin(t*7)*1.4,-16-py+cos(t*7)*1.6);g.stroke();r.pata=U.mundo(13,-16-py)}else U.R(5,-3.4,3.4,3.6,1.6,W);g.translate(3,-19.6+sin(t*1.6)*.25);g.rotate(o.cab||0);cab()}
  else{var by=wk!=null?abs(sin(wk))*.8:0;g.translate(0,-by);cola(-10,-10,0);for(var i=0;i<4;i++){g.save();g.translate([-8,-4,4.4,8.6][i],-6);g.rotate(wk!=null?sin(wk+i*1.6)*.55:0);U.R(-1.6,0,3.3,6.6+by,1.5,i%2?W:B);g.restore()}g.fillStyle=Oo;g.beginPath();g.ellipse(0,-9.4,12.4,6.4,0,0,TAU);g.fill();g.fillStyle=B;g.beginPath();g.ellipse(-3.4,-11.6,6.4,3.9,0,0,TAU);g.fill();g.fillStyle=W;g.beginPath();g.ellipse(6.4,-7.2,5.4,3.8,0,0,TAU);g.fill();g.translate(12,po==='come'?-7+sin(t*11)*1.1:-16.4);g.rotate(o.cab||0);cab()}
  g.restore();return r}
/* flores y ramo */
function flor(x,y,s,c,tipo,rot){var g=U.g();g.save();g.translate(x,y);g.rotate(rot||0);g.scale(s,s);if(tipo==='tul'){g.strokeStyle='#4f9a5c';g.lineWidth=1.9;g.beginPath();g.moveTo(0,0);g.lineTo(0,-14);g.stroke();U.EL(-3.4,-4,1.8,5,-.5,'#5cab68');U.EL(3.4,-4,1.8,5,.5,'#5cab68');g.fillStyle=c;g.beginPath();g.moveTo(-5,-14);g.quadraticCurveTo(-6,-21,-4.5,-24);g.lineTo(-1.8,-20.5);g.lineTo(0,-25);g.lineTo(1.8,-20.5);g.lineTo(4.5,-24);g.quadraticCurveTo(6,-21,5,-14);g.quadraticCurveTo(0,-10.5,-5,-14);g.fill();U.EL(-1.8,-16.5,1.2,3.2,0,'rgba(255,255,255,.28)')}
  else if(tipo==='rosa'){U.O(0,0,6,c);g.strokeStyle='rgba(60,0,20,.28)';g.lineWidth=1;g.beginPath();for(var a=0;a<9;a+=.3){var r=.4+a*.55;g.lineTo(cos(a)*r,sin(a)*r)}g.stroke()}
  else{for(var i=0;i<(tipo==='gir'?12:6);i++){g.save();g.rotate(i*TAU/(tipo==='gir'?12:6));U.EL(0,-5.4,tipo==='gir'?1.9:2.9,4.2,0,c);g.restore()}U.O(0,0,tipo==='gir'?3.7:2.4,tipo==='gir'?'#6b4122':'#ffe08a')}g.restore()}
function ramo(x,y,s,rot){var g=U.g();g.save();g.translate(x,y);g.rotate((rot||0)+sin(C.t*1.4)*.02);g.scale(s,s);U.PO([[-16,-14],[16,-14],[5,16],[-5,16]],'#f7b9c9');U.PO([[-16,-14],[-4,-14],[-1,16],[-5,16]],'#fbd2dc');[[-13,-16,'#e2455f','rosa'],[-6,-22,'#ffc93d','gir'],[2,-24,'#f58ab4','rosa'],[10,-20,'#a77be0','mar'],[14,-14,'#ff9d5c','rosa'],[-10,-10,'#a77be0','mar'],[-2,-14,'#e2455f','rosa'],[6,-12,'#ffc93d','gir']].forEach(function(q){U.EL(q[0]+3,q[1]+3,5,2.4,.6,'#5a9a62');flor(q[0],q[1],.95,q[2],q[3])});U.R(-6,6,12,3.4,1.6,'#e0243f');g.restore()}
/* abrazo o beso: k acerca (0 lejos, 1 juntos) */
function pareja(x,y,s,o){o=o||{};var k=o.k==null?1:o.k,ap=sin(C.t*1.6)*.5+.5,d=(o.ancho||46)*(1-k)+(o.beso?10.1:10.6)-ap*.5,ab=U.sm(.75,1,k),g=U.g(),r={},E={},G={};
  g.save();g.translate(x,y);g.rotate((o.giro||0)+(k>.9?sin(C.t*.9)*.012:0));g.translate(-x,-y);
  function m(a,b){for(var q in b)a[q]=b[q];return a}
  G=m({x:x+d*s,y:y,s:s,hx:-3.4,cab:-.17*ab,ojos:ab>.5?'cerr':'o',boca:o.beso&&ab>.6?'beso':'son',paso:k<1&&o.anda!==0?C.t*9:null,pul:o.pul,ropa:o.rG,ed:o.ed},o.G||{});
  E=m({x:x-d*s,y:y,s:s,hx:3.4,cab:.17*ab,ojos:ab>.5?'cerr':'o',boca:o.beso&&ab>.6?'beso':'son',paso:k<1&&o.anda!==0?C.t*9+2:null,pul:o.pul,ropa:o.rE,ed:o.ed},o.E||{});
  if(ab>0){G.R={l:[-7.4-9*ab,-28.4+7*ab]};G.L={l:[7.4-1*ab,-17-7*ab]};E.L={l:[7+9*ab,-14.6-14*ab]};E.R={l:[-6.7+3*ab,-13-8*ab]};G.sin='R'}
  r.G=actor('el',G);r.E=actor('ella',E);if(ab>0){G.solo='R';G.R={l:[-15,-21+Math.max(0,sin(C.t*3.4))*1.5]};r.G.R=actor('el',G).R;if(r.G.R)delete G.solo}
  g.restore();return r}
C.a={pareja:pareja,actor:actor,espal:espal,molly:molly,flor:flor,ramo:ramo};
})();
