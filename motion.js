/* One scroll coordinate, in document pixels. Reading, selection and focus
   never wait on animation. The geometry cache changes only with layout. */
;(()=>{
'use strict'
const id=s=>document.getElementById(s)
const root=id('home'), cover=id('cover'), shelf=id('contents'), moon=document.querySelector('.eclipse')
const hands=document.querySelector('#project .reach'), owl=document.querySelector('.portrait')
const books=Array.from(shelf.querySelectorAll('.binding'))
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const narrow=matchMedia('(max-width:760px),(max-width:1050px) and (orientation:portrait)')
const {min,max}=Math
const bound=x=>min(1,max(0,x))
const ease=x=>{x=bound(x);return x*x*(3-2*x)}
const ramp=(a,b,x)=>ease((x-a)/(b-a))
function rect(el){
  let x=0,y=0
  const w=el.offsetWidth,h=el.offsetHeight
  for(;el&&el!==root;el=el.offsetParent){x+=el.offsetLeft;y+=el.offsetTop}
  return {x:x+w/2,y:y+h/2,top:y,h,w}
}
let camera=scrollY
let scene,dirty=true,reflow=true,raf=0,prev=0,exposed=false
const idle=()=>document.hidden||root.hidden||document.querySelector('dialog[open]')
const wake=()=>{if(!raf&&!reduced.matches&&!idle())raf=requestAnimationFrame(frame)}
const refresh=()=>{dirty=true;wake()}
const resize=()=>{reflow=true;refresh()}
const set=(el,prop,v)=>{if(el.style[prop]!==v)el.style[prop]=v}
const shift=(y,scale=1)=>'translate3d(0,'+y.toFixed(2)+'px,0) scale('+scale.toFixed(4)+')'
function measure(){
  const w=cover.offsetWidth,h=cover.offsetHeight,v=innerHeight,phone=narrow.matches
  const volumes=books.map(rect)
  scene={w,h,v,phone,volumes,luna:rect(moon),reach:rect(hands),face:rect(owl)}
  reflow=false
}
function expose(y){
  const {w,h,v,phone,volumes,luna,reach,face}=scene
  const hero=id('flight')
  const u=ramp(0,.9*h,y)
  set(hero,'transform',shift(u*min(h,v)*(phone?.095:.14),1-.145*u))
  set(hero,'opacity',String(1-ramp(.1,.79,y/h)))
  for(let i=0;i<books.length;i++){
    const obj=volumes[i],el=books[i],j=phone?i%3:i
    const shown=ramp(0,min(v*.45,obj.h*1.04),v+y-obj.top-j*min(13,.01*w))
    const f=1-shown
    set(el,'translate','0 '+(f*min(obj.h*.18,47)).toFixed(2)+'px')
    set(el,'rotate','y '+(-18*f).toFixed(2)+'deg')
    set(el,'opacity',String(1-.57*f))
  }
  // Each composition meets the viewer at its original scale. The film
  // provides real wing movement while the camera travels through the shot.
  const depth=r=>min(1,max(-1,((y+.5*v)-r.y)/(.52*v+.5*r.h)))
  const m=depth(luna),d=depth(reach)
  set(moon,'transform',shift(m*min(64,v*.075),1-Math.abs(m)*.062))
  set(moon,'opacity',String(1-.55*Math.pow(m,4)))
  set(hands,'transform',shift(min(44,v*.047)*d,1-.093*d))
  set(hands,'opacity',String(1-.58*Math.pow(d,4)))
  exposed=face.top+face.h>y&&face.top<y+v
}
// Use the actual wing exposure as a light source. Filtering only a small
// luminance buffer keeps the moving halo aligned without a second decoder.
function illuminate(stage){
  const film=stage.querySelector('video')
  const glow=document.createElement('canvas'),light=document.createElement('canvas')
  glow.width=glow.height=light.width=light.height=288
  glow.className='glory'
  glow.setAttribute('aria-hidden','true')
  const src=light.getContext('2d',{willReadFrequently:true}),dst=glow.getContext('2d')
  if(!src||!dst)return
  stage.append(glow)
  if(!('filter' in dst))glow.style.filter='blur(14px)'
  function scatter(source){
    const w=source.videoWidth||source.naturalWidth,h=source.videoHeight||source.naturalHeight
    if(!w||!h)return
    src.drawImage(source,w/4,0,w/2,h,48,72,192,144)
    const exposure=src.getImageData(48,72,192,144),data=exposure.data
    for(let j=0;j<data.length;j+=4){
      // Only the white wing membranes and thorax pass the exposure gate.
      const intensity=ramp(124,241,data[j])
      data[j]=255;data[j+1]=250;data[j+2]=226
      data[j+3]=intensity*255
    }
    src.putImageData(exposure,48,72)
    dst.clearRect(0,0,288,288)
    const fog=(radius,alpha,stretch=1)=>{
      dst.filter='blur('+radius+'px)'
      dst.globalAlpha=alpha
      dst.drawImage(light,0,144*(1-stretch),288,288*stretch)
    }
    dst.globalCompositeOperation='lighter'
    fog(21,1)
    fog(10,.58)
    fog(4,.23)
    fog(12,.19,1.8)
  }
  const still=new Image()
  still.onload=()=>{if(film.readyState<2)scatter(still)}
  still.src=film.poster
  film.addEventListener('emptied',()=>scatter(still))
  let frame
  function paint(){
    frame=null
    if(film.paused||reduced.matches||document.hidden)return
    if(film.readyState>=2)scatter(film)
    if(film.requestVideoFrameCallback)frame=film.requestVideoFrameCallback(paint)
  }
  film.addEventListener('playing',()=>{if(frame==null)paint()})
  if(!film.requestVideoFrameCallback)film.addEventListener('timeupdate',paint)
  film.addEventListener('pause',()=>{
    if(frame!=null)film.cancelVideoFrameCallback(frame)
    frame=null
  })
  if(!film.paused)paint()
}
illuminate(hands)
const bird=id('owl'),air=id('bloom')
let mx=0,my=0
function frame(now){
  raf=0
  if(idle()||reduced.matches){prev=0;return}
  const dt=prev?min(.06,(now-prev)/1000):0
  prev=now
  // Follow the user's wheel with the art alone. Content always tracks the
  // real scroll position. A large jump resets the camera in the same frame.
  const delta=scrollY-camera
  if(reflow||Math.abs(delta)>innerHeight*.64||Math.abs(delta)<.42)camera=scrollY
  else camera+=delta*(1-Math.exp(-min(.054,max(.005,dt||.016))*19))
  if(reflow)measure()
  if(dirty||delta){expose(camera);dirty=false}
  const portrait=exposed&&bird.print
  if(portrait)portrait.draw(dt,mx,my)
  if(camera!==scrollY||portrait)wake()
  else prev=0
}
function reset(){
  if(reduced.matches)bird.print?.still()
  if(!reduced.matches){resize();return}
  cancelAnimationFrame(raf);raf=0
  for(const el of [id('flight'),moon,hands,owl,air,...books])
    for(const prop of ['transform','translate','rotate','opacity'])el.style.removeProperty(prop)
}
new ResizeObserver(resize).observe(root)
new MutationObserver(resize).observe(root,{attributeFilter:['hidden']})
new MutationObserver(records=>{
  if(records.some(x=>x.target.matches('dialog')))refresh()
}).observe(document.body,{subtree:true,attributeFilter:['open']})
document.addEventListener('visibilitychange',refresh)
addEventListener('resize',resize)
addEventListener('scroll',refresh,{passive:true})
// Only the ink and binding follow the hand. The tab stays in place.
for(const binding of books){
  const tab=binding.closest('.spine')
  tab.addEventListener('pointermove',e=>{
    if(reduced.matches||e.pointerType==='touch')return
    const box=tab.getBoundingClientRect()
    const x=bound((e.clientX-box.left)/box.width)-.5
    const y=bound((e.clientY-box.top)/box.height)-.5
    binding.style.setProperty('--yaw',(x*11).toFixed(2)+'deg')
    binding.style.setProperty('--tilt',(-y*9).toFixed(2)+'deg')
  },{passive:true})
  tab.addEventListener('pointerleave',()=>{
    binding.style.removeProperty('--yaw')
    binding.style.removeProperty('--tilt')
  })
}
addEventListener('owlready',resize,{once:true})
addEventListener('pointermove',e=>{if(exposed){mx=2*e.clientX/innerWidth-1;my=2*e.clientY/innerHeight-1}},{passive:true})
document.fonts.ready.then(resize)
reduced.addEventListener('change',reset)
reset()
})()
