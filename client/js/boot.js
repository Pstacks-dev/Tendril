const refreshLink=document.querySelector('[data-boot-refresh]');
refreshLink?.addEventListener('click',event=>{
  event.preventDefault();
  location.reload();
});

setTimeout(()=>{
  const bootScreen=document.querySelector('[data-boot-screen]');
  const fallback=bootScreen?.querySelector('.boot-fallback');
  if(fallback)fallback.hidden=false;
},18000);
