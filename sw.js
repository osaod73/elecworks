const VERSION='1.7.2',CACHE='elecworks-'+VERSION;
const CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png','data/elec.js','data/customers.js','data/works.js','data/payments.js','data/elec.csv','data/customers.csv','data/works.csv','data/payments.csv'];
// التجهيز: تنزيل كل الملفات مسبقاً. إن فشل أي ملف يُعاد المحاولة لاحقاً ولا يُفعَّل الإصدار ناقصاً
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('elecworks-')&&k!=CACHE)await caches.delete(k);
 await self.clients.claim();
 for(const c of await self.clients.matchAll())c.postMessage({ready:VERSION})})()));
self.addEventListener('message',e=>{if(e.data=='SKIP_WAITING')self.skipWaiting()});
// الذاكرة أولاً: يعمل دون إنترنت ونسخة واحدة متسقة؛ التحديث يتم بتغيير VERSION
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(n=>{if(n.ok){const c=n.clone();caches.open(CACHE).then(x=>x.put(r,c))}return n}).catch(()=>r.mode=='navigate'?caches.match('index.html'):Response.error())))});
