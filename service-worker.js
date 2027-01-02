/* Local single-player offline pack, explicitly downloaded by the player. */
const RELEASE='life-20270102-v29-photographic-lighting';
const CACHE='mumbai-offline-'+RELEASE;
const SCOPE=self.registration.scope;
const absolute=p=>new URL(p,SCOPE).href;
const MARKER=absolute('__mumbai_offline_complete__');
let pending=null;
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
async function ready(){return !!(await (await caches.open(CACHE)).match(MARKER))}
async function pack(port){
 if(await ready()){port.postMessage({release:RELEASE,type:'ready'});return}
 if(pending){port.postMessage({release:RELEASE,type:'error',error:'Download already in progress.'});return}
 const job=async()=>{
  const manifest=await fetch(absolute('offline-files.json'),{cache:'no-store'});
  if(!manifest.ok)throw Error('Offline file list unavailable.');
  const list=await manifest.json();
  if(!Array.isArray(list)||list.length>150||list.some(p=>typeof p!=='string'||!(/^(?:assets\/[a-zA-Z0-9_./-]+|index\.html|manifest\.webmanifest|colaba-map\/(?:index\.html|app\.js|app\.bundle\.js|free-walk\.js|drive-network\.js|visuals\.js|data-license\.html|DATA-LICENSE\.md|README\.md|build\.py|data\/colaba-(?:geo|osm-extract)\.json|mesh\/colaba\.(?:obj|mtl)|vendor\/(?:three\.module\.js|THREE-LICENSE\.txt))|marine-map\/(?:index\.html|data-license\.html|DATA-LICENSE\.md|build\.py|data\/marine-(?:geo|osm-extract)\.json|mesh\/marine\.(?:obj|mtl))|(?:bundle\.js|style\.css)\?v=life-[a-z0-9-]+)$/.test(p))||p.includes('..')))throw Error('Invalid release file list.');
  const c=await caches.open(CACHE);await c.delete(MARKER);
  let count=0;for(const path of list){const url=absolute(path),res=await fetch(url,{cache:'reload'});if(!res.ok||res.type==='opaque')throw Error('Could not download '+path);await c.put(url,res);port.postMessage({release:RELEASE,type:'progress',done:++count,total:list.length})}
  await c.put(MARKER,new Response(RELEASE));return true;
 };
 pending=job();
 try{await pending;port.postMessage({release:RELEASE,type:'ready'})}
 catch(e){await caches.delete(CACHE);port.postMessage({release:RELEASE,type:'error',error:String(e.message||e)})}
 finally{pending=null}
}
self.addEventListener('message',event=>{
 const port=event.ports?.[0];if(!port)return;
 if(event.data?.type==='download')event.waitUntil(pack(port));
 if(event.data?.type==='status')event.waitUntil(ready().then(v=>port.postMessage({release:RELEASE,type:v?'ready':'empty'})));
 if(event.data?.type==='remove')event.waitUntil((async()=>{if(pending){port.postMessage({release:RELEASE,type:'error',error:'Wait for download to finish.'});return}await caches.delete(CACHE);port.postMessage({release:RELEASE,type:'empty'})})());
});
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||!u.href.startsWith(SCOPE))return;
 const local=u.pathname.slice(new URL(SCOPE).pathname.length)+u.search;
 const marine=/^marine-map\/(?:index\.html|data-license\.html|DATA-LICENSE\.md|build\.py|data\/marine-(?:geo|osm-extract)\.json|mesh\/marine\.(?:obj|mtl))$/.test(local)||local==='marine-map/';
 const colaba=marine||/^colaba-map\/(?:index\.html|app\.js|app\.bundle\.js|free-walk\.js|drive-network\.js|visuals\.js|data-license\.html|DATA-LICENSE\.md|README\.md|build\.py|data\/colaba-(?:geo|osm-extract)\.json|mesh\/colaba\.(?:obj|mtl)|vendor\/(?:three\.module\.js|THREE-LICENSE\.txt))$/.test(local)||local==='colaba-map/';
 // Never intercept real websites, server APIs, private data, or other releases.
 if(req.mode!=='navigate'&&!colaba&&!(/^(?:assets\/|bundle\.js\?v=|style\.css\?v=|manifest\.webmanifest$)/.test(local)))return;
 if(req.mode!=='navigate'&&!local.startsWith('assets/')&&u.searchParams.has('v')&&u.searchParams.get('v')!==RELEASE)return;
 if(req.mode==='navigate'&&!colaba&&u.pathname!==new URL(SCOPE).pathname&&u.pathname!==new URL('index.html',SCOPE).pathname)return;
 event.respondWith((async()=>{
  // Network first prevents stale models/JS when a fresh release is online.
  try{return await fetch(req)}catch(error){
   if(!await ready())throw error;
   const c=await caches.open(CACHE);
   const hit=await c.match(colaba?absolute(local==='colaba-map/'?'colaba-map/index.html':local==='marine-map/'?'marine-map/index.html':local):req.mode==='navigate'?absolute('index.html'):local.startsWith('assets/')?u.origin+u.pathname:req.url);
   if(hit)return hit;throw error;
  }
 })())
});
