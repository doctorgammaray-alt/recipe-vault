/* Share-target + immutable public recipe-photo cache. Network/API/HTML requests left alone. */
const DB='rv-share-inbox-v1',STORE='shares',MAX=100*1024*1024;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
function storeShare(id,payload){return new Promise((resolve,reject)=>{const o=indexedDB.open(DB,1);o.onupgradeneeded=()=>{if(!o.result.objectStoreNames.contains(STORE))o.result.createObjectStore(STORE)};o.onerror=()=>reject(o.error);o.onsuccess=()=>{const db=o.result,t=db.transaction(STORE,'readwrite'),s=t.objectStore(STORE);s.put(payload,id);const cur=s.openCursor();cur.onsuccess=()=>{const c=cur.result;if(c){if(c.value.created<Date.now()-3600000)c.delete();c.continue()}};t.oncomplete=()=>{db.close();resolve()};t.onerror=()=>{db.close();reject(t.error)}}})}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);const endpoint=new URL('rv-video-share',self.registration.scope);if(e.request.method!=='POST'||u.origin!==endpoint.origin||u.pathname!==endpoint.pathname)return;e.respondWith((async()=>{const home=new URL('./',self.registration.scope);try{const declared=Number(e.request.headers.get('content-length')||0);if(declared>MAX+1000000)throw Error('Too large');const data=await e.request.formData();const files=data.getAll('media').filter(x=>x instanceof File&&x.size>0);if(files.length>12||files.reduce((n,f)=>n+f.size,0)>MAX||files.some(f=>!f.type.startsWith('video/')&&!['image/jpeg','image/png','image/webp'].includes(f.type)))throw Error('Unsupported share');const id=crypto.randomUUID(),str=k=>typeof data.get(k)==='string'?data.get(k).slice(0,7000):'';await storeShare(id,{created:Date.now(),title:str('title'),text:str('text'),url:str('url'),files});home.searchParams.set('rv-share',id)}catch{home.searchParams.set('rv-share-error','1')}return Response.redirect(home.href,303)})())});


const RV_PHOTO_CACHE='recipe-vault-public-photos-v1',RV_PHOTO_MAX=320;
async function rvStaticPhoto(req){
 let cache;try{cache=await caches.open(RV_PHOTO_CACHE);const hit=await cache.match(req);if(hit)return hit}catch{}
 const response=await fetch(req);
 if(cache&&response.ok&&response.type==='basic'&&/^image\/webp(?:;|$)/i.test(response.headers.get('content-type')||'')){
  try{await cache.put(req,response.clone());const keys=await cache.keys();if(keys.length>RV_PHOTO_MAX)await Promise.all(keys.slice(0,keys.length-RV_PHOTO_MAX).map(key=>cache.delete(key)))}catch{/* cache is best-effort */}
 }
 return response
}
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url),scope=new URL(self.registration.scope);
 if(request.method!=='GET'||request.destination!=='image'||url.origin!==scope.origin||url.search||!url.pathname.startsWith(scope.pathname))return;
 const path=url.pathname.slice(scope.pathname.length);
 if(!/^rv-photos-[1-4]\/[0-9a-f]{24}\.webp$/.test(path))return;
 event.respondWith(rvStaticPhoto(request));
});
