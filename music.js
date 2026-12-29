/* The score and water share one persistent, manually muted bus. Menus and
   routes never recreate the clock. Retry suspended autoplay on a real gesture. */
;(()=>{
'use strict'
const toggle=document.getElementById('music'),status=document.getElementById('sound-status')
const Engine=window.AudioContext||window.webkitAudioContext
let bus,master,loading,standby,loaded=false,enabled=true,away=false,playing=false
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
  const now=bus.currentTime,v=master.gain
  if(v.cancelAndHoldAtTime)v.cancelAndHoldAtTime(now)
  else{const a=v.value;v.cancelScheduledValues(now);v.setValueAtTime(a,now)}
  v.linearRampToValueAtTime(on?.24:0, now+(on?1.9:.32))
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
  voice.connect(trim);trim.connect(master)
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
      bus=new Engine({latencyHint:'playback'})
      master=bus.createGain();master.gain.value=0;master.connect(bus.destination)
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
    if(!loaded&&!loading){
      toggle.setAttribute('aria-busy','true')
      loading=Promise.allSettled([layer('afterimage',1),layer('cistern',13/12)]).then(result=>{
        for(const row of result)if(row.status==='fulfilled')sources.push(row.value)
        if(!sources.length)throw Error('audio')
        const at=bus.currentTime+.018
        for(const node of sources)node.start(at)
        loaded=true
      }).finally(()=>{loading=null;toggle.removeAttribute('aria-busy')})
    }
    if(loading)await loading
    if(!playing&&wanted()&&bus.state==='running')level(true)
  }catch{failed()}
}
function unlock(e){
  if(!e.isTrusted||!wanted()||playing||loading||e.target.closest?.('#music,[data-sound]'))return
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
