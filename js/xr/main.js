import * as T from 'three';
import {GLTFLoader} from './vendor/GLTFLoader.js';
import {OrbitControls} from './vendor/OrbitControls.js';
import {animals,habitats,exhibits,documentaries,modelCalibration} from './data.js?v=6';
import {buildExhibit,loadGLB,pickExhibit,calibrateModel,posedBounds} from './world.js?v=6';
import {makeHabitat,disposeTree} from './environment.js';
import {stickAxes,walkDelta,constrainWalk} from './locomotion.js?v=7';

const $=id=>document.getElementById(id), kind=document.body.dataset.kind, ar=kind==='ar', query=new URLSearchParams(location.search);
const quickLook=$('quick-look');
const appleMobile=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let nativeAR=false,nativeAssetId='',nativeAssetPending=false,nativeAssetURL='',nativeAbort=null;
if(ar&&quickLook){try{nativeAR=quickLook.relList.supports('ar')||appleMobile;}catch{nativeAR=appleMobile;}}
const get=(key,fallback)=>{try{return localStorage.getItem(key)||fallback}catch{return fallback}};
const save=(key,value)=>{try{localStorage.setItem(key,value)}catch{}};
let lang=get('giza-language','en')==='ar'?'ar':'en', mode=get('giza-exploration-mode','explorer');
const tr=(en,arabic)=>lang==='ar'?arabic:en;
let habitat=Object.hasOwn(habitats,query.get('habitat'))?query.get('habitat'):'savannah';
let animal=animals.find(a=>a.id===query.get('id'))||animals.find(a=>a.id===habitats[habitat].animals[0]);
if(ar===false&&!habitats[habitat].animals.includes(animal.id))animal=animals.find(a=>a.id===habitats[habitat].animals[0]);
const list=()=>ar?animals:habitats[habitat].animals.map(id=>animals.find(a=>a.id===id));
let tab='habitat', ready=false, loadVersion=0, sound=true, support=false, lastError='', cameraMode=false, placed=false, pending='xr';
let scene,camera,renderer,controls,environment,animalRoot,animalModel,shadow,selectionRing,reticle,menu,panel,xrSession,hitSource,animationMixer,menuVisible=true,panelTab='habitat',videoOpen=false;
let arSize=null;
let walkMode=false,cleanView=false,walkYaw=0,walkPitch=0,walkKeys=new Set(),baseVRSpace=null,walkOffset=new T.Vector3(),lastMenuViewer=new T.Vector3(999,999,999);
let exitToWebsite=false,pressedKey='',pressedUntil=0,selectionUntil=0,animalHover=false,animalBounds=new T.Box3(),panelPosition=0,menuDirty=true,hoverKey='',lastFrame=0,clockSeconds=0,loadTimer,stream;
T.ColorManagement.legacyMode=false;
const loader=new GLTFLoader(), ray=new T.Raycaster(), tmpMat=new T.Matrix4(), tmpVec=new T.Vector3(), forward=new T.Vector3(), facing=new T.Quaternion(), controllers=[];
const call=$('animal-call'),docFrame=$('documentary-player');call.volume=.72;
const worldEntries=new Map();let worldGroup=null,hoveredId='',dwellId='',dwellSince=0,lastDwellId='',pendingDocumentary=false;
let callState='idle',callVersion=0,callTimer,callAnimal='';
function callLabel(){return callState==='playing'?tr('■ Stop sound','■ أوقف الصوت'):callState==='loading'?tr('■ Cancel loading','■ ألغِ التحميل'):tr('♪ Listen to animal','♪ استمع للحيوان');}
function callMessage(){return callState==='loading'?tr('Loading recording…','جاري تحميل التسجيل…'):callState==='playing'?tr('Playing wildlife recording','يتم تشغيل تسجيل الحيوان'):callState==='error'?tr('Could not play. Select Listen to retry.','تعذر التشغيل. حاول مرة أخرى.'):'';}
function updateCallUI(){
 $('animal-sound').textContent=callLabel();$('animal-sound').setAttribute('aria-pressed',String(callState==='playing'||callState==='loading'));
 $('call-status').textContent=callMessage();$('call-status').hidden=callState==='idle';menuDirty=true;
}
function stopCall(){
 callVersion++;clearTimeout(callTimer);callState='idle';callAnimal='';call.pause();call.removeAttribute('src');call.load();updateCallUI();
}
function toggleSound(){sound=!sound;if(!sound){stopCall();}sync();}
function toggleCall(){
 if(callState==='playing'||callState==='loading'){stopCall();return;}
 if(!sound){sound=true;sync();}
 if(videoOpen)closeStory();
 const token=++callVersion;callAnimal=animal.id;callState='loading';updateCallUI();
 call.src='assets/audio/'+animal.id+'.mp3';
 const failure=()=>{if(token!==callVersion)return;stopCall();callState='error';updateCallUI();};
 clearTimeout(callTimer);callTimer=setTimeout(failure,12000);
 // Keep play() within the trigger/click handler to preserve user activation.
 call.play().then(()=>{if(token!==callVersion)return;clearTimeout(callTimer);callState='playing';updateCallUI();}).catch(failure);
}
call.addEventListener('ended',()=>{if(callAnimal)stopCall();});
call.addEventListener('error',()=>{if(callAnimal){stopCall();callState='error';updateCallUI();}});

let audioContext,toastTimer;
function note(en,arabic){$('toast').textContent=tr(en,arabic);$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,3600);}
function feedback(controller,placedFeedback=false){if(!sound)return;try{audioContext??=new (window.AudioContext||window.webkitAudioContext)();audioContext.resume().catch(()=>{});const o=audioContext.createOscillator(),g=audioContext.createGain();o.frequency.value=placedFeedback?530:760;g.gain.setValueAtTime(.045,audioContext.currentTime);g.gain.exponentialRampToValueAtTime(.0001,audioContext.currentTime+.11);o.connect(g).connect(audioContext.destination);o.start();o.stop(audioContext.currentTime+.12)}catch{}}
function pulse(controller,intensity=.30){try{const gamepad=controller?.userData.input?.gamepad;const actuator=gamepad?.hapticActuators?.[0];if(actuator)Promise.resolve(actuator.pulse(intensity,70)).catch(()=>{});else gamepad?.vibrationActuator?.playEffect?.('dual-rumble',{duration:70,strongMagnitude:intensity,weakMagnitude:intensity})?.catch?.(()=>{});}catch{}}
function sizeLabel(){
 const c=modelCalibration[animal.id];
 return tr(c.kind==='height'?'Approx. model height: ':'Approx. model length: ',c.kind==='height'?'ارتفاع النموذج التقريبي: ':'طول النموذج التقريبي: ')+c.meters.toFixed(2)+' m';
}
const field=(key)=> key==='fact'?(mode==='kids'?animal.kids[lang]:mode==='research'?animal.research[lang]:animal.fact[lang]):animal[key+(lang==='ar'?'Ar':'')];
function selectOptions(){
 $('habitat').replaceChildren(...Object.entries(habitats).map(([id,h])=>new Option(h[lang],id,id===habitat,id===habitat)));
 $('animal').replaceChildren(...list().map(a=>new Option(a[lang],a.id,a.id===animal.id,a.id===animal.id)));
}
function updateNativeCaption(){
 if(!quickLook)return;
 quickLook.dataset.caption=nativeAssetPending?tr('Preparing AR…','جاري تجهيز الواقع المعزز'):tr('View in AR','عرض بالواقع المعزز');
 quickLook.setAttribute('aria-disabled',String(nativeAssetPending));
}
async function prepareQuickLook(id){
 if(!nativeAR||nativeAssetId===id)return;
 nativeAssetId=id;nativeAbort?.abort();if(nativeAssetURL){URL.revokeObjectURL(nativeAssetURL);nativeAssetURL='';}
 const abort=new AbortController();nativeAbort=abort;const path='assets/ar/'+id+'.usdz',fragment='#allowsContentScaling=0';
 quickLook.href=path+fragment;quickLook.removeAttribute('download');nativeAssetPending=true;updateNativeCaption();
 const timer=setTimeout(()=>abort.abort(),18000);
 try{
  const mime='model/vnd.usdz+zip';let detected='';
  try{const head=await fetch(path,{method:'HEAD',signal:abort.signal});if(head.ok)detected=(head.headers.get('content-type')||'').split(';')[0].trim().toLowerCase();}catch(e){if(abort.signal.aborted)throw e;}
  // Some static hosting services return application/octet-stream. A typed local
  // blob keeps the native Quick Look handoff usable even with that MIME header.
  if(detected!==mime){
   const response=await fetch(path,{signal:abort.signal});if(!response.ok)throw Error('USDZ file unavailable');
   const bytes=await response.arrayBuffer();const sig=new Uint8Array(bytes,0,Math.min(4,bytes.byteLength));
   if(sig[0]!==80||sig[1]!==75||sig[2]!==3||sig[3]!==4)throw Error('Invalid USDZ package');
   if(nativeAbort!==abort)return;
   nativeAssetURL=URL.createObjectURL(new Blob([bytes],{type:mime}));
   quickLook.href=nativeAssetURL+fragment;quickLook.download=id+'.usdz';
  }
 }catch(e){if(nativeAbort===abort&&!abort.signal.aborted)console.warn('Quick Look preparation:',e.message);}
 finally{clearTimeout(timer);if(nativeAbort===abort){nativeAssetPending=false;updateNativeCaption();}}
}
function sync(){
 document.documentElement.lang=lang;document.body.dir=lang==='ar'?'rtl':'ltr';$('language').textContent=tr('العربية','English');
 document.querySelectorAll('[data-en]').forEach(el=>el.textContent=el.dataset[lang]);
 $('scene-title').textContent=ar?tr('Bring the wild home.','أحضر البرية إلى منزلك.'):habitats[habitat][lang];
 $('kind-label').textContent=ar?'AR':'VR';$('intro-copy').textContent=ar?tr('Drag to inspect, then place a life-sized animal on a detected floor with compatible AR.','ضع حيواناً بالحجم الطبيعي على أرضية مكتشفة باستخدام جهاز متوافق.'):tr('Explore '+list().length+' life-sized '+(list().length===1?'animal':'animals')+' in this world. Point at an animal in VR or click it here to open its field notes.','استكشف '+list().length+' حيوانات بالحجم الطبيعي. وجّه المؤشر إلى الحيوان أو انقر عليه لعرض معلوماته.');
 $('name').textContent=animal[lang];$('species').textContent=animal.scientific;$('size').textContent=sizeLabel();
 $('information').textContent=field(tab);$('video-title').textContent=animal[lang]+' / '+tr('Wildlife documentary','فيلم وثائقي عن الحياة البرية');
 $('enter').textContent=ar?tr('Enter AR','ادخل الواقع المعزز'):tr('Enter VR','ادخل الواقع الافتراضي');
 $('compatibility').textContent=support?tr('Immersive mode available on this device.','الوضع الغامر متاح على هذا الجهاز.'):tr('This browser/device may not support immersive '+kind.toUpperCase()+'. The 3D preview still works.','قد لا يدعم هذا الجهاز الوضع الغامر. المعاينة ثلاثية الأبعاد متاحة.');
 if(ar&&quickLook){
   quickLook.hidden=!nativeAR;if(nativeAR)prepareQuickLook(animal.id);updateNativeCaption();
   quickLook.setAttribute('aria-label',tr('View '+animal.en+' in real-world AR','عرض '+animal.ar+' في الواقع المعزز'));
   quickLook.querySelector('img').src='assets/images/'+animal.portrait;
   $('enter').hidden=nativeAR&&!support;
   if(nativeAR)$('compatibility').textContent=tr('iPhone / iPad: tap View in AR for Apple Quick Look. Find a clear, flat floor. The field notes remain on this page.','اضغط عرض بالواقع المعزز لفتح Apple Quick Look. ابحث عن أرضية مستوية. تبقى المعلومات هنا.');
 }
 if(!ar){$('walk').textContent=walkMode?tr('Exit walk','إنهاء التجول'):tr('Desktop VR / Walk','تجول بالواقع الافتراضي');$('clean-view').textContent=cleanView?tr('Show controls','إظهار الأدوات'):tr('Clean view','عرض نظيف');$('walk-hint').textContent=tr('WASD / arrows · Click scene to look · E / click to interact · Esc releases mouse','WASD أو الأسهم · انقر للنظر · E للتفاعل · Esc لتحرير المؤشر');}
 $('sound').textContent=sound?tr('Sound on','الصوت يعمل'):tr('Sound off','الصوت متوقف');
 $('safety-copy').textContent=ar?tr('Use a clear, well-lit floor area. Large animals may extend far beyond your room; view them from a safe distance.','استخدم أرضية واضحة ومضاءة. قد تتجاوز الحيوانات الكبيرة مساحة غرفتك؛ شاهدها من مسافة آمنة.'):tr('Stay seated or stand in a clear area with enough space to extend your arms safely. No physical walking is required. Move virtually with the left thumbstick; stop if you feel uncomfortable. Turn your head and point the controller to explore.','اجلس أو قف في مساحة آمنة تكفي لمد الذراعين. لا يلزم المشي. حرك رأسك واستخدم وحدة التحكم.');
 $('back').href=query.get('from')==='animal'?'animal.html?id='+animal.id:'experiences.html#'+kind;
 selectOptions();menuDirty=true;updateCallUI();
}
function loading(message,progress=0,error=false){$('loading').hidden=false;$('load-message').textContent=message;$('progress').value=progress;$('retry').hidden=!error;}
function finish(){ready=true;$('loading').hidden=true;$('enter').disabled=false;menuDirty=true;}
function fail(message){ready=false;lastError=message;clearTimeout(loadTimer);loading(message,0,true);$('enter').disabled=true;menuDirty=true;}
function resetWalkCamera(){
 camera.position.set(0,1.65,2.5);walkYaw=walkPitch=0;camera.rotation.order='YXZ';camera.rotation.set(0,0,0);camera.updateMatrixWorld(true);
}
function setWalkMode(on){
 if(ar||xrSession)return;walkMode=on;walkKeys.clear();controls.enabled=!on;
 $('walk').setAttribute('aria-pressed',String(on));$('walk-hint').hidden=!on;
 document.body.classList.toggle('desktop-expedition',on); if(on){resetWalkCamera();closeAnimalPanel(false);$('detail').hidden=true;hoveredId=dwellId=lastDwellId=closedDwellId='';mapVisible=true;document.body.classList.remove('expedition-map-hidden');setCleanView(false);}else{if(document.pointerLockElement===renderer.domElement)document.exitPointerLock();closeAnimalPanel(false);resetCamera();}sync();
}
function setCleanView(on){cleanView=on;document.body.classList.toggle('clean-view',on);$('clean-view')?.setAttribute('aria-pressed',String(on));sync();}
function inputAxes(){
 const k=walkKeys;
 return [(Number(k.has('KeyD')||k.has('ArrowRight'))-Number(k.has('KeyA')||k.has('ArrowLeft'))),(Number(k.has('KeyS')||k.has('ArrowDown'))-Number(k.has('KeyW')||k.has('ArrowUp')))];
}
const moveCodes=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight']);
window.addEventListener('keydown',e=>{
 if(ar||e.ctrlKey||e.metaKey||e.altKey||e.target?.closest?.('input,select,textarea,dialog'))return;
 if(e.code==='Escape'&&walkMode&&!xrSession){walkKeys.clear();return;}
 if(e.code==='KeyE'&&walkMode&&!xrSession&&!e.repeat&&!videoOpen){desktopInteract();e.preventDefault();return;}
 if(e.code==='KeyF'&&!e.repeat&&!xrSession){setCleanView(!cleanView);return;}
 if((walkMode||xrSession)&&moveCodes.has(e.code)){walkKeys.add(e.code);e.preventDefault();}
});
window.addEventListener('keyup',e=>walkKeys.delete(e.code));window.addEventListener('blur',()=>walkKeys.clear());
function movement(position,orientation,x,y,dt){
 const look=new T.Vector3(0,0,-1).applyQuaternion(orientation);
 const yaw=Math.atan2(-look.x,-look.z);
 return constrainWalk(position,walkDelta(x,y,yaw,dt),[...worldEntries.values()].map(e=>e.bounds));
}
function desktopWalk(dt){
 if(!walkMode||!ready||videoOpen||$('safety-dialog').open)return;
 const [x,y]=inputAxes();if(!x&&!y)return;
 const [dx,dz]=movement(camera.position,camera.quaternion,x,y,dt);camera.position.x+=dx;camera.position.z+=dz;camera.updateMatrixWorld(true);
}
function resetVRWalk(){
 walkOffset.set(0,0,0);walkKeys.clear();if(baseVRSpace)renderer.xr.setReferenceSpace(baseVRSpace);needsPosition=true;lastMenuViewer.set(999,999,999);
}
function xrWalk(dt){
 if(!baseVRSpace||!ready||videoOpen||ar)return;
 let [x,y]=inputAxes();
 if(!x&&!y){
   const sources=Array.from(xrSession.inputSources||[]).filter(s=>s.gamepad);
   sources.sort((a,b)=>Number(b.handedness==='left')-Number(a.handedness==='left'));
   for(const src of sources){[x,y]=stickAxes(src.gamepad);if(x||y)break;}
 }
 if(!x&&!y)return;
 const [dx,dz]=movement(viewerPosition,viewerOrientation,x,y,dt);if(!dx&&!dz)return;
 walkOffset.x+=dx;walkOffset.z+=dz;
 // Offsetting the origin by the inverse translation moves the tracked viewer and controllers together.
 renderer.xr.setReferenceSpace(baseVRSpace.getOffsetReferenceSpace(new XRRigidTransform({x:-walkOffset.x,y:0,z:-walkOffset.z})));
}
function resetCamera(){if(!ar){if(walkMode){resetWalkCamera();return;}camera.position.set(0,2.55,5.2);controls.target.set(0,1.35,-5.6);controls.update();return;}const h=arSize?.y||animal.height,mobile=innerWidth<720,d=Math.max(1.65,h*1.8,(arSize?Math.max(arSize.x,arSize.z):0)*1.45)*(mobile?1.36:1);camera.position.set(d*.45,Math.max(.62,h*.83),d);controls.target.set(0,Math.max(.24,h*(mobile?.60:.48)),0);controls.update();}
async function loadWorld(){
 const request=++loadVersion,roster=list(),worldId=habitat;
 ready=false;lastError='';placed=false;stopCall();closeStory();$('enter').disabled=true;
 hoveredId=dwellId=lastDwellId='';if(worldGroup)disposeTree(worldGroup);
 worldEntries.clear();if(panel&&!ar)closeAnimalPanel(false);worldGroup=new T.Group();worldGroup.name='wildlife-world-'+worldId;scene.add(worldGroup);
 const group=worldGroup,failed=[];
 if(!xrSession)resetCamera();loading(tr('Preparing '+habitats[worldId].en+'…','جاري تجهيز الرحلة…'),3);menuDirty=true;
 for(let i=0;i<roster.length;i++){
   if(request!==loadVersion)return;
   const species=roster[i],msg=tr('Loading '+species.en+' ('+(i+1)+'/'+roster.length+')…','جاري تحميل '+species.ar+' ('+(i+1)+'/'+roster.length+')…');
   loading(msg,Math.round(4+i/roster.length*89));menuDirty=true;
   try{
     const gltf=await loadGLB(loader,'assets/models/'+species.id+'.glb',event=>{if(request===loadVersion&&event.total){$('progress').value=Math.min(93,Math.round(4+(i+event.loaded/event.total)/roster.length*89));menuDirty=true;}});
     if(request!==loadVersion){disposeTree(gltf.scene);return;}
     try{
       const entry=buildExhibit(gltf,species,exhibits[worldId][species.id],shadow,selectionRing);
       group.add(entry.root);entry.root.updateMatrixWorld(true);entry.bounds=posedBounds(entry.model);worldEntries.set(species.id,entry);
     }catch(error){disposeTree(gltf.scene);throw error;}
   }catch(error){if(request!==loadVersion)return;failed.push(species[lang]);console.error('Failed exhibit',species.id,error);}
 }
 if(request!==loadVersion)return;
 if(failed.length){fail(tr('Could not load: '+failed.join(', ')+'. Retry this world.','تعذر تحميل بعض الحيوانات. أعد المحاولة.'));return;}
 loading(tr('Preparing habitat…','جاري تجهيز الموطن…'),96);menuDirty=true;
 if(environment?.userData.ready)await Promise.race([environment.userData.ready,new Promise(resolve=>setTimeout(resolve,4500))]);
 if(request!==loadVersion)return;
 if(environment)environment.userData.loaded=true;placed=true;finish();sync();if(!xrSession&&!walkMode)selectWorldAnimal(animal.id);
}
function loadAnimal(){
 if(!ar){loadWorld();return;}
 const request=++loadVersion;ready=false;lastError="";placed=false;closeStory();stopCall();$('enter').disabled=true;
 arSize=null;if(animalModel){disposeTree(animalModel);animalModel=null;}if(animationMixer){animationMixer.stopAllAction();animationMixer=null;}
 animalRoot.visible=false;loading(tr('Loading '+animal.en+'…','جاري تحميل '+animal.ar+'…'),5);menuDirty=true;clearTimeout(loadTimer);
 loadTimer=setTimeout(()=>{if(request===loadVersion&&!ready){loadVersion++;fail(tr('Model loading timed out. Retry or choose another animal.','انتهت مهلة التحميل. أعد المحاولة أو اختر حيواناً آخر.'));}},30000);
 loader.load('assets/models/'+animal.id+'.glb',gltf=>{
   if(request!==loadVersion){disposeTree(gltf.scene);return;}clearTimeout(loadTimer);
   try{
    const {model,size}=calibrateModel(gltf,animal);arSize=size;
    animalRoot.add(model);animalModel=model;animalRoot.rotation.set(0,0,0);animalRoot.position.set(0,0,0);
    shadow.scale.set(Math.max(.2,size.x*.64),Math.max(.2,size.z*.64),1);
    selectionRing.scale.set(Math.max(.32,size.x*.65),Math.max(.32,size.z*.65),1);selectionRing.visible=false;
    // Avoid locomotion/root-motion animations: models stay anchored at their measured size.
    if(xrSession){if(ar){animalRoot.visible=false;reticle.visible=false;}else{setVRAnimal();}}else{animalRoot.visible=!cameraMode;resetCamera();}
    refreshBounds();
    const sceneReady=environment?.userData.ready;
    if(sceneReady&&!environment.userData.loaded){
      loading(tr('Preparing habitat…','جاري تجهيز الموطن…'),96);menuDirty=true;
      const currentEnvironment=environment;
      Promise.race([sceneReady,new Promise(resolve=>setTimeout(resolve,4500))]).then(()=>{
        if(request!==loadVersion)return;currentEnvironment.userData.loaded=true;finish();sync();
      });
    }else{finish();sync();}
   }catch(e){disposeTree(gltf.scene);fail(tr('Could not prepare 3D model.','تعذر تجهيز النموذج.'));console.error(e)}
 },event=>{if(request===loadVersion&&event.total>0){const p=Math.min(95,Math.round(event.loaded/event.total*90)+5);$('progress').value=p;menuDirty=true;}},e=>{if(request===loadVersion){fail(tr('Unable to load model. Retry.','تعذر تحميل النموذج. أعد المحاولة.'));console.error(e)}});
}
function selectWorldAnimal(id,open=true){
 const found=list().find(a=>a.id===id);if(!found||!worldEntries.has(id))return;
 if(found!==animal){stopCall();closeStory();animal=found;tab='habitat';panelTab='habitat';document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab==='habitat'));}
 if(panelTab==='help'){panelTab='habitat';tab='habitat';}
 if(open){closedDwellId='';discovered.add(id);menuVisible=true;if(panel)panel.visible=!!xrSession||walkMode;else menuDirty=true;$('detail').hidden=false;$('show-panel').hidden=true;if(xrSession)positionMenu();else if(walkMode)positionAnimalPanel();}
 sync();selectionUntil=clockSeconds+1.8;menuDirty=true;
}
function chooseAnimal(id){const found=list().find(a=>a.id===id);if(!found)return;if(!ar){selectWorldAnimal(id);return;}if(found===animal)return;animal=found;tab='habitat';panelTab='habitat';sync();loadAnimal();}
function step(delta){const arr=list(),i=arr.indexOf(animal);chooseAnimal(arr[(i+delta+arr.length)%arr.length].id);}
function chooseHabitat(id){if(ar||!habitats[id]||id===habitat)return;if(xrSession)resetVRWalk();habitat=id;animal=list()[0];if(environment)disposeTree(environment);environment=makeHabitat(habitat,scene);sync();if(xrSession){menuVisible=true;panel.visible=true;panelTab='habitat';}loadAnimal();}
function refreshBounds(){if(animalModel){animalRoot.updateWorldMatrix(true,true);animalBounds=posedBounds(animalModel);}}
function setVRAnimal(){if(worldGroup)worldGroup.visible=true;placed=true;}
function showDocumentary(fromXR=false){
 if(videoOpen)return;stopCall();videoOpen=true;
 const doc=documentaries[animal.id];
 $('documentary-name').textContent=doc.title+' — '+doc.publisher;
 $('documentary-note').textContent=fromXR?tr('The documentary opens in this browser panel. Select Return to XR to continue your expedition.','يتم تشغيل الفيلم في نافذة المتصفح. اختر العودة إلى الواقع الغامر للمتابعة.'):tr('Watch the original documentary clip. If the publisher blocks embedding, use the YouTube link.','شاهد المقطع الوثائقي الأصلي. إذا كان التضمين غير متاح، افتح الرابط على يوتيوب.');
 $('open-youtube').href='https://www.youtube.com/watch?v='+doc.id;
 docFrame.title=doc.title;docFrame.src='https://www.youtube-nocookie.com/embed/'+doc.id+'?rel=0&playsinline=1';
 $('resume-xr').hidden=!fromXR;$('video-dialog').showModal();menuDirty=true;
}
function openStory(){
 if(videoOpen||pendingDocumentary)return;stopCall();if(document.pointerLockElement)document.exitPointerLock();
 if(xrSession){
   pendingDocumentary=true;
   // Cross-origin YouTube iframes cannot be drawn as WebGL textures. End the
   // immersive session, keep the world and selection, and show the actual player.
   xrSession.end().catch(()=>{pendingDocumentary=false;note('Could not open the documentary. Try again.','تعذر فتح الفيلم. حاول مرة أخرى.');});
 }else showDocumentary(false);
}
function closeStory(){
 if(!videoOpen)return;videoOpen=false;docFrame.src='about:blank';
 if($('video-dialog').open)$('video-dialog').close();menuDirty=true;
}
function init(){
 scene=new T.Scene();camera=new T.PerspectiveCamera(55,innerWidth/innerHeight,.035,180);
 renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(innerWidth,innerHeight);renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.92;renderer.xr.enabled=true;renderer.xr.setFramebufferScaleFactor(.85);$('stage').append(renderer.domElement);
 controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.maxPolarAngle=Math.PI*.49;controls.minDistance=.8;controls.maxDistance=24;
 scene.add(new T.HemisphereLight(0xf5f7ff,0x605039,1.05));const sun=new T.DirectionalLight(0xffe6bd,1.45);sun.name='wildlife-sun';sun.position.set(-5,12,6);scene.add(sun);const fill=new T.DirectionalLight(0xffffff,.28);fill.position.set(5,5,-3);scene.add(fill);
 if(!ar)environment=makeHabitat(habitat,scene);else{scene.background=new T.Color('#c4ceb6');const plane=new T.GridHelper(40,40,0x858c72,0xa2aa94);plane.position.y=-.02;plane.name='preview-grid';scene.add(plane);}
 animalRoot=new T.Group();animalRoot.visible=ar;scene.add(animalRoot);
 const sc=document.createElement('canvas');sc.width=sc.height=128;const ctx=sc.getContext('2d'),gradient=ctx.createRadialGradient(64,64,5,64,64,64);gradient.addColorStop(0,'rgba(14,23,13,.38)');gradient.addColorStop(1,'rgba(14,23,13,0)');ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);
 shadow=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:new T.CanvasTexture(sc),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.008;animalRoot.add(shadow);
 selectionRing=new T.Mesh(new T.RingGeometry(.94,1,48),new T.MeshBasicMaterial({color:0xddb75c,side:T.DoubleSide,transparent:true,opacity:.8,depthWrite:false}));selectionRing.rotation.x=-Math.PI/2;selectionRing.position.y=.014;selectionRing.visible=false;animalRoot.add(selectionRing);
 reticle=new T.Mesh(new T.RingGeometry(.17,.22,36).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xddb75c,side:T.DoubleSide}));reticle.matrixAutoUpdate=false;reticle.visible=false;scene.add(reticle);
 buildXRUI();resetCamera();window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
 let down=null,lastPointer=null;
 renderer.domElement.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];lastPointer=down;if(walkMode&&!xrSession)renderer.domElement.setPointerCapture(e.pointerId);});
 renderer.domElement.addEventListener('pointermove',e=>{
   if(ar||xrSession||!ready)return;
   if(walkMode&&document.pointerLockElement===renderer.domElement){walkYaw-=e.movementX*.0024;walkPitch=T.MathUtils.clamp(walkPitch-e.movementY*.0024,-1.3,1.3);camera.rotation.set(walkPitch,walkYaw,0,'YXZ');camera.updateMatrixWorld(true);return;}
   if(walkMode&&down&&lastPointer&&e.buttons){
     walkYaw-=(e.clientX-lastPointer[0])*.0035;walkPitch=T.MathUtils.clamp(walkPitch-(e.clientY-lastPointer[1])*.0035,-1.3,1.3);
     lastPointer=[e.clientX,e.clientY];camera.rotation.set(walkPitch,walkYaw,0,'YXZ');camera.updateMatrixWorld(true);
   }
   const rect=renderer.domElement.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1),camera);
   hoveredId=pickExhibit(ray,worldEntries)?.entry.animal.id||'';renderer.domElement.style.cursor=hoveredId?'pointer':'grab';
 });
 renderer.domElement.addEventListener('pointercancel',()=>{down=lastPointer=null;});
 renderer.domElement.addEventListener('pointerleave',()=>{if(!xrSession)hoveredId='';});
 renderer.domElement.addEventListener('pointerup',e=>{
   if(!down||xrSession||!ready)return;const moved=Math.hypot(e.clientX-down[0],e.clientY-down[1]);down=lastPointer=null;if(moved>6)return;
   if(walkMode&&!ar){if(document.pointerLockElement===renderer.domElement){desktopInteract();return;}if(renderer.domElement.requestPointerLock){try{const result=renderer.domElement.requestPointerLock();result?.catch?.(()=>{});}catch{}}return;}
   const rect=renderer.domElement.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1),camera);
   if(!ar){const hit=pickExhibit(ray,worldEntries,true)||pickExhibit(ray,worldEntries);if(hit){selectWorldAnimal(hit.entry.animal.id);feedback();}return;}
   if(animalModel&&ray.intersectObject(animalModel,true).length){selectionUntil=clockSeconds+2;tab='fact';document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab==='fact'));$('detail').hidden=false;$('show-panel').hidden=true;sync();feedback();}
 });
 renderer.setAnimationLoop(frame);
}
function canvasPanel(w,h,mw,mh){
 const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d');
 const texture=new T.CanvasTexture(c);texture.encoding=T.sRGBEncoding;texture.minFilter=T.LinearFilter;texture.generateMipmaps=false;
 const mesh=new T.Mesh(new T.PlaneGeometry(mw,mh),new T.MeshBasicMaterial({map:texture,transparent:true,opacity:1,side:T.DoubleSide,depthTest:false,depthWrite:false,toneMapped:false}));mesh.renderOrder=10002;mesh.userData={c,ctx,texture,buttons:[]};return mesh;
}
function panelBase(mesh){
 const {ctx,c}=mesh.userData;ctx.clearRect(0,0,c.width,c.height);ctx.fillStyle='#f6f3e9';ctx.fillRect(0,0,c.width,c.height);ctx.strokeStyle='#263b24';ctx.lineWidth=5;ctx.strokeRect(2,2,c.width-4,c.height-4);mesh.userData.buttons=[];
 return ctx;
}
function textAt(ctx,value,x,y,size=32,weight=600,color='#263b24'){
 ctx.font=weight+' '+size+'px Arial';ctx.fillStyle=color;ctx.textBaseline='top';ctx.textAlign='left';ctx.direction=lang==='ar'?'rtl':'ltr';ctx.fillText(value,x,y);
}
function wrapText(ctx,value,x,y,maxWidth,size=32,lineHeight=40,maxLines=9){
 ctx.font='500 '+size+'px Arial';ctx.fillStyle='#263b24';ctx.textBaseline='top';ctx.direction=lang==='ar'?'rtl':'ltr';ctx.textAlign=lang==='ar'?'right':'left';
 let line='',lines=[];for(const word of value.split(/\s+/)){const test=line?line+' '+word:word;if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=word}else line=test;}if(line)lines.push(line);
 lines.slice(0,maxLines).forEach((l,i)=>ctx.fillText(l,lang==='ar'?x+maxWidth:x,y+i*lineHeight));ctx.textAlign='left';return Math.min(lines.length,maxLines)*lineHeight;
}
function button(mesh,key,label,x,y,w,h,action,active=false){
 const {ctx}=mesh.userData;ctx.fillStyle=pressedKey===key?'#c65d32':hoverKey===key?'#ddb75c':active?'#778642':'#263b24';ctx.fillRect(x,y,w,h);ctx.strokeStyle='#263b24';ctx.lineWidth=2;ctx.strokeRect(x,y,w,h);
 ctx.fillStyle=hoverKey===key?'#263b24':'#f6f3e9';ctx.font='700 29px Arial';ctx.textBaseline='middle';ctx.textAlign='center';ctx.direction=lang==='ar'?'rtl':'ltr';ctx.fillText(label,x+w/2,y+h/2,w-10);
 mesh.userData.buttons.push({key,x,y,w,h,action});
}
function drawUI(){
 let ctx=panelBase(menu);
 button(menu,'toggle',(ar?menuVisible:mapVisible)?tr('☰ Hide','☰ إخفاء'):tr('☰ Menu','☰ قائمة'),12,12,180,78,()=>{if(ar){menuVisible=!menuVisible;panel.visible=menuVisible&&!videoOpen;}else{mapVisible=!mapVisible;mapPanel.visible=mapVisible;}menuDirty=true;});
 button(menu,'move',tr('Recenter','توسيط'),207,12,155,78,()=>{panelPosition=(panelPosition+1)%3;positionMenu();menuDirty=true;});
 button(menu,'mute',sound?tr('Sound ON','الصوت يعمل'):tr('Sound OFF','الصوت متوقف'),377,12,194,78,toggleSound);
 button(menu,'exit',tr('Exit XR','خروج'),586,12,190,78,()=>{exitToWebsite=true;xrSession?.end().catch(()=>{exitToWebsite=false;});});menu.userData.texture.needsUpdate=true;
 ctx=panelBase(panel);
 ctx.fillStyle='#c65d32';ctx.fillRect(0,0,1024,10);
 if(!ar)button(panel,'close-notes','×',906,20,80,65,()=>closeAnimalPanel());
 textAt(ctx,tr('WILD BY NATURE / FIELD NOTES','الحياة البرية / ملاحظات ميدانية'),34,24,27,800,'#596c47');
 textAt(ctx,animal[lang],34,67,49,800);textAt(ctx,animal.scientific,34,132,28,500);
 textAt(ctx,sizeLabel(),34,172,27);
 const tabs=[['habitat',tr('Habitat','الموطن')],['feeding',tr('Diet','الغذاء')],['fact',tr('Fact','معلومة')],['help',tr('Help','مساعدة')]];
 tabs.forEach(([id,label],i)=>button(panel,'tab-'+id,label,34+i*238,221,222,60,()=>{panelTab=id;menuDirty=true;},panelTab===id));
 const help=ar?tr('Aim at a flat floor. When the gold ring appears, press the trigger or tap to place. Walk only within your safe space. Point at buttons to interact. Use Move to snap panels to a new position; grip recenters them.','وجّه نحو أرضية مستوية. عند ظهور الحلقة الذهبية اضغط أو المس لوضع الحيوان. استخدم الأزرار لتحريك اللوحات أو الخروج.'):tr('Left thumbstick: walk. Point at an animal to open its notes, or press the trigger. All animals stay fixed at life size. Use Move or grip to recenter the menu.','وجّه المؤشر نحو أي حيوان لعرض معلوماته أو اضغط الزناد. تبقى الحيوانات ثابتة بالحجم الطبيعي. استخدم التحريك أو المقبض لتحريك القائمة.');
 const info=!ready?lastError||tr('Loading animal… ','جاري تحميل الحيوان… ')+$('progress').value+'%':panelTab==='help'?help:field(panelTab);
 wrapText(ctx,info,34,308,940,32,40,6);
 if(!ready&&!lastError){ctx.fillStyle='#d9d9c7';ctx.fillRect(34,493,940,18);ctx.fillStyle='#778642';ctx.fillRect(34,493,940*$('progress').value/100,18);}
 if(ar&&!placed)textAt(ctx,tr('Aim at floor • Trigger / tap to place','وجّه نحو الأرض • اضغط لوضع الحيوان'),34,550,28,800,'#805b2c');
 else textAt(ctx,tr('Anchored at life size','ثابت بالحجم الطبيعي'),34,550,28,800,'#596c47');
 button(panel,'prev',tr('← Previous','← السابق'),34,607,235,65,()=>step(-1));
 button(panel,'next',tr('Next →','التالي →'),283,607,235,65,()=>step(1));
 button(panel,'animal-call',callLabel(),532,607,456,65,toggleCall,callState==='playing'||callState==='loading');
 button(panel,'extra',ar?tr('Reposition animal','أعد وضع الحيوان'):tr('Next expedition','الرحلة التالية'),34,687,454,64,()=>{if(ar){placed=false;animalRoot.visible=false;menuDirty=true;}else{const keys=Object.keys(habitats);chooseHabitat(keys[(keys.indexOf(habitat)+1)%keys.length]);}});
 button(panel,'watch',ready?tr('▶ Documentary','▶ فيلم وثائقي'):lastError?tr('Retry model','إعادة التحميل'):tr('Loading…','جاري التحميل…'),502,687,486,64,ready?openStory:lastError?loadAnimal:()=>{});
 if(callState!=='idle'){textAt(ctx,callMessage(),34,582,22,600,callState==='error'?'#a44027':'#596c47');}
 panel.userData.texture.needsUpdate=true;
 drawMap();menuDirty=false;
}
function buildXRUI(){
 menu=canvasPanel(788,102,1.52,.197);panel=canvasPanel(1024,780,1.62,1.234);
 for(const o of [menu,panel]){o.visible=false;scene.add(o);}
 if(!ar){mapPanel=canvasPanel(640,430,1.05,.706);mapPanel.visible=false;scene.add(mapPanel);leader=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3()]),new T.LineBasicMaterial({color:0xffe3a0,transparent:true,opacity:1,depthTest:false,depthWrite:false}));leader.renderOrder=10001;leader.visible=false;scene.add(leader);anchorDot=new T.Mesh(new T.SphereGeometry(.045,12,8),new T.MeshBasicMaterial({color:0xc65d32,transparent:true,opacity:1,depthTest:false,depthWrite:false}));anchorDot.visible=false;anchorDot.renderOrder=10001;scene.add(anchorDot);}
 for(let i=0;i<2;i++){
  const c=renderer.xr.getController(i);const laser=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(0,0,0),new T.Vector3(0,0,-1)]),new T.LineBasicMaterial({color:0xffe3a0,transparent:true,opacity:.8}));laser.scale.z=3;laser.visible=false;c.add(laser);c.userData.laser=laser;c.userData.connected=false;
  c.addEventListener('connected',e=>{c.userData.input=e.data;c.userData.connected=true;laser.visible=e.data.targetRayMode!=='screen';});
  c.addEventListener('disconnected',()=>{c.userData.connected=false;laser.visible=false;c.userData.input=null;});
  c.addEventListener('select',()=>xrSelect(c));c.addEventListener('squeeze',()=>{if(!xrSession)return;positionMenu();feedback(c);pulse(c);menuDirty=true;});scene.add(c);controllers.push(c);
 }
}
let mapPanel,leader,anchorDot,mapVisible=true,discovered=new Set(),mapTick=0;
let closedDwellId='',closedAimClearSince=null;
function previewConnector(visible){$('preview-leader')?.toggleAttribute('hidden',!visible);}
function setImmersiveConnector(visible){if(leader)leader.visible=visible;if(anchorDot)anchorDot.visible=visible;}
function closeAnimalPanel(suppressAim=true){
 if(panel)panel.visible=false;setImmersiveConnector(false);previewConnector(false);
 if(suppressAim){closedDwellId=animal.id;closedAimClearSince=null;}
 menuDirty=true;
}
function drawMap(){
 if(ar||!mapPanel)return;
 const ctx=panelBase(mapPanel), d=mapPanel.userData;
 ctx.fillStyle='#263b24';ctx.fillRect(0,0,640,430);
 textAt(ctx,tr('HABITAT / FIELD MAP','الموطن / الخريطة'),24,18,24,800,'#e7d9bf');
 textAt(ctx,habitats[habitat][lang],24,50,34,800,'#f6f3e9');
 const entries=[...worldEntries.values()], points=entries.map(e=>e.root.position);
 const minX=Math.min(-5,viewerPosition.x,...points.map(p=>p.x))-1,maxX=Math.max(5,viewerPosition.x,...points.map(p=>p.x))+1,minZ=Math.min(-10,viewerPosition.z,...points.map(p=>p.z))-1,maxZ=Math.max(1,viewerPosition.z,...points.map(p=>p.z))+1;
 const scale=Math.min(530/(maxX-minX),220/(maxZ-minZ)), xy=p=>[320+(p.x-(minX+maxX)/2)*scale,211+(p.z-(minZ+maxZ)/2)*scale];
 ctx.fillStyle='#596c47';ctx.fillRect(20,100,600,226);ctx.strokeStyle='#81916a';ctx.lineWidth=1;
 for(let x=40;x<620;x+=40){ctx.beginPath();ctx.moveTo(x,100);ctx.lineTo(x,326);ctx.stroke();}for(let y=110;y<326;y+=40){ctx.beginPath();ctx.moveTo(20,y);ctx.lineTo(620,y);ctx.stroke();}
 entries.forEach((e,i)=>{const [x,y]=xy(e.root.position),id=e.animal.id;ctx.beginPath();ctx.arc(x,y,17,0,Math.PI*2);ctx.fillStyle=id===animal.id&&(xrSession?panel.visible:!$('detail').hidden)?'#c65d32':discovered.has(id)?'#ddb75c':'#f6f3e9';ctx.fill();ctx.font='bold 21px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#263b24';ctx.fillText(String(i+1),x,y);d.buttons.push({key:'pin-'+id,x:x-22,y:y-22,w:44,h:44,action:()=>selectWorldAnimal(id)});});
 const [vx,vy]=xy(viewerPosition),dir=new T.Vector3(0,0,-1).applyQuaternion(viewerOrientation);ctx.save();ctx.translate(vx,vy);ctx.rotate(Math.atan2(dir.x,-dir.z));ctx.fillStyle='#fffefa';ctx.beginPath();ctx.moveTo(0,-12);ctx.lineTo(8,9);ctx.lineTo(0,5);ctx.lineTo(-8,9);ctx.closePath();ctx.fill();ctx.restore();
 textAt(ctx,tr('YOU / ▲','أنت / ▲'),25,334,20,700,'#f6f3e9');textAt(ctx,entries.filter(e=>discovered.has(e.animal.id)).length+' / '+list().length+tr(' discovered',' تم اكتشافها'),390,334,21,700,'#e7d9bf');
 entries.forEach((e,i)=>{const x=24+(i%2)*300,y=365+Math.floor(i/2)*30;textAt(ctx,(i+1)+'  '+e.animal[lang],x,y,21,600,'#f6f3e9');});d.texture.needsUpdate=true;
}

function updatePreviewUI(){
 const map=$('preview-map'), detail=$('detail'), connector=$('preview-leader');
 if(!map||!ready){if(map)map.hidden=true;previewConnector(false);return;}
 map.hidden=false;viewerPosition.copy(camera.position);viewerOrientation.copy(camera.quaternion);
 if(clockSeconds-mapTick>.15){mapTick=clockSeconds;drawMap();map.querySelector('canvas').getContext('2d').drawImage(mapPanel.userData.c,0,0);}
 if(walkMode){previewConnector(false);return;}
 const e=worldEntries.get(animal.id);if(!e||detail.hidden){previewConnector(false);return;}
 const point=e.bounds.getCenter(new T.Vector3()).project(camera),w=innerWidth,h=innerHeight,overlay=$('overlay').getBoundingClientRect();
 if(point.z>1||Math.abs(point.x)>1||Math.abs(point.y)>1){previewConnector(false);return;}
 const x=(point.x+1)*w/2,y=(1-point.y)*h/2-overlay.top;
 const dw=detail.offsetWidth,dh=detail.offsetHeight, gap=55;
 let left=x+gap;if(left+dw>w-12)left=x-dw-gap;
 left=Math.max(12,Math.min(w-dw-12,left));const top=Math.max(12,Math.min(overlay.height-dh-12,y-dh*.42));
 detail.style.left=left+'px';detail.style.right='auto';detail.style.top=top+'px';detail.style.bottom='auto';
 previewConnector(true);const line=connector.querySelector('line'),dot=connector.querySelector('circle');
 const endX=left>x?left:left+dw,endY=Math.max(top+15,Math.min(top+dh-15,y));
 for(const [k,v] of Object.entries({x1:x,y1:y,x2:endX,y2:endY}))line.setAttribute(k,v);
 dot.setAttribute('cx',x);dot.setAttribute('cy',y);
}
if(!ar){$('preview-map').querySelector('canvas').addEventListener('click',event=>{const rect=event.currentTarget.getBoundingClientRect(),x=(event.clientX-rect.left)*640/rect.width,y=(event.clientY-rect.top)*430/rect.height;const b=mapPanel?.userData.buttons.find(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h);if(b)b.action();});}

function positionAnimalPanel(){
 if(ar||!panel?.visible||!ready){setImmersiveConnector(false);return;}const e=worldEntries.get(animal.id);if(!e){closeAnimalPanel(false);return;}
 const center=e.bounds.getCenter(new T.Vector3()),size=e.bounds.getSize(new T.Vector3());
 const toward=viewerPosition.clone().sub(center);toward.y=0;if(toward.lengthSq()<.01)toward.set(0,0,1);toward.normalize();const right=new T.Vector3().crossVectors(new T.Vector3(0,1,0),toward).normalize();
 const width=Math.abs(right.x)*size.x+Math.abs(right.z)*size.z;const distance=center.distanceTo(viewerPosition),scale=T.MathUtils.clamp(distance/3.2,.58,2.0);panel.scale.setScalar(scale);panel.material.depthTest=false;panel.material.depthWrite=false;
 panel.position.copy(center).addScaledVector(right,width/2+.86*scale+.24).addScaledVector(toward,.15);panel.position.y=Math.max(viewerPosition.y, .617*scale+.65);panel.lookAt(new T.Vector3(viewerPosition.x,panel.position.y,viewerPosition.z));
 const start=center.clone().addScaledVector(right,width*.38);start.y=center.y+size.y*.2;const end=new T.Vector3(-.81,0,0).applyMatrix4(panel.matrixWorld);panel.updateMatrixWorld(true);end.set(-.81,0,0).applyMatrix4(panel.matrixWorld);
 anchorDot.position.copy(start);leader.geometry.attributes.position.setXYZ(0,start.x,start.y,start.z);leader.geometry.attributes.position.setXYZ(1,end.x,end.y,end.z);leader.geometry.attributes.position.needsUpdate=true;leader.geometry.computeBoundingSphere();setImmersiveConnector(true);
}
let viewerPosition=new T.Vector3(0,1.65,0),viewerOrientation=new T.Quaternion(),needsPosition=false;
function positionMenu(){
 if(!xrSession)return;
 lastMenuViewer.copy(viewerPosition);
 forward.set(0,0,-1).applyQuaternion(viewerOrientation);forward.y=0;if(forward.lengthSq()<.01)forward.set(0,0,-1);forward.normalize();const side=new T.Vector3().crossVectors(forward,new T.Vector3(0,1,0)).normalize();
 const offset=[1.05,-1.05,0][panelPosition];const focus=viewerPosition.clone().addScaledVector(forward,2.1).addScaledVector(side,offset);
 if(ar){panel.position.copy(focus);panel.position.y=viewerPosition.y-.14;panel.lookAt(viewerPosition);menu.position.copy(panel.position);menu.position.y+=.77;}else{mapPanel.position.copy(focus);mapPanel.position.y=viewerPosition.y+.48;mapPanel.lookAt(viewerPosition);menu.position.copy(mapPanel.position);menu.position.y+=.48;positionAnimalPanel();}menu.lookAt(viewerPosition);
}
function hitUI(controller){
 tmpMat.identity().extractRotation(controller.matrixWorld);ray.ray.origin.setFromMatrixPosition(controller.matrixWorld);ray.ray.direction.set(0,0,-1).applyMatrix4(tmpMat);
 const hits=ray.intersectObjects([menu,panel,mapPanel].filter(o=>o?.visible),false);
 for(const hit of hits){const d=hit.object.userData,x=hit.uv.x*d.c.width,y=(1-hit.uv.y)*d.c.height;const b=d.buttons.find(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h);if(b)return {button:b,distance:hit.distance};}
 return hits.length?{distance:hits[0].distance}:null;
}
function xrSelect(c){
 if(!xrSession)return;const hit=hitUI(c);
 if(hit){if(hit.button){pressedKey=hit.button.key;pressedUntil=clockSeconds+.22;feedback(c);pulse(c);hit.button.action();menuDirty=true;}return;}
 if(!ar){const found=ready&&pickExhibit(ray,worldEntries,true)||ready&&pickExhibit(ray,worldEntries);if(found){selectWorldAnimal(found.entry.animal.id);lastDwellId=found.entry.animal.id;feedback(c);pulse(c);}return;}
 if(ar&&!placed&&reticle.visible&&ready){
  animalRoot.position.setFromMatrixPosition(reticle.matrix);animalRoot.rotation.y=Math.atan2(viewerPosition.x-animalRoot.position.x,viewerPosition.z-animalRoot.position.z);animalRoot.visible=true;placed=true;refreshBounds();selectionUntil=clockSeconds+1.8;reticle.visible=false;feedback(c,true);pulse(c,.65);menuDirty=true;return;
 }
 if(animalRoot.visible&&animalModel&&ray.intersectObject(animalModel,true).length){selectionUntil=clockSeconds+2;menuVisible=true;panel.visible=!videoOpen;panelTab='fact';positionMenu();feedback(c);pulse(c);menuDirty=true;}
}
// Shared dwell handler for controller aiming and a deterministic preview test.
function updateDwell(pointed,time,pointer=null){
 hoveredId=pointed;
 if(closedDwellId){if(pointed===closedDwellId){closedAimClearSince=null;return false;}if(pointed)closedDwellId='';else if(closedAimClearSince===null)closedAimClearSince=time;else if(time-closedAimClearSince>.55){closedDwellId='';lastDwellId='';}}
 if(pointed!==dwellId){dwellId=pointed;dwellSince=time;if(!pointed)lastDwellId='';}
 if(pointed&&pointed!==lastDwellId&&time-dwellSince>.55){
   lastDwellId=pointed;selectWorldAnimal(pointed);feedback(pointer);pulse(pointer,.22);return true;
 }
 return false;
}
function desktopTarget(){
 ray.setFromCamera(new T.Vector2(0,0),camera);
 const hits=ray.intersectObjects([panel].filter(o=>o?.visible),false);
 if(hits.length){const h=hits[0],d=h.object.userData,x=h.uv.x*d.c.width,y=(1-h.uv.y)*d.c.height;return {ui:true,button:d.buttons.find(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h)};}
 return {animal:pickExhibit(ray,worldEntries)?.entry.animal.id||''};
}
function desktopInteract(){if(!ready||videoOpen)return;const hit=desktopTarget();if(hit.button){hit.button.action();menuDirty=true;feedback();}else if(hit.animal){selectWorldAnimal(hit.animal);feedback();}}
function desktopExpedition(){
 if(!ready)return;positionAnimalPanel();const hit=desktopTarget();const key=hit.button?.key||'';if(key!==hoverKey){hoverKey=key;menuDirty=true;}
 if(!hit.ui)updateDwell(hit.animal||'',clockSeconds);else hoveredId='';
 $('crosshair').classList.toggle('target',!!(hit.animal||hit.button));if(menuDirty)drawUI();
}
function frame(time,xrFrame){
 const dt=Math.min(.05,(time-lastFrame)/1000||0);lastFrame=time;clockSeconds+=dt;
 if(!xrSession){if(walkMode)desktopWalk(dt);else controls.update();if(!ar){updatePreviewUI();if(walkMode)desktopExpedition();}}
 if(environment?.userData.animate)environment.userData.animate(clockSeconds);
 if(animationMixer)animationMixer.update(dt);
 if(xrSession&&xrFrame){
  const space=renderer.xr.getReferenceSpace(),pose=space&&xrFrame.getViewerPose(space);
  if(pose){const {position,orientation}=pose.transform;viewerPosition.set(position.x,position.y,position.z);viewerOrientation.set(orientation.x,orientation.y,orientation.z,orientation.w);if(needsPosition||(!ar&&lastMenuViewer.distanceTo(viewerPosition)>.85)){positionMenu();needsPosition=false;}}
  if(ar&&hitSource&&!placed&&ready&&space){
   const hits=xrFrame.getHitTestResults(hitSource);reticle.visible=false;
   if(hits.length){const p=hits[0].getPose(space);if(p&&p.transform.matrix[5]>.78){reticle.matrix.fromArray(p.transform.matrix);reticle.matrixWorldNeedsUpdate=true;reticle.visible=true;}}
  }else reticle.visible=false;
  let hover='',pointed='',pointer=null;animalHover=false;
  for(const c of controllers){
   if(!c.userData.connected)continue;
   const hit=hitUI(c);let distance=hit?.distance||3;
   if(hit?.button)hover=hit.button.key;
   else if(!hit){
     if(!ar&&ready){const exhibit=pickExhibit(ray,worldEntries);if(exhibit){distance=exhibit.distance;if(!pointed){pointed=exhibit.entry.animal.id;pointer=c;}}}
     else if(ar&&animalRoot.visible&&animalModel&&ray.ray.intersectsBox(animalBounds))animalHover=true;
   }
   c.userData.laser.scale.z=distance;
  }
  if(!ar){xrWalk(dt);updateDwell(pointed,clockSeconds,pointer);positionAnimalPanel();if(clockSeconds-mapTick>.2){mapTick=clockSeconds;drawMap();}}
  if(hover!==hoverKey){hoverKey=hover;menuDirty=true;}
  if(pressedKey&&clockSeconds>pressedUntil){pressedKey='';menuDirty=true;}if(menuDirty)drawUI();
 }
 if(ar&&selectionRing)selectionRing.visible=animalRoot.visible&&(animalHover||clockSeconds<selectionUntil);
 if(!ar)for(const [id,entry] of worldEntries)entry.ring.visible=id===hoveredId||(id===animal.id&&clockSeconds<selectionUntil);
 renderer.render(scene,camera);
}
async function startXR(){
 if(!ready||xrSession)return;stopCall();
 if(!navigator.xr){note('Immersive WebXR is unavailable. Use the preview.','الوضع الغامر غير مدعوم. استخدم المعاينة.');return;}
 $('confirm-enter').disabled=true;$('enter').disabled=true;let session;
 try{
  // Request in the actual button click, preserving browser user activation.
  session=await navigator.xr.requestSession(ar?'immersive-ar':'immersive-vr',ar?{requiredFeatures:['hit-test'],optionalFeatures:['local-floor','hand-tracking']}:{requiredFeatures:['local-floor'],optionalFeatures:['bounded-floor','hand-tracking']});
  stopCamera();closeStory();if(walkMode)setWalkMode(false);walkMode=false;walkKeys.clear();if(!ar){setCleanView(false);$('walk').setAttribute('aria-pressed','false');$('walk-hint').hidden=true;}xrSession=session;session.addEventListener('end',endXR,{once:true});renderer.xr.setReferenceSpaceType(ar?'local':'local-floor');
  await renderer.xr.setSession(session);if(!ar){baseVRSpace=renderer.xr.getReferenceSpace();resetVRWalk();}controls.enabled=false;document.body.classList.add('immersive');
  menuVisible=ar;panelPosition=0;panelTab='help';menu.visible=true;panel.visible=ar;closedDwellId='';previewConnector(false);setImmersiveConnector(false);if(!ar){mapVisible=true;mapPanel.visible=true;}hoveredId=dwellId=lastDwellId='';needsPosition=true;menuDirty=true;
  if(ar){scene.background=null;scene.fog=null;scene.getObjectByName('preview-grid').visible=false;animalRoot.visible=false;placed=false;const viewer=await session.requestReferenceSpace('viewer');hitSource=await session.requestHitTestSource({space:viewer});}
  else setVRAnimal();
 }catch(e){console.error(e);if(session)try{await session.end()}catch{};note('Could not enter XR. Check permissions and device support.','تعذر دخول الواقع الغامر. تحقق من الأذونات ودعم الجهاز.');}
 finally{$('confirm-enter').disabled=false;$('enter').disabled=!ready;}
}
function endXR(){
 const documentary=pendingDocumentary;pendingDocumentary=false;
 try{hitSource?.cancel()}catch{}hitSource=null;renderer.xr.setReferenceSpace(null);baseVRSpace=null;walkOffset.set(0,0,0);walkKeys.clear();xrSession=null;animalHover=false;hoveredId=dwellId=lastDwellId='';closeStory();stopCall();document.body.classList.remove('immersive');menu.visible=panel.visible=reticle.visible=false;if(!ar){mapPanel.visible=leader.visible=anchorDot.visible=false;}controls.enabled=true;placed=!ar&&ready;
 if(ar){animalRoot.position.set(0,0,0);animalRoot.rotation.set(0,0,0);animalRoot.visible=ready;scene.background=new T.Color('#c4ceb6');scene.getObjectByName('preview-grid').visible=true;}
 resetCamera();if(exitToWebsite){exitToWebsite=false;location.href=$('back').href;return;}
 if(documentary){showDocumentary(true);return;}
 note('Experience ended. You can explore again.','انتهت التجربة. يمكنك الاستكشاف مرة أخرى.');menuDirty=true;
}
async function startCamera(){
 if(!navigator.mediaDevices?.getUserMedia){note('Camera access requires HTTPS and a compatible browser.','تحتاج الكاميرا إلى اتصال آمن ومتصفح متوافق.');return;}
 try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});$('camera-feed').srcObject=stream;$('camera-feed').hidden=false;cameraMode=true;scene.background=null;scene.getObjectByName('preview-grid').visible=false;document.body.classList.add('camera-mode');$('placement').hidden=false;$('exit-camera').hidden=false;placed=false;animalRoot.visible=false;note('Camera preview only — no real-world tracking. Tap Place animal.','معاينة الكاميرا فقط دون تتبع حقيقي. اضغط وضع الحيوان.');}
 catch(e){note('Camera permission denied or camera unavailable.','تم رفض إذن الكاميرا أو أنها غير متاحة.');}
}
function stopCamera(){
 if(!cameraMode)return;stream?.getTracks().forEach(t=>t.stop());stream=null;$('camera-feed').srcObject=null;$('camera-feed').hidden=true;cameraMode=false;document.body.classList.remove('camera-mode');$('placement').hidden=true;$('exit-camera').hidden=true;scene.background=new T.Color('#c4ceb6');scene.getObjectByName('preview-grid').visible=true;animalRoot.visible=ready;resetCamera();
}
function showSafety(action){pending=action;$('confirm-enter').textContent=action==='camera'?tr('Allow camera','السماح بالكاميرا'):action==='help'?tr('Done','تم'):tr('I’m ready — enter','أنا مستعد — دخول');$('safety-dialog').showModal();}
$('confirm-enter').onclick=()=>{$('safety-dialog').close();if(pending==='xr')startXR();else if(pending==='camera')startCamera();};
$('cancel-safety').onclick=()=>$('safety-dialog').close();$('safety').onclick=()=>showSafety('help');$('enter').onclick=()=>showSafety('xr');
if(quickLook)quickLook.addEventListener('click',e=>{if(nativeAssetPending){e.preventDefault();note('Preparing the AR model. Please try again in a moment.','جاري تجهيز النموذج، حاول مجدداً بعد لحظات.');return;}stopCall();stopCamera();});
$('camera').hidden=!ar;$('camera').onclick=()=>showSafety('camera');$('exit-camera').onclick=stopCamera;
$('placement').onclick=()=>{if(!ready)return;placed=true;animalRoot.visible=true;feedback(null,true);note('Placed in camera preview — screen-relative only.','تم الوضع في معاينة الكاميرا فقط.');};
$('habitat-label').hidden=ar;$('habitat').onchange=e=>chooseHabitat(e.target.value);$('animal').onchange=e=>chooseAnimal(e.target.value);
$('previous').onclick=()=>step(-1);$('next').onclick=()=>step(1);$('retry').onclick=()=>animalRoot?loadAnimal():location.reload();
if(!ar){$('walk').onclick=()=>setWalkMode(!walkMode);$('clean-view').onclick=()=>setCleanView(!cleanView);$('expedition-exit').onclick=()=>setWalkMode(false);$('expedition-fullscreen').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>{});};$('expedition-habitat').onclick=()=>{const keys=Object.keys(habitats);chooseHabitat(keys[(keys.indexOf(habitat)+1)%keys.length]);};$('expedition-map').onclick=()=>{mapVisible=!mapVisible;document.body.classList.toggle('expedition-map-hidden',!mapVisible);};}
$('reset').onclick=()=>{resetCamera();feedback();};$('sound').onclick=()=>{toggleSound();feedback();};$('animal-sound').onclick=toggleCall;
$('language').onclick=()=>{lang=lang==='en'?'ar':'en';save('giza-language',lang);sync();};
if(matchMedia('(max-width:720px)').matches){$('detail').hidden=true;$('show-panel').hidden=false;}
$('hide-panel').onclick=()=>{$('detail').hidden=true;$('show-panel').hidden=false;previewConnector(false);menuDirty=true};$('show-panel').onclick=()=>{$('detail').hidden=false;$('show-panel').hidden=true;menuDirty=true;if(!ar)updatePreviewUI();};
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;document.querySelectorAll('[data-tab]').forEach(t=>t.classList.toggle('active',t===b));$('information').textContent=field(tab);feedback();});
$('watch').onclick=openStory;$('close-video').onclick=closeStory;$('video-dialog').addEventListener('close',closeStory);
$('resume-xr').onclick=()=>{closeStory();startXR();};
window.addEventListener('pagehide',()=>{nativeAbort?.abort();stream?.getTracks().forEach(t=>t.stop());xrSession?.end().catch(()=>{});docFrame.src='about:blank';stopCall();});
if(!ar)document.addEventListener('pointerlockchange',()=>{walkKeys.clear();document.body.classList.toggle('mouse-locked',document.pointerLockElement===renderer?.domElement);});
if(query.has('debug'))window.xrInspect=()=>({cameraPosition:camera.position.toArray(),walkMode,cleanView,habitat,animal:animal.id,ready,arSize:arSize?.toArray(),arBounds:ar&&ready?{min:animalBounds.min.toArray(),max:animalBounds.max.toArray()}:null,world:[...worldEntries.values()].map(e=>({id:e.animal.id,position:e.root.position.toArray(),size:e.bounds.getSize(new T.Vector3()).toArray(),localSize:e.size.toArray(),minY:e.bounds.min.y,meshes: (()=>{let n=0;e.model.traverse(o=>{if(o.isMesh)n++;});return n;})(),screen:e.bounds.getCenter(new T.Vector3()).project(camera).toArray()})),drawCalls:renderer?.info.render.calls});
if(query.has('debug'))window.xrTestAim=(x,y,t)=>{
 ray.setFromCamera(new T.Vector2(x,y),camera);
 const hit=pickExhibit(ray,worldEntries);return updateDwell(hit?.entry.animal.id||'',t);
};
if(query.has('debug')&&!ar)window.xrTestPanel=()=>{
 panel.visible=true;positionAnimalPanel();const opened=[panel.visible,leader.visible,anchorDot.visible];
 drawUI();panel.userData.buttons.find(b=>b.key==='close-notes').action();
 const closed=[panel.visible,leader.visible,anchorDot.visible];const blocked=updateDwell(animal.id,100);
 return {opened,closed,blocked};
};
if(query.has('debug')&&!ar)window.xrTestLocomotion=()=>{
 const oldSession=xrSession,oldBase=baseVRSpace,oldCustom=renderer.xr.getReferenceSpace(),oldViewer=viewerPosition.clone(),oldOrientation=viewerOrientation.clone(),oldOffset=walkOffset.clone(),oldKeys=walkKeys;
 const oldRigid=window.XRRigidTransform;let applied=null;
 try{
  if(!oldRigid)window.XRRigidTransform=class{constructor(p){this.position=p;}};
  baseVRSpace={getOffsetReferenceSpace(transform){applied=[transform.position.x,transform.position.y,transform.position.z];return this;}};
  xrSession={inputSources:[{handedness:'left',gamepad:{axes:[0,0,0,-1]}}]};walkKeys=new Set();walkOffset.set(0,0,0);viewerPosition.set(0,1.65,0);viewerOrientation.identity();
  xrWalk(.05);return {viewerTranslation:walkOffset.toArray(),referenceOrigin:applied};
 }finally{
  xrSession=oldSession;baseVRSpace=oldBase;renderer.xr.setReferenceSpace(oldCustom);viewerPosition.copy(oldViewer);viewerOrientation.copy(oldOrientation);walkOffset.copy(oldOffset);walkKeys=oldKeys;if(!oldRigid)delete window.XRRigidTransform;
 }
};
window.xrBooted=true;
try{sync();init();loadAnimal();if(navigator.xr)navigator.xr.isSessionSupported(ar?'immersive-ar':'immersive-vr').then(v=>{support=v;sync()}).catch(()=>{});}catch(e){console.error(e);fail(tr('Unable to start the 3D engine. Check WebGL support.','تعذر تشغيل محرك العرض ثلاثي الأبعاد.'));}
