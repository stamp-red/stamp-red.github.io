/* One scroll coordinate, in document pixels. Reading, selection and focus
   never wait on animation. The geometry cache changes only with layout. */
;(()=>{
'use strict'
const id=s=>document.getElementById(s)
const root=id('home'), cover=id('cover'), shelf=id('contents'), moon=document.querySelector('.eclipse')
const hands=document.querySelector('#project video'), owl=document.querySelector('.portrait')
const books=Array.from(shelf.querySelectorAll('.binding'))
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const narrow=matchMedia('(max-width:760px),(max-width:1050px) and (orientation:portrait)')
const {sin,cos,min,max,PI,atan2}=Math
const bound=x=>min(1,max(0,x))
const ease=x=>{x=bound(x);return x*x*(3-2*x)}
const ramp=(a,b,x)=>ease((x-a)/(b-a))
const mix=(a,b,x)=>a+(b-a)*x
function rect(el){
  let x=0,y=0
  const w=el.offsetWidth,h=el.offsetHeight
  for(;el&&el!==root;el=el.offsetParent){x+=el.offsetLeft;y+=el.offsetTop}
  return {x:x+w/2,y:y+h/2,top:y,h,w}
}
let camera=scrollY
let scene,dirty=true,reflow=true,raf=0,prev=0,clock=0,guide,exposed=false
const idle=()=>document.hidden||root.hidden||document.querySelector('dialog[open]')
const wake=()=>{if(!raf&&!reduced.matches&&!idle())raf=requestAnimationFrame(frame)}
const refresh=()=>{dirty=true;wake()}
const resize=()=>{reflow=true;refresh()}
const set=(el,prop,v)=>{if(el.style[prop]!==v)el.style[prop]=v}
const shift=(y,scale=1)=>'translate3d(0,'+y.toFixed(2)+'px,0) scale('+scale.toFixed(4)+')'
function measure(){
  const w=cover.offsetWidth,h=cover.offsetHeight,v=innerHeight,phone=narrow.matches
  const volumes=books.map(rect),spot=volumes[1]
  scene={w,h,v,phone,volumes,spot,luna:rect(moon),reach:rect(hands),face:rect(owl)}
  guide=document.querySelector('.guide')
  reflow=false
}
// A single companion crosses the gutter and lands on the matching print.
// Cross the title on its open side, then bank into the book from above.
function passage(y,t){
  if(!guide||!window.drawGuide)return false
  const {w,h,phone,spot,v}=scene
  const p=ramp(.025,min(h,h-v*.015),y)
  if(p<=0||p>=1){guide.hidden=true;return false}
  const start=phone?.82:.744, turn=phone?.944:.83
  const path=q=>{
    const a=ramp(.01,.51,q),b=ramp(.5,1.04,q)
    const x=mix(mix(start,turn,a),spot.x/w,b)+.014*sin(q*PI*3)
    const y=mix(h*(phone?.41:.57),h+.018*v,ramp(-.14,.54,q))+
      (.54*spot.h+spot.top-h-.018*v)*ramp(.48,.96,q)
    return [x*w,y]
  }
  const [x,top]=path(p),[a,b]=path(p+.009)
  const angle=atan2(a-x,top-b)+sin(t*4)*.22
  const radius=min(w*.064,v*.065)*(phone?.78:.88)*(1+.34*sin(PI*p))
  guide.hidden=false
  const alpha=ramp(0,.16,p)*(1-ramp(.825,.994,p))
  const pulse=.26+.61*sin(20*t+5*p+.41*sin(3*t))
  window.drawGuide(x+radius*.12*sin(3.2*t),top+sin(t*2.55)*radius*.17,radius,
    .39*cos(p*PI*3)+.17*sin(t*5),-.35+.17*sin(2*t),angle,pulse,alpha*1.08)
  return true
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
  const m=depth(luna),d=depth(reach),o=depth(face)
  set(moon,'transform',shift(m*min(64,v*.075),1+m*.145))
  set(moon,'opacity',String(1-.55*Math.pow(m,4)))
  set(hands,'transform',shift(min(44,v*.047)*d,1-.093*d))
  set(hands,'opacity',String(1-.58*Math.pow(d,4)))
  set(owl,'transform',shift(o*min(46,v*.058),1+o*.082))
  set(owl,'opacity',String(1-.46*Math.pow(o,4)))
  exposed=face.top+face.h>y&&face.top<y+v
}
// Track a sparse set of actual bright scales on the contour of the owl.
// They drift slightly downwind, with nearer grains moving faster.
const air=id('bloom'),ctx=air.getContext('2d')
let motes=[],mx=0,my=0,px=0,py=0
function sample(){
  const data=id('owl').getContext('2d').getImageData(0,0,892,1000).data
  let seed=3331
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  for(let i=0;i<16000&&motes.length<1320;i++){
    const y=Math.floor(115+random()*705),x=Math.floor(132+random()*493)
    const j=(y*892+x)*4
    if(data[j]<65||data[j-4*16]>85)continue
    const z=random()
    motes.push([x/2,y/2,z,random(),.05+random()*.14,data[j]/255])
  }
  refresh()
}
function plume(t,dt){
  if(!exposed||!motes.length)return false
  const g=1-Math.exp(-dt*4.2)
  px+=g*(mx-px);py+=g*(my-py)
  ctx.clearRect(0,0,446,500)
  ctx.fillStyle='#fffef2'
  for(const point of motes){
    const [x,y,z,phase,speed,l]=point
    const age=(phase+t*speed)%1
    const wind=age*age*(.5+.54*z)
    const extent=.54+.85*z
    const u=x+wind*(-102+16*cos(5*age+8*z)+29*px)
    const v=y+wind*(36*sin(4*age+31*z)-33+19*py)
    ctx.globalAlpha=sin(PI*age)*(.15+.61*z)*l
    ctx.fillRect(u,v,extent,extent)
  }
  set(air,'opacity','1')
  return true
}
function frame(now){
  raf=0
  if(idle()||reduced.matches){prev=0;return}
  const dt=prev?min(.06,(now-prev)/1000):0
  prev=now;clock+=dt
  // Follow the user's wheel with the art alone. Content always tracks the
  // real scroll position. A large jump resets the camera in the same frame.
  const delta=scrollY-camera
  if(reflow||Math.abs(delta)>innerHeight*.64||Math.abs(delta)<.42)camera=scrollY
  else camera+=delta*(1-Math.exp(-min(.054,max(.005,dt||.016))*19))
  if(reflow)measure()
  if(dirty||delta){expose(camera);dirty=false}
  const flight=passage(camera,clock),drift=plume(clock,dt)
  if(camera!==scrollY||flight||drift)wake()
}
function reset(){
  if(!reduced.matches){resize();return}
  cancelAnimationFrame(raf);raf=0
  for(const el of [id('flight'),moon,hands,owl,air,...books])
    for(const prop of ['transform','translate','rotate','opacity'])el.style.removeProperty(prop)
  if(guide)guide.hidden=true
}
new ResizeObserver(resize).observe(root)
new MutationObserver(resize).observe(root,{attributeFilter:['hidden']})
new MutationObserver(records=>{
  if(records.some(x=>x.target.matches('dialog')))refresh()
}).observe(document.body,{subtree:true,attributeFilter:['open']})
document.addEventListener('visibilitychange',refresh)
addEventListener('resize',resize)
addEventListener('scroll',refresh,{passive:true})
addEventListener('guideready',resize)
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
addEventListener('owlready',sample,{once:true})
addEventListener('pointermove',e=>{if(exposed){mx=2*e.clientX/innerWidth-1;my=2*e.clientY/innerHeight-1}},{passive:true})
document.fonts.ready.then(resize)
reduced.addEventListener('change',reset)
reset()
})()
