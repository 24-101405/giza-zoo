// Shared, frame-rate-independent locomotion for desktop and immersive WebXR.
// Only the observer/reference space moves; exhibit transforms never change.
export function stickAxes(gamepad){
 const a=gamepad?.axes||[];
 const x=Number(a.length>=4?a[2]:a[0])||0,y=Number(a.length>=4?a[3]:a[1])||0;
 const m=Math.hypot(x,y);
 if(m<.18)return [0,0];
 const strength=Math.min(1,(m-.18)/.82);
 return [x/m*strength,y/m*strength];
}
export function walkDelta(x,y,yaw,dt,speed=1.45){
 const m=Math.max(1,Math.hypot(x,y));x/=m;y/=m;
 const d=Math.min(Math.max(dt,0),.05)*speed;
 return [(Math.cos(yaw)*x+Math.sin(yaw)*y)*d,(-Math.sin(yaw)*x+Math.cos(yaw)*y)*d];
}
export function constrainWalk(position,delta,boxes){
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
 const p=[position.x,position.z];
 const blocked=(x,z)=>boxes.some(b=>x>b.min.x-.38&&x<b.max.x+.38&&z>b.min.z-.38&&z<b.max.z+.38);
 // Permit walking out of an obstacle when the emulator or physical user starts inside it.
 const inside=blocked(p[0],p[1]);
 const x=clamp(p[0]+delta[0],-12,12),z=clamp(p[1]+delta[1],-17,7);
 if(inside||!blocked(x,p[1]))p[0]=x;
 if(inside||!blocked(p[0],z))p[1]=z;
 return [p[0]-position.x,p[1]-position.z];
}
