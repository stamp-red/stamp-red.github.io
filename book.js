/* An editorial reading guide: seven addressable leaves, visible current
   content only. Keep the original six examples, route contracts and controls. */
;(()=>{
'use strict'
const $=id=>document.getElementById(id),pages=$('leaves'),nav=$('turns'),book=$('research')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const subjects=[
  ['What does a counter <em>forget?</em>', 'Two logs each contain one mark. In the first it’s the oldest entry. In the second it’s the newest.', 'Drop the oldest entry. One count falls to zero. The other stays at one.'],
  ['Which letters <em>matched?</em>', 'Delete one letter from AAC and one from ABC. The only match left is AC.', 'Both Cs must stay. Either A in the first word could be the one you kept.'],
  ['What outlives a <em>link?</em>', 'Three people save a copy. Two must keep theirs. The third can delete it at any time.', 'The link expires on day 90. The same record fits a world with two copies and a world with three.'],
  ['Who gets the <em>sixth site?</em>', 'A folder holds five sites. Name the first four, or grant access to the folder and exclude the fifth.', 'Both rules agree today. Add a sixth site with no rule of its own. Only the folder grant includes it.'],
  ['What do totals <em>hide?</em>', 'Two reports rate the same nine records. How many held steady or rose in both severity and confidence?', 'With the ratings paired, four to seven. With only the separate totals, one to nine.'],
  ['What can a pair <em>reveal?</em>', 'A coin toss chooses a typeface. One system repeats it in the next heading. The other switches.', 'Either heading alone looks random. See both and you know which system made them.']
]
let n=-1,go,svg,link,animation=null,drag=null
const path=i=>i>0?'#research/'+papers[i-1].id:'#research'
const to=(i,txt,cl='')=>'<a href="'+path(i)+'" class="'+cl+'">'+txt+'</a>'
function make(i){
  const p=papers[i-1],wrap=document.createElement('section')
  wrap.className='spread'
  wrap.dataset.leaf=i
  wrap.setAttribute('aria-label',i?p.topic:'Title and contents')
  const left=i?`<div class="running">Chapter ${p.id} / ${p.topic}</div><figure>${window.stampDiagram(p.id)}<figcaption>Illustrative example · ${p.topic}</figcaption></figure>`:
     '<div class="running">STAMP / Research guide</div><img class="book-mark" src="art/stamp-gecko.png" alt="STAMP gecko emblem" width="1254" height="1254"><h1>Our <em>research.</em></h1><p>Six questions behind MAPP</p>'
  const text=i?'<div class="running">Paper '+p.id+' · AI-assisted review draft</div><h1>'+subjects[i-1][0]+'</h1><p>'+subjects[i-1][1]+'</p><p>'+subjects[i-1][2]+'</p><div class="pair">'+
     link(p,null,false,'Read paper '+svg('arrow'),'primary','Read Paper '+p.id)+
     '<a class="text-link" href="#paper/'+p.id+'">Proof index '+svg('arrow')+'</a></div>'+to(0,'Contents','toc-link'):
     '<div class="running">Six chapters</div><h2>Contents</h2><ol>'+papers.map((x,j)=>'<li>'+to(j+1,'<span>'+x.id+'</span><b>'+x.topic+'</b><small>'+(2*j+3)+'</small>')+'</li>').join('')+'</ol><p class="guide-note">Each chapter links to the original paper and its indexed proof audit. These are review drafts, not peer-reviewed publications.</p>'
  wrap.innerHTML='<div class="leaf verso'+(i?'':' title-leaf')+'"><div class="page-art">'+left+'</div><span class="folio">'+(i?i*2:'')+'</span></div>'+
     '<div class="leaf recto"><div class="page-text">'+text+'</div><span class="folio">'+(i*2+1)+'</span></div>'
  return wrap
}
function finish(){if(animation){animation.cancel();animation=null}}
function open(next,prev,animate,navigate,reader,glyph){
  go=navigate;link=reader;svg=glyph
  finish()
  n=next
  const fresh=make(n)
  pages.replaceChildren(fresh)
  const arrow=svg('arrow'),west=svg('arrow','west')
  const before=n?path(n-1):'#papers',last=n===papers.length
  nav.innerHTML='<a class="prev-leaf" href="'+before+'" aria-label="'+(n?'Return to previous spread':'Return to papers')+'">'+west+' Return</a>'+
    '<a class="go-mapp" href="#project">MAPP '+svg('arrow')+'</a>'+
    (last?'<a class="next-leaf all-volumes" href="#papers">All papers '+arrow+'</a>':
      to(n+1,'Next '+arrow,'next-leaf'))
  $('page-announcement').textContent=n?'Chapter '+papers[n-1].id+'. '+papers[n-1].topic:'Our research. Contents.'
  if(animate&&prev!==next&&!reduce.matches&&fresh.animate){
    const side=next>prev?1:-1
    const running=animation=fresh.animate([{opacity:.35,transform:'translateX('+side*10+'px)'},{opacity:1,transform:'none'}],{duration:230,easing:'cubic-bezier(.22,.65,.25,1)'})
    running.onfinish=()=>{if(animation===running)animation=null}
  }
}
function close(){finish();drag=null;n=-1;pages.replaceChildren();nav.replaceChildren()}
function step(i){if(i>=0&&i<=papers.length&&n!==i)go(path(i))}
addEventListener('keydown',e=>{
  if(book.hidden||document.querySelector('dialog[open]')||e.target.matches('input,textarea,select,[contenteditable]')||e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return
  const i=({ArrowRight:n+1,ArrowLeft:n-1,Escape:0,Home:0,End:papers.length})[e.key]
  if(i!=null){e.preventDefault();step(i)}
})
pages.addEventListener('focusin',finish)
pages.addEventListener('pointerdown',e=>{
  drag=null
  if(!e.isPrimary||e.button||e.target.closest('a,button'))return
  drag={id:e.pointerId,x:e.clientX,y:e.clientY}
})
pages.addEventListener('pointercancel',()=>{drag=null})
pages.addEventListener('pointerup',e=>{
  const d=drag;drag=null
  if(!d||d.id!==e.pointerId||window.getSelection()?.toString())return
  const x=e.clientX-d.x,y=e.clientY-d.y
  if(Math.abs(x)>45&&Math.abs(y)<Math.abs(x)*.54)step(n+(x<0?1:-1))
})
reduce.addEventListener('change',finish)
window.book={open,close}
})()
