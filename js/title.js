/* Browser-tab effect: the full title, then the six fields one by one. Edit the list below. */
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const full=document.title;
  const fields=['Machine Learning','Robotics','Knowledge Engineering','Internet of Things','Healthcare','Data Science'];
  const frames=[['Md Musa Haque | Trustworthy AI Researcher',4000]]
    .concat(fields.map(f=>[f+' | Md Musa Haque',2000]),[[full,3000]]);
  let i=0;
  (function next(){const [text,ms]=frames[i];document.title=text;i=(i+1)%frames.length;setTimeout(next,ms);})();
})();
