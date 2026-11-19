'use strict';
/* ---------- render ---------- */
function renderChrome(){
  if(S.sub&&S.tab==='planos'){S.tab='inicio';S.detail=null;}
  $('#nav').innerHTML=TABS.filter(function(t){return !(S.sub&&t.id==='planos');}).map(function(t){return '<button data-act="tab" data-v="'+t.id+'"'+(S.tab===t.id?' aria-current="page"':'')+'><svg viewBox="0 0 24 24" aria-hidden="true">'+t.i+'</svg>'+t.l+'</button>';}).join('');
}
function renderMain(){
  var d=S.detail,h;
  TR=null;musicStop();
  if(d){h=d.type==='story'?vStory():d.type==='song'?vSong():d.type==='guide'?vGuide():d.type==='paint'?vPaint():d.type==='game'?vGame():vTrace();}
  else h={inicio:vInicio,historias:vHistorias,pais:vPais,atividades:vAtividades,selos:vSelos,planos:vPlanos}[S.tab]();
  $('#main').innerHTML=h;
  if(d&&d.type==='trace')initTrace();
  if(d&&d.type==='song')songInit();
  drawPaintCanvases();
}
var TEMAS=['auto','claro','escuro'];
var TEMA_ICO={auto:'<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>',claro:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',escuro:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'};
function temaAtual(){try{var t=localStorage.getItem('clareira-tema');return TEMAS.indexOf(t)>=0?t:'auto';}catch(e){return 'auto';}}
function applyTema(){var t=temaAtual(),r=document.documentElement;if(t==='claro')r.setAttribute('data-theme','light');else if(t==='escuro')r.setAttribute('data-theme','dark');else r.removeAttribute('data-theme');
  var b=document.getElementById('themebtn');if(!b){b=document.createElement('button');b.id='themebtn';b.className='themebtn';b.setAttribute('data-act','theme');var gb=document.getElementById('gearbtn');gb.parentNode.insertBefore(b,gb);}
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+TEMA_ICO[t]+'</svg>';var tt='Tema: '+(t==='auto'?'automático':t==='claro'?'claro':'escuro')+' (toque para mudar)';b.title=tt;b.setAttribute('aria-label',tt);
}
function renderAll(){renderChrome();renderMain();}
function irAoTopo(){window.scrollTo(0,0);}

/* ---------- ações ---------- */
function paintRegion(cv,i){
  var key=S.detail.key;
  var f=S.paint[key]||(S.paint[key]={});
  S.hist.push({key:key,i:i,prev:f[i]});
  f[i]=S.color;pmDraw(cv,key);save();
  var n=Object.keys(f).filter(function(k){return f[k].toUpperCase()!=='#FFFFFF';}).length;
  if(n>=6)award('pintor');
  var big=Object.keys(S.paint).filter(function(pk){var ff=S.paint[pk];return Object.keys(ff).filter(function(k){return ff[k].toUpperCase()!=='#FFFFFF';}).length>=6;}).length;
  if(big>=3)award('colorido');
}
function openStory(id){var s=STORIES.filter(function(x){return x.id===id})[0];if(!S.sub&&storyWorld(s)==='folclore'){gate(false,function(){});return;}if(!worldOpen(storyWorld(s))){toast('Esse mundo ainda está fechado. Ganhe mais selos!');return;}gate(s.free,function(){S.detail={type:'story',id:id,page:0};renderMain();irAoTopo();});}
function openGuide(id){var g=GUIDES.filter(function(x){return x.id===id})[0];gate(g.free,function(){S.detail={type:'guide',id:id};renderMain();irAoTopo();});}
function openPaint(key){gate(pinfo(key).free,function(){S.detail={type:'paint',key:key};S.hist=[];renderMain();irAoTopo();});}
function openTrace(kind){
  S.trace.kind=kind;if(!S.trace.name)S.trace.name=S.profile.name;
  S.detail={type:'trace'};renderMain();irAoTopo();
}
function storyPage(delta){
  var d=S.detail,s=STORIES.filter(function(x){return x.id===d.id})[0];
  d.page=Math.max(0,Math.min(s.pages.length-1,d.page+delta));
  if(d.page===s.pages.length-1){S.read[s.id]=1;save();award('leitor');if(Object.keys(S.read).length>=3)award('leitor3');if(Object.keys(S.read).length>=5)award('leitor5');if(Object.keys(S.read).length>=8)award('leitor8');if(s.sticker)award(s.sticker);if(Object.keys(S.read).filter(function(id){var q=STORIES.filter(function(x){return x.id===id})[0];return q&&q.world==='folclore';}).length>=3)award('lendas');}
  renderMain();irAoTopo();
}

document.addEventListener('click',function(e){
  var pcv=e.target.closest&&e.target.closest('#paintcv');
  if(pcv&&S.detail&&S.detail.type==='paint'){var li=pmLabelAt(pcv,e);if(li>=0)paintRegion(pcv,li);return;}
  var gsv=e.target.closest&&e.target.closest('.g-scene');
  if(gsv&&S.detail&&S.detail.type==='game'){eTap(gsv,e);return;}
  var el=e.target.closest('[data-act]');if(!el)return;
  var a=el.dataset.act,v=el.dataset.v,id=el.dataset.id,T=S.trace;
  if(a.indexOf('g_')===0){gameAct(a,el);return;}
  if(a==='settings'){openSettings();return;}
  if(a==='setmusic'){bgToggle();settingsRefresh();return;}
  if(a==='volm'||a==='volp'){bgSetVol(BG.vol+(a==='volp'?.1:-.1));settingsRefresh();return;}
  if(a==='settema'){try{localStorage.setItem('clareira-tema',v)}catch(x){}applyTema();settingsRefresh();return;}
  if(a==='theme'){var n=TEMAS[(TEMAS.indexOf(temaAtual())+1)%3];try{localStorage.setItem('clareira-tema',n)}catch(x){}applyTema();toast('Tema: '+(n==='auto'?'automático (segue o aparelho)':n==='claro'?'claro':'escuro'));}
  else if(a==='tab'){ if(el.tagName==='A')e.preventDefault(); S.tab=v;S.detail=null;S.act=null;renderAll();irAoTopo(); }
  else if(a==='world'){
    var w=worldById(v);
    if(w.soon)toast(w.n+': chega em breve!');
    else if(!S.sub&&v==='folclore')gate(false,function(){});
    else if(!worldOpen(v))toast('Faltam '+(w.need-nSelos())+' selos para abrir '+w.n+'. Leia, pinte e jogue para ganhar!');
    else if(!w.ready)toast(w.n+' já está aberto. As histórias chegam em breve!');
    else {S.world=v;applyWorld();S.tab='inicio';S.detail=null;S.act=null;S.filter='todas';renderAll();irAoTopo();toast(v==='folclore'?'🌀 Bem-vindo ao Folclore!':'🌳 De volta à floresta!');}
  }
  else if(a==='cat'){S.act=v;renderMain();irAoTopo();}
  else if(a==='catback'){S.act=null;renderMain();irAoTopo();}
  else if(a==='back'){S.detail=null;renderMain();irAoTopo();}
  else if(a==='age'){S.profile.age=v;save();renderMain();}
  else if(a==='filter'){S.filter=v;renderMain();}
  else if(a==='story')openStory(id);
  else if(a==='song'){var sg=songById(id);gate(sg.free,function(){S.detail={type:'song',id:id};renderMain();irAoTopo();});}
  else if(a==='songplay')songToggle();
  else if(a==='songloop')songLoop(el);
  else if(a==='syncmark')syncMark();
  else if(a==='syncback')syncBack();
  else if(a==='syncreset')syncReset();
  else if(a==='synccopy')syncCopy();
  else if(a==='guide')openGuide(id);
  else if(a==='paint')openPaint(id);
  else if(a==='trace')openTrace(v);
  else if(a==='next')storyPage(1);
  else if(a==='prev')storyPage(-1);
  else if(a==='color'){S.color=v;document.querySelectorAll('.sw').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.v===v));});}
  else if(a==='undo'){
    var key=S.detail.key,k=-1;for(var j=S.hist.length-1;j>=0;j--){if(S.hist[j].key===key){k=j;break;}}
    if(k<0){toast('Nada para desfazer');return;}
    var h=S.hist.splice(k,1)[0],f=S.paint[key]||(S.paint[key]={});
    if(h.prev===undefined)delete f[h.i];else f[h.i]=h.prev;
    var pc=document.getElementById('paintcv');if(pc)pmDraw(pc,key);save();
  }
  else if(a==='clear'){S.paint[S.detail.key]={};S.hist=S.hist.filter(function(x){return x.key!==S.detail.key;});save();renderMain();}
  else if(a==='tkind'){gate(true,function(){T.kind=v;if(v==='nome'&&!T.name)T.name=S.profile.name;renderMain();});}
  else if(a==='say'){say(el.dataset.t,el);}
  else if(a==='sayall'){sayAll();}
  else if(a==='num'){sayNum(el);}
  else if(a==='numall'){sayNumAll();}
  else if(a==='numtrace'){T.kind='letra';T.letter=v;T.lower=false;T.cursive=false;renderMain();irAoTopo();}
  else if(a==='cons'){gate(CFREE.indexOf(v)>=0,function(){T.cons=v;renderMain();});}
  else if(a==='pid'){gate(PAT[v].free,function(){T.pid=v;renderMain();});}
  else if(a==='letter'){gate(FREEL.indexOf(v)>=0,function(){T.letter=v;renderMain();});}
  else if(a==='lower'){T.lower=!T.lower;renderMain();}
  else if(a==='cursive'){T.cursive=!T.cursive;renderMain();}
  else if(a==='brush'){T.color=v;document.querySelectorAll('.sw').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.v===v));});}
  else if(a==='tclear'){if(TR){TR.strokes=[];paintTrace();resetTraceResult();}}
  else if(a==='comprar')comprar();
  else if(a==='unlock')tryUnlock();
  else if(a==='gocode'){closeSheet();S.tab='planos';S.detail=null;S.act=null;renderAll();irAoTopo();}
  else if(a==='unsub'){S.sub=false;save();closeSheet();S.tab='inicio';S.detail=null;applyWorld();renderAll();irAoTopo();toast('App completo removido deste aparelho');}
  else if(a==='sheetclose')closeSheet();
});
document.addEventListener('input',function(e){
  if(e.target.id==='songseek'){songSeek(e.target.value);return;}
  if(e.target.id==='kidname'){S.profile.name=e.target.value;save();var h=$('#hello-name');if(h)h.textContent=e.target.value.trim()||'pequeno explorador';}
  else if(e.target.id==='tname'){S.trace.name=e.target.value;if(TR){TR.strokes=[];paintTrace();resetTraceResult();}}
});
document.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.id==='codein'){tryUnlock();return;}
  if(e.key==='Escape'&&!$('#sheet').hidden)closeSheet();});

Object.keys(CUT).forEach(function(k){document.documentElement.style.setProperty('--i-'+k,'url('+CUT[k]+')');});
var _lk=linkUnlock();
applyTema();applyWorld();renderAll();
if(_lk)setTimeout(function(){toast('App completo liberado! Bom proveito 🎉');},400);
