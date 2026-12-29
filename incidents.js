/* The still report list and the moving art share the same eight sources. */
;(()=>{
  const area=document.getElementById('exposures')
  const dialog=document.getElementById('incidents')
  const track=area.querySelector('.incident-track')
  track.append(track.firstElementChild.cloneNode(true))
  let visible=false
  function sync(){
    area.toggleAttribute('data-playing',visible&&!document.hidden)
  }
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting
    sync()
  }).observe(track.parentElement)
  document.addEventListener('visibilitychange',sync)
  document.getElementById('incident-open').addEventListener('click',()=>dialog.showModal())
})()
