'use strict';
/* ---------- música de fundo + configurações ----------
   O loop fica em audio/fundo.mp3. Começa no primeiro toque (navegadores bloqueiam som automático),
   fica baixinho e se cala sozinho quando toca música, hino, voz ou jogo. A escolha da família é guardada no aparelho. */
var BG={a:null,on:true,started:false,vol:.55,cur:0,t:null};
(function(){try{BG.on=localStorage.getItem('clareira-musica')!=='0';var v=parseFloat(localStorage.getItem('clareira-vol'));if(v>=0&&v<=1)BG.vol=v;}catch(e){}})();
function bgSetVol(v){BG.vol=Math.round(Math.max(0,Math.min(1,v))*20)/20;try{localStorage.setItem('clareira-vol',String(BG.vol));}catch(e){}if(BG.on)bgStart();}
document.addEventListener('input',function(e){if(e.target.id==='bgvol'){bgSetVol(e.target.value/100);var o=document.getElementById('bgvolo');if(o)o.textContent=Math.round(BG.vol*100)+'%';}});
function bgEl(){
  if(!BG.a){var a=new Audio('audio/fundo.mp3');a.loop=true;a.preload='auto';a.volume=0;BG.a=a;BG.cur=0;}
  return BG.a;
}
function bgBusy(){/* 2 = silêncio total, 1 = abaixa, 0 = livre */
  try{
    if(typeof S!=='undefined'&&S.detail&&(S.detail.type==='story'||S.detail.type==='game'||S.detail.type==='song'))return 2;/* lendo, jogando ou ouvindo música: sem música de fundo */
    if(typeof MU!=='undefined'&&MU.a&&!MU.a.paused)return 2;
    if(typeof MUS!=='undefined'&&MUS&&!MUS.paused)return 2;
    if('speechSynthesis' in window&&speechSynthesis.speaking)return 2;
    if(typeof AEL!=='undefined'&&AEL&&!AEL.paused&&!AEL.ended)return 2;
    if(typeof APOOL!=='undefined'&&APOOL.some(function(x){return !x.paused&&!x.ended&&x.currentTime>0;}))return 1;
  }catch(e){}
  return 0;
}
function bgTick(){
  var a=BG.a;if(!a)return;
  var want=0;
  if(BG.on&&!document.hidden){var b=bgBusy();want=b===2?0:b===1?BG.vol*.3:BG.vol;}
  BG.cur+=(want-BG.cur)*.25;if(Math.abs(want-BG.cur)<.01||(want===0&&BG.cur<.03))BG.cur=want;
  try{a.volume=Math.max(0,Math.min(1,BG.cur));}catch(e){}
  if(BG.cur<=0&&!a.paused&&want===0)a.pause();
  else if(want>0&&a.paused&&BG.started){var p=a.play();if(p&&p.catch)p.catch(function(){});}
}
function bgStart(){
  if(BG.started||!BG.on)return;
  var a=bgEl(),p=a.play();BG.started=true;
  if(p&&p.catch)p.catch(function(){BG.started=false;});
  if(!BG.t)BG.t=setInterval(bgTick,120);
}
['pointerdown','touchend','keydown'].forEach(function(ev){document.addEventListener(ev,function f(){bgStart();if(BG.started)document.removeEventListener(ev,f,true);},true);});
document.addEventListener('visibilitychange',bgTick);
function bgToggle(){
  BG.on=!BG.on;try{localStorage.setItem('clareira-musica',BG.on?'1':'0');}catch(e){}
  if(BG.on){BG.started=false;bgStart();}
  toast(BG.on?'Música de fundo ligada':'Música de fundo desligada');
}
function openSettings(){
  var sh=$('#sheet');sh.hidden=false;
  sh.innerHTML='<div class="scrim" data-act="sheetclose"></div><div class="panel" role="dialog" aria-modal="true" aria-labelledby="shT" id="setpanel"></div>';
  settingsRefresh();var c=$('#setclose');if(c)c.focus();
}
function settingsRefresh(){
  var p=$('#setpanel');if(!p)return;
  var t=temaAtual();
  function seg(v,l){return '<button type="button" data-act="settema" data-v="'+v+'" aria-pressed="'+(t===v)+'">'+l+'</button>';}
  p.innerHTML='<h2 id="shT">Configurações</h2>'+
   '<div class="setrow"><span><b>Música de fundo</b><span class="meta">Toca baixinho enquanto a criança explora</span></span><button type="button" class="sw2" role="switch" aria-checked="'+BG.on+'" aria-label="Música de fundo" data-act="setmusic"></button></div>'+
   '<div class="setrow"><span><b>Volume da música</b><span class="meta">Aumente ou diminua o som de fundo</span></span><span class="vol"><button type="button" data-act="volm" aria-label="Diminuir volume">−</button><input type="range" id="bgvol" min="0" max="100" step="5" value="'+Math.round(BG.vol*100)+'" aria-label="Volume da música"><button type="button" data-act="volp" aria-label="Aumentar volume">+</button><output id="bgvolo">'+Math.round(BG.vol*100)+'%</output></span></div>'+
   installRow()+'<div class="setrow"><span><b>Aparência</b><span class="meta">Claro, escuro ou como o aparelho</span></span><span class="seg">'+seg('auto','Auto')+seg('claro','Claro')+seg('escuro','Escuro')+'</span></div>'+
   (S.sub
     ?'<div class="setrow"><span><b>App completo</b><span class="meta">Tudo liberado neste aparelho</span></span><button type="button" class="btn ghost" data-act="unsub">Remover</button></div>'+
      (codigoSalvo()?'<div class="setrow"><span><b>Seu código de acesso</b><span class="meta">Use para liberar em outro aparelho: <b>'+esc(codigoSalvo())+'</b></span></span><button type="button" class="btn ghost" data-act="copiarcod">Copiar</button></div>':'')
     :'<div class="setrow"><span><b>Versão de demonstração</b><span class="meta">Libere tudo por '+LOJA.preco+', pagamento único</span></span></div>'+
      avisoEntrega()+'<div class="row"><button type="button" class="btn fox" data-act="comprar">Quero o app completo</button><button type="button" class="btn ghost" data-act="gocode">Já comprei, tenho um código</button></div>')+
   '<p class="setlinks"><a href="privacidade.html" target="_blank" rel="noopener">Política de Privacidade</a><a href="termos.html" target="_blank" rel="noopener">Termos de Uso</a></p>'+
   '<div class="row"><button type="button" class="btn ghost" id="setclose" data-act="sheetclose">Fechar</button></div>';
}
