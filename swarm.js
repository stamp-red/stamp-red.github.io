/* Resting light. Draw each moth from the same forewing, hindwing and body
   samples as the cover. A transparent contact sheet holds the projections.
   The pointer always belongs to the page. */
;(() => {
'use strict'
const {sin,cos,abs,max,min,PI,sqrt,atan2,exp}=Math, tau=2*PI
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const canvas=document.createElement('canvas')
canvas.id='swarm'
canvas.setAttribute('aria-hidden','true')
canvas.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:4;pointer-events:none;user-select:none'
canvas.hidden=true
document.body.append(canvas)
const brush=canvas.getContext('2d',{alpha:true})
if(!brush)return
function ease(x){x=min(1,max(0,x));return x*x*(3-2*x)}
function turn(a,b){return atan2(sin(b-a),cos(b-a))}
const tile=104, strokes=21, banks=7
let atlas,paint,spots,stamp,shot,ready=0
function sample(){
  atlas=document.createElement('canvas')
  atlas.width=tile*strokes;atlas.height=tile*banks
  paint=atlas.getContext('2d')
  shot=paint.createImageData(tile,tile)
  const film=window.stampFilm
  // The file is pre-shuffled. Use the same subset in every pose so a scale
  // stays attached to its wing, even when the animal turns on its side.
  const n=min(18400,film.byteLength/4)
  spots=new Float32Array(n*8)
  stamp=new Float32Array(n*6)
  for(let k=0;k<n;k++){
    const c=film.getUint32(k*4,true), part=c>>>29
    const x=(c&2047)-514,y=((c>>>11)&1023)-317,side=x<0?-1:1
    const u=max(0,(abs(x)-24)/490), rear=part===2
    const v=rear?(y+30)/338:(y+254)/346
    const weight=(((c>>>21)&255)/255)**3.14
    const j=k*8
    spots[j]=part===0?x:24*side
    spots[j+1]=y
    spots[j+2]=part===0?0:x-24*side+(rear?0:76*side*ease((u-.2)/.8))
    spots[j+3]=part===0?0:rear?.8:1
    spots[j+4]=.1-.3*u*u-.22*(v-.3)*u+(rear?-.12:0)-.05*side
    spots[j+5]=part===0?29-y*.1:45*sin(PI*u)*sin(PI*v)-(rear?40:0)
    spots[j+6]=abs(spots[j+2])
    spots[j+7]=weight*(part===0?1.3:1)
  }
}
// Separate sweep, twist and foreshortening. Project a few poses per frame
// while waiting for stillness and spend no projection work in the swarm.
function project(order){
  const col=(order/banks)|0,row=order%banks
  const lift=-.57+1.88*col/(strokes-1), bank=(row-3)*.255
  const ca=cos(bank),sa=sin(bank), sp=sin(-.33),cp=cos(-.33)
  const a=shot.data,s=spots
  a.fill(0)
  const scale=tile/1450,gain=255*2.15*(590*scale)**2*8/s.length
  // Each sweep is identical for all seven camera banks. Keep the first
  // projection's wing angles and reuse them for the rest of the column.
  if(!row){
    for(let i=0,j=0;j<s.length;j+=8,i+=6){
      const t=lift*s[j+3]+s[j+4],ct=cos(t),st=sin(t)
      stamp[i]=s[j]+s[j+2]*ct
      stamp[i+1]=s[j+1]-.12*lift*s[j+6]
      stamp[i+2]=s[j+5]+s[j+6]*st
      stamp[i+3]=gain*s[j+7]
      stamp[i+4]=ct
      stamp[i+5]=st
    }
  }
  for(let j=0;j<stamp.length;j+=6){
    const X=stamp[j],Y=stamp[j+1],Z=stamp[j+2]
    const z=sa*X+ca*Z, focus=1/(1-.00039*(z*cp+Y*sp))
    const x=tile/2+scale*(ca*X-sa*Z)*focus, y=tile/2+scale*(cp*Y-sp*z)*focus
    if(x<0||x>=tile-1||y<0||y>=tile-1)continue
    const ix=x|0,iy=y|0,k=(iy*tile+ix)*4+3,dx=x-ix,dy=y-iy
    const f=stamp[j+3]*focus*focus*(.76+.24*(stamp[j+4]*ca-stamp[j+5]*sa))
    a[k]+=(1-dx)*(1-dy)*f;a[k+4]+=dx*(1-dy)*f
    a[k+4*tile]+=(1-dx)*dy*f;a[k+4*tile+4]+=dx*dy*f
  }
  for(let i=0;i<a.length;i+=4){
    a[i]=a[i+1]=255;a[i+2]=248
  }
  paint.putImageData(shot,col*tile,row*tile)
}
function prepare(){
  if(!window.stampFilm)return
  if(!atlas){sample();return}
  if(ready<strokes*banks){
    project(ready++)
    if(ready===strokes*banks){spots=stamp=shot=null}
  }
}
let width,height,ratio,zoom,flock=[],visit=0
let x=0,y=0,still=-1,began=-1,scatter=-1,raf=0,prev=0
const delay=5000
function gather(ts){
  width=innerWidth;height=innerHeight
  ratio=min(devicePixelRatio,1.6,sqrt(1650000/(width*height)))
  canvas.width=Math.ceil(width*ratio);canvas.height=Math.ceil(height*ratio)
  zoom=min(1.42,max(.72,min(width/1260,height/800)))
  began=ts;scatter=-1;canvas.hidden=false
  let seed=9733+visit++*1613
  const rand=()=> (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296
  const count=width<720?13:23
  // One visitor at a time folds in to land, the others overshoot or bank.
  // These trajectories take their slanted ovals and stalls from the recorded
  // paths in Fabian et al. (2024), Fig 1. Perching is our interaction cue.
  flock=Array.from({length:count},(_,id)=>{
    const lead=id<4, z=lead?.74+.22*rand():rand()
    const angle=rand()*tau, side=rand()<.59?1:-1
    const r=lead?86+72*rand():59+215*rand()**1.4
    const span=(lead?54+18*rand():21+z*z*36)*zoom
    const rayX=cos(angle),rayY=sin(angle)
    const edge=min((rayX>0?width-x:-x)/(rayX||.0001),(rayY>0?height-y:-y)/(rayY||.0001))
    const ex=rayX*(edge+span*1.4),ey=rayY*(edge+span*1.4)
    return {id,span,z,angle,r:r*zoom,ex,ey,side,
      tilt:(rand()-.5)*1.82,flat:.54+.38*rand(),wave:tau*rand(),
      speed:side*(.68+rand()*.76)*sqrt(138/r), rate:tau*(2.95+rand()*1.72),
      lag:id===0?0:rand()*1.73,approach:id===0?1.79:1.51+rand()*1.6,
      head:atan2(-ex,ey),lastX:ex,lastY:ey,
      launch:.31+rand()*.38,wind:rand()-.5}
  }).sort((a,b)=>a.z-b.z)
}
function expose(col,row,size,a){
  if(a<.003)return
  brush.globalAlpha=a
  brush.drawImage(atlas,col*tile,row*tile,tile,tile,-size/2,-size/2,size,size)
}
function draw(m,t,dt,leave){
  const age=t-m.lag
  if(age<0)return
  const step=ease(age/m.approach),air=m.wave+age*2
  const a=m.angle+m.speed*(age-m.approach+.21*sin(air*.72))
  const flap=m.rate*age+m.wave+.84*sin(air)
  const radius=m.r*(1+.26*sin(air*.65)+.11*cos(air*1.65))
  const u=radius*cos(a),v=radius*m.flat*sin(a)+13*zoom*sin(air)
  const ct=cos(m.tilt),st=sin(m.tilt)
  // A curved entry crosses the outer orbit on a tangent. Independent pitch
  // and speed variations keep the group from turning as a single wheel.
  const bend=sin(PI*step)*m.side*.22
  let rx=m.ex*(1-step)-m.ey*bend+step*(u*ct-v*st)
  let ry=m.ey*(1-step)+m.ex*bend+step*(u*st+v*ct)
  const visitTime=(t+17-m.id*4.25)%17
  const land=m.id<4&&t>m.id*4.25?ease((visitTime-2)/1.22)*(1-ease((visitTime-4.61)/.97)):0
  // At the top reflect only the vertical component, keeping both corners inward.
  const sideAngle=x<50?.8:x>width-50?-.8:(m.id%2?1:-1)*.54
  const perchAngle=y<56?PI-sideAngle:sideAngle
  const perchX=sin(perchAngle)*(.17*m.span+5),perchY=-abs(cos(perchAngle))*(.2*m.span+5)*(y<56?-1:1)
  rx+=(perchX-rx)*land;ry+=(perchY-ry)*land
  const flight=ease(leave/m.launch)
  if(leave>0){
    const kick=(m.escape+flight*m.wind)
    rx=m.takeX+cos(kick)*flight*zoom*172
    ry=m.takeY+sin(kick)*flight*zoom*172
  }
  const speed=atan2(rx-m.lastX,m.lastY-ry)
  const stillness=land*(1-ease(leave*6))
  const face=speed+turn(speed,perchAngle)*ease(stillness)
  m.head+=turn(m.head,face)*(1-exp(-dt*10))
  m.lastX=rx;m.lastY=ry
  const depth=.82+.18*sin(a+m.tilt)
  const size=m.span*1.25*(depth+.1*land)*(.74+.26*step)
  const bank=max(-1,min(1,(m.side*.44+.43*cos(air*.91)+.21*sin(a))*(1-stillness)))
  const pose=.52+.404*sin(flap)+.05*sin(air*.5)
  const beat=pose+(.28+.05*cos(air)-pose)*stillness
  const opacity=(.39+.61*m.z)*(.86+.14*depth)*ease(age*2.9)*(1-flight)
  if(!opacity||x+rx<-size||x+rx>width+size||y+ry<-size||y+ry>height+size)return
  const ca=cos(m.head),sa=sin(m.head)
  brush.setTransform(ratio*ca,ratio*sa,-ratio*sa,ratio*ca,ratio*(x+rx),ratio*(y+ry))
  // Barycentric weights within the nearest three poses interpolate both
  // bank and wing lift. Additive compositing keeps exposure constant.
  const lean=3+3*bank,row=lean|0,morph=beat*(strokes-1),col=morph|0
  const f=morph-col,g=lean-row
  if(f+g<1){
    expose(col,row,size,opacity*(1-f-g))
    expose(col+1,row,size,opacity*f)
    expose(col,row+1,size,opacity*g)
  }else{
    expose(col+1,row+1,size,opacity*(f+g-1))
    expose(col+1,row,size,opacity*(1-g))
    expose(col,row+1,size,opacity*(1-f))
  }
}
function clear(){
  if(!canvas.hidden){canvas.hidden=true;canvas.width=canvas.height=1}
  flock=[];began=scatter=-1;prev=0
}
function stop(){
  clearTimeout(timer);timer=0;cancelAnimationFrame(raf);raf=0;still=-1;tracked=false;clear()
}
function disperse(){
  if(began<0||scatter>=0)return
  scatter=performance.now()
  for(const m of flock){
    m.takeX=m.lastX;m.takeY=m.lastY
    m.escape=atan2(m.lastY,m.lastX)+m.wind
  }
}
// While the pointer is moving, sleep rather than polling the display.
let timer=0
function wake(){
  if(raf||timer)return
  if(began<0&&still>=0){
    const wait=(ready<strokes*banks?290:delay)-(performance.now()-still)
    if(wait>16){timer=setTimeout(()=>{timer=0;wake()},wait);return}
  }
  raf=requestAnimationFrame(frame)
}
addEventListener('stamp-swarm-change',stop)
function blocked(){return document.documentElement.classList.contains('no-swarm')||reduced.matches||document.hidden||document.body.classList.contains('eclipse-only')||!document.hasFocus()||document.querySelector('dialog[open]')}
let pointerX=0,pointerY=0,tracked=false
function frame(now){
  raf=0
  if(blocked()){stop();return}
  if(began<0){
    if(still<0||!window.stampFilm&&now-still>delay){stop();return}
    if(now-still<280){wake();return}
    if(ready<strokes*banks){
      prepare()
      if(now-still>delay-1600)prepare()
      if(now-still>delay-500){prepare();prepare()}
    }
    if(now-still<delay||ready<strokes*banks){wake();return}
    x=pointerX;y=pointerY;gather(now)
  }
  const leave=scatter<0?0:max(0,(now-scatter)/1000)
  if(leave>.7){clear();if(still>=0)wake();return}
  const dt=min(.05,(now-prev)/1000)
  prev=now
  brush.resetTransform()
  brush.clearRect(0,0,canvas.width,canvas.height)
  brush.globalCompositeOperation='lighter'
  for(const m of flock)draw(m,(now-began)/1000,dt,leave)
  wake()
}
function move(e){
  if(e.pointerType!=='mouse'||e.buttons||blocked()){stop();return}
  tracked=true
  if(still>=0&&pointerX===e.clientX&&pointerY===e.clientY)return
  pointerX=e.clientX;pointerY=e.clientY
  still=performance.now()
  disperse();wake()
}
function cancel(e){
  disperse()
  still=-1
  if(tracked&&e.type!=='pointerdown'&&!blocked()){still=performance.now();wake()}
}
addEventListener('pointermove',move,{passive:true})
addEventListener('pointerup',move,{passive:true})
for(const event of ['keydown','scroll','wheel','pointerdown'])addEventListener(event,cancel,{passive:true})
for(const event of ['blur','resize','pointercancel','pagehide','touchstart'])addEventListener(event,stop,{passive:true})
document.documentElement.addEventListener('pointerleave',stop)
document.addEventListener('visibilitychange',stop)
reduced.addEventListener('change',stop)
new MutationObserver(()=>{if(blocked())stop()}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']})
})()
