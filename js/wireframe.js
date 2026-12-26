/* WIREFRAME #2: "Neural Cortex". An AI brain on a circuit core, orbited by one 3D symbol per
   research field (same order as fields in data/profile.js). Replace only this file to change the design. */
(function(){
  const box=document.getElementById('globe'),fields=PF.profile.fields,out=document.getElementById('field');
  let renderer;
  try{if(!window.THREE)throw 0;renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});}
  catch(e){box.innerHTML='<p style="padding:40px;text-align:center">'+fields.join(' · ')+'</p>';return;}
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(42,1,.1,100);
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));box.appendChild(renderer.domElement);
  const world=new THREE.Group(),brain=new THREE.Group();scene.add(world);world.add(brain);

  const VIOLET=0xd9bd7c,MINT=0x7fd0c8,BLUE=0x6f9fe0,ROSE=0xe39a8f,WHITE=0xffffff,DUST=0xb4bccd;
  const V=(x,y,z)=>new THREE.Vector3(x,y,z),rnd=Math.random;
  const add=(o,p)=>{p.add(o);return o;};
  const mat=(c,o)=>new THREE.LineBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false});
  const pmat=(c,s,o)=>new THREE.PointsMaterial({color:c,size:s,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false});
  const geo=p=>new THREE.BufferGeometry().setFromPoints(p);
  const segs=(p,c,o,g)=>add(new THREE.LineSegments(geo(p),mat(c,o)),g);
  const path=(p,c,o,g)=>add(new THREE.Line(geo(p),mat(c,o)),g);
  const dots=(p,c,s,o,g)=>add(new THREE.Points(geo(p),pmat(c,s,o)),g);
  const solid=(g3,c,p)=>add(new THREE.Mesh(g3,new THREE.MeshBasicMaterial({color:c,transparent:true})),p);
  const wire=(g3,c,o,p)=>add(new THREE.LineSegments(new THREE.WireframeGeometry(g3),mat(c,o)),p);
  const circle=(r,y,n)=>Array.from({length:n+1},(_,i)=>V(Math.cos(i/n*6.2832)*r,y,Math.sin(i/n*6.2832)*r));

  /* ---------- brain: two folded hemispheres joined as a synapse mesh ---------- */
  function cortex(side,n){
    const pts=[];
    for(let i=0;i<n;i++){
      const y=1-(i+.5)/n*2,r=Math.sqrt(1-y*y),a=i*2.39996;
      const x=Math.abs(Math.cos(a)*r),z=Math.sin(a)*r;
      const fold=1+.11*Math.sin(9*y+3*Math.sin(5*z))*Math.sin(8*z+3*Math.sin(6*x));
      let py=y*1.08*fold;if(py<-.45)py=-.45+(py+.45)*.45;
      pts.push(V(side*(x*1.12*fold+.07),py+.15,z*1.55*fold*(z>0?1:.95)));
    }
    return pts;
  }
  const nodes=[],links=[];
  function mesh(pts,k,c,o){
    const start=nodes.length,lines=[],seen=new Set();
    pts.forEach(p=>{nodes.push(p);links.push([]);});
    pts.forEach((p,i)=>{
      pts.map((q,j)=>[p.distanceToSquared(q),j]).sort((a,b)=>a[0]-b[0]).slice(1,k+1).forEach(([,j])=>{
        const key=Math.min(i,j)+'-'+Math.max(i,j);if(seen.has(key))return;seen.add(key);
        lines.push(p,pts[j]);links[start+i].push(start+j);links[start+j].push(start+i);
      });
    });
    segs(lines,c,o,brain);
  }
  const left=cortex(-1,420),right=cortex(1,420);
  mesh(left,4,VIOLET,.34);mesh(right,4,BLUE,.42);
  dots(left,MINT,.045,.85,brain);dots(right,VIOLET,.045,.85,brain);
  /* cerebellum and stem */
  for(let i=0;i<9;i++){
    const y=-.56-i*.055,s=Math.sin((i+1)/10*Math.PI);
    path(circle(1,0,60).map(p=>V(p.x*.78*s,y,p.z*.46*s-.92)),ROSE,.4,brain);
  }
  for(let i=0;i<8;i++){
    const a=i/8*6.2832;
    path([V(0,-.3,-.25),V(0,-.9,-.35),V(0,-1.45,-.3)].map((p,j)=>p.add(V(Math.cos(a)*(.2-j*.05),0,Math.sin(a)*(.2-j*.05)))),MINT,.45,brain);
  }
  const core=new THREE.Group();brain.add(core);core.position.y=.15;
  wire(new THREE.IcosahedronGeometry(.42,1),ROSE,.6,core);

  /* signals that travel from neuron to neuron */
  const sig=Array.from({length:110},()=>{const a=rnd()*nodes.length|0;return {a,b:links[a][0],t:rnd(),s:.8+rnd()*1.8};});
  const sigPos=new Float32Array(sig.length*3),sigGeo=new THREE.BufferGeometry();
  sigGeo.setAttribute('position',new THREE.BufferAttribute(sigPos,3));
  const firing=add(new THREE.Points(sigGeo,pmat(WHITE,.085,1)),brain);firing.frustumCulled=false;

  /* ---------- circuit board under the brain (computer science) ---------- */
  const board=new THREE.Group();world.add(board);board.position.y=-2.05;
  [.45,1.05,1.75].forEach((r,i)=>path(circle(r,0,90),i===1?VIOLET:MINT,.35,board));
  const traces=[],pads=[];
  for(let i=0;i<28;i++){
    const a=i/28*6.2832,b=a+(i%2?.16:-.16),P=(r,an)=>V(Math.cos(an)*r,0,Math.sin(an)*r);
    const end=P(i%3?2.15:1.75,b);
    traces.push(P(.45,a),P(1.2,a),P(1.2,a),P(1.5,b),P(1.5,b),end);pads.push(end);
  }
  segs(traces,BLUE,.4,board);dots(pads,MINT,.07,.9,board);

  /* ---------- one symbol per research field ---------- */
  const icons=[
    g=>{ /* Artificial Intelligence: processor chip */
      const e=new THREE.BoxGeometry(.42,.42,.08);add(new THREE.LineSegments(new THREE.EdgesGeometry(e),mat(VIOLET,.95)),g);
      wire(new THREE.OctahedronGeometry(.13),MINT,.9,g);
      const pins=[];[-.12,0,.12].forEach(k=>pins.push(V(k,.21,0),V(k,.33,0),V(k,-.21,0),V(k,-.33,0),V(.21,k,0),V(.33,k,0),V(-.21,k,0),V(-.33,k,0)));
      segs(pins,VIOLET,.9,g);},
    g=>{ /* Machine Learning: loss landscape */
      const s=new THREE.PlaneGeometry(.7,.7,10,10),p=s.attributes.position;
      for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,Math.sin(x*9)*Math.cos(y*9)*.1-.13*Math.exp(-(x*x+y*y)*25));}
      s.rotateX(-1.2);wire(s,MINT,.6,g);solid(new THREE.SphereGeometry(.05,10,10),ROSE,g).position.y=.14;},
    g=>{ /* Neural Network: layered neurons */
      const L=[3,4,4,2].map((n,i)=>Array.from({length:n},(_,j)=>V(-.33+i*.22,(j-(n-1)/2)*.17,0))),e=[];
      L.slice(1).forEach((l,i)=>l.forEach(b=>L[i].forEach(a=>e.push(a,b))));
      segs(e,VIOLET,.55,g);dots(L.flat(),MINT,.09,1,g);},
    g=>{ /* HealthCare: DNA helix */
      const A=[],B=[],r=[];
      for(let i=0;i<=40;i++){const a=i*.32,y=-.36+i*.018;A.push(V(Math.cos(a)*.17,y,Math.sin(a)*.17));B.push(V(-A[i].x,y,-A[i].z));if(i%3===0)r.push(A[i],B[i]);}
      path(A,ROSE,1,g);path(B,MINT,1,g);segs(r,VIOLET,.8,g);},
    g=>{ /* Robotics: gear */
      const ring=z=>Array.from({length:49},(_,i)=>{const a=i/48*6.2832,r=i%6<3?.34:.26;return V(Math.cos(a)*r,Math.sin(a)*r,z);});
      const f=ring(.07),b=ring(-.07);path(f,MINT,.95,g);path(b,MINT,.6,g);
      segs(f.flatMap((p,i)=>[p,b[i]]),MINT,.4,g);wire(new THREE.TorusGeometry(.11,.025,6,18),VIOLET,.8,g);},
    g=>{ /* Data Science: 3D bar chart */
      [.2,.36,.28,.52].forEach((h,i)=>{const b=new THREE.BoxGeometry(.1,h,.1),l=add(new THREE.LineSegments(new THREE.EdgesGeometry(b),mat(i%2?ROSE:BLUE,1)),g);l.position.set(-.22+i*.15,h/2-.27,0);});
      path([V(-.24,0,0),V(-.08,.15,0),V(.07,.08,0),V(.23,.33,0)],MINT,1,g);},
    g=>{ /* Knowledge Engineering: knowledge graph */
      const p=[V(0,.3,0),V(-.22,.03,.1),V(.22,.03,-.1),V(-.33,-.26,0),V(-.08,-.26,.18),V(.12,-.26,-.18),V(.34,-.24,.05)],e=[];
      [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6],[4,5]].forEach(([a,b])=>e.push(p[a],p[b]));
      segs(e,BLUE,.95,g);p.forEach((q,i)=>wire(new THREE.OctahedronGeometry(.055),i?MINT:ROSE,1,g).position.copy(q));},
    g=>{ /* Internet of Things: broadcasting device */
      solid(new THREE.SphereGeometry(.06,12,12),MINT,g).position.y=-.18;
      [.16,.28,.4].forEach(r=>path(Array.from({length:25},(_,i)=>{const a=.7+i/24*1.74;return V(Math.cos(a)*r,Math.sin(a)*r-.18,0);}),VIOLET,.95,g));
      wire(new THREE.BoxGeometry(.3,.08,.16),BLUE,.8,g).position.y=-.3;}
  ];
  const sats=fields.map((f,i)=>{
    const g=new THREE.Group(),spin=new THREE.Group(),halo=new THREE.Group();world.add(g);g.add(spin,halo);
    icons[i%icons.length](spin);
    path(circle(.48,0,48).map(p=>V(p.x,p.z,0)),MINT,.3,halo);
    const el=document.createElement('span');el.className='label';el.textContent=f;box.appendChild(el);
    const line=path(Array.from({length:30},()=>V(0,0,0)),i%2?VIOLET:MINT,.25,world);line.frustumCulled=false;
    const packet=solid(new THREE.SphereGeometry(.035,8,8),WHITE,world);
    return {g,spin,halo,el,line,packet,curve:new THREE.QuadraticBezierCurve3(V(0,.1,0),V(0,0,0),g.position)};
  });
  const orbit=path(circle(1,0,120).map(p=>V(p.x*3.05,-p.z,p.z*1.6)),VIOLET,.22,world);
  dots(Array.from({length:600},()=>V(0,0,0).randomDirection().multiplyScalar(4+rnd()*7)),DUST,.028,.6,scene);

  /* ---------- size, drag, day/night ---------- */
  let w=1,h=1,rise=2.2;
  function size(){
    w=box.clientWidth;h=box.clientHeight;renderer.setSize(w,h);cam.aspect=w/h;
    cam.position.z=Math.max(9.4,9.6/cam.aspect);
    rise=cam.aspect<1?2.75:2.2; /* taller orbit on narrow screens so labels do not collide */cam.updateProjectionMatrix();
  }
  size();new ResizeObserver(size).observe(box);

  let drag=null,vx=0,mx=0,my=0,turn=1.2,tip=.12;
  box.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];box.setPointerCapture(e.pointerId);});
  box.addEventListener('pointerup',()=>drag=null);box.addEventListener('pointercancel',()=>drag=null);
  addEventListener('pointermove',e=>{
    mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;
    if(drag){vx=(e.clientX-drag[0])*.005;turn+=vx;tip=Math.max(-.6,Math.min(.8,tip+(e.clientY-drag[1])*.004));drag=[e.clientX,e.clientY];}
  });

  const dayColors={[VIOLET]:0x1b4a86,[MINT]:0x0d6464,[BLUE]:0x2f6db5,[ROSE]:0x862c3a,[WHITE]:0x13203b,[DUST]:0x8b95aa};
  function paint(){
    const day=document.documentElement.dataset.theme==='light';
    scene.traverse(o=>{
      const m=o.material;if(!m)return;
      const u=m.userData;if(!u.base)u.base={c:m.color.getHex(),b:m.blending,o:m.opacity};
      m.color.setHex(day?dayColors[u.base.c]||u.base.c:u.base.c);
      m.blending=day?THREE.NormalBlending:u.base.b;
      m.opacity=day?Math.min(1,u.base.o*1.35):u.base.o;m.needsUpdate=true;
    });
  }
  paint();addEventListener('themechange',paint);

  let active=-1,visible=true,last=0;
  new IntersectionObserver(e=>visible=e[0].isIntersecting).observe(box);
  const v=V(0,0,0),clock=new THREE.Clock();
  (function frame(){
    requestAnimationFrame(frame);if(!visible)return;
    const t=clock.getElapsedTime(),dt=Math.min(t-last,.05);last=t;
    if(!drag){turn+=(still?0:dt*.22)+vx;vx*=.94;}
    brain.rotation.set(tip,turn,0);brain.scale.setScalar(1.28+(still?0:Math.sin(t*1.6)*.012));
    core.rotation.set(t*.5,-t*.7,0);orbit.scale.y=rise;board.rotation.y=-t*.12;
    world.rotation.x+=(my*.22-world.rotation.x)*.04;world.rotation.y+=(mx*.3-world.rotation.y)*.04;

    sig.forEach((s,i)=>{
      s.t+=dt*s.s*2;
      if(s.t>=1){const from=s.b;s.t=0;s.b=links[from][rnd()*links[from].length|0];s.a=from;}
      v.lerpVectors(nodes[s.a],nodes[s.b],s.t).toArray(sigPos,i*3);
    });
    sigGeo.attributes.position.needsUpdate=true;

    const now=Math.floor(t/2.4)%fields.length;
    if(now!==active){active=now;out.textContent=fields[now];sats.forEach((s,i)=>s.el.classList.toggle('on',i===now));}

    sats.forEach((s,i)=>{
      const a=i/fields.length*6.2832+(still?0:t*.09)+.4;
      s.g.position.set(Math.cos(a)*3.05,-Math.sin(a)*rise,Math.sin(a)*1.6);
      s.g.scale.setScalar(i===active?1.3:.95);
      s.spin.rotation.y=Math.sin(t*.9+i)*.7;s.halo.rotation.z=t*.4;
      s.curve.v1.copy(s.g.position).multiplyScalar(.5);s.curve.v1.y+=.7;
      const p=s.line.geometry.attributes.position;
      for(let k=0;k<30;k++){s.curve.getPoint(k/29,v);p.setXYZ(k,v.x,v.y,v.z);}
      p.needsUpdate=true;s.line.material.opacity=i===active?.9:.25;
      s.curve.getPoint((t*.5+i*.13)%1,s.packet.position);
    });
    renderer.render(scene,cam);

    sats.forEach((s,i)=>{
      s.g.getWorldPosition(v);const front=(v.z+1.6)/3.2;v.project(cam);
      const half=s.el.offsetWidth/2,x=Math.min(w-half,Math.max(half,(v.x+1)/2*w)),y=(1-v.y)/2*h;
      s.el.style.transform=`translate(${x-half}px,${Math.min(h-24,y+28)}px)`;
      s.el.style.opacity=i===active?1:Math.max(.75,Math.min(1,front+.5));
      s.el.style.zIndex=i===active?3:1;
    });
  })();
})();
