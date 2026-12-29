/* Barn Owl. Stevie B, CC BY 2.0. One monochrome print at the plate's
   native resolution. All marks derive from the actual shoulder and face. */
;(() => {
'use strict'
const canvas = document.getElementById('owl')
if(!canvas)return
const image = new Image()
function* print(){
  const {width:w,height:h}=canvas
  const negative=document.createElement('canvas')
  negative.width=w;negative.height=h
  const c=negative.getContext('2d',{alpha:false,willReadFrequently:true})
  c.drawImage(image,-38,0,w,h)
  const data=c.getImageData(0,0,w,h),rgb=data.data
  const {min,max,round}=Math
  const clamp=t=>min(1,max(0,t))
  function fade(a,b,x){
    const t=clamp((x-a)/(b-a))
    return t*t*(3-2*t)
  }
  // The dark green field separates at the red channel. Bias the silver
  // exposure toward blue to bring out the barring on the wing.
  const p=w+1,sums=new Float64Array(p*(h+1))
  const lum=new Float32Array(w*h)
  for(let y=0,k=0;y<h;y++){
    if(!(y%24))yield
    let sum=0
    for(let x=0;x<w;x++,k++){
      const r=rgb[4*k],g=rgb[4*k+1],b=rgb[4*k+2]
      sum+=lum[k]=(.15*r+.22*g+.63*b)*fade(1,68,r-.74*g+27)
      sums[p*(y+1)+x+1]=sum+sums[p*y+x+1]
    }
  }
  function mean(x,y,n){
    const l=max(0,x-n),r=min(w,x+n+1),a=max(0,y-n),b=min(h,y+n+1)
    return (sums[p*b+r]-sums[p*b+l]-sums[p*a+r]+sums[p*a+l])/((r-l)*(b-a))
  }
  let seed=43761
  function grain(){return (seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296}
  for(let y=0,k=0;y<h;y++){
    if(!(y%24))yield
    for(let x=0;x<w;x++,k++){
      const v=lum[k],u=mean(x,y,3),m=mean(x,y,37)
      const depth=.58*fade(335,680,y)*fade(330,490,x)+.3*fade(530,820,x)
      const key=fade(86,273,v+.96*(v-u)+.54*(v-m)-depth*158)
      const f=fade(967,523,y+.29*(x-360))
      const salt=(grain()+grain()+grain()-1.5)
      const value=(key*255+salt*(62+120*(1-f)))*f*fade(0,52,v)
      rgb[4*k]=rgb[4*k+1]=value
      rgb[4*k+2]=value*.97
    }
  }
  // Scatter a little of the grazing light into an afterimage.
  const field=lum.fill(0)
  for(let y=18;y<h-10;y++){
    if(!(y%24))yield
    for(let x=100;x<w-80;x++){
      const a=rgb[4*(y*w+x)]
      if(a<50 || grain()>.53)continue
      const d=grain()**3,dy=(grain()-.65)*136*d
      const X=round(x+((grain()-.84)*210)*d),Y=round(y+dy)
      if(X>1&&Y>1&&Y<h-1)field[X+Y*w]+=a*(.18+.45*grain())*fade(0,50,X)*fade(0,67,Y)*fade(h-1,h-50,Y)
    }
  }
  for(let k=0;k<field.length;k++){
    if(!(k&32767))yield
    const a=field[k]+.16*((field[k-1]||0)+(field[k+1]||0)+(field[k-w]||0)+(field[k+w]||0))
    rgb[4*k]=rgb[4*k+1]+=a*.92*(1-rgb[4*k+1]/255)
    rgb[4*k+2]=rgb[4*k]*.97
  }
  const ctx=canvas.getContext('2d',{alpha:false})
  ctx.putImageData(data,0,0)
  yield
  canvas.print=yield* rig(ctx,data,grain,fade)
  canvas.dataset.ready='true'
  window.dispatchEvent(new Event('owlready'))
}
// Keep the original portrait intact from x=320 onward. Only the outer
// wing has moving layers. The head and eyes stay in the photographic print.
function* rig(ctx,data,grain,fade){
  const {width:w,height:h}=data,src=data.data
  const {sin,cos,min,max,abs}=Math
  const air=document.getElementById('bloom')
  const ash=air.getContext('2d')
  air.width=800;air.height=940
  function layer(x,y,width,height){
    const ink=document.createElement('canvas')
    ink.width=width;ink.height=height
    const c=ink.getContext('2d')
    return {ink,pixels:c.createImageData(width,height),x,y,width,put(){
      c.putImageData(this.pixels,0,0)
      this.pixels=null
    }}
  }
  const layers=Array.from({length:8},(_,i)=>layer(55,209+i*63,265,186))
  const far=layers.length
  const dots=[]
  // Slanted seams follow the scapulars. Scatter torn grains across adjacent
  // layers to avoid a straight boundary or identical, evenly spaced feathers.
  for(let y=250;y<800;y++){
    if(!(y%18))yield
    const rim=129+56*fade(696,476,y)+225*fade(475,233,y)
    const depth=145+127*fade(286,427,y)
    const falloff=fade(252,365,y)*fade(798,610,y)
    for(let x=55;x<320;x++){
      const k=4*(x+y*w),l=src[k]
      if(!l)continue
      const rake=y+x*.64
      const seam=17*sin(.078*rake)+12*cos(.147*rake+.018*x)+7*sin(.31*rake)
      const erode=falloff*fade(depth,25,x-rim+seam)*fade(320,246,x)
      if(grain()>erode)continue
      const rakeOffset=.32*(x-225)+seam*.58+(grain()-.5)*35
      const row=(y-273+51*Math.tanh(rakeOffset/51))/63
      const i=min(far-1,max(0,Math.floor(row)))
      const patch=layers[i]
      const yy=y-patch.y
      if(yy<0||yy>=patch.ink.height)continue
      const j=4*(x-patch.x+yy*patch.width),a=patch.pixels.data
      const keep=.035+.12*grain()
      a[j]=a[j+1]=l;a[j+2]=l*.97;a[j+3]=255*(1-keep)
      src[k]=src[k+1]=src[k+2]=l*keep
      if(l<27||grain()>.153)continue
      const z=grain()
      dots.push({x:x+260,y,layer:i,phase:grain(),speed:.21+.18*z+.05*grain(),
        spin:6.28*grain(),depth:z,peak:min(255,30+.82*l+48*z),drift:grain()-.5})
    }
  }
  for(const patch of layers)patch.put()
  // Retain the finished body on a drawing surface suited to repeated blits.
  const body=document.createElement('canvas')
  body.width=w;body.height=h
  body.getContext('2d',{alpha:false}).putImageData(data,0,0)
  yield
  // The farthest grain starts at x=319 + the 260px left margin. These
  // grains only travel left, so the rest of the transparent canvas stays empty.
  const stride=580,plume=ash.createImageData(stride,air.height)
  const dust=new Uint32Array(plume.data.buffer)
  const tones=new Uint32Array(256)
  for(let l=0;l<256;l++)tones[l]=(l<<24)|0x00f3ffff
  const wind=new Float32Array(far),sway=new Float32Array(far)
  // Match the backing store to the rendered portrait on smaller screens.
  // Half resolution keeps the fine feather grain visible on small screens.
  let scale=1,t=0,px=0,py=0
  const fit=()=>{
    const width=canvas.clientWidth
    if(!width)return
    const next=min(4,max(2,Math.ceil(width*devicePixelRatio/223)))/4
    if(scale===next)return
    scale=next
    canvas.width=w*scale;canvas.height=h*scale
    still()
  }
  new ResizeObserver(fit).observe(canvas)
  function draw(dt,mx,my){
    t+=dt
    const lag=1-Math.exp(-3.6*dt)
    px+=(mx-px)*lag
    py+=(my-py)*lag
    ctx.setTransform(scale,0,0,scale,0,0)
    ctx.drawImage(body,0,104,320,748,0,104,320,748)
    const cycle=t*1.125+.24*sin(t*.63)
    for(let i=0;i<far;i++){
      const patch=layers[i]
      const roll=cycle-i*.47+.13*cos(1.94*t+i)
      const loosen=fade(-.57,.84,sin(roll))
      wind[i]=.19+.81*loosen
      sway[i]=sin(roll*1.3+.84*i)
      // Each strip initially pivots on its inner edge, then lifts away.
      const lift=loosen*loosen
      const hinge=patch.y+70
      ctx.save()
      ctx.translate(320-lift*(68+26*sway[i]),hinge-lift*(36+19*cos(roll*2)))
      ctx.rotate(lift*(.1+.079*cos(roll)))
      ctx.scale(1-.11*lift,1-.41*lift)
      ctx.globalAlpha=1-.953*loosen
      ctx.drawImage(patch.ink,patch.x-320,patch.y-hinge)
      ctx.restore()
    }
    ctx.resetTransform()
    // Flow transports individual source grains in curved, widening streams.
    // Reuse a single packed buffer and a small palette instead of issuing
    // thousands of per-pixel canvas calls. Only the plume needs uploading.
    dust.fill(0)
    for(let j=0;j<dots.length;j++){
      const d=dots[j],i=d.layer,z=d.depth
      const u=(t*d.speed+d.phase)%1
      const loosen=wind[i]
      const q=u*(.36+.64*u)
      const curl=d.spin+q*5+t*.81
      const x=d.x-q*(314+265*z-45*px+64*sway[i])+q*57*sin(curl)
      const y=d.y+q*(-184+238*d.drift+37*py-119*sway[i]+71*cos(curl))
      if(x<1||y<1||x>=stride-4||y>=932)continue
      const fadeIn=fade(0,.105,u)*fade(1,.61,u)*fade(7,133,x)*fade(1,67,y)*fade(934,839,y)
      const l=d.peak*fadeIn*(.42+1.05*loosen)*(.68+.47*z)
      if(l<5)continue
      const a=x|0,b=y|0,k=a+stride*b,v=x-a,r=y-b
      const wide=z>.77?2:1
      const ii=min(255,l*(1.35+z*.55))
      dust[k]=tones[(ii*(1-v)*(1-r))|0]
      dust[k+wide]=tones[(ii*v*(1-r))|0]
      dust[k+stride*wide]=tones[(ii*(1-v)*r)|0]
      dust[k+(stride+1)*wide]=tones[(ii*v*r)|0]
      if(wide===2){
        dust[k+stride+1]=tones[ii|0]
        if(z>.963){
          // Near flakes tumble through the focal plane, thinning edge-on.
          const glint=(ii*abs(sin(curl)))|0
          dust[k+1]=dust[k+stride]=dust[k+2*stride+1]=dust[k+stride+2]=tones[glint]
          if(z>.987)dust[k+3*stride+3]=dust[k+2*stride+3]=dust[k+3*stride+2]=tones[glint]
        }
      }
    }
    ash.putImageData(plume,0,0)
    if(!air.style.opacity)air.style.opacity='1'
  }
  function still(){
    ctx.setTransform(scale,0,0,scale,0,0)
    ctx.drawImage(body,0,0)
    for(const patch of layers)ctx.drawImage(patch.ink,patch.x,patch.y)
    ctx.resetTransform()
  }
  return {draw,still}
}

// Build the print a few scanlines at a time so a scroll into MAPP cannot
// be stalled by the next scene. No more image processing once assembled.
image.onload=()=>{
  const work=print()
  function prepare(){
    const end=performance.now()+3
    do{if(work.next().done)return}while(performance.now()<end)
    setTimeout(prepare,0)
  }
  prepare()
}
const expose=()=>{image.src=asset('art/tyto.jpg')}
if('IntersectionObserver' in window){
  const near=new IntersectionObserver(entries=>{
    if(entries.some(e=>e.isIntersecting)){
      near.disconnect()
      expose()
    }
  },{rootMargin:'150% 0px'})
  near.observe(canvas)
}else expose()
})()
