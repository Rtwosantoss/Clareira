'use strict';
/* ---------- vogais e sílabas (com som) ---------- */
var VOW=[{l:'A',s:'a',w:'ABELHA',e:'🐝'},{l:'E',s:'e',w:'ELEFANTE',e:'🐘'},{l:'I',s:'i',w:'ILHA',e:'🏝️'},{l:'O',s:'oh',w:'OVO',e:'🥚'},{l:'U',s:'u',w:'UVA',e:'🍇'}];
var VMAP={A:'a',E:'e',I:'i',O:'o',U:'u'};
var CONS={
 B:{s:'AEIOU',w:[['BANANA','🍌'],['BEBÊ','👶'],['BICICLETA','🚲'],['BOLA','⚽'],['BULE','🫖']]},
 M:{s:'AEIOU',w:[['MALA','🧳'],['MESA','🪑'],['MICO','🐒'],['MOTO','🏍️'],['MUNDO','🌎']]},
 P:{s:'AEIOU',w:[['PATO','🦆'],['PERA','🍐'],['PIPA','🪁'],['POTE','🍯'],['PUMA','🐆']]},
 C:{s:'AEIOU',w:[['CASA','🏠'],['CEBOLA','🧅'],['CIRCO','🎪'],['COELHO','🐰'],['CUBO','🧊']]},
 D:{s:'AEIOU',w:[['DADO','🎲'],['DEDO','☝️'],['DISCO','💿'],['DOCE','🍬'],['DUCHA','🚿']]},
 F:{s:'AEIOU',w:[['FADA','🧚'],['FESTA','🎉'],['FIO','🧵'],['FOGO','🔥'],['FUSCA','🚗']]},
 G:{s:'AEIOU',w:[['GATO','🐱'],['GELO','🧊'],['GIRAFA','🦒'],['GOTA','💧']]},
 L:{s:'AEIOU',w:[['LATA','🥫'],['LEÃO','🦁'],['LIVRO','📖'],['LOBO','🐺'],['LUA','🌙']]},
 N:{s:'AEIOU',w:[['NAVIO','🚢'],['NEVE','❄️'],['NINHO','🪺'],['NOITE','🌃'],['NUVEM','☁️']]},
 S:{s:'AEIOU',w:[['SAPO','🐸'],['SELO','✉️'],['SINO','🔔'],['SOL','☀️'],['SUCO','🧃']]},
 T:{s:'AEIOU',w:[['TARTARUGA','🐢'],['TESOURA','✂️'],['TIGRE','🐯'],['TOMATE','🍅'],['TUBARÃO','🦈']]},
 V:{s:'AEIOU',w:[['VACA','🐄'],['VELA','🕯️'],['VIOLÃO','🎸'],['VOVÓ','👵'],['VULCÃO','🌋']]},
 H:{s:'AEIOU',w:[['HAMBÚRGUER','🍔'],['HELICÓPTERO','🚁'],['HIPOPÓTAMO','🦛'],['HORTA','🥕']]},
 J:{s:'AEIOU',w:[['JACARÉ','🐊'],['JEANS','👖'],['JIBOIA','🐍'],['JOANINHA','🐞'],['JUJUBA','🍬']]},
 Q:{p:'QU',s:'AEIO',w:[['QUADRO','🖼️'],['QUEIJO','🧀'],['QUIBE','🥙']]},
 R:{s:'AEIOU',w:[['RATO','🐭'],['REI','👑'],['RIO','🏞️'],['ROSA','🌹'],['RUA','🛣️']]},
 X:{s:'AEIOU',w:[['XADREZ','♟️'],['XERIFE','🤠'],['XÍCARA','☕']]},
 Z:{s:'AEIOU',w:[['ZEBRA','🦓'],['ZERO','0️⃣'],['ZÍPER','🤐']]}
};
/* sílaba = prefixo da letra (QU para o Q) + vogal */
function syl(c,v){return (CONS[c].p||c)+v;}
var CKEYS=Object.keys(CONS),CFREE='BMP';
function sylSpeech(c,v){var m={A:'á',E:'ê',I:'i',O:'ô',U:'ú'};return (CONS[c].p||c).toLowerCase()+m[v]+'.';}
function sayMk(t){
  if(!('speechSynthesis' in window)){toast('Este aparelho não tem voz para falar. Tente em outro navegador.');return null;}
  var u=new SpeechSynthesisUtterance(t);u.lang='pt-BR';u.rate=.7;u.pitch=1.15;
  var vs=speechSynthesis.getVoices(),br=vs.filter(function(x){return /^pt[-_]BR/i.test(x.lang);});
  if(!br.length)br=vs.filter(function(x){return /^pt/i.test(x.lang);});
  var fem=/luciana|francisca|maria|vit[oó]ria|thalita|camila|google|feminin|female/i,mal=/daniel|felipe|antonio|ant[oô]nio|male|masculin|ricardo|jorge/i;
  var v=br.filter(function(x){return fem.test(x.name)&&!mal.test(x.name);})[0]||br.filter(function(x){return !mal.test(x.name);})[0]||br[0];
  if(v)u.voice=v;
  return u;
}
/* gravações em audio/ (vogais/a.wav, silabas/ba.wav); o que não tiver gravação usa a voz do aparelho */
var GRAV={};
'a e i o u'.split(' ').forEach(function(x){GRAV['vogal-'+x]=1;});
'ba be bi bo bu ca ce ci co cu da de di do du fa fe fi fo fu ga ge gi go gu ja je ji jo ju ka ke ki ko ku la le li lo lu ma me mi mo mu na ne ni no nu pa pe pi po pu qua que qui quo ra re ri ro ru sa se si so su ta te ti to tu va ve vi vo vu xa xe xi xo xu za ze zi zo zu'.split(' ').forEach(function(x){GRAV['silaba-'+x]=1;});
for(var gi=0;gi<=10;gi++)GRAV['num-'+gi]=1;
function gravSrc(k){var nm=/^num-(\d+)$/.exec(k||'');if(nm)return 'audio/numeros/'+nm[1]+'.mp3';var h=/^silaba-h([aeiou])$/.exec(k||'');if(h)k='vogal-'+h[1]; /* H não tem som: HA soa como A */
  if(!k||!GRAV[k])return null;var p=k.split('-');return 'audio/'+(p[0]==='vogal'?'vogais':'silabas')+'/'+p[1]+'.wav';}
/* as gravações são baixadas antes e tocadas de um blob: o servidor do claude.ai não atende o player de áudio direto (Safari exige pedidos por partes) */
var GURL={},GPROM={},AEL=null,TOK=0;
function gravLoad(src){
  if(GURL[src])return Promise.resolve(GURL[src]);
  if(!GPROM[src]){
    GPROM[src]=fetch(src).then(function(r){
      if(!r.ok||/text\/html/.test(r.headers.get('content-type')||''))throw new Error('sem gravação');
      return r.arrayBuffer();
    }).then(function(b){return GURL[src]=URL.createObjectURL(new Blob([b],{type:/\.mp3$/.test(src)?'audio/mpeg':'audio/wav'}));});
    GPROM[src].catch(function(){delete GPROM[src];});
  }
  return GPROM[src];
}
function gravPreload(keys){keys.forEach(function(k){var s=gravSrc(k);if(s)gravLoad(s).catch(function(){});});}
function stopAll(){TOK++;try{speechSynthesis.cancel();}catch(e){}if(AEL){AEL.onended=AEL.onerror=null;AEL.pause();}}
function speak(t,done){
  var u=sayMk(t);if(!u)return false;
  if(done)u.onend=done;
  speechSynthesis.speak(u);
  return true;
}
function sayOne(t,k,done){
  var src=gravSrc(k);
  if(!src)return speak(t,done);
  var tok=TOK,falhou=false;
  var fallback=function(){if(tok!==TOK||falhou)return;falhou=true;speak(t,done);};
  var play=function(url){
    if(tok!==TOK)return;
    var a=AEL||(AEL=new Audio());
    a.onended=function(){if(tok===TOK&&done)done();};
    a.onerror=fallback;
    a.src=url;
    var p=a.play();if(p&&p.catch)p.catch(fallback);
  };
  if(GURL[src])play(GURL[src]);else gravLoad(src).then(play,fallback);
  return true;
}
function say(t,el){
  stopAll();
  if(!sayOne(t,el&&el.dataset.a))return;
  S.sayN=(S.sayN||0)+1;if(S.sayN>=10)award('estudioso');
  if(el){el.classList.add('on');setTimeout(function(){el.classList.remove('on');},900);}
}
function sayAll(){
  var c=S.trace.cons||'B',vs=CONS[c].s.split(''),i=0;
  stopAll();
  var mark=function(v){document.querySelectorAll('.sbtn.on').forEach(function(b){b.classList.remove('on');});var b=v&&document.querySelector('.sbtn[data-v="'+v+'"]');if(b)b.classList.add('on');};
  (function next(){
    if(i>=vs.length){setTimeout(function(){mark(null);},150);return;}
    var v=vs[i++];mark(v);
    if(!sayOne(sylSpeech(c,v),'silaba-'+syl(c,v).toLowerCase(),function(){setTimeout(next,250);}))mark(null);
  })();
}
function vSound(){
  var T=S.trace,body='';
  if(T.kind==='numeros')return vNums();
  if(T.kind==='vogais'){
    body='<div class="vgrid">'+VOW.map(function(v,vi){
      return '<div class="vcard vc'+vi+'"><button class="vbig" data-act="say" data-t="'+v.s+'" data-a="vogal-'+v.l.toLowerCase()+'" aria-label="Ouvir a vogal '+v.l+'"><span class="big">'+v.l+'</span><span class="low">'+v.l.toLowerCase()+'</span><span class="spk" aria-hidden="true">🔊</span></button>'+
        '<button class="vex" data-act="say" data-t="'+v.w.toLowerCase()+'" aria-label="Ouvir a palavra '+v.w.toLowerCase()+'"><span class="em">'+v.e+'</span><span><b>'+v.w.charAt(0)+'</b>'+v.w.slice(1).toLowerCase()+'</span></button></div>';
    }).join('')+'</div>';
  } else {
    var c=T.cons&&CONS[T.cons]?T.cons:'B',C=CONS[c];
    var lk='<svg class="lk" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="2"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>';
    body='<div class="chips" role="group" aria-label="Letra">'+CKEYS.map(function(k){return '<button class="chip ctile" data-act="cons" data-v="'+k+'" aria-pressed="'+(c===k)+'">'+k+(CFREE.indexOf(k)<0&&!S.sub?lk:'')+'</button>';}).join('')+'</div>'+
      '<div class="sgrid" style="--k:'+C.s.length+'">'+C.s.split('').map(function(v){return '<button class="sbtn vc'+'AEIOU'.indexOf(v)+'" data-act="say" data-t="'+sylSpeech(c,v)+'" data-a="silaba-'+syl(c,v).toLowerCase()+'" data-v="'+v+'" aria-label="Ouvir '+syl(c,v).toLowerCase()+'"><b>'+syl(c,v)+'</b><span>'+syl(c,v).toLowerCase()+'</span></button>';}).join('')+'</div>'+
      '<div class="row"><button class="btn fox" data-act="sayall">🔊 Ouvir todas</button></div>'+
      '<h2 style="margin:6px 0 0">Palavras com '+c+'</h2><div class="sw-words">'+C.w.map(function(w){return '<button class="wbtn" data-act="say" data-t="'+w[0].toLowerCase()+'" aria-label="Ouvir '+w[0].toLowerCase()+'"><span class="em">'+w[1]+'</span><span><b>'+w[0].slice(0,(C.p||c).length+1)+'</b>'+w[0].slice((C.p||c).length+1)+'</span></button>';}).join('')+'</div>';
  }
  gravPreload(T.kind==='vogais'?VOW.map(function(v){return 'vogal-'+v.l.toLowerCase();}):CONS[c].s.split('').map(function(v){return 'silaba-'+syl(c,v).toLowerCase();}));
  return body;
}

/* ---------- números (ouvir, contar e treinar) ---------- */
var NUMS=[['0','zero','🥚'],['1','um','🍎'],['2','dois','🐞'],['3','três','🌼'],['4','quatro','🐝'],['5','cinco','🍓'],['6','seis','🦋'],['7','sete','🍄'],['8','oito','⭐'],['9','nove','🐟'],['10','dez','🍒']];
function sayNum(el){
  stopAll();
  var t=el&&el.dataset.t;if(!t)return;
  sayOne(t,el.dataset.a);
  S.numN=(S.numN||0)+1;if(S.numN>=5)award('contador');
  if(el){el.classList.add('on');setTimeout(function(){el.classList.remove('on');},900);}
}
function sayNumAll(){
  stopAll();var i=0;
  var mark=function(n){document.querySelectorAll('.ncard.on').forEach(function(b){b.classList.remove('on');});var b=n!=null&&document.querySelector('.ncard[data-n="'+n+'"]');if(b){b.classList.add('on');b.scrollIntoView&&b.scrollIntoView({block:'nearest',behavior:'smooth'});}};
  (function next(){
    if(i>10){setTimeout(function(){mark(null);},200);award('contador');return;}
    var n=i++;mark(n);
    if(!sayOne(NUMS[n][1],'num-'+n,function(){setTimeout(next,450);}))mark(null);
  })();
}
function vNums(){
  gravPreload(NUMS.map(function(n){return 'num-'+n[0];}));
  var cards=NUMS.map(function(n,i){
    var k=+n[0],dots=k?Array(k+1).join(n[2]):'';
    return '<button class="ncard nc'+(i%5)+'" data-act="num" data-n="'+n[0]+'" data-a="num-'+n[0]+'" data-t="'+n[1]+'" aria-label="Ouvir o número '+n[1]+'"><span class="nd">'+n[0]+'</span><span class="nn">'+n[1]+'</span><span class="ne" aria-hidden="true">'+(dots||'—')+'</span></button>';
  }).join('');
  return '<div class="ngrid">'+cards+'</div><div class="row"><button class="btn fox" data-act="numall">🔊 Contar até 10</button><button class="btn ghost" data-act="numtrace" data-v="1">✍️ Treinar a escrever</button></div>';
}
