/* A frontispiece and six spreads. Each page is addressable. Only the current
   pair is interactive, even during a turn or a rapid reversal. */
;(()=>{
'use strict'
const $=s=>document.getElementById(s), pages=$('leaves'), nav=$('turns'), book=$('research')
const single=matchMedia('(max-width: 800px)')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const subjects=[
  ['What does a counter <em>forget?</em>', 'Two logs each contain one mark. In the first it’s the oldest entry. In the second it’s the newest.', 'Drop the oldest entry. One count falls to zero. The other stays at one.'],
  ['Which letters <em>matched?</em>', 'Delete one letter from AAC and one from ABC. The only match left is AC.', 'Both Cs must stay. Either A in the first word could be the one you kept.'],
  ['What outlives a <em>link?</em>', 'Three people save a copy. Two must keep theirs. The third can delete it at any time.', 'The link expires on day 90. The same record fits a world with two copies and a world with three.'],
  ['Who gets the <em>sixth site?</em>', 'A folder holds five sites. Name the first four, or grant access to the folder and exclude the fifth.', 'Both rules agree today. Add a sixth site with no rule of its own. Only the folder grant includes it.'],
  ['What do totals <em>hide?</em>', 'Two reports rate the same nine records. How many held steady or rose in both severity and confidence?', 'With the ratings paired, four to seven. With only the separate totals, one to nine.'],
  ['What can a pair <em>reveal?</em>', 'A coin toss chooses a typeface. One system repeats it in the next heading. The other switches.', 'Either heading alone looks random. See both and you know which system made them.']
]
let n=-1,go,svg,link,pending=null,drag=null
const path=i=>i>0?'#research/'+papers[i-1].id:'#research'
const to=(i,txt,cl='')=>'<a href="'+path(i)+'" class="'+cl+'">'+txt+'</a>'
function make(i){
  const p=papers[i-1],wrap=document.createElement('section')
  wrap.className='spread'
  wrap.dataset.leaf=i
  wrap.setAttribute('aria-label',i?p.topic:'Title and contents')
  const plate='<canvas data-print="'+i+'" width="900" height="618" aria-hidden="true"></canvas>'
  const left=i?'<div class="running">Chapter '+p.id+'</div>'+plate+'<div class="caption">'+p.topic+'</div>':
     '<div class="running stamp-imprint">STAMP</div>'+plate+'<h1>Our <em>research</em></h1><p>Six questions behind MAPP</p>'
  const text=i?'<div class="running">Paper '+p.id+'</div><h1>'+subjects[i-1][0]+'</h1><p>'+subjects[i-1][1]+'</p><p>'+subjects[i-1][2]+'</p><div class="pair">'+
     link(p,null,false,'Read paper '+svg('arrow'),'primary','Read Paper '+p.id)+
     '<a class="text-link" href="#paper/'+p.id+'">Proofs '+svg('arrow')+'</a></div>'+to(0,'Contents','toc-link'):
     '<h2>Contents</h2><ol>'+papers.map((x,j)=>'<li>'+to(j+1,'<span>'+x.id+'</span><b>'+x.topic+'</b><i></i><small>'+(2*j+3)+'</small>')+'</li>').join('')+'</ol>'
  wrap.innerHTML='<div class="leaf verso"><div class="page-art">'+left+'</div><span class="folio"></span></div>'+
     '<div class="leaf recto"><div class="page-text">'+text+'</div><span class="folio">'+(i*2+1)+'</span></div>'
  if(i)wrap.querySelector('.verso .folio').textContent=i*2
  else wrap.firstElementChild.classList.add('title-leaf')
  return wrap
}
// Print the existing STAMP specimen on the front leaf, using the packed
// luminance samples directly so the wing margins stay sharp on dense screens.
const ink=new Map()
function imprint(c){
  const k=Number(c.dataset.print),ctx=c.getContext('2d')
  ctx.clearRect(0,0,c.width,c.height)
  if(k){
    const src=document.querySelectorAll('.plate')[k-1]
    ctx.drawImage(src,147,-32,606,682)
  }else if(window.stampFilm){
    if(!ink.has(0)){
      const data=ctx.createImageData(900,618),pix=data.data,film=window.stampFilm
      let seed=454
      const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
      for(let j=0;j<film.byteLength;j+=4){
        const v=film.getUint32(j,true),x=(v&2047)-514,y=((v>>>11)&1023)-317,l=((v>>>21)&255)/255
        const u=Math.floor(450+.84*x+.32*rand()),w=Math.floor(311+.84*y+.3*rand())
        const at=(u+w*900)*4
        pix[at]=254;pix[at+1]=251;pix[at+2]=243
        pix[at+3]+=l**2.35*(77+rand()*136)
      }
      ink.set(0,data)
    }
    ctx.putImageData(ink.get(0),0,0)
  }else{ctx.drawImage(document.querySelector('.plate'),147,-32,606,682)}
}
function print(){if(!book.hidden)pages.querySelectorAll('[data-print]').forEach(imprint)}
addEventListener('filmready',print);addEventListener('plateprinted',print)
function finish(){
  if(!pending)return
  const old=pending;pending=null
  old.stop()
}
function turn(old,fresh,from,to,queued=false){
  const forward=to>from
  if(single.matches){
    const side=forward?1:-1
    const a=fresh.animate([
      {opacity:.35,transform:'perspective(1200px) translateX('+side*9+'px) rotateY('+side*9+'deg)'},
      {opacity:1,transform:'perspective(1200px) translateX(0) rotateY(0deg)'}
    ],{duration:330,easing:'cubic-bezier(.18,.65,.15,1)'})
    pending={stop(){a.cancel()}}
    a.onfinish=()=>{if(fresh.isConnected)finish()}
    return
  }
  // Each printed face belongs to one plane. Keep both stationary pages under
  // the turning pair, so reversing the same sheet never exposes a stale face.
  const pile=document.createElement('div')
  pile.className='turning '+(forward?'forward':'backward from-left')
  pile.setAttribute('aria-hidden','true');pile.inert=true
  const sheet=document.createElement('div');sheet.className='sheet'
  const copy=fresh.cloneNode(true)
  // Cloning a canvas drops its pixels. Transfer the print once, before motion.
  copy.querySelector('canvas').getContext('2d').drawImage(fresh.querySelector('canvas'),0,0)
  const [left,right]=old.children,[nextLeft,nextRight]=copy.children
  sheet.append(forward?right:left,forward?nextLeft:nextRight)
  pile.append(forward?left:nextLeft,forward?nextRight:right,sheet)
  pages.append(pile)
  // Leave the browser compositor in charge of frame pacing. No per-frame
  // layout, canvas updates, masks or filter animations are required.
  const pose={duration:queued?435:595,easing:'cubic-bezier(.36,.04,.31,1)',fill:'both'}
  const a=sheet.animate([{transform:'rotateY(0deg)'},{transform:'rotateY('+(forward?-180:180)+'deg)'}],pose)
  const shadow=pile.querySelector(forward?'.recto':'.verso').animate(
    [{opacity:.5},{opacity:1,offset:.64},{opacity:1}],pose)
  const shade=pile.querySelector(forward?'.verso':'.recto').animate(
    [{opacity:1},{opacity:1,offset:.38},{opacity:.5}],pose)
  const actions=[a,shadow,shade]
  const state=pending={
    to,from,
    aim(i){
      if(i===this.from){
        const old=this.from;this.from=this.to;this.to=old
        pile.classList.toggle('forward',this.to>this.from)
        pile.classList.toggle('backward',this.to<this.from)
        for(const action of actions)action.reverse()
      }else if(i!==this.to){
        // A second forward request completes the in-flight turn at speed,
        // then opens the latest destination. Never stack multiple sheets.
        for(const action of actions)action.updatePlaybackRate(Math.sign(action.playbackRate)*2.6)
      }
    },
    stop(){a.onfinish=null;pile.remove();for(const action of actions)action.cancel()}
  }
  a.onfinish=()=>{
    if(state!==pending||a.playState!=='finished')return
    finish()
    if(n!==state.to){
      const previous=make(state.to)
      imprint(previous.querySelector('canvas'))
      turn(previous,pages.firstElementChild,state.to,n,true)
    }
  }
}
function open(next,prev,animate,navigate,reader,glyph){
  go=navigate;link=reader;svg=glyph
  const old=pages.firstElementChild
  n=next
  const fresh=make(n)
  if(old)old.replaceWith(fresh)
  else pages.append(fresh)
  const arrow=svg('arrow'),west=svg('arrow','west')
  const before=n?path(n-1):'#papers',last=n===papers.length
  nav.innerHTML='<a class="prev-leaf" href="'+before+'" aria-label="'+(n?'Return to previous spread':'Return to papers')+'">'+west+' Return</a>'+
    '<a class="go-mapp" href="#project">MAPP '+svg('arrow','south')+'</a>'+
    (last?'<a class="next-leaf all-volumes" href="#papers">All papers '+arrow+'</a>':
      to(n+1,'Next '+arrow,'next-leaf'))
  $('page-announcement').textContent=n?'Chapter '+papers[n-1].id+'. '+papers[n-1].topic:'Our research. Contents.'
  imprint(fresh.querySelector('[data-print]'))
  if(!old||!animate||next===prev||reduce.matches){finish();return}
  if(pending?.aim){pending.aim(n);return}
  finish()
  turn(old,fresh,prev,next)
}
function close(){finish();drag=null;n=-1;pages.replaceChildren();nav.replaceChildren()}
function step(i){if(i>=0&&i<=papers.length&&n!==i)go(path(i))}
addEventListener('keydown',e=>{
  if(book.hidden||document.querySelector('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return
  const i=({ArrowRight:n+1,ArrowLeft:n-1,Escape:0,Home:0,End:papers.length})[e.key]
  if(i!=null){e.preventDefault();step(i)}
})
// Keyboard focus must always land on a visible, current link.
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
  else if(Math.hypot(x,y)<8&&!single.matches){
    const box=pages.getBoundingClientRect(),u=(e.clientX-box.left)/box.width
    if(u<.075)step(n-1)
    if(u>.925)step(n+1)
  }
})
single.addEventListener('change',finish)
reduce.addEventListener('change',finish)
window.book={open,close}
})()
