/* El montaje: orden, duración, ritmo, cámara, textos y capas delanteras de cada escena */
(function(){
'use strict';
var C=window.CINE,U=C.u,P=C.p,A=C.a,sin=Math.sin,cos=Math.cos,abs=Math.abs,PI=Math.PI;
var sm=U.sm,li=U.li,L=U.L,rn=U.rn,R=U.R,O=U.O,EL=U.EL,halo=U.halo,reb=U.reb;
function G(){return U.g()}
/* ---- capas delante de la cámara: dan profundidad ---- */
var F={
 bok:function(n,t,cs,a,v){for(var i=0;i<n;i++){var x=(((rn(i)*1000-t*(v||14)*(1+rn(i+2)))%1000)+1000)%1000-140,y=rn(i+30)*1500-120+sin(t*.6+i)*22;halo(x,y,50+rn(i+7)*110,cs[i%cs.length],a*(.6+.4*sin(t*1.1+i*2)))}},
 filas:function(t){for(var i=0;i<4;i++){var x=60+i*200+sin(t*.3)*4;R(x-86,1228,172,400,44,'#0c0409');R(x-74,1240,148,30,14,'rgba(190,60,80,.16)')}},
 hojas:function(t,c){var g=G();[-1,1].forEach(function(k){g.save();g.translate(k<0?-30:750,-150);g.scale(k,1);g.rotate(.05*sin(t*1.1+k));for(var i=0;i<14;i++){var a=.35+rn(i+(k>0?20:0))*1.0,r=80+i*22;EL(cos(a)*-r*.0+sin(a)*r,cos(a)*r+60,34,13,a+sin(t*1.7+i)*.12,U.mix(c,'#0a2a1a',.25+rn(i)*.4))}g.restore()})},
 gente:function(t){for(var i=0;i<6;i++)P.silu(-10+i*150,1560+rn(i)*30,8,'#0d0720',i*1.7,{baila:1})},
 pasto:function(t){var g=G();g.lineCap='round';for(var i=0;i<46;i++){var k=i%2?1:-1,x=k<0?-30+rn(i)*230:750-rn(i)*230,h=90+rn(i+4)*190;g.strokeStyle=U.mix('#6a5a3a','#2a2a22',rn(i+2));g.lineWidth=5+rn(i)*4;g.beginPath();g.moveTo(x,1460);g.quadraticCurveTo(x+sin(t*1.8+i)*8,1460-h*.6,x+k*-20+sin(t*1.8+i*.3)*30,1460-h);g.stroke()}},
 gotas:function(t){var g=G();for(var i=0;i<16;i++){var v=rn(i)>.6?t*60*rn(i+1):0,x=rn(i+3)*740,y=((rn(i+8)*1600+v)%1600)-150,r=7+rn(i)*15;g.fillStyle='rgba(225,236,255,.16)';g.beginPath();g.ellipse(x,y,r*.8,r,0,0,7);g.fill();O(x-r*.25,y-r*.35,r*.2,'rgba(255,255,255,.7)')}},
 rayos:function(t,a){var g=G();g.save();g.globalAlpha=a;for(var i=0;i<5;i++){var x=-100+i*170+sin(t*.4+i)*30;U.PO([[x,-250],[x+90,-250],[x+420,1500],[x+170,1500]],'rgba(255,240,205,.5)')}g.restore()}
};
var calido=['#ffcf7a','#ff9fc0','#ffb08a'];
var COR=[
['sala',4,{w:[[0,.9],[3,4.6],[12,16.5]],cam:[[0,0,0,1.03],[3.2,-70,90,1.22],[6.4,50,110,1.32],[8.4,40,120,1.4],[12,-50,130,1.62]],fg:function(t){F.filas(t);F.bok(5,t,calido,.07)},txt:[[.7,4.2,'Hay un asiento que siempre va a estar reservado.'],[4.9,7.8,'El A2.'],[8.4,11.6,'El tuyo.']]}],
['tiron',4,{tr:'cruz',w:[[0,1.2],[12,15.9]],cam:[[0,-50,150,1.62],[2.6,-10,170,1.85],[6,20,130,1.35],[9.4,0,60,1.12],[12,0,0,1.03]],fg:function(t){F.filas(t)},txt:[[.5,4.2,'Esa noche sentí un tironcito en la muñeca.'],[5,7.8,'Era un hilo rojo.'],[8.5,11.4,'Y quise saber adónde iba.']]}],
['titulo',3,{w:[[0,.3],[5.4,7.8],[9,10.6]],cam:[[0,0,-30,1.3],[5.5,0,0,1.04],[9,0,0,1.1]]}],
['leyenda',4,{w:[[0,1],[12,16.4]],cam:[[0,-70,90,1.4],[5,0,50,1.12],[9,50,60,1.12],[12,0,20,1.03]],txt:[[3.4,7.4,'Dicen que un hilo rojo une a las personas'],[7.8,11.7,'que están destinadas a encontrarse.']]}],
['nocorta',4,{w:[[0,.4],[3.4,4.9],[3.4,5.1],[6.6,9.2],[6.6,9.95],[12,15.6]],cam:[[0,0,170,1.5],[3.4,0,120,1.12],[3.4,0,190,1.7],[6.6,0,180,1.5],[6.6,0,60,1.5],[8.1,0,50,1.75],[8.4,0,40,1.15],[12,0,30,1.05]],temb:function(t){return t>8.1&&t<8.9?14*(1-li(8.1,8.9,t)):0},txt:[[.3,3.2,'Se puede estirar.'],[3.6,6.4,'Se puede enredar.'],[8.5,11.7,'Pero nunca, nunca, se corta.']]}],
['album1',4,{w:[[0,1],[3.4,6.6],[12,16.8]],mano:.6,cam:[[0,0,-20,1.12],[12,0,0,1.03]],fg:function(t){U.petalos(9,t,.55,['#f3b6c9','#d8c6ee','#f3d9a4'])},txt:[[1.4,4.2,'Mucho antes de todo esto, nació una niña.'],[5,8,'Que preguntaba por todo.'],[8.8,11.7,'Y que un día se puso una corona.']]}],
['album2',4,{w:[[0,.5],[3.2,4.7],[7.6,9.9],[12,15.8]],mano:.6,cam:[[0,0,0,1.03],[12,0,-20,1.12]],fg:function(t){U.petalos(9,t,.55,['#f3b6c9','#d8c6ee','#f3d9a4'])},txt:[[.4,3.2,'Posó como una estrella.'],[4,7.2,'Salió a pasear con sus héroes.'],[8.5,11.7,'Y se rió con toda la cara.']]}],
['mama',4,{w:[[0,.5],[4.4,5.2],[12,15.6]],mano:.6,cam:[[0,0,-30,1.14],[4.4,0,-20,1.04],[12,0,-20,1.12]],fg:function(t){U.petalos(9,t,.55,['#f3b6c9','#d8c6ee','#f3d9a4']);halo(120,60,460,'#fff0c8',.35)},txt:[[.7,4.2,'Tuvo una mamá que la abrazó fuerte,'],[4.9,7.8,'y una familia que la hizo reír.'],[8.4,11.8,'Gracias, mamá. Gracias, familia.\nPor cuidarla tanto.',{y:1190,px:44}]]}],
['crecio',3,{td:.6,w:[[0,.6],[4,7.4],[9,12.2]],txt:[[.4,3.8,'Y un día, esa niña creció.'],[4.7,8.7,'Y se convirtió en Fran.']],fg:function(t){F.bok(6,t,['#c9a0f5','#ffd9f0','#ffcf9a'],.2)}}],
['previa',5,{w:[[0,1],[4.6,9.7],[6.8,12.3],[9.2,15.2],[15,20.6]],cam:[[0,0,30,1.06],[4.6,0,70,1.2],[4.6,130,100,1.7],[6.8,140,100,1.8],[6.8,-140,100,1.7],[9.2,-150,100,1.8],[9.2,0,110,1.3],[15,0,60,1.08]],fg:function(t){F.bok(9,t,calido,.17,8);if(t<4.6||t>9.2){P.silu(-20,1590,9,'#1a0c26',1.4,{baila:1});P.silu(745,1600,9,'#1a0c26',2.6,{baila:1})}},txt:[[1.8,4.5,'Nos conocimos en una previa.'],[5,9,'Casi no hablamos.'],[10.2,14.6,'Pero algo ya nos tenía amarrados.']]}],
['casa',2,{tr:'lat',w:[[0,1.2],[6,8.6]],cam:[[0,0,40,1.05],[6,40,90,1.25]],txt:[[.4,5.7,'Me fui a mi casa pensando en ti.']]}],
['fen',5,{w:[[0,1.4],[2.4,4.4],[9,12.2],[9,13],[12.6,16.6],[15,19.4]],cam:[[0,-20,20,1.05],[2.6,-60,70,1.2],[9,60,90,1.4],[9,170,120,1.85],[10.8,180,120,1.95],[10.8,-190,120,1.85],[12.6,-200,120,1.95],[12.6,0,40,1.1],[15,0,40,1.05]],fg:function(t){F.hojas(t,'#6fae5a');if(t>2.4&&t<9)F.rayos(t,.16)},txt:[[.4,3.2,'Días después te vi en la Fen.'],[4,8.6,'Y me quedé mirándote como bobo.'],[9.5,14.6,'Tú te sentiste rara. Con toda la razón.']]}],
['bobo',1,{td:.25,cam:[[0,0,0,1.35],[.3,0,0,1.04],[3,0,0,1.12]]}],
['chat',5,{tr:'lat',w:[[0,.6],[4.6,8.9],[5.2,10.9],[8.4,16.8],[9,17.8],[10.4,20.7],[15,25.6]],cam:[[0,0,-20,1.04],[4.6,0,30,1.14],[5.2,-40,210,1.45],[8.6,-40,210,1.6],[9,0,-60,1.25],[10.4,0,-90,1.4],[10.6,0,30,1.12],[15,0,0,1.04]],txt:[[.4,4.6,'Pregunté por ti por todos lados.'],[5.5,9.3,'Te escribí con el corazón en la boca.'],[10.8,14.7,'Y me respondiste.']]}],
['open',8,{w:[[0,1.6],[6,11.4],[9.4,17.2],[10.9,19],[15.6,23.5],[16.2,24.5],[24,34.2]],cam:[[0,0,-70,1.14],[4,0,60,1.08],[7.6,0,110,1.3],[10.7,0,120,1.62],[12.2,0,115,1.55],[15.4,0,40,1.05],[16.2,-70,140,1.6],[19.4,-70,140,1.72],[19.4,0,90,1.25],[24,0,40,1.06]],fg:function(t){if(t<10.4||t>19.4)F.gente(t);F.bok(10,t,['#ffcf7a','#ff9fc0','#b9a4ff'],t>10.6&&t<15.6?.34:.16,10)},txt:[[.6,3.6,'Y llegó el Open.'],[4.4,8,'Yo, más nervioso que nunca.'],[11.8,15.2,'Y te robé un besito.'],[17.6,23.6,'Lo dijiste seria…\ny escondiendo la risa.',{y:1185}]]}],
['dormir',4,{w:[[0,.6],[12,13.8]],cam:[[0,0,250,1.9],[4,0,230,1.7],[12,0,30,1.04]],fg:function(t){F.bok(5,t,['#8fa8ff','#c9a0f5'],.1)},txt:[[.6,4.6,'Esa noche dormimos abrazaditos.'],[5.4,11.6,'Y supe que ya no me quería ir de tu lado.']]}],
['montana',4,{tr:'iris',td:1,w:[[0,3],[12,17]],cam:[[0,-70,-30,1.25,-.05],[4,60,0,1.3,.05],[8,-60,20,1.3,-.05],[12,0,0,1.06,0]],txt:[[2.6,5.2,'Después vino la montaña rusa.'],[5.8,8.6,'Yo a la derecha, tú a la izquierda.'],[9.2,11.8,'Y así, dando vueltas…']]}],
['discute',5,{fg:function(t){if(t<4.8||t>=9.4)F.gotas(t)}}],
['desata',5,{w:[[0,1.2],[9,11.6],[15,18.4]],cam:[[0,0,210,1.6],[6,0,210,1.8],[9.4,0,110,1.3],[15,0,40,1.05]],fg:function(t){if(t>7)F.rayos(t,.14*sm(7,11,t))},txt:[[.8,4.2,'Los nudos no se cortan.'],[4.9,8.6,'Se desatan con calma, entre los dos.'],[9.6,14.6,'Como arreglamos eso, vamos a arreglar todo.']]}],
['arena',4,{td:.7,w:[[0,1],[9.4,18.2],[12,21.6]],cam:[[0,-40,10,1.16],[4.5,30,10,1.18],[8.5,-10,10,1.18],[10.4,0,20,1.05],[12,0,20,1.02]],fg:function(t){F.pasto(t)},txt:[[2.6,5.4,'Al día siguiente me temblaba todo.'],[6,9.6,'Mi corazón latía a mil por segundo.']]}],
['playa',7,{fg:function(t){}}],
['si',8,{w:[[0,1],[4.6,6.4],[8.8,10.9],[10.8,12.8],[24,27.8]],cam:[[0,0,100,1.12],[4.6,0,130,1.3],[8.6,-40,120,1.55],[9,-150,100,1.9],[10.6,-140,90,1.8],[10.9,0,120,1.5],[14,0,20,1.05],[24,0,40,1.16]],temb:function(t){return t>10.8&&t<11.3?9:0},fg:function(t){F.pasto(t);if(t>11){U.petalos(16,t*1.6+3,.8);F.bok(8,t,calido,.18)}},txt:[[.5,3.4,'Entonces te miré…'],[4,8.4,'y te pregunté si querías ser mi novia.'],[13.4,18,'Y dijiste que sí.',{t:'man',y:300,px:120}],[18.8,23.5,'El mejor sí de toda mi vida.']]}],
['ruta',3,{tr:'iris',td:1,cam:[[0,40,60,1.25],[9,-20,60,1.12]],txt:[[2.7,5.4,'Después vino lo mejor:'],[5.8,8.8,'la vida de todos los días.']]}],
['auto',6,{tr:'lat'}],['noche',5,{tr:'lat'}],['tontos',4,{tr:'lat'}],['molly',6,{tr:'cruz',fg:function(t){if(t>10.6)F.bok(6,t,calido,.14)}}],['cine2',3,{tr:'lat'}],
['piel',6,{td:.9,w:[[0,1.1],[6.6,10.8],[7.2,12],[10.8,17.4],[11.6,19.2],[18,26.6]],cam:[[0,0,0,1.02],[11.4,0,0,1.08],[11.6,0,150,1.7],[18,0,60,1.15]],fg:function(t){F.bok(8,t,['#ff9a5a','#ffb06a','#ff7a6a'],.2,6)},txt:[[.9,3.8,'Hay un idioma que hablamos solo tú y yo.'],[4.3,7,'Sin palabras. Con la piel.'],[7.8,11,'Me encantas entera.'],[12.2,17.6,'Te deseo, te admiro y te cuido.\nTodo al mismo tiempo.',{y:1185}]]}],
['dist',3,{w:[[0,2],[9,16]],txt:[[3.6,8.6,'Pero no siempre podemos estar juntos.']],fg:function(t){}}],
['voz',8,{cam:[[0,0,170,1.3],[3,0,-30,1.12],[10,0,-130,1.4],[17,0,-130,1.5],[24,0,0,1.04]]}],
['cuida',4,{}],['calend',7,{tr:'negro',td:.5}],
['vida',4,{tr:'iris',td:1,w:[[0,1.4],[12,20.8]],cam:[[0,-40,40,1.2],[5,0,20,1.05],[12,-120,130,1.6]],txt:[[2.7,6,'Este hilo no se acaba en diciembre.'],[6.6,11.7,'Voy a seguir enamorado de ti.']]}],
['aurora',2,{w:[[0,1.5],[6,8.8]],cam:[[0,0,-60,1.2],[6,0,60,1.2]],txt:[[.3,5.7,'Vamos a ver la aurora, bien tomaditos.']]}],
['caja',6,{tr:'negro',td:.5}],
['vuelve',5,{td:.6,w:[[0,.4],[3,5],[6.4,9.4],[15,20.8]],cam:[[0,-70,130,1.5],[3,-40,120,1.4],[5,80,110,1.35],[6.6,0,130,1.5],[9.6,0,140,1.75],[15,0,60,1.15]],fg:function(t){F.filas(t);F.bok(5,t,calido,.08)},txt:[[2.8,6,'Seguí el hilo hasta el final.'],[6.8,9.6,'Y el A2 no estaba vacío.'],[10.2,14.7,'Eres tú. Ahora mismo.\nMirando esto.',{y:1185}]]}],
['recuerdos',4,{}],['pulseras',9,{fg:function(t){F.bok(7,t,['#ff8a9a','#ffcf9a'],.13)}}],
['verdad',4,{td:.8,w:[[0,.8],[12,16.4]],mano:.4,txt:[[.9,3.8,'Y no es un dibujo.'],[4.5,7.4,'Ya lo llevamos puesto.'],[8.1,11.7,'Mírate la muñeca. Ahí estoy.']]}],
['nuevo',5,{w:[[0,1.4],[6.6,11.4],[8.4,13.6],[15,22]],cam:[[0,0,-90,1.25],[4,0,60,1.1],[7,0,110,1.42],[10,0,30,1.05],[15,0,10,1.02]],fg:function(t){F.bok(9,t,['#ffcf7a','#ff9fc0','#8fd8ff'],.16)},txt:[[.7,3.6,'Hoy se acaba el calendario.'],[4.2,7.2,'Nosotros recién empezamos.'],[7.9,11.4,'Te amo, Fran.',{t:'man',y:250,px:130}],[11.8,14.7,'Feliz año nuevo, mi niña pequeña.']]}],
['creditos',7,{}],
['post',2,{w:[[0,2.6],[2.4,8.4],[2.8,10.4],[6,15.7]],cam:[[0,0,150,1.3],[6,-40,150,1.4]],txt:[[2.9,5.9,'¿Fin? No creo.']]}]];
var D={};C.esc.forEach(function(e){D[e.id]=e});
C.esc=COR.map(function(q){var e=D[q[0]],o=q[2];if(!e)throw new Error('falta '+q[0]);e.dur=q[1]*C.BAR;for(var k in o)e[k]=o[k];if(e.tr&&e.td==null)e.td=e.tr==='lat'?.4:.6;if(o.td)e.td=o.td;return e});
C.F=F;C.arma();
})();
