'use strict';
/* ---------- views ---------- */
function traceThumb(kind){
  if(kind==='pre') return '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="300" style="fill:var(--paper)"/><path d="M30 100 q42 -64 85 0 t85 0 t85 0 t85 0" style="fill:none;stroke:#2F7A4C;stroke-width:8;stroke-dasharray:2 15;stroke-linecap:round"/><path d="M30 215 l42 -56 l42 56 l42 -56 l42 56 l42 -56 l42 56 l42 -56" style="fill:none;stroke:#2F7A4C;stroke-width:8;stroke-dasharray:2 15;stroke-linecap:round;stroke-linejoin:round"/><circle cx="30" cy="100" r="11" fill="#2F9E63"/><circle cx="30" cy="215" r="11" fill="#2F9E63"/></svg>';
  var tx=kind==='letra'?'Aa':(S.profile.name.trim()?esc(S.profile.name.trim().slice(0,6)):'Mia');
  return '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="300" style="fill:var(--paper)"/><text x="200" y="215" text-anchor="middle" style="font:700 170px Andika,sans-serif;fill:rgba(47,122,76,.16);stroke:#2F7A4C;stroke-width:4;stroke-dasharray:3 11;stroke-linecap:round">'+tx+'</text></svg>';
}
function actCard(kind,key){
  if(kind==='cal'){var dk=S.profile.age==='3-5'?'vogais':'silabas';
    return '<button class="card tcard" data-act="trace" data-v="'+dk+'"><div class="cover wide">'+gArt('estudos',1)+'</div><div class="cbody"><p class="eyebrow">Aprender</p><h3>Estudos</h3><p class="meta">Vogais, sílabas com som, letras para traçar e o nome da criança</p></div></button>';}
  if(kind==='paint') return '<button class="card tcard" data-act="paint" data-id="'+key+'"><div class="cover">'+'<canvas class="pthumb" data-pk="'+key+'" width="'+PDIM[key][0]+'" height="'+PDIM[key][1]+'" aria-hidden="true"></canvas>'+lockTag(pinfo(key).free)+'</div><div class="cbody"><p class="eyebrow">Pintar</p><h3>'+pinfo(key).name+'</h3><p class="meta">Toque numa parte do desenho para colorir</p></div></button>';
  var T={pre:['Pré-escrita','Linhas, ondas e laços para soltar a mão','3 a 5 anos'],letra:['Letras','Pinte por cima do contorno de cada letra','6 a 8 anos'],nome:['Meu nome','Treine escrever o nome da criança','Todas as idades']}[kind];
  return '<button class="card tcard" data-act="trace" data-v="'+kind+'"><div class="cover" style="background:var(--paper)">'+traceThumb(key)+'</div><div class="cbody"><p class="eyebrow">Caligrafia</p><h3>'+T[0]+'</h3><p class="meta">'+T[1]+' · '+T[2]+'</p></div></button>';
}
function storyCard(s){
  return '<button class="card scard" data-act="story" data-id="'+s.id+'"><div class="cover wide">'+storyCover(s)+lockTag(s.free)+(S.read[s.id]?'<span class="done">Lida</span>':'')+'</div><div class="cbody"><h3>'+esc(s.t)+'</h3><p class="meta">'+(s.world==='folclore'?'🌀 Folclore · ':'')+s.theme+' · '+s.min+' min · '+s.age.replace('-','–')+' anos</p></div></button>';
}
function bookCard(g,i,mini){
  return '<button class="book" data-act="guide" data-id="'+g.id+'" style="background:'+BOOKC[i%BOOKC.length]+'"><span class="tag">'+g.tag+'</span><h3>'+esc(g.t)+'</h3><span class="mins">'+g.min+' min de leitura</span>'+lockTag(g.free)+'</button>';
}

function stickerGrid(max){
  var list=stList(S.world);
  if(max)list=list.filter(function(x){return S.stickers[x.id];}).concat(list.filter(function(x){return !S.stickers[x.id];})).slice(0,max);
  return list.map(function(x){var on=S.stickers[x.id];
    return '<div class="card sticker'+(on?'':' off')+'"><div class="disc">'+art(x.a,{thumb:true})+'</div><b>'+x.n+'</b><span class="meta">'+(on?'Conquistado':x.h)+'</span></div>';}).join('');
}
function vSelos(){
  var n=nSelos(),tot=stList('floresta').length,nxt=WORLDS.filter(function(w){return !w.soon&&!worldOpen(w.id);})[0],prog='';
  if(nxt){var pc=Math.min(100,Math.round(n/nxt.need*100));
    prog='<div class="selprog"><p><b>Próximo mundo: '+nxt.n+'</b> '+nxt.e+'</p><div class="pbar" role="progressbar" aria-valuemin="0" aria-valuemax="'+nxt.need+'" aria-valuenow="'+Math.min(n,nxt.need)+'"><i style="width:'+pc+'%"></i></div><p class="meta">Faltam '+(nxt.need-n)+(nxt.need-n===1?' selo':' selos')+' para abrir.</p></div>';}
  else prog='<div class="selprog"><p><b>Todos os mundos disponíveis estão abertos!</b> 🎉</p><p class="meta">Savana e Oceano chegam em breve.</p></div>';
  if(S.world==='folclore')prog='';
  return '<div class="view"><div class="sec"><h1>Meus selos</h1><p class="lead">Você conquistou <b>'+nSelosW(S.world)+' de '+stList(S.world).length+'</b> selos '+(S.world==='folclore'?'do Folclore':'da floresta')+'. Leia, pinte, estude e jogue para ganhar mais.</p></div>'+prog+
   worldsSection()+'<section class="sec"><h2>Selos '+(S.world==='folclore'?'do folclore':'da floresta')+'</h2><div class="stickers">'+stickerGrid()+'</div></section></div>';
}
function worldsSection(){
  var n=nSelos();
  var cards=WORLDS.map(function(w){
    var open=worldOpen(w.id),st;
    if(w.soon)st='Em breve';
    else if(w.id==='folclore'&&!S.sub)st='🔒 App completo';
    else if(open&&w.ready)st='Aberto';
    else if(open)st='Aberto! As lendas chegam em breve';
    else st='🔒 Faltam '+(w.need-n)+(w.need-n===1?' selo':' selos');
    return '<button class="world'+(w.id===S.world?' cur':'')+(open?' open':' lock')+(w.soon?' soon':'')+'" data-act="world" data-v="'+w.id+'" style="--c1:'+w.c1+';--c2:'+w.c2+'"><span class="we" aria-hidden="true">'+w.e+'</span><b>'+w.n+'</b><span class="ws">'+st+'</span></button>';
  }).join('');
  return '<section class="sec"><h2>Mundos da Clareira</h2><p class="lead">Você tem '+n+(n===1?' selo':' selos')+'. Quanto mais selos, mais mundos se abrem.</p><div class="worlds">'+cards+'</div></section>';
}
function vInicio(){
  var h=new Date().getHours(), g=h<12?'Bom dia':h<18?'Boa tarde':'Boa noite';
  var nm=S.profile.name.trim(), d=Math.floor(Date.now()/864e5);
  var pool=STORIES.filter(function(s){return s.age===S.profile.age&&storyWorld(s)===S.world&&worldOpen(storyWorld(s))}), st=pool[d%pool.length];
  var gi=d%GUIDES.length, gd=GUIDES[gi];
  var act=(d%2===0)?actCard('paint',pkeys()[d%pkeys().length]):actCard('cal');
  var ban=S.sub?'':'<div class="banner"><p><b>Quer tudo liberado?</b> App completo por '+LOJA.preco+', pagamento único, sem mensalidade e com garantia de 7 dias.</p><button class="btn fox" data-act="tab" data-v="planos">Ver o app completo</button></div>';
  return '<div class="view">'+
  '<section class="hero"><div class="hero-body"><p class="eyebrow">'+(S.world==='folclore'?'Clareira do Folclore, lendas do Brasil':'Clareira, a floresta de histórias')+'</p>'+
   '<h1>'+g+', <span id="hello-name">'+(nm?esc(nm):'pequeno explorador')+'</span></h1>'+
   '<label class="eyebrow" for="kidname">Nome da criança</label>'+
   '<input class="nameinput" id="kidname" maxlength="16" autocomplete="off" placeholder="Ex.: Helena" value="'+esc(S.profile.name)+'">'+
   '<div class="hchips" role="group" aria-label="Faixa etária">'+
   ['3-5','6-8'].map(function(a){return '<button class="hchip" data-act="age" data-v="'+a+'" aria-pressed="'+(S.profile.age===a)+'">'+a.replace('-','–')+' anos</button>';}).join('')+
   '</div></div><div class="hero-art">'+(S.world==='folclore'?art('curupira',{thumb:true}):art('raposa',{thumb:true}))+'</div></section>'+installBanner()+(S.world==='folclore'?'<section class="sec"><h2>Os amigos do Folclore</h2><div class="folkrow">'+Object.keys(FOLK).map(function(k){return '<span><i>'+(CUT[k]?'<img src="'+CUT[k]+'" alt="">':FOLK[k].e)+'</i>'+FOLK[k].n+'</span>'}).join('')+'</div></section>':'')+
  worldsSection()+
  '<section class="sec"><h2>Hoje na Clareira</h2><div class="grid3">'+
   storyCard(st).replace('<div class="cbody">','<div class="cbody"><p class="eyebrow">Para ler juntos</p>')+act+
   '<button class="card tcard" data-act="guide" data-id="'+gd.id+'"><div class="cbody" style="padding:22px 20px;gap:10px;flex:1"><p class="eyebrow">Dica de 5 minutos para os pais</p><h3>'+esc(gd.t)+'</h3><p>'+esc(gd.today)+'</p></div></button>'+
  '</div></section>'+
  '<section class="sec"><h2>Selos '+(S.world==='folclore'?'do folclore':'da floresta')+'</h2><p class="lead">Você tem '+nSelosW(S.world)+' de '+stList(S.world).length+' selos.</p><div class="stickers">'+stickerGrid(4)+'</div><button class="btn ghost" data-act="tab" data-v="selos">Ver todos os selos</button></section>'+ban+'</div>';
}

function vHistorias(){
  var f=S.filter, list=STORIES.filter(function(s){return storyWorld(s)===S.world&&worldOpen(storyWorld(s))&&(f==='todas'||s.age===f)}), fk=worldById('folclore'), lockfk=(S.sub&&S.world==='floresta'&&!worldOpen('folclore'))?'<div class="selprog"><p><b>🌀 Mundo do Folclore</b></p><p class="meta">🔒 Faltam '+(fk.need-nSelos())+(fk.need-nSelos()===1?' selo':' selos')+' para abrir 6 lendas brasileiras. Leia, pinte e jogue para ganhar selos!</p></div>':'';
  return '<div class="view"><div class="sec"><h1>Histórias</h1><p class="lead">Contos curtos dos amigos da Clareira, para ler em voz alta e conversar depois.</p></div>'+
  '<div class="chips" role="group" aria-label="Filtrar por idade">'+[['todas','Todas'],['3-5','3–5 anos'],['6-8','6–8 anos']].map(function(x){return '<button class="chip" data-act="filter" data-v="'+x[0]+'" aria-pressed="'+(f===x[0])+'">'+x[1]+'</button>';}).join('')+'</div>'+
  '<div class="grid">'+list.map(storyCard).join('')+'</div>'+folcloreTeaser()+lockfk+'</div>';
}
function vStory(){
  var s=STORIES.filter(function(x){return x.id===S.detail.id})[0], p=S.detail.page, last=p===s.pages.length-1;
  var dots=s.pages.map(function(_,i){return '<i class="'+(i<=p?'on':'')+'"></i>';}).join('');
  var talk=last?'<div class="talk"><h3>Conversem sobre a história</h3><ul>'+s.talk.map(function(q){return '<li>'+esc(q)+'</li>';}).join('')+'</ul></div>':'';
  return '<div class="view"><button class="back" data-act="back">'+BACK+'Histórias</button><article class="reader">'+
   (SCENES[s.id]&&SCENES[s.id][p]?'<div class="scenebox"'+(SCENEIMG[s.id]&&SCENEIMG[s.id][p]&&sceneRatio(s.id,p)?' style="aspect-ratio:'+sceneRatio(s.id,p)+'"':'')+'>'+sceneSVG(s.id,p)+'</div>':'<div class="rcover">'+art(s.a,{thumb:true})+'</div>')+
   '<div><p class="eyebrow">'+s.theme+' · '+s.age.replace('-','–')+' anos</p><h1>'+esc(s.t)+'</h1></div>'+
   '<div class="dots" aria-label="Página '+(p+1)+' de '+s.pages.length+'" role="img">'+dots+'</div>'+
   '<p class="rtext">'+esc(s.pages[p])+'</p>'+
   '<div class="rnav"><button class="btn ghost" data-act="prev"'+(p===0?' disabled':'')+'>Voltar</button>'+(last?'<button class="btn fox" data-act="back">Terminei</button>':'<button class="btn" data-act="next">Próxima página</button>')+'</div>'+talk+
  '</article></div>';
}
function vPais(){
  return '<div class="view"><div class="sec"><h1>Livros para os pais</h1><p class="lead">Leituras curtas, práticas e sem julgamento sobre o dia a dia com crianças de 3 a 8 anos.</p></div>'+
  '<div class="books">'+GUIDES.map(bookCard).join('')+'</div>'+
  '<p class="disclaimer">Conteúdo educativo. Não substitui a avaliação de pediatra, psicólogo ou educador.</p></div>';
}
function vGuide(){
  var i=0,g=GUIDES.filter(function(x,k){if(x.id===S.detail.id){i=k;return true}return false})[0];
  return '<div class="view"><button class="back" data-act="back">'+BACK+'Livros para os pais</button><article class="reader">'+
   '<div class="book bookmini" style="background:'+BOOKC[i%BOOKC.length]+';cursor:default;aspect-ratio:auto;min-height:150px"><span class="tag">'+g.tag+'</span><h3 style="font-size:28px">'+esc(g.t)+'</h3><span class="mins">'+g.min+' min de leitura</span></div>'+
   '<p class="lead">'+esc(g.lead)+'</p>'+
   '<div class="glist">'+g.blocks.map(function(b){return '<section><h3>'+esc(b.h)+'</h3><ul>'+b.l.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></section>';}).join('')+'</div>'+
   '<div class="callout"><p class="eyebrow">Faça hoje, 5 minutos</p><p>'+esc(g.today)+'</p></div>'+
   '<p class="disclaimer">Conteúdo educativo. Não substitui a avaliação de pediatra, psicólogo ou educador.</p></article></div>';
}
function miniCard(act,h,cover,lock){return '<button class="card tcard mini" '+act+'><div class="cover">'+cover+(lock||'')+'</div><div class="cbody"><h3>'+h+'</h3></div></button>';}
var CATS={
 pintar:{n:'Pintar',d:'Escolha um desenho e coloque cor',cv:function(){var k=pkeys()[0];return '<canvas class="pthumb" data-pk="'+k+'" width="'+PDIM[k][0]+'" height="'+PDIM[k][1]+'" aria-hidden="true"></canvas>';},
  list:function(){return pkeys().map(function(k){return miniCard('data-act="paint" data-id="'+k+'"',pinfo(k).name.split(',')[0],'<canvas class="pthumb" data-pk="'+k+'" width="'+PDIM[k][0]+'" height="'+PDIM[k][1]+'" aria-hidden="true"></canvas>',lockTag(pinfo(k).free));}).join('');}},
 letras:{n:'Estudos',d:'Vogais, sílabas, números, caligrafia e o seu nome',cv:function(){return gArt('estudos',1);},
  list:function(){return [['vogais','Som das vogais'],['silabas','Sílabas'],['numeros','Números'],['pre','Caligrafia'],['nome','Meu nome']].map(function(x){return miniCard('data-act="trace" data-v="'+x[0]+'"',x[1],gArt({vogais:'vogais',silabas:'silabas',numeros:'numeros',pre:'caligrafia',nome:'nome'}[x[0]]));}).join('');}},
 musica:{n:'Música',d:'Cante junto: letras, números, cores e o Hino',cv:function(){return '<div class="mus-cv" aria-hidden="true"><span>🎵</span><span>🎶</span></div>';},
  cls:'songlist',list:function(){return songsNow().map(songRow).join('');}},
 jogos:{n:'Jogos',d:'Contra um bicho ou em dois',cv:function(){return gArt('velha',1);},
  list:function(){var E={velha:'❌⭕',ppt:'✊✋✌️',memoria:'🃏',erros:'🔍',palavras:'ABC'};return GKEYS.map(function(k){return miniCard('data-act="g_open" data-id="'+k+'"',GAMES[k].n,gArt(k),lockTag(GAMES[k].free));}).join('');}}
};
function vAtividades(){
  if(S.act&&CATS[S.act]){var c=CATS[S.act];
    return '<div class="view"><button class="back" data-act="catback">'+BACK+'Atividades</button><div class="sec"><h1>'+c.n+'</h1><p class="lead">'+c.d+'</p></div><div class="'+(c.cls||'minigrid')+'">'+c.list()+'</div></div>';}
  return '<div class="view"><div class="sec"><h1>Atividades</h1><p class="lead">Escolha uma categoria.</p></div><div class="catgrid">'+Object.keys(CATS).map(function(k){var c=CATS[k];return '<button class="card tcard catcard" data-act="cat" data-v="'+k+'"><div class="cover">'+c.cv()+'</div><div class="cbody"><h3>'+c.n+'</h3><p class="meta">'+c.d+'</p></div></button>';}).join('')+'</div></div>';
}
function vAtividadesOld(){
  return '<div class="view"><div class="sec"><h1>Atividades</h1><p class="lead">Pintar, jogar, aprender letras e sílabas e escrever o próprio nome. Dedo, mouse ou caneta funcionam.</p></div>'+
  '<section class="sec"><h2>Pintar</h2><div class="grid">'+pkeys().map(function(k){return actCard('paint',k);}).join('')+'</div></section>'+
  '<section class="sec"><h2>Estudos</h2><div class="grid">'+actCard('cal')+'</div></section>'+
  '<section class="sec"><h2>Jogos</h2><p class="lead">Contra um bicho ou em dois, passando o aparelho.</p><div class="grid">'+GKEYS.map(gameCard).join('')+'</div></section></div>';
}

/* vitrine do Folclore na demonstração: o pai vê o que ganha com o app completo */
function folcloreTeaser(){
  if(S.sub||S.world!=='floresta')return '';
  var fl=STORIES.filter(function(s){return storyWorld(s)==='folclore';});
  if(!fl.length)return '';
  return '<section class="sec"><h2>🌀 Mundo do Folclore</h2><p class="lead">'+fl.length+' lendas brasileiras contadas com carinho. Disponíveis no app completo.</p><div class="grid">'+fl.map(storyCard).join('')+'</div></section>';
}
