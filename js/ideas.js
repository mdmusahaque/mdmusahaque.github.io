/* Draws the Research Ideas section. Charts 1 and 2 update from data/publications.js. */
(function(){
  const q=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const pubs=PF.publications||[],ideas=PF.ideas;
  /* picture: the research loop */
  const nodes=[['Sense','IoT wearables, imaging, records',130,95,'--cyan'],['Understand','Neural networks, knowledge graphs',770,95,'--blue'],['Explain','Grad-CAM, SHAP, evidence paths',770,325,'--accent'],['Act','Clinicians, robots, maintenance',130,325,'--rose']];
  const flows=['M230 95H670','M770 147V273','M670 325H230','M130 273V147'];
  const links=['M225 125L378 185','M675 125L522 185','M675 295L522 235','M225 295L378 235'];
  q('#loop').innerHTML=`<svg viewBox="0 0 900 420" role="img" aria-label="A loop: sense, understand, explain, act, around trustworthy AI">
    ${links.map(d=>`<path class="spoke" d="${d}"/>`).join('')}
    ${flows.map((d,i)=>`<path class="flow" d="${d}"/><circle class="pulse" r="6"><animateMotion dur="3s" begin="${i*.75}s" repeatCount="indefinite" path="${d}"/></circle>`).join('')}
    <circle class="halo" cx="450" cy="210" r="112"/><circle class="core" cx="450" cy="210" r="92"/>
    <text class="big" x="450" y="204">Trustworthy</text><text class="big" x="450" y="232">AI</text>
    ${nodes.map(n=>`<g style="--n:var(${n[4]})"><rect x="${n[2]-124}" y="${n[3]-50}" width="248" height="100" rx="18"/><text class="nt" x="${n[2]}" y="${n[3]-6}">${n[0]}</text><text class="ns" x="${n[2]}" y="${n[3]+22}">${n[1]}</text></g>`).join('')}
  </svg>`;
  q('#loop').insertAdjacentHTML('beforeend',`<ol class="steps">${nodes.map(n=>`<li style="--n:var(${n[4]})"><b>${n[0]}</b><span>${n[1]}</span></li>`).join('')}</ol>`);
  /* real data charts */
  const years={},tags={};
  pubs.forEach(p=>{years[p.year]=(years[p.year]||0)+1;(p.tags||[]).forEach(t=>tags[t]=(tags[t]||0)+1);});
  const ym=Math.max(...Object.values(years));
  q('#byyear').innerHTML=Object.keys(years).sort().map(y=>`<div class="col"><b>${years[y]}</b><i style="--v:${years[y]/ym}"></i><span>${y}</span></div>`).join('');
  const top=Object.entries(tags).sort((a,b)=>b[1]-a[1]).slice(0,7),tm=top[0][1];
  q('#bytopic').innerHTML=top.map(t=>`<div class="row"><span>${esc(t[0])}</span><i><u style="--v:${t[1]/tm}"></u></i><b>${t[1]}</b></div>`).join('');
  /* illustrations */
  const art={
    scan:'<ellipse cx="60" cy="60" rx="38" ry="44"/><path d="M60 18v84M36 38q14 8 0 22t6 24M84 38q-14 8 0 22t-6 24"/><circle class="hot" cx="76" cy="48" r="10"/><path class="sweep" d="M14 20h92"/>',
    gear:'<circle cx="52" cy="18" r="9"/><path d="M52 28v30l22 26-6 28M52 58l-12 28 2 26M68 112h16M42 112h14"/><circle class="hot" cx="52" cy="58" r="7"/><circle class="hot" cx="74" cy="84" r="7"/><circle class="hot" cx="40" cy="86" r="6"/>',
    net:'<path class="flow" d="M60 62L22 30M60 62L98 30M60 62L60 104"/><circle class="hot" cx="60" cy="62" r="13"/><path d="M8 18h28v24H8zM84 18h28v24H84zM46 92h28v24H46zM22 24v12M16 30h12M98 24v12M92 30h12M60 98v12M54 104h12"/>',
    graph:'<path d="M60 22L26 52L44 96L88 92L98 46L60 22L58 60L26 52M58 60L44 96M58 60L88 92M58 60L98 46"/><circle class="hot" cx="58" cy="60" r="11"/><circle cx="60" cy="22" r="7"/><circle cx="26" cy="52" r="7"/><circle cx="44" cy="96" r="7"/><circle cx="88" cy="92" r="7"/><circle cx="98" cy="46" r="7"/>',
    wave:'<path d="M14 14v92h94"/><path class="flow" d="M16 30q18 0 28 8t18 10t16 18t12 16t16 18"/><path class="dash" d="M78 16v90"/><circle class="hot" cx="78" cy="74" r="7"/>'
  };
  const links2=words=>words.map(w=>pubs.find(p=>p.title.toLowerCase().includes(w.toLowerCase()))).filter(Boolean)
    .map(p=>`<li><a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.title)}</a></li>`).join('');
  const meter=(label,v)=>`<div class="meter"><span>${label}</span><i>${[1,2,3].map(n=>`<u class="${n<=v?'on':''}"></u>`).join('')}</i></div>`;
  q('#idealist').innerHTML=ideas.map((d,i)=>`<article class="glass idea">
    <div class="art"><svg viewBox="0 0 120 120" aria-hidden="true">${art[d.art]}</svg></div>
    <div class="body">
      <p class="meta">Idea ${i+1} · ${esc(d.field)}</p><h3>${esc(d.title)}</h3>
      <p class="ask">${esc(d.question)}</p><p class="note">${esc(d.approach)}</p>
      <div class="feas">${meter('Data access',d.ready[0])}${meter('Fit with my background',d.ready[1])}${meter('Ease of computing',d.ready[2])}</div>
      <details><summary>Feasibility, data and first milestone</summary>
        <h4>Builds on</h4><ul>${d.thesis?'<li><a href="#thesis">My thesis: Human Lower Exoskeleton Robot</a></li>':''}${links2(d.builds)}</ul>
        <h4>Possible data</h4><p>${d.data.map(esc).join(' · ')}</p>
        <h4>Main risk</h4><p>${esc(d.risk)}</p><h4>How I would handle it</h4><p>${esc(d.plan)}</p>
        <h4>First milestone</h4><p>${esc(d.first)}</p>
      </details>
    </div></article>`).join('');
  /* timeline */
  const m=s=>{const [y,n]=s.split('-').map(Number);return y*12+n-1;};
  const a=Math.min(...ideas.map(d=>m(d.start))),b=Math.max(...ideas.map(d=>m(d.end)))+1,span=b-a;
  const names=s=>new Date(Math.floor(m(s)/12),m(s)%12,1).toLocaleString('en-US',{month:'short',year:'numeric'});
  q('#gantt').innerHTML=ideas.map((d,i)=>`<div class="g"><span>${i+1}. ${esc(d.field)}</span><i><u style="left:${(m(d.start)-a)/span*100}%;width:${(m(d.end)+1-m(d.start))/span*100}%" title="${names(d.start)} to ${names(d.end)}"></u></i><small>${names(d.start)} to ${names(d.end)}</small></div>`).join('');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('drawn','in');io.unobserve(e.target);}}),{threshold:.08});
  document.querySelectorAll('#research .panel,#research .idea').forEach(e=>{e.classList.add('reveal');io.observe(e);});
})();
