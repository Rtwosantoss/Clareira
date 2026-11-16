'use strict';
/* ---------- planos ---------- */
var CK='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9"/></svg>';
function vPlanos(){
  function li(a){return a.map(function(x){return '<li>'+CK+'<span>'+x+'</span></li>';}).join('');}
  var cur=S.sub;
  return '<div class="view"><div class="sec"><h1>Planos</h1><p class="lead">Comece grátis e libere tudo quando quiser. '+STORIES.length+' histórias, '+GUIDES.length+' livros para os pais, '+KEYS.length+' desenhos e '+(Object.keys(PAT).length+LET.length)+' exercícios de escrita.</p></div>'+
  '<div class="plans">'+
  '<div class="card plan"><h2>Gratuito</h2><p class="price">R$ 0</p><ul>'+li(['2 histórias, uma para cada faixa etária','1 livro para os pais','1 desenho para pintar','3 exercícios de pré-escrita, as vogais e o nome da criança'])+'</ul>'+(!cur?'<button class="btn ghost" disabled>Plano atual</button>':'<button class="btn ghost" data-act="unsub">Voltar ao gratuito</button>')+'</div>'+
  '<div class="card plan hl"><span class="tagfox">Mais escolhido</span><h2>Clareira Mensal</h2><p class="price">R$ 24,90 <small>/mês</small></p><ul>'+li(['Todas as histórias, com perguntas para conversar','Todos os livros para os pais','Todos os desenhos e todas as letras','Selos e álbum da floresta','7 dias grátis para experimentar'])+'</ul>'+(cur==='mensal'?'<button class="btn" disabled>Plano atual</button>':'<button class="btn fox" data-act="subscribe" data-v="mensal">Começar 7 dias grátis</button>')+'</div>'+
  '<div class="card plan"><h2>Clareira Família</h2><p class="price">R$ 39,90 <small>/mês</small></p><ul>'+li(['Tudo do plano Mensal','Para até 3 crianças','Cada criança com seus próprios selos','7 dias grátis para experimentar'])+'</ul>'+(cur==='familia'?'<button class="btn" disabled>Plano atual</button>':'<button class="btn" data-act="subscribe" data-v="familia">Começar 7 dias grátis</button>')+'</div>'+
  '</div><p class="note">Demonstração: preços de exemplo e nenhuma cobrança é feita neste protótipo.</p></div>';
}
