/* The score and water share one persistent, manually muted bus. Menus and
   routes never recreate the clock. Retry suspended autoplay on a real gesture. */
;(()=>{
'use strict'
const toggle=document.getElementById('music'),status=document.getElementById('sound-status')
const Engine=window.AudioContext||window.webkitAudioContext
let bus,master,ambience,loading,standby,loaded=false,enabled=false,away=false,playing=false
const sources=[]
const wanted=()=>enabled&&!document.hidden&&!away
const controls=()=>document.querySelectorAll('#music,[data-sound]')
function paint(){
  for(const b of controls()){
    b.setAttribute('aria-pressed',String(enabled))
    b.dataset.playing=playing?'yes':'no'
    b.title=enabled?'Mute ambient sound':'Play ambient sound'
    b.setAttribute('aria-label','Ambient sound')
  }
}
function level(on){
  clearTimeout(standby)
  playing=on
  paint()
  if(!bus)return
  if(!on)for(const node of voices)node.stop(bus.currentTime+.015)
  const now=bus.currentTime,v=master.gain
  if(v.cancelAndHoldAtTime)v.cancelAndHoldAtTime(now)
  else{const a=v.value;v.cancelScheduledValues(now);v.setValueAtTime(a,now)}
  v.linearRampToValueAtTime(on ? .24 : 0, now+(on ? .028 : .13))
  if(!on)standby=setTimeout(()=>{
    if(!wanted()&&bus.state==='running')bus.suspend().catch(()=>{})
  },375)
}
async function layer(name,amount){
  const r=await fetch(asset('art/'+name+'.mp3'))
  if(!r.ok)throw Error(name)
  const buffer=await bus.decodeAudioData(await r.arrayBuffer())
  const voice=bus.createBufferSource(),trim=bus.createGain()
  trim.gain.value=amount
  voice.buffer=buffer;voice.loop=true
  voice.connect(trim);trim.connect(ambience)
  return voice
}
function failed(){
  enabled=false
  level(false)
  status.textContent='Sound unavailable'
  setTimeout(()=>{status.textContent=''},3000)
}
async function sound(){
  if(!wanted()){level(false);return}
  clearTimeout(standby)
  try{
    if(!bus){
      bus=new Engine({latencyHint:'interactive'})
      master=bus.createGain();master.gain.value=0;master.connect(bus.destination)
      ambience=bus.createGain();ambience.connect(master)
      loadCues()
      bus.addEventListener('statechange',()=>{
        if(bus.state==='running'&&wanted()&&!playing)sound()
        else if(bus.state!=='running'&&playing)level(false)
      })
    }
    if(bus.state!=='running'){
      // A blocked resume may remain pending until transient activation.
      bus.resume().catch(()=>{})
      return
    }
    if(!playing)level(true)
    if(!loaded&&!loading){
      toggle.setAttribute('aria-busy','true')
      loading=Promise.allSettled([layer('afterimage',1),layer('cistern',13/12)]).then(result=>{
        for(const row of result)if(row.status==='fulfilled')sources.push(row.value)
        if(!sources.length)throw Error('audio')
        const at=bus.currentTime+.018
        ambience.gain.setValueAtTime(0,at)
        ambience.gain.linearRampToValueAtTime(1,at+1.9)
        for(const node of sources)node.start(at)
        loaded=true
      }).finally(()=>{loading=null;toggle.removeAttribute('aria-busy')})
    }
    if(loading)await loading
    if(!playing&&wanted()&&bus.state==='running')level(true)
  }catch{failed()}
}
// One decoded clip holds six separated paper and switch sounds.
// Each cue uses its own gain envelope, independent of the two running loops.
const cues={
  next:[0,.50,.69],return:[.56,.49,.66],book:[1.11,.35,.46],
  click:[1.51,.18,.32],tick:[1.73,.13,.139],brush:[1.928,.11,.26]
}
let recording,reading,lastHover=-Infinity,lastAction=-Infinity
const voices=new Set()
function loadCues(){
  if(!bus||reading)return
  reading=fetch(asset('art/actions.mp3')).then(r=>r.arrayBuffer()).then(raw=>bus.decodeAudioData(raw))
    .then(buffer=>{recording=buffer}).catch(()=>{ /* Leave the ambience available. */ })
}
function cue(name){
  if(!bus||!wanted())return
  const hover=name==='tick'||name==='brush',time=performance.now()
  if(hover){
    if(!recording||bus.state!=='running'||time-lastHover<112||time-lastAction<180)return
    lastHover=time
  }else{
    if(time-lastAction<56&&name!=='next'&&name!=='return')return
    lastAction=time
  }
  const play=()=>{
    if(!recording||!wanted()||bus.state!=='running'||performance.now()-time>205||voices.size>=5)return
    const [offset,length,volume]=cues[name]
    const node=bus.createBufferSource(),trim=bus.createGain()
    node.buffer=recording
    node.playbackRate.value=.96+Math.random()*.075
    node.connect(trim);trim.connect(master)
    trim.gain.value=volume
    voices.add(node)
    node.onended=()=>{node.disconnect();trim.disconnect();voices.delete(node)}
    node.start(0,offset,length)
  }
  if(recording&&bus.state==='running')play()
  else if(!hover)Promise.all([reading,bus.resume()]).then(play).catch(()=>{})
}
const interactive='a,button,summary'
function control(e){
  const el=e.target.closest?.(interactive)
  return el&&!el.matches('#music,[data-sound],:disabled')&&!el.closest('[inert]')?el:null
}
function hover(e){
  const el=control(e)
  if(!el||el.closest('#service')||el.contains(e.relatedTarget))return
  cue(el.closest('#leaves,#turns,#contents')?'brush':'tick')
}
document.addEventListener('pointerover',e=>{if(e.pointerType==='mouse'&&!e.buttons)hover(e)},{passive:true})
document.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))hover(e)})
document.addEventListener('click',e=>{
  const el=control(e)
  if(!el||!e.isTrusted)return
  // Routes emit their own turn cue, including swipe and keyboard navigation.
  if(el.closest('#service'))return
  if(el.closest('#research')&&el.hash?.startsWith('#research'))return
  if(el.matches('#pdf-next,#pdf-prev'))cue(el.id==='pdf-next'?'next':'return')
  else if(el.matches('.spine,[data-read],#about-project'))cue('book')
  else cue('click')
},true)
addEventListener('stamp-turn',e=>cue(e.detail))
addEventListener('stamp-sound-test',e=>{
  if(Object.hasOwn(cues,e.detail))cue(e.detail)
})

function unlock(e){
  if(!e.isTrusted||!wanted()||playing||e.target.closest?.('#music,[data-sound]'))return
  if(e.type==='keydown'&&(e.ctrlKey||e.altKey||e.metaKey||e.repeat))return
  sound()
}
for(const type of ['pointerdown','pointerup','touchend','keydown','click'])
  addEventListener(type,unlock,{capture:true,passive:true})
document.addEventListener('click',e=>{
  if(!e.target.closest('#music,[data-sound]'))return
  enabled=!enabled
  status.textContent=''
  paint()
  sound()
})
document.addEventListener('visibilitychange',sound)
addEventListener('pagehide',()=>{away=true;level(false)})
addEventListener('pageshow',e=>{if(e.persisted){away=false;sound()}})
new MutationObserver(paint).observe(document.body,{subtree:true,attributeFilter:['open']})
paint()
if(Engine)sound()
else failed()
})()
