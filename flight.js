/* Palpita, in flight. Depth increases toward the viewer.
   The large moth and its distant companions use the same articulated wings. */
;(async () => {
'use strict'
let canvas=document.getElementById('flight')
const src=await fetch(asset('art/flight.bin')).then(r=>r.arrayBuffer())
const film=new DataView(src), {sin,cos,PI,pow,sqrt,abs,max,min}=Math, tau=2*PI

window.stampFilm=film
window.dispatchEvent(new Event('filmready'))
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const home=document.getElementById('home'), front=document.getElementById('cover')
// A chapter or paper link needs the film for its printed illustration,
// but no projection buffers until the cover is actually approached.
if(home.hidden||front.getBoundingClientRect().bottom<=0){
  await new Promise(resolve=>{
    const approach=new IntersectionObserver(entries=>{
      if(!entries.at(-1).isIntersecting)return
      approach.disconnect()
      resolve()
    },{rootMargin:'160px 0px'})
    approach.observe(front)
  })
}
const clamp=x=>max(0,min(x,1)), mix=(a,b,t)=>a+(b-a)*t
function ramp(a,b,x){const s=clamp((x-a)/(b-a));return s*s*(3-2*s)}
let seed=44271
function random(){return (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296}
const normal=()=>random()+random()+random()-1.5
const count=src.byteLength/4
let gl=canvas.getContext('webgl',{alpha:false,depth:false,antialias:false,stencil:false,preserveDrawingBuffer:false,powerPreference:'low-power'})
function release(){
  gl.getExtension('WEBGL_lose_context')?.loseContext()
  const next=canvas.cloneNode(false)
  canvas.replaceWith(next)
  canvas=next
  gl=null
}
if(gl){
  const ext=gl.getExtension('WEBGL_debug_renderer_info')
  const slow=ext&&/SwiftShader|llvmpipe|Software Rasterizer|Microsoft Basic Render/i.test(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))
  if(slow&&canvas.dataset.test!=='gpu')release()
}
const total=count+94000, N=gl?total:115000
// A single fixed-point record carries the three wing poses and grain.
// At this precision a 1,000-pixel wing spans 8,192 steps. Only the
// projections needed by the selected renderer survive initialization.
let records=new Int16Array(N*16)
const base=0, high=4, low=8, grain=12
const encode=x=>max(-32767,min(32767,Math.round(8192*x)))
function put(offset,i,x,y,z,t){
  i+=offset
  records[i]=encode(x);records[i+1]=encode(y)
  records[i+2]=encode(z);records[i+3]=encode(t)
}
// Separate fore- and hindwings. The outer primaries acquire twist after the
// wrist, the trailing edge rolls below it, and the abdomen follows the beat.
function pose(buffer,i,x,y,part,lift,light,trail,scatter,jitter){
  const d=x>0?1:-1, rear=part===2, u=clamp((abs(x)-24)/490)
  if(part===0){
    const bend=ramp(60,370,y)
    put(buffer,i,(x*.88+lift*9*bend)/590,(y*.94+bend*30)/590,(39*sqrt(clamp(1-x*x/3000))-bend*58)/590,light*1.25)
    return
  }
  let w=x-24*d+d*(rear?0:85*ramp(.23,1,u))
  const v=rear?(y+30)/338:(y+254)/346
  y=mix(y,-182,(rear?0:.9)*(1-sqrt(clamp(1-pow(clamp((u-.777)/.223),2)))))
  const flex=lift*(rear?.82:1)-.34*u*u+.1-.25*(v-.3)*u+(rear?-.15:0)-.065*d
  const sweep=(rear?-.075:.035)-.13*lift
  let a=w*cos(sweep)-d*y*sin(sweep), b=w*d*sin(sweep)+y*cos(sweep)
  let depth=abs(a)*sin(flex)+45*sin(u*PI)*sin(v*PI)-(rear?50:0)
  const shade=.75+.23*cos(flex+d*.39)+d*.14
  // A long exposure carries a small number of scales downwind.
  put(buffer,i,(24*d+a*cos(flex))/590+trail*.46+scatter,b/590+trail+jitter,
      depth/590-trail*.42+scatter,light*shade)
}
// Keep the menu and section links responsive during the initial scan.
const breathe=()=>window.scheduler?.yield?.()??new Promise(resolve=>setTimeout(resolve,0))
let stamp=performance.now()
for(let k=0;k<N;k++){
  if((k&8191)===0 && performance.now()-stamp>7){
    await breathe()
    stamp=performance.now()
  }
  const sample=Math.floor(k*total/N),i=16*k, s=random(), v=random(), w=normal(), q=random()
  put(grain,i,s,v,w,q)
  if(sample<count){
    const code=film.getUint32(sample*4,true), part=code>>>29
    const l=((code>>>21)&255)/255
    const x=(code&2047)-514+normal(),y=((code>>>11)&1023)-317+normal()
    const trail=part===0||s<.84?0:pow((s-.84)/.16,3)*.65
    const light=pow(l,3.25)*(1-.84*ramp(0,.16,trail))*(.58+q*.95)
    const scatter=trail*w*.68, jitter=trail*(v-.5)*.35
    pose(base,i,x,y,part,.28,light,trail,scatter,jitter)
    pose(high,i,x,y,part,1.26,light,trail,scatter,jitter)
    pose(low,i,x,y,part,-.66,light,trail,scatter,jitter)
  }else{
    // Folds of a smoke sheet receding past the wing. A small number of
    // strays float out of the depth of field, with no screen-space noise.
    const t=v, a=t*4.62-1.05, b=t*6.8+s*1.9+w*.31
    const fuzz=(q<.16?.45:q<.63?.065:.014)*w
    const r=.60+.82*t+.22*sin(2.7*a+s*2.2)+fuzz
    let x=r*cos(a)+.22*cos(b)-.29*t, y=r*sin(a)*.97+.30+.19*sin(b*1.45)+fuzz
    let z=-.6+.48*cos(b)+.65*w
    let light=(.081+.32*pow(1-s,2)+.20*pow(s,13))*sin(PI*t)
    if(k%13===0){x=w*2.2;y=(v-.5)*2.2;z=1-2*q;light=.17*pow(s,5)}
    put(base,i,x,y,z,light)
    put(high,i,x+.096*sin(b),y+.13*cos(a+s),z+.22,light)
    put(low,i,x-.14*sin(a),y-.1*cos(b),z-.08,light)
  }
}
let paint,W=0,H=0,ratio=1
// Store a fixed, evenly distributed selection in projection order. The inner
// loop now reads contiguous data even on the software path. The additional
// samples in the full print are exact supersets of the in-flight samples.
function pack(n,available){
  const neutral=new Float32Array(4*n),lift=new Float32Array(4*n),dip=new Float32Array(4*n)
  for(let j=0;j<n;j++){
    const i=Math.floor(j*available/n)*16
    for(let d=0;d<4;d++){
      neutral[4*j+d]=records[i+d]/8192
      lift[4*j+d]=(records[i+4+d]-records[i+d])/8192
      dip[4*j+d]=(records[i+8+d]-records[i+d])/8192
    }
  }
  return {neutral,lift,dip,n}
}
// Accumulate light in a single channel. A palette turns each pixel into one
// packed opaque RGBA value instead of four separate writes to the full canvas.
const rampData=new Uint8ClampedArray(1024),tones=new Uint32Array(rampData.buffer)
for(let i=0;i<256;i++){
  rampData[4*i]=rampData[4*i+1]=i
  rampData[4*i+2]=.97*i;rampData[4*i+3]=255
}
function exposure(ctx,w,h,palette=tones){
  const image=ctx.createImageData(w,h),pixels=new Uint32Array(image.data.buffer)
  const light=new Float32Array(w*h)
  return {w,h,light,show(x,y){
    for(let i=0;i<pixels.length;i++)pixels[i]=palette[min(255,(light[i]+.5)|0)]
    ctx.putImageData(image,x,y)
  }}
}
function software(){
  const ctx=canvas.getContext('2d',{alpha:false})
  let crop
  const {neutral,lift,dip,n}=pack(115000,N)
  paint=({rise,fall,scale,originX,originY,bank,pitch,roll,strength,full})=>{
    const R=scale*ratio
    // The title occupies the dark side of the frame. Update only the region
    // that can contain the illuminated insect or its visible wake.
    const left=max(0,Math.floor(W*(mobile?.526:.738)-1.65*R))
    const top=max(0,Math.floor(H*(mobile?.315:.506)-1.45*R))
    const w=W-left,h=min(H,Math.ceil(H*(mobile?.315:.506)+1.58*R))-top
    if(!crop||crop.w!==w||crop.h!==h)crop=exposure(ctx,w,h)
    const p=crop.light;p.fill(0)
    const ca=cos(bank),sa=sin(bank),cb=cos(pitch),sb=sin(pitch),cr=cos(roll),sr=sin(roll)
    const ax=originX*ratio-left,ay=originY*ratio-top
    const t=rise+fall,wing=rise>0?lift:dip
    const step=full?1:stride,amp=strength*1.57*R*R*step/n*255
    for(let i=0;i<n*4;i+=4*step){
      const x=neutral[i]+wing[i]*t,y=neutral[i+1]+wing[i+1]*t
      const z=neutral[i+2]+wing[i+2]*t,l=neutral[i+3]+wing[i+3]*t
      const u=x*ca-z*sa,v=x*sa+z*ca,w0=y*cb-v*sb,F=R/(1-.24*(y*sb+v*cb))
      const px=ax+(u*cr-w0*sr)*F,py=ay+(u*sr+w0*cr)*F
      if(px<0||py<0||px>=w-1||py>=h-1)continue
      const X=px|0,Y=py|0,k=Y*w+X,tx=px-X,ty=py-Y,L=l*amp
      const a=L*(1-ty),b=L*ty
      p[k]+=a*(1-tx);p[k+1]+=a*tx
      p[k+w]+=b*(1-tx);p[k+w+1]+=b*tx
    }
    crop.show(left,top)
  }
  canvas.dataset.renderer='canvas'
}
function graphics(){
  const program=gl.createProgram()
  function shader(type,code){
    const s=gl.createShader(type)
    gl.shaderSource(s,code);gl.compileShader(s)
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s))
    gl.attachShader(program,s)
  }
  shader(gl.VERTEX_SHADER,`
    precision highp float;
    attribute vec4 restQ,upQ,downQ,noiseQ;
    uniform vec4 viewport, morph, camera;
    uniform mat3 orientation;
    uniform float elapsed;
    uniform vec2 light;
    varying lowp float value;
    void main(){
      vec4 rest=restQ/8192.,up=upQ/8192.,down=downQ/8192.,noise=noiseQ/8192.;
      float t=elapsed, g=noise.y;
      vec4 point=rest+(up-rest)*morph.x+(down-rest)*morph.y;
      float motion=sin(2.*t+g*4.+point.x);
      if(rest.w<.14)point.xy+=vec2(.021,.025)*motion*noise.z;

      vec4 p=vec4(orientation*point.xyz,point.w);
      float focus=1./max(.37,1.-.24*p.z);
      vec2 xy=viewport.zw+p.xy*focus*camera.x;
      gl_Position=vec4(xy*vec2(2.,-2.)/viewport.xy+vec2(-1.,1.),0.,1.);
      float fuzz=smoothstep(.28,1.28,abs(p.z-.17));
      float radius=(1.18+noise.w+1.55*fuzz)*camera.y;
      if(noise.w>.982)radius*=3.25;
      gl_PointSize=max(1.35,radius);
      value=min(1.5,p.w*camera.z*light.x*focus*focus*(.94+.06*motion)/(gl_PointSize*gl_PointSize));
    }`)
  shader(gl.FRAGMENT_SHADER,`
    precision mediump float;
    varying lowp float value;
    void main(){
      vec2 d=gl_PointCoord-.5;
      float intensity=value*max(0.,exp(-13.*dot(d,d))-.035);
      gl_FragColor=vec4(intensity*vec3(1.,.993,.964),1.);
    }`)
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER,records,gl.STATIC_DRAW)
  for(const [offset,name] of ['restQ','upQ','downQ','noiseQ'].entries()){
    const loc=gl.getAttribLocation(program,name)
    gl.vertexAttribPointer(loc,4,gl.SHORT,false,32,offset*8)
    gl.enableVertexAttribArray(loc)
  }
  const [view,pose,time,morph,camera,light]=['viewport','orientation','elapsed','morph','camera','light'].map(x=>gl.getUniformLocation(program,x))
  const matrix=new Float32Array(9)
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.clearColor(0,0,0,1)
  paint=({rise,fall,scale,originX,originY,bank,pitch,roll,strength,tick})=>{
    gl.viewport(0,0,W,H)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform4f(view,W,H,originX*ratio,originY*ratio)
    // All scales share one camera rotation. Compose it just once per frame.
    const a=cos(bank),b=sin(bank),c=cos(pitch),d=sin(pitch),e=cos(roll),f=sin(roll)
    matrix[0]=a*e+b*d*f;matrix[1]=a*f-b*d*e;matrix[2]=b*c
    matrix[3]=-c*f;matrix[4]=c*e;matrix[5]=d
    matrix[6]=-b*e+a*d*f;matrix[7]=-b*f-a*d*e;matrix[8]=a*c
    gl.uniformMatrix3fv(pose,false,matrix)
    gl.uniform1f(time,tick)
    gl.uniform4f(morph,rise,fall,0,0)
    gl.uniform4f(camera,scale*ratio,max(.74,scale*ratio/406),6.3*(scale*ratio)**2/N,0)
    gl.uniform2f(light,strength,0)
    gl.drawArrays(gl.POINTS,0,N)
  }
  canvas.dataset.renderer='webgl'
}
if(gl)try{graphics()}catch{release()}
if(!gl)software()

// The smaller moths have individual flight paths and wing phases. Project
// each in a tightly cropped buffer instead of clearing another viewport.
// This shares the 3-D joints and lighting even on the software path.
const tiny=pack(21000,Math.floor(count*N/total))
if(!gl)records=null
// Keep the wing print transparent without a full-screen blend layer.
const filmInk=new Uint8ClampedArray(1024),ink=new Uint32Array(filmInk.buffer)
for(let i=0;i<256;i++){
  filmInk[4*i]=filmInk[4*i+1]=255
  filmInk[4*i+2]=248
  filmInk[4*i+3]=i
}
function companion(){
  const plate=document.createElement('canvas')
  plate.setAttribute('aria-hidden','true')
  plate.className='silk'
  plate.style.cssText='position:absolute;left:0;top:0;pointer-events:none;z-index:1;transform-origin:center;will-change:transform'
  front.append(plate)
  const ctx=plate.getContext('2d')
  const {neutral,lift,dip}=tiny
  let image,width
  return function project(cx,cy,r,bank,pitch,roll,angle,opacity){
    const b=max(2,2*Math.ceil(r*1.5))
    // Supersample at standard density too. Rotation and translation are
    // applied to the filtered light field only after the physical projection.
    const size=min(220,2*Math.ceil(b*.5*silkDensity))
    plate.style.transform='translate3d('+ (cx-b/2)+'px,'+(cy-b/2)+'px,0) rotate('+roll+'rad)'
    if(width!==b){
      width=b
      plate.style.width=plate.style.height=b+'px'
    }
    if(!image||image.w!==size){
      plate.width=plate.height=size
      image=exposure(ctx,size,size,ink)
    }
    const data=image.light
    data.fill(0)
    const cb=cos(bank),sb=sin(bank),cp=cos(pitch),sp=sin(pitch),R=size/3
    const t=abs(angle), wing=angle>0?lift:dip
    const samples=min(tiny.n,Math.ceil(5*R*R)+1250)
    const gain=opacity*R*R*365/samples
    for(let i=0;i<4*samples;i+=4){
      const X=neutral[i]+wing[i]*t,Y=neutral[i+1]+wing[i+1]*t,Z=neutral[i+2]+wing[i+2]*t
      const z=sb*X+cb*Z, depth=1/(1-.26*(z*cp+Y*sp))
      const x=size/2+R*(X*cb-Z*sb)*depth,y=size/2+R*(Y*cp-z*sp)*depth
      if(x<0||x>=size-1||y<0||y>=size-1)continue
      const l=gain*(neutral[i+3]+wing[i+3]*t)*depth*depth
      const ix=x|0,iy=y|0,a=x-ix,b=y-iy,k=ix+iy*size
      const u=(1-b)*l,v=b*l
      data[k]+=(1-a)*u;data[k+1]+=a*u
      data[k+size]+=(1-a)*v;data[k+size+1]+=a*v
    }
    image.show(0,0)
  }
}
const flock=Array.from({length:6},companion)
// Centre, orbital radii, starting angle, speed, half-span and exposure.
// The two paths leave a clear corridor for the wordmark and reading link.
const wide=[
  [.42,.812,.153,.071,.37,.47,.044,1.10],
  [.466,.77,.078,.054,-.27,.66,.023,.69],
  [.316,.855,.119,.079,.16,.524,.017,.48],
  [.614,.221,.126,.073,.33,.44,.029,.87],
  [.529,.2,.104,.049,-.31,.478,.015,.55],
  [.865,.81,.094,.092,1.72,-.537,.023,.49]
]
const narrow=[
  [.263,.194,.153,.04,.01,.504,.085,1.17],
  [.278,.188,.185,.038,.85,.61,.037,.63],
  [.29,.188,.184,.035,-.49,.419,.043,.54],
  [.825,.459,.113,.034,1.84,-.489,.055,.8],
  [.809,.447,.117,.028,2.07,-.31,.026,.51],
  [.257,.464,.13,.022,.89,.687,.036,.52]
]
function pass(t){
  const paths=mobile?narrow:wide
  for(let i=0;i<paths.length;i++){
    const [cx,cy,rx,ry,start,speed,radius,exposure]=paths[i]
    const q=t*speed+start, a=q+.079*sin(4*q+i)
    const angle=i*2.36+t*1.87
    const vx=-rx*ww*speed*sin(a),vy=ry*hh*speed*cos(a)
    const heading=Math.atan2(vx,-vy)+.21*sin(angle)
    const size=radius*min(ww,hh*(mobile?1:1.88)),depth=.89+.11*cos(q*2+i)
    const x=max(size*1.08,min(ww-size*1.08,ww*(cx+rx*cos(a))+size*(.185*sin(angle)+px*.65)))
    const y=max(size*1.08,min(hh-size*1.08,hh*(cy+ry*sin(a))+size*(.25*cos(angle*.82)+py*.47)))
    const stroke=tau*t*(3.6+i*.21)+i*1.73+.54*sin(angle)
    const lift=.19+(.41+.26*cos(t*2.47+i))*sin(stroke)
    const bank=.29*cos(angle*.85)+.19*sin(a)
    flock[i](x,y,size,bank,-.32+.24*sin(angle),heading,lift,exposure*depth)
  }
}
let ww,hh,mobile,silkDensity,visible=false
let frame=0,last=0,started=0,px=0,py=0,mx=0,my=0,tick=0,idleAt=0,refresh=true
let stride=1,elapsed=0,draws=0,flockTime=0,attention=1
const again=()=>{if(visible&&!frame&&!document.hidden)frame=requestAnimationFrame(draw)}
function size(){
  if(home.hidden)return
  refresh=true
  ww=canvas.clientWidth;hh=canvas.clientHeight
  mobile=matchMedia('(max-width:760px),(max-width:1050px) and (orientation:portrait)').matches&&
    !matchMedia('(min-width:510px) and (max-height:620px) and (orientation:landscape)').matches
  silkDensity=max(1.25,min(devicePixelRatio,2))
  ratio=min(2,devicePixelRatio,sqrt((gl?3000000:1100000)/(ww*hh)))
  W=Math.round(ww*ratio);H=Math.round(hh*ratio)
  if(canvas.width!==W)canvas.width=W
  if(canvas.height!==H)canvas.height=H
  again()
}
function draw(time){
  frame=0
  if(!visible||document.hidden||home.hidden||!W||document.querySelector('dialog[open]')){last=0;return}
  const dt=last?min(.08,(time-last)/1000):0
  const moving=!reduced.matches
  if(!started){started=time;idleAt=time+4450}
  const active=clamp((idleAt-time)/850)
  last=time
  // Let activity subside into a long, continuous idle wingbeat. The
  // smaller moths glide at their own pace on the same display clock.
  attention+=(active-attention)*(1-Math.exp(-dt*4))
  if(moving)flockTime+=dt*(.56+.44*attention)
  const start=performance.now(),force=refresh||!moving
  refresh=false
  const delta=moving?(1-Math.exp(-dt*5)):1
  px+=((moving?mx:0)-px)*delta;py+=((moving?my:0)-py)*delta
  if(!moving)tick=0
  else tick+=dt*(.66+.34*attention)

  const centerY=mobile?hh*.315:hh*(hh<524?.543:.506)
  const scale=mobile?min(ww*.482,hh*.265):min(ww*.28,hh*(hh<524?.407:.475))
  const beat=sin(tick*1.36+.5)*.44+.015+.085*sin(tick*2.72)+.15*px
  const offset=sin(tick*.62)
  const originX=ww*(mobile?.526:.738)+px*scale*.035
  const originY=centerY+scale*(.016*offset+.026*py)
  const roll=-.59+offset*.063+.055*px,bank=.215+.125*offset+.14*px,pitch=-.245-.1*offset+py*.26
  paint({rise:max(0,beat),fall:max(0,-beat),scale,originX,originY,bank,pitch,roll,strength:1.12,tick,full:force})
  pass(moving?flockTime:4)
  // Preserve the full grain in reduced motion and on every resize.
  if(!gl&&!force){
    elapsed+=performance.now()-start
    if(++draws===24){
      if(elapsed>24*10&&stride<3)stride++
      else if(elapsed<24*3&&stride>1)stride--
      elapsed=draws=0
    }
  }
  if(!canvas.dataset.scene)canvas.dataset.scene='cover'
  if(moving)again()
}
function interact(duration){
  if(!reduced.matches)idleAt=performance.now()+duration
  again()
}

new IntersectionObserver(entries=>{
  visible=entries[entries.length-1].intersectionRatio>=.16
  if(visible){refresh=true;last=0;interact(started?1220:4450)}
},{threshold:.16}).observe(front)
addEventListener('pointermove',e=>{
  if(!visible||e.pointerType==='touch'||reduced.matches||!ww||!hh||home.hidden)return
  mx=e.clientX/ww*2-1;my=e.clientY/hh*2-1;interact(1520)
},{passive:true})

addEventListener('scroll',()=>{if(visible&&!reduced.matches)interact(940)},{passive:true})
addEventListener('resize',size)
new ResizeObserver(size).observe(front)
new MutationObserver(()=>{if(!home.hidden)size()}).observe(home,{attributes:true,attributeFilter:['hidden']})
new MutationObserver(again).observe(document.body,{attributes:true,attributeFilter:['open'],subtree:true})
document.addEventListener('visibilitychange',again)
reduced.addEventListener('change',()=>{if(reduced.matches)mx=my=0;refresh=true;again()})
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();canvas.style.opacity=0})
canvas.addEventListener('webglcontextrestored',()=>{graphics();canvas.style.opacity=1;refresh=true;again()})
size()
})().catch(error=>{console.warn('The flight study could not be loaded.',error);document.documentElement.classList.add('no-flight')})
