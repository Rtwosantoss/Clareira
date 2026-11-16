'use strict';
/* ---------- ilustrações das histórias ---------- */
var CUT={"macaco": "img/personagens/macaco.webp", "curupira": "img/personagens/curupira.webp", "boto": "img/personagens/boto.webp", "saci": "img/personagens/saci.webp", "mula": "img/personagens/mula.webp", "iara": "img/personagens/iara.webp", "lobisomem": "img/personagens/lobisomem.webp", "arara": "img/personagens/arara.webp", "raposa": "img/personagens/raposa.webp", "urso": "img/personagens/urso.webp", "coruja": "img/personagens/coruja.webp", "ourico": "img/personagens/ourico.webp", "raposa_sil": "img/personagens/raposa_sil.webp"};
var CUTD={raposa:[284,440],urso:[312,440],coruja:[311,440],ourico:[324,360],arara:[423,440],macaco:[322,440],curupira:[223,440],boto:[440,440],saci:[440,440],mula:[640,907],iara:[640,640],lobisomem:[640,640]};
var CUTAX={raposa:.42,urso:.5,coruja:.5,ourico:.5,arara:.5,macaco:.5,curupira:.5,boto:.5,saci:.5,mula:.5,iara:.5,lobisomem:.5};
var HGT={raposa:344,urso:318,coruja:306,ourico:337,arara:300,macaco:332,curupira:340,boto:340,saci:340,mula:340,iara:340,lobisomem:340};
var EYES={
  raposa:{l:[105,132],r:[171,136],w:16,h:17,col:'#DE8444',sw:8},
  urso:{l:[110,105],r:[203,105],w:16,h:19,col:'#B8581F',sw:8},
  coruja:{l:[100,135],r:[228,135],w:50,h:50,col:'#F5E4B4',sw:9},
  ourico:{l:[117,164],r:[205,164],w:18,h:24,col:'#F8CE94',sw:8}
};
var T0=' font-family="Baloo 2, Nunito, sans-serif" font-weight="800" ';
var BLANKET='<path d="M-14 262 Q140 236 300 262 L308 460 L-14 460 Z" fill="#4F8FD1" style="stroke:#3A2216;stroke-width:7;stroke-linejoin:round"/><path d="M-8 320 Q140 296 300 320 M-8 380 Q140 358 304 382" fill="none" style="stroke:#FFFFFF;stroke-width:12;opacity:.55"/>';

function SG(x,y,s,inner,rot){
  return '<g transform="translate('+x+' '+y+')'+(rot?' rotate('+rot+')':'')+' scale('+s+')">'+inner+'</g>';
}
function moodSVG(key,m){
  var E=EYES[key]; if(!E&&m&&CUTD[key]){var cx=CUTD[key][0]*.5,hy=36;
    if(m==='sleep')return '<text'+T0+'font-size="64" x="'+(cx+10)+'" y="'+hy+'" fill="#7FA6E8" style="stroke:#3A2216;stroke-width:3;paint-order:stroke">z</text><text'+T0+'font-size="44" x="'+(cx+66)+'" y="'+(hy-26)+'" fill="#7FA6E8" style="stroke:#3A2216;stroke-width:3;paint-order:stroke">z</text>';
    if(m==='sad')return '<path d="M'+cx+' '+(hy-26)+' C'+(cx+30)+' '+(hy+14)+' '+(cx+30)+' '+(hy+38)+' '+cx+' '+(hy+38)+' C'+(cx-30)+' '+(hy+38)+' '+(cx-30)+' '+(hy+14)+' '+cx+' '+(hy-26)+' Z" fill="#BFE6FA" style="stroke:#3A2216;stroke-width:5"/>';
    return '<path d="M'+(cx-34)+' '+(hy-20)+' l24 18 M'+(cx+34)+' '+(hy-20)+' l-24 18" fill="none" style="stroke:#D9473B;stroke-width:12;stroke-linecap:round"/>';}
  if(!E||!m) return '';
  var o='';
  [[E.l,0],[E.r,1]].forEach(function(e){
    var x=e[0][0], y=e[0][1], right=e[1];
    if(m==='sleep'){
      o+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+(E.w+3)+'" ry="'+(E.h+3)+'" fill="'+E.col+'" style="stroke:none"/>'+
         '<path d="M'+(x-E.w*0.8)+' '+y+' Q'+x+' '+(y+E.h*0.7)+' '+(x+E.w*0.8)+' '+y+'" fill="none" style="stroke:#3A2216;stroke-width:'+E.sw+';stroke-linecap:round"/>';
    } else {
      var b=y-E.h-8, oy=(m==='angry')?-10:5, iy=(m==='angry')?8:-10;
      var y1=b+(right?iy:oy), y2=b+(right?oy:iy);
      o+='<path d="M'+(x-E.w)+' '+y1+' L'+(x+E.w)+' '+y2+'" fill="none" style="stroke:#3A2216;stroke-width:'+(E.sw+1)+';stroke-linecap:round"/>';
    }
  });
  return o;
}
function charG(key,x,y,s,o){
  o=o||{};
  var d=CUTD[key], k=HGT[key]*s/d[1], W=d[0]*k, H=d[1]*k, ax=CUTAX[key]*W;
  var src=o.sil?CUT[key+'_sil']:CUT[key];
  var inner='<image href="'+src+'" x="0" y="0" width="'+d[0]+'" height="'+d[1]+'"/>';
  if(!o.sil){ inner+=moodSVG(key,o.mood); if(o.blanket) inner+=BLANKET; }
  var t=o.flip
    ? 'translate('+(x+ax)+' '+(y-H)+') scale('+(-k)+' '+k+')'
    : 'translate('+(x-ax)+' '+(y-H)+') scale('+k+')';
  return '<g transform="'+t+'">'+inner+'</g>';
}

function prop(n,x,y,s,o){
  o=o||{}; s=s||1; var i='',w,h,tx;
  switch(n){
  case 'moon': i='<path class="sx" d="M8 -26 A26 26 0 1 0 8 26 A40 40 0 0 1 8 -26 Z" fill="#FFF3B0"/>'; break;
  case 'star': i='<path class="sx" style="stroke-width:1.5" d="M0 -9 L2.6 -2.8 L9 -2.8 L3.8 1.4 L5.8 8 L0 4 L-5.8 8 L-3.8 1.4 L-9 -2.8 L-2.6 -2.8 Z" fill="#FFF3B0"/>'; break;
  case 'cloud': i='<path class="sx" d="M-34 10 Q-44 -6 -26 -8 Q-22 -26 -2 -20 Q14 -32 28 -14 Q46 -12 40 10 Z" fill="#FFFFFF"/>'; break;
  case 'firefly': i='<circle r="32" fill="#FFF176" opacity=".28"/><circle r="18" fill="#FFF176" opacity=".5"/><ellipse cx="-4" cy="-9" rx="8" ry="4" fill="#DDF3FF" opacity=".95" transform="rotate(-25 -4 -9)" class="sx" style="stroke-width:1.5"/><ellipse rx="8" ry="6" fill="#FFD83B" class="sx"/><ellipse cx="-3" cy="0" rx="3" ry="4" fill="#5A3A24" style="stroke:none"/>'; break;
  case 'heart': i='<path class="sx" d="M0 9 C-15 -2 -13 -15 -5 -14 C-2 -14 0 -11 0 -9 C0 -11 2 -14 5 -14 C13 -15 15 -2 0 9 Z" fill="#E86A8A"/>'; break;
  case 'note': i='<path class="sx" fill="none" d="M-3 8 L-3 -10 L9 -13 L9 5"/><ellipse cx="-7" cy="9" rx="5" ry="4" fill="#3A2216" style="stroke:none"/><ellipse cx="5" cy="6" rx="5" ry="4" fill="#3A2216" style="stroke:none"/>'; break;
  case 'drop': i='<path class="sx" d="M0 -10 C8 2 8 10 0 10 C-8 10 -8 2 0 -10 Z" fill="#7CC4F0"/>'; break;
  case 'sweat': i='<path class="sx" style="stroke-width:2" d="M0 -10 C8 2 8 10 0 10 C-8 10 -8 2 0 -10 Z" fill="#BFE6FA"/>'; break;
  case 'zzz': i='<text'+T0+'font-size="26" x="0" y="0" fill="#FFFFFF" class="tx">z</text><text'+T0+'font-size="20" x="22" y="-24" fill="#FFFFFF" class="tx">z</text><text'+T0+'font-size="15" x="40" y="-44" fill="#FFFFFF" class="tx">z</text>'; break;
  case 'qm': i='<text'+T0+'font-size="40" text-anchor="middle" fill="#FFC93C" class="tx">?</text>'; break;
  case 'ex': i='<text'+T0+'font-size="44" text-anchor="middle" fill="#FFC93C" class="tx">!</text>'; break;
  case 'puddle': i='<ellipse rx="62" ry="13" fill="#7CC4F0" class="sx"/><path d="M-34 0 q9 -5 18 0 M10 2 q9 -5 18 0" fill="none" style="stroke:#FFFFFF;stroke-width:3;stroke-linecap:round"/>'; break;
  case 'stone': i='<path class="sx" d="M-36 0 Q-42 -24 -12 -28 Q20 -34 36 -12 Q44 0 32 0 Z" fill="#A9AFB3"/><path d="M-18 -16 q10 -6 20 -4" fill="none" style="stroke:#8B9196;stroke-width:3;stroke-linecap:round"/>'; break;
  case 'cone': i='<g transform="rotate(20)"><ellipse rx="10" ry="14" fill="#8A5A33" class="sx"/><path d="M-6 -6 l12 8 M-8 2 l14 8 M-4 -10 l12 6" fill="none" style="stroke:#5E3B1F;stroke-width:2;stroke-linecap:round"/></g>'; break;
  case 'flower': i='<path d="M0 0 V34" fill="none" style="stroke:#4E9A5B;stroke-width:4;stroke-linecap:round"/>'+[0,72,144,216,288].map(function(a){return '<circle cx="0" cy="-9" r="7" fill="#F27A9B" class="sx" style="stroke-width:2" transform="rotate('+a+')"/>';}).join('')+'<circle r="5" fill="#FFC93C" class="sx" style="stroke-width:2"/>'; break;
  case 'candle': i='<rect x="-6" y="0" width="12" height="30" rx="3" fill="#FFF1DC" class="sx"/><path class="sx" style="stroke-width:2" d="M0 -16 C7 -8 6 -2 0 0 C-6 -2 -7 -8 0 -16 Z" fill="#FF9F2E"/>'; break;
  case 'jar': i='<rect x="-22" y="-26" width="44" height="46" rx="10" fill="#F4B93B" class="sx"/><rect x="-26" y="-38" width="52" height="14" rx="6" fill="#C2417A" class="sx"/><rect x="-14" y="-12" width="28" height="19" rx="4" fill="#FFF1DC" class="sx" style="stroke-width:2"/><path d="M-6 -3 h12" style="stroke:#C98B2E;stroke-width:3;stroke-linecap:round"/>'; break;
  case 'leaf': i='<path class="sx" d="M-36 0 Q-30 -22 0 -22 Q30 -22 36 0 Q30 14 0 14 Q-30 14 -36 0 Z" fill="#6FB65A"/><path d="M-30 -2 H30" fill="none" style="stroke:#4E9A5B;stroke-width:2.5"/>'+(o.honey?'<ellipse cx="0" cy="-8" rx="14" ry="7" fill="#F4B93B" class="sx" style="stroke-width:2"/>':''); break;
  case 'ants': i='<ellipse cx="0" cy="0" rx="4" ry="3" fill="#3A2216" style="stroke:none"/><ellipse cx="6" cy="0" rx="3" ry="2.5" fill="#3A2216" style="stroke:none"/><ellipse cx="11" cy="0" rx="4" ry="3" fill="#3A2216" style="stroke:none"/>'; break;
  case 'hollow': i='<path class="sx" d="M-56 90 L-44 -70 Q0 -92 44 -70 L56 90 Z" fill="#8A5A33"/><ellipse cx="0" cy="14" rx="26" ry="38" fill="#2B1D12" style="stroke:#3A2216;stroke-width:3"/>'; break;
  case 'log': i='<rect x="-52" y="-16" width="104" height="32" rx="14" fill="#8A5A33" class="sx"/><ellipse cx="-52" cy="0" rx="9" ry="16" fill="#C99A6B" class="sx"/><path d="M-30 -6 h30 M-10 6 h34" fill="none" style="stroke:#5E3B1F;stroke-width:2.5;stroke-linecap:round"/>'; break;
  case 'lizard': i='<path class="sx" d="M-24 0 Q-12 -10 4 -4 Q16 -8 24 -2 Q36 -10 40 -2 Q30 4 22 4 Q8 8 -6 6 Q-18 8 -24 0 Z" fill="#7BC063"/><circle cx="-18" cy="-2" r="1.8" fill="#3A2216" style="stroke:none"/>'; break;
  case 'flake': i='<path d="M0 -8 V8 M-8 0 H8 M-6 -6 L6 6 M6 -6 L-6 6" fill="none" style="stroke:#FFFFFF;stroke-width:3;stroke-linecap:round"/>'; break;
  case 'steam': i='<circle cx="0" cy="0" r="7" fill="#FFFFFF" class="sx" style="stroke-width:2"/><circle cx="12" cy="-9" r="5" fill="#FFFFFF" class="sx" style="stroke-width:2"/><circle cx="20" cy="-20" r="3.5" fill="#FFFFFF" class="sx" style="stroke-width:2"/>'; break;
  case 'rumble': i='<path d="M-24 0 q6 -9 12 0 t12 0 t12 0 M-18 14 q6 -9 12 0 t12 0" fill="none" style="stroke:#3A2216;stroke-width:3;stroke-linecap:round"/>'; break;
  case 'motion': i='<path d="M0 0 h34 M10 16 h30 M0 32 h34" fill="none" style="stroke:#FFFFFF;stroke-width:5;stroke-linecap:round;opacity:.85"/>'; break;
  case 'puff': i='<circle r="9" fill="#FFFFFF" class="sx" style="stroke-width:2"/><circle cx="16" cy="-4" r="6" fill="#FFFFFF" class="sx" style="stroke-width:2"/><circle cx="28" cy="-6" r="4" fill="#FFFFFF" class="sx" style="stroke-width:2"/>'; break;
  case 'trail': i='<path d="'+(o.d||'M0 0 Q40 -20 80 0')+'" fill="none" style="stroke:#3A2216;stroke-width:3;stroke-dasharray:2 9;stroke-linecap:round"/>'; break;
  case 'bulb': i='<circle r="14" fill="#FFE066" class="sx"/><rect x="-6" y="12" width="12" height="9" rx="2" fill="#B9B9B9" class="sx" style="stroke-width:2"/><path d="M-22 -22 l-7 -7 M22 -22 l7 -7 M0 -30 v-9" fill="none" style="stroke:#F29A1F;stroke-width:3;stroke-linecap:round"/>'; break;
  case 'burrow': i='<path class="sx" d="M-90 0 Q-92 -150 0 -152 Q92 -150 90 0 Z" fill="#6B4A33"/><path d="M-70 0 Q-72 -122 0 -124 Q72 -122 70 0 Z" fill="#2B1D12" style="stroke:none"/>'; break;
  case 'bananas': i=[-16,0,16].map(function(a){return '<path class="sx" transform="rotate('+a+')" d="M-6 0 Q-14 26 6 46 Q-3 22 6 0 Z" fill="'+(o.green?'#9CCB5A':'#F6CF3D')+'"/>';}).join('')+'<rect x="-9" y="-8" width="18" height="10" rx="4" fill="#6B8E3A" class="sx"/>'; break;
  case 'branch': i='<path class="sx" d="M-20 0 Q100 -10 220 -2 T420 -8 V34 H-20 Z" fill="#7A4E2D"/><path d="M40 -6 q-14 -16 -34 -12 q8 14 34 12 Z M330 -8 q14 -16 34 -12 q-8 14 -34 12 Z" fill="#6FB65A" class="sx" style="stroke-width:2"/>'; break;
  case 'win': i='<path class="sx" d="M-44 70 L-44 -10 Q-44 -64 0 -64 Q44 -64 44 -10 L44 70 Z" fill="#26325E"/><path class="sx" style="stroke-width:1.5" d="M14 -34 l3 8 h9 l-7 5 l3 9 l-8 -5 l-8 5 l3 -9 l-7 -5 h9 Z" fill="#FFF3B0"/>'; break;
  case 'xmark': i='<path d="M-10 -10 L10 10 M10 -10 L-10 10" fill="none" style="stroke:#D9473B;stroke-width:6;stroke-linecap:round"/>'; break;
  case 'stick': i='<path d="M0 0 L34 -30" fill="none" style="stroke:#7A4E2D;stroke-width:6;stroke-linecap:round"/>'; break;
  case 'dirt': i='<path class="sx" style="stroke-width:2" d="M-110 0 Q-100 -34 -40 -30 Q30 -40 90 -26 Q120 -8 100 6 Q20 18 -110 0 Z" fill="#8A6544"/>'; break;
  case 'map': i='<rect x="-60" y="-45" width="120" height="90" rx="6" fill="#F3E3B8" class="sx"/><path d="M-60 12 q20 -16 40 0 t40 0 t40 0" fill="none" style="stroke:#6FB4DB;stroke-width:6"/><rect x="-46" y="-24" width="6" height="14" fill="#8A5A33" style="stroke:none"/><circle cx="-43" cy="-30" r="12" fill="#6FB65A" style="stroke:#3A2216;stroke-width:2"/><path d="M20 -18 q8 -12 18 -2 l2 10 h-22 Z" fill="#A9AFB3" style="stroke:#3A2216;stroke-width:2"/><path d="M-30 26 l10 10 M-20 26 l-10 10 M0 -4 l8 8 M8 -4 l-8 8 M34 26 l8 8 M42 26 l-8 8" fill="none" style="stroke:#D9473B;stroke-width:4;stroke-linecap:round"/>'; break;
  case 'rain': w=o.w||400; h=o.h||280; i=''; for(var k=0;k<70;k++){i+='<path d="M'+((k*67)%w)+' '+((k*131)%h)+' l-4 12" style="stroke:#9CC9E8;stroke-width:3;stroke-linecap:round;opacity:.85"/>';} break;
  case 'rainbow': i=['#E5483D','#F29B4B','#F4D03F','#6CC28A','#4DA6D6','#8E5BC0'].map(function(c,k){var r=(o.r||130)-k*11;return '<path d="M'+(-r)+' 0 A'+r+' '+r+' 0 0 1 '+r+' 0" fill="none" style="stroke:'+c+';stroke-width:11"/>';}).join(''); break;
  case 'hut':
    i='<path d="M-74 0 L0 -96 L74 0" fill="none" style="stroke:#7A4E2D;stroke-width:8;stroke-linecap:round;stroke-linejoin:round"/><path d="M-26 0 L0 -34 L26 0 Z" fill="#2B1D12" style="stroke:none"/>';
    [[-56,-24,-52],[-37,-48,-52],[-18,-72,-52],[56,-24,52],[37,-48,52],[18,-72,52]].forEach(function(l){i+='<g transform="translate('+l[0]+' '+l[1]+') rotate('+l[2]+')">'+prop('leaf',0,0,.62)+'</g>';});
    break;
  case 'berry': i='<circle r="8" fill="#D6336C" class="sx" style="stroke-width:2"/><circle cx="-3" cy="-2" r="1.3" fill="#FFB3C8" style="stroke:none"/><circle cx="3" cy="2" r="1.3" fill="#FFB3C8" style="stroke:none"/><path d="M-4 -8 l4 3 l4 -3" fill="none" style="stroke:#4E9A5B;stroke-width:2.5;stroke-linecap:round"/>'; break;
  case 'basket':
    i='<path d="M-40 -46 Q0 -94 40 -46" fill="none" style="stroke:#8A5A33;stroke-width:6;stroke-linecap:round"/>';
    if(o.n) i+=[[-26,-46],[-12,-50],[2,-48],[16,-50],[28,-46],[-18,-58],[-4,-62],[10,-60],[22,-57],[4,-72],[-10,-70],[16,-70]].slice(0,o.n).map(function(b){return prop('berry',b[0],b[1],.95);}).join('');
    i+='<path class="sx" d="M-46 -44 H46 L36 0 H-36 Z" fill="#C99A5B"/><path d="M-42 -30 H42 M-39 -16 H39 M-22 -44 L-18 0 M0 -44 V0 M22 -44 L18 0" fill="none" style="stroke:#8A5A33;stroke-width:2.5"/>';
    if(o.mark) i+='<g transform="translate(30 -42)"><ellipse rx="6" ry="5" fill="#F27A9B"/><circle cx="-7" cy="-7" r="2.6" fill="#F27A9B"/><circle cx="0" cy="-10" r="2.6" fill="#F27A9B"/><circle cx="7" cy="-7" r="2.6" fill="#F27A9B"/></g>';
    break;
  case 'say':
    w=o.w||80; h=o.h||36; tx=(o.tx===undefined)?-10:o.tx;
    i='<rect class="sx" x="'+(-w/2)+'" y="'+(-h/2)+'" width="'+w+'" height="'+h+'" rx="15" fill="#FFFFFF"/>'+
      '<path class="sx" d="M'+(tx-9)+' '+(h/2-2)+' L'+tx+' '+(h/2+16)+' L'+(tx+9)+' '+(h/2-2)+' Z" fill="#FFFFFF"/>'+
      '<rect x="'+(tx-8)+'" y="'+(h/2-3)+'" width="16" height="5" fill="#FFFFFF" style="stroke:none"/>'+
      (o.in||('<text'+T0+'font-size="'+(o.fs||19)+'" x="0" y="'+((o.fs||19)*0.35)+'" text-anchor="middle" fill="#3A2216">'+esc(o.t||'')+'</text>'));
    break;
  case 'think':
    w=o.w||150; h=o.h||90;
    i='<ellipse rx="'+(w/2)+'" ry="'+(h/2)+'" fill="#FFFFFF" class="sx"/><circle cx="'+(-w/2+14)+'" cy="'+(h/2+10)+'" r="8" fill="#FFFFFF" class="sx"/><circle cx="'+(-w/2)+'" cy="'+(h/2+26)+'" r="5" fill="#FFFFFF" class="sx"/>'+(o.in||'');
    break;
  }
  return SG(x,y,s,i);
}

var BGS={
  night:function(){
    var s='<rect width="400" height="300" fill="#1E2A55"/>';
    [[40,40],[110,90],[190,30],[360,120],[250,80],[60,130],[300,30]].forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="2.2" fill="#FFF3B0"/>';});
    return s+'<path d="M0 238 Q100 214 200 234 T400 226 V300 H0 Z" fill="#2C4A3E"/>';
  },
  den:function(){
    return '<rect width="400" height="300" fill="#5B3F2B"/><path d="M0 70 Q60 60 110 80 M250 40 Q320 30 400 60 M30 150 Q80 140 120 150" fill="none" style="stroke:#4A3322;stroke-width:6;stroke-linecap:round"/><path d="M0 246 Q200 230 400 246 V300 H0 Z" fill="#7A5638"/>';
  },
  meadow:function(){
    return '<rect width="400" height="300" fill="#C6E6F4"/>'+prop('cloud',90,60,1)+prop('cloud',310,44,.8)+
      '<rect x="22" y="150" width="12" height="64" fill="#8A5A33"/><circle cx="28" cy="140" r="34" fill="#6FB65A"/>'+
      '<rect x="356" y="160" width="12" height="54" fill="#8A5A33"/><circle cx="362" cy="148" r="32" fill="#6FB65A"/>'+
      '<path d="M0 216 Q110 172 220 210 T400 198 V300 H0 Z" fill="#A9D68A"/><path d="M0 252 Q120 224 230 248 T400 242 V300 H0 Z" fill="#8CC66A"/>'+
      '<circle cx="30" cy="286" r="5" fill="#F27A9B"/><circle cx="180" cy="290" r="5" fill="#FFC93C"/><circle cx="380" cy="284" r="5" fill="#F27A9B"/>';
  },
  river:function(){
    return BGS.meadow()+'<path d="M336 236 Q352 262 342 300 H400 V232 Z" fill="#7CC4F0"/><path d="M356 262 q8 -5 16 0 M348 284 q8 -5 16 0" fill="none" style="stroke:#FFFFFF;stroke-width:3;stroke-linecap:round"/>';
  },
  dawn:function(){
    return '<rect width="400" height="300" fill="#FFD9A8"/><rect y="150" width="400" height="150" fill="#FFB98A" opacity=".5"/>'+
      '<circle cx="70" cy="204" r="40" fill="#FFC93C"/><path d="M0 220 Q120 192 240 216 T400 210 V300 H0 Z" fill="#86B864"/>'+prop('cloud',280,70,.9)+prop('cloud',150,44,.6);
  },
  forest:function(){
    return '<rect width="400" height="300" fill="#CFE6BF"/><circle cx="40" cy="10" r="50" fill="#9ACB84"/><circle cx="160" cy="-6" r="46" fill="#9ACB84"/><circle cx="290" cy="0" r="52" fill="#9ACB84"/><circle cx="380" cy="20" r="46" fill="#9ACB84"/>'+
      '<path d="M10 -10 L24 250 L58 250 L52 -10 Z" fill="#8B7B4B"/><path d="M330 -10 L336 250 L372 250 L384 -10 Z" fill="#8B7B4B"/><path d="M0 240 Q100 214 200 236 T400 228 V300 H0 Z" fill="#8FC46E"/>';
  },
  rainy:function(){
    return '<rect width="400" height="300" fill="#AFC3CF"/><ellipse cx="80" cy="40" rx="90" ry="34" fill="#8FA3B0"/><ellipse cx="230" cy="26" rx="110" ry="36" fill="#97AAB6"/><ellipse cx="360" cy="46" rx="80" ry="30" fill="#8FA3B0"/>'+
      '<path d="M0 216 Q110 180 220 210 T400 200 V300 H0 Z" fill="#7FAE62"/><path d="M0 252 Q120 228 230 248 T400 244 V300 H0 Z" fill="#6E9F55"/>'+prop('puddle',300,272,.8)+prop('puddle',70,286,.6);
  },
  winter:function(){
    var s='<rect width="400" height="300" fill="#DCE8F2"/>';
    [40,130,290,365].forEach(function(x){s+='<path d="M'+(x-28)+' 208 L'+x+' 118 L'+(x+28)+' 208 Z" fill="#3F7A5A"/><path d="M'+(x-18)+' 150 L'+x+' 118 L'+(x+18)+' 150 Q'+x+' 140 '+(x-18)+' 150 Z" fill="#FFFFFF"/><rect x="'+(x-4)+'" y="206" width="8" height="18" fill="#6B4A33"/>';});
    s+='<path d="M0 240 Q100 220 200 238 T400 230 V300 H0 Z" fill="#F7FAFD"/>';
    [[60,70],[170,40],[250,100],[330,60],[100,150],[220,170],[380,140]].forEach(function(p){s+=prop('flake',p[0],p[1],.8);});
    return s;
  }
};

var SCENES={
'pico-chuva':[
 {bg:'rainy',alt:'Chove o dia inteiro. Pico, o ouriço, está na toca olhando a chuva, meio tristinho.',
  it:[['p','burrow',150,276,1.6],['c','ourico',150,272,.44,{mood:'sad'}],['p','rain',0,0,1],['p','say',300,100,1,{t:'Que dia chato!',w:150,fs:17,tx:-40}]]},
 {bg:'den',alt:'Rufa aparece na porta da toca, toda molhada, e Pico dá uma folha grande para ela se secar.',
  it:[['c','ourico',110,270,.42],['c','raposa',290,270,.5],['p','drop',250,120,.9],['p','drop',330,104,.8],['p','drop',300,170,.7],['p','leaf',200,210,1],['p','say',290,46,1,{t:'Posso entrar?',w:140,fs:17,tx:10}]]},
 {bg:'den',alt:'Rufa tem uma ideia: brincar de faz de conta. Os dois constroem uma cabana de folhas e galhinhos.',
  it:[['p','hut',210,262,1.3],['c','raposa',90,270,.44],['c','ourico',330,270,.38],['p','say',100,60,1,{w:84,h:54,tx:-10,in:prop('bulb',0,2,.8)}]]},
 {bg:'lake',alt:'A toca vira um navio: Pico é o capitão, Rufa a ajudante, e eles avistam uma baleia de pedra no mar.',
  it:[['p','stone',320,214,1.3],['p','drop',316,150,.9],['p','drop',330,132,.7],['c','ourico',120,272,.3],['c','raposa',185,272,.34],['p','canoe',150,250,1.1],['p','say',140,60,1,{t:'Baleia à vista!',w:156,fs:17,tx:-10}]]},
 {bg:'meadow',alt:'A chuva para e um arco-íris aparece. Pico e Rufa brincam felizes perto da poça.',
  it:[['p','rainbow',200,200,1.1],['p','puddle',200,280,1],['c','ourico',120,272,.44],['c','raposa',290,272,.5],['p','heart',200,150,1.1],['p','say',110,70,1,{t:'Que dia lindo!',w:150,fs:17,tx:0}]]}
],
'rufa-mentirinha':[
 {bg:'forest',alt:'Uma cesta cheia de framboesas está na sombra. Rufa sente o cheirinho e pensa em provar só uma.',
  it:[['p','basket',270,268,1.2,{n:12}],['c','raposa',110,270,.5],['p','think',160,66,1,{w:130,h:84,in:prop('berry',0,-14,1.5)+'<text'+T0+'font-size="18" x="0" y="22" text-anchor="middle" fill="#3A2216">só uma...</text>'}]]},
 {bg:'forest',alt:'A cesta está quase vazia. Rufa fica assustada, com o coração batendo rápido.',
  it:[['p','basket',270,268,1.2,{n:2}],['c','raposa',110,270,.5],['p','sweat',160,120,1],['p','ex',60,80,1],['p','say',150,50,1,{t:'Ai, ai, ai!',w:120,fs:17,tx:-20}]]},
 {bg:'forest',alt:'Bento pergunta quem comeu as framboesas, e Rufa diz que foi o vento. Na cesta há uma marquinha rosa de pata.',
  it:[['c','urso',300,270,.5],['p','basket',190,268,1,{n:1,mark:1}],['c','raposa',80,270,.42],['p','say',300,50,1,{t:'Quem comeu?',w:136,fs:17,tx:10}],['p','say',90,100,1,{t:'Foi o vento!',w:130,fs:17,tx:-10}]]},
 {bg:'forest',alt:'Bento olha a marca e espera em silêncio. Rufa sente a barriga gelada.',
  it:[['c','urso',300,270,.5],['p','basket',190,268,1,{n:1,mark:1}],['c','raposa',80,270,.42,{mood:'sad'}],['p','flake',140,200,1],['p','flake',40,210,.8],['p','say',300,56,1,{t:'...',w:60,tx:0}]]},
 {bg:'meadow',alt:'Rufa conta a verdade e pede desculpas. Bento agradece por ela ter contado.',
  it:[['c','raposa',110,270,.5],['c','urso',290,270,.5],['p','say',110,50,1,{t:'Fui eu. Desculpe!',w:170,fs:16,tx:10}],['p','say',300,100,1,{t:'Obrigado!',w:110,fs:17,tx:-10}],['p','heart',200,150,1.1]]},
 {bg:'dawn',alt:'À tarde, Rufa e Bento colhem framboesas juntos e Rufa leva a maior cesta para a festa.',
  it:[['c','raposa',110,272,.5],['p','basket',200,268,1.1,{n:12}],['c','urso',300,272,.5],['p','heart',200,120,1.2],['p','heart',224,92,.85],['p','note',60,110,1]]}
],
'ari-azul':[
 {bg:'meadow',alt:'Ari, a arara-azul, pensa nos amigos: Lua, Rufa e Bento, e acha que não tem nada de especial.',
  it:[['c','arara',110,272,.5],['p','think',270,96,1,{w:190,h:104,in:charG('coruja',-52,34,.17)+charG('raposa',0,34,.17)+charG('urso',52,34,.17)}]]},
 {bg:'forest',alt:'Ari tenta piar baixinho como a Lua, mas solta um CRÁ tão alto que derruba uma pinha.',
  it:[['c','arara',120,272,.5],['p','say',140,66,1,{t:'CRÁ!',w:96,tx:-14}],['p','cone',262,132,1.3],['p','ex',300,96,1],['c','coruja',320,272,.36]]},
 {bg:'meadow',alt:'Ari tenta correr como a Rufa, tropeça e rola na grama, levantando poeira.',
  it:[['p','motion',16,180,1],['c','raposa',320,272,.4],['c','arara',150,272,.44,{flip:1}],['p','puff',70,262,1],['p','sweat',200,150,1]]},
 {bg:'river',alt:'Chico está perdido do outro lado do rio. Ari voa alto e grita bem forte para ele seguir o azul.',
  it:[['p','motion',70,140,.9],['c','arara',180,196,.34],['p','say',200,46,1,{t:'Siga o azul!',w:140,fs:17,tx:-18}],['c','macaco',366,272,.3],['p','say',316,150,1,{t:'Cadê vocês?',w:124,fs:16,tx:30}]]},
 {bg:'dawn',alt:'Chico volta para a Clareira e agradece à Ari, que sorri feliz com suas penas azuis.',
  it:[['c','macaco',120,272,.5],['c','arara',280,272,.5],['p','say',120,56,1,{t:'Obrigado, Ari!',w:156,fs:17,tx:0}],['p','heart',204,130,1.2],['p','heart',228,100,.85]]}
],
'chico-banana':[
 {bg:'forest',alt:'Chico, o macaquinho, come uma banana e olha para um cacho de bananas verdes no alto da árvore.',
  it:[['p','bananas',300,86,1.5,{green:1}],['c','macaco',110,272,.62],['p','rumble',172,236,1]]},
 {bg:'forest',alt:'Chico pede a banana agora, e Ari, a arara-azul, avisa que banana verde é dura e que vale esperar.',
  it:[['p','bananas',200,62,1.1,{green:1}],['c','macaco',100,272,.55],['c','arara',305,272,.5],['p','say',108,86,1,{t:'Quero já!',w:120,tx:-6}],['p','say',318,100,1,{t:'Espere!',w:104,tx:6}]]},
 {bg:'meadow',alt:'Chico e Ari brincam enquanto esperam: contam nuvens e cantam.',
  it:[['p','cloud',90,70,1.3],['p','cloud',300,54,1.1],['c','macaco',120,272,.55],['c','arara',290,272,.5],['p','note',210,150,1.2],['p','note',232,120,.9]]},
 {bg:'dawn',alt:'No fim da tarde as bananas estão amarelas, e Chico divide uma com Ari.',
  it:[['p','bananas',320,64,1.2],['c','macaco',130,272,.6],['c','arara',290,272,.5],['p','heart',205,120,1.2],['p','heart',226,92,.85]]}
],
'rufa-escuro':[
 {bg:'night',alt:'De noite, Rufa a raposa está na toca, enrolada no cobertor até o nariz, com a lua no céu.',
  it:[['p','moon',335,56,1.2],['p','star',70,50,1.1],['p','star',140,96,.8],['p','star',250,40,.9],['p','burrow',150,276,1.6],['c','raposa',150,272,.62,{blanket:1}]]},
 {bg:'den',alt:'Rufa se assusta com uma sombra de orelhas pontudas na parede da toca: olhos arregalados e boquinha aberta de susto.',
  it:[['c','raposa',105,270,.5,{blanket:1}],['sil','raposa',292,256,.7,{flip:1}],['p','qm',170,100,1.2],['p','ex',55,92,1]]},
 {bg:'den',alt:'Um vagalume brilha na janela e a sombra na parede era a própria Rufa.',
  it:[['p','win',325,120,1.15],['p','firefly',322,130,1],['c','raposa',110,270,.5,{blanket:1}],['sil','raposa',222,252,.4,{flip:1}],['p','star',200,110,.9],['p','heart',60,98,1]]},
 {bg:'night',alt:'Rufa dorme tranquila enquanto o vagalume fica de guarda e a lua brilha.',
  it:[['p','moon',60,56,1],['p','star',250,50,.9],['p','burrow',130,276,1.5],['c','raposa',130,272,.58,{blanket:1,mood:'sleep'}],['p','firefly',265,170,1.2],['p','zzz',185,104,1]]}
],
'pico-abraco':[
 {bg:'meadow',alt:'Pico, o ouriço, corre feliz até os amigos Bento e Lua, cercado de corações.',
  it:[['p','motion',18,206,1],['c','ourico',105,270,.5],['c','urso',268,270,.42],['c','coruja',348,270,.36],['p','heart',190,150,1.3],['p','heart',216,116,.9]]},
 {bg:'meadow',alt:'Bento e Lua dizem ai, e Pico fica triste.',
  it:[['c','urso',80,270,.42],['c','ourico',205,270,.42,{mood:'sad'}],['c','coruja',330,270,.4],['p','say',85,112,1,{t:'Ai!',w:66,tx:-8}],['p','say',330,118,1,{t:'Ai!',w:66,tx:8}],['p','drop',228,208,.9]]},
 {bg:'meadow',alt:'Rufa dá uma ideia ao Pico: perguntar antes de abraçar.',
  it:[['c','raposa',110,270,.5],['c','ourico',285,270,.48],['p','say',130,76,1,{w:84,h:54,tx:-10,in:prop('bulb',0,2,.8)}]]},
 {bg:'meadow',alt:'Pico pergunta se pode abraçar e abraça Bento com os espinhos baixinhos.',
  it:[['c','ourico',150,270,.5],['c','urso',285,270,.5],['p','heart',215,150,1.3],['p','heart',242,118,.9],['p','heart',190,120,.7],['p','say',140,66,1,{t:'Posso?',w:90,tx:6}]]}
],
'lua-dormir':[
 {bg:'dawn',alt:'O sol nasce e Lua, a coruja, está de olhos bem abertos no galho, dizendo que não tem sono.',
  it:[['p','branch',0,262,1],['c','coruja',250,262,.58],['p','say',112,104,1,{t:'Sem sono!',w:128,tx:46}]]},
 {bg:'dawn',alt:'Lua lava as asas na poça, bebe orvalho de uma folha e canta baixinho.',
  it:[['p','branch',0,266,1],['p','puddle',200,262,1],['c','coruja',200,262,.5],['p','drop',150,170,1],['p','drop',256,160,1],['p','drop',132,206,.9],['p','leaf',335,238,.8],['p','drop',335,222,.9],['p','note',80,140,1.3],['p','note',104,108,1]]},
 {bg:'dawn',alt:'Lua respira devagar, soprando de longe uma velinha: fuuu.',
  it:[['p','branch',0,262,1],['c','coruja',180,262,.56],['p','candle',335,214,1],['p','puff',226,174,.9],['p','puff',264,168,.7],['p','say',308,112,1,{t:'fuuu...',w:100,tx:-50}]]},
 {bg:'dawn',alt:'Lua dorme no galho macio, diz boa-noite à floresta e sonha com nuvens de algodão.',
  it:[['p','branch',0,262,1],['c','coruja',180,262,.56,{mood:'sleep'}],['p','think',86,76,1,{w:124,h:72,in:prop('cloud',-20,6,.6)+prop('cloud',22,-4,.5)}],['p','say',308,92,1,{t:'Boa-noite...',w:140,fs:17,tx:-64}],['p','zzz',252,196,1]]}
],
'bento-mel':[
 {bg:'forest',alt:'Bento encontra um pote enorme de mel numa árvore oca, abraça o pote e a barriga faz barulho.',
  it:[['p','hollow',80,196,.9],['c','urso',250,270,.55],['p','jar',250,232,.9],['p','rumble',172,222,1],['p','say',262,70,1,{t:'É todo meu!',w:130,tx:0}]]},
 {bg:'meadow',alt:'No morro, Pico cansado, Lua com sono e Rufa de barriga vazia olham para o pote que Bento aperta.',
  it:[['c','urso',85,270,.46],['p','jar',88,240,.78],['c','ourico',188,270,.34],['p','sweat',212,206,.9],['c','coruja',268,270,.36,{mood:'sleep'}],['c','raposa',350,270,.34],['p','rumble',346,252,.6]]},
 {bg:'forest',alt:'Bento senta numa pedra e pensa: mel sozinho ou mel com risadas?',
  it:[['p','stone',150,274,1.5],['c','urso',150,262,.52],['p','think',292,92,1,{w:176,h:104,in:prop('jar',-50,10,.75)+'<text'+T0+'font-size="22" x="28" y="14" text-anchor="middle" fill="#3A2216">ha ha!</text>'+prop('heart',34,-24,.9)}]]},
 {bg:'forest',alt:'Bento serve uma colherada de mel em folhas grandes para cada amigo, e as formigas aparecem.',
  it:[['c','urso',95,270,.5],['p','jar',165,262,.7],['c','ourico',228,270,.3],['c','coruja',290,270,.32],['c','raposa',354,270,.3],['p','leaf',228,288,.55,{honey:1}],['p','leaf',292,288,.55,{honey:1}],['p','leaf',354,288,.55,{honey:1}],['p','ants',190,296,1],['p','say',130,56,1,{t:'Tragam as folhas!',w:176,fs:17,tx:-30}]]},
 {bg:'meadow',alt:'Os quatro amigos comem mel juntos, contam piadas e riem, e ainda sobra mel no pote.',
  it:[['c','urso',72,270,.38],['c','ourico',160,270,.32],['c','raposa',246,270,.32],['c','coruja',330,270,.34],['p','jar',205,288,.5],['p','say',246,96,1,{t:'Ha ha!',w:84,tx:-14}],['p','heart',160,160,.9],['p','note',66,126,1]]}
],
'rufa-perdeu':[
 {bg:'river',alt:'Rufa treina com a língua de fora para a corrida de pinhas, enquanto Pico e Lua observam.',
  it:[['c','raposa',110,270,.55,{}],['p','sweat',152,128,1],['p','cone',195,260,1.2],['p','cone',228,264,1],['c','ourico',296,270,.36],['c','coruja',356,270,.34]]},
 {bg:'river',alt:'A pinha de Rufa bate na pedra e para perto, enquanto a de Pico rola até o riacho.',
  it:[['c','raposa',80,270,.42],['p','ex',34,114,1],['p','stone',150,274,1],['p','cone',126,262,1],['c','ourico',250,270,.42],['p','trail',262,262,1,{d:'M0 0 Q36 -14 72 6'}],['p','cone',336,264,1.1],['p','star',250,150,1]]},
 {bg:'meadow',alt:'Rufa fica brava e diz que o jogo é bobo; os amigos ficam em silêncio.',
  it:[['c','raposa',105,270,.5,{mood:'angry'}],['p','steam',46,88,1],['p','steam',150,88,1],['p','say',150,38,1,{t:'Esse jogo é bobo!',w:190,fs:16,tx:-40}],['c','ourico',250,270,.42,{mood:'sad'}],['c','urso',330,270,.38],['p','say',322,112,1,{t:'...',w:56,tx:0}]]},
 {bg:'meadow',alt:'Rufa respira fundo, cheirando a flor e soprando a vela, e pede desculpas ao Pico.',
  it:[['c','raposa',110,270,.5],['p','flower',36,236,.9],['p','candle',188,240,.9],['p','say',108,56,1,{t:'Desculpe, Pico!',w:156,fs:17,tx:16}],['c','ourico',290,270,.42],['p','say',302,100,1,{t:'Parabéns!',w:112,fs:16,tx:-14}],['p','heart',215,130,1]]},
 {bg:'river',alt:'Rufa e Pico jogam de novo, rindo juntos, com pinhas rolando pelo caminho.',
  it:[['c','raposa',110,270,.5],['c','ourico',275,270,.45],['p','cone',192,262,1],['p','cone',218,266,1],['p','trail',160,262,1,{d:'M0 0 Q30 -12 60 0'}],['p','say',282,70,1,{t:'De novo?',w:100,tx:-12}],['p','heart',190,150,1],['p','note',60,130,1]]}
],
'bento-mapa':[
 {bg:'winter',alt:'No inverno, Bento procura seus potes de mel, mas não lembra onde os escondeu.',
  it:[['c','urso',200,270,.55],['p','qm',118,118,1.3],['p','qm',292,100,1.1],['p','qm',335,170,.8]]},
 {bg:'winter',alt:'Bento procura atrás da pedra e do tronco caído, onde só tem uma lagartixa.',
  it:[['p','stone',70,272,1.5],['p','log',330,266,1],['p','lizard',336,246,.8],['c','urso',195,270,.52],['p','say',196,60,1,{t:'Eu devia ter anotado...',w:216,fs:16,tx:0}]]},
 {bg:'winter',alt:'Lua vê tudo de cima, Pico fareja e Rufa aponta o caminho; Bento acha um pote.',
  it:[['c','urso',78,270,.45],['p','jar',92,242,.6],['c','coruja',200,124,.3],['p','trail',200,128,1,{d:'M0 0 Q10 30 -14 70'}],['c','ourico',200,270,.36],['c','raposa',290,270,.38],['p','trail',308,264,1,{d:'M0 0 Q26 -14 50 -2'}],['p','xmark',376,262,.8]]},
 {bg:'winter',alt:'À noite, Bento desenha na terra um mapa com árvore, riacho, pedra e um X para cada pote.',
  it:[['p','dirt',270,282,1.3],['p','map',272,190,1.5],['c','urso',100,270,.5],['p','stick',128,236,1.1]]},
 {bg:'winter',alt:'Bento sorri com o mapa e os potes de mel bem guardados.',
  it:[['c','urso',100,270,.5],['p','map',134,228,.6],['p','jar',232,272,.5],['p','jar',276,272,.5],['p','jar',320,272,.5],['p','jar',254,238,.5],['p','jar',298,238,.5],['p','jar',342,238,.5],['p','say',250,68,1,{t:'Anote também!',w:164,fs:17,tx:-70}]]}
]
};
var COVERPG={'pico-chuva':4,'rufa-mentirinha':5,'ari-azul':3,'chico-banana':3,'rufa-escuro':1,'pico-abraco':3,'lua-dormir':3,'bento-mel':0,'rufa-perdeu':2,'bento-mapa':3};
function storyCover(s){if(s.world==='folclore')return art(s.a,{thumb:true});var p=COVERPG[s.id];return (SCENES[s.id]&&SCENES[s.id][p!=null?p:0])?sceneSVG(s.id,p!=null?p:0):art(s.a,{thumb:true});}
var SCENEIMG={'bento-mel':{0:'img/cenas/bento-mel-0.jpg'},'lobisomem-lua':{0:'img/cenas/lobisomem-lua-0.jpg',1:'img/cenas/lobisomem-lua-1.jpg',2:'img/cenas/lobisomem-lua-3.jpg',3:'img/cenas/lobisomem-lua-2.jpg',4:'img/cenas/lobisomem-lua-4.jpg',5:'img/cenas/lobisomem-lua-5.jpg'},'mula-fogo':{0:'img/cenas/mula-fogo-0.jpg',1:'img/cenas/mula-fogo-1.jpg',2:'img/cenas/mula-fogo-2.jpg',3:'img/cenas/mula-fogo-3.jpg',4:'img/cenas/mula-fogo-4.jpg'},'curupira-frutas':{0:'img/cenas/curupira-frutas-0.jpg',1:'img/cenas/curupira-frutas-1.jpg',2:'img/cenas/curupira-frutas-2.jpg',3:'img/cenas/curupira-frutas-3.jpg',4:'img/cenas/curupira-frutas-4.jpg',5:'img/cenas/curupira-frutas-5.jpg'},'boto-canoa':{0:'img/cenas/boto-canoa-0.jpg',1:'img/cenas/boto-canoa-1.jpg',2:'img/cenas/boto-canoa-2.jpg',3:'img/cenas/boto-canoa-3.jpg',4:'img/cenas/boto-canoa-4.jpg'},'rufa-escuro':{1:'img/cenas/rufa-escuro-1.jpg'},'saci-redemoinho':{0:'img/cenas/saci-redemoinho-0.jpg',1:'img/cenas/saci-redemoinho-1.jpg',2:'img/cenas/saci-redemoinho-2.jpg',3:'img/cenas/saci-redemoinho-3.jpg',4:'img/cenas/saci-redemoinho-4.jpg'},'iara-rio-limpo':{0:'img/cenas/iara-rio-limpo-0.jpg',1:'img/cenas/iara-rio-limpo-1.jpg',2:'img/cenas/iara-rio-limpo-2.jpg',3:'img/cenas/iara-rio-limpo-3.jpg',4:'img/cenas/iara-rio-limpo-4.jpg'}};
var SCENEWIDE={'lobisomem-lua':4/3,'mula-fogo':[1672/941,4/3,4/3,4/3,4/3],'iara-rio-limpo':1635/962,'saci-redemoinho':[1.5,1.5,4/3,4/3,4/3]};
function sceneRatio(id,pg){var w=SCENEWIDE[id];if(!w)return 0;return typeof w==='number'?w:w[pg];}
function sceneSVG(id,pg){
  var sp=SCENES[id][pg];
  if(SCENEIMG[id]&&SCENEIMG[id][pg]) {var wd=sceneRatio(id,pg),vh=wd?Math.round(400/wd):300;return '<svg class="scene" viewBox="0 0 400 '+vh+'" role="img" aria-label="'+esc(sp.alt)+'" xmlns="http://www.w3.org/2000/svg"><image href="'+SCENEIMG[id][pg]+'" x="0" y="0" width="400" height="'+vh+'" preserveAspectRatio="xMidYMid slice"/></svg>';}
  var s='<svg class="scene" viewBox="0 0 400 300" role="img" aria-label="'+esc(sp.alt)+'" xmlns="http://www.w3.org/2000/svg">'+BGS[sp.bg]();
  sp.it.forEach(function(it){
    var k=it[0];
    if(k==='c') s+=charG(it[1],it[2],it[3],it[4],it[5]);
    else if(k==='sil') s+=charG(it[1],it[2],it[3],it[4],Object.assign({sil:'#2C2146'},it[5]||{}));
    else s+=prop(it[1],it[2],it[3],it[4],it[5]);
  });
  return s+'</svg>';
}
/* ---------- fim ilustrações ---------- */
