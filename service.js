/* Service menu. All measurements happen in this page. No inputs are recorded. */
;(()=>{
'use strict'
const id=key=>document.getElementById(key),root=document.documentElement
const dialog=id('service'),title=id('service-title'),rows=id('service-rows')
const detail=id('service-detail'),sample=id('service-sample'),keys=id('service-keys')
const hint=id('service-hint'),result=id('service-result'),music=id('music')
const row=key=>rows.querySelector('[data-command="'+key+'"]')
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const touch=matchMedia('(pointer:coarse)')
const clicks=()=>dispatchEvent(new CustomEvent('stamp-sound-test',{detail:'click'}))
const hasAudio=()=>music.getAttribute('aria-pressed')==='true'
function option(key,on,remember=true){
  root.classList.toggle('no-'+key,!on)
  if(remember)try{localStorage.setItem('stamp.'+key,on?'on':'off')}catch{}
  dispatchEvent(new Event('stamp-'+key+'-change'))
}
for(const key of ['trail','swarm'])try{
  option(key,localStorage.getItem('stamp.'+key)!=='off',false)
}catch{}
function sync(){
  const state=(command,text)=>{row(command).querySelector('span').textContent=text}
  for(const key of ['trail','swarm']){
    const off=root.classList.contains('no-'+key)
    state(key,reduced.matches?'OFF':off?'OFF':'ON')
  }
  state('audio',hasAudio()?'ON':'OFF')
  state('screen',document.fullscreenElement?'ON':'OFF')
}
const menuHint=()=>touch.matches?'TAP A LINE TO SELECT\nTAP EXIT TO RETURN':'SELECT WITH ARROW KEYS\nPRESS ENTER TO RUN'
let current='exit',mode='',raf=0,testCount=0,active,stage=0,launch
const options=()=>[...(mode?keys:rows).querySelectorAll('button')]
function select(button,focus=true){
  if(!button)return
  for(const el of options()){
    el.tabIndex=el===button?0:-1
    el.toggleAttribute('data-selected',el===button)
  }
  active=button
  if(focus)button.focus({preventScroll:true})
}
function stop(){
  cancelAnimationFrame(raf)
  dialog.style.removeProperty('--test-color')
  dialog.style.removeProperty('--test-ink')
  sample.replaceChildren()
  keys.replaceChildren()
}
function menu(message=''){
  stop()
  mode=dialog.dataset.mode=''
  detail.hidden=true
  title.textContent='Test menu'
  rows.hidden=false
  hint.textContent=menuHint()
  result.textContent=message||testCount+(testCount===1?' TEST.':' TESTS.')
  sync()
  select(row(current))
}
function show(){
  if(document.querySelector('dialog[open]'))return
  launch=document.activeElement
  current='exit'
  dialog.showModal()
  menu()
}
id('test-open').onclick=show
dialog.addEventListener('close',()=>{
  stop()
  if(!dialog.open&&launch?.isConnected)launch.focus({preventScroll:true})
})
dialog.addEventListener('cancel',e=>{
  if(mode){e.preventDefault();menu()}
})
function button(label,doIt){
  const b=document.createElement('button')
  b.type='button'
  b.textContent=label
  b.onclick=doIt
  keys.append(b)
}
function check(kind){
  current=mode=dialog.dataset.mode=kind
  rows.hidden=true
  detail.hidden=false
  title.textContent=row(kind).textContent
  hint.textContent=touch.matches?'TAP RETURN TO GO BACK':'ESC TO RETURN'
  result.textContent=''
  testCount++
  if(kind==='display'){
    stage=0
    const patterns=[['WHITE','#fff','#000'],['MID GRAY','#808080','#000'],['DARK GRAY','#202020','#fff'],['BLACK','#000','#fff']]
    const pattern=()=>{
      const [text,bg,ink]=patterns[stage]
      dialog.style.setProperty('--test-color',bg)
      dialog.style.setProperty('--test-ink',ink)
      sample.textContent='FIELD '+(stage+1)+' / '+patterns.length+'\n'+text
    }
    button('Next field',()=>{stage=(stage+1)%patterns.length;pattern()})
    pattern()
  }
  if(kind==='input'){
    sample.textContent='MOVE THE POINTER\nOR PRESS A KEY'
    hint.textContent=touch.matches?'TAP TO TEST INPUT':'ESC TO RETURN'
  }
  if(kind==='rate'){
    function measure(){
      cancelAnimationFrame(raf)
      let first,frames=0
      sample.textContent='MEASURING...'
      function step(t){
        if(document.hidden){sample.textContent='TEST PAUSED\nTRY AGAIN';return}
        if(first===undefined)first=t
        else frames++
        if(t-first<2000)raf=requestAnimationFrame(step)
        else sample.textContent='BROWSER FRAME RATE\n'+(1000*frames/(t-first)).toFixed(1)+' FPS\n'+frames+' FRAMES'
      }
      raf=requestAnimationFrame(step)
    }
    button('Run again',measure)
    measure()
  }
  if(kind==='type')sample.textContent='ABCDEFGHIJKLM\nNOPQRSTUVWXYZ\n0123456789\n!?<>+-*/()[]'
  if(kind==='sound'){
    sample.textContent=hasAudio()?'SELECT A SOUND':'SOUND IS MUTED'
    for(const [label,name] of [['Switch','click'],['Paper','brush'],['Page forward','next'],['Page back','return']]){
      button(label,()=>{
        if(!hasAudio()){sample.textContent='SOUND IS MUTED\nENABLE IN TEST MENU';return}
        sample.textContent=label
        dispatchEvent(new CustomEvent('stamp-sound-test',{detail:name}))
      })
    }
  }
  button('Return',()=>menu())
  select(options()[0])
}
rows.addEventListener('click',async e=>{
  const b=e.target.closest('button')
  if(!b)return
  const cmd=current=b.dataset.command
  if(cmd!=='audio')clicks()
  if(cmd==='exit'){dialog.close();return}
  if(cmd==='trail'||cmd==='swarm'){
    if(reduced.matches){menu('REDUCED MOTION');return}
    option(cmd,root.classList.contains('no-'+cmd))
  }else if(cmd==='screen'){
    try{
      if(document.fullscreenElement)await document.exitFullscreen()
      else await root.requestFullscreen()
    }catch{menu('UNAVAILABLE');return}
  }else if(cmd==='audio'){
    music.click()
  }else if(cmd==='reset'){
    for(const key of ['swarm','trail'])option(key,true)
    if(!hasAudio())music.click()
    if(document.fullscreenElement)await document.exitFullscreen().catch(()=>{})
    menu('OPTIONS RESET')
    return
  }else{check(cmd);return}
  menu()
})
function move(step){
  const list=options(),i=list.indexOf(active)
  select(list[(i+step+list.length)%list.length])
  active.scrollIntoView({block:'nearest'})
}
dialog.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return
  if(mode==='input'&&e.key!=='Escape'){
    sample.textContent='KEYBOARD\n'+(e.key===' '?'SPACE':e.key.slice(0,18))
  }
  if(e.key==='Escape'){e.preventDefault();if(mode)menu();else dialog.close();return}
  if(['ArrowUp','ArrowDown','ArrowRight','ArrowLeft','Tab'].includes(e.key)){
    e.preventDefault()
    move((e.key==='Tab'?e.shiftKey:['ArrowUp','ArrowLeft'].includes(e.key))?-1:1)
  }else if(e.key==='Home'||e.key==='End'){
    e.preventDefault()
    select(options().at(e.key==='Home'?0:-1))
  }else if(e.key==='Enter'||e.key===' '){
    e.preventDefault()
    if(!e.repeat)active?.click()
  }
})
dialog.addEventListener('pointermove',e=>{
  const b=e.target.closest('button')
  if(b&&e.pointerType==='mouse'&&b!==active)select(b)
  if(mode==='input')sample.textContent='POINTER\nX '+Math.round(e.clientX)+'  Y '+Math.round(e.clientY)
},{passive:true})
dialog.addEventListener('pointerdown',e=>{
  if(mode==='input')sample.textContent=e.pointerType+'\nBUTTON '+e.button
},{passive:true})
document.addEventListener('fullscreenchange',sync)
reduced.addEventListener('change',sync)
new MutationObserver(sync).observe(music,{attributes:true,attributeFilter:['aria-pressed']})
})()
