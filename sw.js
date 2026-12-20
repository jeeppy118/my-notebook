// เก็บตัวแอปไว้ในเครื่องเพื่อเปิดตอนไม่มีเน็ต (โน้ตไม่ได้เก็บที่นี่)
const C='my-notebook-app-1.8',F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
// ฟอนต์เก็บแยก ไม่ต้องโหลดซ้ำทุกครั้งที่แอปเปลี่ยนรุ่น
const FC='my-notebook-fonts-1',FF=['./fonts/arimo-latin-400-normal.woff2','./fonts/athiti-latin-400-normal.woff2','./fonts/athiti-thai-400-normal.woff2','./fonts/bai-jamjuree-latin-400-normal.woff2','./fonts/bai-jamjuree-thai-400-normal.woff2','./fonts/carlito-latin-400-normal.woff2','./fonts/chakra-petch-latin-400-normal.woff2','./fonts/chakra-petch-thai-400-normal.woff2','./fonts/charm-latin-400-normal.woff2','./fonts/charm-thai-400-normal.woff2','./fonts/charmonman-latin-400-normal.woff2','./fonts/charmonman-thai-400-normal.woff2','./fonts/cousine-latin-400-normal.woff2','./fonts/ibm-plex-sans-thai-latin-400-normal.woff2','./fonts/ibm-plex-sans-thai-thai-400-normal.woff2','./fonts/itim-latin-400-normal.woff2','./fonts/itim-thai-400-normal.woff2','./fonts/k2d-latin-400-normal.woff2','./fonts/k2d-thai-400-normal.woff2','./fonts/kanit-latin-400-normal.woff2','./fonts/kanit-thai-400-normal.woff2','./fonts/kodchasan-latin-400-normal.woff2','./fonts/kodchasan-thai-400-normal.woff2','./fonts/koho-latin-400-normal.woff2','./fonts/koho-thai-400-normal.woff2','./fonts/krub-latin-400-normal.woff2','./fonts/krub-thai-400-normal.woff2','./fonts/maitree-latin-400-normal.woff2','./fonts/maitree-thai-400-normal.woff2','./fonts/mali-latin-400-normal.woff2','./fonts/mali-thai-400-normal.woff2','./fonts/mitr-latin-400-normal.woff2','./fonts/mitr-thai-400-normal.woff2','./fonts/niramit-latin-400-normal.woff2','./fonts/niramit-thai-400-normal.woff2','./fonts/noto-sans-thai-latin-400-normal.woff2','./fonts/noto-sans-thai-looped-latin-400-normal.woff2','./fonts/noto-sans-thai-looped-thai-400-normal.woff2','./fonts/noto-sans-thai-thai-400-normal.woff2','./fonts/noto-serif-thai-latin-400-normal.woff2','./fonts/noto-serif-thai-thai-400-normal.woff2','./fonts/pattaya-latin-400-normal.woff2','./fonts/pattaya-thai-400-normal.woff2','./fonts/pridi-latin-400-normal.woff2','./fonts/pridi-thai-400-normal.woff2','./fonts/prompt-latin-400-normal.woff2','./fonts/prompt-thai-400-normal.woff2','./fonts/sarabun-latin-400-normal.woff2','./fonts/sarabun-latin-700-normal.woff2','./fonts/sarabun-thai-400-normal.woff2','./fonts/sarabun-thai-700-normal.woff2','./fonts/sriracha-latin-400-normal.woff2','./fonts/sriracha-thai-400-normal.woff2','./fonts/taviraj-latin-400-normal.woff2','./fonts/taviraj-thai-400-normal.woff2','./fonts/thasadith-latin-400-normal.woff2','./fonts/thasadith-thai-400-normal.woff2','./fonts/tinos-latin-400-normal.woff2','./fonts/trirong-latin-400-normal.woff2','./fonts/trirong-thai-400-normal.woff2'];
const fonts=()=>caches.open(FC).then(async c=>{for(const u of FF)if(!await c.match(u))await c.add(u).catch(()=>{})});
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('my-notebook-app-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(u.pathname.includes('/fonts/')&&u.pathname.endsWith('.woff2'))return e.respondWith(caches.open(FC).then(async c=>await c.match(e.request)||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r})));
  const key=e.request.mode==='navigate'&&/\/(index\.html)?$/.test(u.pathname)?'./index.html':e.request;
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
// หน้าแอปสั่งหลังเปิดเสร็จ จึงไม่ทำให้เปิดแอปช้า
self.addEventListener('message',e=>{if(e.data==='fonts')e.waitUntil(fonts())});
