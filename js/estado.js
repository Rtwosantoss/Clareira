'use strict';
/* ---------- estado ---------- */
var KEY='clareira-v1';
var S={world:(function(){try{return localStorage.getItem('clareira-world')==='folclore'?'folclore':'floresta'}catch(x){return 'floresta'}})(),act:null,tab:'inicio',detail:null,filter:'todas',color:'#E8742A',hist:[],
  profile:{name:'',age:'3-5'},sub:false,stickers:{},read:{},songs:{},paint:{},
  trace:{kind:'pre',pid:'reta',letter:'A',lower:false,cursive:false,name:''}};
(function load(){
  try{var r=localStorage.getItem(KEY); if(r){var o=JSON.parse(r);
    ['profile','sub','stickers','read','songs'].forEach(function(k){ if(o[k]!==undefined) S[k]=o[k]; }); if(o.paint3!==undefined) S.paint=o.paint3; /* paint3: mapas de pintura refeitos em 26/10; pinturas antigas não batem mais */
    if(!o.pmFolclore)['curupira','boto','saci','mula','iara','lobisomem'].forEach(function(k){delete S.paint[k];}); /* mapas do Folclore refeitos em 28/10 */}}catch(e){}
  var h=(location.hash||'').slice(1);
  if(['inicio','historias','pais','atividades','selos','planos'].indexOf(h)>=0) S.tab=h;
})();
function save(){try{localStorage.setItem(KEY,JSON.stringify({profile:S.profile,sub:S.sub,stickers:S.stickers,read:S.read,songs:S.songs,paint3:S.paint,pmFolclore:1}))}catch(e){}}

var TABS=[
 {id:'inicio',l:'Início',i:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'},
 {id:'historias',l:'Histórias',i:'<path d="M5 4h14v16H7a2 2 0 0 1-2-2z"/><path d="M5 18a2 2 0 0 1 2-2h12"/>'},
 {id:'pais',l:'Pais',i:'<circle cx="9" cy="7" r="3"/><path d="M3 20v-2a5 5 0 0 1 10 0v2"/><circle cx="17.5" cy="11" r="2"/><path d="M15 20v-.5a2.8 2.8 0 0 1 5.6 0v.5"/>'},
 {id:'atividades',l:'Atividades',i:'<path d="M4 20l1-4L16 5a2 2 0 0 1 3 3L8 19z"/><path d="M14 7l3 3"/>'},
 {id:'selos',l:'Selos',i:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14.2L7 22l5-3 5 3-1.5-7.8"/>'},
 {id:'planos',l:'Completo',i:'<polygon points="12,3 14.6,9 21,9.6 16,14 17.6,21 12,17.5 6.4,21 8,14 3,9.6 9.4,9"/>'}
];
var LOCKSVG='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="2"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>';
var CHECK='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9"/></svg>';
function star(on){return '<svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><polygon points="12,2.5 14.9,8.8 21.7,9.5 16.6,14.1 18.1,20.8 12,17.3 5.9,20.8 7.4,14.1 2.3,9.5 9.1,8.8" style="fill:'+(on?'var(--sun)':'none')+';stroke:var(--ink2);stroke-width:1.6;stroke-linejoin:round"/></svg>';}
var BACK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';

/* ---------- utilitários ---------- */
function toast(m){var t=$('#toast');var d=document.createElement('div');d.textContent=m;t.appendChild(d);setTimeout(function(){d.remove()},3400);}
function award(id){
  if(S.stickers[id])return;
  var before=WORLDS.filter(function(w){return worldOpen(w.id);}).map(function(w){return w.id;});
  S.stickers[id]=1; save();
  var s=STICKERS.filter(function(x){return x.id===id})[0]; toast('Novo selo: '+s.n);
  WORLDS.forEach(function(w){if(worldOpen(w.id)&&before.indexOf(w.id)<0)setTimeout(function(){toast('Mundo novo aberto: '+w.n+'!');},900);});
}
var pending=null;
function gate(free,fn){ if(free||S.sub){fn();return;} pending=fn; openSheet(); }
function openSheet(){
  var sh=$('#sheet'); sh.hidden=false;
  sh.innerHTML='<div class="scrim" data-act="sheetclose"></div><div class="panel" role="dialog" aria-modal="true" aria-labelledby="shT">'+
   '<h2 id="shT">Esse conteúdo é do app completo</h2>'+
   '<p>Pagamento único de '+LOJA.preco+', sem mensalidade e sem anúncios. Libera tudo na Clareira:</p>'+
   '<ul><li>Todas as histórias, com perguntas para conversar depois</li><li>Livros curtos para os pais sobre sono, birra, medos e escrita</li><li>Todos os desenhos, letras, jogos e músicas educativas</li></ul>'+
   avisoEntrega()+
   '<div class="row"><button class="btn fox" id="shGo" data-act="comprar">Quero o app completo</button><button class="btn ghost" data-act="gocode">Já comprei, tenho um código</button><button class="btn ghost" data-act="sheetclose">Agora não</button></div>'+
   '<p class="note">Garantia de 7 dias: se não gostar, devolvemos o valor.</p></div>';
  $('#shGo').focus();
}
function closeSheet(){var sh=$('#sheet');sh.hidden=true;sh.innerHTML='';pending=null;}
function lockTag(free){return (!free&&!S.sub)?'<span class="lock">'+LOCKSVG+'App completo</span>':'';}

function applyWorld(){if(S.world==='folclore'&&(!worldOpen('folclore')||!S.sub))S.world='floresta';document.documentElement.setAttribute('data-world',S.world);if(typeof skinWorld==='function')skinWorld(S.world);try{localStorage.setItem('clareira-world',S.world)}catch(x){}}
