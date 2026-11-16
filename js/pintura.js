'use strict';
/* ---------- pintura com os personagens (mapas de regiões) ---------- */
var PM_CACHE={},PM_SRC={};
/* os mapas carregam sob demanda: o completo só ao abrir o desenho, o pequeno para as miniaturas */
function pmScript(key,mini,cb){
  var store=mini?PMINI:PMAP;
  if(store[key]){cb();return;}
  var id=(mini?'m:':'f:')+key,s=PM_SRC[id];
  if(s){s.push(cb);return;}
  s=PM_SRC[id]=[cb];
  var el=document.createElement('script');
  el.src='js/dados/'+(mini?'mini/':'mapas/')+key+'.js';
  el.onload=function(){var w=PM_SRC[id];PM_SRC[id]=null;(w||[]).forEach(function(f){f();});};
  el.onerror=function(){PM_SRC[id]=null;};
  document.head.appendChild(el);
}
function pmLoad(key,cb,mini){
  var ck=mini?key+'~':key;
  var c=PM_CACHE[ck];
  if(c&&c.lab){cb(c);return;}
  if(c){c.wait.push(cb);return;}
  c=PM_CACHE[ck]={wait:[cb]};
  pmScript(key,mini,function(){
    var im=new Image();
    im.onload=function(){
      var cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height;
      var x=cv.getContext('2d');x.drawImage(im,0,0);
      var d=x.getImageData(0,0,cv.width,cv.height).data,n=cv.width*cv.height;
      var lab=new Uint16Array(n),la=new Uint8Array(n),mx=0;
      for(var i=0;i<n;i++){var l=(d[i*4]<<8)|d[i*4+1];lab[i]=l;la[i]=d[i*4+2];if(l>mx)mx=l;}
      c.lab=lab;c.la=la;c.w=cv.width;c.h=cv.height;c.max=mx;
      var w=c.wait;c.wait=null;w.forEach(function(f){f(c);});
    };
    im.src=(mini?PMINI:PMAP)[key].d;
  });
}
function hexRGB(s){var n=parseInt(String(s).replace('#',''),16);return [(n>>16)&255,(n>>8)&255,n&255];}
function pmDraw(cv,key){
  var thumb=cv.classList.contains('pthumb');
  pmLoad(key,function(c){
    if(!cv.isConnected)return;
    var tcv=thumb?document.createElement('canvas'):cv;
    if(tcv.width!==c.w){tcv.width=c.w;tcv.height=c.h;}
    var fills=S.paint[key]||{},P=new Uint8Array((c.max+1)*3).fill(255);
    Object.keys(fills).forEach(function(k){var r=hexRGB(fills[k]);if(+k<=c.max){P[k*3]=r[0];P[k*3+1]=r[1];P[k*3+2]=r[2];}});
    var ctx=tcv.getContext('2d'),img=ctx.createImageData(c.w,c.h),d=img.data,n=c.w*c.h;
    for(var i=0;i<n;i++){
      var l=c.lab[i]*3,a=c.la[i]/255,b=1-a,j=i*4;
      d[j]=P[l]*b+58*a;d[j+1]=P[l+1]*b+34*a;d[j+2]=P[l+2]*b+22*a;d[j+3]=255;
    }
    ctx.putImageData(img,0,0);
    if(thumb){ /* miniatura: reduz em etapas para não ficar pontilhada */
      var tw=Math.min(c.w,360),th=Math.round(c.h*tw/c.w),cur=tcv;
      while(cur.width/2>tw){var h=document.createElement('canvas');h.width=Math.round(cur.width/2);h.height=Math.round(cur.height/2);var hx=h.getContext('2d');hx.imageSmoothingQuality='high';hx.drawImage(cur,0,0,h.width,h.height);cur=h;}
      cv.width=tw;cv.height=th;var cx=cv.getContext('2d');cx.imageSmoothingQuality='high';cx.drawImage(cur,0,0,tw,th);
    }
  },thumb);
}
function drawPaintCanvases(){document.querySelectorAll('canvas[data-pk]').forEach(function(cv){pmDraw(cv,cv.dataset.pk);});}
function pmLabelAt(cv,e){
  var c=PM_CACHE[cv.dataset.pk];if(!c||!c.lab)return -1;
  var r=cv.getBoundingClientRect();
  var x=Math.floor((e.clientX-r.left)/r.width*c.w),y=Math.floor((e.clientY-r.top)/r.height*c.h);
  if(x<0||y<0||x>=c.w||y>=c.h)return -1;
  return c.lab[y*c.w+x];
}

function vPaint(){
  var key=S.detail.key, A=pinfo(key);
  var sw=PAINT.map(function(c){return '<button class="sw" data-act="color" data-v="'+c[0]+'" aria-label="'+c[1]+'" aria-pressed="'+(S.color===c[0])+'" style="background:'+c[0]+'"></button>';}).join('');
  return '<div class="view"><button class="back" data-act="back">'+BACK+'Pintar</button>'+
  '<div class="sec"><h1>Pintar: '+A.name+'</h1></div>'+
  '<div class="paintgrid"><div class="paper paintable">'+'<canvas id="paintcv" data-pk="'+key+'" width="'+PDIM[key][0]+'" height="'+PDIM[key][1]+'" role="img" aria-label="Desenho para pintar: '+A.name+'"></canvas>'+'</div>'+
  '<div class="tools"><p class="lead">Escolha uma cor e toque numa parte do desenho.</p><div class="swatches" role="group" aria-label="Cores">'+sw+'</div>'+
  '<div class="row"><button class="btn ghost sm" data-act="undo">Desfazer</button><button class="btn ghost sm" data-act="clear">Começar de novo</button></div></div></div></div>';
}
