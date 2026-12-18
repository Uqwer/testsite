// Parametrische Kleeblattschlinge mit einem röhrenförmigen Querschnitt.
(() => {
  const {sin, cos, PI, hypot} = Math;
  const tau = 2*PI;
  const canvas = document.getElementById('knot');
  const ctx = canvas.getContext('2d');
  const point = t => [sin(t)+2*sin(2*t), cos(t)-2*cos(2*t), -sin(3*t)];
  const unit = a => a.map(x => x/hypot(...a));
  const cross = ([a,b,c],[x,y,z]) => [b*z-c*y,c*x-a*z,a*y-b*x];
  const rows = 156, cols = 32;
  const mesh = Array.from({length:rows}, (_,i) => {
    const t = tau*i/rows, p = point(t);
    const tangent = unit([cos(t)+4*cos(2*t),-sin(t)+4*sin(2*t),-3*cos(3*t)]);
    const u = unit(cross(tangent,[0,0,1])), v = cross(tangent,u);
    return Array.from({length:cols}, (_,j) => {
      const a = tau*j/cols;
      const normal = u.map((x,k) => x*cos(a)+v[k]*sin(a));
      return {p:p.map((x,k)=>x+.43*normal[k]), normal};
    });
  });
  let angle = 0, pending = false;
  function draw(){
    pending = false;
    const scale = Math.min(2,devicePixelRatio)*canvas.clientWidth/600;
    canvas.width = Math.round(600*scale);
    canvas.height = Math.round(450*scale);
    ctx.scale(scale,scale);
    const a = angle*PI/180, b = -.33;
    const rotate = ([x,y,z]) => {
      const h = x*cos(a)+z*sin(a);
      return [h*cos(b)-y*sin(b),h*sin(b)+y*cos(b),z*cos(a)-x*sin(a)];
    };
    const grid = mesh.map(row => row.map(({p,normal}) => {
      const [x,y,z] = rotate(p);
      const [nx,ny,nz] = rotate(normal);
      return {x:300+x*65,y:236+y*65,z,light:-.38*nx-.58*ny+.72*nz,nz};
    }));
    const faces = [];
    grid.forEach((row,i) => row.forEach((p,j) => {
      const next = grid[(i+1)%rows], k = (j+1)%cols;
      const q = next[j], r = next[k], s = row[k];
      if(p.nz+q.nz+r.nz+s.nz < -.4) return;
      faces.push({points:[p,q,r,s],depth:p.z+q.z+r.z+s.z,light:(p.light+r.light)/2});
    }));
    faces.sort((a,b)=>a.depth-b.depth);
    ctx.lineJoin='round';
    ctx.strokeStyle='#1237b8';
    ctx.lineWidth=.72;
    for(const {points,light} of faces){
      ctx.beginPath();
      for(const p of points) ctx.lineTo(p.x,p.y);
      ctx.closePath();
      ctx.fillStyle='hsl(225 98% '+(43+52*Math.max(0,light))+'%)';
      ctx.fill();
      ctx.stroke();
    }
  }
  function turn(value){
    angle=Math.round((value%360+360)%360);
    canvas.setAttribute('aria-valuenow',angle);
    if(!pending) requestAnimationFrame(draw);
    pending=true;
  }
  let origin;
  canvas.onpointerdown = e => {
    if(!e.isPrimary || e.button!==0) return;
    canvas.setPointerCapture(e.pointerId);
    origin=[e.clientX,angle];
  };
  canvas.onpointermove = e => {
    if(canvas.hasPointerCapture(e.pointerId)) turn(origin[1]+(e.clientX-origin[0])*360/canvas.clientWidth);
  };
  canvas.onkeydown = e => {
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key)) return;
    e.preventDefault();
    turn(e.key==='Home'?0:e.key==='End'?359:angle+(['ArrowLeft','ArrowDown'].includes(e.key)?-5:5));
  };
  new ResizeObserver(()=>turn(angle)).observe(canvas);

  // Kleine Vektorgrafiken für die drei Lernangebote.
  const [book,cone,video] = document.querySelectorAll('.art');
  const curve = (el,d) => el.insertAdjacentHTML('beforeend','<path d="'+d+'"/>');
  for(let i=0;i<16;i++){
    const y=16+i*4;
    curve(book,`M48 ${y+15} Q98 ${y-14} 160 ${y+30} Q220 ${y-14} 272 ${y+15}`);
  }
  curve(book,'M48 31V91L160 123L272 91V31 M160 46V123');
  for(let i=0;i<26;i++){
    const x=78+164*i/25;
    curve(cone,`M160 6L${x} ${107+16*sin(PI*i/25)}`);
  }
  cone.insertAdjacentHTML('beforeend','<ellipse cx="160" cy="107" rx="82" ry="16"/><ellipse cx="154" cy="72" rx="56" ry="14" transform="rotate(-17 154 72)" fill="#94e4c9" stroke-width="2"/><circle cx="155" cy="46" r="20"/>');
  for(let i=0;i<16;i++){
    const y=40+4*i;
    curve(video,`M22 ${y} C80 ${y-108} 100 ${y+100} 160 ${y} S240 ${y-36} 298 ${y}`);
  }
  video.insertAdjacentHTML('beforeend','<circle cx="160" cy="70" r="34" fill="#ffeadc" stroke-width="2"/><path d="M151 54L176 70L151 86Z" fill="currentColor"/>');
})();
