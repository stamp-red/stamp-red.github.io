/* Smoke follows the sampled pointer path. Each curl expands, rolls in the
   same local current as its neighbours and dissipates as it rises. */
;(()=>{
'use strict'
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const canvas=document.createElement('canvas')
canvas.id='reed'
canvas.setAttribute('aria-hidden','true')
canvas.hidden=true
canvas.dataset.renderer='canvas'
document.body.append(canvas)
const ctx=canvas.getContext('2d',{alpha:true})
const {min,max,sin,cos,exp,hypot,ceil,floor}=Math
const grain=88,count=12,limit=180,lifetime=2.34
let seed=81272
function rand(){seed=Math.imul(seed,1664525)+1013904223>>>0;return seed/4294967296}

// Low-frequency turbulence carries finer filaments through each puff.
// Bake the density once. Interpolation and advection are the only moving work.
const atlas=document.createElement('canvas')
atlas.width=grain*count;atlas.height=grain
const ink=atlas.getContext('2d')
const pressure=Float32Array.from({length:4096},()=>2*rand()-1)
function noise(x,y){
  const i=floor(x),j=floor(y)
  const a=i&63,b=(i+1)&63,c=(j&63)*64,d=((j+1)&63)*64
  x-=i;y-=j
  const u=x*x*(3-2*x),v=y*y*(3-2*y)
  const lo=pressure[c+a]*(1-u)+pressure[c+b]*u
  return lo+v*(pressure[d+a]*(1-u)+pressure[d+b]*u-lo)
}
let tiles=0
function bakeTile(){
  const k=tiles++
  const img=ink.createImageData(grain,grain),rgba=img.data
  for(let j=0;j<grain;j++)for(let i=0;i<grain;i++){
    const x=(i+.5)*2/grain-1,y=(j+.5)*2/grain-1,r=x*x+y*y
    if(r>=1)continue
    const a=1.73*x+5.47*k,b=1.61*y+3.81*k
    const m=noise(a,b)
    const u=a+.78*m+.19*noise(2.4*a,2.1*b)
    const v=b+.77*noise(a+8,b)+.21*noise(2*a,2.5*b+14)
    const f=noise(1.24*u,v*1.44)+.4*noise(3*u,v*5)+.15*noise(7*u,v*10)
    const sheet=y+.59*noise(u,v)+.14*noise(3*a,b*3)
    const density=(.36+.35*f+.11*exp(-5*f*f))*(.35+.65*exp(-5*sheet*sheet))
                    +.65*exp(-98*sheet*sheet)+.36*exp(-186*(sheet+.19)**2)
    const p=(j*grain+i)*4
    rgba[p]=rgba[p+1]=rgba[p+2]=188
    rgba[p+3]=255*density*(1-r)*(1-r)
  }
  ink.putImageData(img,k*grain,0)
}
// Prepare one profile per idle slot. The first movement needs only one.
const defer=window.requestIdleCallback?.bind(window)||((fn)=>setTimeout(fn,40))
function warm(){
  if(tiles===count||reduced.matches||document.hidden||document.documentElement.classList.contains('no-trail'))return
  bakeTile()
  if(tiles<count)defer(warm)
}
if(ink&&matchMedia('(any-pointer:fine)').matches)defer(warm)

// Sample by distance instead of refresh rate. Fast flicks have the same
// density at 60 and 240 Hz, with a fixed ceiling on per-frame work.
const curls=Array.from({length:limit},()=>({}))
let head=0,live=0,carry=0,scale=1,w=0,h=0
let x=0,y=0,tx=0,ty=0,weight=1,moving=false,hover=null
let previous=0,frame=0,lastMove=0,dirty=null,updateLight=false
let budget=760000,cost=0,samples=0,refit=true
function resize(){
  w=innerWidth;h=innerHeight
  scale=min(1,Math.sqrt(budget/(w*h)))
  canvas.width=ceil(w*scale);canvas.height=ceil(h*scale)
  refit=false
  dirty=null
}
function spawn(dx,dy,t,dt){
  const distance=hypot(dx,dy)
  if(distance<.01)return
  const step=min(19,max(10,distance/(dt*143))),heading=Math.atan2(dy,dx)
  const energy=weight*min(1,distance/(dt*220))
  for(;carry<distance;carry+=step){
    const p=curls[head]
    head=(head+1)%limit
    live=min(live+1,limit)
    p.x=x+dx*carry/distance;p.y=y+dy*carry/distance
    p.birth=t
    p.heat=energy*(.82+rand()*.34)
    p.scale=step/10
    p.tile=floor(rand()*tiles)*grain
    p.angle=heading+(rand()-.5)*.27
    p.spin=(rand()-.5)*1.42
    p.lift=42+42*rand()
    p.spread=.74+.49*rand()
  }
  carry-=distance
}
function erase(){
  if(!dirty)return
  ctx.resetTransform()
  ctx.clearRect(dirty.x,dirty.y,dirty.w,dirty.h)
  dirty=null
}
function plume(t,dt){
  erase()
  while(live&&t-curls[(head+limit-live)%limit].birth>=lifetime)live--
  if(!live)return
  if(canvas.hidden)canvas.hidden=false
  let left=w,top=h,right=0,bottom=0
  for(let i=live;i;i--){
    const p=curls[(head+limit-i)%limit],age=t-p.birth
    const fuel=1-age/lifetime
    const strength=p.heat*fuel*fuel*min(1,(limit-i)/26)
    const alpha=.24*strength*min(p.scale,1.85)/(1+age*1.74)
    if(alpha<.009)continue
    // Sample the curl of a moving pressure field. Adjacent puffs lift and
    // fold together before the smaller currents pull their edges apart.
    const a=p.x*.014-.14*t,b=p.y*.014+.39*t
    const u=noise(a,b+.32)-noise(a,b-.32)
    const v=noise(a-.32,b)-noise(a+.32,b)
    const r=a*2.43+.48*t,q=b*2.43-.69*t
    const fineX=noise(r,q+.38)-noise(r,q-.38)
    const fineY=noise(r-.38,q)-noise(r+.38,q)
    p.x+=dt*(77*u+31*fineX+8)
    p.y+=dt*(75*v+33*fineY-p.lift)
    p.angle+=dt*(p.spin+2.15*noise(a,b)+1.38*noise(r,q))
    const sx=(64+8*p.scale+56*age)*p.spread,sy=(54+85*age)*p.spread
    const radius=.73*max(sx,sy)
    if(p.x+radius<0||p.x-radius>w||p.y+radius<0||p.y-radius>h)continue
    left=min(left,p.x-radius);top=min(top,p.y-radius)
    right=max(right,p.x+radius);bottom=max(bottom,p.y+radius)
    const ca=cos(p.angle)*scale,sa=sin(p.angle)*scale
    ctx.setTransform(ca,sa,-sa,ca,p.x*scale,p.y*scale)
    ctx.globalAlpha=alpha
    ctx.drawImage(atlas,p.tile,0,grain,grain,-sx*.5,-sy*.5,sx,sy)
  }
  if(left<right)dirty={x:floor(left*scale)-2,y:floor(top*scale)-2,
    w:ceil((right-left)*scale)+5,h:ceil((bottom-top)*scale)+5}
}
function clear(){
  cancelAnimationFrame(frame)
  erase()
  live=carry=frame=previous=0
  moving=false
  if(!canvas.hidden)canvas.hidden=true
}
function paint(ms){
  frame=0
  if(!moving||ms-lastMove>lifetime*1000+180){clear();return}
  const dt=min(.048,max(.001,(ms-(previous||ms-12))*.001))
  previous=ms
  if(updateLight&&hover){
    const r=hover.getBoundingClientRect()
    hover.style.setProperty('--gx',((tx-r.left)*100/r.width).toFixed(1)+'%')
    hover.style.setProperty('--gy',((ty-r.top)*100/r.height).toFixed(1)+'%')
    updateLight=false
  }
  const ease=1-exp(-33*dt),dx=(tx-x)*ease,dy=(ty-y)*ease
  if(ms-lastMove<155)spawn(dx,dy,ms*.001,dt)
  x+=dx;y+=dy
  // If software blending consumes the frame budget, lower the backing
  // resolution. Positions and ageing always remain in CSS pixels and seconds.
  if(refit||w!==innerWidth||h!==innerHeight)resize()
  const start=performance.now()
  plume(ms*.001,dt)
  if(live>48&&budget>340000){
    cost+=performance.now()-start
    if(++samples===24){
      if(cost>24*3.2){
        budget=max(340000,budget*.65)
        if(canvas.width*canvas.height>budget)refit=true
      }
      cost=samples=0
    }
  }
  if((!live||!dirty)&&ms-lastMove>160){clear();return}
  frame=requestAnimationFrame(paint)
}
function unlight(){
  if(!hover)return
  hover.style.removeProperty('--gx');hover.style.removeProperty('--gy');hover=null
}
function reset(){clear();unlight()}
function blocked(){
  return reduced.matches||document.documentElement.classList.contains('no-trail')||document.hidden||document.body.classList.contains('eclipse-only')||document.querySelector('dialog[open]')
}
addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||e.buttons||blocked()){
    if(moving||hover)reset()
    return
  }
  const el=e.target,btn=el.closest?.('.primary,#menu-links a,#menu-trigger')
  if(btn!==hover)unlight()
  if(btn){hover=btn;updateLight=true}
  if(!ctx||!ink)return
  const now=performance.now()
  if(!moving){
    if(!tiles)warm()
    else if(tiles<count)defer(warm)
    if(w!==innerWidth||h!==innerHeight)refit=true
    moving=true
    x=e.clientX;y=e.clientY
  }else if(now-lastMove>215||hypot(e.clientX-tx,e.clientY-ty)>max(320,innerWidth*.58)){
    x=e.clientX;y=e.clientY
    carry=0
  }
  tx=e.clientX;ty=e.clientY
  lastMove=now
  weight=el.closest?.('a,button,input,summary') ? .14 : el.closest?.('h1,h2,h3,p,.people-text,#paper,.page-text') ? .34 : 1
  if(!frame)frame=requestAnimationFrame(paint)
},{passive:true})
for(const type of ['keydown','blur','resize','pagehide','pointercancel','scroll','touchstart'])addEventListener(type,reset,{passive:true})
document.documentElement.addEventListener('pointerleave',reset)
document.addEventListener('visibilitychange',reset)
addEventListener('stamp-trail-change',reset)
reduced.addEventListener('change',reset)
new MutationObserver(rows=>{if(rows.some(x=>x.target.matches('dialog,main')))reset()}).observe(document.body,{subtree:true,attributeFilter:['open','hidden']})
})()
