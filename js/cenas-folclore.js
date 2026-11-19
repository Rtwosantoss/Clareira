'use strict';
/* ---------- cenas das histórias do Folclore ---------- */
(function(){
var F={saci:[283,440],boto:[452,440],mula:[299,440],iara:[448,396],lobisomem:[354,440],curupira:[223,440]};
Object.keys(F).forEach(function(k){var f='f_'+k;CUT[f]='img/personagens/'+f+'.webp';CUTD[f]=k==='boto'?[340,440]:F[k];CUTAX[f]=.5;HGT[f]=330;});

/* personagens dos jogos: no Folclore, cada bicho vira um personagem da lenda */
var WK={raposa:'saci',urso:'curupira',coruja:'iara',ourico:'boto',arara:'mula',macaco:'lobisomem'};
var WN={saci:'Saci',curupira:'Curupira',iara:'Iara',boto:'Boto',mula:'Mula',lobisomem:'Lobo'};
var ANI0=null;
window.wkey=function(k){return (typeof S!=='undefined'&&S.world==='folclore'&&WK[k])?'f_'+WK[k]:k;};
window.skinWorld=function(w){
  var r=document.documentElement.style;
  if(typeof ANI!=='undefined'&&!ANI0){ANI0={};Object.keys(WK).forEach(function(k){ANI0[k]=ANI[k].n;});}
  Object.keys(WK).forEach(function(k){
    r.setProperty('--i-'+k,'url('+CUT[w==='folclore'?'f_'+WK[k]:k]+')');
    if(ANI0)ANI[k].n=w==='folclore'?WN[WK[k]]:ANI0[k];
  });
};

/* cenários novos */
BGS.village=function(){
  return '<rect width="400" height="300" fill="#BFE3F5"/>'+prop('cloud',300,52,.9)+prop('cloud',90,70,.7)+
   '<path d="M0 190 Q100 150 200 184 T400 170 V300 H0 Z" fill="#9CCF7A"/>'+
   '<rect x="8" y="150" width="100" height="76" fill="#E9D8B4" class="sx"/><path d="M-6 154 L58 100 L122 154 Z" fill="#C8643B" class="sx"/><rect x="40" y="178" width="26" height="48" rx="3" fill="#8A5A33" class="sx"/><rect x="78" y="172" width="20" height="20" fill="#FFE9A8" class="sx"/>'+
   '<path d="M0 240 Q120 214 240 238 T400 230 V300 H0 Z" fill="#8CC66A"/><path d="M130 300 Q210 250 300 240 L330 244 Q250 262 190 300 Z" fill="#E3B57A"/>'+
   '<rect x="350" y="150" width="12" height="80" fill="#8A5A33"/><circle cx="356" cy="136" r="34" fill="#6FB65A"/>';
};
BGS.lake=function(){
  return '<rect width="400" height="300" fill="#C6E6F4"/>'+prop('cloud',90,52,.9)+prop('cloud',320,40,.7)+
   '<circle cx="30" cy="132" r="30" fill="#6FB65A"/><circle cx="76" cy="124" r="26" fill="#5FA84C"/><circle cx="330" cy="126" r="32" fill="#6FB65A"/><circle cx="380" cy="134" r="28" fill="#5FA84C"/><rect y="132" width="400" height="14" fill="#4E9A5B"/>'+
   '<rect y="140" width="400" height="160" fill="#5AB4E6"/><path d="M0 170 q30 -8 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 M0 214 q30 -8 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 M0 262 q30 -8 60 0 t60 0 t60 0 t60 0 t60 0 t60 0" fill="none" style="stroke:#FFFFFF;stroke-width:3;stroke-linecap:round;opacity:.7"/>';
};
BGS.fog=function(){
  return '<rect width="400" height="300" fill="#DCE6EC"/><rect y="150" width="400" height="150" fill="#9FC7DD"/><ellipse cx="90" cy="120" rx="130" ry="40" fill="#F4F8FA" opacity=".9"/><ellipse cx="320" cy="170" rx="140" ry="36" fill="#F4F8FA" opacity=".85"/><ellipse cx="190" cy="236" rx="170" ry="30" fill="#F4F8FA" opacity=".7"/><ellipse cx="360" cy="270" rx="100" ry="22" fill="#F4F8FA" opacity=".8"/>';
};
BGS.mata=function(){
  return BGS.forest()+'<rect x="160" y="110" width="22" height="130" fill="#8B7B4B"/><circle cx="170" cy="96" r="58" fill="#6FB65A"/><circle cx="126" cy="116" r="38" fill="#5FA84C"/><circle cx="216" cy="118" r="40" fill="#5FA84C"/>';
};
BGS.hill=function(){
  var s=BGS.night(); s+='<circle cx="318" cy="70" r="46" fill="#FFF3B0" opacity=".25"/><circle cx="318" cy="70" r="34" fill="#FFF3B0"/><circle cx="306" cy="62" r="6" fill="#F0DE8E"/><circle cx="330" cy="82" r="8" fill="#F0DE8E"/>';
  return s+'<path d="M0 250 Q120 170 260 230 T400 226 V300 H0 Z" fill="#26443A"/><path d="M0 276 Q200 244 400 274 V300 H0 Z" fill="#1E3A31"/>';
};
BGS.nightvila=function(){
  var s=BGS.night();
  s+='<circle cx="60" cy="60" r="30" fill="#FFF3B0" opacity=".25"/><circle cx="60" cy="60" r="22" fill="#FFF3B0"/>';
  s+='<path d="M0 250 Q200 226 400 250 V300 H0 Z" fill="#2C4A3E"/><rect x="250" y="150" width="130" height="100" fill="#8F7A62" class="sx"/><path d="M240 154 L315 100 L390 154 Z" fill="#7A3E2B" class="sx"/><rect x="274" y="176" width="34" height="34" fill="#FFD66B" class="sx"/><rect x="326" y="176" width="34" height="34" fill="#FFD66B" class="sx"/><rect x="304" y="212" width="26" height="38" fill="#4A3322" class="sx"/>';
  return s+'<path d="M0 274 Q200 250 400 274 V300 H0 Z" fill="#244037"/>';
};

/* adereços novos */
var FP={
 tornado:function(o){var s='';for(var i=0;i<6;i++){var w=14+i*9,y=-i*13;s+='<ellipse cx="'+((i%2)*4-2)+'" cy="'+y+'" rx="'+w+'" ry="7" fill="#C9AE8A" class="sx" style="stroke-width:2"/>';}return s;},
 sheet:function(o){return '<path class="sx" d="M-30 0 Q-34 30 -26 54 Q0 62 28 52 Q34 24 30 0 Z" fill="'+(o.c||'#FFFFFF')+'"/><path d="M-30 0 H30" style="stroke:#7A4E2D;stroke-width:3"/>';},
 line:function(o){return '<path d="M0 0 Q'+((o.w||200)/2)+' '+(o.sag||14)+' '+(o.w||200)+' 0" fill="none" style="stroke:#7A4E2D;stroke-width:3"/>';},
 canoe:function(o){return '<path class="sx" d="M-78 0 Q-60 28 0 30 Q60 28 78 0 Q0 10 -78 0 Z" fill="#F4B93B"/><path d="M-60 12 H60" style="stroke:#C98B2E;stroke-width:3;stroke-linecap:round"/>';},
 girl:function(o){var sk=o.sk||'#B7733F';return '<path class="sx" d="M-22 0 Q-24 -46 -14 -62 H14 Q24 -46 22 0 Z" fill="'+(o.d||'#F27A9B')+'"/><circle cy="-80" r="20" fill="'+sk+'" class="sx"/><path class="sx" d="M-22 -84 Q-20 -108 0 -106 Q22 -108 22 -84 Q10 -96 -22 -84 Z" fill="'+(o.h||'#3A2216')+'"/><circle cx="-7" cy="-80" r="2.4" fill="#3A2216" style="stroke:none"/><circle cx="7" cy="-80" r="2.4" fill="#3A2216" style="stroke:none"/><path d="M-6 -72 q6 '+(o.sad?-5:5)+' 12 0" fill="none" style="stroke:#3A2216;stroke-width:2;stroke-linecap:round"/>';},
 woman:function(o){return FP.girl({d:o.d||'#4F8FD1',h:o.h||'#5B4A3A',sk:o.sk||'#C98B5A',sad:o.sad})+'<path class="sx" d="M-24 -62 Q-28 -30 -18 0 H18 Q28 -30 24 -62 Z" fill="'+(o.d||'#4F8FD1')+'" style="stroke-width:0;opacity:0"/>';},
 trash:function(o){return '<rect x="-8" y="-30" width="16" height="30" rx="5" fill="#9ED8A8" class="sx" style="stroke-width:2"/><rect x="-4" y="-40" width="8" height="12" fill="#9ED8A8" class="sx" style="stroke-width:2"/><path class="sx" style="stroke-width:2" d="M24 -2 Q22 -30 40 -34 Q58 -30 56 -2 Z" fill="#F4F4F4"/><rect x="66" y="-26" width="20" height="26" rx="4" fill="#C2C7CC" class="sx" style="stroke-width:2"/>';},
 fish:function(o){return '<path class="sx" style="stroke-width:2.5" d="M-20 0 Q-4 -16 16 -2 L28 -12 L26 12 L16 2 Q-4 16 -20 0 Z" fill="'+(o.c||'#FFA94D')+'"/><circle cx="-10" cy="-2" r="2.2" fill="#3A2216" style="stroke:none"/>';},
 fruit:function(o){return '<circle r="9" fill="'+(o.c||'#F2A21F')+'" class="sx" style="stroke-width:2.5"/><path d="M0 -9 q3 -7 8 -8" fill="none" style="stroke:#4E9A5B;stroke-width:3;stroke-linecap:round"/>';},
 nest:function(o){return '<path class="sx" d="M-24 0 Q-26 18 0 20 Q26 18 24 0 Z" fill="#B58A55"/><ellipse cx="-8" cy="-2" rx="6" ry="8" fill="#F4F4F4" class="sx" style="stroke-width:2"/><ellipse cx="8" cy="-2" rx="6" ry="8" fill="#F4F4F4" class="sx" style="stroke-width:2"/>';},
 sign:function(o){return '<rect x="-4" y="0" width="8" height="52" fill="#8A5A33" class="sx" style="stroke-width:2"/><rect x="-62" y="-34" width="124" height="38" rx="8" fill="#F3E3B8" class="sx"/><text'+T0+'font-size="14" x="0" y="-19" text-anchor="middle" fill="#3A2216">Cuide da água</text><text'+T0+'font-size="14" x="0" y="-3" text-anchor="middle" fill="#2E7BC4">e ela cuida de você</text>';},
 glow:function(o){return '<circle r="'+(o.r||70)+'" fill="#FF9F2E" opacity=".28"/><circle r="'+((o.r||70)*.6)+'" fill="#FFD66B" opacity=".3"/>';},
 bigmoon:function(o){return '<circle r="70" fill="#FFF3B0" opacity=".25"/><circle r="52" fill="#FFF3B0"/><circle cx="-14" cy="-10" r="9" fill="#F0DE8E"/><circle cx="16" cy="14" r="12" fill="#F0DE8E"/><circle cx="18" cy="-22" r="6" fill="#F0DE8E"/>';},
 awoo:function(o){return '<text'+T0+'font-size="30" fill="#FFF3B0" class="tx">Auuuu!</text>';},
 house:function(o){return '<rect x="-50" y="-70" width="100" height="70" fill="#8F7A62" class="sx"/><path d="M-62 -66 L0 -118 L62 -66 Z" fill="#7A3E2B" class="sx"/><rect x="-14" y="-40" width="28" height="40" fill="#4A3322" class="sx"/><rect x="-42" y="-54" width="20" height="20" fill="#FFD66B" class="sx"/><rect x="22" y="-54" width="20" height="20" fill="#FFD66B" class="sx"/>';}
};
var _prop=prop;
prop=function(n,x,y,s,o){return FP[n]?SG(x,y,s||1,FP[n](o||{})):_prop(n,x,y,s,o);};

/* cenas */
var c=function(k,x,y,s,o){return ['c','f_'+k,x,y,s,o];}, a=function(k,x,y,s,o){return ['c',k,x,y,s,o];}, p=function(n,x,y,s,o){return ['p',n,x,y,s,o];};
var say=function(t,x,y,w,tx,fs){return p('say',x,y,1,{t:t,w:w||120,tx:tx===undefined?0:tx,fs:fs||16});};
var S2={
'saci-redemoinho':[
 {bg:'meadow',alt:'Saci, o menino de uma perna só com gorro vermelho, gira como um redemoinho de folhas no campo.',it:[p('leaf',90,120,.5),p('leaf',320,150,.45),p('leaf',60,210,.4),p('motion',20,150,1),c('saci',210,270,.62),p('leaf',300,96,.5),p('ex',130,70,.8)]},
 {bg:'village',alt:'O redemoinho do Saci passa pelo varal de dona Joana. Os lençóis voam e as meias caem.',it:[p('line',20,110,1,{w:240}),p('sheet',70,112,.9,{c:'#FFFFFF'}),p('sheet',150,100,.8,{c:'#FFE9A8'}),p('sheet',250,150,.8,{c:'#CBE7EF'}),c('saci',130,272,.42),p('motion',20,210,.8),say('Hi, hi, hi!',210,70,110,-20,17),p('woman',350,272,.8,{sad:1})]},
 {bg:'village',alt:'Dona Joana fica triste com a roupa suja de terra. Saci espia de trás de uma árvore e sente um aperto no peito.',it:[p('sheet',90,250,.8,{c:'#E8DCC8'}),p('woman',250,272,1,{sad:1}),p('drop',262,150,.8),c('saci',350,272,.4),p('sweat',330,150,1),p('heart',300,100,.8)]},
 {bg:'village',alt:'Saci pede desculpa e ajuda: sacode a terra das roupas e pendura tudo de novo no varal.',it:[p('line',20,110,1,{w:300,sag:10}),p('sheet',60,111,.9),p('sheet',140,108,.9,{c:'#FFE9A8'}),p('sheet',230,108,.9,{c:'#CBE7EF'}),c('saci',130,272,.5),p('woman',300,272,.9),say('Desculpe!',215,196,100,0,17),p('puff',200,262,1)]},
 {bg:'dawn',alt:'Dona Joana sorri e dá um bolinho para o Saci. Desde então ele gira só no campo aberto.',it:[c('saci',120,272,.58),p('woman',290,272,1),p('heart',205,120,1.2),p('heart',228,92,.85),say('Obrigado!',120,70,120,0,17)]}],
'boto-canoa':[
 {bg:'lake',alt:'Lia rema sua canoinha amarela pelo rio numa manhã bonita.',it:[p('canoe',200,248,1),p('girl',200,240,.8,{d:'#F27A9B'}),p('puff',320,230,.6),p('note',100,200,1),p('fish',90,276,.8)]},
 {bg:'fog',alt:'Uma neblina branquinha desce sobre a água e esconde tudo. Lia não sabe para onde ir.',it:[p('canoe',200,236,1),p('girl',200,228,.8,{d:'#F27A9B',sad:1}),p('qm',100,150,1),p('qm',310,130,1.2),p('sweat',240,150,1)]},
 {bg:'fog',alt:'Lia lembra do que a avó dizia: quando estiver perdida, peça ajuda. Ela respira fundo e chama bem alto.',it:[p('canoe',200,240,1),p('girl',200,232,.8,{d:'#F27A9B'}),say('Alguém pode me ajudar?',200,78,250,0,17),p('motion',20,170,.8)]},
 {bg:'lake',alt:'Splash! O Boto cor-de-rosa surge na água, dá uma voltinha e diz: Segue meu esguicho, Lia!',it:[p('canoe',110,262,.9),p('girl',110,254,.7,{d:'#F27A9B'}),c('boto',290,262,.58),p('drop',250,110,1),p('drop',300,86,.8),p('drop',340,112,.9),say('Segue meu esguicho!',270,48,190,10,16)]},
 {bg:'dawn',alt:'O Boto leva Lia até o trapiche da vila. Ela agradece, e pedir ajuda foi a coisa mais corajosa do dia.',it:[c('boto',120,272,.55),p('canoe',290,262,.9),p('girl',290,254,.7,{d:'#F27A9B'}),p('heart',200,120,1.2),p('heart',224,92,.85),p('star',60,60,1)]}],
'curupira-frutas':[
 {bg:'mata',alt:'Na mata mais verde de todas vive o Curupira, o menino de cabelos de fogo e pés virados para trás.',it:[p('trail',90,284,1,{d:'M0 0 Q60 -12 130 0'}),c('curupira',230,272,.62),p('qm',120,150,1)]},
 {bg:'mata',alt:'Chico, o macaquinho, acha uma árvore carregada de frutas e enche os braços, os bolsos e até o chapéu.',it:[p('fruit',140,100,1),p('fruit',180,76,1),p('fruit',210,112,1),p('fruit',240,90,1),a('macaco',110,272,.55),p('fruit',60,260,1),p('fruit',90,282,1),p('fruit',160,284,1),say('São todas minhas!',280,200,170,0,16)]},
 {bg:'mata',alt:'Chico derruba um galho para alcançar as últimas frutas, e o ninho de um passarinho balança. O Curupira observa em silêncio.',it:[p('branch',0,56,1),p('nest',250,62,1),p('ex',250,20,.9),a('macaco',110,272,.5),c('curupira',335,272,.4)]},
 {bg:'mata',alt:'Chico anda, anda e volta ao mesmo lugar. A mata parece ter mudado de caminho.',it:[a('macaco',200,272,.5),p('qm',140,150,1),p('qm',270,130,1.2),p('sweat',230,150,1),p('trail',20,282,1,{d:'M0 0 Q90 -40 180 -6 T360 -4'})]},
 {bg:'mata',alt:'Cansado, Chico confessa que pegou mais do que precisava. Devolve as frutas e ajeita o ninho.',it:[p('fruit',70,276,1),p('fruit',100,284,1),p('fruit',130,274,1),p('nest',250,94,1),a('macaco',180,272,.5),c('curupira',320,272,.5),say('Peguei demais.',170,100,140,0,16)]},
 {bg:'dawn',alt:'O Curupira sorri: a mata dá o suficiente para todos. Chico volta levando só três frutas.',it:[a('macaco',130,272,.55),p('fruit',70,206,1),p('fruit',92,196,1),p('fruit',112,208,1),c('curupira',290,272,.55),p('heart',210,110,1.1),say('Só o que preciso!',140,50,170,0,15)]}],
'mula-fogo':[
 {bg:'nightvila',alt:'Uma mula de chama dourada no lugar da cabeça galopa pela estrada na escuridão.',it:[p('glow',130,200,1,{r:110}),c('mula',130,274,.62),p('motion',20,230,.9),p('star',60,40,1)]},
 {bg:'nightvila',alt:'As crianças da vila espiam pela janela e cochicham: será que ela é perigosa?',it:[p('glow',60,252,1,{r:60}),c('mula',60,274,.4),p('qm',300,150,1),p('qm',350,130,.8),say('Será que é perigosa?',150,60,200,70,15)]},
 {bg:'night',alt:'Pico, o ouriço, curioso demais para ter medo, chama baixinho: Para onde você vai com tanta pressa?',it:[p('glow',280,200,1,{r:100}),c('mula',280,274,.55),a('ourico',100,274,.42),say('Oi! Para onde vai?',110,110,160,-20,16),p('moon',330,50,1.3)]},
 {bg:'night',alt:'A mula diminui a chama e mostra: ela leva luz até o riacho, e uma fila de vaga-lumes segue atrás dela.',it:[p('glow',130,200,1,{r:90}),c('mula',130,274,.55),p('firefly',230,220,1),p('firefly',270,190,.9),p('firefly',310,230,1),p('firefly',350,200,.8),a('ourico',230,274,.3),say('Eu levo luz!',170,60,130,-40,16)]},
 {bg:'nightvila',alt:'No dia seguinte, as crianças acenam da janela e a mula acena de volta com uma chama alegre.',it:[p('glow',80,252,1,{r:70}),c('mula',80,274,.45),a('ourico',170,274,.3),p('heart',290,120,1),p('heart',330,96,.8),p('note',200,150,1)]}],
'lobisomem-lua':[
 {bg:'hill',alt:'Na noite de lua cheia, um uivo longo ecoa pelo vale e os bichos correm para as tocas.',it:[c('lobisomem',320,262,.34),p('awoo',150,60,1),a('ourico',70,274,.3,{flip:1}),a('raposa',130,274,.32,{flip:1}),p('sweat',90,210,.8),p('motion',10,230,.8)]},
 {bg:'hill',alt:'O lobo mora sozinho numa cabana no alto do morro, com o coração apertado, e ninguém sobe lá para saber por quê.',it:[p('house',80,258,1),c('lobisomem',260,270,.5),p('drop',250,150,.7)]},
 {bg:'hill',alt:'Rufa, a raposa curiosa, respira fundo, sobe o morro e bate na porta: toc, toc.',it:[p('house',300,262,1),a('raposa',130,274,.48),say('Toc, toc!',130,70,100,0,18),p('sweat',90,150,.8)]},
 {bg:'hill',alt:'A porta se abre e o lobo conta que uiva porque se sente sozinho.',it:[p('house',90,262,.9),c('lobisomem',260,270,.5),a('raposa',350,274,.42,{flip:1}),say('Eu me sinto sozinho.',250,50,190,0,15)]},
 {bg:'hill',alt:'Rufa chama os amigos, e todos sobem o morro com bolinhos e uma colcha grande para olhar a lua juntos.',it:[c('lobisomem',320,270,.46),a('raposa',60,274,.38),a('ourico',130,274,.28),a('urso',200,274,.4),a('coruja',270,274,.3,{flip:1}),p('jar',360,230,.4),p('heart',200,110,1)]},
 {bg:'hill',alt:'Naquela noite o lobo uivou de novo, mas parecia uma canção, e os amigos cantaram junto.',it:[c('lobisomem',200,270,.5),a('raposa',80,274,.4),a('urso',320,274,.42),a('ourico',140,274,.3),p('note',250,100,1.2),p('note',280,70,1),p('note',100,90,1)]}],
'iara-rio-limpo':[
 {bg:'lake',alt:'No fundo do rio mais bonito da floresta mora a Iara, que nada de manhã e dá bom dia aos peixinhos.',it:[c('iara',200,268,.58),p('fish',80,236,1),p('fish',330,250,.9,{c:'#FF8FB1'}),p('fish',320,200,.8),p('note',140,120,1)]},
 {bg:'lake',alt:'A Iara vê uma garrafa, um saquinho e uma latinha boiando. Os peixinhos tossem e não conseguem brincar.',it:[c('iara',110,266,.5),p('trash',190,230,1),p('fish',300,254,.9),p('sweat',320,224,1),p('ex',250,90,1)]},
 {bg:'lake',alt:'A Iara chama os amigos da margem: Pico traz uma rede e Chico pega as coisas, uma por uma.',it:[c('iara',200,268,.46),a('ourico',70,276,.4),a('macaco',340,276,.45),p('trash',250,236,.8),p('heart',200,100,.9)]},
 {bg:'lake',alt:'Quando acabam, a água está clarinha, os peixinhos fazem bolhas de alegria e a Iara canta.',it:[c('iara',200,268,.56),p('fish',80,230,1),p('fish',320,214,1,{c:'#FF8FB1'}),p('star',60,70,1.2),p('star',340,60,1),p('note',250,110,1.1),p('drop',130,170,.8)]},
 {bg:'dawn',alt:'A Iara coloca uma plaquinha na margem: cuide da água, e ela cuida de você.',it:[p('sign',200,150,1.1),c('iara',90,272,.5),a('ourico',310,276,.38),a('macaco',360,276,.4),p('heart',210,60,1)]}]
};
Object.keys(S2).forEach(function(k){SCENES[k]=S2[k];});
})();
