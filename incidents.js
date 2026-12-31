/* Public source register. No autoplay, logo marquee or flashes. */
;(()=>{
  const dialog=document.getElementById('incidents')
  const trigger=document.getElementById('incident-open')
  trigger.addEventListener('click',()=>dialog.showModal())
  dialog.addEventListener('focusin',event=>{
    if(event.target.matches('li a:focus-visible'))event.target.closest('li').scrollIntoView({block:'nearest'})
  })
  dialog.addEventListener('close',()=>trigger.focus({preventScroll:true}))
})()
