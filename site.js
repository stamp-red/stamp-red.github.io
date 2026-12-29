/* STAMP. The page routes and reader entry points are independent of the artwork. */
(() => {
'use strict'
const $ = id => document.getElementById(id), one = s => document.querySelector(s)
const all = s => Array.from(document.querySelectorAll(s)), root = document.documentElement
const clamp = (x,max=1) => Math.min(max, Math.max(0,x))
const svg = (id,cl='') => `<svg class="${cl}" aria-hidden="true"><use href="#i-${id}"/></svg>`
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const byId = Object.fromEntries(papers.map(p=>[p.id,p]))
const sections = ['cover','papers','philosophy','project','people'].map($)
const pref = matchMedia('(prefers-reduced-motion: reduce)')
let moving=!pref.matches, detail=null,folio=-1
const search=$('search'),note=$('note')
pref.addEventListener('change',()=>{moving=!pref.matches})

// Keep the formal titles and the full examples in the research catalogue.
const samples=[
  'Two logs count one mark each. Only one loses its mark when the oldest entry drops out.',
  'Delete one letter from AAC and ABC to get AC. Which A did you keep?',
  'A link expires on day 90. How many saved copies remain?',
  'Two rules agree on five sites. Only one grants access to a sixth.',
  'Separate totals hide which ratings changed together.',
  'Two headings look random on their own. Together, they reveal a pattern.'
]
const mast=$('mast')
const menu=$('menu'),trigger=$('menu-trigger'),links=$('menu-links')
const options=all('#menu-links a')
let opened=false,split=null
links.inert=true
// The four liquid reflections and their faces share a single playhead.
// Change direction at the current frame, including during a second reversal.
function settled(){
  if(split)for(const a of split)a.onfinish=null
  split=null
  menu.classList.remove('flowing')
}
function flow(next){
  if(!moving||document.hidden||!menu.getAnimations){settled();return}
  const fresh=!split
  if(fresh){
    menu.classList.add('flowing')
    split=menu.getAnimations({subtree:true}).filter(a=>
      a.animationName && a.effect.target!==trigger.firstElementChild)
    if(!split.length){settled();return}
  }
  const clock=split[0],end=clock.effect.getTiming().duration
  const position=fresh?(next?0:end):clock.currentTime
  if(next?position>=end:position<=0){settled();return}
  for(const a of split){
    a.currentTime=position
    a.playbackRate=next?1:-1.48
    a.play()
  }
  clock.onfinish=()=>{
    if(split?.[0]===clock&&clock.playState==='finished'&&opened===next)settled()
  }
}
pref.addEventListener('change',settled)
function showMenu(next,returnFocus=false){
  if(opened===next)return
  opened=next
  menu.classList.toggle('unfurl',next)
  trigger.setAttribute('aria-expanded',String(next))
  trigger.firstElementChild.textContent=next?'Done':'Menu'
  links.inert=!next
  flow(next)
  if(returnFocus)trigger.focus({preventScroll:true})
}
trigger.onclick=()=>showMenu(!opened)
menu.addEventListener('keydown',e=>{
  const index=options.indexOf(document.activeElement)
  if(e.key==='Escape'&&opened){
    e.preventDefault()
    e.stopPropagation()
    showMenu(false,true)
  }else if(['ArrowDown','ArrowUp','ArrowRight','ArrowLeft'].includes(e.key)){
    e.preventDefault()
    e.stopPropagation()
    const step=['ArrowDown','ArrowRight'].includes(e.key)?1:-1
    showMenu(true)
    options[(index<0?(step>0?0:2):(index+step+3)%3)].focus({preventScroll:true})
  }
})
addEventListener('pointerdown',e=>{if(opened&&!menu.contains(e.target))showMenu(false)},{passive:true})
menu.addEventListener('focusout',e=>{if(!menu.contains(e.relatedTarget))showMenu(false)})
addEventListener('scroll',()=>{if(opened)showMenu(false)},{passive:true})
document.addEventListener('visibilitychange',()=>{if(document.hidden){showMenu(false);settled()}})

// At the center of the eclipse, hide the mast. The top edge,
// a tap on the scene, or keyboard focus brings back the global controls.
let controlsTimer
function revealControls(e){
  if(!document.body.classList.contains('eclipse-only'))return
  if(e.type==='pointermove'&&(e.pointerType!=='mouse'||e.clientY>mast.offsetHeight+16))return
  mast.classList.add('requested')
  clearTimeout(controlsTimer)
  controlsTimer=setTimeout(()=>mast.classList.remove('requested'),2200)
}
for(const type of ['pointermove','pointerdown'])addEventListener(type,revealControls,{passive:true})
let current=null
function active(){
  mast.classList.toggle('ground',!!detail||folio>=0||scrollY>24)
  let here=folio>=0?'research':detail?'papers':sections.filter(el=>el.getBoundingClientRect().top<innerHeight*.47).at(-1)?.id
  if(scrollY+innerHeight>=root.scrollHeight-2&&!detail&&folio<0)here='people'
  const alone=here==='philosophy'&&Math.abs($('philosophy').getBoundingClientRect().top)<=innerHeight*.24
  document.body.classList.toggle('eclipse-only',alone)
  if(!alone)mast.classList.remove('requested')
  if(current===here)return
  current=here
  for(const a of all('#sections a')){
    if(a.hash==='#'+here||(here==='philosophy'&&a.hash==='#papers'))a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  }
}
addEventListener('scroll',active,{passive:true})
addEventListener('resize',active)
// One stable selection. A passing pointer only tilts the cover.
const volumes=all('.spine')
let lastTap=null, revealTimer
$('contents').setAttribute('role','tablist')
function choose(p){
  for(const el of volumes){
    const on=el.dataset.paper===p.id
    el.setAttribute('aria-selected',on)
    el.tabIndex=on?0:-1
  }
  const panel=$('selection')
  panel.setAttribute('aria-labelledby','vol-'+p.id)
  panel.innerHTML=`<div class="blurb" aria-live="polite"><h3>${esc(p.title)}</h3></div>
    <div class="pair">${ref(p,null,false,'Read paper '+svg('arrow'),'primary','Read Paper '+p.id)}
      <a class="proofs text-link" href="#paper/${p.id}">Proofs ${svg('arrow')}</a></div>`
  if(moving&&!$('home').hidden)one('.blurb').animate([{opacity:.3,transform:'translateY(5px)'},{}],{duration:290})
}
for(const [i,el] of volumes.entries()){
  const p=byId[el.dataset.paper]
  el.setAttribute('role','tab')
  el.setAttribute('aria-controls','selection')
  el.href=asset(p.pdf)
  const openVolume=()=>{
    lastTap=null
    if(folio<0)navigate('#research/'+p.id)
  }
  let device
  el.addEventListener('pointerdown',e=>{device=e.pointerType})
  el.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
    e.preventDefault()
    const touch=(e.pointerType||device)==='touch',now=performance.now()
    if(touch&&lastTap?.el===el&&now-lastTap.t<400&&Math.hypot(e.clientX-lastTap.x,e.clientY-lastTap.y)<28){
      openVolume()
      return
    }
    lastTap=touch?{el,t:now,x:e.clientX,y:e.clientY}:null
    choose(p)
    // Leave the cover beneath the pointer until the second press can land.
    const y=scrollY
    clearTimeout(revealTimer)
    revealTimer=setTimeout(()=>{
      if(scrollY!==y||$('home').hidden||el.tabIndex!==0)return
      const end=one('#selection .pair').getBoundingClientRect().bottom
      const top=el.getBoundingClientRect().top-mast.offsetHeight-14
      if(end>innerHeight-14&&top>0)travelTo(y+Math.min(top,end-innerHeight+24),moving)
    },440)
  })
  el.addEventListener('dblclick',e=>{
    if(e.button||e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return
    e.preventDefault()
    openVolume()
  })
  el.onkeydown=e=>{
    if(e.key==='Enter'&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){e.preventDefault();openVolume();return}
    if(e.key===' '){e.preventDefault();choose(p);return}
    const col=matchMedia('(max-width:760px),(max-width:1050px) and (orientation:portrait)').matches?3:6
    const k={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:5,...(col===3?{ArrowDown:i+col,ArrowUp:i-col}:{})}[e.key]
    if(k==null)return
    e.preventDefault()
    const j=(k+6)%6
    volumes[j].focus();choose(papers[j])
  }
}
choose(papers[0])
// Keep the films alive only in view. Reduced motion uses the still exposures.
for(const film of all('video[data-scene]')){
  let visible=false
  film.muted=true
  function sync(){
    if(!moving||!visible||document.hidden||one('dialog[open]')){
      film.pause()
      if(!moving&&film.hasAttribute('src')){film.removeAttribute('src');film.load()}
      return
    }
    if(!film.hasAttribute('src'))film.src=asset(film.dataset.scene)
    if(film.paused)film.play().catch(()=>{})
  }
  new IntersectionObserver(entries=>{
    const entry=entries.at(-1)
    if(!entry.isIntersecting)visible=false
    else visible=entry.intersectionRatio>=.22
    sync()
  },{threshold:[0,.22]}).observe(film)
  pref.addEventListener('change',sync)
  document.addEventListener('visibilitychange',sync)
  new MutationObserver(sync).observe(document.body,{subtree:true,attributeFilter:['open']})
}

const normalize = value=>value.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}.]+/gu,' ').trim()
function tokens(value){
  const q={paper:'',chapter:'',number:'',words:[],active:!!value.trim()}
  const text=normalize(value)
    .replace(/\bpaper\s+(vi|iv|iii|ii|v|i|[1-6])\b(?!\.\d)/,(_,id)=>{
      q.paper=Number(id)?papers[Number(id)-1].id:id.toUpperCase();return ' '
    })
    .replace(/\bchapter\s+(\d+)\b/,(_,n)=>{q.chapter=n;return ' '})
    .replace(/\b(\d+\.\d+)\b/,(_,n)=>{q.number=n;return ' '})
  q.words=text.split(/\s+/).filter(Boolean)
  return q
}
function matches(str,q,p,r){
  return (!q.paper||q.paper===p.id)&&(!q.chapter||r?.number.split('.')[0]===q.chapter)&&
    (!q.number||r?.number===q.number)&&q.words.every(word=>str.includes(word))
}
function url(p,r,audit){return asset(audit?p.audit:p.pdf)+'#page='+(r?(audit?r.audit:r.page):1)}
function ref(p,r,audit,label,cls='',description=''){
  return `<a class="${cls}" href="${url(p,r,audit)}" data-read="${p.id}" data-no="${r?.number||''}" data-audit="${audit?'1':'0'}" ${description?'aria-label="'+esc(description)+'"':''}>${label}</a>`
}
function record(p,r,global=false){
  const label=`${global?'Paper '+p.id+' · ':''}${r.kind} ${r.number}`
  const doc=ref(p,r,false,`<span>${label} · p. ${r.printed}</span>${esc(r.title)}`,'record')
  const audit=ref(p,r,true,`Audit ${svg('out')}`,'audit','View audit for '+label+' on page '+r.audit)
  return `<div class="result">${doc}${audit}</div>`
}
const flat=papers.flatMap(p=>p.results.map(r=>({p,r,text:normalize(['Paper',p.id,p.topic,r.kind,r.number,r.title,r.chapter].join(' '))})))
const count=(n,s)=>n+' '+s+(n===1?'':'s')
const empty=`<p class="empty">No matches. Try a shorter title or a result number. <button class="clear">Clear search</button></p>`
function searchAll(){
  const words=tokens($('q').value)
  const titles=papers.filter(p=>matches(normalize('Paper '+p.id+' '+p.title+' '+p.topic),words,p))
  const rows=words.active?flat.filter(x=>matches(x.text,words,x.p,x.r)):[]
  one('.search-info').textContent=words.active?count(titles.length,'paper')+' · '+count(rows.length,'result'):'6 papers · 373 indexed results'
  if(!titles.length&&rows.length){
    const found=new Set(rows.map(x=>x.p.id))
    one('.search-info').textContent=count(rows.length,'result')+' in '+(found.size===1?'Paper '+[...found][0]:count(found.size,'paper'))
  }
  const titleLinks=titles.map(p=>`<a class="match-title" href="#paper/${p.id}"><span><small>Paper ${p.id} · ${p.topic}</small>${esc(p.title)}</span>${svg('arrow')}</a>`).join('')
  one('.matches').innerHTML=(titleLinks+rows.map(({p,r})=>record(p,r,true)).join(''))||empty
  one('.matches').scrollTop=0
}
function showSearch(){
  showMenu(false,opened)
  interrupt()
  if(!search.open)search.showModal()
  $('q').focus();$('q').select();searchAll()
}
$('q').oninput=searchAll
$('q').onkeydown=e=>{
  if(e.key==='Escape'){e.preventDefault();search.close();return}
  if(e.key==='Enter'||e.key==='ArrowDown'){
    const first=one('.matches a')
    if(first){e.preventDefault();e.key==='Enter'?first.click():first.focus()}
  }
}
function list(){
  const p=detail, words=tokens($('local-query').value)
  const rows=flat.filter(x=>x.p===p&&matches(x.text,words,x.p,x.r))
  const groups=new Map()
  for(const {r} of rows){
    const n=r.number.split('.')[0]
    if(!groups.has(n))groups.set(n,{name:r.chapter,items:[]})
    groups.get(n).items.push(r)
  }
  const html=[...groups].map(([n,c])=>`<details class="chapter" ${words.active?'open':''}>
    <summary><span>${n.padStart(2,'0')}</span>${esc(c.name)}</summary>
    ${c.items.map(r=>record(p,r)).join('')}</details>`).join('')
  $('results').innerHTML=html||empty
  $('total').textContent=count(rows.length,'result')+'.'
  if(!one('#paper [data-selected]'))selectProof(one('#results summary, #results button'))
}
function selectProof(row,focus=false){
  if(!row)return
  one('#paper [data-selected]')?.removeAttribute('data-selected')
  row.setAttribute('data-selected','')
  if(focus){
    row.focus({preventScroll:true})
    row.scrollIntoView({block:'nearest'})
  }
}
const proofRows='summary,a,button,input'
$('paper').addEventListener('focusin',e=>{if(e.target.matches(proofRows))selectProof(e.target)})
function proofKeys(e){
  if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||opened||one('dialog[open]'))return
  const key=e.key, input=$('local-query'), row=one('#paper [data-selected]')
  const chapter=row?.closest('details[open]')
  if(e.target===input){
    if(key==='Enter'){
      e.preventDefault()
      const first=one('#results .record')
      if(first){first.closest('details').open=true;selectProof(first,true);first.click()}
      return
    }
    if(!['ArrowDown','ArrowUp','Escape'].includes(key))return
  }
  if(key==='Escape'){
    e.preventDefault()
    if(chapter){
      chapter.open=false
      selectProof(chapter.querySelector('summary'),true)
    }else if(input.value){
      input.value='';input.oninput();selectProof(input,true)
    }else if(e.target===input)selectProof(one('#results summary'),true)
    else navigate('#papers')
  }else if(['ArrowDown','ArrowUp','Home','End'].includes(key)){
    e.preventDefault()
    const items=Array.from($('paper').querySelectorAll(proofRows)).filter(el=>!el.matches('details:not([open]) a'))
    const i=items.indexOf(row)+(key==='ArrowUp'?-1:1)
    selectProof(items[key==='Home'?0:key==='End'?items.length-1:(i+items.length)%items.length],true)
  }else if(key==='Enter'&&row&&e.target!==row){
    e.preventDefault()
    selectProof(row,true)
    if(row!==input)row.click()
  }
}
function paperView(p){
  choose(p)
  const next=papers[(papers.indexOf(p)+1)%papers.length]
  const h=p.results.find(r=>r.number===p.highlight)
  const paper=$('paper')
  paper.innerHTML=`<h1 title="${esc(p.title)}&#10;${esc(samples[papers.indexOf(p)])}">Proof index &nbsp; <span>Paper ${p.id} &nbsp; ${esc(p.topic)}</span></h1>
    <label class="proof-filter">Find <input type="search" id="local-query" placeholder="Title or number" aria-label="Filter this paper by chapter, number or title"></label>
    <section id="results" aria-label="Index of results"></section>
    <nav aria-label="Paper navigation">
      ${ref(p,null,false,'Read paper','','Read paper '+p.id+' — '+p.title)}
      ${ref(p,null,true,'Full audit').replace('<a ','<a id="full-audit" ')}
      ${ref(p,h,false,'Featured '+h.kind+' '+h.number,'figure-link')}
      <a href="#paper/${next.id}">Next paper &nbsp; ${next.id}</a>
      <a href="#papers">All papers</a>
    </nav>
    <div class="proof-count"><span>AI-assisted draft</span><span id="total" role="status"></span></div>
    <div class="proof-hint">Select with arrow keys<br>Press enter to open</div>
    <div class="proof-hint touch">Tap a chapter to expand<br>Tap a result to read</div>`
  list()
  $('local-query').oninput=()=>{list();remember()}
  paper.onpointermove=e=>{
    const row=e.target.closest(proofRows)
    if(row&&!row.hasAttribute('data-selected')&&e.pointerType==='mouse'&&document.activeElement!==$('local-query'))selectProof(row)
  }
  paper.onclick=e=>selectProof(e.target.closest(proofRows))
  paper.onkeydown=proofKeys
}
function showNote(title,html){
  interrupt()
  $('note-title').textContent=title;$('note-copy').innerHTML=html
  note.showModal();note.scrollTop=0
}
$('credits').onclick=()=>showNote('Credits',`<p>STAMP by Mani Marami Milani and PingPlus.</p>
<p>Moth — <a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:Satin_White_Moth_%28Palpita_flegia%29_%2823380162336%29.jpg">Christopher Johnson</a>, Insects Unlocked, UT Austin (CC0).</p>
<p>Owl — <a href="https://commons.wikimedia.org/wiki/File:Tyto_alba_close_up.jpg">Stevie B</a>, cropped and printed in monochrome. <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>.</p>
<p>Raven — <a href="https://commons.wikimedia.org/wiki/File:Ravaged_Raven_in_Flight.jpg">Jessie Eastland</a>. Original and adapted negative under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>
<p>Public domain — <a href="https://commons.wikimedia.org/wiki/File:1919_eclipse_positive.jpg">Sobral eclipse</a> and Michelangelo’s <a href="https://commons.wikimedia.org/wiki/File:Michelangelo_-_Creation_of_Adam_%28cropped%29.jpg">Creation of Adam</a>.</p>
<p>Sound — <em>Afterimage</em> and <em>Cistern</em>, original music and cave ambience made with Sound. Paper and switch sounds edited from original Sound recordings.</p>
<p>Latin Modern Roman, Unscii 8 Thin, Instrument Serif, DM Sans, DM Mono and Mozilla PDF.js.</p>`)
for(const dlg of [note,search]){
  dlg.querySelector('.exit').onclick=()=>dlg.close()
  dlg.onclick=e=>{
    if(e.target!==dlg)return
    const box=dlg.getBoundingClientRect()
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dlg.close()
  }

}


// Hash routes work on Pages, on a subpath and in the single-file proof.
if('scrollRestoration' in history)history.scrollRestoration='manual'
const startTitle='STAMP — Mathematics and security'
// A new wheel, touch, pointer, or scrolling key takes priority over anchor travel.
let travelFrame=0
function interrupt(){
  clearTimeout(revealTimer)
  removeEventListener('wheel',interrupt)
  cancelAnimationFrame(travelFrame)
  travelFrame=0
}
for(const type of ['pointerdown','touchstart','resize'])addEventListener(type,interrupt,{passive:true})
addEventListener('keydown',e=>{
  if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(e.key))interrupt()
})
function travelTo(y,smooth){
  interrupt()
  const from=scrollY, delta=clamp(y,root.scrollHeight-innerHeight)-from
  if(!smooth||Math.abs(delta)<5){scrollTo(0,from+delta);return}
  // Interpolate explicit section links only. Wheel and touch always travel natively.
  const duration=Math.min(1220,395+Math.sqrt(Math.abs(delta))*13), start=performance.now()
  // During this short trip the event must arrive before native wheel scrolling.
  // Its default action is never cancelled.
  addEventListener('wheel',interrupt,{passive:false})
  let last=from
  const move=t=>{
    if(Math.abs(scrollY-last)>2){interrupt();return}
    const p=clamp((t-start)/duration)
    const ease=p*p*p*(10+p*(-15+6*p))
    last=from+delta*ease
    scrollTo(0,last)
    if(p<1&&moving)travelFrame=requestAnimationFrame(move)
    else interrupt()
  }
  travelFrame=requestAnimationFrame(move)
}
function route(hash,animate=false,restore=false){
  lastTap=null
  showMenu(false)
  interrupt()
  const last=folio, previous=detail
  folio=hash==='#research'?0:papers.findIndex(x=>hash==='#research/'+x.id)+1||-1
  const inBook=folio>=0, turning=inBook&&last>=0
  $('research').hidden=!inBook
  document.body.classList.toggle('reading',inBook)
  const p=papers.find(x=>hash==='#paper/'+x.id)||null
  for(const d of all('dialog[open]').reverse())d.close()
  detail=p
  $('home').hidden=!!p||inBook
  $('paper').hidden=!p
  document.body.classList.toggle('detail',!!p)
  const sectionEl=sections.find(s=>'#'+s.id===hash)||$('cover')
  if(p){
    if(last>=0)window.book.close()
    if(previous!==p)paperView(p)
    if(restore&&history.state?.query){$('local-query').value=history.state.query;list()}
    document.title=p.title+' — STAMP'
  }else{
    if(inBook){
      if(turning&&folio!==last)dispatchEvent(new CustomEvent('stamp-turn',{detail:folio>last?'next':'return'}))
      window.book.open(folio,last,moving&&turning,navigate,ref,svg)
      document.title=(folio?papers[folio-1].topic+' — ':'')+'Our research — STAMP'
    }else{window.book.close();document.title=startTitle}
    $('paper').replaceChildren()
  }
  const el=inBook?$('research'):p?$('paper'):sectionEl
  el.tabIndex=-1;el.focus({preventScroll:true})
  const dest=(restore&&Number.isFinite(history.state?.y))?history.state.y:((p||inBook)?0:sectionEl.offsetTop-(sectionEl.id!=="papers"&&sectionEl.offsetHeight<innerHeight?Math.min($('mast').offsetHeight,(innerHeight-sectionEl.offsetHeight)/2):0))
  travelTo(dest,animate&&moving&&!p&&!previous&&!inBook&&last<0)
  if(moving&&!turning&&(p!==previous||last!==folio)&&(previous||animate||p||inBook)){
    el.animate([{opacity:.16,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:390,easing:'cubic-bezier(.22,.75,.2,1)'})
  }
  active()
}
function remember(){
  history.replaceState({y:scrollY,query:$('local-query')?.value||''},'')
}
function navigate(hash){
  if(hash!==location.hash){
    remember()
    const enter=hash==='#research'||hash.startsWith('#research/')
    const file=window.STAMP_PORTABLE||location.protocol==='file:'?'':enter?'research.html':location.pathname.endsWith('/research.html')?'./':''
    history.pushState({},'',file+hash)
  }
  route(hash,true,false)
}
const here=()=>location.hash||(!window.STAMP_PORTABLE&&location.pathname.endsWith('/research.html')?'#research':'')
addEventListener('popstate',()=>route(here(),false,true))
document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return
  const anchor=e.target.closest('a')
  if(e.target.closest('.clear')){
    const input=search.open?$('q'):$('local-query')
    input.value='';input.oninput();input.focus()
  }
  if(!anchor)return
  if(anchor.dataset.read){
    if(location.protocol==='file:'&&!window.STAMP_PORTABLE)return
    e.preventDefault()
    const p=byId[anchor.dataset.read],result=p.results.find(r=>r.number===anchor.dataset.no)||null
    window.openReader({paper:p,result,audit:anchor.dataset.audit==='1'})
  }else if(anchor.getAttribute('href')?.startsWith('#')){
    e.preventDefault();navigate(anchor.hash)
  }
})
document.addEventListener('keydown',e=>{
  if(e.defaultPrevented)return
  if(one('dialog[open]')||e.target.matches('input,textarea,select,[contenteditable]'))return
  if((e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey)||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')){
    e.preventDefault();showSearch()
  }
})
active()
// A cold visit starts before the skip link. Only a deep link needs focus.
if(here())route(here())
})()
