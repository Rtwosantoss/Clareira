'use strict';
/* ---------- jogos ---------- */
var GAMES={
 velha:{n:'Jogo da velha',free:true,d:'Faça três na linha antes do outro.',a:'raposa'},
 ppt:{n:'Pedra, papel e tesoura',free:true,d:'Descubra o jeito de cada bicho jogar.',a:'urso'},
 erros:{n:'7 erros',free:false,d:'Ache as 7 diferenças entre as duas cenas.',a:'coruja'},
 memoria:{n:'Jogo da memória',free:false,d:'Vire duas cartas e ache os pares.',a:'raposa'},
 palavras:{n:'Caça-palavras',free:false,d:'Encontre os nomes escondidos na grade.',a:'ourico'}
};
var GKEYS=['velha','ppt','memoria','erros','palavras'];
var ANI={
 raposa:{n:'Rufa',sk:.9,bp:.7,h:'Muito esperta'},
 urso:{n:'Bento',sk:0,bp:.25,h:'Fácil'},
 coruja:{n:'Lua',sk:.75,bp:.55,h:'Esperta'},
 ourico:{n:'Pico',sk:.4,bp:.4,h:'Médio'},
 arara:{n:'Ari',sk:.6,bp:.5,h:'Esperta'},
 macaco:{n:'Chico',sk:.5,bp:.5,h:'Médio'}
};
var G=null,GT=0;
var PCOL={1:'#F4B93B',2:'#7CC4F0'};

function gnew(game){G={track:Math.floor(Math.random()*5),game:game,step:'setup',mode:'bot',a1:'raposa',a2:'urso',tok:++GT,msg:''};}
function gn(p){return ANI[p===1?G.a1:G.a2].n;}
function gmk(k,cls){return '<span class="g-mk '+(cls||'')+'" style="background-image:var(--i-'+k+')"></span>';}
function gp(p){return gmk(p===1?G.a1:G.a2,'sm');}
function gbot(){return G.mode==='bot';}
function gLater(fn,ms){var t=G.tok;setTimeout(function(){if(G&&G.tok===t&&S.detail&&S.detail.type==='game'&&G.step==='play')fn();},ms);}
function gpick(a){return a[Math.floor(Math.random()*a.length)];}

/* capas ilustradas dos jogos */
function gImg(k,x,y,h,flip){k=wkey(k);var d=CUTD[k]||[300,440],w=h*d[0]/d[1];return '<image href="'+CUT[k]+'" x="'+(x-w/2)+'" y="'+y+'" width="'+w+'" height="'+h+'"'+(flip?' transform="translate('+(2*x)+' 0) scale(-1 1)"':'')+'/>';}
function gArt(k,meet){
  var bg={velha:['#FFE08A','#F6A94A'],ppt:['#C9B8F2','#7F9BEA'],memoria:['#9BE3D3','#3FB5A5'],erros:['#BFE6FB','#6DB8E8'],palavras:['#F7C7E1','#C78BE0'],estudos:['#FFE9B0','#F5B96B'],vogais:['#FFD3C2','#FF8A65'],silabas:['#BFE0FB','#58A9EE'],caligrafia:['#C9F0C8','#6CC36B'],nome:['#F0DDFB','#B58AE0'],numeros:['#FFE6A8','#F4A93B']}[k],o='';
  o+='<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid '+(meet?'meet':'slice')+'" style="background:linear-gradient(180deg,'+bg[0]+','+bg[1]+')" aria-hidden="true"><defs><linearGradient id="gg'+k+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+bg[0]+'"/><stop offset="1" stop-color="'+bg[1]+'"/></linearGradient></defs><rect width="200" height="200" fill="url(#gg'+k+')"/>';
  o+='<circle cx="30" cy="38" r="3" fill="#fff" opacity=".6"/><circle cx="170" cy="52" r="4" fill="#fff" opacity=".5"/><circle cx="160" cy="165" r="3" fill="#fff" opacity=".5"/>';
  if(k==='velha'){
    o+='<rect x="52" y="42" width="96" height="96" rx="14" fill="#fff" opacity=".92"/>';
    o+='<path d="M84 50V130M116 50V130M60 74H140M60 106H140" stroke="#E0A458" stroke-width="5" stroke-linecap="round"/>';
    o+='<path d="M66 56l12 12M78 56L66 68" stroke="#E5483D" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="90" r="7" fill="none" stroke="#2F7FD1" stroke-width="5"/><path d="M122 120l12 12M134 120l-12 12" stroke="#E5483D" stroke-width="5" stroke-linecap="round"/><circle cx="68" cy="122" r="7" fill="none" stroke="#2F7FD1" stroke-width="5"/>';
    o+=gImg('raposa',34,102,84)+gImg('urso',168,100,86,1);
  } else if(k==='ppt'){
    o+='<circle cx="100" cy="82" r="38" fill="#fff" opacity=".92"/><text x="100" y="98" text-anchor="middle" font-size="46">✌️</text>';
    o+='<circle cx="50" cy="62" r="22" fill="#fff" opacity=".85"/><text x="50" y="72" text-anchor="middle" font-size="28">✊</text><circle cx="150" cy="62" r="22" fill="#fff" opacity=".85"/><text x="150" y="72" text-anchor="middle" font-size="28">✋</text>';
    o+=gImg('macaco',48,104,84)+gImg('arara',152,100,88,1);
  } else if(k==='memoria'){
    o+='<g transform="rotate(-10 56 100)"><rect x="26" y="48" width="64" height="88" rx="10" fill="#fff"/></g><g transform="rotate(10 144 100)"><rect x="110" y="48" width="64" height="88" rx="10" fill="#fff"/></g>';
    o+=gImg('raposa',57,64,62).replace('<image','<image transform="rotate(-10 57 100)"')+gImg('coruja',143,64,62).replace('<image','<image transform="rotate(10 143 100)"');
    o+='<rect x="68" y="40" width="64" height="94" rx="11" fill="#2F7A4C" stroke="#fff" stroke-width="4"/><text x="100" y="102" text-anchor="middle" font-size="46" font-weight="800" fill="#fff" font-family="Baloo 2,sans-serif">?</text>';
  } else if(k==='erros'){
    o+='<rect x="26" y="34" width="148" height="62" rx="10" fill="#fff"/><rect x="31" y="39" width="138" height="52" rx="7" fill="#CDEBB0"/><path d="M31 78Q70 58 110 74T169 70V84a7 7 0 0 1-7 7H38a7 7 0 0 1-7-7Z" fill="#8FCB6B"/>';
    o+='<rect x="26" y="104" width="148" height="62" rx="10" fill="#fff"/><rect x="31" y="109" width="138" height="52" rx="7" fill="#CDEBB0"/><path d="M31 148Q70 128 110 144T169 140V154a7 7 0 0 1-7 7H38a7 7 0 0 1-7-7Z" fill="#8FCB6B"/>';
    o+=gImg('coruja',62,40,50)+gImg('coruja',62,110,50)+'<circle cx="130" cy="62" r="5" fill="#E5483D"/><circle cx="130" cy="132" r="5" fill="#fff" stroke="#E5483D" stroke-width="2"/>';
    o+='<circle cx="140" cy="132" r="26" fill="#fff" fill-opacity=".35" stroke="#2A2118" stroke-width="7"/><path d="M160 152l22 22" stroke="#2A2118" stroke-width="10" stroke-linecap="round"/>';
  } else if(k==='estudos'){
    o+=['A','E','I'].map(function(c,i){return '<g transform="rotate('+(-8+i*8)+' '+(54+i*46)+' 80)"><rect x="'+(30+i*46)+'" y="46" width="46" height="58" rx="10" fill="#fff"/><text x="'+(53+i*46)+'" y="87" text-anchor="middle" font-size="38" font-weight="800" fill="#2F7A4C" font-family="Baloo 2,sans-serif">'+c+'</text></g>';}).join('')+'<text x="86" y="134" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" font-family="Baloo 2,sans-serif">BA BE BI</text>'+gImg('coruja',160,98,80);
  } else if(k==='numeros'){
    var NC=[['1','#E5483D'],['2','#58A9EE'],['3','#6CC36B']];
    o+=NC.map(function(v,i){return '<g transform="rotate('+(-8+i*8)+' '+(54+i*46)+' 78)"><rect x="'+(31+i*46)+'" y="38" width="46" height="62" rx="11" fill="'+v[1]+'" stroke="#fff" stroke-width="4"/><text x="'+(54+i*46)+'" y="84" text-anchor="middle" font-size="40" font-weight="800" fill="#fff" font-family="Baloo 2,sans-serif">'+v[0]+'</text></g>';}).join('');
    o+='<text x="82" y="136" text-anchor="middle" font-size="24">🍎🍎🍎</text>'+gImg('macaco',158,100,86,1);
  } else if(k==='vogais'){
    var VC=[['A','#FF8A65'],['E','#F6B93B'],['I','#58A9EE']];
    o+=VC.map(function(v,i){return '<g transform="rotate('+(-9+i*9)+' '+(54+i*46)+' 78)"><rect x="'+(31+i*46)+'" y="40" width="46" height="62" rx="11" fill="'+v[1]+'" stroke="#fff" stroke-width="4"/><text x="'+(54+i*46)+'" y="86" text-anchor="middle" font-size="40" font-weight="800" fill="#fff" font-family="Baloo 2,sans-serif">'+v[0]+'</text></g>';}).join('');
    o+='<g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M178 52q7 8 0 16"/><path d="M187 46q12 14 0 28"/></g>'+gImg('arara',152,96,90,1);
  } else if(k==='silabas'){
    var SC=[['BA','#FF8A65'],['BE','#F6B93B'],['BI','#58A9EE'],['BO','#6CC36B'],['BU','#B58AE0']];
    o+=SC.map(function(v,i){var x=i<3?26+i*50:50+(i-3)*50,y=i<3?44:96;return '<rect x="'+x+'" y="'+y+'" width="44" height="44" rx="12" fill="'+v[1]+'" stroke="#fff" stroke-width="4"/><text x="'+(x+22)+'" y="'+(y+31)+'" text-anchor="middle" font-size="22" font-weight="800" fill="#fff" font-family="Baloo 2,sans-serif">'+v[0]+'</text>';}).join('');
    o+=gImg('urso',166,104,76,1);
  } else if(k==='caligrafia'){
    o+='<rect x="26" y="40" width="148" height="100" rx="14" fill="#FFFDF6"/><path d="M40 78q22-30 44 0t44 0t30 0" fill="none" stroke="#2F7A4C" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round"/><circle cx="40" cy="78" r="6" fill="#2F9E63"/><path d="M40 118l22-28 22 28 22-28 22 28 20-28" fill="none" stroke="#2F7A4C" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="40" cy="118" r="6" fill="#2F9E63"/>';
    o+='<g transform="rotate(38 150 138)"><rect x="140" y="92" width="20" height="62" rx="3" fill="#F6B93B"/><path d="M140 154h20l-10 22z" fill="#F4D7B0"/><path d="M146 168h8l-4 8z" fill="#2A2118"/><rect x="140" y="82" width="20" height="14" rx="3" fill="#E5483D"/></g>'+gImg('coruja',46,112,64);
  } else if(k==='nome'){
    var nm=((S.profile&&S.profile.name)||'').trim().slice(0,7)||'Mia';
    o+='<rect x="26" y="40" width="148" height="86" rx="16" fill="#FFFDF6"/><text x="100" y="104" text-anchor="middle" font-size="'+(nm.length>5?34:nm.length>3?42:56)+'" font-weight="700" fill="rgba(47,122,76,.28)" stroke="#2F7A4C" stroke-width="1.6" font-family="Andika,sans-serif">'+esc(nm)+'</text>';
    o+='<polygon points="168,34 173,46 186,47 176,56 179,69 168,62 157,69 160,56 150,47 163,46" fill="#F6B93B" stroke="#fff" stroke-width="3"/>'+gImg('raposa',46,100,76);
  } else {
    var L='MELOURSOXTOCAPIN',cells='';
    for(var r=0;r<4;r++)for(var c=0;c<4;c++){var hi=r===1;
      cells+='<rect x="'+(40+c*30)+'" y="'+(40+r*30)+'" width="27" height="27" rx="6" fill="'+(hi?'#FFD24D':'#fff')+'"/><text x="'+(53.5+c*30)+'" y="'+(60+r*30)+'" text-anchor="middle" font-size="17" font-weight="800" fill="#2B1A3A" font-family="Baloo 2,sans-serif">'+L[r*4+c]+'</text>';}
    o+=cells+gImg('ourico',160,102,80);
  }
  return o+'</svg>';
}
/* cartões na tela de Atividades */
function gameCard(k){
  var g=GAMES[k],cv=gArt(k);
  return '<button class="card tcard" data-act="g_open" data-id="'+k+'"><div class="cover wide">'+cv+lockTag(g.free)+'</div><div class="cbody"><p class="eyebrow">Jogo</p><h3>'+g.n+'</h3><p class="meta">'+g.d+'</p></div></button>';
}

/* configuração */
function vGSetup(){
  var gm=GAMES[G.game],bot=gbot();
  function chips(cur,act,other){return ['raposa','urso','coruja','ourico','arara','macaco'].map(function(k){
    return '<button class="chip g-an" data-act="'+act+'" data-v="'+k+'" aria-pressed="'+(cur===k)+'">'+gmk(k,'sm')+ANI[k].n+'</button>';}).join('');}
  return '<div class="view"><button class="back" data-act="back">'+BACK+'Atividades</button>'+
  '<div class="sec"><h1>'+gm.n+'</h1><p class="lead">'+gm.d+'</p></div>'+
  '<div class="sec"><h2>Como jogar?</h2><div class="chips"><button class="chip" data-act="g_mode" data-v="bot" aria-pressed="'+bot+'">Contra um bicho</button><button class="chip" data-act="g_mode" data-v="duo" aria-pressed="'+(!bot)+'">2 jogadores</button></div></div>'+
  '<div class="sec"><h2>'+(bot?'Você é':'Jogador 1')+'</h2><div class="chips">'+chips(G.a1,'g_a1')+'</div></div>'+
  '<div class="sec"><h2>'+(bot?'Contra':'Jogador 2')+'</h2><div class="chips">'+chips(G.a2,'g_a2')+'</div>'+
  (bot?'<p class="meta">'+ANI[G.a2].n+' joga no nível: <b>'+(G.game==='ppt'?'cada bicho tem um jeito':ANI[G.a2].h)+'</b></p>':'<p class="meta">Passem o aparelho a cada vez.</p>')+'</div>'+
  '<button class="btn fox" data-act="g_start">Começar</button></div>';
}

function gHead(){
  var gm=GAMES[G.game];
  return '<button class="back" data-act="g_setup">'+BACK+'Trocar jogadores</button><div class="sec g-hd"><h1>'+gm.n+'</h1><div class="sndgrp"><button class="sndbtn" data-act="g_music" aria-pressed="'+musOn()+'" aria-label="'+(musOn()?'Desligar música':'Ligar música')+'">'+(musOn()?'🎵':'🔕')+'</button><button class="sndbtn" data-act="g_sound" aria-pressed="'+sndOn()+'" aria-label="'+(sndOn()?'Desligar efeitos sonoros':'Ligar efeitos sonoros')+'">'+(sndOn()?'🔊':'🔇')+'</button></div></div>';
}
var GTI=null;
function gFmt(t){return Math.floor(t/60)+':'+('0'+(t%60)).slice(-2);}
function gTimerStart(sec){
  clearInterval(GTI);G.tl=sec;G.tmax=sec;G.timeup=0;var t=G.tok;
  GTI=setInterval(function(){
    if(!G||G.tok!==t||G.step!=='play'||!S.detail||S.detail.type!=='game'||G.over){clearInterval(GTI);return;}
    G.tl--;gTimerPaint();if(G.tl<=10&&G.tl>0)sfx('tick');
    if(G.tl<=0){clearInterval(GTI);G.over=1;G.timeup=1;G.msg='';WD=null;gRewardCheck();renderMain();}
  },1000);
}
function gTimerPaint(){
  var el=document.getElementById('gtime');if(!el)return;
  el.firstChild.style.width=Math.max(0,G.tl/G.tmax*100)+'%';
  el.lastChild.textContent='⏱ '+gFmt(Math.max(0,G.tl));
  el.className='g-time'+(G.tl<=15?' low':'');
}
function gTimerHTML(){
  if(G.tl==null)return '';
  return '<div class="g-time'+(G.tl<=15?' low':'')+'" id="gtime" role="timer" aria-label="Tempo restante"><i style="width:'+Math.max(0,G.tl/G.tmax*100)+'%"></i><span>⏱ '+gFmt(Math.max(0,G.tl))+'</span></div>';
}
function gScore(extra){
  var col=(G.game==='palavras'||G.game==='erros');
  if(col)return '<div class="g-score"><div style="border-color:'+PCOL[1]+';border-width:3px">'+gp(1)+'<span>'+gn(1)+'</span><b>'+G.sc[1]+'</b></div><div style="border-color:'+PCOL[2]+';border-width:3px">'+gp(2)+'<span>'+gn(2)+'</span><b>'+G.sc[2]+'</b></div></div>';
  return '<div class="g-score"><div>'+gp(1)+'<span>'+gn(1)+'</span><b>'+G.sc[1]+'</b></div>'+(extra!=null?'<div class="mid"><span>Empates</span><b>'+extra+'</b></div>':'')+'<div>'+gp(2)+'<span>'+gn(2)+'</span><b>'+G.sc[2]+'</b></div></div>';
}
function gTurn(){
  if(G.over)return '';
  var t=gbot()?(G.turn===1?'Sua vez':'Vez de '+gn(2)):'Vez de '+gn(G.turn);
  return '<p class="g-turn" aria-live="polite">'+gp(G.turn)+'<b>'+t+'</b>'+(G.msg?'<span>'+esc(G.msg)+'</span>':'')+'</p>';
}
function gEnd(text,extraBtn){
  return '<div class="g-end" role="status"><h2>'+text+'</h2><div class="row"><button class="btn fox" data-act="g_again">Jogar de novo</button><button class="btn ghost" data-act="g_setup">Trocar jogadores</button></div></div>';
}
function gWinText(){
  var tu=G.timeup?'Tempo esgotado! ':'';
  if(G.sc[1]===G.sc[2])return tu+'Empate! 🤝';
  var w=G.sc[1]>G.sc[2]?1:2;
  return tu+(gbot()?(w===1?'Você ganhou':gn(2)+' ganhou'):gn(w)+' ganhou')+'! 🎉';
}
function gRewardCheck(){ if(gbot()&&G.sc[1]>G.sc[2])award('jogador'); }

/* ===== Jogo da velha ===== */
var LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function vlWin(b){
  for(var i=0;i<LINES.length;i++){var L=LINES[i];if(b[L[0]]&&b[L[0]]===b[L[1]]&&b[L[0]]===b[L[2]])return {p:b[L[0]],l:L};}
  return b.every(Boolean)?{p:0,l:null}:null;
}
function vlFind(b,p){
  for(var i=0;i<LINES.length;i++){var L=LINES[i],c=0,e=-1;L.forEach(function(x){if(b[x]===p)c++;else if(!b[x])e=x;});if(c===2&&e>=0)return e;}
  return -1;
}
function vlBot(){
  var b=G.b,empty=[];b.forEach(function(v,i){if(!v)empty.push(i);});
  var m=-1;
  if(Math.random()<ANI[G.a2].sk){
    m=vlFind(b,2);if(m<0)m=vlFind(b,1);
    if(m<0&&!b[4])m=4;
    if(m<0){var cs=[0,2,6,8].filter(function(i){return !b[i];});if(cs.length)m=gpick(cs);}
  }
  return m>=0?m:gpick(empty);
}
function vlStart(){
  G.b=[0,0,0,0,0,0,0,0,0];G.over=0;G.win=null;
  if(!G.sc)G.sc={1:0,2:0,0:0};
  G.first=G.first?3-G.first:1;G.turn=G.first;
  if(gbot()&&G.turn===2)vlSchedule();
}
function vlSchedule(){gLater(function(){if(G.game==='velha'&&!G.over&&G.turn===2)vlPlay(vlBot());},750);}
function vlPlay(i){
  if(G.over||G.b[i])return;
  G.b[i]=G.turn;
  var w=vlWin(G.b);
  if(w){G.over=1;G.win=w;G.sc[w.p]++;if(w.p===1&&gbot())award('jogador');}
  else G.turn=3-G.turn;
  renderMain();
  if(!G.over&&gbot()&&G.turn===2)vlSchedule();
}
function vVelha(){
  var cells=G.b.map(function(v,i){
    var win=G.win&&G.win.l&&G.win.l.indexOf(i)>=0;
    return '<button class="g-cell'+(win?' win':'')+'" data-act="g_cell" data-i="'+i+'" aria-label="Casa '+(i+1)+(v?': '+gn(v):': vazia')+'"'+((v||G.over||(gbot()&&G.turn===2))?' disabled':'')+'>'+(v?gmk(v===1?G.a1:G.a2):'')+'</button>';
  }).join('');
  var end='';
  if(G.over)end=gEnd(G.win.p===0?'Empatou! 🤝':(gbot()?(G.win.p===1?'Você ganhou':gn(2)+' ganhou'):gn(G.win.p)+' ganhou')+'! 🎉');
  return '<div class="view">'+gHead()+gScore(G.sc[0])+gTurn()+'<div class="g-board" role="group" aria-label="Tabuleiro">'+cells+'</div>'+end+'</div>';
}


/* ===== Jogo da memória ===== */
var MEMEM=['🍯','🌲','🍄','🌙','🦋','🍎','🌻','⭐','🐞','🍓'];
function memStart(){
  clearInterval(GTI);G.tl=null;
  var pool=['raposa','urso','coruja','ourico','arara','macaco'].concat(MEMEM.map(function(e){return 'e:'+e;}));
  pool.sort(function(){return Math.random()-.5;});
  var ks=pool.slice(0,6),deck=ks.concat(ks);
  deck.sort(function(){return Math.random()-.5;});
  G.deck=deck;G.done=deck.map(function(){return 0;});G.up=[];G.seen={};G.lock=0;G.over=0;
  if(!G.sc)G.sc={1:0,2:0,0:0};G.sc[1]=0;G.sc[2]=0;
  G.first=G.first?3-G.first:1;G.turn=G.first;
  G.peek=1;G.shuf=0;
  gLater(memShuffle,S.profile.age==='3-5'?7000:4000);
}
function memShuffle(){
  if(!G.peek)return;
  G.peek=0;G.shuf=1;renderMain();
  gLater(function(){
    G.deck.sort(function(){return Math.random()-.5;});
    G.shuf=0;G.seen={};gTimerStart(90);renderMain();
    if(gbot()&&G.turn===2)memBot();
  },1300);
}
function memFlip(i){
  if(G.peek||G.shuf)return;
  if(G.over||G.lock||G.done[i]||G.up.indexOf(i)>=0)return;
  if(gbot()&&G.turn===2&&!G.botMove)return;
  G.up.push(i);G.seen[i]=G.deck[i];
  if(G.up.length===2){G.lock=1;renderMain();gLater(memResolve,1000);}
  else renderMain();
}
function memResolve(){
  if(G.over){G.up=[];G.lock=0;G.botMove=0;renderMain();return;}
  var a=G.up[0],b=G.up[1];G.botMove=0;
  if(G.deck[a]===G.deck[b]){
    G.done[a]=G.done[b]=1;G.sc[G.turn]++;
    if(G.done.every(Boolean)){G.over=1;gRewardCheck();if(gbot()&&G.sc[1]>G.sc[2])award('memoria');}
  } else G.turn=3-G.turn;
  G.up=[];G.lock=0;renderMain();
  if(!G.over&&gbot()&&G.turn===2)memBot();
}
function memBot(){
  gLater(function(){
    if(G.over||G.turn!==2)return;
    var mem=ANI[G.a2].sk*.9+.1,free=[];
    G.deck.forEach(function(k,i){if(!G.done[i])free.push(i);});
    var first=-1,i,j;
    if(Math.random()<mem){
      outer:for(i=0;i<free.length;i++)for(j=i+1;j<free.length;j++){
        if(G.seen[free[i]]&&G.seen[free[i]]===G.seen[free[j]]){first=free[i];G.pend=free[j];break outer;}
      }
    }
    if(first<0){G.pend=-1;var unk=free.filter(function(x){return !G.seen[x];});first=gpick(unk.length?unk:free);}
    G.botMove=1;memFlip(first);
    gLater(function(){
      if(G.over||G.turn!==2||G.up.length!==1)return;
      var second=-1;
      if(G.pend>=0&&G.pend!==first)second=G.pend;
      else {
        var k=G.deck[first];
        if(Math.random()<mem){var m=free.filter(function(x){return x!==first&&G.seen[x]===k;});if(m.length)second=m[0];}
        if(second<0){var rest=free.filter(function(x){return x!==first&&!G.seen[x];});if(!rest.length)rest=free.filter(function(x){return x!==first;});second=gpick(rest);}
      }
      G.botMove=1;memFlip(second);
    },800);
  },800);
}
function vMem(){
  var cells=G.deck.map(function(k,i){
    var up=G.done[i]||G.up.indexOf(i)>=0||G.peek;
    var face=k.indexOf('e:')===0?'<span class="g-em">'+k.slice(2)+'</span>':gmk(k);
    return '<button class="g-mc'+(up?' up':'')+(G.done[i]?' ok':'')+'" data-act="g_mem" data-i="'+i+'" aria-label="'+(up?'Carta virada':'Carta '+(i+1))+'"'+((up||G.over||G.lock||G.peek||G.shuf||(gbot()&&G.turn===2))?' disabled':'')+'><span class="f">'+(up?face:'?')+'</span></button>';
  }).join('');
  var end=G.over?gEnd(gWinText()):'';
  var msg=G.peek?'<div class="g-peek"><b>Olhe bem as cartas!</b><button class="btn fox" data-act="g_peek">Embaralhar já</button></div>':G.shuf?'<div class="g-peek"><b>Embaralhando…</b></div>':gTurn();
  return '<div class="view">'+gHead()+gScore()+(G.peek||G.shuf?'':gTimerHTML())+msg+'<div class="g-mgrid'+(G.shuf?' shuf':'')+'" role="group" aria-label="Cartas">'+cells+'</div>'+end+'</div>';
}

/* ===== Pedra, papel e tesoura ===== */
var PPT=[{id:'pedra',e:'✊',n:'Pedra'},{id:'papel',e:'✋',n:'Papel'},{id:'tesoura',e:'✌️',n:'Tesoura'}];
var PPTW=['Jo','Ken','Pô!'];
function pptRes(a,b){
  if(a===b)return 0;
  return ((a==='pedra'&&b==='tesoura')||(a==='tesoura'&&b==='papel')||(a==='papel'&&b==='pedra'))?1:2;
}
function pptBot(){
  var fav={urso:'pedra',coruja:'papel',raposa:'tesoura'}[G.a2];
  return (fav&&Math.random()<.5)?fav:gpick(PPT).id;
}
function pptCount(n){
  G.phase='count';G.cd=n;renderMain();
  gLater(function(){
    if(G.phase!=='count')return;
    if(n<2)pptCount(n+1); else pptReveal();
  },800);
}
function pptReveal(){
  G.res=pptRes(G.r1,G.r2);G.sc[G.res]++;G.phase='reveal';
  if(G.res===1&&gbot())award('jogador');
  renderMain();
}
function pptPick(id){
  if(G.phase==='p1'){
    G.r1=id;
    if(gbot()){G.r2=pptBot();pptCount(0);} else {G.phase='hand';renderMain();}
  } else if(G.phase==='p2'){G.r2=id;pptCount(0);}
}
function pptE(id){return PPT.filter(function(c){return c.id===id;})[0].e;}
function pptArena(mode){
  var l='✊',r='✊',cls='';
  if(mode==='count')cls=' shake';
  if(mode==='reveal'){l=pptE(G.r1);r=pptE(G.r2);cls=' pop';}
  return '<div class="g-arena"><div class="g-ac'+(mode==='reveal'&&G.res===1?' w':'')+'">'+gmk(G.a1)+'<b>'+gn(1)+'</b></div>'+
    '<div class="g-hd'+cls+'"><span>'+l+'</span></div><div class="g-x">×</div><div class="g-hd r'+cls+'"><span>'+r+'</span></div>'+
    '<div class="g-ac'+(mode==='reveal'&&G.res===2?' w':'')+'">'+gmk(G.a2)+'<b>'+gn(2)+'</b></div></div>';
}
function vPpt(){
  var h='',who;
  function choices(){return '<div class="g-ppt">'+PPT.map(function(c){return '<button class="g-pick" data-act="g_ppt" data-v="'+c.id+'"><span>'+c.e+'</span><b>'+c.n+'</b></button>';}).join('')+'</div>';}
  if(G.phase==='p1'){
    who=gbot()?'Sua vez':'Vez de '+gn(1);
    h=pptArena('idle')+'<p class="g-turn">'+gp(1)+'<b>'+who+'</b><span>'+(gbot()?'Escolha a sua jogada!':'Escolha sem o outro ver.')+'</span></p>'+choices();
  } else if(G.phase==='hand'){
    h='<div class="g-hand"><div class="g-big">'+gmk(G.a2)+'</div><h2>Passe o aparelho para '+gn(2)+'</h2><p class="meta">A escolha de '+gn(1)+' está escondida.</p><button class="btn fox" data-act="g_pready">Estou pronto</button></div>';
  } else if(G.phase==='p2'){
    h=pptArena('idle')+'<p class="g-turn">'+gp(2)+'<b>Vez de '+gn(2)+'</b><span>Escolha a sua jogada!</span></p>'+choices();
  } else if(G.phase==='count'){
    h=pptArena('count')+'<p class="g-count" aria-live="assertive">'+PPTW[G.cd]+'</p>';
  } else {
    var t=G.res===0?'Empate! 🤝':(gbot()?(G.res===1?'Você ganhou a rodada':gn(2)+' ganhou a rodada'):gn(G.res)+' ganhou a rodada')+'! 🎉';
    var a=PPT.filter(function(c){return c.id===G.r1;})[0],b=PPT.filter(function(c){return c.id===G.r2;})[0];
    h=pptArena('reveal')+'<p class="g-count small">'+a.n+' × '+b.n+'</p>'+
      '<div class="g-end" role="status"><h2>'+t+'</h2><div class="row"><button class="btn fox" data-act="g_pnext">Próxima rodada</button><button class="btn ghost" data-act="g_setup">Trocar jogadores</button></div></div>';
  }
  return '<div class="view">'+gHead()+gScore(G.sc[0])+h+'</div>';
}

/* ===== 7 erros ===== */
function eItems(items){
  var s='';
  items.forEach(function(it){
    if(it[0]==='c')s+=charG(wkey(it[1]),it[2],it[3],it[4],it[5]);
    else s+=prop(it[1],it[2],it[3],it[4],it[5]);
  });
  return s;
}
var ERROS=[
 {bg:'meadow',alt:'Quatro amigos no prado',
  base:[['c','urso',60,270,.42],['c','ourico',142,270,.34]],
  diffs:[
   {x:230,y:196,a:['c','coruja',230,270,.36],b:['c','coruja',230,270,.36,{mood:'sleep'}]},
   {x:60,y:118,a:['p','heart',60,118,1.3]},
   {x:100,y:272,b:['p','flower',100,252,1]},
   {x:200,y:284,a:['p','jar',200,284,.6]},
   {x:150,y:104,b:['p','star',150,104,1.1]},
   {x:330,y:210,a:['c','raposa',330,270,.4],b:['c','raposa',330,270,.4,{flip:1}]},
   {x:230,y:34,b:['p','cloud',230,34,.9]}
  ]},
 {bg:'forest',alt:'Três amigos na floresta',
  base:[['c','coruja',320,270,.34]],
  diffs:[
   {x:90,y:190,a:['c','urso',90,270,.5],b:['c','urso',90,270,.5,{mood:'sleep'}]},
   {x:205,y:226,a:['c','ourico',205,270,.34],b:['c','ourico',205,270,.34,{mood:'sad'}]},
   {x:150,y:284,a:['p','jar',150,284,.65]},
   {x:50,y:100,a:['p','note',50,100,1.4]},
   {x:250,y:284,b:['p','cone',250,282,1]},
   {x:200,y:80,b:['p','star',200,80,1.2]},
   {x:340,y:120,a:['p','heart',340,120,1.3]}
  ]},
 {bg:'river',alt:'A raposa e o urso perto do rio',
  base:[],
  diffs:[
   {x:90,y:205,a:['c','raposa',90,270,.4],b:['c','raposa',90,270,.4,{flip:1}]},
   {x:230,y:167,a:['c','urso',230,270,.42],b:['c','urso',230,270,.42,{mood:'sleep'}]},
   {x:200,y:90,b:['p','cloud',200,90,.9]},
   {x:160,y:120,a:['p','star',160,120,1.1]},
   {x:300,y:150,b:['p','heart',300,150,1.2]},
   {x:300,y:262,a:['p','flower',300,250,1]},
   {x:30,y:284,b:['p','cone',30,282,1]}
  ]},
 {bg:'dawn',alt:'Amanhecer com a coruja e o ouriço',
  base:[['p','branch',0,262,1]],
  diffs:[
   {x:120,y:170,a:['c','coruja',120,262,.5],b:['c','coruja',120,262,.5,{mood:'sleep'}]},
   {x:290,y:210,a:['c','ourico',290,270,.36],b:['c','ourico',290,270,.36,{mood:'sad'}]},
   {x:50,y:226,a:['p','candle',50,226,1]},
   {x:350,y:60,b:['p','moon',350,60,1]},
   {x:60,y:70,a:['p','star',60,70,1.1]},
   {x:210,y:100,b:['p','heart',210,100,1.2]},
   {x:350,y:150,a:['p','note',350,150,1.4]}
  ]},
 {bg:'winter',alt:'Neve com o urso e a raposa',
  base:[],
  diffs:[
   {x:100,y:170,a:['c','urso',100,270,.5],b:['c','urso',100,270,.5,{mood:'sleep'}]},
   {x:300,y:175,a:['c','raposa',300,270,.4],b:['c','raposa',300,270,.4,{mood:'angry'}]},
   {x:200,y:120,a:['p','heart',200,120,1.2]},
   {x:70,y:70,b:['p','star',70,70,1]},
   {x:200,y:284,b:['p','jar',200,284,.65]},
   {x:320,y:50,b:['p','cloud',320,50,.9]},
   {x:360,y:284,a:['p','cone',360,282,1]}
  ]},
 {bg:'forest',alt:'Os três bichinhos da floresta',
  base:[['c','ourico',110,270,.34]],
  diffs:[
   {x:300,y:200,a:['c','raposa',300,270,.4],b:['c','raposa',300,270,.4,{flip:1}]},
   {x:200,y:196,a:['c','coruja',200,270,.36],b:['c','coruja',200,270,.36,{mood:'sleep'}]},
   {x:60,y:90,a:['p','note',60,90,1.4]},
   {x:50,y:284,a:['p','jar',50,284,.65]},
   {x:350,y:262,b:['p','flower',350,252,1]},
   {x:250,y:110,b:['p','star',250,110,1.1]},
   {x:165,y:140,b:['p','firefly',165,140,1]}
  ]}
];
var ELAST=-1;
function eStart(){gTimerStart(60);
  var n;do{n=Math.floor(Math.random()*ERROS.length);}while(n===ELAST&&ERROS.length>1);
  ELAST=n;G.pz=n;G.found={};G.turn=1;G.sc={1:0,2:0};G.over=0;G.msg='';
}
function eSVG(w){
  var pz=ERROS[G.pz],items=pz.base.slice();
  pz.diffs.forEach(function(d){if(d[w])items.push(d[w]);});
  var marks='';
  pz.diffs.forEach(function(d,i){if(G.found[i]){
    var x=d.x,y=d.y,p='M'+(x-7)+' '+(y-7)+' L'+(x+7)+' '+(y+7)+' M'+(x+7)+' '+(y-7)+' L'+(x-7)+' '+(y+7);
    var xp='M'+(x-14)+' '+(y-14)+' L'+(x+14)+' '+(y+14)+' M'+(x+14)+' '+(y-14)+' L'+(x-14)+' '+(y+14);marks+='<path d="'+xp+'" fill="none" style="stroke:#FFFFFF;stroke-width:12;stroke-linecap:round"/><path d="'+xp+'" fill="none" style="stroke:'+PCOL[G.found[i]]+';stroke-width:7;stroke-linecap:round"/>';}});
  return '<div class="scenebox"><svg class="g-scene" data-w="'+w+'" viewBox="0 0 400 300" role="img" aria-label="'+pz.alt+' ('+(w==='a'?'cena de cima':'cena de baixo')+')" xmlns="http://www.w3.org/2000/svg">'+BGS[pz.bg]()+eItems(items)+marks+'</svg></div>';
}
function eCount(){return Object.keys(G.found).length;}
function eBotTurn(){
  gLater(function(){
    if(G.over||G.turn!==2)return;
    var left=[];ERROS[G.pz].diffs.forEach(function(d,i){if(!G.found[i])left.push(i);});
    if(Math.random()<ANI[G.a2].bp){
      var i=gpick(left);G.found[i]=2;G.sc[2]++;G.msg=gn(2)+' achou uma!';
      if(eCount()>=7)eFinish();
      renderMain();
      if(!G.over)eBotTurn();
    } else {G.turn=1;G.msg=gn(2)+' procurou e não achou.';renderMain();}
  },1100);
}
function eFinish(){G.over=1;G.msg='';gRewardCheck();}
function eTap(svg,e){
  if(G.game!=='erros'||G.step!=='play'||G.over||(gbot()&&G.turn===2))return;
  var r=svg.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*400,y=(e.clientY-r.top)/r.height*300;
  var hit=-1;
  ERROS[G.pz].diffs.forEach(function(d,i){if(hit<0&&!G.found[i]&&Math.hypot(x-d.x,y-d.y)<=(d.r||30))hit=i;});
  if(hit>=0){
    G.found[hit]=G.turn;G.sc[G.turn]++;G.msg='Achou!';
    if(eCount()>=7)eFinish();
    renderMain();
  } else {
    G.turn=gbot()?2:3-G.turn;G.msg='Aí não tem diferença.';
    renderMain();
    if(gbot())eBotTurn();
  }
}
function vErros(){
  var end=G.over?gEnd(gWinText()):'';
  return '<div class="view">'+gHead()+gScore(null)+gTimerHTML()+gTurn()+
   '<p class="meta">Toque, em qualquer uma das cenas, onde achar uma diferença. Achadas: <b>'+eCount()+' de 7</b></p>'+
   '<div class="g-scenes">'+eSVG('a')+eSVG('b')+'</div>'+end+'</div>';
}

/* ===== Caça-palavras ===== */
var WORDS_EASY=[['MEL'],['LUA'],['URSO'],['TOCA'],['RIO'],['SOL'],['FLOR'],['LOBO'],['PATO'],['OVO'],['ASA'],['LAGO'],['RAIZ'],['PEDRA'],['NINHO']].map(function(x){return {w:x[0],s:x[0]};});
var WORDS_HARD=[['RAPOSA'],['CORUJA'],['OURICO','OURIÇO'],['FLORESTA'],['VAGALUME'],['URSO'],['MEL'],['LUA'],['COELHO'],['ESQUILO'],['CASCATA'],['CAMINHO'],['FOLHAS'],['ARVORE','ÁRVORE'],['NINHO'],['LAGO'],['BORBOLETA'],['PASSARO','PÁSSARO'],['TOCA'],['COGUMELO'],['ABELHA'],['GAMBA']].map(function(x){return {w:x[0],s:x[1]||x[0]};});
function wPick(pool,n){var a=pool.slice(),o=[];while(o.length<n&&a.length)o.push(a.splice(Math.floor(Math.random()*a.length),1)[0]);return o;}
var D_EASY=[[0,1],[1,0],[1,1],[1,-1]],D_EASYDIAG=[[1,1],[1,-1]];
var D_HARD=[[0,1],[1,0],[1,1],[1,-1],[0,-1],[-1,0],[-1,-1],[-1,1]],D_HARDDIAG=[[1,1],[1,-1],[-1,1],[-1,-1]];
function wBuild(){
  var easy=S.profile.age==='3-5',N=easy?6:10,list=wPick(easy?WORDS_EASY:WORDS_HARD,easy?5:8),
      dirs=easy?D_EASY:D_HARD,diag=easy?D_EASYDIAG:D_HARDDIAG;
  for(var tries=0;tries<80;tries++){
    var g=[],ok=true,words=[],order=list.map(function(x,i){return i;}).sort(function(a,b){return list[b].w.length-list[a].w.length;});
    for(var i=0;i<N*N;i++)g.push('');
    var forced={};
    var pool=order.slice();for(var f=0;f<2;f++){var pi=Math.floor(Math.random()*pool.length);forced[pool[pi]]=1;pool.splice(pi,1);}
    for(var oi=0;oi<order.length&&ok;oi++){
      var k=order[oi],w=list[k].w,placed=false,dset=forced[k]?diag:dirs;
      for(var t=0;t<400&&!placed;t++){
        var d=gpick(dset),r=Math.floor(Math.random()*N),c=Math.floor(Math.random()*N);
        var er=r+d[0]*(w.length-1),ec=c+d[1]*(w.length-1);
        if(er<0||er>=N||ec<0||ec>=N)continue;
        var cells=[],fit=true;
        for(var j=0;j<w.length;j++){var idx=(r+d[0]*j)*N+(c+d[1]*j);if(g[idx]&&g[idx]!==w[j]){fit=false;break;}cells.push(idx);}
        if(!fit)continue;
        cells.forEach(function(idx,j){g[idx]=w[j];});
        words.push({w:w,s:list[k].s,cells:cells,by:0});placed=true;
      }
      if(!placed)ok=false;
    }
    if(ok){
      var ab='AAAEEEIOOURSLMCPTNBDFGV';
      for(var q=0;q<N*N;q++)if(!g[q])g[q]=ab[Math.floor(Math.random()*ab.length)];
      return {N:N,g:g,words:words.sort(function(a,b){return list.map(function(x){return x.w;}).indexOf(a.w)-list.map(function(x){return x.w;}).indexOf(b.w);})};
    }
  }
  return null;
}
function wStart(){
  var p=wBuild();gTimerStart(60);G.N=p.N;G.g=p.g;G.words=p.words;G.own={};G.turn=1;G.sc={1:0,2:0};G.over=0;G.msg='';
}
function wClaim(wi,p){
  var w=G.words[wi];w.by=p;G.sc[p]++;w.cells.forEach(function(c){G.own[c]=p;});
  if(G.words.every(function(x){return x.by;})){G.over=1;G.msg='';gRewardCheck();}
}
function wBotTurn(){
  gLater(function(){
    if(G.over||G.turn!==2)return;
    var left=[];G.words.forEach(function(w,i){if(!w.by)left.push(i);});
    if(Math.random()<ANI[G.a2].bp){
      wClaim(gpick(left),2);G.msg=gn(2)+' achou uma palavra!';renderMain();
      if(!G.over)wBotTurn();
    } else {G.turn=1;G.msg=gn(2)+' procurou e não achou.';renderMain();}
  },1200);
}
/* arrastar: da letra inicial até a final, em linha reta (horizontal, vertical ou diagonal) */
var WD=null;
function wLine(from,to){
  var N=G.N,r1=Math.floor(from/N),c1=from%N,r2=Math.floor(to/N),c2=to%N,dr=r2-r1,dc=c2-c1,ar=Math.abs(dr),ac=Math.abs(dc);
  if(!ar&&!ac)return [from];
  var sr,sc,n;
  if(ar>2*ac){sr=Math.sign(dr);sc=0;n=ar;}
  else if(ac>2*ar){sr=0;sc=Math.sign(dc);n=ac;}
  else{sr=Math.sign(dr);sc=Math.sign(dc);n=Math.min(ar,ac);if(!n)n=Math.max(ar,ac);}
  var line=[];
  for(var k=0;k<=n;k++){var r=r1+sr*k,c=c1+sc*k;if(r<0||r>=N||c<0||c>=N)break;line.push(r*N+c);}
  return line;
}
function wMark(line){
  var gw=document.querySelector('.g-words');if(gw)gw.style.setProperty('--pc',PCOL[G.turn]);
  document.querySelectorAll('.g-wc.drag').forEach(function(b){b.classList.remove('drag');});
  line.forEach(function(i){var b=document.querySelector('.g-wc[data-i="'+i+'"]');if(b)b.classList.add('drag');});
}
function wCommit(line){
  if(line.length<2){renderMain();return;}
  var str=line.map(function(c){return G.g[c];}).join(''),rev=str.split('').reverse().join(''),hit=-1;
  G.words.forEach(function(w,wi){if(!w.by&&hit<0&&(w.w===str||w.w===rev))hit=wi;});
  if(hit>=0){wClaim(hit,G.turn);G.msg='Achou '+G.words[hit].s+'!';renderMain();}
  else {
    G.turn=gbot()?2:3-G.turn;G.msg='Essa não é uma palavra da lista.';
    renderMain();if(gbot())wBotTurn();
  }
}
function wDown(e){
  var b=e.target.closest&&e.target.closest('.g-wc');
  if(!b||!G||G.game!=='palavras'||G.step!=='play'||G.over||(gbot()&&G.turn===2))return;
  e.preventDefault();
  WD={start:+b.dataset.i,line:[+b.dataset.i],id:e.pointerId};
  wMark(WD.line);
}
function wMove(e){
  if(!WD||e.pointerId!==WD.id)return;
  var el=document.elementFromPoint(e.clientX,e.clientY),b=el&&el.closest&&el.closest('.g-wc');
  if(!b)return;
  WD.line=wLine(WD.start,+b.dataset.i);wMark(WD.line);
}
function wUp(e){
  if(!WD||e.pointerId!==WD.id)return;
  var line=WD.line;WD=null;wCommit(line);
}
document.addEventListener('pointerdown',wDown);
document.addEventListener('pointermove',wMove);
document.addEventListener('pointerup',wUp);
document.addEventListener('pointercancel',function(){if(WD){WD=null;if(G&&G.game==='palavras')renderMain();}});
function vPalavras(){
  var N=G.N,cells=G.g.map(function(ch,i){
    var o=G.own[i];
    return '<button class="g-wc" data-i="'+i+'"'+(o?' style="background:'+PCOL[o]+'"':'')+' aria-label="Letra '+ch+', linha '+(Math.floor(i/N)+1)+', coluna '+(i%N+1)+'">'+ch+'</button>';
  }).join('');
  var list=G.words.map(function(w){
    return '<li class="'+(w.by?'ok':'')+'"'+(w.by?' style="background:'+PCOL[w.by]+'"':'')+'>'+(w.by?'✓ ':'')+w.s+'</li>';
  }).join('');
  var end=G.over?gEnd(gWinText()):'';
  return '<div class="view">'+gHead()+gScore(null)+gTimerHTML()+gTurn()+
   '<p class="meta">Arraste o dedo sobre as letras da palavra, em linha reta ou na diagonal.</p>'+
   '<div class="g-words'+(N>8?' big':'')+'" style="--n:'+N+'">'+cells+'</div><ul class="g-list">'+list+'</ul>'+end+'</div>';
}

/* ===== controle geral ===== */
function vGame(){
  sndWatch();
  if(!G||G.game!==S.detail.key)gnew(S.detail.key);
  if(G.step==='setup')return vGSetup();
  return {velha:vVelha,ppt:vPpt,memoria:vMem,erros:vErros,palavras:vPalavras}[G.game]();
}
function gStart(){
  G.step='play';G.tok=++GT;G.sc={1:0,2:0,0:0};G.first=0;
  if(G.game==='velha')vlStart();
  else if(G.game==='ppt'){G.phase='p1';G.r1=G.r2=null;}
  else if(G.game==='memoria')memStart();
  else if(G.game==='erros')eStart();
  else wStart();
  renderMain();irAoTopo();
}
function gAgain(){
  G.tok=++GT;G.msg='';
  if(G.game==='velha'){vlStart();}
  else if(G.game==='memoria'){memStart();}
  else if(G.game==='erros'){eStart();G.sc={1:0,2:0};}
  else if(G.game==='palavras'){wStart();}
  renderMain();
}
function gameAct(a,el){
  var v=el.dataset.v;
  if(a==='g_open'){var id=el.dataset.id;gate(GAMES[id].free,function(){gnew(id);S.detail={type:'game',key:id};S.hist=[];renderMain();irAoTopo();});}
  else if(a==='g_mode'){G.mode=v;renderMain();}
  else if(a==='g_a1'){G.a1=v;if(G.a2===v)G.a2=['raposa','urso','coruja','ourico','arara','macaco'].filter(function(k){return k!==v;})[0];renderMain();}
  else if(a==='g_a2'){G.a2=v;if(G.a1===v)G.a1=['raposa','urso','coruja','ourico','arara','macaco'].filter(function(k){return k!==v;})[0];renderMain();}
  else if(a==='g_sound'){sndToggle();renderMain();}
  else if(a==='g_music'){musToggle();renderMain();if(musOn())sndWatch();}
  else if(a==='g_start')gStart();
  else if(a==='g_setup'){G.step='setup';G.tok=++GT;renderMain();irAoTopo();}
  else if(a==='g_again')gAgain();
  else if(a==='g_cell'){if(!G.over&&!(gbot()&&G.turn===2))vlPlay(+el.dataset.i);}
  else if(a==='g_mem')memFlip(+el.dataset.i);
  else if(a==='g_peek')memShuffle();
  else if(a==='g_ppt')pptPick(v);
  else if(a==='g_pready'){G.phase='p2';renderMain();}
  else if(a==='g_pnext'){G.phase='p1';G.r1=G.r2=null;renderMain();}
}

/* ===== sons dos jogos (gerados no aparelho; só tocam dentro dos jogos) ===== */
var COL=null,SURL={},APOOL=[],APi=0,AUNL=false;
function sndOn(){try{return localStorage.getItem('clareira-som')!=='0';}catch(e){return true;}}
function sndToggle(){var on=!sndOn();try{localStorage.setItem('clareira-som',on?'1':'0');}catch(e){}if(on)sfx('pop');}
function tone(f,t0,d,type,vol){if(COL)COL.push([f,t0,d,type||'sine',vol||.14]);}
/* gera o som como um arquivo WAV na memória e toca num <audio>, como as gravações das sílabas (funciona mesmo com o iPhone no silencioso) */
function makeWav(notes){
  var R=22050,end=0;notes.forEach(function(n){end=Math.max(end,n[1]+n[2]+.05);});
  var N=Math.ceil(end*R),buf=new Float32Array(N);
  notes.forEach(function(n){
    var f=n[0],s0=Math.floor(n[1]*R),len=Math.floor((n[2]+.03)*R),ty=n[3],v=n[4]*3.2;
    for(var i=0;i<len&&s0+i<N;i++){
      var t=i/R,ph=2*Math.PI*f*t,x;
      x=ty==='square'?(Math.sin(ph)>=0?.6:-.6):ty==='triangle'?(2/Math.PI)*Math.asin(Math.sin(ph)):Math.sin(ph);
      var env=Math.min(1,t/.012)*Math.exp(-4.2*t/n[2]);
      buf[s0+i]+=x*env*v;
    }
  });
  var out=new DataView(new ArrayBuffer(44+N*2));
  function w(o,s){for(var i=0;i<s.length;i++)out.setUint8(o+i,s.charCodeAt(i));}
  w(0,'RIFF');out.setUint32(4,36+N*2,true);w(8,'WAVE');w(12,'fmt ');out.setUint32(16,16,true);out.setUint16(20,1,true);out.setUint16(22,1,true);out.setUint32(24,R,true);out.setUint32(28,R*2,true);out.setUint16(32,2,true);out.setUint16(34,16,true);w(36,'data');out.setUint32(40,N*2,true);
  for(var k=0;k<N;k++){var s=Math.max(-1,Math.min(1,buf[k]));out.setInt16(44+k*2,s*32767,true);}
  return URL.createObjectURL(new Blob([out.buffer],{type:'audio/wav'}));
}
/* o primeiro toque do usuário "destrava" 4 players de áudio (exigência do iPhone/Android) */
function sndUnlock(){
  if(AUNL)return;AUNL=true;
  var silent='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YQAAAAA=';
  for(var i=0;i<4;i++){var a=new Audio(silent);a.preload='auto';var p=a.play();if(p&&p.catch)p.catch(function(){AUNL=false;});APOOL.push(a);}
}
['pointerdown','touchend','click'].forEach(function(ev){document.addEventListener(ev,sndUnlock,true);});
var SFX={
 pop:function(){tone(520,0,.09,'sine');},
 flip:function(){tone(660,0,.07,'triangle');tone(880,.06,.08,'triangle');},
 found:function(){tone(660,0,.12,'sine');tone(880,.1,.14,'sine');tone(1175,.2,.18,'sine');},
 miss:function(){tone(240,0,.16,'triangle',.16);tone(180,.12,.2,'triangle',.16);},
 shuffle:function(){for(var i=0;i<9;i++)tone(300+Math.random()*500,i*.1,.07,'triangle',.08);},
 win:function(){[523,659,784,1047].forEach(function(f,i){tone(f,i*.13,.22,'triangle',.16);});tone(1047,.55,.5,'sine',.12);},
 lose:function(){[392,330,262].forEach(function(f,i){tone(f,i*.2,.3,'sine',.13);});},
 tie:function(){tone(392,0,.2,'sine');tone(392,.22,.3,'sine');},
 tick:function(){tone(1000,0,.05,'square',.06);}
};
function sfx(n){
  if(!sndOn()||!SFX[n])return;
  try{
    if(!SURL[n]){COL=[];SFX[n]();SURL[n]=makeWav(COL);COL=null;}
    var a=APOOL.length?APOOL[APi++%APOOL.length]:new Audio();
    a.src=SURL[n];a.currentTime=0;var p=a.play();if(p&&p.catch)p.catch(function(){});
  }catch(e){COL=null;}
}
/* observa o estado a cada desenho da tela e toca o som certo */
function sndWatch(){
  if(!G||G.step!=='play'){musStop();return;}
  if(G.over)musStop();else musStart();
  var p=G._sp||{},s1=G.sc?G.sc[1]+G.sc[2]:0;
  var c={sc:s1,turn:G.turn,up:G.up?G.up.length:0,over:G.over,shuf:G.shuf,bd:G.b?G.b.filter(Boolean).length:0,res:G.phase==='reveal'?G.res:-1,key:G.game+(G.tok||'')};
  if(p.key===c.key){
    if(G.over&&!p.over){
      if(G.sc[1]===G.sc[2])sfx('tie');
      else if(G.sc[1]>G.sc[2]||!gbot())sfx('win');
      else sfx('lose');
    } else if(c.shuf&&!p.shuf)sfx('shuffle');
    else if(c.sc>p.sc)sfx('found');
    else if(G.game==='velha'&&c.bd>p.bd)sfx('pop');
    else if(G.game==='memoria'&&c.up>p.up)sfx('flip');
    else if(G.game==='ppt'&&c.res>=0&&c.res!==p.res)sfx(c.res===1?'found':c.res===2?'miss':'pop');
    else if(c.turn!==p.turn&&(G.game==='erros'||G.game==='palavras'||G.game==='memoria')&&!G.over)sfx('miss');
  }
  G._sp=c;
}

/* ===== música de fundo dos jogos (melodia alegre gerada no aparelho, em repetição) ===== */
function musOn(){try{return localStorage.getItem('clareira-musica')!=='0';}catch(e){return true;}}
function musToggle(){var on=!musOn();try{localStorage.setItem('clareira-musica',on?'1':'0');}catch(e){}if(!on)musStop();}
var MUS=null,MURLS={},MUSN=5;
/* 5 músicas, uma para cada jogo; a cada vez que um jogo é aberto sorteia-se uma delas (pode repetir) */
var SONGS=[
 {step:.25,w:'triangle',v:.07,len:.5,bars:[[[4,7,9,7,4,2,0,2],0],[[0,4,7,4,9,7,4,0],-3],[[9,7,4,2,0,2,4,7],-7],[[2,7,9,7,4,2,0,null],-5],[[4,7,9,7,4,2,4,9],0],[[9,7,4,0,4,7,9,7],-3],[[12,9,7,4,7,9,7,4],-7],[[2,4,7,9,7,4,2,0],-5]]},
 {step:.2,w:'triangle',v:.07,len:.4,bars:[[[4,7,4,7,9,7,4,2],0],[[2,7,11,7,2,7,11,7],-5],[[4,9,12,9,4,9,12,9],-3],[[0,5,9,5,0,5,9,5],-7],[[7,4,7,12,11,9,7,4],0],[[7,11,14,11,7,11,14,11],-5],[[9,12,16,12,9,12,16,12],-3],[[5,9,12,9,7,5,4,2],-7]]},
 {step:.33,w:'sine',v:.1,len:.8,bars:[[[7,null,11,null,14,null,11,null],-5],[[11,null,7,null,4,null,7,null],-8],[[4,null,7,null,12,null,7,null],0],[[9,null,11,null,9,null,7,null],2],[[14,null,16,null,14,null,11,null],-5],[[11,null,14,null,11,null,7,null],-8],[[12,null,7,null,4,null,7,null],0],[[7,null,9,null,7,null,null,null],2]]},
 {step:.22,w:'triangle',v:.08,len:.2,bars:[[[9,9,12,9,5,5,9,null],-7],[[7,7,12,7,4,4,7,null],0],[[5,5,9,5,2,2,5,null],-2],[[9,12,14,12,9,5,9,null],-7],[[12,12,14,12,9,9,12,null],-7],[[11,11,12,11,7,7,11,null],0],[[10,10,14,10,5,5,10,null],-2],[[9,5,9,12,9,5,9,null],-7]]},
 {step:.22,w:'triangle',v:.075,len:.45,bars:[[[9,12,9,7,4,7,9,null],-3],[[7,11,7,4,2,4,7,null],-5],[[5,9,5,0,5,9,12,null],-7],[[4,8,11,8,4,8,11,null],-8],[[12,16,12,9,12,9,7,9],-3],[[11,14,11,7,11,7,4,7],-5],[[9,12,9,5,9,5,0,5],-7],[[8,11,8,4,8,11,12,null],-8]]}
];
function musNotes(i){
  var S0=SONGS[i],n=[],bar=S0.step*8;
  S0.bars.forEach(function(b,bi){
    var t0=bi*bar,root=130.81*Math.pow(2,b[1]/12);
    b[0].forEach(function(s,k){if(s!==null)n.push([523.25*Math.pow(2,s/12),t0+k*S0.step,S0.len,S0.w,S0.v]);});
    n.push([root,t0,bar*.48,'sine',.12]);n.push([root*1.5,t0+bar/2,bar*.46,'sine',.07]);
  });
  return n;
}
function musStart(){
  if(!musOn()||!AUNL||!G)return;
  try{
    var tk=G.track==null?0:G.track;
    if(!MURLS[tk])MURLS[tk]=makeWav(musNotes(tk));
    if(!MUS){MUS=new Audio();MUS.loop=true;MUS.volume=.35;}
    if(MUS._tk!==tk){MUS.pause();MUS.src=MURLS[tk];MUS._tk=tk;}
    if(MUS.paused){var p=MUS.play();if(p&&p.catch)p.catch(function(){});}
  }catch(e){}
}
function musStop(){try{if(MUS&&!MUS.paused)MUS.pause();}catch(e){}}
setInterval(function(){
  var inGame=S&&S.detail&&S.detail.type==='game'&&typeof G!=='undefined'&&G&&G.step==='play'&&!G.over;
  if(!inGame)musStop();
},600);
