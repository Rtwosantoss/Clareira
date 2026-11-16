'use strict';
/* ---------- desenhos da floresta (regiões pintáveis r, detalhes fixos f, linhas l) ---------- */
function bg(c){return [
['r','rect','x="-10" y="-10" width="420" height="420" style="stroke:none"',c.sky],
['r','circle','cx="40" cy="14" r="60"',c.far],
['r','circle','cx="140" cy="-6" r="52"',c.far],
['r','circle','cx="262" cy="-4" r="54"',c.far],
['r','circle','cx="370" cy="16" r="60"',c.far],
['r','path','d="M26 -10 L48 306 L100 306 L88 -10 Z"',c.trunk],
['r','path','d="M318 -10 L312 306 L364 306 L376 -10 Z"',c.trunk],
['r','circle','cx="58" cy="76" r="40"',c.leaf],
['r','circle','cx="352" cy="84" r="38"',c.leaf],
['r','path','d="M-10 300 Q100 268 200 292 T410 284 V410 H-10 Z"',c.ground],
['r','ellipse','cx="34" cy="304" rx="48" ry="30"',c.bush],
['r','ellipse','cx="368" cy="300" rx="48" ry="30"',c.bush],
['r','path','d="M8 404 Q8 376 22 356 Q30 382 28 404 Z M28 404 Q32 372 54 356 Q52 384 46 404 Z"',c.tuft],
['r','path','d="M356 404 Q358 372 378 354 Q382 382 372 404 Z M376 404 Q384 376 402 366 Q404 388 396 404 Z"',c.tuft]
];}
function spikes(cx,cy,rx,ry,n,len){
  var d='';
  for(var i=0;i<=2*n;i++){
    var a=Math.PI+Math.PI*i/(2*n), e=(i%2)?len:0;
    d+=(i?'L':'M')+(cx+(rx+e)*Math.cos(a)).toFixed(1)+' '+(cy+(ry+e)*Math.sin(a)).toFixed(1)+' ';
  }
  return d+'Q'+cx+' '+(cy+110)+' '+(cx-rx)+' '+cy+' Z';
}
function ring(cx,cy,rx,ry,n,len){
  var d='';
  for(var i=0;i<2*n;i++){
    var a=Math.PI*2*i/(2*n)-Math.PI/2, e=(i%2)?len:0;
    d+=(i?'L':'M')+(cx+(rx+e)*Math.cos(a)).toFixed(1)+' '+(cy+(ry+e)*Math.sin(a)).toFixed(1)+' ';
  }
  return d+'Z';
}
var CHARS={
raposa:[
['f','ellipse','cx="196" cy="374" rx="120" ry="12" style="stroke:none"','rgba(40,60,20,.18)'],
['r','path','d="M238 318 C255 280 290 262 322 264 L330 290 L350 304 L336 322 L352 334 L340 354 C310 368 262 372 248 358 Z"','#E8742A'],
['r','path','d="M322 264 C350 262 376 262 382 284 C386 310 372 338 340 354 L352 334 L336 322 L350 304 L330 290 Z"','#FFF1DC'],
['r','path','d="M140 220 C96 262 84 332 108 356 C140 374 244 374 272 356 C292 324 278 260 240 220 Z"','#E8742A'],
['r','ellipse','cx="130" cy="318" rx="36" ry="46"','#F08A3E'],
['r','path','d="M160 214 Q190 204 222 214 Q238 260 226 330 Q190 352 154 330 Q142 260 160 214 Z"','#FFF1DC'],
['r','path','d="M152 318 Q172 308 192 318 L194 366 Q196 378 186 378 L164 378 Q150 378 150 366 Z"','#4B3425'],
['r','path','d="M200 318 Q220 308 240 318 L242 366 Q244 378 234 378 L212 378 Q198 378 198 366 Z"','#4B3425'],
['r','path','d="M98 130 L100 34 L176 92 Z"','#E8742A'],
['r','path','d="M282 130 L280 34 L204 92 Z"','#E8742A'],
['r','path','d="M114 112 L112 62 L158 96 Z"','#FFF1DC'],
['r','path','d="M266 112 L268 62 L222 96 Z"','#FFF1DC'],
['r','path','d="M100 34 L101 68 L126 56 Z"','#5A3A24'],
['r','path','d="M280 34 L279 68 L254 56 Z"','#5A3A24'],
['r','path','d="M92 150 C96 95 140 72 190 72 C240 72 284 95 288 150 C290 190 250 222 190 236 C130 222 90 190 92 150 Z"','#E8742A'],
['r','path','d="M92 158 L80 170 L96 172 L86 186 L110 190 L108 204 L134 206 C150 226 170 236 190 240 C210 236 230 226 246 206 L272 204 L270 190 L294 186 L284 172 L300 170 L288 158 C270 178 236 196 190 198 C144 196 110 178 92 158 Z"','#FFF1DC'],
['f','ellipse','cx="190" cy="204" rx="14" ry="10"','#2A1A12'],
['f','circle','cx="186" cy="200" r="3" style="stroke:none"','#FFFFFF'],
['l','path','d="M190 214 V222 M190 222 Q176 234 160 224 M190 222 Q204 234 220 224"',''],
['f','ellipse','cx="150" cy="152" rx="19" ry="21"','#FFFFFF'],
['f','ellipse','cx="230" cy="152" rx="19" ry="21"','#FFFFFF'],
['r','circle','cx="151" cy="154" r="15"','#86B33F'],
['r','circle','cx="229" cy="154" r="15"','#86B33F'],
['f','ellipse','cx="151" cy="154" rx="8" ry="11" style="stroke:none"','#1F140E'],
['f','ellipse','cx="229" cy="154" rx="8" ry="11" style="stroke:none"','#1F140E'],
['f','circle','cx="156" cy="147" r="4" style="stroke:none"','#FFFFFF'],
['f','circle','cx="234" cy="147" r="4" style="stroke:none"','#FFFFFF'],
['l','path','d="M126 122 Q150 106 174 120 M206 120 Q230 106 254 122"',''],
['l','path','d="M168 258 l8 12 l8 -12 l8 12 l8 -12 l8 12 M172 300 l8 10 l8 -10 l8 10 l8 -10" style="stroke-width:2.5"','']
],
urso:[
['f','ellipse','cx="200" cy="376" rx="130" ry="11" style="stroke:none"','rgba(40,60,20,.18)'],
['r','ellipse','cx="200" cy="292" rx="98" ry="80"','#9A5526'],
['r','ellipse','cx="200" cy="304" rx="52" ry="56"','#C98B54'],
['r','ellipse','cx="100" cy="356" rx="36" ry="18"','#9A5526'],
['r','ellipse','cx="300" cy="356" rx="36" ry="18"','#9A5526'],
['l','path','d="M82 362 v-8 M98 366 v-10 M114 362 v-8 M286 362 v-8 M302 366 v-10 M318 362 v-8" style="stroke-width:2.5"',''],
['r','ellipse','cx="146" cy="314" rx="28" ry="52" transform="rotate(8 146 314)"','#9A5526'],
['r','ellipse','cx="254" cy="314" rx="28" ry="52" transform="rotate(-8 254 314)"','#9A5526'],
['l','path','d="M130 352 v-8 M146 358 v-10 M162 352 v-8 M238 352 v-8 M254 358 v-10 M270 352 v-8" style="stroke-width:2.5"',''],
['r','circle','cx="126" cy="92" r="32"','#9A5526'],
['r','circle','cx="274" cy="92" r="32"','#9A5526'],
['r','circle','cx="126" cy="94" r="17"','#D9915A'],
['r','circle','cx="274" cy="94" r="17"','#D9915A'],
['r','circle','cx="200" cy="150" r="86"','#9A5526'],
['f','path','d="M184 68 q4 -16 14 -14 q-2 8 4 14 q8 -10 18 -6 q-8 4 -10 12 Z"','#9A5526'],
['r','ellipse','cx="200" cy="184" rx="46" ry="38"','#E1A75F'],
['r','circle','cx="124" cy="176" r="12"','#E58E6D'],
['r','circle','cx="276" cy="176" r="12"','#E58E6D'],
['f','path','d="M178 194 Q200 208 222 194 Q220 222 200 222 Q180 222 178 194 Z"','#5A2A22'],
['r','ellipse','cx="200" cy="212" rx="12" ry="7"','#EE7F86'],
['f','ellipse','cx="200" cy="166" rx="17" ry="12"','#4A2A1A'],
['f','ellipse','cx="195" cy="162" rx="5" ry="3" style="stroke:none"','#8A5A44'],
['l','path','d="M200 178 V194"',''],
['f','ellipse','cx="160" cy="128" rx="19" ry="22"','#FFFFFF'],
['f','ellipse','cx="240" cy="128" rx="19" ry="22"','#FFFFFF'],
['r','circle','cx="161" cy="130" r="14"','#6B3A1A'],
['r','circle','cx="239" cy="130" r="14"','#6B3A1A'],
['f','circle','cx="161" cy="130" r="8" style="stroke:none"','#24120A'],
['f','circle','cx="239" cy="130" r="8" style="stroke:none"','#24120A'],
['f','circle','cx="165" cy="123" r="4" style="stroke:none"','#FFFFFF'],
['f','circle','cx="243" cy="123" r="4" style="stroke:none"','#FFFFFF'],
['l','path','d="M138 98 Q158 88 178 98 M222 98 Q242 88 262 98"','']
],
coruja:[
['r','path','d="M96 118 C74 96 70 66 84 46 C110 52 138 68 154 92 Z"','#8A4E24'],
['r','path','d="M304 118 C326 96 330 66 316 46 C290 52 262 68 246 92 Z"','#8A4E24'],
['r','path','d="M200 62 C290 62 340 120 340 190 C340 240 322 290 296 322 Q200 346 104 322 C78 290 60 240 60 190 C60 120 110 62 200 62 Z"','#A5622C'],
['r','path','d="M200 196 C250 196 284 236 280 290 C276 316 240 322 200 322 C160 322 124 316 120 290 C116 236 150 196 200 196 Z"','#F5E2B8'],
['l','path','d="M171 236 q9 11 18 0 M211 236 q9 11 18 0 M151 270 q9 11 18 0 M191 270 q9 11 18 0 M231 270 q9 11 18 0 M171 302 q9 11 18 0 M211 302 q9 11 18 0" style="stroke-width:2.5"',''],
['r','path','d="M84 196 C56 244 66 306 108 344 C140 322 148 262 132 212 Z"','#7E4420'],
['r','path','d="M316 196 C344 244 334 306 292 344 C260 322 252 262 268 212 Z"','#7E4420'],
['l','path','d="M92 262 q10 14 22 0 M100 298 q10 14 22 0 M308 262 q-10 14 -22 0 M300 298 q-10 14 -22 0" style="stroke-width:2.5"',''],
['r','circle','cx="150" cy="150" r="58"','#F5E2B8'],
['r','circle','cx="250" cy="150" r="58"','#F5E2B8'],
['r','path','d="M200 92 C188 112 186 134 200 156 C214 134 212 112 200 92 Z"','#7E4420'],
['r','circle','cx="150" cy="152" r="40"','#F6B82E'],
['r','circle','cx="250" cy="152" r="40"','#F6B82E'],
['f','circle','cx="150" cy="152" r="28" style="stroke:none"','#1F140E'],
['f','circle','cx="250" cy="152" r="28" style="stroke:none"','#1F140E'],
['f','circle','cx="162" cy="140" r="7" style="stroke:none"','#FFFFFF'],
['f','circle','cx="262" cy="140" r="7" style="stroke:none"','#FFFFFF'],
['r','path','d="M200 168 C216 170 222 186 200 206 C178 186 184 170 200 168 Z"','#F28C28'],
['r','ellipse','cx="162" cy="342" rx="28" ry="11"','#F28C28'],
['r','ellipse','cx="238" cy="342" rx="28" ry="11"','#F28C28'],
['l','path','d="M146 346 l-2 10 M162 350 v10 M178 346 l2 10 M222 346 l-2 10 M238 350 v10 M254 346 l2 10" style="stroke-width:3"','']
],
ourico:[
['f','ellipse','cx="200" cy="392" rx="112" ry="10" style="stroke:none"','rgba(40,60,20,.18)'],
['r','path','d="'+ring(200,205,132,128,16,22)+'"','#8A5530'],
['f','path','d="M162 98 l12 6 l-6 14 Z" style="stroke:none"','#6B3F22'],
['f','path','d="M198 74 l12 8 l-8 14 Z" style="stroke:none"','#6B3F22'],
['f','path','d="M238 100 l-4 14 l-12 -8 Z" style="stroke:none"','#6B3F22'],
['r','path','d="M148 296 C138 336 140 378 164 388 L236 388 C260 378 262 336 252 296 Z"','#F6CFA0'],
['l','path','d="M200 352 V388" style="stroke-width:2.5"',''],
['r','ellipse','cx="168" cy="390" rx="24" ry="11"','#EC8A45'],
['r','ellipse','cx="232" cy="390" rx="24" ry="11"','#EC8A45'],
['l','path','d="M156 394 v-8 M168 396 v-9 M180 394 v-8 M220 394 v-8 M232 396 v-9 M244 394 v-8" style="stroke-width:2.5"',''],
['r','path','d="M112 178 C100 128 126 104 152 120 C170 132 176 152 174 172 Z"','#F6CFA0'],
['r','path','d="M124 168 C118 138 134 122 148 130 C160 138 162 152 160 164 Z"','#F0A064'],
['r','path','d="M288 178 C300 128 274 104 248 120 C230 132 224 152 226 172 Z"','#F6CFA0'],
['r','path','d="M276 168 C282 138 266 122 252 130 C240 138 238 152 240 164 Z"','#F0A064'],
['r','ellipse','cx="200" cy="215" rx="104" ry="90"','#F6CFA0'],
['r','path','d="M108 196 C124 132 276 132 292 196 L276 180 L262 202 L246 174 L230 198 L212 164 L196 196 L178 164 L164 198 L148 174 L136 202 L122 180 Z"','#F6CFA0'],
['r','circle','cx="140" cy="262" r="14"','#F29A9A'],
['r','circle','cx="260" cy="262" r="14"','#F29A9A'],
['f','ellipse','cx="160" cy="222" rx="24" ry="26"','#FFFFFF'],
['f','ellipse','cx="240" cy="222" rx="24" ry="26"','#FFFFFF'],
['r','circle','cx="161" cy="224" r="18"','#B8642E'],
['r','circle','cx="239" cy="224" r="18"','#B8642E'],
['f','circle','cx="161" cy="224" r="11" style="stroke:none"','#1F140E'],
['f','circle','cx="239" cy="224" r="11" style="stroke:none"','#1F140E'],
['f','circle','cx="167" cy="215" r="5" style="stroke:none"','#FFFFFF'],
['f','circle','cx="245" cy="215" r="5" style="stroke:none"','#FFFFFF'],
['f','ellipse','cx="200" cy="248" rx="14" ry="10"','#2A1A12'],
['f','ellipse','cx="196" cy="244" rx="5" ry="2.5" style="stroke:none"','#FFFFFF'],
['l','path','d="M200 258 V266 M178 268 Q200 288 222 268"','']
]
};
var EXTRA={
raposa:[],
urso:[
['r','circle','cx="58" cy="352" r="10"','#F27A9B'],
['r','circle','cx="344" cy="356" r="10"','#F4B93B']
],
coruja:[
['r','path','d="M64 358 C64 340 104 332 150 334 L260 334 C312 330 346 342 344 360 C342 374 300 384 200 384 C110 384 66 376 64 358 Z"','#A9AFB3'],
['l','path','d="M110 362 l34 6 M262 360 l40 -6" style="stroke-width:2.5"','']
],
ourico:[
['r','circle','cx="60" cy="356" r="10"','#F27A9B'],
['r','circle','cx="346" cy="352" r="10"','#F4B93B']
]
};
var ANIMALS={
raposa:{name:'Rufa, a raposa',free:true,p:bg({sky:'#CFE6BF',far:'#9ACB84',leaf:'#7DB86A',trunk:'#8B7B4B',ground:'#8FC46E',bush:'#6FAE5A',tuft:'#5E9E4A'}).concat(EXTRA.raposa,CHARS.raposa)},
urso:{name:'Bento, o urso',free:false,p:bg({sky:'#DDF0E6',far:'#A8D8A0',leaf:'#86C48A',trunk:'#9A6B45',ground:'#9ACF6E',bush:'#76B85C',tuft:'#5FA84C'}).concat(EXTRA.urso,CHARS.urso)},
coruja:{name:'Lua, a coruja',free:false,p:bg({sky:'#CFE8A8',far:'#8FCB6B',leaf:'#6BB35A',trunk:'#7A4A2A',ground:'#7FBF5C',bush:'#5FA84C',tuft:'#4E9A3E'}).concat(EXTRA.coruja,CHARS.coruja)},
arara:{name:'Ari, a arara-azul',free:false,p:[]},
macaco:{name:'Chico, o macaco',free:false,p:[]},
curupira:{name:'Curupira, o protetor da mata',free:false,p:[]},
boto:{name:'Boto, o amigo do rio',free:false,p:[]},
saci:{name:'Saci, o travesso do redemoinho',free:false,p:[]},
mula:{name:'Mula de fogo',free:false,p:[]},
iara:{name:'Iara, a moça do rio',free:false,p:[]},
lobisomem:{name:'Lobisomem',free:false,p:[]},
ourico:{name:'Pico, o ouriço',free:false,p:bg({sky:'#F4E2B8',far:'#E8B060',leaf:'#D98B3A',trunk:'#7A4A2A',ground:'#A5C46A',bush:'#8DAF55',tuft:'#6F9A40'}).concat(EXTRA.ourico,CHARS.ourico)}
};
var KEYS=['raposa','urso','coruja','ourico','arara','macaco'];

var PHOTOS={raposa:'img/fotos/raposa.jpg',coruja:'img/fotos/coruja.jpg',urso:'img/fotos/urso.jpg',ourico:'img/fotos/ourico.jpg'};
var PHOTOPOS={raposa:'50% 22%',coruja:'50% 30%',urso:'50% 38%',ourico:'50% 42%'};
var PHOTOFIT={};
function art(key,o){
  o=o||{}; var A=ANIMALS[key], fills=o.fills||{};
  if(!A){var F=(typeof FOLK!=='undefined'&&FOLK[key])||{e:'✨',c1:'#E8F5D8',c2:'#B8DD9A'};return '<div class="folkcv" style="background:linear-gradient(160deg,'+F.c1+','+F.c2+')" aria-hidden="true"><span>'+F.e+'</span></div>';}
  if(!A.p||!A.p.length)if(key==='curupira'||key==='boto'||key==='saci'||key==='mula'||key==='iara'||key==='lobisomem')return '<img src="'+CUT[key]+'" alt="" aria-hidden="true" draggable="false" style="object-fit:cover">';
  return '<img src="'+CUT[key]+'" alt="" aria-hidden="true" draggable="false" style="object-fit:contain;padding:8%;background:var(--sky)">';
  if(o.thumb&&!o.paint&&PHOTOS[key])return '<img src="'+PHOTOS[key]+'" alt="" aria-hidden="true" draggable="false" style="object-fit:'+(PHOTOFIT[key]||'cover')+';object-position:'+PHOTOPOS[key]+'">';
  var head=o.thumb
    ?'<svg class="art thumb" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'
    :'<svg class="art" id="'+(o.id||'')+'" viewBox="0 0 400 400" role="img" aria-label="Desenho: '+A.name+'" xmlns="http://www.w3.org/2000/svg">';
  var s=head;
  A.p.forEach(function(p,i){
    var k=p[0],tag=p[1],at=p[2],col=p[3];
    if(k==='r'){ var f=o.paint?(fills[i]||'#FFFFFF'):col; s+='<'+tag+' '+at+' class="reg" data-i="'+i+'" fill="'+f+'"/>'; }
    else if(k==='f'){ s+='<'+tag+' '+at+' class="fx" fill="'+col+'"/>'; }
    else { s+='<'+tag+' '+at+' class="ln"/>'; }
  });
  return s+'</svg>';
}
/* desenhos extras para pintar (sem personagem): nome, se é só para assinantes */
var PEXTRA={};
var PW={curupira:'folclore',boto:'folclore',saci:'folclore',mula:'folclore',iara:'folclore',lobisomem:'folclore'};
var PKEYS=KEYS.concat(['curupira','boto','saci','mula','iara','lobisomem']);
function pkeys(){return PKEYS.filter(function(k){return (PW[k]||'floresta')===S.world;});}
function pinfo(k){return ANIMALS[k]||PEXTRA[k];}
