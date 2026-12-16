/*
 * Node 20+ · run node showcase/build.mjs in the profile repo.
 * Rebuilds six self-contained data cards. No network, tracking or browser scripts.
 * Change the links in README.md if moving these to another GitHub account.
 */
import { writeFileSync } from 'node:fs'
import { deflateSync } from 'node:zlib'

const text = (x,y,size,fill,words,weight=400,extra='') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight}" ${extra}>${words}</text>`
const mid = (x,y,size,fill,words,weight=500) => text(x,y,size,fill,words,weight,'text-anchor="middle"')
const path = (d,stroke,width=1.7,options='') =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${options}/>`
const box = (x,y,w,h,fill,rx=10,border='none') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${border}"/>`
const dot = (x,y,r,fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`

// Agent -> Firestore (one batch), and Agent -> Pub/Sub -> private Cloud Run worker.
// This schematic omits the front-end, authentication and the worker's return path.
function noteFlow(){
  const blue='#275bdc', teal='#067a78', dark='#143467'
  const arrow=(x,y,c)=>path(`M${x-5} ${y-5}l5 5 -5 5`,c,2)
  return [
    path('M79 66H98C118 66 104 33 127 33H163',blue,2.1),arrow(163,33,blue),
    path('M79 66H98C118 66 104 98 127 98H163',teal,2.1),arrow(163,98,teal),
    path('M250 98H284',teal,2.1),arrow(284,98,teal),
    box(2,44,82,44,dark,13),mid(43,71,15,'white','Agent',700),
    box(171,9,202,47,'#ffffff',12,'#bbcffa'),
    // Two documents in one write batch.
    box(184,24,15,19,'#ddeaff',3,blue),box(189,20,15,19,'white',3,blue),
    path('M193 26h7m-7 5h5',blue,1.2),
    text(216,29,14,dark,'Firestore',700),text(216,45,12.5,'#324d78','Plan + revision',500),
    box(171,78,81,40,'#ccf3eb',11,'#9bded2'),mid(211.5,103,14,'#075c54','Pub/Sub',600),
    box(292,78,81,40,'#096b68',11),mid(332.5,103,14,'white','Worker',600),
  ].join('\n')
}

// Match the first 144 samples of each 2,048-sample frame from the 1 kHz test.
// https://github.com/Dollars7/music-visualizer-studio/blob/main/src/audio/features/AudioFeatureExtractor.test.ts#L45-L58
function audio(){
  const labels=['Silence','New note','Same note']
  const out=[]
  for(let i=0;i<3;i++){
    const x=1+i*128, c=i===1?'#00675b':'#2a6267'
    out.push(box(x,9,118,111,i===1?'#b9f2df':'#ffffff',13,i===1?'#7fdcbc':'#b4dedb'))
    out.push(mid(x+59,32,14,c,labels[i],700))
    out.push(path(`M${x+8} 62h102`,'#9ecdc6',1))
    let d=''
    for (let j=0;j<144;j++) {
      const s=i===0?0:0.9*Math.sin(2*Math.PI*1000*j/48000)
      d+=(j===0?'M':'L')+(x+8+102*j/143).toFixed(2)+' '+(62-21*s).toFixed(2)
    }
    out.push(path(d,i===1?'#007f68':'#367684',2.05))
    out.push(dot(x+19,100,3.6,i===1?'#007f68':'#8aa8a8'))
    out.push(mid(x+65,104,12.5,c,i===1?'Onset · yes':'Onset · no',600))
  }
  return out.join('\n')
}

// Tiny RGBA encoder for the quantitative shader comparison. Keep the SVG offline.
function word(v) { const a=Buffer.alloc(4); a.writeUInt32BE(v>>>0); return a }
function chunk(tag,data){
  const body=Buffer.concat([Buffer.from(tag),data])
  let crc=-1
  for(const byte of body){
    crc^=byte
    for(let k=0;k<8;k++) crc=(crc>>>1)^((crc&1)?0xedb88320:0)
  }
  return Buffer.concat([word(data.length),body,word(~crc)])
}

// Orthographic unit spheres. Fixed light, material and camera across all three.
// Equations from WebGL-Shader-Playground/src/shaders/{phong,fresnel,toon}.frag
// and lib/tonemap.glsl. This is a numerical illustration, not a screenshot.
function sphere(model){
  const n=232, stride=4*n+1, pixels=Buffer.alloc(n*stride)
  const normalize=v=>v.map(p=>p/Math.hypot(...v))
  const L=normalize([-.61,.70,.68]), H=normalize([L[0],L[1],L[2]+1])
  const ambient=[.055,.14,.38], diffuse=[.14,.68,.98], specular=[2.4,2.7,3.2]
  const tone=c=>c*(1+c/9)/(1+c)
  for(let j=0;j<n;j++) for(let i=0;i<n;i++){
    const x=(2*i+1-n)/n, y=(n-2*j-1)/n, r=Math.hypot(x,y)
    if(r>1) continue
    const z=Math.sqrt(1-r*r)
    const dot=v=>x*v[0]+y*v[1]+z*v[2]
    const d=dot(L), kd=Math.max(0,d)
    const ks=model==='Fresnel'?(1-z)**2:d<0?0:Math.max(0,dot(H))**36
    const k=j*stride+i*4+1
    for(let b=0;b<3;b++){
      const c=model==='Toon' ? ambient[b]+(d>=.5?diffuse[b]:0)
        : tone(ambient[b]+diffuse[b]*kd+specular[b]*ks)
      pixels[k+b]=Math.round(255*Math.min(1,c))
    }
    pixels[k+3]=Math.round(255*Math.min(1,(1-r)*n/2))
  }
  const png=Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),
    chunk('IHDR',Buffer.concat([word(n),word(n),Buffer.from([8,6,0,0,0])])),
    chunk('IDAT',deflateSync(pixels,{level:9})),chunk('IEND',Buffer.alloc(0))])
  return png.toString('base64')
}
function shaders(){
  return ['Phong','Fresnel','Toon'].map((name,i)=>{
    const x=60+128*i
    return `<image x="${x-46}" y="2" width="92" height="92" xlink:href="data:image/png;base64,${sphere(name)}"/>\n`+
      mid(x,118,14,'#e1edff',name,600)
  }).join('\n')
}

const cards=[
  {id:'noteflow',name:'NoteFlow Agent',category:'CLOUD SYSTEMS',subtitle:'Start practicing while deeper analysis runs.',
   action:'Try the study planner',desc:'The agent writes a plan and revision to Firestore and sends work via Pub/Sub to a worker.',
   color:['#eff4ff','#d7e8ff','#122c5d','#344d7a','#2258c9','#c3d9ff'],draw:noteFlow},
  {id:'shaders',name:'WebGL Shader Playground',category:'INTERACTIVE GRAPHICS',subtitle:'One shape, one light, nine shading models.',
   action:'Switch shaders',desc:'Phong, Fresnel and toon shading compared on identical spheres with the same light.',
   color:['#0b1531','#142e57','#ffffff','#c0d3f5','#79e0fc','#213f68'],draw:shaders},
  {id:'music',name:'Music Visualizer Studio',category:'AUDIO ENGINEERING',subtitle:'How do you detect a note just once?',
   action:'Read the 1 kHz test',desc:'The detector flags the start of the first tone after silence and ignores an identical repeated frame.',
   color:['#e9fbf7','#d1f3ee','#0b393b','#27595c','#006a61','#b5e7dd'],draw:audio},
]
for(const [i,c] of cards.entries()){
  const data=c.draw()
  for(const small of [false,true]){
    const [a,b,title,ink,accent,line]=c.color
    const [w,h,left]=small?[402,265,21]:[846,159,28]
    const nx=small?13:444,ny=small?125:15
    const svg=[
      `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="Arial, Helvetica, sans-serif" role="img" aria-labelledby="t d">`,
      `<title id="t">${c.name}</title><desc id="d">${c.desc}</desc>`,
      `<defs><linearGradient id="bg" x2="1" y2=".3"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`,
      box(.6,.6,w-1.2,h-1.2,'url(#bg)',17,line),
      text(left,small?25:30,11.5,accent,'0'+(i+1)+'　/　'+c.category,700,'letter-spacing="1.55"'),
      text(left,small?55:66,small?24:27,title,c.name,700,'letter-spacing="-.68"'),
      text(left,small?79:93,small?15:16.5,ink,c.subtitle),
      path(`M${left} ${small?104:128}h11m-5 -5 5 5 -5 5`,accent,1.9),
      text(left+21,small?109:133,15,accent,c.action,700),
      `<g transform="translate(${nx} ${ny})">`,data,'</g>','</svg>',''
    ].join('\n')
    const file=c.id+(small?'-small':'')+'.svg'
    writeFileSync(new URL(file,import.meta.url),svg)
  }
}
