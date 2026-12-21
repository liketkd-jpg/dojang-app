self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
/* 인터넷이 끊겨도 앱 화면이 열리도록: 평소에는 항상 최신을 받고, 받은 화면을 기기에 한 벌 보관합니다 */
const KS_CK='ks-shell-v1';
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return;
  const u=new URL(r.url); if(u.origin!==self.location.origin) return;
  e.respondWith(fetch(r).then(res=>{ if(res&&res.ok&&res.type==='basic'){ const cp=res.clone(); caches.open(KS_CK).then(c=>c.put(r,cp)).catch(()=>{}); } return res; }).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||Response.error())));
});
self.addEventListener('push',e=>{
  let d={}; try{ d=e.data.json(); }catch(_){ d={title:'킥스타트 학부모',body:e.data?e.data.text():''}; }
  e.waitUntil(self.registration.showNotification(d.title||'킥스타트 학부모',{body:d.body||'',icon:'icons/par-192.png',badge:'icons/par-192.png',tag:d.tag||'ks',renotify:true,requireInteraction:true,vibrate:[600,200,600,200,900],silent:false,timestamp:Date.now(),data:{url:d.url||'./parent-app.html'}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const u=new URL((e.notification.data&&e.notification.data.url)||'./parent-app.html',self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{ for(const c of l){ if('focus' in c) return c.focus(); } return self.clients.openWindow(u); }));
});
