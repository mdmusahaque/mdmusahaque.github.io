/* Whole-page mouse effect: spotlight, glowing trail, constellation, card tilt, CV burst */
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const cv=document.getElementById('fx'),g=cv.getContext('2d'),spot=document.getElementById('spot');
  const m={x:-999,y:-999};let W,H,dots=[],trail=[];
  function size(){
    const r=Math.min(devicePixelRatio,2);W=innerWidth;H=innerHeight;
    cv.width=W*r;cv.height=H*r;cv.style.width=W+'px';cv.style.height=H+'px';g.setTransform(r,0,0,r,0,0);
    dots=Array.from({length:Math.min(90,W*H/16000|0)},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25}));
  }
  size();addEventListener('resize',size);
  const col={};
  function colors(){const c=getComputedStyle(document.documentElement);col.a=c.getPropertyValue('--accent-rgb').trim();col.c=c.getPropertyValue('--cyan-rgb').trim();}
  colors();addEventListener('themechange',colors);
  addEventListener('pointermove',e=>{
    m.x=e.clientX;m.y=e.clientY;trail.push({x:m.x,y:m.y,a:1});if(trail.length>30)trail.shift();
    spot.style.transform=`translate(${m.x}px,${m.y}px)`;
  });
  (function draw(){
    g.clearRect(0,0,W,H);
    const dot=`rgba(${col.a},.45)`,link=col.a,tail=col.c;
    for(const d of dots){
      d.x=(d.x+d.vx+W)%W;d.y=(d.y+d.vy+H)%H;
      g.fillStyle=dot;g.fillRect(d.x,d.y,1.6,1.6);
      const k=Math.hypot(d.x-m.x,d.y-m.y);
      if(k<170){g.strokeStyle=`rgba(${link},${(1-k/170)*.55})`;g.beginPath();g.moveTo(d.x,d.y);g.lineTo(m.x,m.y);g.stroke();}
    }
    g.lineCap='round';
    for(let i=1;i<trail.length;i++){
      const a=trail[i-1],b=trail[i];b.a*=.9;
      g.strokeStyle=`rgba(${tail},${b.a*.6})`;g.lineWidth=b.a*4*(i/trail.length);
      g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();
    }
    g.lineWidth=1;requestAnimationFrame(draw);
  })();

  document.querySelectorAll('.tilt').forEach(c=>{
    c.addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse')return;
      const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      c.style.transform=`perspective(900px) rotateY(${x*7}deg) rotateX(${-y*7}deg)`;
    });
    c.addEventListener('pointerleave',()=>c.style.transform='');
  });

  document.querySelectorAll('[data-cv]').forEach(b=>b.addEventListener('click',()=>{
    const r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
    for(let i=0;i<28;i++){
      const s=document.createElement('i');s.className='spark';document.body.appendChild(s);
      const a=i/28*6.283,d=70+Math.random()*80;
      s.animate([{transform:`translate(${x}px,${y}px)`,opacity:1},{transform:`translate(${x+Math.cos(a)*d}px,${y+Math.sin(a)*d}px) scale(0)`,opacity:0}],{duration:800,easing:'ease-out'}).onfinish=()=>s.remove();
      s.style.left=s.style.top='0';
    }
  }));
})();
