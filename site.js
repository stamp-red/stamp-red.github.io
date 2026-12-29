/* STAMP. The page and its links work on an ordinary static server.
   Scroll belongs to the browser. Only the plates and the ruler follow it. */
(() => {
'use strict'
const $ = id => document.getElementById(id), one = s => document.querySelector(s)
const all = s => Array.from(document.querySelectorAll(s)), root = document.documentElement
const clamp = (x,max=1) => Math.min(max, Math.max(0,x))
const svg = (id,cl='') => `<svg class="${cl}" aria-hidden="true"><use href="#i-${id}"/></svg>`
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const get = name => {try{return localStorage.getItem('stamp.'+name)}catch{return null}}
const save = (name,value) => {try{localStorage.setItem('stamp.'+name,value)}catch{}}
const byId = Object.fromEntries(papers.map(p=>[p.id,p]))
const sectionNames = ['Cover','Papers','Philosophy','MAPP','People']
const sections = ['cover','papers','philosophy','project','people'].map($)
const pref = matchMedia('(prefers-reduced-motion: reduce)')
const fine = matchMedia('(hover:hover) and (pointer:fine)')
let moving = !pref.matches && get('motion')!=='off'
let detail=null, scrolling=0, frame=0, pendingVideo=false, activeSection=-1, lastFrame=0
let hover=null, savedTheme
const videos=all('video[data-loop]'), motionButtons=all('[data-motion]')
const search=$('search'), note=$('note'), menu=$('menu')
const rail=one('.rail'), hero=one('.hand-scene video'), orbit=one('.orbit video')
const volume=one('.volume'), choices=all('.spine')
let target=0, position=0, pointer=-1, revealDelay=0
function syncTheme(){
  const paper=root.dataset.theme==='paper'
  const text=paper?'Use dark theme':'Use light theme'
  $('theme').title=text
  $('theme').setAttribute('aria-label',text)
  $('theme').innerHTML=svg(paper?'moon':'sun')
  one('meta[name="theme-color"]').content=paper?'#f5f2ea':'#030303'
}
$('theme').onclick=()=>{
  clearTimeout(savedTheme)
  const toggle=()=>{
    if(moving&&!document.startViewTransition)root.classList.add('colour-change')
  root.dataset.theme=root.dataset.theme==='paper'?'ink':'paper'
  syncTheme()
  save('theme',root.dataset.theme)
  }
  if(moving&&document.startViewTransition)document.startViewTransition(toggle)
  else toggle()
  savedTheme=setTimeout(()=>root.classList.remove('colour-change'),400)
  request()
}
function closeMenu(){
  root.classList.remove('menu-open')
  menu.setAttribute('aria-expanded','false')
  menu.setAttribute('aria-label','Open menu')
  menu.innerHTML=svg('menu')
}
menu.onclick=()=>{
  if(root.classList.contains('menu-open'))return closeMenu()
  root.classList.add('menu-open')
  menu.setAttribute('aria-expanded','true')
  menu.setAttribute('aria-label','Close menu')
  menu.innerHTML=svg('x')
  one('#sections a').focus({preventScroll:true})
}
document.addEventListener('pointerdown',event=>{if(root.classList.contains('menu-open')&&!event.target.closest('#mast'))closeMenu()})
$('mast').addEventListener('focusout',event=>{
  if(root.classList.contains('menu-open')&&event.relatedTarget&&!$('mast').contains(event.relatedTarget))closeMenu()
})
function syncVideo(){
  pendingVideo=false
  const blocked=!moving||detail||document.hidden||one('dialog[open]')
  for(const v of videos){
    const play=!blocked&&v.dataset.inview==='yes'&&!(v.parentNode===volume&&hover)
    if(!play){
      v.pause()
      if(!moving&&v.hasAttribute('src')){v.removeAttribute('src');v.load()}
    }else{
      if(!v.hasAttribute('src')){v.muted=true;v.src=asset(v.dataset.loop)}
      if(v.paused)v.play().catch(()=>{ /* Poster stays visible on restricted playback. */ })
    }
  }
}
function videoSoon(){
  if(!pendingVideo){pendingVideo=true;requestAnimationFrame(syncVideo)}
}
const observer=new IntersectionObserver(entries=>{
  for(const item of entries)item.target.dataset.inview=item.isIntersecting?'yes':'no'
  videoSoon()
})
videos.forEach(v=>observer.observe(v))
document.addEventListener('visibilitychange',syncVideo)
new MutationObserver(videoSoon).observe(document.body,{subtree:true,attributeFilter:['open']})
function motion(){
  root.toggleAttribute('data-still',!moving);root.toggleAttribute('data-allow',moving)
  for(const b of motionButtons){
    b.title=moving?'Pause motion':'Play motion'
    b.setAttribute('aria-label',b.title)
    b.innerHTML=svg(moving?'pause':'play')+'<span>'+(moving?'Pause motion':'Play motion')+'</span>'
  }
  syncVideo()
  request()
}
for(const b of motionButtons)b.onclick=()=>{moving=!moving;save('motion',moving?'on':'off');motion()}
pref.addEventListener('change',()=>{moving=!pref.matches&&get('motion')!=='off';motion()})

// The ruler is indexed by actual landmarks, with six interpolated ticks per interval.
const ticks=[], stops=[]
for(let n=0;n<=28;n++){
  const mark=document.createElement('span')
  mark.className='mark'+(n%7===0?' major':'')
  mark.setAttribute('aria-hidden','true')
  mark.style.top=(n/28*100)+'%'
  rail.append(mark); ticks.push(mark)
  if(n%7===0){
    const link=document.createElement('a')
    link.href='#'+sections[n/7].id
    link.style.top=mark.style.top
    link.innerHTML=`<span>${sectionNames[n/7]}</span>`
    rail.append(link);stops.push(link)
  }
}
rail.onpointermove=e=>{const r=rail.getBoundingClientRect();pointer=clamp((e.clientY-r.top)/r.height)*28;request()}
rail.onpointerleave=()=>{pointer=-1;request()}
const links=all('#sections a')
function section(index){
  if(index===activeSection)return
  activeSection=index
  links.forEach((a,i)=>{if(i+1===index)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
  stops.forEach((a,i)=>{if(i===index)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
function request(){if(!frame)frame=requestAnimationFrame(draw)}
function draw(t){
  frame=0
  const dt=Math.min(96,t-lastFrame);lastFrame=t
  root.classList.toggle('scrolled',scrollY>38||!!detail)
  if(detail){
    section(1)
    const summary=one('.abstract')
    if(summary){
      const top=Math.min($('mast').offsetHeight+22,innerHeight-summary.offsetHeight-27)
      summary.style.setProperty('--stick',top+'px')
    }
    return
  }
  const h=$('mast').offsetHeight
  // Keep the printed sheet still. Lift only the book and eclipse as their sections approach.
  const rect=volume.getBoundingClientRect()
  const enter=clamp((innerHeight-rect.top)/Math.max(1,innerHeight*.46))
  volume.querySelector('video').style.transform=moving?'scale('+(1.0+0.075*(1-enter)**2).toFixed(4)+')':'none'
  const maxScroll=Math.max(1,root.scrollHeight-innerHeight)
  const anchors=sections.map(s=>clamp(s.offsetTop-h,maxScroll))
  let n=0
  while(n<4&&scrollY+3>=anchors[n+1])n++
  const local=n===4?0:clamp((scrollY-anchors[n])/Math.max(1,anchors[n+1]-anchors[n]))
  section(n<4&&local>.80?n+1:n)
  target=(n+local)*7
  position=moving?position+(target-position)*(1-Math.exp(-dt/90)):target
  if(Math.abs(position-target)>.012)request();else position=target
  if(innerWidth>820){
    ticks.forEach((tick,i)=>{
      const active=Math.exp(-((i-position)**2)*.72)
      const pointed=pointer<0?0:Math.exp(-((i-pointer)**2)*.38)
      const base=i%7===0?14:6
      const width=base+Math.max((25-base)*active,(32-base)*pointed)
      tick.style.transform='scaleX('+(width/48).toFixed(3)+')'
      tick.style.opacity=Math.min(1,(i%7===0?.52:.23)+.69*active+.56*pointed).toFixed(3)
    })
  }
  const amount=clamp(scrollY/Math.max(1,$('cover').offsetHeight))
  const travel=moving&&root.dataset.theme!=='paper'?amount:0
  hero.style.transform=`translateY(${(travel*14).toFixed(2)}%) scale(${1+travel*.06})`
  hero.style.opacity=1-travel*.8
  const r=orbit.parentNode.getBoundingClientRect()
  const offset=clamp((innerHeight-r.top)/(innerHeight+r.height))
  orbit.style.transform=moving?'scale('+(1+.105*Math.sin(offset*Math.PI)).toFixed(4)+')':'none'
}
addEventListener('resize',()=>{if(innerWidth>820)closeMenu();request()})
addEventListener('scroll',()=>{
  request()
  clearTimeout(scrolling)
  if(hover)preview(null)
  scrolling=setTimeout(()=>{scrolling=0;rested()},180)
},{passive:true})
document.fonts.ready.then(request)

// Use the book as a resting image. Show a paper's own study after a settled hover.
function preview(id){
  if(hover===id)return
  hover=id
  volume.classList.toggle('preview',!!id)
  all('.studies img').forEach(img=>img.classList.toggle('active',img.dataset.plate===id))
  videoSoon()
}
function rested(){
  clearTimeout(revealDelay)
  if(scrolling||detail||one('dialog[open]'))return
  const chosen=choices.find(a=>a.matches(':focus-visible'))||(fine.matches&&choices.find(a=>a.matches(':hover')))
  preview(chosen?chosen.dataset.paper:null)
}
for(const link of choices){
  const id=link.dataset.paper
  link.href='#paper/'+id
  const image=new Image()
  image.alt='';image.dataset.plate=id;image.src=asset('art/'+id+'.webp')
  one('.studies').append(image)
  link.onpointerenter=()=>{clearTimeout(revealDelay);revealDelay=setTimeout(rested,moving?115:0)}
  link.onpointerleave=()=>{clearTimeout(revealDelay);revealDelay=setTimeout(rested,80)}
  link.onfocus=rested;link.onblur=()=>setTimeout(rested,0)
}

// One small counterexample, where adding an identical record changes one count.
let shifted=false
$('advance').onclick=()=>{
  shifted=!shifted
  one('.demonstration').classList.toggle('shift',shifted)
  $('count-a').textContent=shifted?'0':'1'
  $('conclusion').textContent=shifted?'A loses its mark. B keeps its mark. Yesterday’s count can’t tell us which happens.':'A has the oldest mark. B has the newest. The counts agree.'
  $('advance').innerHTML=shifted?'Reset example '+svg('rewind'):'Add an entry '+svg('arrow')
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
  const audit=ref(p,r,true,`<span>p. ${r.audit}</span>Audit ↗`,'audit','View audit for '+label+' on page '+r.audit)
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
  interrupt()
  closeMenu()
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
for(const b of all('[data-find]'))b.onclick=showSearch
function list(){
  const p=detail, words=tokens($('local-query').value)
  const rows=flat.filter(x=>x.p===p&&matches(x.text,words,x.p,x.r))
  let ch='',html=''
  for(const {r} of rows){
    if(ch!==r.chapter){ch=r.chapter;html+=`<h3 class="chapter-name">${r.number.split('.')[0]}. ${esc(ch)}</h3>`}
    html+=record(p,r)
  }
  $('results').innerHTML=html||empty
  $('total').textContent=count(rows.length,'result')
}
function paperView(p){
  const next=papers[(papers.indexOf(p)+1)%papers.length]
  const h=p.results.find(r=>r.number===p.highlight)
  $('paper').innerHTML=`<nav class="book-nav" aria-label="Paper navigation">
  <a href="#papers">${svg('arrow','west')} All papers</a><a href="#paper/${next.id}">Paper ${next.id} ${svg('arrow')}</a></nav>
  <div class="paper-grid">
    <article class="abstract">
      <img class="paper-art" alt="" src="${asset('art/'+p.id+'.webp')}">
      <p class="eyebrow">Paper ${p.id} · ${p.topic}</p>
      <h1>${esc(p.title)}</h1>
      <p class="example">${esc(p.example)}</p>
      <div class="pair">${ref(p,null,false,'Read paper '+svg('arrow'),'primary')}${ref(p,null,true,'Proof audit','primary outline')}</div>
      <p class="caveat">${p.pages} pages · ${p.auditPages} audit pages · Private review edition</p>
      <div class="figure-link"><p class="eyebrow">Start with ${h.kind} ${h.number}</p>
        ${ref(p,h,false,esc(h.title)+' '+svg('arrow'))}</div>
    </article>
    <section class="catalogue" aria-label="Index of results">
      <div class="subhead">
        <div><h2>Result index</h2><small id="total" role="status"></small></div>
        <div class="query-box">${svg('search')}<input type="search" id="local-query" placeholder="Filter this paper" aria-label="Filter this paper by chapter, number or title"></div>
      </div>
      <div id="results"></div>
      <a class="under book-end" href="#paper/${next.id}">Next · ${next.topic} ${svg('arrow')}</a>
    </section>
  </div>`
  list()
  $('local-query').oninput=()=>{
    const bar=one('.subhead')
    const y=one('.catalogue').getBoundingClientRect().top+scrollY-$('mast').offsetHeight
    if(bar.getBoundingClientRect().top<=$('mast').offsetHeight+1)scrollTo(0,y)
    list()
    // Browser Back can leave this paper without going through navigate().
    remember()
  }
  $('local-query').onkeydown=e=>{if(e.key==='Enter')one('#results .record')?.click()}
}
function showNote(title,html){
  interrupt()
  $('note-title').textContent=title;$('note-copy').innerHTML=html
  note.showModal();note.scrollTop=0
}
$('about-project').onclick=()=>showNote('From paper to project',
  '<p>Before we compare two tools, we need to decide what counts as the same evidence. Each paper gives us a question to put to MAPP.</p><ul>'+
  papers.map(p=>`<li><a href="#paper/${p.id}"><span>${p.id} · ${p.topic}</span>${esc(p.question)}</a></li>`).join('')+'</ul>')
$('credits').onclick=()=>showNote('Credits',`<p>STAMP is a project by Mani Marami Milani and PingPlus. The research collection is the private review edition of 28 December 2026. The six papers and their internal audits are AI-assisted drafts.</p>
 <p>The hand studies are drawn from <a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:Michelangelo_-_Creation_of_Adam_%28cropped%29.jpg">Michelangelo’s Creation of Adam</a>. The wing textures are from Christopher Johnson’s <a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:Satin_White_Moth_%28Palpita_flegia%29_%2823380162336%29.jpg">Satin White Moth</a> for Insects Unlocked, University of Texas at Austin (CC0). MAPP uses a <a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:1919_eclipse_positive.jpg">1919 eclipse photograph</a> from Sobral. The moving book carries details from the manuscripts.</p>
 <p>Type is set in Cormorant Garamond, DM Sans and DM Mono. The reader uses Mozilla PDF.js. Interaction references come from <a href="https://manimarami.com/" target="_blank" rel="noopener">Mani’s portfolio</a>.</p>`)
for(const dlg of [note,search]){
  dlg.querySelector('.exit').onclick=()=>dlg.close()
  dlg.onclick=e=>{
    if(e.target!==dlg)return
    const box=dlg.getBoundingClientRect()
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dlg.close()
  }
  dlg.onclose=()=>{rested();videoSoon()}
}


// Hash routes work on Pages, on a subpath and in the single-file proof.
if('scrollRestoration' in history)history.scrollRestoration='manual'
const startTitle=document.title
// A new wheel, touch, pointer, or scrolling key takes priority over anchor travel.
let travelFrame=0
function interrupt(){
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
  const duration=Math.min(1020,380+Math.sqrt(Math.abs(delta))*9), start=performance.now()
  // During this short trip the event must arrive before native wheel scrolling.
  // Its default action is never cancelled.
  addEventListener('wheel',interrupt,{passive:false})
  let last=from
  const move=t=>{
    if(Math.abs(scrollY-last)>2){interrupt();return}
    const p=clamp((t-start)/duration)
    const ease=1-(1-p)**4*(1+4*p)
    last=from+delta*ease
    scrollTo(0,last)
    if(p<1&&moving)travelFrame=requestAnimationFrame(move)
    else interrupt()
  }
  travelFrame=requestAnimationFrame(move)
}
function route(hash,animate=false,restore=false){
  const previous=detail
  const p=papers.find(x=>hash==='#paper/'+x.id)||null
  closeMenu()
  for(const d of all('dialog[open]').reverse())d.close()
  if(hover)preview(null)
  detail=p
  $('home').hidden=!!p
  $('paper').hidden=!p
  document.body.classList.toggle('detail',!!p)
  const sectionEl=sections.find(s=>'#'+s.id===hash)||$('cover')
  if(p){
    if(previous!==p)paperView(p)
    if(restore&&history.state?.query){$('local-query').value=history.state.query;list()}
    document.title=p.title+' — STAMP'
  }else{
    document.title=startTitle
    $('paper').replaceChildren()
  }
  const el=p?$('paper'):sectionEl
  el.tabIndex=-1;el.focus({preventScroll:true})
  const dest=(restore&&Number.isFinite(history.state?.y))?history.state.y:(p?0:sectionEl.offsetTop-$('mast').offsetHeight)
  travelTo(dest,animate&&moving&&!p&&!previous)
  if(p&&moving&&p!==previous)$('paper').animate([{transform:'translateY(12px)',opacity:.2},{transform:'none',opacity:1}],{duration:360,easing:'cubic-bezier(.22,.75,.2,1)'})
  request();videoSoon()
}
function remember(){
  history.replaceState({y:scrollY,query:$('local-query')?.value||''},'')
}
function navigate(hash){
  if(hash!==location.hash){
    remember()
    history.pushState({},'',hash)
  }
  route(hash,true,false)
}
addEventListener('popstate',()=>route(location.hash,false,true))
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
  if(e.key==='Escape'&&root.classList.contains('menu-open')){closeMenu();menu.focus();return}
  if(one('dialog[open]')||e.target.matches('input,textarea,select,[contenteditable]'))return
  if((e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey)||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')){
    e.preventDefault();showSearch()
  }
})
syncTheme()
motion()
// A cold visit starts before the skip link. Only a deep link needs focus.
if(location.hash)route(location.hash)
})()
