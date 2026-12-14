(()=>{
  const guide=document.getElementById('intro');
  const menus=guide.querySelectorAll('.gm-menu button');
  const panels=guide.querySelectorAll('.gm-pane');
  function show(i,focus){
    panels.forEach((panel,j)=>{panel.hidden=j!==i;});
    menus.forEach((button,j)=>button.setAttribute('aria-pressed',String(i===j)));
    guide.scrollTop=0;
    if(focus)menus[i].focus({preventScroll:true});
  }
  guide.querySelectorAll('[data-step]').forEach(button=>{
    button.onclick=()=>show(Number(button.dataset.step),true);
  });
  show(0,false);
})();
