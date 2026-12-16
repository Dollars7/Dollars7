// allan | Signal × Orbit | Two GitHub Gist pins cut from one continuous animation.
// Node 20+, npm install --no-save @napi-rs/canvas@0.1.100, FFmpeg 7 on PATH.
// Run node motion.cjs. Add --preview to also write a full-width proof.
// This is generative art. The signal is synthetic.
const {createCanvas}=require('@napi-rs/canvas')
const {spawnSync}=require('node:child_process')
const {join}=require('node:path')
const {sin,cos,PI,sqrt,max,min,pow,hypot,atan2,abs}=Math
const TAU=PI*2,W=1280,H=166,Y=H/2,T=160,fps=20,C=960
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
  g.lineWidth=w;g.lineJoin='round';g.lineCap='round';g.strokeStyle=color;g.stroke()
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
  ctx.putImageData(image,0,0);g.drawImage(layer,C-size/2,(H-size)/2)
}
const sample=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n))
const blend=(a,b,t)=>a+(b-a)*t
function cubic(p,q,r,s,t){
  return p.map((v,i)=>v*(1-t)**3+3*q[i]*(1-t)**2*t+3*r[i]*(1-t)*t*t+s[i]*t**3)
}
const tilt=-.222, radius=192
function ring(a,r=radius,b=tilt){
  const x=r*cos(a),z=r*sin(a),y=.165*z
  return [C+x*cos(b)-y*sin(b),Y+x*sin(b)+y*cos(b),z]
}
function tangent(a,dist){
  const [x,y]=ring(a),[u,v]=ring(a-.001)
  const k=dist/hypot(u-x,v-y)
  return [x+(u-x)*k,y+(v-y)*k]
}
// One pen stroke, from the signal through five hand-drawn lowercase letters
// to the near side of the orbit. Each row holds two controls and an endpoint.
const strokes = [
  [ 30,83,  45, 54,  77,84], [106,112,115,106,148,80],
  // a
  [166, 65,186, 60,193,79], [188, 53,146, 71,138,101],
  [129,136,176,112,198,67], [192, 83,165,142,215,108],
  // ll
  [253, 82,295, 20,270,24], [248, 28,211,153,271,108],
  [309, 82,351, 20,326,24], [304, 28,269,147,325,109],
  // a
  [345, 95,378, 47,396,78], [389, 53,348, 73,341,101],
  [333,136,377,112,401,67], [395, 83,372,143,419,108],
  // n
  [431, 99,441, 76,448,68], [443, 84,436,101,430,117],
  [446, 87,487, 45,482,81], [480, 95,454,137,503,109],
  // terminal flourish returns to a horizontal line before the cut
  [522, 98,541, 53,566,69], [583, 80,590,83,610,83]
]
function signature(){
  let prev=[0,Y]
  const pen=[[0,Y,1]]
  for(let i=0;i<strokes.length;i++){
    const [x1,y1,x2,y2,x,y]=strokes[i]
    for(let j=1;j<=50;j++)pen.push([...cubic(prev,[x1,y1],[x2,y2],[x,y],j/50),1])
    prev=[x,y]
  }
  return pen
}
// Secondary strands bloom only on the lead-in and exit, leaving the name clear.
function strands(g,main,t){
  for(const side of [0,1]){
    const p=side?main.slice(-101):main.slice(0,101)
    for(let j=-8;j<=8;j++){
      if(!j)continue
      const ribbon=p.map(([x,y],i)=>{
        const u=i/100,k=sin(PI*u)**2
        return [x+k*j*.95,y+k*j*(2.3+.65*sin(t*TAU+u*PI+side*PI+j*.08))]
      })
      line(g,ribbon,1.3,j<0?'#397af19b':'#1bb6f987')
    }
  }
}

// Build one world-space curve. The two edges at x=640 always have a
// horizontal tangent, even when the browser starts the two files apart.
function route(t){
  const start=2.47,end=.68-TAU
  const entry=u=>[...cubic([670,Y],[734,Y],tangent(start,-67),ring(start),u),1]
  const exit=u=>[...cubic(ring(end).slice(0,2),tangent(end,56),[1206,Y],[W,Y],u),1]
  const main=signature(),bridge=[[670,Y,1],...sample(120,entry).slice(1)]
  const circle=sample(820,u=>ring(blend(start,end,u)))
  const tail=sample(135,exit)
  const points=[...main,...bridge,...circle.slice(1),...tail.slice(1)]
  const lengths=[0]
  // Distance along the projected path, with a little extra travel in depth.
  for(let i=1;i<points.length;i++){
    const [x,y,z]=points[i], [xx,yy,zz]=points[i-1]
    const dz=i>main.length+bridge.length && i<main.length+bridge.length+circle.length-1 ? z-zz : 0
    lengths.push(lengths[i-1]+hypot(x-xx,y-yy,.14*dz))
  }
  const total=lengths.at(-1)
  function at(s){
    s=(s%total+total)%total
    let i=0,j=lengths.length-1
    while(j-i>1){
      const m=(i+j)>>1
      if(lengths[m]>s) j=m
      else i=m
    }
    const u=(s-lengths[i])/(lengths[j]-lengths[i])
    return points[i].map((v,k)=>blend(v,points[j][k],u))
  }
  const origin=lengths[main.length+48]
  const marks=[53,339,439,962,main.length+91,...[78,166,318,491,664,756].map(n=>main.length+bridge.length+n),points.length-57]
  return {at,origin,total,main,bridge,tail,marks:marks.map(i=>lengths[i])}
}
function draw(g,t){
  const {at,origin,total,main,bridge,tail,marks}=route(t)
  const head=origin+total*t
  stage(g)
  glow(g,310,Y,248,'#103885b2')
  glow(g,W/2,Y,175,'#074b7960')
  glow(g,C,Y,176,'#164dbc9f')
  const track=[...main,...bridge]
  for(const p of [track,tail]){
    line(g,p,19,'#1976ff10')
    line(g,p,9,'#0bcefd28')
    line(g,p,5,'#26caff49')
  }
  strands(g,main,t)
  const ink=g.createLinearGradient(100,0,540,0)
  for(const [pos,c] of [[0,'#83faff'],[.3,'#9afcff'],[.58,'#9fc2ff'],[.79,'#b6dfff'],[1,'#82faff']])
    ink.addColorStop(pos,c)
  line(g,track,4.35,ink)
  line(g,tail,2.75,'#82faff')
  // Two passes let both rings and trail disappear behind the planet.
  for(const front of [false,true]){
    if(front)shade(g,(t+.87)%1)
    for(let j=-7;j<=7;j++){
      const p=sample(200,u=>ring(PI*(u+(front?0:1)),radius+j*5.8,tilt+.0055*j))
      if(!j)line(g,p,7,'#28bcff33')
      line(g,p,j?1:2.7,j?`rgba(61,145,255,${.64-abs(j)*.061})`:'#86f6ff')
    }
    for(const s of marks){
      const [x,y,z]=at(s),dt=(head-s+total)%total
      if((z>=0)!==front)continue
      if(dt>315){
        const f=ok((dt-315)/75)
        glow(g,x,y,15*f,'#ffbe477d')
        dot(g,x,y,4.35*f,'#ffcb66')
        dot(g,x-.5,y-.6,2.15*f,'#fff2a4')
      }else if(dt<92){
        g.save();g.globalAlpha=1-dt/92;g.strokeStyle='#fff7bc';g.lineWidth=2
        g.beginPath();g.arc(x,y,5+dt*.16,0,TAU);g.stroke();g.restore()
      }
    }
    for(let k=23;k>=0;k--){
      const s=head-11.5*k,[x,y,z]=at(s),[xx,yy]=at(s+1)
      if((z>=0)!==front)continue
      const angle=atan2(yy-y,xx-x+(xx-x< -W/2 ? W : 0)),size=(k===0?19:12-k*.34)*(1-.28*ok((x-75)/65)*ok((570-x)/66))
      for(const px of [x,x-W,x+W]){
        if(px< -24||px>W+24)continue
        g.save();g.translate(px,y);g.rotate(angle)
        if(!k)glow(g,0,0,24,'#56fff9ab')
        g.fillStyle=k===0?'#c1fff0':`hsl(${168+k*2.9},96%,${72-k*1.3}%)`
        g.beginPath();g.roundRect(-size*.5,-size*.5,size,size,k===0?6:2.4);g.fill()
        if(!k){dot(g,3.5,-4,2.1,'#08254d');dot(g,3.5,4,2.1,'#08254d')}
        g.restore()
      }
    }
  }
}
// Quantize once, then cut. Each panel has the same palette and frame timing.
const canvas=createCanvas(W,H),g=canvas.getContext('2d'),frames=[]
for(let i=0;i<T;i++){
  draw(g,i/T)
  frames.push(canvas.toBuffer('image/png'))
}
const proof=process.argv.includes('--preview')
const filter=[
  '[0:v]scale=832:108:flags=lanczos,split[a][b]',
  '[a]palettegen=max_colors=240:stats_mode=full[pal]',
  '[b][pal]paletteuse=dither=none:diff_mode=rectangle,split='+(proof?'3[l][r][all]':'2[l][r]'),
  '[l]crop=416:108:0:0[left]','[r]crop=416:108:416:0[right]'
].join(';')
const output=(label,file)=>['-map','['+label+']','-loop','0',join(__dirname,file+'.gif')]
const args=['-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate',String(fps),
  '-vcodec','png','-i','pipe:0','-filter_complex',filter,
  ...output('left','signal'),...output('right','orbit'),...(proof?output('all','signal-orbit'):[])]
const result=spawnSync('ffmpeg',args,{input:Buffer.concat(frames)})
if(result.error||result.status!==0)throw result.error||new Error(result.stderr.toString())
