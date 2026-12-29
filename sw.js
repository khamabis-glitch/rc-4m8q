/* Keeps a copy of the app so it opens without the internet. Online, the newest version always wins. */
const C="rc-e5a0075b62",FILES=["./","index.html","manifest.webmanifest","icon-rc-v1.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("rc-")&&x!==C&&x!=="rc-fonts").map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const wait=(p,ms)=>new Promise((ok,no)=>{setTimeout(no,ms);p.then(ok,no)});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET")return;
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open("rc-fonts").then(c=>c.match(r).then(h=>h||fetch(r).then(x=>{c.put(r,x.clone());return x}))));return}
 if(u.origin!==location.origin)return;
 e.respondWith(caches.open(C).then(c=>wait(fetch(r),4000).then(x=>{if(x.ok)c.put(r.mode==="navigate"?"./":r,x.clone());return x}).catch(()=>c.match(r.mode==="navigate"?"./":r,{ignoreSearch:true}).then(h=>h||Response.error()))))});
