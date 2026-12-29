/* Light on the bevel follows the pointer. The control and its label stay put. */
;(()=>{
'use strict'
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
let active
function clear(){
 if(active){active.style.removeProperty('--gx');active.style.removeProperty('--gy');active=null}
}
const canvas=document.createElement('canvas'),brush=canvas.getContext('2d')
if(!brush)return
canvas.id='reed';canvas.setAttribute('aria-hidden','true')
canvas.style.pointerEvents='none'
document.body.append(canvas)
// A soft deposit of graphite, diffuse at first and resolving to a hairline.
// Drift the two edges separately. Only the most recent stroke is redrawn.
let frame=0,last,time=0,points=[],prev=0,pos,extent,dist=0,angle=0
const {sin,cos,exp,hypot,max,min,PI}=Math
function erase(){
 if(!extent)return
 const [x,y,w,h]=extent
 brush.clearRect(x,y,w,h)
 extent=null
}
function stop(){
 clear()
 cancelAnimationFrame(frame);frame=0
 erase();points=[];last=null;pos=null;prev=0
}
function size(){
 if(canvas.width===innerWidth&&canvas.height===innerHeight)return
 canvas.width=innerWidth;canvas.height=innerHeight
}
function wake(){if(!frame)frame=requestAnimationFrame(wash)}
function wash(t){
 frame=0
 const dt=prev?min(.06,(t-prev)/1000):1/60
 prev=t
 if(!last)return
 const delay=t-time
 const d=1-exp(-dt/.039)
 pos.x+=(last.x-pos.x)*d;pos.y+=(last.y-pos.y)*d
 points=points.filter(p=>t-p.at<1110)
 const tail=points.at(-1)
 if(tail&&delay<120){
   const x=pos.x-tail.x,y=pos.y-tail.y,l=hypot(x,y)
   if(l>.6){
     const count=min(22,Math.ceil(l/5)),v=last.over?.14:1
     for(let i=1;i<=count;i++){
       dist+=l/count
       angle=Math.atan2(y,x)
       const mix=i/count,weight=v*min(1,l/8)
       points.push({x:tail.x+x*mix,y:tail.y+y*mix,at:t,f:dist,alpha:weight,angle})
     }
   }
 }
 erase()
 if(points.length<2&&delay>170){cancelAnimationFrame(frame);frame=prev=0;points=[];last=null;pos=null;return}
 let left=innerWidth,right=0,top=innerHeight,bottom=0
 for(const p of points){
   const a=max(0,(t-p.at)/1000),s=p.f*.017
   const drift=(sin(s+3*a)*6+cos(2.25*s-6*a)*3+sin(s*.36+2.3*a)*10)*a
   p.u=p.x-sin(p.angle)*drift;p.v=p.y+cos(p.angle)*drift-13*a*a
   p.age=a;p.lum=exp(-a/.38)*min(1,(1.11-a)*4)*p.alpha
   left=min(left,p.u);top=min(top,p.v);right=max(right,p.u);bottom=max(bottom,p.v)
 }
 extent=[left-44,top-44,right-left+88,bottom-top+88]
 // Rounded strokes walk two diffusing currents. No lights stay attached at rest.
 for(let band=0;band<3;band++){
   brush.lineCap='round';brush.lineJoin='round'
   for(let i=0;i<points.length;i+=4){
     const first=points[i],m=points[min(i+4,points.length-1)]
     if(m===first)continue
     brush.lineWidth=band===0?13+19*m.age:band===1?4+9*m.age:1.22+2*m.age
     brush.strokeStyle='rgba(238,237,228,'+m.lum*(band===0?.023:band===1?.047:.134)+')'
     brush.beginPath()
     for(let j=i;j<=min(points.length-1,i+4);j++){
       const p=points[j],w=(band-1)*sin(p.f*.034-5*p.age)*min(8,p.age*15)
       brush.lineTo(p.u-sin(p.angle)*w,p.v+cos(p.angle)*w)
     }
     brush.stroke()
   }
 }
 wake()
}
addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||e.buttons||reduce.matches||document.hidden||document.querySelector('dialog[open]')){if(last)stop();return}
 const x=e.clientX,y=e.clientY,target=document.elementFromPoint(x,y)
 const btn=target?.closest('.primary')
 if(btn!==active)clear()
 if(btn){
   active=btn
   const b=btn.getBoundingClientRect()
   btn.style.setProperty('--gx',((x-b.left)/b.width*100).toFixed(1)+'%')
   btn.style.setProperty('--gy',((y-b.top)/b.height*100).toFixed(1)+'%')
 }
 const now=performance.now()
 if(!last||hypot(last.x-x,last.y-y)>240||now-time>260){
   size();pos={x,y};points=[{x,y,f:0,at:now,alpha:0,angle:0}];dist=0
 }
 last={x,y,over:!!target?.closest('a,button,input,summary')}
 time=now;wake()
},{passive:true})
for(const type of ['blur','resize','pagehide','pointercancel','scroll'])addEventListener(type,stop,{passive:true})
document.addEventListener('mouseleave',stop)
document.addEventListener('visibilitychange',stop);reduce.addEventListener('change',stop)
new MutationObserver(rows=>{if(rows.some(x=>x.target.matches('dialog,main')))stop()}).observe(document.body,{subtree:true,attributeFilter:['open','hidden']})
})()
