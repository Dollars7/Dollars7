// Signal & Orbit | Original mathematical loops for the GitHub profile.
// Node 20+, npm install --no-save @napi-rs/canvas@0.1.100, FFmpeg 7 on PATH.
// Run node motion.cjs. Use --pair for one combined GIF.
// This is generative artwork, not a recording or a contribution history.
const {createCanvas}=require('@napi-rs/canvas')
const {spawnSync}=require('node:child_process')
const {join}=require('node:path')
const {sin,cos,PI,exp,sqrt,max,min,pow,hypot,atan2}=Math
const TAU=PI*2,W=640,H=166,Y=H/2,T=80,fps=20
const ok=(x)=>max(0,min(1,x))
const dot=(g,x,y,r,c)=>{
  g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=c;g.fill()
}
function glow(g,x,y,r,c){
  const brush=g.createRadialGradient(x,y,0,x,y,r)
  brush.addColorStop(0,c);brush.addColorStop(1,'rgba(0,40,125,0)')
  dot(g,x,y,r,brush)
}
function stage(g){
  g.fillStyle='#081529';g.fillRect(0,0,W,H)
  for(let x=8;x<W;x+=16)for(let y=3;y<H;y+=16)dot(g,x,y,.85,'#183056')
  for(const x of [17,W-17])for(const y of [17,H-17]){
    g.fillStyle='#406996';g.fillRect(x-4,y,9,1);g.fillRect(x,y-4,1,9)
  }
}
function line(g,points,w,color){
  g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y))
  g.lineWidth=w;g.lineCap='round';g.strokeStyle=color;g.stroke()
}
function snake(g,path,at,spacing,show){
  // Evaluate the trail in path coordinates. Depth testing keeps the orbit behind the sphere.
  for(let k=20;k>=0;k--){
    const u=at-k*spacing,[x,y,z]=path(u),[xx,yy]=path(u+.0002)
    if(!show(z))continue
    const angle=atan2(yy-y,xx-x),size=k===0?18:13-k*.39
    g.save();g.translate(x,y);g.rotate(angle)
    if(!k)glow(g,0,0,22,'#56fff986')
    g.fillStyle=k===0?'#b9fff1':`hsl(${170+k*3},96%,${70-k*1.4}%)`
    g.beginPath();g.roundRect(-size*.5,-size*.5,size,size,k===0?6:2.1);g.fill()
    if(!k){dot(g,3,-4,1.85,'#08254d');dot(g,3,4,1.85,'#08254d')}
    g.restore()
  }
}
function signal(g,t){
  stage(g)
  const a=t*TAU
  // 1 kHz at 48 kHz is 48 samples per cycle. Render an artistic phase sweep.
  const w=(u,phase=0)=>{
    const beats=sin(PI*u)**2, envelope=beats**.82
    const angle=TAU*3*u-a+phase
    return [u*W,Y+envelope*(44*sin(angle)+10*sin(2*angle+a*2)+8*sin(a+phase)),1]
  }
  glow(g,W/2,Y,207,'#113a8990')
  for(let j=-12;j<=12;j++){
    const fade=1-Math.abs(j)/14,points=[]
    for(let i=0;i<=320;i++)points.push(w(i/320,j*.107))
    line(g,points,j===0?2.8:1.25,j===0?'#89f9ff':j<0?`rgba(64,115,255,${.20+fade*.52})`:`rgba(0,209,251,${.11+fade*.47})`)
  }
  for(const u of [.14,.32,.5,.68,.86]){
    const [x,y]=w(u),dt=(t-u+1)%1,r=ok(dt*1.9)
    if(dt>.55){glow(g,x,y,13,'#ffc65675');dot(g,x,y,4*r,'#ffd97c')}
    if(dt<.08){
      g.save();g.globalAlpha=1-dt/.08;g.strokeStyle='#fff7bc';g.lineWidth=2
      g.beginPath();g.arc(x,y,5+dt*253,0,TAU);g.stroke();g.restore()
    }
  }
  snake(g,u=>w(u-Math.floor(u)),t,.017,()=>true)
}
// Orthographic rim lighting based on the Fresnel term in the shader project.
// The light orbits and the material stays still. Reinhard white point is 3.
function shade(g,t){
  const size=136,r=64,layer=createCanvas(size,size),ctx=layer.getContext('2d')
  const image=ctx.createImageData(size,size),p=image.data
  const a=TAU*t,light=[-.64*cos(a),.65,.56+.34*sin(a)]
  const norm=hypot(...light),L=light.map(l=>l/norm)
  const tone=c=>c*(1+c/9)/(1+c)
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const u=(x+.5-size/2)/r,v=(size/2-y-.5)/r,d=u*u+v*v
    if(d>=1)continue
    const z=sqrt(1-d),kd=max(0,u*L[0]+v*L[1]+z*L[2]),rim=(1-z)**2
    const ix=(x+y*size)*4
    const colors=[.022+.044*kd+1.6*rim,.046+.32*kd+2.45*rim,.22+1.75*kd+3*rim]
    for(let n=0;n<3;n++)p[ix+n]=Math.round(255*tone(colors[n]))
    p[ix+3]=255*ok((1-sqrt(d))*r)
  }
  ctx.putImageData(image,0,0);g.drawImage(layer,(W-size)/2,(H-size)/2)
}
function orbit(g,t){
  t=(t+.8)%1
  stage(g);glow(g,W/2,Y,155,'#1649b6ae')
  const a=TAU*t,tilt=-.22+.055*sin(a)
  const ellipse=(u,r,angle=tilt)=>{
    const x=r*cos(TAU*u),z=r*sin(TAU*u),y=.165*z
    return [W/2+x*cos(angle)-y*sin(angle),Y+x*sin(angle)+y*cos(angle),z]
  }
  for(let side=0;side<2;side++){
    if(side)shade(g,t)
    for(let i=-6;i<=6;i++){
      const points=[]
      for(let j=0;j<=160;j++)points.push(ellipse((1-side)*.5+j/320,189+i*6,tilt+i*.006))
      line(g,points,i===0?2.4:1,i===0?'#7ae9ff':`rgba(54,142,255,${.62-Math.abs(i)*.062})`)
    }
    for(const u of [.08,.25,.42,.57,.75,.92]){
      const [x,y,z]=ellipse(u,189),delta=(t-u+1)%1
      if(+(z>=0)!==side||delta<.43) continue
      glow(g,x,y,11,'#ffd05790');dot(g,x,y,4,'#ffd97c')
    }
    snake(g,u=>ellipse(u,189),t,.0105,z=>+(z>=0)===side)
  }
}
function encode(name,draw,width=W){
  const canvas=createCanvas(width,H),g=canvas.getContext('2d'),frames=[]
  for(let frame=0;frame<T;frame++){
    draw(g,(frame/T+.35)%1);frames.push(canvas.toBuffer('image/png'))
  }
  const args=['-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate',String(fps),
    '-vcodec','png','-i','pipe:0','-filter_complex',
    '[0:v]scale=iw*0.65:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=112:stats_mode=full[pal];[b][pal]paletteuse=dither=none:diff_mode=rectangle',
    '-loop','0',join(__dirname,name+'.gif')]
  const result=spawnSync('ffmpeg',args,{input:Buffer.concat(frames)})
  if(result.error||result.status!==0)throw result.error||new Error(result.stderr.toString())
}
if(process.argv.includes('--pair')){
  encode('signal-orbit',(g,t)=>{
    signal(g,t);g.save();g.translate(W,0);orbit(g,t);g.restore()
  },2*W)
}else{
  encode('signal',signal)
  encode('orbit',orbit)
}
