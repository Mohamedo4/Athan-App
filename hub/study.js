(()=>{
const {id,node,read,save,t,day,ar,dateText}=hub;
document.querySelectorAll('[data-learn]').forEach(b=>b.onclick=()=>window.openChapter(+b.dataset.learn));
let items,part,stamp;
function render(){
 const box=id('phrases'), jump=id('jump-dhikr');
 box.replaceChildren();jump.replaceChildren(new Option(t('Jump to a prayer…','انتقل إلى ذكر…'),''));
 const list=items.filter(x=>!x.only||x.only===part);
 const counts={};
 stamp=day(new Date());
 const key=x=>'dhikr.'+(x.id===96?'daily':part)+'.'+x.key;
 const total=id('dz-progress');
 total.max=list.length;
 function progress(){
   total.value=list.filter(x=>counts[x.key]>=x.total).length;
   id('dz-total').textContent=total.value+' / '+total.max;
 }
 for(const x of list){
   const card=node('section'),arabic=node('p',part==='pm'&&x.night?x.night:x.ar);
   arabic.dir='rtl';arabic.lang='ar';
   const title=ar()?arabic.textContent.slice(0,29)+'…':x.name;
   jump.add(new Option(title,x.key));
   card.id='dz-'+x.key;
   const source=node('a','№ '+x.id);source.href='https://sunnah.com/hisn:'+x.id;source.target='_blank';source.rel='noopener';
   const stored=(read(key(x))||'').split('/');
   counts[x.key]=stored[0]===stamp?+stored[1]:0;
   const add=node('button'),undo=node('button',t('Undo','تراجع'));
   function paint(){
     const n=counts[x.key];
     add.textContent=(n>=x.total?'✓ ':t('Count ','عدّ '))+n+' / '+x.total;
     add.disabled=n>=x.total;undo.disabled=n<=0;
     card.classList.toggle('complete',add.disabled);
   }
   function update(delta){
     if(stamp!==day(new Date()))return render();
     counts[x.key]+=delta;save(key(x),stamp+'/'+counts[x.key]);paint();progress();
   }
   add.onclick=()=>update(1);undo.onclick=()=>update(-1);paint();
   card.append(node('strong',x.name),source,arabic,add,undo);
   if(x.id===76||x.id===75){
     const open=node('button',t('Quran & Tafseer','القرآن والتفسير'));
     open.onclick=()=>x.id===75?window.openChapter(2,255):window.openChapter(+x.key);
     card.append(open);
   }
   box.append(card);
 }
 progress();
 jump.onchange=()=>{if(jump.value)id('dz-'+jump.value).scrollIntoView({block:'start'})};
}
async function start(p){
 part=p;
 for(const k of ['am','pm'])id(k).setAttribute('aria-pressed',String(part===k));
 try{
  if(!items)items=await (await fetch('./hub/adhkar.json')).json();
  render();id('dhikr').scrollTop=0;
 }catch{id('phrases').textContent=t('Tap Morning or Evening to try again.','أعد المحاولة باختيار الصباح أو المساء.')}
}
for(const k of ['am','pm'])id(k).onclick=()=>start(k);
document.querySelector('[data-popup="dhikr"]').addEventListener('click',()=>start(+dateText(new Date(),{hour:'numeric',hourCycle:'h23',numberingSystem:'latn'})<15?'am':'pm'));
const modal=id('commentary'),body=id('comment-body');
window.tafseer=(n,v,verses)=>{
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
 window.iclTafsir(body,Number(n),Number(v),verses);
};
modal.addEventListener('close',()=>body.replaceChildren());
})();
