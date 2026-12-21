// V0.15 shared offline rendering primitives. Canvas, no CDN or external assets.
// Geometry, kinematics, safety interlocks, and manufacturing paths remain independent.
function sevenStage(c,w,h,grid=true){
 c.clearRect(0,0,w,h);const bg=c.createLinearGradient(0,0,0,h);
 bg.addColorStop(0,'#f5f9fa');bg.addColorStop(.58,'#e9f1f3');bg.addColorStop(1,'#dde8e9');c.fillStyle=bg;c.fillRect(0,0,w,h);
 if(grid){c.save();gridBg(c,w,h,24,'#89a9b722');c.restore()}
 const light=c.createRadialGradient(w*.47,h*.35,0,w*.47,h*.35,Math.max(w,h)*.68);
 light.addColorStop(0,'rgba(255,255,255,.37)');light.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=light;c.fillRect(0,0,w,h);
}
const sevenRGBcache=new Map();
function sevenRgb(hex){
 if(sevenRGBcache.has(hex))return sevenRGBcache.get(hex);
 if(!/^#[\da-f]{3,6}$/i.test(hex))return [150,170,175];
 let h=hex.slice(1);if(h.length===3)h=h.split('').map(x=>x+x).join('');const rgb=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16));if(sevenRGBcache.size<1024)sevenRGBcache.set(hex,rgb);return rgb
}
function sevenTone(rgb,brightness,highlight=0){return 'rgb('+rgb.map(v=>Math.round(Math.min(255,Math.max(0,v*brightness+(255-v)*highlight)))).join(',')+')'}
function sevenFacePaint(c,color,normal,points,viewLight=[-.45,.81,.52],eye=null){
 const rgb=sevenRgb(color),N=normal,L=W3.unit(viewLight),dot=W3.dot,
 // Soft directional key, cool ambient and weaker fill from the opposite side.
 diffuse=Math.max(0,dot(N,L)),fill=Math.max(0,dot(N,W3.unit([.78,.22,-.53]))),
 brightness=.61+.37*diffuse+.14*fill,metal=Math.max(...rgb)-Math.min(...rgb)<53&&rgb[2]>=rgb[0]-.5,
 spec=eye?Math.pow(Math.max(0,dot(N,W3.unit(W3.add(L,W3.unit(eye))))),metal?14:30)*(metal?.25:.06):0;
 let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
 for(let p of points){let x=p[0],y=p[1];minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y)}
 if((maxX-minX)*(maxY-minY)<100)return sevenTone(rgb,brightness,spec);
 const g=c.createLinearGradient(minX,minY,maxX===minX?maxX+1:maxX,maxY===minY?maxY+1:maxY);
 g.addColorStop(0,sevenTone(rgb,brightness*1.07,spec+.055));g.addColorStop(metal?.42:.52,sevenTone(rgb,brightness,spec));g.addColorStop(1,sevenTone(rgb,brightness*.92,spec*.45));return g
}
function sevenShadow(c,points,strength=.19){
 if(!points.length)return;let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity;for(const p of points){if(!p||!p.every(Number.isFinite))continue;l=Math.min(l,p[0]);r=Math.max(r,p[0]);t=Math.min(t,p[1]);b=Math.max(b,p[1])}
 if(!Number.isFinite(l)||r-l<3||b-t<.01)return;
 const rx=Math.max(12,(r-l)*.62),ry=Math.max(8,Math.min(48,(b-t)*.6));c.save();c.translate((l+r)/2,(t+b)/2+3);c.scale(rx,ry);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(39,63,69,'+strength+')');g.addColorStop(.55,'rgba(39,63,69,'+strength*.55+')');g.addColorStop(1,'rgba(39,63,69,0)');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
}
// Screen-space label placement reserves independent lanes on both sides.
function sevenModelLabels(c,w,h,items){
 let size=w<420?10:12;
 for(let side of [-1,1]){
  let group=items.filter(q=>q.p[0]<w/2?side===-1:side===1).sort((a,b)=>a.p[1]-b.p[1]);
  if(!group.length)continue;let gap=Math.min(w<420?23:26,(h-40)/group.length);let y=20,coords=group.map(q=>{y=Math.max(y,Math.min(h-20,q.p[1]));let a=y;y+=gap;return a});
  if(coords.at(-1)>h-20){coords[coords.length-1]=h-20;for(let i=coords.length-2;i>=0;i--)coords[i]=Math.min(coords[i],coords[i+1]-gap)}
  group.forEach((q,i)=>{let [x0,y0]=q.p,yy=coords[i];c.font='600 '+size+'px system-ui,sans-serif';let tw=Math.min(w*.43,c.measureText(q.name).width+14),xx=side===-1?9:w-tw-9;line(c,[[x0,y0],[side===-1?xx+tw:xx,yy]],'#416c73a0',1);dot(c,x0,y0,2.7,'#277d72');hwRound(c,xx,yy-10,tw,20,4,'rgba(255,255,255,.96)','#bdcfd1',1);c.save();c.beginPath();c.rect(xx+2,yy-10,tw-4,20);c.clip();textC(c,q.name,xx+tw/2,yy+4,'#264b56',size,'center','600');c.restore()});
 }
}
// Replaces the original flat-color model renderer; all existing model coordinates stay intact.
expScene=function(c,w,h,scene,cam,labels){
 const {sub,mul,dot:vdot,cross,unit}=W3,yaw=cam.yaw,pitch=cam.pitch,
 eye=[Math.sin(yaw)*Math.cos(pitch)*470,Math.sin(pitch)*470,Math.cos(yaw)*Math.cos(pitch)*470],
 forward=unit(mul(eye,-1)),right=[Math.cos(yaw),0,-Math.sin(yaw)],up=cross(right,forward),
 scale=Math.min(w/(scene.autoFit?scene.autoFit*1.3:scene.bridge?385:350),h/(scene.autoFit?scene.autoFit*.89:scene.bridge?275:235))*(cam.zoom||1),
 proj=v=>[w/2+vdot(v,right)*scale,h/2-vdot(v,up)*scale,vdot(v,forward)];
 sevenStage(c,w,h);
 let minY=Infinity,minX=Infinity,maxX=-Infinity,minZ=Infinity,maxZ=-Infinity;
 for(let f of scene.faces)for(let v of f.verts){minY=Math.min(minY,v[1]);minX=Math.min(minX,v[0]);maxX=Math.max(maxX,v[0]);minZ=Math.min(minZ,v[2]);maxZ=Math.max(maxZ,v[2])}
 if(Number.isFinite(minY)&&Math.sin(pitch)>.03)sevenShadow(c,[[minX,minY-2,minZ],[minX,minY-2,maxZ],[maxX,minY-2,minZ],[maxX,minY-2,maxZ]].map(proj),.20);
 const faces=scene.faces.map(f=>({...f,pts:f.verts.map(proj),dep:vdot(f.avg,forward)})).sort((a,b)=>a.layer-b.layer||b.dep-a.dep);
 for(let f of faces){if(f.edge&&vdot(f.n,eye)<-.01)continue;c.beginPath();f.pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=sevenFacePaint(c,f.color,f.n,f.pts,[-.4,.8,.55],sub(eye,f.avg));c.fill();if(f.edge){c.strokeStyle='rgba(44,62,69,.22)';c.lineWidth=.65;c.stroke()}}
 if(labels)sevenModelLabels(c,w,h,scene.labelList.map(l=>({name:l.name,p:proj(l.pos)})).filter(l=>l.p[0]>=0&&l.p[0]<=w&&l.p[1]>=0&&l.p[1]<=h));
};
