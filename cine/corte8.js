/* Montaje final de 8 minutos: 192 compases a 96 bpm. Parte del corte anterior y lo cuenta de nuevo */
(function(){
'use strict';
var C=window.CINE,U=C.u,P=C.p,A=C.a,F=C.F,sin=Math.sin,cos=Math.cos,abs=Math.abs,PI=Math.PI;
var sm=U.sm,li=U.li,L=U.L,rn=U.rn,R=U.R,O=U.O,halo=U.halo,hilo=U.hilo,reb=U.reb;
function G(){return U.g()}
var D={};C.esc.forEach(function(e){D[e.id]=e});var viejo=C.esc;C.esc=[];
var calido=['#ffcf7a','#ff9fc0','#ffb08a'];
function todo(c,a){if(a<=0)return;var g=G(),o=g.globalAlpha;g.globalAlpha=o*Math.min(1,a);R(-400,-500,1520,2300,0,c);g.globalAlpha=o}
/* primer plano de una cara */
function cara(w,x,y,s,o){return A.actor(w,Object.assign({x:x,y:y+42*s,s:s,sombra:0,rubor:.6},o))}
function dice(q,x,y,a,b,o,t){if(t<a||t>b)return;U.globo(q,x,y,Object.assign({px:36,m:360,k:reb(a,a+.28,t)*(1-sm(b-.2,b,t))},o||{}))}

/* ===== EL GANCHO: empieza en el peor momento ===== */
C.escena('gancho',1,{cam:[[0,0,0,1.02],[10,0,0,1.02]],mano:1.6,temb:function(t){return t<7.3?3+7*sm(5.4,7.2,t):0},txt:[[.5,3.6,'Esta es la noche en que nuestro hilo'],[3.8,6.8,'casi se corta.'],[7.6,9.85,'Pero empecemos por el principio.',{y:660}]],
 dib:function(t){var g=G(),i;if(t<2.2)D.discute.dib(5.3+t*1.05);
  else if(t<5.1){var e=t<3.7;U.cielo('#262c44','#3c455f','#59627c');for(i=0;i<8;i++)halo(rn(i)*760,rn(i+5)*1300-80,150,'#8fa0c8',.14);
    if(e)cara('ella',360,640-(t-2.2)*10,24,{ropa:'crema',ojos:'triste',boca:'triste',lag:1.3,viento:-.7,hx:1.5,hy:.5});else cara('el',360,640-(t-3.7)*10,24,{ropa:'blanca',ojos:'triste',boca:'onda',lag:1.2,hx:-1.5,hy:.5});U.lluvia(110,t,.5);F.gotas(t)}
  else if(t<7.3){D.discute.dib(8.1+(t-5.1)*.55);todo('#1a0410',.25*sm(6,7.3,t))}
  else{R(-400,-500,1520,2300,0,'#07030a');var k=Math.exp(-(t-7.3)*1.6);halo(360,600,500*k+1,'#ff4060',.8*k)}
  if(t>2.1&&t<2.3||t>3.6&&t<3.78||t>5&&t<5.2)todo('#dfe8ff',.35)}});

/* ===== LA VOZ: su audio real, encima de sus recuerdos reales ===== */
var vz=D.voz.dib,MV=[['v06',5.2,2.7,.5,.5,5.4],['dia20f',7.9,2,.5,.35],['dia25g',9.9,2.3,.5,.3],['mano',12.2,1.9,.5,.5],['dia18e',14.1,2.2,.5,.6],['dia17',16.3,2.5,.6,.2]];
C.escena('voz',1,{vids:[['v06',5.4]],mano:.8,cam:[[0,0,170,1.35],[4.8,0,-60,1.25],[5.2,0,0,1.02],[18.8,0,0,1.02],[18.8,0,-150,1.7],[23,0,-150,1.95],[25,0,-60,1.4]],
 dib:function(t){var g=G(),VOZ=C.VOZ,n=VOZ.length,s=(t-.8)*20;if(t<5.2||t>=18.8){vz(t);return}
  MV.forEach(function(q,i){var u=t-q[1];if(u<0||u>q[2]+.5)return;g.save();g.globalAlpha=i?sm(0,.4,u):1;U.plena(q[0],{vt:q[5]?q[5]+u:0,z:1.03+u*.035,fx:q[3],fy:q[4]});g.restore()});todo('#2a0a1c',.16);
  var p=[];for(var i=0;i<=120;i++){var j=Math.floor(s-(120-i)*.55),w=j>=0&&j<n?VOZ[j]/99:0;p.push([-20+i*6.4,1090+(i%2?1:-1)*(4+w*84)*sin((i+1)/122*PI)])}U.velo(.75);hilo(p,{recto:1,w:4.6,luz:1.4});if(t<5.6)todo('#fff1e6',1-(t-5.2)/.4)}});

/* ===== EN EL A2: por fin se lo dice ===== */
C.escena('digo',1,{mano:1,cam:[[0,0,0,1.03],[2.5,0,0,1.1],[2.5,0,0,1.03],[5,0,0,1.1],[5,0,30,1.35],[9,0,20,1.12],[12.5,0,0,1.03]],txt:[[5.4,7.6,'Te lo digo aunque me tiemble la voz:'],[7.9,12.1,'Eres el amor de mi vida.',{t:'gol',y:235,px:100}]],
 dib:function(t){var g=G(),i;U.cielo('#1a0714','#43122a','#7a2340');for(i=0;i<16;i++)halo(rn(i)*760-20,rn(i+7)*1400-100+sin(t*.6+i)*20,50+rn(i+2)*90,calido[i%3],.2+.1*sin(t*1.4+i));halo(360,-60,620,'#dfe8ff',.35+.06*sin(t*13));
  if(t<2.5)cara('el',350,690,24,{ropa:'azul',ojos:'bri',boca:t<1.6&&sin(t*15)>0?'o':'onda',hx:2.6,hy:-.3,lag:1.1,cab:.05});
  else if(t<5)cara('ella',370,690,24,{ropa:'morado',ojos:t>4?'feliz':'bri',boca:t<4&&sin(t*15)>0?'o':t>4?'gran':'son',hx:-2.6,lag:.9,cab:-.07+(t>4?sin(t*12)*.03:0)});
  else{var k=sm(5,7,t);A.pareja(360,1150,11.5,{k:L(.72,1,k),anda:0,rE:'morado',rG:'azul',beso:t>9.6,pul:0,E:{lag:.9,ojos:t>6.6?'cerr':'bri',rubor:.8},G:{lag:.9,ojos:t>6.6?'cerr':'bri',rubor:.75}});if(t>7.6)hilo(U.corHilo(360,610,25+C.pul(2)*.7,44),{k:sm(7.6,9.6,t),w:7,luz:1.3,corre:t*.5});for(i=0;i<18;i++){if(t<7.8)break;var q=(t*.4+rn(i))%1;g.globalAlpha=sin(q*PI);U.cor(60+rn(i+6)*600,1150-q*1100,10+rn(i)*17,['#ff6f91','#ffd36b','#ffb3cc'][i%3])}g.globalAlpha=1}
  if(t>2.4&&t<2.6||t>4.9&&t<5.1)todo('#ffe0d0',.3)},
 sobre:function(t){dice('Pensé que no venías…',360,330,.3,2.35,{px:44,m:520,d:-20},t);dice('Tontito. Siempre vengo.',360,330,2.7,4.9,{px:44,m:520,d:20},t)}});
C.esc.forEach(function(e){D[e.id]=e});

var S='sub',T8=[
['gancho',4,{abs:1}],
['titulo',2,{tr:'cruz',td:.3,rit:.03}],
['sala',3,{abs:1,tr:'negro',td:.5,w:[[0,4.9],[3.4,8.6],[7.5,14.6]],cam:[[0,0,80,1.25],[3.2,60,110,1.4],[7.5,-40,130,1.75]],txt:[[.7,3.6,'Hay un asiento que es solo tuyo.'],[4,7.2,'Y siempre te voy a estar esperando ahí.']]}],
['tiron',3,{txt:[[.4,3.4,'Una noche, algo me tiró de la muñeca.'],[3.9,7.1,'Y lo seguí. Porque llevaba hasta ti.']]}],
['leyenda',2,{abs:1,tr:'iris',td:.8,w:[[0,3.5],[5,15.6]],cam:[[0,-60,70,1.3],[5,0,10,1.03]],cap:'',txt:[[.6,4.7,'Dicen que un hilo rojo une a dos personas para siempre.']]}],
['nocorta',3,{rit:.02,txt:[[.2,2,'Se estira.',{t:'gol',y:330}],[2.25,4,'Se enreda.',{t:'gol',y:330}],[5.2,7.3,'Pero no se corta.',{t:'gol',y:330,px:104}]]}],
['album1',3,{tr:'blanco',td:.5,txt:[[1,2.9,'Un día nació una niña.'],[3.2,5,'Curiosa como ella sola.'],[5.4,7.3,'Y reina, por supuesto.']]}],
['album2',3,{txt:[[.3,2.2,'Con pose de artista.'],[2.6,4.6,'Con amigos muy azules.'],[5.2,7.3,'Y una risa que llenaba la casa.']]}],
['mama',3,{txt:[[.4,2.7,'Su mamá la abrazó fuerte.'],[3,5,'Su familia la llenó de amor.'],[5.3,7.4,'Gracias por cuidarla tanto.']]}],
['crecio',2,{txt:[[.3,2.2,'La niña creció.'],[2.6,4.8,'Y se convirtió en Fran.']]}],
['previa',4,{rit:.02,tr:'lat',cap:'',txt:[[.4,2.8,'La noche que te conocí, casi no te hablé.'],[6.6,9.7,'Pero el hilo ya nos tenía amarrados.']],sobre:function(t){dice('háblale… háblale…',575,690,3.15,4.5,{px:38,f:'#eadcff'},t);dice('¿y ese?',150,690,4.7,6,{px:42},t)}}],
['fen',5,{tr:'lat',txt:[[.3,2.6,'Días después, en la Fen…'],[3,7,'te vi, y se me olvidó hasta mi nombre.']]}],
['bobo',1,{rit:.04}],
['chat',4,{rit:.012,txt:[[.3,3,'Moví cielo, mar y grupo de WhatsApp.'],[3.7,6.1,'Y te escribí muerto de susto.'],[7.2,9.8,'¡Me respondiste!',{t:'gol',y:1130,px:80}]]}],
['open',8,{rit:.018,txt:[[.5,3,'El Open. Un mundo de gente.'],[3.6,7,'Y yo solo te veía a ti.'],[9.6,12.7,'Te robé un besito.',{t:'gol',y:1130,px:82}]],sobre:function(t){dice('¿Y otro más?',520,470,16.8,19.7,{px:38,d:-30},t)}}],
['dormir',4,{txt:[[.6,4,'Esa noche te dormiste en mis brazos.'],[4.8,9.6,'Y yo le pedí a la noche que no terminara nunca.']]}],
['montana',4,{rit:.02,txt:[[1.4,4,'Pero querer así también da miedo.'],[4.4,6.8,'Yo me acercaba y tú te alejabas.'],[7.2,9.7,'Tú volvías y yo me perdía.']]}],
['discute',5,{txt:[[.4,3.4,'Hasta esa noche. La primera en la playa.'],[4.4,7.5,'Nos quedaba una sola hebra.'],[8.8,12.2,'Y ninguno de los dos la soltó.']]}],
['desata',5,{txt:[[.5,3,'Yo no quiero ganarte ninguna pelea.'],[8.2,12.2,'Yo quiero quedarme contigo.']],sobre:function(t){dice('Perdón.',480,742,3.3,5.1,{px:34,m:300},t);dice('Perdóname tú a mí.',235,742,5.2,7.4,{px:32,m:260},t)}}],
['arena',3,{abs:1,w:[[0,3],[5.7,18.2],[7.5,21.4]],cam:[[0,-40,10,1.18],[4,20,10,1.2],[6,0,20,1.05],[7.5,0,20,1.02]],cap:'',txt:[[.4,3.3,'Al otro día me temblaban las rodillas.'],[3.7,6.8,'Porque venía la pregunta de mi vida.']]}],
['playa',5,{txt:[[.3,2.1,'El mar.'],[2.5,4,'Flores.'],[6.3,8.8,'Mi pregunta, escrita en la arena.'],[9.7,12.2,'Y tú, escondida detrás del ramo.']]}],
['si',9,{rit:.012,txt:[[.5,2.8,'Respiré hondo.'],[12.6,16.4,'¡Dijiste que sí!',{t:'gol',y:285,px:108}],[17.4,22,'Y desde ese día soy el hombre más feliz del mundo.']],sobre:function(t){dice('Fran… ¿quieres ser mi novia?',505,750,3.7,7.6,{px:32,m:300,d:-24},t)}}],
['ruta',2,{abs:1,tr:'iris',td:.7,rit:.015,cap:'',cam:[[0,40,60,1.3],[5,-20,60,1.12]],txt:[[.8,4.7,'Y empezó lo mejor: nosotros.']]}],
['auto',6,{rit:.02,txt:[[.4,2.6,'Me gustan todas tus caras.'],[3.1,5.4,'Tu risa es mi canción favorita.'],[5.9,8.6,'Tu cara de enojada, mi debilidad.'],[9.1,11.5,'Tus pies, dueños de mi ventana.'],[12,14.7,'Y tu mano, siempre cerquita.']]}],
['noche',4,{txt:[[.3,3.2,'Te llevaría de la mano hasta el fin del mundo.'],[3.9,7,'O a dar una vuelta. Me da lo mismo.'],[7.7,9.8,'Mi lugar eres tú.']]}],
['tontos',3,{rit:.02,txt:[[.3,3.4,'Con nadie me río como contigo.'],[3.9,7.2,'Con nadie soy tan yo.']]}],
['molly',6,{txt:[[.4,2.7,'Un día conocí a tu hija.'],[3,5.6,'Me puso nota. Creo que pasé.'],[6.2,8.6,'Y a ti te brillaron los ojitos.'],[9.6,14.6,'Ahí lo supe: de aquí no me voy nunca más.']]}],
['cine2',3,{fg:function(t){if(t>3.6)U.velo(.95*sm(3.6,4.4,t)+.01)},txt:[[.3,3.6,'En el cine yo no miro la pantalla.'],[4.2,7.2,'Te miro a ti.',{t:'gol',y:1190,px:88}]]}],
['piel',6,{txt:[[.8,3.3,'Y cuando se apaga la luz…'],[3.7,6,'no me alcanzan las manos para quererte.'],[6.5,9.2,'Me encantas. Entera.'],[10.2,14.7,'Te deseo, te admiro y te cuido.\nTodo al mismo tiempo.',{y:1185,px:48}]]}],
['dist',3,{cap:'',txt:[[1,3.6,'Y después vino lo más difícil:'],[4,7.2,'extrañarte.',{t:'gol',y:670,px:100}]]}],
['voz',10,{abs:1}],
['cuida',4,{txt:[[6.7,9.8,'Te cuido como puedo. Desde lejos, pero siempre.',{px:48}]]}],
['calend',6,{abs:1,rit:.012,tr:'cruz',txt:[[.4,3.2,'Y te inventé un diciembre entero.'],[3.8,6.8,'Una puerta por cada día sin verte.'],[7.4,10.6,'Y tú las abriste todas.'],[12.4,14.8,'Le ganamos a la distancia.']],sobre:function(t){var k=reb(9.8,10.2,t)*(1-sm(12.2,12.6,t));if(k>0){halo(360,600,460*k,'#ffe0b0',.7);U.marco('hoja30',360,585,470,653,{rot:-.03+.02*sin(t*2),e:k,b:10,ab:12})}}}],
['vida',4,{cap:'',txt:[[.8,3.6,'Y ahora lo quiero todo contigo.'],[4.2,6.6,'La casa. Los años. Las canas.'],[7,9.7,'Todo.',{t:'gol',y:440,px:140}]]}],
['caja',6,{txt:[[.2,1.8,'Diciembre de 2076.'],[12.4,14.8,'Cincuenta años, y sigues siendo tú.']]}],
['vuelve',5,{cap:'',txt:[[.8,4.2,'El hilo me trajo de vuelta a mi asiento.'],[5.2,8,'Y el tuyo ya no estaba vacío.'],[8.6,12.2,'Eres tú, Fran. Ahora mismo.']]}],
['digo',5,{abs:1,tr:'cruz',td:.4}],
['recuerdos',4,{rit:.03,fg:function(t){if(t<7.5)U.velo(.4,.85)},txt:[[.15,1.2,'Cada risa.',{t:'gol',y:330}],[1.4,2.5,'Cada noche.',{t:'gol',y:330}],[2.7,4.6,'Cada pelea y cada abrazo.',{t:'gol',y:330,px:84}],[4.9,7.4,'Todo me trajo a ti.',{t:'gol',y:330}],[7.9,9.8,'Todo.']]}],
['pulseras',10,{}],
['verdad',4,{txt:[[.6,2.8,'Esto no es un dibujo.'],[3.3,5.8,'Es de verdad. Somos de verdad.'],[6.3,9.8,'Mírate la muñeca, amor. Ahí estoy.']]}],
['nuevo',7,{rit:.02,txt:[[.7,3.6,'Hoy se acaba el año.'],[4.4,7.6,'Pero no se acaba esto.'],[8.6,12.8,'Te amo, Fran.',{t:'man',y:250,px:140}],[13.4,17.1,'Feliz año nuevo, mi niña pequeña.']]}],
['creditos',7,{rit:.012}],['post',2,{}]];
/* tiempos propios de cada promesa */
var P7=C.PROM.map(function(p,i){var k=25/27;return[(2.2+i*3.15)*k,(2.2+i*3.15+3.05)*k,p,{t:'cen',px:54,y:205}]});
C.esc=T8.map(function(q){var e=D[q[0]],o=q[2],n=q[1]*2.5;if(!e)throw new Error('falta '+q[0]);if(o.abs){e.k=1;if(['ruta','sala','leyenda','arena'].indexOf(q[0])>=0){var kk=n/e.dur,f0=e.fg,te=e.temb;if(f0)e.fg=function(t,v){f0(t/kk,v)}}}else e.k=n/e.dur;e.dur=n;if(e.cap)e.nav=e.cap;for(var z in o)if(z!=='abs')e[z]=o[z];if(e.tr&&o.tr&&o.td==null)e.td=e.tr==='lat'?.35:.5;return e});
D.pulseras.txt=P7;C.BAR=2.5;C.arma();
})();
