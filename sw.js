// เก็บตัวแอปไว้ในเครื่องเพื่อเปิดตอนไม่มีเน็ต (โน้ตไม่ได้เก็บที่นี่)
const C='my-notebook-app-1.6.2',F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./fonts/itim-latin-400-normal.woff2','./fonts/itim-thai-400-normal.woff2','./fonts/mali-latin-400-normal.woff2','./fonts/mali-thai-400-normal.woff2','./fonts/prompt-latin-400-normal.woff2','./fonts/prompt-thai-400-normal.woff2','./fonts/sarabun-latin-400-normal.woff2','./fonts/sarabun-latin-700-normal.woff2','./fonts/sarabun-thai-400-normal.woff2','./fonts/sarabun-thai-700-normal.woff2','./fonts/trirong-latin-400-normal.woff2','./fonts/trirong-thai-400-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('my-notebook-app-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const key=e.request.mode==='navigate'?'./index.html':e.request;
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(key);
    const net=fetch(e.request).then(r=>{if(r.ok)c.put(key,r.clone());return r});
    if(!hit)return net;
    net.catch(()=>{});
    // มีเน็ต: รอรุ่นใหม่ไม่เกิน 2.5 วินาที ไม่มีเน็ต: ใช้รุ่นในเครื่องทันที
    return Promise.race([net.catch(()=>hit),new Promise(r=>setTimeout(()=>r(hit),2500))]);
  }));
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus():self.clients.openWindow('./')))});
