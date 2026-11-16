'use strict';
/* ---------- músicas cantadas ----------
   Para cada música, coloque o áudio em  audio/musicas/<id>.mp3
   Sem o arquivo, a música aparece com a letra e o aviso "áudio em breve".
   t (opcional): segundos em que cada linha começa. Sem t, as linhas se dividem pela duração do áudio.
   w: 'folclore' mostra a música só no mundo Folclore; sem w aparece em todos os mundos. */
var SONGS=[
 {id:'vogais',t:'As cinco vogais',a:'coruja',theme:'Vogais',free:true,pend:true,
  L:['A, A, A, a abelha vai voar','E, E, E, o elefante quer brincar','I, I, I, a ilha fica no mar','O, O, O, o ovo no ninho a chocar','U, U, U, a uva doce pra provar','A, E, I, O, U','vamos todos cantar!','A, E, I, O, U!']},
 {id:'numeros',t:'Conta comigo, de 1 a 10',a:'urso',theme:'Números',free:true,pend:true,
  L:['Um, um, um, só um sol a brilhar','Dois, dois, dois, dois patinhos a nadar','Três, três, três, três sapinhos a pular','Quatro, quatro, quatro, abelhas a zumbir','Cinco, cinco, cinco, estrelas a surgir','Seis, seis, seis, borboletas a dançar','Sete, sete, sete, cogumelos no lugar','Oito, oito, oito, peixinhos no riacho','Nove, nove, nove, pássaros no galho','Dez, dez, dez, contamos até dez!']},
 {id:'dias',t:'Os sete dias da semana',a:'arara',theme:'Dias da semana',free:false,pend:true,
  L:['Domingo é dia de passear','segunda é dia de começar','Terça é dia de aprender','quarta é dia de crescer','Quinta é dia de brincar','sexta é dia de cantar','Sábado é dia de festa','e a semana vai recomeçar!']},
 {id:'banho',t:'Banho de Rock',a:'raposa',theme:'Higiene',free:false,pend:true,L:[]},
 {id:'dentes',t:'Escova, escova',a:'urso',theme:'Higiene',free:false,pend:true,
  L:['Escova, escova, os dentinhos','de cima, de baixo, de lado','Escova a língua também','que o sorriso fica encantado','De manhã e antes de dormir','a escova vem passear','Dentes limpos e fortes','é só cuidar e escovar!']},
 {id:'hino',t:'Hino Nacional Brasileiro',a:'arara',img:'img/musicas/hino.jpg',theme:'Símbolos do Brasil',free:true,st:5,en:3,brk:[11, 25, 36],L:["Ouviram do Ipiranga às margens plácidas", "De um povo heróico o brado retumbante,", "E o sol da Liberdade, em raios fúlgidos,", "Brilhou no céu da Pátria nesse instante.", "Se o penhor dessa igualdade", "Conseguimos conquistar com braço forte,", "Em teu seio, ó Liberdade,", "Desafia o nosso peito a própria morte!", "Ó Pátria amada,", "Idolatrada,", "Salve! Salve!", "Brasil, um sonho intenso, um raio vívido", "De amor e de esperança à terra desce,", "Se em teu formoso céu, risonho e límpido,", "A imagem do Cruzeiro resplandece.", "Gigante pela própria natureza,", "És belo, és forte, impávido colosso,", "E o teu futuro espelha essa grandeza.", "Terra adorada,", "Entre outras mil,", "És tu, Brasil,", "Ó Pátria amada!", "Dos filhos deste solo és mãe gentil,", "Pátria amada,", "Brasil!", "Deitado eternamente em berço esplêndido,", "Ao som do mar e à luz do céu profundo,", "Fulguras, ó Brasil, florão da América", "Iluminado ao sol do Novo Mundo!", "Do que a Terra mais garrida", "Teus risonhos, lindos campos têm mais flores;", "“Nossos bosques têm mais vida”,", "“Nossa vida” no teu seio “mais amores”.", "Ó Pátria amada,", "Idolatrada,", "Salve, Salve!", "Brasil, de amor eterno seja símbolo", "O lábaro que ostentas estrelado,", "E diga o verde-louro desta flâmula", "- Paz no futuro e glória no passado.", "Mas, se ergues da justiça a clava forte,", "Verás que um filho teu não foge à luta,", "Nem teme, quem te adora, a própria morte.", "Terra adorada", "Entre outras mil,", "És tu, Brasil,", "Ó Pátria amada!", "Dos filhos deste solo és mãe gentil,", "Pátria amada,", "Brasil!"],
  info:'O Hino Nacional é a música que representa o Brasil. Quando ele toca em cerimônias, a gente fica de pé, em silêncio e com respeito, como fazemos com a bandeira. Ouçam juntos e conversem: o que vocês sentem quando ouvem o hino?'}
];
function songById(id){return SONGS.filter(function(x){return x.id===id})[0];}
function songsNow(){return SONGS.filter(function(s){return !s.w||s.w===S.world;});}
var MU={a:null,url:{},times:[],loop:false};
function songSrc(s){return 'audio/musicas/'+s.id+'.mp3';}
function songLoad(s){
  var src=songSrc(s);
  if(MU.url[src])return Promise.resolve(MU.url[src]);
  return fetch(src).then(function(r){
    if(!r.ok||/text\/html/.test(r.headers.get('content-type')||''))throw new Error('sem áudio');
    return r.arrayBuffer();
  }).then(function(b){return MU.url[src]=URL.createObjectURL(new Blob([b],{type:'audio/mpeg'}));});
}
function musicStop(){
  if(MU.a){MU.a.onended=MU.a.ontimeupdate=MU.a.onloadedmetadata=null;try{MU.a.pause();}catch(e){}MU.a=null;}
}
function songCard(s){
  return miniCard('data-act="song" data-id="'+s.id+'"',esc(s.t),'<div class="song-cv">'+art(s.a,{thumb:true})+'<span class="song-note" aria-hidden="true">♪</span></div>',lockTag(s.free));
}
function songRow(s){
  return '<button class="card songrow" data-act="song" data-id="'+s.id+'"><span class="sr-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span><span class="sr-t"><b>'+esc(s.t)+'</b><span class="meta">'+esc(s.theme)+(s.w==='folclore'?' · 🌀 Folclore':'')+'</span></span>'+lockTag(s.free)+'</button>';
}
function fmtT(x){x=Math.max(0,Math.floor(x||0));return Math.floor(x/60)+':'+('0'+(x%60)).slice(-2);}
function vSong(){
  var s=songById(S.detail.id);
  return '<div class="view"><button class="back" data-act="back">'+BACK+'Música</button><article class="reader" id="songbox">'+
   '<div class="rcover songcover'+(s.img?' flag':'')+'">'+(s.img?'<img src="'+s.img+'" alt="Bandeira do Brasil">':art(s.a,{thumb:true}))+'</div>'+
   '<div><p class="eyebrow">'+esc(s.theme)+'</p><h1 id="songtitle">'+esc(s.t)+'</h1></div>'+
   '<div class="player" id="player" hidden><button class="songplay" id="songplay" data-act="songplay" aria-label="Tocar"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="ic-play" d="M8 5v14l11-7z"/><path class="ic-pause" d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg></button>'+
    '<input type="range" id="songseek" min="0" max="100" step="0.1" value="0" aria-label="Posição da música"><span class="stime" id="stime">0:00</span>'+
    '<button class="songloop" id="songloop" data-act="songloop" aria-pressed="false" aria-label="Repetir"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/></svg></button></div>'+
   '<p class="meta songmsg" id="songmsg">Carregando a música...</p>'+
   (s.info?'<p class="rtext">'+esc(s.info)+'</p>':'')+
   (s.pend?'':'<div class="lyrics" id="lyrics">'+s.L.map(function(l,i){return '<p data-i="'+i+'"'+(s.brk&&s.brk.indexOf(i)>=0?' class="sp"':'')+'>'+esc(l)+'</p>';}).join('')+'</div>')+
  '</article></div>';
}
function songSaved(id){try{return JSON.parse(localStorage.getItem('clareira-sync-'+id)||'null');}catch(e){return null;}}
function songTimes(s,dur){
  var sv=songSaved(s.id);if(sv&&sv.length===s.L.length)return sv;
  if(s.tm&&s.tm.length===s.L.length)return s.tm;
  var n=s.L.length,st=s.st||0,span=Math.max(1,dur-st-(s.en||0)),w=s.L.map(function(l){return l.length+8;}),tot=w.reduce(function(a,b){return a+b;},0),t=[],acc=0;
  for(var i=0;i<n;i++){t.push(st+span*acc/tot);acc+=w[i];}return t;
}
function songInit(){
  var s=songById(S.detail.id),msg=document.getElementById('songmsg');
  songLoad(s).then(function(url){
    if(!S.detail||S.detail.id!==s.id)return;
    var a=new Audio(url);MU.a=a;
    a.onloadedmetadata=function(){
      MU.times=songTimes(s,a.duration);
      var sk=document.getElementById('songseek');if(sk)sk.max=a.duration;
      var p=document.getElementById('player');if(p)p.hidden=false;if(msg)msg.textContent='Toque no botão e cante junto!';
    };
    a.ontimeupdate=songTick;
    a.onended=function(){songEnd(s);};
  },function(){if(msg)msg.textContent=s.L.length?'🎵 O áudio desta música chega em breve. Enquanto isso, leiam a letra juntos!':'🎵 O áudio desta música chega em breve.';});
}
function songTick(){
  var a=MU.a;if(!a)return;
  var sk=document.getElementById('songseek');if(sk&&document.activeElement!==sk)sk.value=a.currentTime;
  var tt=document.getElementById('stime');if(tt)tt.textContent=fmtT(a.currentTime)+' / '+fmtT(a.duration);
  var k=-1;for(var i=0;i<MU.times.length;i++){if(MU.times[i]<=a.currentTime)k=i;}
  var ps=document.querySelectorAll('#lyrics p'),cur=document.querySelector('#lyrics p.on');
  if(!ps.length||(cur&&+cur.dataset.i===k))return;
  if(cur)cur.classList.remove('on');
  if(k>=0){ps[k].classList.add('on');if(ps[k].scrollIntoView)ps[k].scrollIntoView({block:'nearest',behavior:'smooth'});}
}
function songSetPlay(on){var b=document.getElementById('songplay');if(b){b.classList.toggle('on',on);b.setAttribute('aria-label',on?'Pausar':'Tocar');}}
function songEnd(s){
  if(!S.songs[s.id]){S.songs[s.id]=1;save();}
  award('cantor');if(Object.keys(S.songs).length>=3)award('coral');
  if(MU.loop&&MU.a){MU.a.currentTime=0;MU.a.play();return;}
  songSetPlay(false);var c=document.querySelector('#lyrics p.on');if(c)c.classList.remove('on');
}
function songToggle(){
  var a=MU.a;if(!a)return;
  if(a.paused){stopAll();var p=a.play();if(p&&p.catch)p.catch(function(){});songSetPlay(true);}
  else{a.pause();songSetPlay(false);}
}
function songLoop(el){MU.loop=!MU.loop;el.setAttribute('aria-pressed',String(MU.loop));}
function songSeek(v){if(MU.a)MU.a.currentTime=+v;}

/* ---------- modo sincronizar (5 toques rápidos no título da música) ---------- */
var SY=null,TT={n:0,t:0};
document.addEventListener('click',function(e){
  if(!e.target.closest||!e.target.closest('#songtitle'))return;
  var now=Date.now();TT.n=(now-TT.t<900)?TT.n+1:1;TT.t=now;
  if(TT.n>=5){TT.n=0;syncOpen();}
});
function syncOpen(){
  var s=songById(S.detail&&S.detail.id);if(!s||!s.L.length||!MU.a){toast('Esta música não tem letra ou áudio para sincronizar.');return;}
  if(document.getElementById('syncbox'))return;
  SY={i:0,t:[]};
  var d=document.createElement('div');d.id='syncbox';d.className='syncbox';
  d.innerHTML='<p class="eyebrow">Modo sincronizar</p><p class="meta">1) Toque em ▶ e ouça. 2) Toque no botão grande <b>na hora em que começar a cantar</b> o verso mostrado. Se errar, toque em Voltar um verso.</p>'+
   '<p class="synccur" id="synccur"></p><button class="btn fox syncbig" data-act="syncmark">Começou este verso</button>'+
   '<div class="row"><button class="btn ghost" data-act="syncback">Voltar um verso</button><button class="btn ghost" data-act="syncreset">Recomeçar</button></div>'+
   '<textarea id="syncout" readonly rows="4" placeholder="Os tempos aparecem aqui quando terminar"></textarea><button class="btn ghost" data-act="synccopy">Copiar tempos</button>';
  var p=document.getElementById('player');p.parentNode.insertBefore(d,p.nextSibling);
  MU.a.currentTime=0;syncShow();
}
function syncShow(){
  var s=songById(S.detail.id),c=document.getElementById('synccur');if(!c)return;
  c.textContent=SY.i<s.L.length?(SY.i+1)+'/'+s.L.length+': '+s.L[SY.i]:'Pronto! Toque em Copiar tempos e me mande.';
  document.querySelectorAll('#lyrics p').forEach(function(p,k){p.classList.toggle('on',k===SY.i);});
  var cur=document.querySelector('#lyrics p.on');if(cur&&cur.scrollIntoView)cur.scrollIntoView({block:'nearest',behavior:'smooth'});
}
function syncMark(){
  var s=songById(S.detail.id);if(!SY||!MU.a||SY.i>=s.L.length)return;
  SY.t[SY.i]=Math.max(0,Math.round((MU.a.currentTime-0.15)*100)/100);SY.i++;
  if(SY.i>=s.L.length){try{localStorage.setItem('clareira-sync-'+s.id,JSON.stringify(SY.t));}catch(e){}MU.times=SY.t.slice();document.getElementById('syncout').value=JSON.stringify(SY.t);}
  syncShow();
}
function syncBack(){if(SY&&SY.i>0){SY.i--;SY.t.length=SY.i;syncShow();}}
function syncReset(){if(!SY)return;SY.i=0;SY.t=[];var o=document.getElementById('syncout');if(o)o.value='';if(MU.a)MU.a.currentTime=0;syncShow();}
function syncCopy(){
  var o=document.getElementById('syncout');if(!o||!o.value){toast('Marque todos os versos primeiro.');return;}
  o.select();try{navigator.clipboard.writeText(o.value).then(function(){toast('Tempos copiados!');},function(){document.execCommand('copy');toast('Tempos copiados!');});}catch(e){document.execCommand('copy');toast('Tempos copiados!');}
}
