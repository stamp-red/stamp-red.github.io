/* Six small plates, printed at 400 × 450. Lines and stipple share a single
   dry point radius. All offsets are in the coordinate system of the plate. */
;(()=>{
'use strict'
const {sin,cos,PI,abs,max,min,hypot,exp,sqrt}=Math,TAU=2*PI
const clamp=x=>min(1,max(0,x))
let state=1941
const rand=()=> (state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296
const dust=()=>rand()+rand()+rand()-1.5
function weave(){
  const linen=document.createElement('canvas');linen.width=219;linen.height=221
  const c=linen.getContext('2d'),d=c.createImageData(219,221)
  for(let i=0,j=0;j<221;j++)for(let k=0;k<219;k++,i+=4){
    const n=128+100*dust()+(j%3===1?32:0)-(k%2===1?35:0)
    d.data[i]=d.data[i+1]=d.data[i+2]=n;d.data[i+3]=255
  }
  c.putImageData(d,0,0)
  document.getElementById('contents').style.setProperty('--linen','url('+linen.toDataURL()+')')
  document.documentElement.style.setProperty('--paper-grain','url('+linen.toDataURL()+')')
}
const plate=Array.from(document.querySelectorAll('.plate'))
function etch(i,draw){
  state=121027*i+22233
  const c=plate[i].getContext('2d',{willReadFrequently:true})
  c.save();c.clearRect(0,0,400,450);c.translate(200,225)
  c.lineCap='round';c.lineJoin='round'
  const ink='#fffef2'
  c.fillStyle=ink;c.strokeStyle=ink
  function dot(x,y,light=.7,r=1.6){
    c.globalAlpha=clamp(light);c.fillRect(x-r/2,y-r/2,r,r)
  }
  function line(a,b,x,y,w=1,l=.8){
    c.lineWidth=w;c.globalAlpha=clamp(l);c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.stroke()
  }
  function path(d,w=1,l=.9,fill=false){
    c.lineWidth=w;c.globalAlpha=clamp(l);const p=new Path2D(d)
    if(fill)c.fill(p);else c.stroke(p)
  }
  function ring(x,y,r,w=1,l=.9,solid=false){
    c.lineWidth=w;c.globalAlpha=clamp(l);c.beginPath();c.arc(x,y,r,0,TAU);solid?c.fill():c.stroke()
  }
  draw({c,dot,line,path,ring})
  c.restore()
  const d=c.getImageData(0,0,400,450)
  for(let a=3;a<d.data.length;a+=4)d.data[a]*=1.04+.44*dust()
  c.putImageData(d,0,0)
  window.dispatchEvent(new Event("plateprinted"))
}
function eye({c,dot,line,path,ring}){
  c.rotate(-.11)
  for(let j=0;j<142;j++){
    const t=j*TAU/142+.004*dust(),x=cos(t),y=sin(t)
    const r=165/(1+abs(y)**.9)+14*rand()
    const R=175+22*dust()-(j%4===0?0:42*rand())
    if(R>r)line(x*r,y*r,x*R,y*R,j%7===0?1.6:.83,.24+rand()*.72)
  }
  for(let i=0;i<29000;i++){
    const x=rand()*318-159,top=(1-(x/159)**2),y=top*(-68+123*rand())
    const r=hypot(x,y+6)
    if(r>62)dot(x,y,(.14+.59*(1-abs(x)/175))*(1-y/120)*rand(),1+rand()*1.8)
  }
  for(let j=0;j<850;j++){
    const t=rand()*TAU,ex=cos(t),ey=sin(t)
    const d=rand(),r=27+rand()*16,R=51+d*7
    line(r*ex,r*ey-6,R*ex+2*dust(),R*ey-6,rand()*2,.2+.66*rand()*(1+ey*.48))
  }
  ring(0,-6,60,2,.84);ring(0,-6,27,1.4,.85);ring(-19,-26,9,1,.9,true)
  ring(-6,-19,3,1,1,true)
  for(let n=0;n<45;n++){
    const t=dust()*6
    path('M-167 '+t+' Q -5 '+(-137+3*t)+' 164 '+(t-5),1.4,.42)
    path('M-159 '+t+' Q 0 '+(110+3*t)+' 164 '+(t-6),.95,.32)
  }
  for(let j=0;j<75;j++){
    const t=rand()*2-1,d=(1-t*t)*68,a=rand()*20,b=rand()*21
    path('M'+(t*155)+' '+(-d-3)+'q '+(t*a)+' -4 '+(t*(a+11))+' '+(-b+3),.7+rand()*1.6,.45+rand())
  }
  for(let j=0;j<5500;j++){
    const t=rand()*2-1,y=(rand()<.43?1:-1)*(1-t*t)*(73+abs(dust())*31)
    dot(t*152,y,.15+.68*rand())
  }
}
function echoes({c}){
  const data=window.stampFilm
  const d=c.createImageData(400,450),a=d.data
  for(let i=0;i<data.byteLength;i+=4){
    const p=data.getUint32(i,true),x=(p&2047)-514,y=((p>>>11)&1023)-317,l=((p>>>21)&255)/255
    const q=abs(x)/514
    for(let j=0;j<3;j++){
      const f=j/2
      const u=200+.335*x*(1-.24*f)-18*f+1.3*dust()
      const v=208+.35*y+.08*x+74*f+q*q*(65-124*f)+1.7*dust()
      const k=((u|0)+400*(v|0))*4
      a[k]=255;a[k+1]=254;a[k+2]=245
      a[k+3]+=l**3*(j===0?220:j===1?63:27)*rand()
    }
  }
  c.putImageData(d,0,0)
}
function eclipse(img){return ({c,line,dot,ring})=>{
  c.drawImage(img,-132,-154,289,314)
  const d=c.getImageData(0,0,400,450),p=d.data
  for(let i=0;i<p.length;i+=4){
    const x=i/4%400-200,y=Math.floor(i/1600)-225,r=hypot(x,y)
    p[i+3]=clamp((126-r)/48)*clamp((p[i]-15)/185)*255
    p[i]=p[i+1]=255;p[i+2]=245
  }
  c.putImageData(d,0,0)
  for(let n=0;n<4500;n++){
    const t=rand()*TAU,r=68+rand()**3*(55+45*abs(cos(t*2+.96)))
    dot(cos(t)*r,sin(t)*r,rand()*.9*(148-r)/82)
  }
  for(let i=0;i<132;i++){
    const t=rand()*TAU,R=100+rand()*53
    line(67*cos(t),67*sin(t),R*cos(t),R*sin(t),.5,.5*rand())
  }
  ring(0,0,66,1.3,1)
  for(const s of [-1,1]){
    line(0,110*s,0,172*s,1.5,.86)
    ring(0,147*s,6,1,1,true)
  }
}}
function doorway({c,line,dot,path}){
  const arch=r=>'M '+(-r)+' 80 V -24 Q '+(-r)+' '+(-24-r*.86)+' 0 '+(-24-r*1.4)+' Q '+r+' '+(-24-r*.86)+' '+r+' -24 V 80'
  for(let j=112;j>=33;j--){
    const a=(j-32)%20
    path(arch(j),a===1?2:1,a===1?.95:a===4?.84:.05+rand()*.36)
  }
  path(arch(31)+' Z',0,1,true)
  for(const s of [-1,1]){
    for(let k=0;k<4;k++){
      const x=s*(33+20*k)
      for(let l=0;l<6;l++)line(x,-22+l*2,x+18*s,-25+l*2,1.1,rand())
      for(let l=0;l<6;l++)line(x,74+l*2,x+12*s,76+l*2,1.4,rand())
    }
  }
  for(let i=0;i<12;i++){
    const y=80+i*4.3+.21*i*i,w=38+i*9.3
    for(let j=0;j<360;j++){
      const x=w*(rand()*2-1)
      dot(x,y-2.2*rand(),(.25+.85*rand())*(1-.56*abs(x/w))*(1-.055*i),1.6+rand()*2)
    }
  }
  for(let k=0;k<8000;k++){
    const x=145*dust(),y=165*dust()-10
    if(y<85)dot(x,y,.32*rand()*clamp(1-Math.abs(x)/170),2.6)
  }
}
function balance({c,line,dot,path,ring}){
  // An unequal beam with vertical chains, each pan remaining horizontal.
  path('M0 -166 Q-9 -136 -4 -106 L-7 88 L-46 133 L0 120 L46 133 L7 88 L4 -106 Q9 -136 0 -166Z',2,.96)
  for(let i=0;i<7;i++)line(-3+i,-134,-6+i*2,95,1.3,rand())
  for(let i=0;i<30;i++)line(-6+rand()*12,85,-43+rand()*86,128,.8,.65)
  ring(0,-77,15,3);ring(0,-77,7,1,1,true)
  for(const s of [-1,1]){
    c.save();c.scale(s,1)
    const h=-77+23*s
    path('M12 -78 Q54 '+(-62+s*16)+' 122 '+h+' Q97 '+(h-21)+' 56 '+(-89+14*s)+' Z',2,.84,true)
    ring(122,h,5,2.5)
    for(let k=-1;k<2;k++){
      line(122,h,122+k*53,h+136,1.7)
      for(let i=0;i<31;i++)ring(122+k*53*i/31,h+136*i/31,1.75,1,.94)
    }
    path('M66 '+(h+136)+'q55 86 112 0 Z',1.5,.92)
    for(let j=0;j<3750;j++){
      const a=rand()*2-1,v=rand()
      dot(122+a*54,h+136+42*(1-a*a)*v,.26+rand()*.55-.16*a,1+rand())
    }
    line(64,h+136,180,h+136,3,1);c.restore()
  }
  for(let n=0;n<7200;n++){
    const x=dust()*117,y=dust()*146
    if(y<110&&abs(x)<165)dot(x,y,.24*rand(),2)
  }
}
function flight(img){return ({c,dot})=>{
  const a=document.createElement('canvas');a.width=330;a.height=226
  const t=a.getContext('2d');t.drawImage(img,0,0)
  const p=t.getImageData(0,0,330,226).data
  for(let i=0;i<p.length;i+=4){
    const l=clamp((190-p[i+1])/128)
    if(!l)continue
    const x=(i/4%330-177)*1.86,y=(Math.floor(i/1320)-120)*1.86
    dot(x,y,.35*l+rand()*.72*l,1.97)
    for(let j=0;j<3;j++){
      const q=rand()**3
      dot(x-30*q+q*dust()*54,y-66*q+q*dust()*16,l*rand()*(.85-q*.7),1+rand())
    }
  }
}}
weave()
etch(0,eye);etch(3,doorway);etch(4,balance)
if(window.stampFilm)etch(1,echoes)
else window.addEventListener('filmready',()=>etch(1,echoes),{once:true})
for(const [src,i,paint] of [['sobral.jpg',2,eclipse],['corvus.png',5,flight]]){
  const photo=new Image()
  photo.onload=()=>etch(i,paint(photo))
  photo.src=asset('art/'+src)
}
})()
