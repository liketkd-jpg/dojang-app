self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{});
self.addEventListener('push',e=>{
  let d={}; try{ d=e.data.json(); }catch(_){ d={title:'킥스타트 학부모',body:e.data?e.data.text():''}; }
  e.waitUntil(self.registration.showNotification(d.title||'킥스타트 학부모',{body:d.body||'',icon:'icons/par-192.png',badge:'icons/par-192.png',tag:d.tag||'ks',renotify:true,requireInteraction:true,vibrate:[600,200,600,200,900],silent:false,timestamp:Date.now(),data:{url:d.url||'./parent-app.html'}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const u=new URL((e.notification.data&&e.notification.data.url)||'./parent-app.html',self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{ for(const c of l){ if('focus' in c) return c.focus(); } return self.clients.openWindow(u); }));
});
