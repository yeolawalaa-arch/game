let registration;
const RELEASE='life-20270102-v29-photographic-lighting';
export function offlineSupported(){return 'serviceWorker' in navigator&&'caches' in window&&isSecureContext}
export async function offlineRequest(type,onProgress=()=>{}){
 if(!offlineSupported())throw Error('Offline installation requires a secure modern browser.');
 if(!registration){registration=await navigator.serviceWorker.register('service-worker.js',{scope:'./'});try{await registration.update()}catch{}}
 const update=registration.installing||registration.waiting;if(update&&update.state!=='activated')await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Offline installer update still pending. Try again.')),15000);update.addEventListener('statechange',()=>{if(update.state==='activated'||update.state==='redundant'){clearTimeout(timer);resolve()} });if(update.state==='activated'||update.state==='redundant'){clearTimeout(timer);resolve()}});
 const reg=await navigator.serviceWorker.ready;
 const worker=reg.active;if(!worker)throw Error('Offline installer is not ready.');
 return new Promise((resolve,reject)=>{
  const channel=new MessageChannel();let timeout;
  const finish=(fn,value)=>{clearTimeout(timeout);channel.port1.close();fn(value)};
  const reset=()=>{clearTimeout(timeout);timeout=setTimeout(()=>finish(reject,Error('Offline request timed out. Please retry.')),90000)};
  reset();channel.port1.onmessage=e=>{const d=e.data;reset();if(d.release!==RELEASE){finish(reject,Error('Offline installer version changed. Reload the game and retry.'));return}if(d.type==='progress')onProgress(d);else if(d.type==='error')finish(reject,Error(d.error));else if(d.type==='ready'||d.type==='empty')finish(resolve,d.type==='ready')};
  worker.postMessage({type},[channel.port2]);
 })
}
