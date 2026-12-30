/* Motor de la película: lienzo 720x1280, todo se dibuja en función del tiempo. */
(function(){
'use strict';
var C=window.CINE={W:720,H:1280,esc:[],caps:[],im:{},vi:{},t:0};
if(window.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=typeof r==='number'?r:(r&&r[0])||0;r=Math.min(Math.abs(r),Math.abs(w)/2,Math.abs(h)/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};
var g=null,cv=null,base=null,inv=null,B0=null,VH=1280,OY=0,main=null,off=null;
var PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max;
function sm(a,b,t){t=max(0,min(1,(t-a)/(b-a)));return t*t*(3-2*t)}
function li(a,b,t){return max(0,min(1,(t-a)/(b-a)))}
function L(a,b,k){return a+(b-a)*k}
function ent(a,b,c,d,t){return sm(a,b,t)*(1-sm(c,d,t))}
function reb(a,b,t){t=li(a,b,t);if(t<=0)return 0;if(t>=1)return 1;return 1+2.2*Math.pow(t-1,3)+1.2*Math.pow(t-1,2)}
function rn(i){var x=sin(i*127.1+3.7)*43758.5453;return x-Math.floor(x)}
function hx(c){if(c[0]==='r')return c.slice(4,-1).split(',').map(Number);var p=parseInt(c.slice(1),16);return[p>>16&255,p>>8&255,p&255]}
function mix(a,b,k){k=max(0,min(1,k));var p=hx(a),q=hx(b);return'rgb('+p.map(function(v,i){return Math.round(L(v,q[i],k))}).join(',')+')'}
function al(c,a){var p=hx(c);return'rgba('+p.join(',')+','+a+')'}
function R(x,y,w,h,r,c){g.fillStyle=c;g.beginPath();if(r&&g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);g.fill()}
function O(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
function EL(x,y,a,b,r,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r||0,0,TAU);g.fill()}
function PO(p,c){g.fillStyle=c;g.beginPath();p.forEach(function(q,i){i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.closePath();g.fill()}
function cor(x,y,s,c){g.beginPath();g.moveTo(x,y+s*.9);g.bezierCurveTo(x-s*1.6,y-s*.1,x-s*.9,y-s*1.1,x,y-s*.35);g.bezierCurveTo(x+s*.9,y-s*1.1,x+s*1.6,y-s*.1,x,y+s*.9);g.closePath();if(c){g.fillStyle=c;g.fill()}}
var HC={};
function halo(x,y,r,c,a){if(r<=0||a<=.004)return;var k=HC[c];if(!k){k=HC[c]=document.createElement('canvas');k.width=k.height=128;var q=k.getContext('2d'),d=q.createRadialGradient(64,64,0,64,64,64);d.addColorStop(0,al(c,1));d.addColorStop(.35,al(c,.42));d.addColorStop(1,al(c,0));q.fillStyle=d;q.fillRect(0,0,128,128)}var o=g.globalAlpha;g.globalAlpha=o*min(1,a);g.drawImage(k,x-r,y-r,r*2,r*2);g.globalAlpha=o}
function cielo(){var a=arguments,d=g.createLinearGradient(0,-150,0,1430),n=a.length;for(var i=0;i<n;i++)d.addColorStop(i/(n-1),a[i]);g.fillStyle=d;g.fillRect(-400,-400,1520,2080)}
function estr(n,h,a,t){g.fillStyle='#fff';var o=g.globalAlpha;for(var i=0;i<n;i++){g.globalAlpha=o*a*(.25+.75*abs(sin(t*.9+i*2.1)));var r=i%9?1.2+rn(i+7)*1.3:3;g.beginPath();g.arc(rn(i)*760-20,-150+rn(i+300)*(h+150),r,0,TAU);g.fill()}g.globalAlpha=o}
function luna(x,y,r,a){a=a==null?1:a;halo(x,y,r*4.2,'#fff3cf',.55*a);var o=g.globalAlpha;g.globalAlpha=o*a;O(x,y,r,'#fff6da');g.fillStyle='rgba(222,200,152,.45)';[[-.3,-.2,.22],[.32,.28,.16],[.12,-.44,.12],[-.1,.45,.1]].forEach(function(q){g.beginPath();g.arc(x+q[0]*r,y+q[1]*r,q[2]*r,0,TAU);g.fill()});g.globalAlpha=o}
function nube(x,y,s,c){g.fillStyle=c;g.beginPath();[[0,0,40],[42,-18,46],[92,-6,40],[130,6,28],[-34,10,26]].forEach(function(q){g.moveTo(x+q[0]*s+q[2]*s,y+q[1]*s);g.arc(x+q[0]*s,y+q[1]*s,q[2]*s,0,TAU)});g.fill()}
function monte(y,am,f,ph,c){g.fillStyle=c;g.beginPath();g.moveTo(-400,1700);for(var x=-400;x<=1120;x+=24)g.lineTo(x,y+sin((x+ph)/f)*am+sin((x+ph)/f*2.3+1)*am*.35);g.lineTo(1120,1700);g.fill()}
function parts(n,t,fn){for(var i=0;i<n;i++)fn(i,rn(i),rn(i+91),rn(i+177),t)}
function petalos(n,t,a,cs){cs=cs||['#ffb3cc','#ffd6e2','#e9c6ff','#fff'];var o=g.globalAlpha;parts(n,t,function(i,p,q,r){var v=38+r*60,y=((q*1650+t*v)%1650)-180,x=p*820-50+sin(t*.8+i)*46;g.globalAlpha=o*a*(.5+.5*r);g.save();g.translate(x,y);g.rotate(t*(.6+r)+i);g.fillStyle=cs[i%cs.length];g.beginPath();g.ellipse(0,0,9+r*7,5+r*4,0,0,TAU);g.fill();g.restore()});g.globalAlpha=o}
function chispas(n,t,a,c,x,y,w,h){var o=g.globalAlpha;parts(n,t,function(i,p,q,r){var k=(q+t*(.05+r*.08))%1;g.globalAlpha=o*a*sin(k*PI);O(x+p*w+sin(t+i)*14,y+h-k*h,1.6+r*3,c)});g.globalAlpha=o}
function lluvia(n,t,a){g.strokeStyle='rgba(200,215,255,'+a+')';g.lineWidth=2.4;g.beginPath();parts(n,t,function(i,p,q,r){var y=((q*1700+t*(900+r*500))%1700)-200,x=p*900-60-y*.12;g.moveTo(x,y);g.lineTo(x-6,y+40+r*20)});g.stroke()}
function nieve(n,t,a){var o=g.globalAlpha;parts(n,t,function(i,p,q,r){g.globalAlpha=o*a*(.4+.6*r);O(((p*800+sin(t*.6+i)*40)%800)-40,((q*1650+t*(40+r*70))%1650)-180,2+r*4.4,'#fff')});g.globalAlpha=o}
function mundo(x,y){var m=g.getTransform(),X=m.a*x+m.c*y+m.e,Y=m.b*x+m.d*y+m.f;return[inv.a*X+inv.c*Y+inv.e,inv.b*X+inv.d*Y+inv.f]}
function local(X,Y){var m=g.getTransform().inverse(),x=base.a*X+base.c*Y+base.e,y=base.b*X+base.d*Y+base.f;return[m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f]}

/* ---- el hilo ---- */
function curva(p,n){n=n||14;var o=[],i,k,a,b,c,d,u;for(i=0;i<p.length-1;i++){a=p[i-1]||p[i];b=p[i];c=p[i+1];d=p[i+2]||c;for(k=0;k<n;k++){u=k/n;o.push([.5*(2*b[0]+(c[0]-a[0])*u+(2*a[0]-5*b[0]+4*c[0]-d[0])*u*u+(3*b[0]-a[0]-3*c[0]+d[0])*u*u*u),.5*(2*b[1]+(c[1]-a[1])*u+(2*a[1]-5*b[1]+4*c[1]-d[1])*u*u+(3*b[1]-a[1]-3*c[1]+d[1])*u*u*u)])}}o.push(p[p.length-1]);return o}
function hilo(p,o){o=o||{};if(p.length<2)return;var w=o.w||5,k=o.k==null?1:o.k,k0=o.k0||0,i,s=0,ac=[0],q=o.recto?p:curva(p,o.n);if(k<=k0)return;
  for(i=1;i<q.length;i++){s+=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]);ac.push(s)}
  var A=s*k0,B=s*k,r=[];for(i=1;i<q.length;i++){if(ac[i]<A)continue;if(ac[i-1]>B)break;var f=function(d){var u=(d-ac[i-1])/((ac[i]-ac[i-1])||1);u=max(0,min(1,u));return[L(q[i-1][0],q[i][0],u),L(q[i-1][1],q[i][1],u)]};if(!r.length)r.push(f(A));r.push(ac[i]>B?f(B):q[i])}
  if(r.length<2)return r[0];g.save();if(!o.cam)g.setTransform(base);g.globalAlpha*=o.a==null?1:o.a;g.lineCap=g.lineJoin='round';
  function tr(c,l,dx,dy){g.strokeStyle=c;g.lineWidth=l;g.beginPath();r.forEach(function(z,j){j?g.lineTo(z[0]+(dx||0),z[1]+(dy||0)):g.moveTo(z[0]+(dx||0),z[1]+(dy||0))});g.stroke()}
  if(o.luz!==0){tr('rgba(255,70,90,'+(.13*(o.luz||1))+')',w*5.5);tr('rgba(255,80,100,'+(.2*(o.luz||1))+')',w*2.8)}else tr('rgba(40,0,10,.22)',w*1.3,1,3);
  tr(o.c||'#e0243f',w);if(w>=3.5){g.setLineDash([w*.7,w*1.5]);g.lineDashOffset=-C.t*w*1.6;tr('rgba(255,140,155,.34)',w*.6);g.setLineDash([])}tr('rgba(255,205,205,.5)',w*.24,-w*.16,-w*.22);
  if(o.corre!=null){var u=(o.corre%1)*(r.length-1),j=Math.floor(u),z=r[j];halo(z[0],z[1],w*9,'#ffd9c0',.95);O(z[0],z[1],w*.9,'#fff')}
  g.restore();return r[r.length-1]}
function cuerda(a,b,sag,t,am){var n=7,p=[],i,u;for(i=0;i<=n;i++){u=i/n;p.push([L(a[0],b[0],u)+sin(t*1.3+u*7)*(am||0)*sin(u*PI)*.6,L(a[1],b[1],u)+sin(u*PI)*sag+sin(t*1.9+u*9)*(am||0)*sin(u*PI)])}return p}
function nudo(x,y,s,k,a){g.save();g.setTransform(base);g.translate(x,y);g.globalAlpha*=a==null?1:a;g.scale(s,s);g.lineCap='round';[['#8d1023',13],['#e0243f',9],['#ff8d97',2]].forEach(function(q){g.strokeStyle=q[0];g.lineWidth=q[1];g.beginPath();for(var i=0;i<=90;i++){var u=i/90*TAU*(1+3*k),r=30*(.45+.55*abs(sin(u*1.7)));var X=cos(u)*r*k+(i/45-1)*44*(1-k*.6),Y=sin(u*1.3)*r*k;i?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke()});g.restore()}
function corHilo(x,y,s,n){var p=[],i,a;for(i=0;i<=(n||40);i++){a=PI+i/(n||40)*TAU;p.push([x+16*Math.pow(sin(a),3)*s*-1,y-(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))*s])}return p}

/* ---- texto ---- */
var F={ser:'"Cormorant Garamond",Georgia,serif',man:'"Pinyon Script","Snell Roundhand",cursive',ui:'Nunito,system-ui,sans-serif'};
function lin(t,m){var o=[];t.split('\n').forEach(function(r){var w=r.split(' '),l='';w.forEach(function(q){if(l&&g.measureText(l+' '+q).width>m){o.push(l);l=q}else l=l?l+' '+q:q});o.push(l)});return o}
function texto(t,x,y,o){o=o||{};var px=o.px||50,f=o.f||'ser';g.save();g.font=(o.it?'italic ':'')+(o.b||(f==='ui'?700:f==='ser'?600:400))+' '+px+'px '+F[f];g.textAlign=o.al||'center';g.textBaseline='alphabetic';var ls=lin(t,o.m||600),nl=ls.length;if(nl>1&&t.indexOf('\n')<0){var mm=(o.m||600);while(mm>180&&lin(t,mm-24).length===nl)mm-=24;ls=lin(t,mm)}var lh=o.lh||px*1.18,y0=y-(o.arriba?0:(ls.length-1)*lh/(o.medio?2:1)),k=o.k==null?1:o.k,tot=t.replace(/\s/g,'').length,c=0;
  if(o.som!==0){g.shadowColor=o.som||'rgba(20,4,16,.85)';g.shadowBlur=(o.sb||16)*(base.a)}
  g.fillStyle=o.c||'#fff';var ga=g.globalAlpha;
  ls.forEach(function(l,i){if(k>=1){g.fillText(l,x,y0+i*lh);return}var w=g.measureText(l).width,x0=g.textAlign==='center'?x-w/2:x,ws=l.split(' '),u=x0;g.textAlign='left';ws.forEach(function(q){var a=sm(c/tot*.7,c/tot*.7+.3,k);c+=q.length;if(a>0){g.globalAlpha=ga*a;g.fillText(q,u,y0+i*lh+(1-a)*12)}u+=g.measureText(q+' ').width});g.textAlign=o.al||'center'});g.restore()}
function rotulo(t,x,y,px,k,c,f){g.save();g.font='400 '+px+'px '+F[f||'man'];g.textAlign='center';g.lineJoin='round';var d=px*7,ls=t.split('\n');ls.forEach(function(l,i){var q=li(i/ls.length*.5,.6+i/ls.length*.4,k);if(q<=0)return;g.setLineDash([d*q,d]);g.strokeStyle='rgba(255,70,90,.25)';g.lineWidth=px*.07;g.strokeText(l,x,y+i*px*1.02);g.strokeStyle='#ff4a62';g.lineWidth=px*.022;g.strokeText(l,x,y+i*px*1.02);g.setLineDash([]);var h=li(.55,1,q);if(h>0){g.globalAlpha=h;g.fillStyle=c||'#fff3ea';g.shadowColor='#ff3a58';g.shadowBlur=22*base.a;g.fillText(l,x,y+i*px*1.02);g.shadowBlur=0;g.globalAlpha=1}});g.restore()}
function globo(t,x,y,o){o=o||{};var k=o.k==null?1:o.k;if(k<=0)return;var px=o.px||34;g.save();g.font='700 '+px+'px '+F.ui;var ls=lin(t,o.m||420),w=0;ls.forEach(function(l){w=max(w,g.measureText(l).width)});w+=px*1.5;var h=ls.length*px*1.2+px*.9,mm=g.getTransform(),es=min(1.12,mm.a/B0.a),bi=B0.inverse(),px0=mm.a*x+mm.c*y+mm.e,py0=mm.b*x+mm.d*y+mm.f;x=(bi.a*px0+bi.e)/es;y=(bi.d*py0+bi.f)/es;g.setTransform(B0);g.scale(es,es);var X=es<.9?x:max(18/es,min(702/es-w,x-w/2))+w/2;g.translate(x,y);g.scale(k,k);g.translate(X-x,0);g.fillStyle='rgba(30,5,20,.22)';g.beginPath();g.roundRect(-w/2+3,-h-20,w,h,px*.75);g.fill();R(-w/2,-h-26,w,h,px*.75,o.f||'#fffdf8');var tx=x-X;PO([[tx-14,-28],[tx+14,-28],[tx+(o.d||0),2]],o.f||'#fffdf8');g.fillStyle=o.c||'#4a2433';g.textAlign='center';ls.forEach(function(l,i){g.fillText(l,0,-h-26+px*1.28+i*px*1.2)});g.restore()}

/* ---- fotos y videos ---- */
function cubre(im,x,y,w,h,o){o=o||{};var iw=im.videoWidth||im.naturalWidth||im.width,ih=im.videoHeight||im.naturalHeight||im.height;if(!iw)return false;var z=(o.z||1)*max(w/iw,h/ih),sw=w/z,sh=h/z,sx=(iw-sw)*(o.fx==null?.5:o.fx),sy=(ih-sh)*(o.fy==null?.5:o.fy);sx=max(0,min(iw-sw,sx));sy=max(0,min(ih-sh,sy));g.save();if(o.r){g.beginPath();g.roundRect(x,y,w,h,o.r);g.clip()}try{g.drawImage(im,sx,sy,sw,sh,x,y,w,h)}catch(e){}g.restore();return true}
var BL={};
function borr(n){var im=C.im[n];if(!im||!im.naturalWidth)return null;if(BL[n])return BL[n];var a=document.createElement('canvas');a.width=36;a.height=64;var q=a.getContext('2d'),z=max(36/im.naturalWidth,64/im.naturalHeight),w=im.naturalWidth*z,h=im.naturalHeight*z;q.drawImage(im,(36-w)/2,(64-h)/2,w,h);for(var i=0;i<3;i++){q.globalAlpha=.4;q.drawImage(a,-1,-1);q.drawImage(a,1,1);q.drawImage(a,1,-1)}var b=document.createElement('canvas');b.width=144;b.height=256;q=b.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(a,0,0,144,256);BL[n]=b;return b}
function ambiente(n,osc){var b=borr(n);if(b)g.drawImage(b,-60,-220,840,1720);else cielo('#2a1a35','#120a1c');g.fillStyle='rgba(18,6,20,'+(osc==null?.5:osc)+')';g.fillRect(-60,-220,840,1720)}
function vid(n,t){var v=C.vi[n];if(!v)return null;v._pide=t;v._vivo=C.cuadro;var d=v.duration||1,q=max(0,min(d-.06,t));if(C.paso)return v.readyState>=2?v:C.im[n+'_p'];if(C.anda){if(abs(v.currentTime-q)>.45&&!v.seeking){try{v.currentTime=q}catch(e){}}if(v.paused&&t<d-.1){var p=v.play();if(p&&p.catch)p.catch(function(){})}}else{if(!v.paused)v.pause();if(abs(v.currentTime-q)>.12&&!v.seeking)try{v.currentTime=q}catch(e){}}return v.readyState>=2?v:C.im[n+'_p']}
function src(n,t){return C.vi[n]?vid(n,t||0):C.im[n]}
/* foto con marco: x,y es el centro */
function marco(n,x,y,w,h,o){o=o||{};var im=src(n,o.vt),b=o.b==null?w*.045:o.b,ab=o.ab==null?b*(o.cap?4.2:1.2):o.ab;g.save();g.translate(x,y);g.rotate(o.rot||0);var e=o.e==null?1:o.e;g.scale(e,e);g.globalAlpha*=o.a==null?1:o.a;g.fillStyle='rgba(10,0,12,.28)';g.beginPath();g.roundRect(-w/2-b+6,-h/2-b+12,w+b*2,h+b+ab,o.r||6);g.fill();R(-w/2-b,-h/2-b,w+b*2,h+b+ab,o.r||6,o.mc||'#fffaf3');R(-w/2,-h/2,w,h,2,'#3a2838');if(im)cubre(im,-w/2,-h/2,w,h,o);if(o.cap)texto(o.cap,0,h/2+ab*.68,{f:'man',px:o.cpx||w*.1,c:'#8a2f4d',som:0,m:w*1.1});if(o.cinta){g.fillStyle='rgba(255,226,170,.8)';g.save();g.translate(0,-h/2-b);g.rotate(-.05);g.fillRect(-w*.14,-14,w*.28,28);g.restore()}g.restore()}
function pinza(x,y,s,r){g.save();g.translate(x,y);g.rotate(r||0);g.scale(s,s);R(-8,-22,16,50,4,'#d9a566');R(-8,-22,7,50,4,'#edc48b');R(-10,-4,20,6,2,'#8b8f99');g.restore()}
function plena(n,o){o=o||{};var im=src(n,o.vt);g.save();g.globalAlpha*=o.a==null?1:o.a;if(!im||!cubre(im,-20,-160,760,1600,o))ambiente(n,.2);g.restore()}
function velo(a,b){var d=g.createLinearGradient(0,760,0,1300);d.addColorStop(0,'rgba(16,4,18,0)');d.addColorStop(1,'rgba(16,4,18,'+(a||.8)+')');g.fillStyle=d;g.fillRect(-40,760,800,700);if(b){d=g.createLinearGradient(0,-60,0,330);d.addColorStop(0,'rgba(16,4,18,'+b+')');d.addColorStop(1,'rgba(16,4,18,0)');g.fillStyle=d;g.fillRect(-40,-200,800,540)}}

/* ---- escenas, transiciones y dibujo ---- */
C.escena=function(id,comp,o){o.id=id;o.dur=comp*C.BAR;C.esc.push(o)};
C.BAR=3;
/* mapa de tiempo: pares [nuevo, original]; un salto con el mismo 'nuevo' es un corte */
function mapa(e,t){var w=e.w;if(!w)return t;for(var i=w.length-2;i>=0;i--)if(t>=w[i][0]||!i){var a=w[i],b=w[i+1];if(b[0]===a[0])continue;return a[1]+(t-a[0])/(b[0]-a[0])*(b[1]-a[1])}return t}
/* pulso de la música: 1 en cada tiempo, cae suave */
C.pul=function(n){var b=C.BAR/4*(n||1),q=(C.t%b)/b;return Math.pow(1-q,3)};
/* cámara: [t, x, y, zoom, giro] */
function camara(e,t){var k=e.cam||[[0,0,0,1.025],[e.dur,0,0,1.08]],i=0,a,b,u,x,y,z,r;while(i<k.length-2&&t>=k[i+1][0])i++;a=k[i];b=k[i+1]||a;u=b[0]>a[0]?sm(a[0],b[0],t):1;x=L(a[1],b[1],u);y=L(a[2],b[2],u);z=L(a[3],b[3],u);r=L(a[4]||0,b[4]||0,u);var m=e.mano==null?1:e.mano;x+=(sin(C.t*.61)*5+sin(C.t*1.37+2)*3)*m;y+=(sin(C.t*.53+1)*5+sin(C.t*1.19)*3)*m;r+=sin(C.t*.47)*.0025*m;if(e.temb){var q=e.temb(t);x+=sin(C.t*71)*q;y+=cos(C.t*83)*q}z=max(1.012,z)+abs(r)*.9;var lx=(z-1)*360,ly=(z-1)*(VH/2);x=max(-lx,min(lx,x));y=max(-ly,min(ly,y));return B0.translate(360+x*0,640).scale(z).rotate(r*57.2958).translate(-360-x,-640-y)}
function fija(m){base=m;inv=m.inverse()}
C.cebar=function(l){l.forEach(function(q){var v=C.vi[q[0]];if(v&&v.paused&&!v.seeking&&abs(v.currentTime-q[1])>.12)try{v.currentTime=q[1]}catch(e){}})};
C.arma=function(){var t=0;C.caps=[];C.esc.forEach(function(e){e.t0=t;t+=e.dur;if(e.cap)C.caps.push({n:e.cap,t:e.t0})});C.dur=t};
function subt(e,t){(e.txt||[]).forEach(function(q){var a=q[0],b=q[1];if(t<a||t>b)return;var o=q[3]||{},k=li(a,a+.5+min(1.3,q[2].length*.028),t),f=1-li(b-.55,b,t);g.save();g.setTransform(base);g.globalAlpha=f;var st=o.t||'sub';if(st==='sub')texto(q[2],360,o.y||1165,{px:o.px||52,it:1,k:k,c:o.c});else if(st==='cen')texto(q[2],360,o.y||640,{px:o.px||66,medio:1,k:k,c:o.c,m:o.m||620});else if(st==='man'){texto(q[2],360,o.y||640,{px:o.px||104,f:'man',medio:1,k:k,c:o.c,m:o.m||660,sb:26})}g.restore()})}
function capit(e,t){if(!e.cap||t>3.6)return;var a=ent(.2,.8,2.8,3.5,t);if(a<=0)return;g.save();g.setTransform(base);g.globalAlpha=a;var y=e.capy||150;texto(e.cap,360,y,{f:'man',px:78,c:e.capc||'#fff3ea',som:e.capc?0:null});g.font='400 78px '+F.man;var w=min(520,g.measureText(e.cap).width*.9),k=sm(.4,1.5,t);hilo([[360-w/2,y+30],[360-w/5,y+38],[360+w/8,y+24],[360+w/2,y+32]],{k:k,w:3.4});g.restore()}
function pinta(e,t){var v=mapa(e,t);g.save();g.setTransform(B0);g.beginPath();g.rect(-40,-OY-4,800,VH+8);g.clip();fija(camara(e,t));g.setTransform(base);g.lineCap='butt';g.globalAlpha=1;g.save();e.dib(v,t/e.dur,t);g.restore();if(e.fg){g.setTransform(base);g.globalAlpha=1;g.save();e.fg(t,v);g.restore()}fija(B0);g.restore();g.save();if(!e.sinVelo&&e.txt&&e.txt.some(function(q){return(!q[3]||!q[3].t||q[3].t==='sub')&&t>q[0]-.3&&t<q[1]+.2})){g.setTransform(base);g.globalAlpha=.75;velo(.72)}g.restore();capit(e,t);subt(e,t)}
C.indice=function(t){for(var i=C.esc.length-1;i>=0;i--)if(t>=C.esc[i].t0)return i;return 0};
var gr=null,vg=null;
function grano(){if(!gr){gr=document.createElement('canvas');gr.width=gr.height=160;var q=gr.getContext('2d'),d=q.createImageData(160,160);for(var i=0;i<d.data.length;i+=4){var v=rn(i)*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=9}q.putImageData(d,0,0)}if(!vg){vg=document.createElement('canvas');vg.width=90;vg.height=160;q=vg.getContext('2d');var r=q.createRadialGradient(45,80,38,45,80,100);r.addColorStop(0,'rgba(12,2,14,0)');r.addColorStop(1,'rgba(12,2,14,.55)');q.fillStyle=r;q.fillRect(0,0,90,160)}
  g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(vg,0,0,cv.width,cv.height);if(!C.lento){var ox=-(C.cuadro*53%160),oy=-(C.cuadro*97%160),x,y;for(x=ox;x<cv.width;x+=320)for(y=oy;y<cv.height;y+=320)g.drawImage(gr,x,y,320,320)}g.restore()}
C.marca=function(t){C.cuadro=(C.cuadro||0)+1;C.t=t;if(C.libre){g=main;g.setTransform(base);g.globalAlpha=1;g.save();C.libre(t);g.restore();grano();return}var i=C.indice(t),e=C.esc[i],u=t-e.t0,tr=e.tr||'cruz',d=e.td||.6,sg=C.esc[i+1];if(sg&&sg.vids&&e.dur-u<1.6)C.cebar(sg.vids);g=main;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
  if(i&&u<d&&tr==='cruz'){var a=C.esc[i-1];pinta(a,a.dur+u);if(off.canvas.width!==cv.width||off.canvas.height!==cv.height){off.canvas.width=cv.width;off.canvas.height=cv.height}g=off;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,cv.width,cv.height);pinta(e,u);g=main;g.setTransform(1,0,0,1,0,0);g.globalAlpha=sm(0,d,u);g.drawImage(off.canvas,0,0);g.globalAlpha=1}
  else if(i&&u<d&&tr==='iris'){var b=C.esc[i-1],k=u/d;pinta(b,b.dur+u);g.save();g.setTransform(base);var c=e.iris||[360,640];g.beginPath();cor(c[0],c[1],Math.pow(k,2.2)*1500+1);g.clip();pinta(e,u);g.restore();g.save();g.setTransform(base);g.strokeStyle='#ff4a66';g.lineWidth=10;g.beginPath();cor(c[0],c[1],Math.pow(k,2.2)*1500+1);g.stroke();g.restore()}
  else if(i&&u<d&&tr==='lat'){var k2=u/d,p=k2<.5?C.esc[i-1]:e,s2=(k2<.5?-1:1)*(e.ltd||1),am=k2<.5?Math.pow(k2*2,3):Math.pow(1-(k2-.5)*2,3);pinta(p,k2<.5?p.dur+u:u);g.setTransform(1,0,0,1,0,0);var W2=cv.width,dx2=s2*am*W2;if(off.canvas.width!==cv.width||off.canvas.height!==cv.height){off.canvas.width=cv.width;off.canvas.height=cv.height}off.setTransform(1,0,0,1,0,0);off.globalAlpha=1;off.drawImage(cv,0,0);for(var j=0;j<5;j++){var xx=dx2+s2*j*am*W2*.05;g.globalAlpha=j?.42:1;g.drawImage(off.canvas,xx,0);g.drawImage(off.canvas,xx-(xx>0?W2:-W2),0)}g.globalAlpha=1}
  else{pinta(e,u);var o=0,col='#000';if(tr==='negro'||tr==='blanco'){o=1-li(0,d,u);if(tr==='blanco')col='#fff6ee'}var s=C.esc[i+1];if(s&&(s.tr==='negro'||s.tr==='blanco')){var q=li(e.dur-(s.td||.6),e.dur,u);if(q>0){o=max(o,q);col=s.tr==='blanco'?'#fff6ee':'#000'}}if(o>0){g.setTransform(1,0,0,1,0,0);g.globalAlpha=o;g.fillStyle=col;g.fillRect(0,0,cv.width,cv.height);g.globalAlpha=1}}
  grano();for(var n in C.vi){var v=C.vi[n];if(v._vivo!==C.cuadro&&!v.paused)v.pause()}};
/* medida del lienzo */
C.mide=function(w,h,d){cv.width=Math.round(w*d);cv.height=Math.round(h*d);VH=720*h/w;OY=(VH-1280)/2;var k=cv.width/720;B0=new DOMMatrix([k,0,0,k,0,OY*k]);fija(B0)};
C.lienzo=function(c){cv=c;main=c.getContext('2d',{alpha:false});off=document.createElement('canvas').getContext('2d');g=main};
C.u={sm:sm,li:li,L:L,ent:ent,reb:reb,rn:rn,mix:mix,al:al,R:R,O:O,EL:EL,PO:PO,cor:cor,halo:halo,cielo:cielo,estr:estr,luna:luna,nube:nube,monte:monte,parts:parts,petalos:petalos,chispas:chispas,lluvia:lluvia,nieve:nieve,mundo:mundo,local:local,curva:curva,hilo:hilo,cuerda:cuerda,nudo:nudo,corHilo:corHilo,texto:texto,rotulo:rotulo,globo:globo,cubre:cubre,ambiente:ambiente,vid:vid,src:src,marco:marco,pinza:pinza,plena:plena,velo:velo,lin:lin,F:F,TAU:TAU,PI:PI,g:function(){return g},base:function(){return base},reb0:function(){return B0},fija:function(b){if(b){C._b=base;base=b;inv=b.inverse()}else{base=C._b;inv=base.inverse()}},setG:function(x){g=x},alto:function(){return VH}};
})();
