self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const url=new URL('../../#prayers',self.location.href);
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
    const page=list.find(w=>new URL(w.url).pathname===url.pathname);
    return page?page.focus():self.clients.openWindow(url.href);
  }));
});
