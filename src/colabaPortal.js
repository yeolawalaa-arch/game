// Same-origin, bounded real-map district portal. The main life state never passes to the map.
// Caller owns game pause/save; the overlay owns iframe lifecycle and only accepts a validated token.
export function createColabaPortal({onClose}){
 let overlay=null,frame=null,token='',timer=null,opener=null,previousInert=false,previousDisplay='',district='colaba',ready=false,transferPending=false;
 const game=()=>document.getElementById('game');
 const clearReady=()=>{clearTimeout(timer);timer=null};
 const nameOf=d=>d==='marine'?'Marine Drive–Churchgate':'Colaba';
 const newToken=()=>globalThis.crypto?.randomUUID?.()||Array.from(globalThis.crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
 function transferNotice(text){const n=overlay?.querySelector('#colabaTransferNotice');if(n)n.textContent=text;}
 function loadDistrict(next){
  if(!overlay||!frame||!['colaba','marine'].includes(next))return false;clearReady();district=next;ready=false;transferPending=false;token=newToken();const name=nameOf(next),url=new URL(next==='marine'?'marine-map/index.html':'colaba-map/index.html',location.href);if(url.origin!==location.origin)return false;url.hash='mumbai-embed='+encodeURIComponent(token);
  overlay.setAttribute('aria-label','Explore real mapped '+name+' district');overlay.querySelector('#colabaPortalHeading').textContent='REAL '+name.toUpperCase()+' · MAPPED DISTRICT';frame.title='Interactive real '+name+' geographic district';const button=overlay.querySelector('#colabaTransfer');button.textContent='Visit '+nameOf(next==='marine'?'colaba':'marine');button.disabled=true;transferNotice('');
  let status=overlay.querySelector('#colabaPortalStatus');if(!status){status=document.createElement('div');status.id='colabaPortalStatus';status.setAttribute('role','status');overlay.append(status)}status.textContent='Loading the mapped '+name+' district…';frame.src=url.href;timer=setTimeout(()=>{const status=overlay?.querySelector('#colabaPortalStatus');if(status)status.textContent='Map not ready yet. Return to Mumbai Life and retry later if the connection or WebGL is unavailable.'},15000);return true;
 }
 function requestTransfer(){if(!ready||!frame||transferPending)return;transferPending=true;overlay.querySelector('#colabaTransfer').disabled=true;transferNotice('Checking that it is safe to transfer…');frame.contentWindow.postMessage({namespace:'mumbai-colaba-v1',token,type:'transfer-request'},location.origin);const current=token;setTimeout(()=>{if(overlay&&current===token&&transferPending){transferPending=false;overlay.querySelector('#colabaTransfer').disabled=false;transferNotice('Transfer unavailable. Try again.')}},4000)}
 function close(){
  if(!overlay)return false;clearReady();window.removeEventListener('message',message);
  const node=overlay;overlay=null;frame=null;token='';node.remove();if(game()){game().inert=previousInert;game().style.display=previousDisplay;}
  onClose?.();const fallback=document.getElementById('mapButton');
  if(opener?.isConnected&&opener.getClientRects().length)opener.focus();else fallback?.focus();opener=null;return true;
 }
 function message(e){
  if(!overlay||!frame||e.origin!==location.origin||e.source!==frame.contentWindow||e.data?.namespace!=='mumbai-colaba-v1'||e.data.token!==token)return;
  if(e.data.type==='ready'){clearReady();ready=true;overlay.querySelector('#colabaPortalStatus')?.remove();overlay.querySelector('#colabaTransfer').disabled=false;try{frame.focus()}catch{}}
  else if(e.data.type==='transfer-ok'&&ready&&transferPending)loadDistrict(district==='marine'?'colaba':'marine');
  else if(e.data.type==='transfer-blocked'&&ready&&transferPending){transferPending=false;overlay.querySelector('#colabaTransfer').disabled=false;transferNotice('Park and leave the car before changing districts.')}
  else if(e.data.type==='return')close();
 }
 function open(next='colaba'){
  if(overlay)return false;
  if(!['colaba','marine'].includes(next))return false;const name=nameOf(next);
  opener=document.activeElement;previousInert=!!game()?.inert;previousDisplay=game()?.style.display||'';
  overlay=document.createElement('section');overlay.id='colabaPortal';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','Explore real mapped '+name+' district');
  overlay.innerHTML=`<style>#colabaPortal{position:fixed;top:0;left:0;width:100dvw;height:100dvh;overflow:hidden;z-index:9999;display:flex;flex-direction:column;background:#102831;color:#edf7f9;font:14px/1.35 system-ui,sans-serif}#colabaPortalBar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px max(9px,env(safe-area-inset-right)) 6px max(9px,env(safe-area-inset-left));background:#112d36;border-bottom:1px solid #557582;flex:0 0 auto}#colabaPortalBar strong{color:#ffd37b;display:block;font-size:14px}#colabaPortalBar small{display:block;font-size:11px;color:#c1d4d9}#colabaPortalReturn{box-sizing:border-box;height:auto!important;min-height:48px!important;max-width:100%;flex:1 1 auto;font:700 13px system-ui;border:1px solid #b9e8d8;border-radius:8px;background:#a7e7ce;color:#102831;padding:7px 10px;cursor:pointer}#colabaPortalActions{display:flex;gap:6px;flex:0 0 auto}#colabaTransfer{min-height:48px;padding:7px 10px;border:1px solid #8bb5c1;border-radius:8px;color:#f1f7f8;background:#244954;font:700 12px system-ui;cursor:pointer}#colabaTransfer:disabled{opacity:.5}#colabaTransferNotice{position:absolute;top:68px;left:10px;right:10px;background:#17333df0;color:#ffd37b;text-align:center;padding:8px;border-radius:8px;z-index:3;pointer-events:none}#colabaTransferNotice:empty{display:none}@media(max-width:600px){#colabaPortalBar{flex-wrap:wrap;gap:3px}#colabaPortalActions{width:100%}#colabaPortalActions button{flex:1;min-height:42px!important;font-size:11px!important}#colabaTransferNotice{top:96px}}#colabaPortalStatus{position:absolute;top:60px;left:10px;right:10px;z-index:2;text-align:center;pointer-events:none;padding:8px;background:#17333df0;border-radius:8px}#colabaPortalFrame{display:block;width:100%;flex:1;min-height:0;min-width:0;border:0;background:#92adbd}@media(max-height:440px){#colabaPortalBar small{display:none}#colabaPortalBar strong{font-size:12px}}</style><header id="colabaPortalBar"><div><strong id="colabaPortalHeading"></strong><small>Free district transfer · no continuous road connection; your saved life is paused.</small></div><div id="colabaPortalActions"><button id="colabaTransfer" type="button" disabled>Visit other district</button><button id="colabaPortalReturn" type="button">← Return to Mumbai Life</button></div></header><div id="colabaTransferNotice" role="status"></div><div id="colabaPortalStatus" role="status">Loading the mapped ${name} district…</div><iframe id="colabaPortalFrame" title="Interactive real ${name} geographic district" referrerpolicy="same-origin" allow="camera 'none'; microphone 'none'; geolocation 'none'"></iframe>`;
  const node=overlay;frame=node.querySelector('iframe');node.querySelector('#colabaPortalReturn').onclick=close;node.querySelector('#colabaTransfer').onclick=requestTransfer;
  window.addEventListener('message',message);node.addEventListener('keydown',e=>{if(e.code==='Escape'){e.preventDefault();close()}});
  if(game()){game().inert=true;game().style.display='none';}document.body.append(node);node.querySelector('#colabaPortalReturn').focus();return loadDistrict(next);
 }
 return {open,close,get active(){return !!overlay}};
}
