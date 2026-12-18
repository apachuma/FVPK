(function(){
  var overlay;
  function close(){
    if(!overlay) return;
    var o=overlay; overlay=null; o.classList.remove('lb-open');
    document.body.classList.remove('lb-lock');
    setTimeout(function(){o.remove();},250);
  }
  function open(src,alt){
    var o=document.createElement('div'); o.className='lb-overlay';
    o.setAttribute('role','dialog'); o.setAttribute('aria-modal','true');
    o.innerHTML='<button class="lb-close" aria-label="Cerrar">&times;</button>';
    var img=new Image(); img.src=src; img.alt=alt||''; o.appendChild(img);
    o.addEventListener('click',close);
    document.body.appendChild(o); document.body.classList.add('lb-lock');
    overlay=o; requestAnimationFrame(function(){o.classList.add('lb-open');});
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest('a[data-mediabox], a.jcepopup');
    if(!a||!/\.(jpe?g|png|webp|gif)$/i.test(a.getAttribute('href'))) return;
    e.preventDefault();
    var im=a.querySelector('img');
    open(a.href, im&&im.alt);
  });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
})();
