/* Live total citations from OpenAlex (by ORCID). Refreshes on page load,
   every 6 hours while open. Keeps the last good number if OpenAlex is unreachable.
   Never put an API key here: this file is public. */
(function(){
  if(PF.profile.citationsManual!=null)return;
  const KEY='pf-cites', HOURS=6*3600e3;
  const read=()=>{try{return JSON.parse(localStorage.getItem(KEY));}catch(e){return null;}};
  const show=c=>PF_showCitations(c.n,'Live · OpenAlex · '+new Date(c.t).toLocaleDateString());
  async function refresh(){
    const c=read();
    if(c&&Date.now()-c.t<HOURS)return show(c);
    try{
      const r=await fetch('https://api.openalex.org/works?filter=author.orcid:'+PF.profile.orcid+'&per-page=200&select=cited_by_count');
      if(!r.ok)throw new Error(r.status);
      const w=(await r.json()).results;
      if(!w.length)return;
      const fresh={n:w.reduce((s,x)=>s+(x.cited_by_count||0),0),t:Date.now()};
      try{localStorage.setItem(KEY,JSON.stringify(fresh));}catch(e){}
      show(fresh);
    }catch(e){if(c)show(c);}
  }
  refresh();setInterval(refresh,HOURS);
})();
