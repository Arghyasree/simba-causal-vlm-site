document.addEventListener('DOMContentLoaded',function(){
  const toggle=document.querySelector('.nav-toggle');
  const menu=document.querySelector('.nav-menu');
  if(toggle&&menu){
    toggle.addEventListener('click',function(){
      const open=menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded',String(open));
    });
    menu.querySelectorAll('a').forEach(function(link){
      link.addEventListener('click',function(){
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded','false');
      });
    });
  }
  const teaser=document.querySelector('.teaser');
  const image=document.querySelector('.teaser-image');
  if(teaser&&image){
    const markMissing=function(){teaser.classList.add('is-missing');};
    if(image.complete&&image.naturalWidth===0)markMissing();
    image.addEventListener('error',markMissing);
  }
});
