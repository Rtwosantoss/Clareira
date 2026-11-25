'use strict';
/* ---------- atalho na tela de início (app instalável) ----------
   Android/Chrome: usa o pedido de instalação do navegador (beforeinstallprompt).
   iPhone/iPad: o Safari não deixa o site instalar sozinho, então mostramos o passo a passo.
   O aviso some se o app já está instalado, se a família fechar o aviso ou dentro do claude.ai (iframe). */
var INST={evt:null};
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();INST.evt=e;});
window.addEventListener('appinstalled',function(){INST.evt=null;instFechar(true);toast('Clareira adicionado à tela de início! 🦊');});
function instAberto(){try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;}catch(e){return false;}}
function instIOS(){var u=navigator.userAgent||'';return /iPad|iPhone|iPod/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1);}
function instPode(){var emIframe=false;try{emIframe=window.top!==window;}catch(e){emIframe=true;}return !instAberto()&&!emIframe;}
function instFechado(){try{return localStorage.getItem('clareira-atalho')==='fechado';}catch(e){return false;}}
function instFechar(sem){try{localStorage.setItem('clareira-atalho','fechado');}catch(e){}var b=document.getElementById('instbanner');if(b)b.remove();if(!sem)toast('Tudo bem! Dá para adicionar depois nas Configurações ⚙️');}
function installBanner(){
  if(!instPode()||instFechado())return '';
  return '<div class="banner" id="instbanner"><p><b>Tenha o Clareira na tela de início</b><br>Abre com um toque, em tela cheia, como um app.</p>'+
   '<div class="row"><button class="btn fox" data-act="instalar">Adicionar</button><button class="btn ghost sm" data-act="instfechar">Agora não</button></div></div>';
}
function installRow(){
  if(!instPode())return '';
  return '<div class="setrow"><span><b>Atalho na tela de início</b><span class="meta">Abre o Clareira com um toque, como um app</span></span><button type="button" class="btn ghost" data-act="instalar">Adicionar</button></div>';
}
function instalar(){
  if(INST.evt){
    var e=INST.evt;INST.evt=null;e.prompt();
    e.userChoice.then(function(r){if(r&&r.outcome==='accepted')instFechar(true);}).catch(function(){});
    return;
  }
  var passos=instIOS()
    ?'<ol><li>Toque no botão <b>Compartilhar</b> do navegador (o quadradinho com uma seta para cima).</li><li>Role e toque em <b>Adicionar à Tela de Início</b>.</li><li>Toque em <b>Adicionar</b>.</li></ol>'+
     '<p class="note">No iPhone, o app da tela de início guarda o progresso separado do navegador. Se você já comprou, digite o código de novo dentro dele, em <b>Configurações ⚙️ → Já comprei</b>.</p>'
    :'<ol><li>Toque no menu do navegador (<b>⋮</b> ou <b>☰</b>).</li><li>Toque em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.</li><li>Confirme.</li></ol>';
  var sh=$('#sheet');sh.hidden=false;
  sh.innerHTML='<div class="scrim" data-act="sheetclose"></div><div class="panel" role="dialog" aria-modal="true" aria-labelledby="shT">'+
   '<h2 id="shT">Adicionar à tela de início</h2>'+passos+
   '<div class="row"><button class="btn ghost" id="instok" data-act="sheetclose">Entendi</button></div></div>';
  var b=$('#instok');if(b)b.focus();
}
document.addEventListener('click',function(e){
  var el=e.target.closest&&e.target.closest('[data-act]');if(!el)return;
  if(el.dataset.act==='instalar')instalar();
  else if(el.dataset.act==='instfechar')instFechar();
});
