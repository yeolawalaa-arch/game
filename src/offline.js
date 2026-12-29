let registration;
export function offlineSupported(){return 'serviceWorker' in navigator&&'caches' in window&&isSecureContext}
export async function offlineRequest(type,onProgress=()=>{}){
 if(!offlineSupported())throw Error('Offline installation requires a secure modern browser.');
 registration ||= await navigator.serviceWorker.register('service-worker.js',{scope:'./'});
 const reg=await navigator.serviceWorker.ready;
 const worker=reg.active;if(!worker)throw Error('Offline installer is not ready.');
 return new Promise((resolve,reject)=>{
  const channel=new MessageChannel();let timeout;
  const finish=(fn,value)=>{clearTimeout(timeout);channel.port1.close();fn(value)};
  const reset=()=>{clearTimeout(timeout);timeout=setTimeout(()=>finish(reject,Error('Offline request timed out. Please retry.')),90000)};
  reset();channel.port1.onmessage=e=>{const d=e.data;reset();if(d.type==='progress')onProgress(d);else if(d.type==='error')finish(reject,Error(d.error));else if(d.type==='ready'||d.type==='empty')finish(resolve,d.type==='ready')};
  worker.postMessage({type},[channel.port2]);
 })
}
