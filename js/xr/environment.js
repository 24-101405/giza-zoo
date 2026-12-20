import * as T from 'three';
import {habitats,animals,exhibits} from './data.js';

// A photographic sphere provides the distant landscape; a small textured,
// metre-scale 3D floor and vegetation provide depth in stereoscopic VR.
const settings={
  savannah:{ground:'brown_mud_dry',sky:0xb7c6d4,soilColor:0x9e937d,grass:0xc7a66b,density:850,rotation:.15,light:0xffe0ad},
  amazonia:{ground:'forest_floor',sky:0x758f77,soilColor:0x939b7a,grass:0x769548,density:450,rotation:.15,light:0xd7eccd},
  wetlands:{ground:'brown_mud_dry',sky:0xc6cfcd,soilColor:0x9e9475,grass:0xa1a660,density:540,rotation:1.5,light:0xffe4b0},
  'wild-egypt':{ground:'gravelly_sand',sky:0xb5cbd4,soilColor:0xcab89a,grass:0x9d9561,density:120,rotation:.5,light:0xffe7bf},
  'asian-forest':{ground:'forest_floor',sky:0x647f68,soilColor:0x9a9d7f,grass:0x72994e,density:590,rotation:1.1,light:0xe4f0d5},
};
export function makeHabitat(key, scene){
  const s=settings[key]||settings.savannah, forest=key==='amazonia'||key==='asian-forest', desert=key==='wild-egypt';
  const group=new T.Group();group.name='habitat-'+key;
  scene.background=new T.Color(s.sky);scene.fog=null;
  const keyLight=scene.getObjectByName('wildlife-sun');
  if(keyLight){keyLight.color.setHex(s.light);keyLight.intensity=forest?1.1:1.45;}
  const rng=(()=>{let seed=719;return ()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)})();
  const wetland=key==='wetlands';const clearings=Object.entries(exhibits[key]||{}).map(([id,p])=>({x:p[0],z:p[1],radius:Math.max(1.1,(animals.find(a=>a.id===id)?.height||1)*.6+.75)}));
  const nearExhibit=(x,z)=>clearings.some(c=>Math.hypot(x-c.x,z-c.z)<c.radius);
  const loader=new T.TextureLoader();
  const pending=[];
  function texture(url,material,slot,options={}){
    pending.push(new Promise(resolve=>{
      loader.load(url,tex=>{
        if(group.userData.disposed){tex.dispose();resolve(false);return;}
        tex.encoding=T.sRGBEncoding;tex.anisotropy=4;
        if(options.repeat){tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(options.repeat,options.repeat);}
        material[slot]=tex;if(options.color)material.color.setHex(options.color);
        material.needsUpdate=true;resolve(true);
      },undefined,()=>resolve(false));
    }));
  }
  const panoMaterial=new T.MeshBasicMaterial({color:s.sky,side:T.BackSide,fog:false,toneMapped:false,depthWrite:false});
  const sphere=new T.Mesh(new T.SphereGeometry(75,64,40),panoMaterial);
  sphere.name='photographic-panorama';sphere.position.y=1.65;sphere.rotation.y=s.rotation; sphere.renderOrder=-100;group.add(sphere);
  texture('assets/xr/panoramas/'+key+'.webp',panoMaterial,'map',{color:0xffffff});

  // Blend the real-time ground into the actual photo instead of showing a hard
  // circular boundary. All model feet remain at y=0.
  const floorMat=new T.MeshStandardMaterial({color:s.soilColor,roughness:1,transparent:true,alphaTest:.015,depthWrite:true});
  // Three r146 shares texture transforms between map and alphaMap, so fade
  // from local metre coordinates instead of a repeated alpha texture.
  floorMat.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 vFloorPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvFloorPoint=position.xz;');
    shader.fragmentShader='varying vec2 vFloorPoint;\n'+shader.fragmentShader.replace('#include <alphamap_fragment>','#include <alphamap_fragment>\ndiffuseColor.a *= 1.0 - smoothstep(11.0, 21.0, length(vFloorPoint));');
  };
  floorMat.customProgramCacheKey=()=> 'ground-fade-1';
  const ground=new T.Mesh(new T.CircleGeometry(21,72).rotateX(-Math.PI/2),floorMat);
  ground.name='ground';ground.renderOrder=-5;group.add(ground);
  texture('assets/xr/ground/'+s.ground+'.webp',floorMat,'map',{repeat:16,color:s.soilColor});

  const dummy=new T.Object3D();
  function instances(geometry,material,coords){
    const m=new T.InstancedMesh(geometry,material,coords.length);
    coords.forEach(([x,y,z,sx,sy,sz,rot],i)=>{dummy.position.set(x,y,z);dummy.scale.set(sx,sy,sz);dummy.rotation.set(0,rot||0,0);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);});
    m.instanceMatrix.needsUpdate=true;group.add(m);return m;
  }
  // Near-field foliage is kept low and away from the animal's exhibit zone.
  const grass=[];
  for(let i=0;i<s.density;i++){
    const a=rng()*Math.PI*2,r=2.6+Math.sqrt(rng())*13,x=Math.cos(a)*r,z=Math.sin(a)*r;
    if((Math.abs(x)<2.7&&z<4&&z>-11)||nearExhibit(x,z)||(wetland&&((x+3.7)/5)**2+((z+12)/3)**2<1.1))continue;
    const h=(forest?.25:wetland?.28:.12)+rng()*(forest?.52:wetland?.54:.24);
    grass.push([x,h/2,z,h*(forest?1.5:1.2),h,h,rng()*6.28]);
  }
  const foliage=document.createElement('canvas');foliage.width=foliage.height=256;const fc2=foliage.getContext('2d');
  // Leaf/grass silhouettes (alpha-tested instanced cards; no extra texture loads).
  for(let i=0;i<(forest?17:41);i++){
    const x=105+rng()*46,end=x+(rng()-.5)*185,top=20+rng()*155,mid=(x+end)/2;
    fc2.fillStyle=new T.Color(s.grass).multiplyScalar(.65+rng()*.45).getStyle();
    fc2.beginPath();fc2.moveTo(x,253);
    if(forest){fc2.quadraticCurveTo(mid-25,top+10,end,top);fc2.quadraticCurveTo(mid+30,top+45,x,253);}
    else{fc2.quadraticCurveTo(mid-6,top+40,end,top);fc2.quadraticCurveTo(mid+4,top+50,x+4,253);}
    fc2.fill();
  }
  const foliageTex=new T.CanvasTexture(foliage);foliageTex.encoding=T.sRGBEncoding;
  const foliageMat=new T.MeshStandardMaterial({map:foliageTex,alphaTest:.38,side:T.DoubleSide,roughness:1});
  instances(new T.PlaneGeometry(1,1),foliageMat,grass);
  instances(new T.PlaneGeometry(1,1).rotateY(Math.PI/2),foliageMat,grass);
  const stones=[];
  for(let i=0;i<(desert?70:26);i++){
    const a=rng()*6.28,r=4+rng()*12,x=Math.cos(a)*r,z=Math.sin(a)*r;
    if((Math.abs(x)<3&&z<3&&z>-12)||nearExhibit(x,z)||(wetland&&((x+3.7)/5)**2+((z+12)/3)**2<1.1))continue;
    const q=.08+rng()*(desert?.82:.4);stones.push([x,q*.13,z,q,q*.4,q*.75,rng()*6.28]);
  }
  const rockMat=new T.MeshStandardMaterial({color:desert?0x968570:0x716b56,roughness:1});
  instances(new T.DodecahedronGeometry(1,1),rockMat,stones);

  // Local, subtle water feature beside wetland displays (not a painted sky disc).
  if(key==='amazonia'||wetland){
    const wx=wetland?-3.7:-5.4,wz=wetland?-12:-6.5,rx=wetland?5:3.4,rz=wetland?3:2;
    const waterMat=new T.MeshStandardMaterial({color:forest?0x506252:0x6c7665,roughness:.5,metalness:.1,transparent:true,opacity:.87,depthWrite:false});
    const water=new T.Mesh(new T.CircleGeometry(1,64).rotateX(-Math.PI/2),waterMat);
    water.scale.set(rx,1,rz);water.position.set(wx,.022,wz);group.add(water);
    const ripples=[];
    for(let i=0;i<6;i++){
      const m=new T.Mesh(new T.RingGeometry(.985,1,40).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xc5c9aa,transparent:true,opacity:.07,side:T.DoubleSide,depthWrite:false}));
      m.position.set(wx+(rng()-.5)*2.7,.03,wz+(rng()-.5)*1.1);m.scale.setScalar(.15+rng()*.45);group.add(m);ripples.push(m);
    }
    group.userData.animate=t=>ripples.forEach((m,i)=>{m.material.opacity=.04+.04*(1+Math.sin(t*.9+i))*.5;});
  }
  group.userData.ready=Promise.all(pending);
  scene.add(group);return group;
}
export function disposeTree(object){
  object.userData.disposed=true;
  const materials=new Set(),geometries=new Set(),textures=new Set();
  object.traverse(o=>{if(o.geometry)geometries.add(o.geometry);for(const m of [].concat(o.material||[])){materials.add(m);for(const value of Object.values(m))if(value?.isTexture)textures.add(value);}});
  textures.forEach(t=>t.dispose());materials.forEach(m=>m.dispose());geometries.forEach(g=>g.dispose());object.removeFromParent();
}
