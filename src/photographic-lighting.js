// CC0 photographic light probe: reflection and lighting only, never a city backdrop.
// A generated PMREM cubemap stays bounded by the 1K source. Existing lighting is
// kept if the browser uses weak GPU hardware or an asset cannot be read.
import * as THREE from 'three';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';
export async function photoStreetLighting(renderer,url){
 if(!renderer.capabilities.isWebGL2)return null;
 let source,generator;
 try{
  source=await new HDRLoader().loadAsync(url);
  source.mapping=THREE.EquirectangularReflectionMapping;
  generator=new THREE.PMREMGenerator(renderer);
  const target=generator.fromEquirectangular(source);
  target.texture.name='CC0 Wide Street 02 photographic reflection';
  return target;
 }catch(e){console.warn('Photographic lighting unavailable; retaining procedural reflections',e.message);return null;}
 finally{source?.dispose();generator?.dispose();}
}
