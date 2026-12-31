/* Cortesía del cine: el corto del asiento A2, la caja de 2076 y las pulseras */
(function(){
'use strict';
var C=window.CINE,U=C.u,A=C.a,P=C.p,sin=Math.sin,cos=Math.cos,abs=Math.abs,PI=Math.PI,TAU=PI*2;
var sm=U.sm,li=U.li,L=U.L,ent=U.ent,reb=U.reb,rn=U.rn,mix=U.mix,R=U.R,O=U.O,EL=U.EL,PO=U.PO,halo=U.halo,hilo=U.hilo;
function G(){return U.g()}
var peli=C.esc;C.esc=[];C.BAR=3.2;
/* ===== CORTO: EL ASIENTO A2 ===== */
function entrada(x,y,s,r){var g=G();g.save();g.translate(x,y);g.rotate(r||0);g.scale(s,s);R(-46,-25,92,50,5,'#fff3d6');R(-42,-21,84,42,3,'#c9304a');R(-39.500,-18.500,79,37,2.500,'#fff3d6');U.texto('A2',-14,10,{px:29,som:0,c:'#c9304a'});U.cor(26,0,8,'#c9304a');g.restore()}
C.p.entrada=entrada;
function pasillo(t,ab){var g=G(),i,k;U.cielo('#2a1030','#4a1a3c','#5a2440');PO([[-60,1500],[780,1500],[470,640],[250,640]],'#7a1f38');PO([[120,1500],[600,1500],[395,640],[325,640]],'#a32b48');for(i=5;i>=0;i--){k=Math.pow(.66,i);[-1,1].forEach(function(l,n){var x=360+l*(100+330*k),y=640+430*k,s=k*2.2,num=i*2+n+1;g.save();g.translate(x,y);g.scale(s*.72,s);R(-52,-190,104,190,4,'#f6d9a8');R(-46,-184,92,184,3,['#8f5fd0','#c9405a','#4f7fc0','#3f8f7a','#c98f4e','#b04f8f'][(i+n*3)%6]);R(-36,-170,72,64,3,'rgba(255,255,255,.12)');R(-36,-92,72,76,3,'rgba(255,255,255,.12)');O(l<0?34:-34,-86,5,'#ffe3a0');U.texto(''+num,0,-122,{px:44,som:0,c:'#fff3da'});g.restore();halo(x,y-440*k,120*k,'#ffcf8a',.5)})}halo(360,610,200,'#ffe9c0',.8)}
C.escena('a2a',5,{tr:'negro',txt:[[1,5,'El asiento A2'].concat([{t:'man',y:300,px:118}]),[6,10.4,'La Molly se robó tu entrada.'],[11,15.4,'¡Y sin entrada no hay película!']],
 dib:function(t){var g=G();pasillo(t);var ro=t>5.4,x=ro?L(420,560,sm(5.4,6.2,t)):420,m=sm(6.8,11,t),y=L(1080,690,m),s=L(6,1.7,m),mx=L(x,360,m);
  var a=A.actor('el',{x:L(270,340,sm(8,14.600,t)),y:L(1090,760,sm(8,14.600,t)),s:L(6.6,2.6,sm(8,14.600,t)),ropa:'azul',hx:t<5?2:3,ojos:ro&&t<8?'sorp':'o',boca:ro?'o':'son',paso:t>8?t*11:null,L:t<5.6?{a:1.2,b:.5}:t<8?{a:2.4,b:.3}:null,R:t>5.6&&t<8?{a:2.4,b:.3}:null});
  if(!ro)entrada(a.L[0]+26,a.L[1]-22,1.2,-.1);A.molly({x:mx,y:y,s:s,pos:t<4?'sit':t<5.4?'pata':'anda',paso:ro?t*14:null,dir:ro?1:-1,py:4});if(ro)entrada(mx+12*s+9*s*.6,y-13*s,s*.14,.15);if(t>5.6&&t<7.4)U.globo('¡Molly!',270,600,{k:reb(5.6,6,t),px:42})}});
var SA=[[3,'Sala 3: Maquillaje',function(u,t){var g=G();U.cielo('#ffe0ec','#f8c0d8','#eaa0c4');for(var i=0;i<12;i++){halo(110+(i%2)*500,330+Math.floor(i/2)*90,36,'#fff3c0',.9);O(110+(i%2)*500,330+Math.floor(i/2)*90,10,'#fffbe6')}var a=A.actor('el',{x:360,y:930,s:7.6,ropa:'blanca',ojos:u%1.6<.8?'o':'cerr',boca:'pu',rubor:1,cab:sin(t*2)*.05});[-1,1].forEach(function(k){U.EL(a.cab[0]+k*30,a.cab[1]-24,17,9,0,'rgba(143,95,208,.55)')});U.EL(a.boca[0],a.boca[1],14,9,0,'#d1203f');A.flor(a.cab[0]+70,a.cab[1]-70,5,'#ff8fb1','mar')}],
 [9,'Sala 9: Roblox',function(){U.cielo('#ff9a5a','#ff7a5a','#7a2f4a');U.marco('dia09',360,600,520,600,{rot:-.02})}],
 [15,'Sala 15: El jardín',function(u,t){P.DD[0][1](2.5,t)}],
 [17,'Sala 17: El espejo',function(u){U.plena('dia17',{z:1.02+u*.02,fx:.6,fy:.2})}],
 [24,'Sala 24: Cocina',function(u,t){P.DD[4][1](2.5,t)}],
 [27,'Sala 27: El fuerte',function(u,t){P.DD[2][1](u,t)}],
 [30,'Sala 30: El parque',function(u,t){P.DD[8][1](u,t)}]];
C.escena('a2b',14,{txt:[[.6,5.6,'Así que la perseguí por todo el calendario.'],[13.4,18,'Por todas las salas.'],[32,37,'Corría como si supiera adónde ir.'],[39,44.4,'Y sí sabía.']],
 dib:function(t){var g=G(),D=6.4,n=Math.min(6,Math.floor(t/D)),u=t-n*D,ab=sm(.1,1,u),q=SA[n];g.save();q[2](Math.max(0,u-.5),t);g.restore();
  var c=['#c9405a','#4f7fc0','#3f8f7a','#8f5fd0','#c98f4e','#5f4fb0','#b04f8f'][n];if(ab<1){[-1,1].forEach(function(k){var x=k<0?-60-ab*430:360+ab*430;R(x,-300,420,1900,0,c);R(x+(k<0?356:52),540,12,150,6,'#ffe3a0');g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=6;g.strokeRect(x+50,-40,320,560);g.strokeRect(x+50,740,320,560)});g.globalAlpha=1-sm(0,.6,u);U.texto(''+q[0],360,470,{px:230,c:'#fff3da'});g.globalAlpha=1}
  U.velo(.6,.75);var m=L(-160,960,li(1.2,3.8,u)),h=L(-320,860,li(1.5,5.4,u));A.molly({x:m,y:1105,s:5.4,pos:'anda',paso:t*16});entrada(m+118,1034,.8,.12);A.actor('el',{x:h,y:1120,s:5.4,ropa:'azul',paso:t*12,lat:1,dir:1,hx:3,boca:n%2?'o':'gran',ojos:'sorp',L:{a:1.5+sin(t*12)*.2,b:.1},R:{a:1.2-sin(t*12)*.2,b:.2}});
  g.globalAlpha=sm(.8,1.4,u)*(1-sm(5.6,6.2,u));U.texto(q[1],360,130,{f:'man',px:74,c:'#fff3ea'});g.globalAlpha=1}});
C.escena('a2c',8,{tr:'negro',txt:[[1,5.4,'Me trajo de vuelta a mi lugar.'],[6.4,11,'Al lado tuyo.'],[12,17.4,'Función para dos.\nTodas las noches que quieras.',{y:1180}],[18.4,24.6,'Fin del corto.',{t:'man',y:640,px:120}]],
 dib:function(t){var g=G(),i;U.cielo('#12060f','#240b18','#3a1022');R(60,200,600,440,10,'#f6ecff');var f=['dia13','dia18e','dia06','dia25g'],n=Math.floor(t/4)%4;g.save();g.beginPath();g.rect(70,210,580,420);g.clip();U.cubre(C.im[f[n]],70,210,580,420,{z:1.05+(t%4)*.02,fy:n===3?.3:.4});g.restore();halo(360,420,560,'#e6dcff',.3+.04*sin(t*9));PO([[-60,-300],[70,-300],[50,900],[-60,900]],'#7a1830');PO([[780,-300],[650,-300],[670,900],[780,900]],'#7a1830');for(i=0;i<5;i++)P.butaca(60+i*150,960,3.4,{c:'#4a1424',del:0});
  var ll=sm(.6,3,t),x=L(-140,250,ll);A.espal('ella',{x:460,y:1120,s:6,cab:-.12*sm(4,5,t),ropa:'morado'});if(t<3.2)A.actor('el',{x:x,y:1130,s:5.600,ropa:'azul',paso:t*9,lat:1,hx:3});else A.espal('el',{x:262,y:1120,s:6.1,cab:.14*sm(4,5,t)});A.molly({x:362,y:1030,s:4.6,pos:'sit',mx:0,my:-1});for(i=0;i<3;i++){R(80+i*200,1090,176,400,34,'#8e1c33');R(94+i*200,1104,148,60,20,'#a93450')}hilo([[180,1100],[300,1060],[420,1100],[560,1064]],{w:5,corre:t*.5,a:sm(4,5,t)});if(t>18){g.globalAlpha=sm(18,19,t)*.78;R(-60,-300,840,1900,0,'#12060f');g.globalAlpha=1}}});
C.rollos={peli:peli,a2:C.esc};
C.usa=function(n){C.esc=C.rollos[n];C.BAR=n==='a2'?3.2:n==='adios'?4.5:2.5;C.arma()};C.usa('peli');

/* ===== LA CAJA DE 2076 (se juega) ===== */
C.CAJA=[
 {k:'flor',n:'Una flor seca',f:'dia01',d:[['ella','La del primer ramo.'],['el','La guardaste en un libro.'],['ella','Y tú llorabas más que yo.']]},
 {k:'arena',n:'Un frasquito de arena',f:'dia20c',d:[['el','De esa playa.'],['ella','Todavía dice que sí.'],['el','Menos mal.']]},
 {k:'entrada',n:'La entrada A2',f:'dia08',d:[['ella','¿Qué película era?'],['el','Ni idea. Te estaba mirando a ti.']]},
 {k:'galleta',n:'Una galleta chueca',f:'dia25p2',d:[['ella','¡Esto tiene cincuenta años!'],['el','¿Me la puedo comer?'],['ella','NO.']]},
 {k:'pieza',n:'La pieza del puzzle',f:'dia16',d:[['ella','¡La que nos faltaba!'],['el','…la escondí yo.'],['ella','¡Gonza!'],['el','Era para que no termináramos nunca.']]},
 {k:'control',n:'Un control viejito',f:'dia09',d:[['el','Nuestras noches de Roblox.'],['ella','Siempre te ganaba.'],['el','Siempre te dejaba ganar.'],['ella','Mentira.']]},
 {k:'collar',n:'El collar de la Molly',f:'dia29b',d:[['ella','Mi niña…'],['el','La jefa de la casa.'],['ella','Me emocioné otra vez.'],['el','Como ese día en tu pieza.']]},
 {k:'pulsera',n:'Un hilo rojo',f:'auto',d:[['el','¿Te acuerdas de la leyenda?'],['ella','Se estira, se enreda…'],['el','…pero nunca se corta.'],['ella','Y aquí estamos.']]}];
C.objeto=function(k,x,y,s){var g=G(),i;g.save();g.translate(x,y);g.scale(s,s);
  if(k==='flor'){g.rotate(.3);A.flor(0,24,2.2,'#c98aa0','tul')}
  else if(k==='arena'){R(-16,-22,32,46,8,'rgba(220,240,250,.55)');R(-14,-2,28,24,6,'#e8c690');O(-5,8,3,'#fff');R(-12,-31,24,11,3,'#a9743f');g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=2;g.beginPath();g.moveTo(-11,-14);g.lineTo(-11,10);g.stroke()}
  else if(k==='entrada')entrada(0,0,.72,-.12);else if(k==='galleta')P.galleta(0,0,1.7,0,.25);
  else if(k==='pieza'){g.fillStyle='#8f5fd0';g.beginPath();g.moveTo(-22,-22);g.lineTo(-7,-22);g.arc(0,-25,8,2.6,.55);g.lineTo(22,-22);g.lineTo(22,-7);g.arc(25,0,8,-2.1,2.1);g.lineTo(22,22);g.lineTo(-22,22);g.fill();U.cor(0,1,9,'#ffd9e4')}
  else if(k==='control'){R(-32,-15,64,32,15,'#4a4a66');R(-22,-3,13,5,1,'#fff');R(-18,-7,5,13,1,'#fff');O(15,-3,4,'#ff6f91');O(22,4,4,'#7fd0ff');O(-5,8,4.500,'#2c2c42');O(7,8,4.500,'#2c2c42')}
  else if(k==='collar'){g.strokeStyle='#ff7fae';g.lineWidth=7;g.beginPath();g.ellipse(0,-4,24,15,0,0,TAU);g.stroke();U.cor(0,18,9,'#ffd36b')}
  else{g.strokeStyle='#8d1023';g.lineWidth=8;g.beginPath();g.ellipse(0,-3,22,14,0,0,TAU);g.stroke();g.strokeStyle='#e0243f';g.lineWidth=5;g.stroke();g.lineWidth=3;g.beginPath();g.moveTo(-2,11);g.lineTo(-9,27);g.moveTo(2,11);g.lineTo(9,25);g.stroke()}g.restore()};
/* S: {sel,ini,vistos:{},fin} */
C.dibCaja=function(t,S){var g=G(),i,it=S.sel!=null?C.CAJA[S.sel]:null,u=it?t-S.ini:0;U.cielo('#f3d9b8','#e8b98f','#c98f74');for(i=0;i<9;i++)R(i*94-60,-300,47,1300,0,'rgba(255,255,255,.05)');P.ventana(60,150,130,170,1,t);R(-60,850,840,900,0,'#9a6248');EL(360,930,350,56,0,'#8f5fd0');EL(360,930,310,45,0,'#a87fe0');halo(610,480,240,'#ffd98a',.7);R(604,500,10,380,2,'#6a4a3a');PO([[556,504],[662,504],[634,424],[584,424]],'#ffeab8');R(120,650,480,220,44,'#7a9a6a');R(96,720,70,170,26,'#6a8a5c');R(554,720,70,170,26,'#6a8a5c');R(140,790,440,80,20,'#8aaa78');A.molly({x:150,y:662,s:4.4,pos:'duer'});
  var li2=it?Math.min(it.d.length-1,Math.floor(u/2.500)):-1,qn=li2>=0?it.d[li2]:null,hab=qn&&(u%2.500)<1.700,e=qn&&qn[0]==='ella',fin=S.fin;
  if(fin){A.pareja(360,920,5.800,{ed:'vi',k:1,beso:sin(t*.5)>0,anda:0,E:{pos:'sit'},G:{pos:'sit'},pul:1});hilo(U.corHilo(360,590,14,40),{k:sm(0,3,t-S.ft),w:5,corre:t*.4})}
  else{A.actor('ella',{x:270,y:915,s:5.700,ed:'vi',pos:'sit',hx:qn&&!e?2.800:1.400,hy:.8,ojos:e&&hab?'feliz':'o',boca:e&&hab&&sin(t*13)>-.2?'gran':'son',L:{l:[9,-17]},R:{l:[-4,-15]},pul:1});A.actor('el',{x:448,y:915,s:5.700,ed:'vi',pos:'sit',hx:e?-2.800:-1.400,hy:.8,ojos:qn&&!e&&hab?'feliz':'o',boca:qn&&!e&&hab&&sin(t*13)>-.2?'gran':'son',R:{l:[-9,-17]},L:{l:[5,-15]},pul:1});P.caja(360,905,1.500,1);halo(360,810,150,'#ffe6a8',.7)}
  if(it){var k=reb(0,.6,u);halo(400,330,300*k,'#fff0c0',.8);U.marco(it.f,400,300,300,350,{rot:.03*sin(t),e:k,fy:it.k==='pulsera'?.6:.4,z:it.k==='pulsera'?1.300:1});C.objeto(it.k,235,470,1.500*k);U.globo(qn[1],e?200:510,610,{k:reb(0,.3,u%2.500),px:31,m:300,d:e?40:-40})}else if(!fin)U.texto('Toca un recuerdo de la caja',380,330,{px:52,it:1,m:360,medio:1});U.chispas(14,t,.6,'#fff0c0',60,200,600,650)};

/* ===== LAS PULSERAS (se amarra manteniendo el dedo) ===== */
C.dibPul=function(t,k,o){o=o||{};var g=G();U.cielo('#1a0716','#43122c','#8a2f4d');halo(360,620,600,'#ff9a8a',.4);U.chispas(40,t,.8,'#ffd0b8',0,0,720,1300);var j=o.j==null?sm(.9,1,k):o.j,dx=j*50,x1=205+dx,x2=520-dx,y1=o.y||700,y2=y1-20,d=k>=1?1:0;P.mano(x1,y1,1.250,.1-j*.02,'#f0c4a0','#a77be0');P.mano(x2,y2,1.420,-.1+j*.04,'#dfa67c','#efc4a6');var p1=P.pulsera(x1,y1,1.250,.1-j*.02,k,d),p2=P.pulsera(x2,y2,1.420,-.1+j*.04,1,1);if(k<1){p1=p1||[x1-58,y1+48];hilo([[x2-60,y2+130],[360,y1+240+sin(t*2)*12],[x1+90,y1+190],[x1-120+sin(t*2)*10,y1+150],p1],{w:5.500,corre:t*.8})}else{halo(x1,y1+80,170,'#ff5068',.5);halo(x2,y2+90,170,'#ff5068',.5);for(var i=0;i<14;i++){var q=(t*.25+rn(i))%1;g.globalAlpha=sin(q*PI);U.cor(90+rn(i+6)*540,y1+50-q*560,10+rn(i)*13,['#ff6f91','#ffd36b','#ffb3cc'][i%3])}g.globalAlpha=1}};
/* recuerdo para guardar: 1080x1440 */
C.tarjeta=function(prom){var c=document.createElement('canvas'),g0=c.getContext('2d'),W=1080,H=1440;c.width=W;c.height=H;var viejo=U.g(),k=1.5;U.setG(g0);U.fija(new DOMMatrix([k,0,0,k,0,-60]));g0.setTransform(U.base());C.dibPul(3.3,1,{y:415,j:1});var g=g0;var d=g.createLinearGradient(0,570,0,650);d.addColorStop(0,'rgba(255,248,240,0)');d.addColorStop(1,'rgba(255,248,240,1)');g.fillStyle=d;g.fillRect(-40,570,800,90);R(-40,650,800,500,0,'#fff8f0');U.texto('El hilo rojo no se corta',360,662,{f:'man',px:58,c:'#a3203a',som:0,m:700});U.texto('Gonza promete',190,712,{px:24,f:'ui',c:'#c97a8c',som:0});U.texto('Elegirte, cuidarte, serte fiel y volver siempre a ti.',190,754,{px:30,it:1,c:'#4a2433',som:0,m:290,arriba:1});U.texto('Fran promete',530,712,{px:24,f:'ui',c:'#c97a8c',som:0});U.texto(prom,530,754,{px:prom.length>70?25:30,it:1,c:'#4a2433',som:0,m:290,arriba:1});R(359,706,2,180,0,'#f0c8d0');hilo([[60,925],[230,945],[360,915],[500,945],[660,925]],{w:4,luz:0});U.texto('31 de diciembre de 2026',360,975,{px:26,it:1,c:'#8a5f6f',som:0});U.setG(viejo);U.fija(null);return c};
})();
