/* Click the profile picture: bounce, ripple rings, then a large view. Esc or click closes it. */
(function(){
  const a=document.querySelector('.avatar'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  a.setAttribute('role','button');a.tabIndex=0;a.setAttribute('aria-label','Enlarge profile picture');
  const v=document.createElement('div');v.id='viewer';v.setAttribute('role','dialog');v.setAttribute('aria-label','Profile picture');
  v.innerHTML='<div class="ring"><img src="assets/profile.jpg" alt="Md Musa Haque"></div><strong>'+PF.profile.name+'</strong><small>Click anywhere or press Esc to close</small>';
  document.body.appendChild(v);
  function open(){
    const r=a.getBoundingClientRect();
    if(!calm)[0,1,2].forEach(i=>{
      const d=document.createElement('i');d.className='ripple';document.body.appendChild(d);
      Object.assign(d.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});
      d.animate([{transform:'scale(1)',opacity:1},{transform:'scale(3.2)',opacity:0}],{duration:800,delay:i*140,fill:'both'}).onfinish=()=>d.remove();
    });
    a.classList.add('pop');setTimeout(()=>{v.classList.add('open');a.classList.remove('pop');},calm?0:450);
  }
  a.onclick=open;
  a.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}};
  v.onclick=()=>v.classList.remove('open');
  addEventListener('keydown',e=>{if(e.key==='Escape')v.classList.remove('open');});
})();
