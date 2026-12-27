
(function(){
  var root=document.documentElement,saved=null;
  try { saved=localStorage.getItem('cbi-theme'); } catch(error) {}
  if(saved!=='dark'&&saved!=='light'){
    try {
      saved=localStorage.getItem('cbi-guide-theme');
      if(saved==='dark'||saved==='light')localStorage.setItem('cbi-theme',saved);
    } catch(error) {}
  }
  var systemDark=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme=saved==='dark'||saved==='light'?saved:(systemDark?'dark':'light');
  var themeMeta=document.querySelector('meta[name="theme-color"]');
  if(themeMeta)themeMeta.content=root.dataset.theme==='dark'?'#0a0c11':'#f6f7f9';
})();
