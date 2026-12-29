/* Barn Owl. Stevie B, CC BY 2.0. One monochrome print at the plate's
   native resolution. All marks derive from the actual shoulder and face. */
;(() => {
'use strict'
const canvas = document.getElementById('owl')
if(!canvas)return
const image = new Image()
function print(){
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
    for(let x=100;x<w-80;x++){
      const a=rgb[4*(y*w+x)]
      if(a<50 || grain()>.53)continue
      const d=grain()**3,dy=(grain()-.65)*136*d
      const X=round(x+((grain()-.84)*210)*d),Y=round(y+dy)
      if(X>1&&Y>1&&Y<h-1)field[X+Y*w]+=a*(.18+.45*grain())*fade(0,50,X)*fade(0,67,Y)*fade(h-1,h-50,Y)
    }
  }
  for(let k=0;k<field.length;k++){
    const a=field[k]+.16*((field[k-1]||0)+(field[k+1]||0)+(field[k-w]||0)+(field[k+w]||0))
    rgb[4*k]=rgb[4*k+1]+=a*.92*(1-rgb[4*k+1]/255)
    rgb[4*k+2]=rgb[4*k]*.97
  }
  canvas.getContext('2d',{alpha:false}).putImageData(data,0,0)
  window.dispatchEvent(new Event('owlready'))
}
image.onload=()=>{
  if('requestIdleCallback' in window)requestIdleCallback(print,{timeout:350})
  else print()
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
