/* Builds the page from the files in data/ */
(function(){
  const P=PF.profile, C=PF.career, S=PF.service, A=PF.auto||{};
  const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s);
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const tags=t=>`<div class="tags">${t.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`;
  const pubs=[...(A.newPublications||[]),...PF.publications].sort((a,b)=>b.year-a.year);

  const social=P.links.map(l=>`<a href="${l.url}" target="_blank" rel="noopener" aria-label="${l.label}" style="--c:${l.color}">${
    PF_ICONS[l.id]?`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${PF_ICONS[l.id]}"/></svg>`:'<span class="wos">WoS</span>'}<span class="nm">${l.label}</span></a>`).join('');
  all('[data-socials]').forEach(e=>e.innerHTML=social);
  all('[data-cv]').forEach(e=>e.href=P.cv);
  $('[data-scholar]').href=P.links.find(l=>l.id==='scholar').url;
  const mail=$('[data-mail]'); mail.href='mailto:'+P.email; mail.textContent=P.email;

  /* research field bubbles; the one shown on the 3D scene lights up too */
  $('#bubbles').innerHTML=P.fields.map((f,i)=>`<li style="--i:${i}">${esc(f)}</li>`).join('');
  const live=$('#field'),light=()=>all('#bubbles li').forEach(b=>b.classList.toggle('on',b.textContent===live.textContent));
  new MutationObserver(light).observe(live,{childList:true,characterData:true,subtree:true});light();

  $('#education').innerHTML=C.education.map(e=>`<article><h3>${esc(e.degree)}</h3><div>${esc(e.school)}, ${esc(e.place)}</div><small>${esc([e.when,e.note].filter(Boolean).join(' · '))}</small></article>`).join('');
  const T=PF.thesis;
  $('#thesisbox').innerHTML=`<article class="glass thesis tilt"><div><h3>${esc(T.title)}</h3><p>${esc(T.summary)}</p>${tags(T.tags)}</div><dl>${T.facts.map(f=>`<dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd>`).join('')}</dl></article>`;
  $('#projlist').innerHTML=C.projects.map(p=>{
    const m=p.pub&&pubs.find(x=>x.title.toLowerCase()===p.pub.toLowerCase());
    return `<article class="glass tilt"><p class="meta">${esc(p.kind)} · ${esc(p.when)}</p><h3>${esc(p.title)}</h3><p class="note">${esc(p.desc)}</p>${tags(p.tags)}${m?`<p><a class="mail" style="font-size:.9rem" href="${m.url}" target="_blank" rel="noopener">Read the paper ↗</a></p>`:''}</article>`;}).join('');
  $('#explist').innerHTML=C.experience.map(x=>`<article><h3>${esc(x.role)} · ${esc(x.org)}</h3><small>${esc(x.when)}</small><ul>${x.points.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></article>`).join('');
  $('#skilllist').innerHTML=PF.skills.map(s=>`<article class="glass tilt"><h3>${esc(s.group)}</h3>${tags(s.items)}</article>`).join('');
  $('#boards').innerHTML=S.editorialBoards.map(b=>`<li>${esc(b)}</li>`).join('');
  $('#reviews').innerHTML=[...S.peerReviews].sort((a,b)=>b.count-a.count).map(r=>`<li><span>${esc(r.journal)}</span><b>${r.count}</b></li>`).join('');
  $('#awards').innerHTML=S.awards.map(a=>`<p><strong>${esc(a.title)}</strong></p><p class="note">${esc(a.detail)}</p><p><em>“${esc(a.paper)}”</em></p>`).join('');
  $('#roadlist').innerHTML=PF.roadmap.map(r=>`<article class="glass tilt"><p class="meta">${r.start} to ${r.end}</p><h3>${esc(r.title)}</h3><p class="note">${esc(r.summary)}</p>${tags(r.tags)}</article>`).join('');

  /* publications: search + topic filter */
  let topic='All';
  const topics=['All',...new Set(pubs.flatMap(p=>p.tags||[]))];
  function list(){
    const q=$('#search').value.toLowerCase();
    $('#publist').innerHTML=pubs.filter(p=>(topic==='All'||(p.tags||[]).includes(topic))&&(p.title+' '+p.venue).toLowerCase().includes(q))
      .map(p=>`<li><a class="glass" href="${esc(p.url)}" target="_blank" rel="noopener"><span class="yr">${p.year}</span><span><strong>${esc(p.title)}</strong><span class="meta">${esc(p.venue)}</span></span><span class="go">Open ↗</span></a></li>`).join('')||'<li class="note">No publications match.</li>';
  }
  $('#filters').innerHTML=topics.map(t=>`<button aria-pressed="${t==='All'}">${esc(t)}</button>`).join('');
  $('#filters').onclick=e=>{const b=e.target.closest('button');if(!b)return;topic=b.textContent;all('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));list();};
  $('#search').oninput=list; list();

  /* metrics */
  const reviews=Math.max(S.peerReviews.reduce((n,r)=>n+r.count,0),A.peerReviews||0);
  function count(id,n){
    const el=$(id); let t0;
    el.textContent=n;
    if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    requestAnimationFrame(function f(t){t0=t0||t;const k=Math.min((t-t0)/1400,1);el.textContent=Math.round(n*k);if(k<1)requestAnimationFrame(f);});
  }
  count('#m-pubs',pubs.length); count('#m-reviews',reviews); count('#m-boards',S.editorialBoards.length);
  const cites=P.citationsManual!=null?P.citationsManual:A.citations;
  if(cites!=null){count('#m-cite',cites);$('#m-cite-note').textContent=P.citationsManual!=null?'Google Scholar':'Source: OpenAlex';}

  window.PF_showCitations=(n,note)=>{if(P.citationsManual!=null)return;count('#m-cite',n);$('#m-cite-note').textContent=note;};

  $('#year').textContent=new Date().getFullYear();
  if(A.updated)$('#updated').textContent='Metrics updated '+A.updated;

  /* typing line */
  const el=$('#typed'); let i=0,j=P.fields[0].length,del=true;
  const bar=$('#load'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  (function type(){
    const w=P.fields[i];
    j+=del?-1:1; el.textContent=w.slice(0,j);
    let d=del?35:70;
    if(!del&&j===w.length){del=true;d=1800;}
    else if(del&&j===0){del=false;i=(i+1)%P.fields.length;
      if(!calm)bar.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:P.fields[i].length*70+1800,fill:'forwards'});}
    setTimeout(type,d);
  })();

  $('#menu').onclick=()=>{const o=$('#navlinks').classList.toggle('open');$('#menu').setAttribute('aria-expanded',o);};
  $('#navlinks').onclick=()=>$('#navlinks').classList.remove('open');

  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.05});
  all('main h2,.grid>*,.timeline article,.thesis,.about>*').forEach(e=>{e.classList.add('reveal');io.observe(e);});
})();
