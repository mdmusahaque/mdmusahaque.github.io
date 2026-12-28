/* Day / night switch. Night is the default; the visitor's choice is remembered. */
(function(){
  const root=document.documentElement;
  let saved=null;try{saved=localStorage.getItem('pf-night');}catch(e){}
  if(saved==='light')root.dataset.theme='light';
  const sun='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>';
  const moon='<svg viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
  addEventListener('DOMContentLoaded',()=>{
    const b=document.getElementById('mode');
    function show(){
      const day=root.dataset.theme==='light',label='Switch to '+(day?'night':'day')+' mode';
      b.innerHTML=day?moon:sun;b.title=label;b.setAttribute('aria-label',label);
    }
    b.onclick=()=>{
      const day=root.dataset.theme!=='light';
      if(day)root.dataset.theme='light';else delete root.dataset.theme;
      try{localStorage.setItem('pf-night',day?'light':'dark');}catch(e){}
      show();dispatchEvent(new Event('themechange'));
    };
    show();
  });
})();
