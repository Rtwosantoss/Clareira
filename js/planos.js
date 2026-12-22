'use strict';
/* ---------- app completo: compra única + código de acesso ----------
   LOJA.link  = link de compra (checkout) da Cakto.
   LOJA.codes = códigos de acesso (guardados só como hash SHA-256; o código em si é enviado ao cliente após a compra). */
var LOJA={preco:'R$ 37',link:'https://pay.cakto.com.br/3t5qrvf_1368591',codes:['69cfbe2ab4b1f670259904e0c89ae6550c3a2567d1856c396b228eab9fb9026f']};
/* aviso mostrado junto dos botões de compra */
function avisoEntrega(){return '<p class="entrega"><span aria-hidden="true">📩</span><span><b>Seu código chega por <span style="white-space:nowrap">e-mail</span>.</b> Depois do pagamento, enviamos o link de acesso com o código para o e-mail que você usar na compra. Se não achar, olhe no spam.</span></p>';}
var CK='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9"/></svg>';
function sha256(s){
  function r(n,x){return (x>>>n)|(x<<(32-n));}
  var K=[],H=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],p=2,c=0,i,j;
  while(c<64){for(i=2;i<=p/2&&p%i;i++);if(i>p/2){K[c]=(Math.pow(p,1/3)*4294967296)|0;c++;}p++;}
  var b=unescape(encodeURIComponent(s)),L=b.length,w=[];for(i=0;i<(((L+8)>>6)+1)*16;i++)w[i]=0;
  for(i=0;i<L;i++)w[i>>2]|=b.charCodeAt(i)<<(24-(i%4)*8);
  w[L>>2]|=0x80<<(24-(L%4)*8);w[(((L+8)>>6)<<4)+15]=L*8;
  for(var o=0;o<w.length;o+=16){
    var a=H.slice(),W=w.slice(o,o+16);
    for(j=0;j<64;j++){
      if(j>=16){var x=W[j-15],y=W[j-2];W[j]=(W[j-16]+(r(7,x)^r(18,x)^(x>>>3))+W[j-7]+(r(17,y)^r(19,y)^(y>>>10)))|0;}
      var t1=(a[7]+(r(6,a[4])^r(11,a[4])^r(25,a[4]))+((a[4]&a[5])^(~a[4]&a[6]))+K[j]+W[j])|0,
          t2=((r(2,a[0])^r(13,a[0])^r(22,a[0]))+((a[0]&a[1])^(a[0]&a[2])^(a[1]&a[2])))|0;
      a=[(t1+t2)|0,a[0],a[1],a[2],(a[3]+t1)|0,a[4],a[5],a[6]];
    }
    for(j=0;j<8;j++)H[j]=(H[j]+a[j])|0;
  }
  return H.map(function(v){return ('00000000'+(v>>>0).toString(16)).slice(-8);}).join('');
}
function comprar(){
  if(LOJA.link)window.open(LOJA.link,'_blank','noopener');
  else toast('O link de compra será ativado no lançamento.');
}
function tryUnlock(){
  var el=document.getElementById('codein'),v=(el&&el.value||'').toUpperCase().replace(/\s+/g,'');
  if(!v){toast('Digite o código que você recebeu depois da compra.');return;}
  if(LOJA.codes.indexOf(sha256(v))>=0){
    S.sub='completo';save();codigoGuardar(v);closeSheet();renderAll();irAoTopo();toast('App completo liberado! Bom proveito 🎉');
  } else toast('Código não confere. Confira o e-mail da compra e tente de novo.');
}
/* o código fica guardado no aparelho para a família consultar depois (Configurações) */
function codigoGuardar(c){try{localStorage.setItem('clareira-codigo',c);}catch(e){}}
function codigoSalvo(){try{return localStorage.getItem('clareira-codigo')||'';}catch(e){return '';}}
function codigoCopiar(){
  var c=codigoSalvo();if(!c)return;
  var ok=function(){toast('Código copiado!');};
  try{navigator.clipboard.writeText(c).then(ok,function(){toast('Seu código: '+c);});}catch(e){toast('Seu código: '+c);}
}
/* tela de boas-vindas depois de liberar pelo link do e-mail: mostra o código para guardar e o atalho na tela de início */
function boasVindas(c){
  var sh=$('#sheet');sh.hidden=false;
  var atalho=(typeof instPode==='function'&&instPode())
    ?'<div class="bvbox"><b>📲 Deixe o Clareira na tela de início</b><p class="meta">Abre com um toque, como um app.'+(typeof instIOS==='function'&&instIOS()?' No iPhone, o atalho guarda o progresso separado do navegador: dentro dele, digite este código de novo em Configurações ⚙️ → Já comprei.':'')+'</p><button class="btn ghost" data-act="instalar">Adicionar à tela de início</button></div>'
    :'';
  sh.innerHTML='<div class="scrim" data-act="sheetclose"></div><div class="panel" role="dialog" aria-modal="true" aria-labelledby="shT">'+
   '<h2 id="shT">🎉 Bem-vindo ao Clareira completo!</h2>'+
   '<p>Tudo está liberado: histórias, Folclore, desenhos, jogos, músicas e os livros para os pais.</p>'+
   '<div class="bvbox"><b>🔑 Seu código de acesso</b><p class="bvcode">'+esc(c)+'</p><p class="meta">Guarde este código. Ele libera o app em outro celular, tablet ou navegador. Ele também fica salvo em Configurações ⚙️.</p><button class="btn ghost" data-act="copiarcod">Copiar código</button></div>'+
   atalho+
   '<div class="row"><button class="btn fox" id="bvgo" data-act="sheetclose">Começar</button></div></div>';
  var b=$('#bvgo');if(b)b.focus();
}
document.addEventListener('click',function(e){var el=e.target.closest&&e.target.closest('[data-act="copiarcod"]');if(el)codigoCopiar();});
/* Link de acesso: https://endereco-do-app/?codigo=SEU-CODIGO libera o app completo sozinho (usado no e-mail de entrega). */
function linkUnlock(){
  try{
    var u=new URL(location.href),c=(u.searchParams.get('codigo')||'').toUpperCase().replace(/\s+/g,'');
    if(!c)return false;
    u.searchParams.delete('codigo');history.replaceState(null,'',u.pathname+(u.search||'')+u.hash);
    if(LOJA.codes.indexOf(sha256(c))>=0){S.sub='completo';save();codigoGuardar(c);return c;}
  }catch(e){}
  return false;
}
function vPlanos(){
  function li(a){return a.map(function(x){return '<li>'+CK+'<span>'+x+'</span></li>';}).join('');}
  var mus=(typeof SONGS!=='undefined')?SONGS.length:0;
  if(S.sub)return '<div class="view"><div class="sec"><h1>App completo</h1><p class="lead">Tudo está liberado neste aparelho. Obrigado por apoiar a Clareira!</p></div>'+
    '<div class="plans"><div class="card plan hl"><span class="tagfox">Liberado</span><h2>Clareira, app completo</h2><ul>'+li([STORIES.length+' histórias com perguntas para conversar','Mundos da Floresta e do Folclore','Livros curtos para os pais','Desenhos para pintar, letras, números e jogos','Músicas educativas','Selos e álbum de conquistas'])+'</ul>'+
    '<button class="btn ghost" data-act="unsub">Sair do app completo neste aparelho</button></div></div></div>';
  return '<div class="view"><div class="sec"><h1>App completo</h1><p class="lead">Um pagamento só, sem mensalidade e sem anúncios. A criança aprende brincando e os pais acompanham.</p></div>'+
  '<div class="plans">'+
  '<div class="card plan hl"><span class="tagfox">Preço de lançamento</span><h2>Clareira, app completo</h2><p class="price">'+LOJA.preco+' <small>pagamento único, para sempre</small></p><ul>'+li([STORIES.length+' histórias com perguntas para conversar depois','Mundos da Floresta e do Folclore brasileiro','Livros curtos para os pais ('+GUIDES.length+')',KEYS.length+' desenhos para pintar, letras, números e jogos','Músicas educativas para cantar junto','Selos e álbum de conquistas','Garantia de 7 dias: se não gostar, devolvemos o valor'])+'</ul>'+avisoEntrega()+'<button class="btn fox" data-act="comprar">Comprar por '+LOJA.preco+'</button></div>'+
  '<div class="card plan"><h2>Demonstração</h2><p class="price">R$ 0</p><ul>'+li(['Algumas histórias, desenhos e atividades para experimentar','Vogais, números e músicas selecionadas','Sem prazo para acabar'])+'</ul><button class="btn ghost" disabled>Você está aqui</button></div>'+
  '<div class="card plan"><h2>Já comprei</h2><p>Toque no link do e-mail da compra, que libera tudo sozinho, ou digite aqui o seu código.</p><input class="nameinput" id="codein" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="CLAREIRA-XXXXX" aria-label="Código de acesso"><button class="btn" data-act="unlock">Liberar o app completo</button></div>'+
  '</div><p class="legal" style="text-align:center;font-size:14px;margin:18px 0 6px"><a href="privacidade.html" target="_blank" rel="noopener">Política de Privacidade</a> · <a href="termos.html" target="_blank" rel="noopener">Termos de Uso</a></p></div>';
}
