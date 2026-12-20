import * as T from 'three';
import {mergeBufferGeometries} from './vendor/BufferGeometryUtils.js';
import {disposeTree} from './environment.js';
import {modelCalibration} from './data.js?v=6';

// Reduce draw calls for the original zebra (hundreds of rigid meshes). Preserve
// the materials and baked world transforms; animated/skinned meshes are never merged.
function batchRigidModel(model){
  const meshes=[];model.updateMatrixWorld(true);
  model.traverse(o=>{if(o.isMesh)meshes.push(o)});
  if(meshes.length<25||meshes.some(m=>m.isSkinnedMesh||m.morphTargetInfluences||Array.isArray(m.material)))return model;
  const batches=new Map();
  for(const mesh of meshes){
    const g=mesh.geometry.clone().applyMatrix4(mesh.matrixWorld);
    if(mesh.matrixWorld.determinant()<0){
      // Mirrored nodes in the zebra require winding reversal after baking.
      if(!g.index)g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i));
      const index=g.index.array;for(let i=0;i<index.length;i+=3){const swap=index[i+1];index[i+1]=index[i+2];index[i+2]=swap;}
      const tangent=g.attributes.tangent;if(tangent&&tangent.itemSize===4)for(let i=0;i<tangent.count;i++)tangent.setW(i,-tangent.getW(i));
    }
    const sig=Object.keys(g.attributes).sort().map(k=>k+':'+g.attributes[k].itemSize+':'+g.attributes[k].array.constructor.name).join('|');
    const key=mesh.material.uuid+'|'+Boolean(g.index)+'|'+sig;
    if(!batches.has(key))batches.set(key,{material:mesh.material,geometries:[]});
    batches.get(key).geometries.push(g);
  }
  const result=new T.Group();
  for(const {material,geometries} of batches.values()){
    const g=geometries.length===1?geometries[0]:mergeBufferGeometries(geometries,false);
    if(g){result.add(new T.Mesh(g,material));if(geometries.length>1)geometries.forEach(x=>x.dispose());}
    else geometries.forEach(x=>result.add(new T.Mesh(x,material)));
  }
  const originals=new Set(meshes.map(m=>m.geometry));originals.forEach(g=>g.dispose());
  return result;
}
function optimizeZebraTextures(model){
  const maps=new Set(),others=new Set();
  model.traverse(o=>{for(const m of [].concat(o.material||[])){if(m.map)maps.add(m.map.source);for(const p of ['normalMap','roughnessMap','metalnessMap','aoMap'])if(m[p])others.add(m[p]);}});
  for(const tex of others){
    if(maps.has(tex.source))continue;
    const im=tex.image;if(!im||Math.max(im.width,im.height)<=512)continue;
    const c=document.createElement('canvas');const f=512/Math.max(im.width,im.height);c.width=Math.round(im.width*f);c.height=Math.round(im.height*f);
    c.getContext('2d').drawImage(im,0,0,c.width,c.height);tex.image=c;tex.needsUpdate=true;
  }
}
// Two source GLBs omit the metallic factor (glTF defaults it to 1).
// Wildlife skin is dielectric. Correct the implied metal without changing the texture.
export function correctWildlifeMaterials(model){
  model.traverse(o=>{for(const m of [].concat(o.material||[])){
    if(m.isMeshStandardMaterial&&m.metalness>=.99&&!m.metalnessMap){m.metalness=0;m.needsUpdate=true;}
  }});
}
// Measure actual visible posed vertices, not rest/bind-pose geometry boxes.
// Run only on model creation/placement, never in the render loop.
export function posedBounds(model){
  model.updateWorldMatrix(true,true);model.updateMatrixWorld(true);
  const box=new T.Box3(),v=new T.Vector3();
  model.traverseVisible(o=>{
    if(!o.isMesh)return;
    const p=o.geometry.attributes.position;if(!p)return;
    if(o.isSkinnedMesh)o.skeleton.update();
    for(let i=0;i<p.count;i++){
      v.fromBufferAttribute(p,i);
      if(o.isSkinnedMesh)o.boneTransform(i,v);
      box.expandByPoint(v.applyMatrix4(o.matrixWorld));
    }
  });
  return box;
}
export function calibrateModel(gltf,animal){
  let model=gltf.scene;correctWildlifeMaterials(model);
  if(animal.id==='zebra'){model=batchRigidModel(model);optimizeZebraTextures(model);}
  const calibration=modelCalibration[animal.id];
  const posed=posedBounds(model),raw=posed.getSize(new T.Vector3());
  if(!calibration||!Number.isFinite(raw[calibration.axis])||raw[calibration.axis]<.000001)throw Error('Invalid model dimensions');
  // A wrapper makes centering/scaling independent of the GLB's internal transforms.
  const wrapper=new T.Group();wrapper.add(model);
  const scale=calibration.meters/raw[calibration.axis];
  wrapper.scale.setScalar(scale);
  const center=posed.getCenter(new T.Vector3());
  wrapper.position.set(-center.x*scale,-posed.min.y*scale,-center.z*scale);
  const size=raw.multiplyScalar(scale);
  return {model:wrapper,size,scale,calibration};
}
export function buildExhibit(gltf,animal,placement,shadowTemplate,ringTemplate){
  const {model,size,calibration}=calibrateModel(gltf,animal);
  const root=new T.Group();root.name='exhibit-'+animal.id;root.userData.animalId=animal.id;root.add(model);
  const shadow=shadowTemplate.clone();shadow.geometry=shadowTemplate.geometry.clone();shadow.material=shadowTemplate.material.clone();shadow.material.map=shadowTemplate.material.map.clone();shadow.material.map.needsUpdate=true;
  shadow.scale.set(Math.max(.2,size.x*.64),Math.max(.2,size.z*.64),1);
  const ring=ringTemplate.clone();ring.geometry=ringTemplate.geometry.clone();ring.material=ringTemplate.material.clone();ring.scale.set(Math.max(.32,size.x*.65),Math.max(.32,size.z*.65),1);ring.visible=false;
  root.add(shadow,ring);root.position.set(placement[0],0,placement[1]);root.rotation.y=placement[2];
  root.updateMatrixWorld(true);
  return {animal,root,model,ring,size,calibration,bounds:posedBounds(model)};
}
// One GLB at a time. On timeout reject; if the network later returns, dispose it.
export function loadGLB(loader,url,onProgress,timeout=26000){
  return new Promise((resolve,reject)=>{
    let settled=false;const timer=setTimeout(()=>{settled=true;reject(Error('Model load timed out'));},timeout);
    loader.load(url,gltf=>{if(settled){disposeTree(gltf.scene);return;}settled=true;clearTimeout(timer);resolve(gltf);},onProgress,e=>{if(settled)return;settled=true;clearTimeout(timer);reject(e);});
  });
}
const hitPoint=new T.Vector3();
export function pickExhibit(ray,entries,precise=false){
  const candidates=[];
  for(const entry of entries.values()){
    if(!entry.root.visible)continue;
    const hit=ray.ray.intersectBox(entry.bounds,hitPoint);
    if(hit)candidates.push({entry,distance:ray.ray.origin.distanceTo(hit)});
  }
  candidates.sort((a,b)=>a.distance-b.distance);
  if(!precise)return candidates[0]||null;
  let nearest=null;
  for(const c of candidates){
    const hits=ray.intersectObject(c.entry.model,true);
    if(hits.length&&(!nearest||hits[0].distance<nearest.distance))nearest={entry:c.entry,distance:hits[0].distance};
  }
  return nearest;
}
