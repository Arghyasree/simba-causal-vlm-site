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

  const promptNav=document.querySelector('.prompt-section-nav');
  if(promptNav){
    const links=Array.from(promptNav.querySelectorAll('a[href^="#"]'));
    const sections=links.map(function(link){
      return document.getElementById(link.getAttribute('href').slice(1));
    }).filter(Boolean);
    let ticking=false;
    let hashLock=null;
    let hashLockTimer=null;
    const setActive=function(id){
      links.forEach(function(link){
        const active=link.getAttribute('href')==='#'+id;
        link.classList.toggle('is-active',active);
        if(active)link.setAttribute('aria-current','location');
        else link.removeAttribute('aria-current');
      });
    };
    const validSectionId=function(id){
      return id&&sections.some(function(section){return section.id===id;});
    };
    const lockToHash=function(id){
      if(!validSectionId(id))return;
      hashLock=id;
      window.clearTimeout(hashLockTimer);
      hashLockTimer=window.setTimeout(function(){
        hashLock=null;
        updateFromScroll();
      },800);
      setActive(id);
    };
    const updateFromScroll=function(){
      if(hashLock){
        setActive(hashLock);
        return;
      }
      const header=document.querySelector('.site-nav');
      const marker=(header?header.offsetHeight:0)+24;
      let current=sections[0];
      sections.forEach(function(section){
        if(section.getBoundingClientRect().top<=marker)current=section;
      });
      if(current)setActive(current.id);
    };
    promptNav.addEventListener('click',function(event){
      const link=event.target.closest('a[href^="#"]');
      if(link)lockToHash(link.getAttribute('href').slice(1));
    });
    window.addEventListener('hashchange',function(){
      const id=window.location.hash.slice(1);
      if(validSectionId(id))lockToHash(id);
      else updateFromScroll();
    });
    window.addEventListener('scroll',function(){
      if(!ticking){
        ticking=true;
        window.requestAnimationFrame(function(){
          ticking=false;
          updateFromScroll();
        });
      }
    },{passive:true});
    const initialId=window.location.hash.slice(1);
    if(validSectionId(initialId))lockToHash(initialId);
    else updateFromScroll();
  }
});
