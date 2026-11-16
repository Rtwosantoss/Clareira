'use strict';
/* ---------- caligrafia ---------- */
var TW=640,TH=320;
var PAT={
 reta:{n:'Linhas',free:true,f:function(){return [80,160,240].map(function(y){return [[70,y],[570,y]];});}},
 onda:{n:'Ondas',free:true,f:function(){return [105,225].map(function(y){var a=[];for(var x=60;x<=580;x+=4)a.push([x,y+34*Math.sin((x-60)/130*2*Math.PI)]);return a;});}},
 zigue:{n:'Zigue-zague',free:true,f:function(){var a=[];for(var i=0;i<=10;i++)a.push([60+i*52,i%2?215:105]);return [a];}},
 laco:{n:'Laços',free:false,f:function(){var a=[],A=20.7,B=44;for(var t=0;t<=8*Math.PI;t+=.1)a.push([70+A*t-B*Math.sin(t),160-B*Math.cos(t)]);return [a];}},
 circ:{n:'Círculos',free:false,f:function(){return [130,260,390,520].map(function(cx){var a=[];for(var t=0;t<=2*Math.PI+.05;t+=.1)a.push([cx-50*Math.sin(t),160-50*Math.cos(t)]);return a;});}},
 esp:{n:'Espiral',free:false,f:function(){var a=[];for(var t=0;t<=6*Math.PI;t+=.08){var r=6+4.6*t;a.push([320+r*Math.cos(t),160+r*Math.sin(t)]);}return [a];}}
};
var LET='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', FREEL='AEIOU123';
var TR=null;

var KINDS=[['vogais','Vogais','A'],['silabas','Sílabas','BA'],['numeros','Números','123'],['pre','Pré-escrita','✍️'],['letra','Letras','Aa'],['nome','Meu nome','⭐']];
function kTabs(T){return '<div class="ktabs" role="group" aria-label="Tipo de exercício">'+KINDS.map(function(k,i){return '<button class="ktab k'+i+'" data-act="tkind" data-v="'+k[0]+'" aria-pressed="'+(T.kind===k[0])+'"><span class="ki">'+k[2]+'</span><span class="kl">'+k[1]+'</span></button>';}).join('')+'</div>';}
function sHead(lead){return '<div class="shead"><div class="sh-mascot">'+gmk('coruja')+'</div><div class="sh-bubble"><h1>Estudos</h1><p>'+lead+'</p></div></div>';}
function vTrace(){
  var T=S.trace;
  var sel='';
  if(T.kind==='vogais'||T.kind==='silabas'||T.kind==='numeros'){
    return '<div class="view"><button class="back" data-act="back">'+BACK+'Estudos</button>'+sHead(T.kind==='vogais'?'Toque em cada vogal para ouvir o som. Toque na palavra para ouvir também.':T.kind==='numeros'?'Toque em cada número para ouvir o nome e contar as figuras.':'Escolha uma letra e toque nas sílabas para ouvir como ela soa.')+kTabs(T)+vSound()+'</div>';
  }
  if(T.kind==='pre'){
    sel='<div class="chips" role="group" aria-label="Exercício">'+Object.keys(PAT).map(function(k){return '<button class="chip" data-act="pid" data-v="'+k+'" aria-pressed="'+(T.pid===k)+'">'+PAT[k].n+(!PAT[k].free&&!S.sub?'<svg class="lk" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="2"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>':'')+'</button>';}).join('')+'</div>';
  } else {
    var opts='<div class="chips"><button class="chip" data-act="lower" aria-pressed="'+T.lower+'">'+(T.lower?'abc minúscula':'ABC maiúscula')+'</button><button class="chip" data-act="cursive" aria-pressed="'+T.cursive+'">'+(T.cursive?'Letra cursiva':'Letra de forma')+'</button></div>';
    if(T.kind==='letra'){
      sel=opts+'<div class="chips" role="group" aria-label="Letra">'+LET.split('').map(function(l){var lk=FREEL.indexOf(l)<0&&!S.sub;return '<button class="chip ctile" data-act="letter" data-v="'+l+'" aria-pressed="'+(T.letter===l)+'" aria-label="Letra '+l+(lk?', para assinantes':'')+'">'+(T.lower?l.toLowerCase():l)+'</button>';}).join('')+'</div>';
    } else {
      sel=opts+'<input class="tin" id="tname" maxlength="14" autocomplete="off" placeholder="Escreva o nome" value="'+esc(T.name)+'" aria-label="Nome para treinar">';
    }
  }
  var tip=T.kind==='pre'?'Siga o tracejado com o dedo, começando pela bolinha verde.':(T.kind==='letra'?'Pinte por cima da letra ou do número sem sair do contorno.':'Pinte por cima do nome sem sair do contorno.');
  var sw=BRUSH.map(function(c){return '<button class="sw" data-act="brush" data-v="'+c+'" aria-label="Cor do traço '+c+'" aria-pressed="'+(T.color===c)+'" style="background:'+c+'"></button>';}).join('');
  return '<div class="view"><button class="back" data-act="back">'+BACK+'Estudos</button>'+sHead(tip)+kTabs(T)+sel+
  '<div class="paper"><canvas class="tc" id="tc" aria-label="Área para treinar o traço"></canvas></div>'+
  '<div class="row" style="justify-content:space-between"><div class="swatches" role="group" aria-label="Cores do traço">'+sw+'</div><button class="btn ghost sm" data-act="tclear">Apagar</button></div>'+
  '<div class="row"><div class="stars" id="tstars" aria-hidden="true">'+star(0)+star(0)+star(0)+'</div><p class="msg" id="tmsg"></p></div></div>';
}

function tText(){var T=S.trace;if(T.kind==='nome'){var n=(T.name||'').trim();return n||'Mia';}return T.lower?T.letter.toLowerCase():T.letter;}
function tFont(size){return S.trace.cursive?'600 '+size+'px Caveat, cursive':'700 '+size+'px Andika, sans-serif';}
function tLayout(ctx){
  var text=tText(), size=S.trace.kind==='nome'?220:260;
  ctx.font=tFont(size); var w=ctx.measureText(text).width;
  if(w>560){size=Math.floor(size*560/w);ctx.font=tFont(size);w=ctx.measureText(text).width;}
  return {text:text,size:size,x:(TW-w)/2,y:TH/2+size*0.35};
}
function drawGuide(ctx,mode){ /* mode: 'show' | 'core' | 'wide' */
  var T=S.trace;
  if(T.kind==='pre'){
    var paths=PAT[T.pid].f();
    ctx.lineCap='round';ctx.lineJoin='round';
    paths.forEach(function(pts){
      ctx.beginPath();pts.forEach(function(p,i){i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);});
      if(mode==='show'){ctx.setLineDash([2,15]);ctx.lineWidth=7;ctx.strokeStyle='#2F7A4C';}
      else {ctx.setLineDash([]);ctx.lineWidth=mode==='core'?8:46;ctx.strokeStyle='#000';}
      ctx.stroke();ctx.setLineDash([]);
    });
    if(mode==='show'){paths.forEach(function(pts){ctx.beginPath();ctx.arc(pts[0][0],pts[0][1],11,0,7);ctx.fillStyle='#2F9E63';ctx.fill();});}
  } else {
    var L=tLayout(ctx);ctx.textBaseline='alphabetic';ctx.font=tFont(L.size);ctx.lineJoin='round';
    if(mode==='show'){
      ctx.fillStyle='rgba(47,122,76,.16)';ctx.fillText(L.text,L.x,L.y);
      ctx.setLineDash([9,8]);ctx.lineWidth=3;ctx.strokeStyle='#2F7A4C';ctx.strokeText(L.text,L.x,L.y);ctx.setLineDash([]);
    } else {
      ctx.fillStyle='#000';ctx.fillText(L.text,L.x,L.y);
      ctx.strokeStyle='#000';ctx.lineWidth=mode==='core'?6:36;ctx.strokeText(L.text,L.x,L.y);
    }
  }
}
function paintTrace(){
  if(!TR)return; var ctx=TR.ctx,T=S.trace;
  ctx.setTransform(TR.dpr,0,0,TR.dpr,0,0);
  ctx.fillStyle='#FFFDF6';ctx.fillRect(0,0,TW,TH);
  if(T.kind!=='pre'){
    var L=tLayout(ctx);
    ctx.strokeStyle='rgba(42,33,24,.18)';ctx.lineWidth=2;
    [0,-0.5,-0.72].forEach(function(k,i){ctx.setLineDash(i?[6,8]:[]);ctx.beginPath();ctx.moveTo(24,L.y+k*L.size);ctx.lineTo(TW-24,L.y+k*L.size);ctx.stroke();});
    ctx.setLineDash([]);
  }
  drawGuide(ctx,'show');
  TR.strokes.forEach(function(s){drawStroke(ctx,s);});
}
function drawStroke(ctx,s){
  ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=s.c;ctx.fillStyle=s.c;ctx.lineWidth=s.w;ctx.setLineDash([]);
  if(s.pts.length===1){ctx.beginPath();ctx.arc(s.pts[0][0],s.pts[0][1],s.w/2,0,7);ctx.fill();return;}
  ctx.beginPath();s.pts.forEach(function(p,i){i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);});ctx.stroke();
}
function maskData(fn){var c=document.createElement('canvas');c.width=TW;c.height=TH;var x=c.getContext('2d');fn(x);return x.getImageData(0,0,TW,TH).data;}
function scoreTrace(){
  if(!TR||!TR.strokes.length)return;
  var A=maskData(function(x){drawGuide(x,'core');});
  var C=maskData(function(x){drawGuide(x,'wide');});
  var B=maskData(function(x){TR.strokes.forEach(function(s){drawStroke(x,s);});});
  var g=0,cov=0,u=0,out=0;
  for(var i=3;i<A.length;i+=4){
    var ga=A[i]>60,ua=B[i]>60,ca=C[i]>60;
    if(ga){g++;if(ua)cov++;}
    if(ua){u++;if(!ca)out++;}
  }
  var sc=(g?cov/g:0)*(u?1-out/u:0);
  var n=sc>=.82?3:sc>=.68?2:sc>=.5?1:0;
  $('#tstars').innerHTML=star(n>0)+star(n>1)+star(n>2);
  $('#tmsg').textContent=['Tente cobrir mais o tracejado.','Bom começo!','Muito bem!','Perfeito! Capricho de coruja.'][n];
  if(n>0)award('escritor');
}
function initTrace(){
  var c=$('#tc');if(!c)return;
  var dpr=Math.min(window.devicePixelRatio||1,2);
  c.width=TW*dpr;c.height=TH*dpr;
  TR={c:c,ctx:c.getContext('2d'),strokes:[],cur:null,dpr:dpr};
  paintTrace();
  if(S.trace.kind!=='pre'&&document.fonts&&document.fonts.load){
    Promise.all([document.fonts.load('700 100px Andika'),document.fonts.load('600 100px Caveat')]).then(function(){if(TR&&TR.c===c)paintTrace();}).catch(function(){});
  }
  function pt(e){var r=c.getBoundingClientRect();return [(e.clientX-r.left)*TW/r.width,(e.clientY-r.top)*TH/r.height];}
  c.addEventListener('pointerdown',function(e){
    e.preventDefault();try{c.setPointerCapture(e.pointerId);}catch(x){}
    var p=pt(e);TR.cur={c:S.trace.color,w:S.trace.kind==='pre'?26:30,pts:[p]};TR.strokes.push(TR.cur);
    TR.ctx.setTransform(TR.dpr,0,0,TR.dpr,0,0);drawStroke(TR.ctx,TR.cur);
  });
  c.addEventListener('pointermove',function(e){
    if(!TR||!TR.cur)return;e.preventDefault();
    var p=pt(e),s=TR.cur,q=s.pts[s.pts.length-1];s.pts.push(p);
    var x=TR.ctx;x.setTransform(TR.dpr,0,0,TR.dpr,0,0);x.lineCap='round';x.lineJoin='round';x.strokeStyle=s.c;x.lineWidth=s.w;x.setLineDash([]);
    x.beginPath();x.moveTo(q[0],q[1]);x.lineTo(p[0],p[1]);x.stroke();
  });
  function end(){if(!TR||!TR.cur)return;TR.cur=null;scoreTrace();}
  c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end);
}
function resetTraceResult(){var s=$('#tstars');if(s)s.innerHTML=star(0)+star(0)+star(0);var m=$('#tmsg');if(m)m.textContent='';}
