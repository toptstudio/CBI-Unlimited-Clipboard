
(function(){
 var root=document.documentElement,button=document.getElementById('themeToggle'),icon=document.getElementById('themeIcon'),label=document.querySelector('.theme-label'),themeMeta=document.querySelector('meta[name="theme-color"]');
 var moon='<path d="M20.3 15.4A8.5 8.5 0 0 1 8.6 3.7 8.6 8.6 0 1 0 20.3 15.4Z"/>',sun='<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>';
 function applyTheme(theme){var dark=theme==='dark';root.dataset.theme=dark?'dark':'light';if(button){button.hidden=false;button.setAttribute('aria-pressed',String(dark));button.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode')}if(icon)icon.innerHTML=dark?sun:moon;if(label)label.textContent=dark?'Light mode':'Dark mode';if(themeMeta)themeMeta.content=dark?'#0a0c11':'#f6f7f9'}
 applyTheme(root.dataset.theme||'light');
 if(button)button.addEventListener('click',function(){var next=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('cbi-theme',next)}catch(error){}applyTheme(next)});


 var sectionMenu=document.getElementById('sectionMenu'),menuTrigger=sectionMenu?sectionMenu.querySelector('summary'):null;
 if(sectionMenu&&menuTrigger){
  var menuLinks=Array.prototype.slice.call(sectionMenu.querySelectorAll('.section-menu-links a'));
  function setMenuOpen(open){sectionMenu.open=open;menuTrigger.setAttribute('aria-expanded',String(open))}
  sectionMenu.addEventListener('toggle',function(){menuTrigger.setAttribute('aria-expanded',String(sectionMenu.open))});
  menuLinks.forEach(function(link){
   link.addEventListener('click',function(){
    var href=link.getAttribute('href')||'';
    setMenuOpen(false);
    if(href.charAt(0)==='#'){
     var target=document.getElementById(href.slice(1));
     if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true})}
    }
   });
  });
  sectionMenu.addEventListener('focusout',function(event){
   if(!sectionMenu.contains(event.relatedTarget))setMenuOpen(false);
  });
  document.addEventListener('click',function(event){if(!sectionMenu.contains(event.target))setMenuOpen(false)});
  document.addEventListener('keydown',function(event){
   if(event.key==='Escape'&&sectionMenu.open){event.preventDefault();setMenuOpen(false);menuTrigger.focus()}
  });
 }

 var sections=Array.prototype.slice.call(document.querySelectorAll('.guide-section[id],.policy-section[id]')),links=Array.prototype.slice.call(document.querySelectorAll('.section-menu-links a[href^="#"]'));
 if('IntersectionObserver'in window&&sections.length&&links.length){var map={};links.forEach(function(link){map[link.getAttribute('href').slice(1)]=link});var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(!entry.isIntersecting)return;links.forEach(function(link){link.removeAttribute('aria-current')});if(map[entry.target.id])map[entry.target.id].setAttribute('aria-current','location')})},{rootMargin:'-18% 0px -68% 0px',threshold:0});sections.forEach(function(section){observer.observe(section)})}
})();
