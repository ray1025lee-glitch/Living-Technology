// TechLab original 3D workshop renderer. Canvas projection, solid meshes and orbit camera;
// no WebGL, external library or downloads required. Dimensions are schematic, not machining specifications.
const W3={
 add:(a,b)=>a.map((v,i)=>v+b[i]), sub:(a,b)=>a.map((v,i)=>v-b[i]), mul:(a,s)=>a.map(v=>v*s),
 dot:(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],
 unit:a=>{let l=Math.hypot(...a)||1;return a.map(v=>v/l)},
 mix:(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),
 rotateY:(v,a)=>[Math.cos(a)*v[0]+Math.sin(a)*v[2],v[1],-Math.sin(a)*v[0]+Math.cos(a)*v[2]],
 rotateZ:(v,a)=>[Math.cos(a)*v[0]-Math.sin(a)*v[1],Math.sin(a)*v[0]+Math.cos(a)*v[1],v[2]]
};
function WorkshopScene(){
 const {add,sub,mul,dot,cross,unit,mix}=W3;
 const faces=[],labelList=[],digits=[];
 const push=(verts,color,edge=false,layer=1,center=null)=>{
  let n=unit(cross(sub(verts[1],verts[0]),sub(verts[2],verts[0]))),avg=verts.reduce((a,p)=>add(a,p),[0,0,0]).map(v=>v/verts.length);
  if(center&&dot(n,sub(avg,center))<0)n=mul(n,-1);
  faces.push({verts,n,avg,color,edge,layer});
 };
 const box=(center,dim,color,transform=v=>v,layer=1)=>{
  const [x,y,z]=dim.map(v=>v/2), verts=[[-x,-y,-z],[x,-y,-z],[x,y,-z],[-x,y,-z],[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z]].map(v=>transform(add(center,v)));
  const cen=transform(center);
  [[0,1,2,3],[4,7,6,5],[0,4,5,1],[3,2,6,7],[0,3,7,4],[1,5,6,2]].forEach(ix=>push(ix.map(i=>verts[i]),color,true,layer,cen));
 };
 const cyl=(a,b,r1,color,r2=r1,n=12,layer=1)=>{
  n=n>=10&&n<=24?Math.min(36,Math.ceil(n*1.4)):n;
  const axis=unit(sub(b,a)),u=unit(cross(axis,Math.abs(axis[1])>.9?[1,0,0]:[0,1,0])),v=cross(axis,u),cen=mix(a,b,.5), ring=(c,r)=>Array.from({length:n},(_,i)=>add(c,add(mul(u,r*Math.cos(i*2*Math.PI/n)),mul(v,r*Math.sin(i*2*Math.PI/n)))));
  const aa=ring(a,r1),bb=ring(b,r2);
  for(let i=0;i<n;i++){let j=(i+1)%n;push([aa[i],aa[j],bb[j],bb[i]],color,false,layer,cen)}
  push(aa,color,false,layer,cen);push(bb,color,false,layer,cen);
 };
 const poly=(vertices,color,layer=1)=>{if(vertices.length>=3)push(vertices,color,false,layer)};
 const extrusion=(points,thick,color,transform=v=>v,layer=1)=>{
  const A=points.map(([x,y])=>transform([x,y,-thick/2])),B=points.map(([x,y])=>transform([x,y,thick/2]));
  const center=A.concat(B).reduce((a,p)=>add(a,p),[0,0,0]).map(v=>v/(A.length*2));
  push(A,color,true,layer,center);push(B,color,true,layer,center);
  for(let i=0;i<A.length;i++){let j=(i+1)%A.length;push([A[i],A[j],B[j],B[i]],color,true,layer,center)}
 };
 const rod=(a,b,r,color,layer=1)=>cyl(a,b,r,color,r,10,layer);
 const line=(a,b,t,color,layer=2)=>{
  const d=sub(b,a),dx=d[0],dz=d[2],len=Math.hypot(dx,dz)||1,side=[-dz/len*t/2,0,dx/len*t/2];
  poly([add(a,side),sub(a,side),sub(b,side),add(b,side)],color,layer);
 };
 const disk=(x,y,z,r,color,layer=2)=>poly(Array.from({length:20},(_,i)=>[x+Math.cos(i*Math.PI/10)*r,y,z+Math.sin(i*Math.PI/10)*r]),color,layer);
 return {faces,labelList,digits,box,cyl,poly,extrusion,rod,line,disk,label:(name,pos)=>labelList.push({name,pos}),digit:(name,pos)=>digits.push({name,pos})};
}
// One source of truth for both views and the simulation interlock.
// All values are schematic world coordinates; the desktop ends at x=140.
function workshopSawConfig(kind,s){
 const fold=kind==='foldSaw',shift=s.overhang?0:-55,
  xMin=20+shift,xMax=190+shift,zMin=fold?36:12,zMax=77,
  base=s.backer?9:0,top=base+(fold?24:10),
  backerMax=Math.min(137,xMax),clampX=xMin+42,clampZ=68;
 const point=t=>[157+shift+(!fold&&s.curve?3.5*Math.sin(t*Math.PI*2):0),top,zMax-(zMax-zMin)*t];
 const lineMin=157+shift-(!fold&&s.curve?3.5:0);
 const clear=lineMin>140+8&&lineMin>backerMax+8&&xMax>lineMin&&clampX+9<backerMax&&zMax<85;
 const missing=[];
 if(!s.backer)missing.push('在工件下放入墊木');
 if(!s.overhang||!clear)missing.push('讓整條鋸線伸出桌邊及墊木');
 if(!s.clamped)missing.push('以 C 型夾固定工件');
 if(fold){if(!s.opened)missing.push('展開鋸片');if(!s.locked)missing.push('確認鋸片定位／鎖定')}
 else{if(!s.attached)missing.push('裝入鋸條');if(!s.tension)missing.push('確認鋸條安裝方向及張力')}
 return {fold,xMin,xMax,zMin,zMax,base,top,backerMax,clampX,clampZ,point,lineMin,clear,missing,ready:missing.length===0};
}
function workshopSawMessage(k,s){
 const a=workshopSawConfig(k,s);
 if(!a.ready)return '停止鋸切｜尚需：'+a.missing.join('、')+'。鋸具不接觸工件。';
 if(s.progress>=100)return '示範結束｜保留未鋸斷部分。實際完成切斷前，由教師確認餘料支承、手部位置及鋸片下方淨空。';
 return '模擬配置完成｜鋸線全段位於桌邊、墊木之外。'+(a.fold?'鋸齒向工件，沿鋸片長軸往復，僅直線。':'鋸條垂直桌面；鋸路、鋸條與鋸背同平面，上下往復，沿'+(s.curve?'緩曲線':'直線')+'緩慢推進。')+' 實體操作仍須教師檢查。';
}
function renderWorkshop3D(c,w,h,kind,s,camera){
 const sc=WorkshopScene(),{box,cyl,rod,line,disk,label,digit,poly,extrusion}=sc,{add,mul,sub,rotateY,rotateZ,dot,cross,unit}=W3;
 const progress=Math.max(0,Math.min(1,s.progress/100)), steel='#b1c0c8', darkSteel='#536974', body='#397d78', wood='#d1aa76', rubber='#314945', rust='#b37a49', gold='#cfa765';
 // The table is a fixed 3D reference. Its front edge is nearest the student.
 box([0,-8,0],[280,16,170],'#a6abb0',undefined,0);
 box([0,-19,0],[276,7,112],'#64747b',undefined,-.2);
 for(const x of [-112,112])for(const z of [-62,62])box([x,-57,z],[9,77,9],'#52636a',undefined,-1);
 // Light tabletop surface markings, always rendered before workpiece and tools.
 for(let x=-120;x<=120;x+=20)line([x,.25,-74],[x,.25,74],.23,'#a0a4a2',.1);
 for(let z=-60;z<=60;z+=20)line([-129,.27,z],[129,.27,z],.23,'#a0a4a2',.1);
 const grain=(center,dimensions,top,amount=12)=>{
  for(let i=0;i<amount;i++){
   const z=center[2]-dimensions[2]/2+4+(i*17%Math.max(1,dimensions[2]-8)),
    start=center[0]-dimensions[0]/2+5+(i*13%18),end=center[0]+dimensions[0]/2-5-(i*23%19);
   line([start,top+.18,z],[end,top+.18,z+Math.sin(i*2.2)*1.7],.35,'#b68d5d',1.2);
  }
 };
 const plank=(x,z,width,depth,height=9,bottom=0,col=wood)=>{
  box([x,bottom+height/2,z],[width,height,depth],col,undefined,1);
  grain([x,0,z],[width,0,depth],bottom+height,15);
  // Thin, subtle end-grain rings on exposed cross sections, model geometry only.
  for(const sign of [1])for(let j=0;j<3;j++){
   const xx=x+sign*(width/2+.06), yy=bottom+height*(j+1)/4;
   for(let i=0;i<8;i++){const zz=z-depth/2+2+i*(depth-4)/8,zz2=z-depth/2+2+(i+1)*(depth-4)/8;
    const y1=yy+Math.sin(i*.7+j)*Math.min(.65,height*.045),y2=yy+Math.sin((i+1)*.7+j)*Math.min(.65,height*.045);
    poly([[xx,y1,zz],[xx,y2,zz2],[xx,y2+.12,zz2],[xx,y1+.12,zz]],'#a57f56',1);
   }
  }
  return bottom+height;
 };
 const clamp3D=(x,top,z,close=1,turn=0)=>{
  const zFront=92,zPad=z,baseY=-36,th=9;
  // open C frame extends clear of the front edge, fixed upper jaw rests on the board.
  const points=[[x,top+4,zPad],[x,top+4,zFront],[x,top-4,zFront+6],[x,baseY+3,zFront+6],[x,baseY,zFront],[x,baseY,zPad]];
  for(let i=1;i<points.length;i++){rod(points[i-1],points[i],th/2,body,3);if(i<points.length-1)cyl(points[i],[points[i][0]+.1,points[i][1],points[i][2]],th/2,body,th/2,16,3)}
  box([x,baseY,zPad],[12,10,12],body,undefined,3);
  box([x,top+2,zPad],[15,4,15],darkSteel,undefined,3);
  const lowerLayer=camera.pitch>=0?-.05:3;
  cyl([x,baseY-10,zPad],[x,-17-(1-close)*10,zPad],2.4,steel,2.4,12,lowerLayer);
  const padY=-17-(1-close)*10;
  for(let i=0;i<12;i++){const yy=baseY-9+i*1.7;if(yy>=padY-1)break;cyl([x,yy,zPad],[x,yy+.55,zPad],3.1,darkSteel,3.1,12,lowerLayer)}

  cyl([x,padY-1,zPad],[x,padY+1,zPad],6,steel,6,16,lowerLayer);
  const turnA=turn*Math.PI*3;
  rod([x-Math.cos(turnA)*12,baseY-10,zPad-Math.sin(turnA)*12],[x+Math.cos(turnA)*12,baseY-10,zPad+Math.sin(turnA)*12],1.7,darkSteel,3);
  label('C 型夾',[x,top+5,zFront+6]);
 };
 const bit=(a,b,transform=v=>v,phase=0)=>{
  const aa=transform(a),bb=transform(b);
  cyl(aa,bb,2.2,steel,1.7,10,2);
  // Helical flute is visual only; does not imply a particular tool specification.
  for(let i=0;i<20;i++){
   let t=i/20,t2=(i+1)/20,one=[a[0]+2.25*Math.cos(t*14+phase),a[1]+(b[1]-a[1])*t,a[2]+2.25*Math.sin(t*14+phase)],two=[a[0]+2.25*Math.cos(t2*14+phase),a[1]+(b[1]-a[1])*t2,a[2]+2.25*Math.sin(t2*14+phase)];
   rod(transform(one),transform(two),.63,darkSteel,2);
  }
 };
 if(['drill','backer','clamp'].includes(kind)){
  const z=34,center=[0,0,z],base=s.backer?9:0;
  if(s.backer){plank(0,z,172,100,9,0,'#b88d65');label('墊木',[79,5,z+42])}
  const top=plank(0,z,144,96,10,base);
  label('工件',[65,top,z+32]);
  if(s.clamped||kind==='clamp')clamp3D(-53,top,72,kind==='clamp'?progress:1,progress);
  if(kind!=='clamp'){
   const ready=s.clamped&&s.backer&&(kind==='backer'||(s.attached&&Math.abs(s.angle)<=4));
   const p=ready?progress:0, start=top+20-24*p,angle=kind==='drill'?s.angle*Math.PI/180:0,
    T=v=>add(rotateZ(v,angle),[0,start,z]);
   if(kind==='drill'){
    cyl(T([0,54,0]),T([0,106,0]),5,steel,4.3,12,2);
    cyl(T([0,104,0]),T([0,129,0]),7,rust,8,16,2);
    cyl(T([0,62,-5]),T([0,62,8]),17,body,17,20,2);
    cyl(T([0,62,8]),T([0,62,11]),13,steel,13,20,2);
    for(let i=0;i<12;i++){
     const a=i*Math.PI/6;let p1=[17*Math.cos(a),62+17*Math.sin(a),-2],p2=[19*Math.cos(a),62+19*Math.sin(a),4];
     rod(T(p1),T(p2),2.1,darkSteel,2);
    }
    const crank=progress*Math.PI*8+(s.demoMotion||0)*Math.PI*2;
    const end=[Math.cos(crank)*25,62+Math.sin(crank)*25,14];
    rod(T([0,62,11]),T(end),2.8,darkSteel,2);
    cyl(T(end),T([end[0],end[1],end[2]+15]),4.7,rust,4.7,12,2);
    cyl(T([0,38,0]),T([0,54,0]),7, darkSteel,5,14,2);
    label('握柄',T([0,123,0]));label('手搖曲柄',T(end));label('夾頭',T([0,45,0]));
   }
   if(s.attached||kind==='backer'){
    bit([0,38,0],[0,0,0],T,progress*15);label('鑽頭',T([0,22,0]));
   }else{
    const dt=v=>[v[1]+53,top+4,z+v[0]+5];
    const bt=typeof s.bitBlend==='number'?s.bitBlend:0,B=v=>W3.mix(dt(v),T(v),bt);
    bit([0,38,0],[0,0,0],B);label('待安裝鑽頭',B([0,20,0]));
   }
   if(p>.78){disk(0,top+.24,z,3.2,'#634c39',1.4);}
  }
 }else if(kind==='studentSaw'||kind==='foldSaw'){
  const a=workshopSawConfig(kind,s),{fold,xMin,xMax,zMin,zMax,top,base,backerMax,clampX,clampZ,ready,point}=a;
  // Backer is entirely supported by the table; the saw path is never through it.
  if(s.backer){
   box([(xMin+backerMax)/2,4.5,(zMin+zMax)/2],[backerMax-xMin,9,zMax-zMin+12],'#b78c60',undefined,.9);
   for(const zz of [zMin-4,zMin-2,zMax+2,zMax+4])line([xMin+2,9.15,zz],[backerMax-2,9.15,zz],.32,'#8e6949',.95);
   label('墊木',[(xMin+backerMax)/2,4,zMax+5]);
  }
  plank((xMin+xMax)/2,(zMin+zMax)/2,xMax-xMin,zMax-zMin,top-base,base,'#d6b27f');
  label('工件',[xMin+15,top,zMin+10]);if(s.clamped)clamp3D(clampX,top,clampZ);
  // A physical edge marker and full path make clearance visible even before starting.
  line([140,.42,zMin-10],[140,.42,83],1.7,'#294b50',.2);
  label('桌邊',[140,0,zMin-10]);label('鋸線（'+(a.clear?'桌外':'桌內，禁止鋸切')+'）',point(.51));
  for(let i=0;i<48;i++){
   let q=i/48,r=(i+1)/48;
   if(i%2===0)line(add(point(q),[0,.34,0]),add(point(r),[0,.34,0]),1.15,a.clear?'#247b69':'#bd4b3c',1.4);
   if(ready&&!fold&&q<progress*.94)line(add(point(q),[0,.39,0]),add(point(Math.min(r,progress*.94)),[0,.39,0]),1.6,'#6e4e37',1.5);
  }
  const stroke=ready?Math.max(-1,Math.min(1,(s.stroke||0)/100)):0;
  if(!fold){
   // The bow stands upright in the overhang; handle and bottom junction remain BELOW the workpiece.
   // No part of the blade moves horizontally along its length; the feed follows the marked path.
   const p=ready?progress*.94:0, v=point(p), X=ready?v[0]:211,Z=ready?v[2]:93,Y=(ready?8:28)+stroke*10;
   const heading=ready&&s.curve?-Math.atan2(7*Math.PI*Math.cos(p*Math.PI*2),zMax-zMin):0;
   const T=v=>add(rotateY(v,heading),[X,Y,Z]), metallic='#aebbc2',edge='#6b7d84';
   const frame=[[0,51,0],[20,51,0],[65,48,0],[93,34,0],[103,20,0],[103,-33,0],[88,-46,0],[62,-52,0],[0,-52,0]];
   // Frame is in the blade's Y-Z cutting plane; the back is behind the blade, not sideways.
   const F=v=>T([v[2],v[1],v[0]]);
   for(let i=1;i<frame.length;i++)rod(F(frame[i-1]),F(frame[i]),3.7,metallic,2);
   for(let i=1;i<frame.length-1;i++)cyl(F(frame[i]),F(add(frame[i],[.03,0,0])),3.7,metallic,3.7,16,2);
   // End jaws, cylindrical ferrule, internal spindle and contoured wooden grip.
   for(const yy of [-52,51]){
    box([0,yy,0],[9,10,10],edge,F,2);
    cyl(F([-6,yy,0]),F([6,yy,0]),3.2,steel,3.2,16,2);
    cyl(F([5,yy,0]),F([8,yy,0]),4,darkSteel,4,12,2);
    box([8,yy,0],[1,5,10],metallic,F,2);
   }
   cyl(T([0,-56,0]),T([0,-65,0]),4.9,edge,5.7,20,2);
   const profile=[[-65,5.7],[-69,7.2],[-76,8.2],[-88,8],[-97,6.3],[-100,4.6]];
   for(let i=1;i<profile.length;i++)cyl(T([0,profile[i-1][0],0]),T([0,profile[i][0],0]),profile[i-1][1],i%2?'#a86e3e':'#b77d48',profile[i][1],20,2);
   cyl(T([0,-100,0]),T([0,-101,0]),4.6,'#916039',3,20,2);
   if(s.attached){
    // The blade is continuous; the section inside timber is occluded, not drawn on the surface.
    const low=-47,high=46,inside=ready&&Z<zMax-.4&&Z>zMin+.4;
    const spans=inside?[[low,Math.min(high,base-Y)],[Math.max(low,top-Y),high]]:[[low,high]];
    for(const [lo,hi] of spans)if(hi>lo){
     box([0,(lo+hi)/2,0],[.7,hi-lo,2.4],darkSteel,T,2);
     for(let y=lo+1;y+2.6<hi;y+=3.4)poly([T([-.44,y,-1.2]),T([-.44,y+1.7,-2.3]),T([-.44,y+3,-1.2])],'#536b77',2);
    }
    label('細鋸條（垂直）',T([0,32,0]));
   }else label('未裝鋸條',T([0,20,0]));
   label('鋸背（與鋸路同平面）',F([103,20,0]));label('握柄',T([0,-80,0]));
  }else{
   // Saw plate is in the vertical Y–Z plane. Its cutting teeth face down;
   // motion is along Z, parallel to the blade's long axis, not across the table.
   const X=ready?point(0)[0]:211, Z=ready?104+stroke*13:107;
   const depth=ready?progress*.55*(top-base):0,Y=ready?top+8-depth:top+38;
   const T=v=>[X+v[2],Y+v[1],Z-v[0]], opened=s.opened;
   const shell=[[-107,5],[-102,9],[-88,12],[-46,11],[-14,9],[1,7],[3,-4],[-10,-10],[-44,-12],[-81,-13],[-102,-9],[-110,-3]];
   for(const side of [-1,1]){
    const H=v=>T([v[0],v[1],v[2]+side*4.7]);
    extrusion(shell,4.5,'#b66c36',H,2);
    const inset=[[-102,3],[-95,7],[-49,7],[-22,5],[-13,2],[-15,-4],[-49,-8],[-89,-8],[-102,-4]];
    extrusion(inset,1.2,'#343e43',v=>T([v[0],v[1],v[2]+side*7.0]),2);
   }
   // Dark inner channel and fasteners connect both handle scales.
   extrusion([[-109,3],[-90,5],[-16,5],[-5,1],[-12,-6],[-103,-6]],5.8,'#465357',T,2);
   for(const xx of [-96,-50,-20]){cyl(T([xx,-1,-8.2]),T([xx,-1,8.2]),1.8,'#aeb8bb',1.8,16,2);
    for(const side of [-1,1])box([xx,-1,side*8.3],[2.3,.4,.3],'#5f6b6c',T,2)}
   for(let i=0;i<8;i++)for(const side of [-1,1])rod(T([-88+i*7,-7,side*7.9]),T([-84+i*7,5,side*7.9]),.40,'#697679',2);

   // Clip the portion obscured by the timber, keeping the teeth physically underneath the plate.
   // The parked tool may unfold; the workpiece cannot be contacted in an incomplete setup.
   const blend=typeof s.foldBlend==='number'?s.foldBlend:(opened?1:0),angle=Math.PI*(1-blend),
    U=v=>T(rotateZ(v,angle));
   const clip=(pts,axis,limit,sign)=>{
    let out=[];for(let i=0;i<pts.length;i++){
     const A=pts[i],B=pts[(i+1)%pts.length],a=(A[axis]-limit)*sign,b=(B[axis]-limit)*sign;
     if(a>=0)out.push(A);if((a>=0)!==(b>=0)){const q=a/(a-b);out.push([A[0]+(B[0]-A[0])*q,A[1]+(B[1]-A[1])*q])}
    }return out;
   };
   const plate=(pts,th,shade)=>{
    if(!ready){extrusion(pts,th,shade,U,2);return}
    const lo=Z-zMax,hi=Z-zMin;
    const near=clip(pts,0,lo,-1),far=clip(pts,0,hi,1),mid=clip(clip(clip(pts,0,lo,1),0,hi,-1),1,top-Y,1);
    for(const q of [near,mid,far])if(q.length>=3)extrusion(q,th,shade,T,2);
   };
   if(blend>.025){
    plate([[0,5],[20,6],[88,4],[108,-1],[103,-6],[0,-6]],1.8,'#c0ccd1');
    for(let i=0;i<17;i++){const x=4+i*5.9;plate([[x,-6],[x+1.8,-8.6],[x+5.5,-6]],1.4,'#687b84')}
    label('鋸片（鋸齒朝工件）',U([60,3,0]));
   }
   cyl(T([0,0,-8]),T([0,0,8]),4.1,'#60747d',4.1,20,2);
   cyl(T([0,0,-9]),T([0,0,9]),2.6,'#d5dfe2',2.6,16,2);
   box([-8,9,0],[11,4,9],s.locked?'#5c8471':'#bc7050',T,2);
   label('折疊轉軸',T([0,0,0]));label('定位／鎖定部位',T([-8,10,0]));label('握柄',T([-44,0,0]));
   if(ready&&progress>0){line([point(0)[0],top+.42,zMax],[point(0)[0],top+.42,zMin],1.6,'#80583d',1.45)}
  }
 }else if(kind==='ruler'){
  const top=plank(-20,-6,96,60,8);
  const x=-68+s.angle*1.6,z=37;
  box([x+80,3,z],[168,6,16],gold,undefined,2);
  for(let i=0;i<=100;i++){const X=x+i*1.6,len=i%10===0?8:i%5===0?5:3;line([X,6.2,z-8],[X,6.2,z-8+len],.35,'#574832',2.1);
   if(i%10===0)digit(s.shape==='cm'?String(i/10):String(i),[X,6.35,z+4]);}
  line([-68,top+.22,25],[-68,6.3,z-8],.65,'#367f76',2.2);line([28,top+.22,25],[28,6.3,z-8],.65,'#367f76',2.2);
  label('零刻度',[x,6,z+8]);label('木板 60 mm',[-20,top,-6]);
 }else if(kind==='square'){
  const top=plank(0,5,155,100,9),x=-58+progress*116,z=55,a=s.angle*Math.PI/180,T=v=>add(rotateY(v,a),[x,top+1,z]);
  box([0,-3,4],[44,8,9],rust,T,2);
  box([0,1,-43],[9,3,88],steel,T,2);
  for(let i=0;i<16;i++){const P=(x,z)=>T([x,2.65,z]);line(P(4.4,-i*5),P(i%5===0?-2:1,-i*5),.34,darkSteel,2.1)}
  if(s.marked){const m=s.marked, M=v=>add(rotateY(v,m.angle*Math.PI/180),[-58+m.p/100*116,top+.35,z]);line(M([5,0,0]),M([5,0,-85]),.9,'#267c67',1.5)}
  label('尺座',T([15,0,5]));label('尺身',T([1,2,-58]));
 }else if(kind==='pliers'||kind==='cutters'){
  const cutting=kind==='cutters',y=11,z=3,open=(1-progress)*.41,T=v=>add(v,[0,y,z]),wireZ=cutting?-34:-55;
  let bend=kind==='pliers'&&progress>.65?s.angle*Math.PI/180:0;
  if(cutting&&progress>.92){rod([-83,9,wireZ],[-5,9,wireZ],1.8,rust,2);rod([8,9,wireZ],[80,9,wireZ-10],1.8,rust,2)}
  else{rod([-82,9,wireZ],[0,9,wireZ],1.8,rust,2);rod([0,9,wireZ],[Math.cos(bend)*51,9,wireZ-Math.sin(bend)*51],1.8,rust,2)}
  for(const sign of [-1,1]){
   const U=v=>T(rotateY([v[0]*sign,v[1],v[2]],-sign*open));
   // Each actual jaw and handle is a separate hinged solid.
   rod(U([4,0,0]),U([15,0,28]),4,steel,2);
   cyl(U([15,0,24]),U([20,0,76]),7.5,body,8.5,14,2);
   if(cutting){
    const H=v=>U([v[0],v[2],v[1]]);
    extrusion([[0,0],[11,-7],[16,-30],[11,-38],[1,-38]],8,steel,H,2);
    rod(U([1,0,-17]),U([1,0,-36]),1.4,darkSteel,2);
   }else{
    const H=v=>U([v[0],v[2],v[1]]);
    extrusion([[0,0],[10,-9],[9,-34],[2,-61],[0,-61]],7,steel,H,2);
   }
  }
  cyl([0,y-5,z],[0,y+5,z],7.8,steel,7.8,14,2);
  label('轉軸',[0,y+5,z]);label(cutting?'斜向刃口':'細長鉗嘴',[0,y,wireZ]);label('握柄',[20,y,67]);
 }else if(kind==='file'||kind==='sandpaper'){
  const top=plank(0,5,150,92,11);
  if(kind==='file'){
   for(let i=0;i<12;i++){
    const x=-66+i*12,z=48;line([x,top+.2,z],[x+4,top+.2,z-1-Math.sin(i*3)*3*(1-progress)],.7,'#916942',1.4);
   }
   const x=-45+progress*90+(s.demoMotion||0)*6,z=48,T=v=>add(v,[x,top+5,z]);
   cyl(T([-52,0,0]),T([-24,0,0]),6.8,rust,7.8,14,2);
   if(s.shape==='圓銼'){cyl(T([-23,0,0]),T([52,0,0]),3.8,steel,2.6,14,2)}
   else{box([13,-1,0],[72,s.shape==='半圓銼'?6:4,12],steel,T,2);if(s.shape==='半圓銼')cyl(T([-23,1,0]),T([49,1,0]),5.5,steel,5,10,2)}
   for(let i=0;i<15;i++)rod(T([-20+i*4.6,2.8,-5]),T([-17+i*4.6,2.8,5]),.23,darkSteel,2.1);
   label('握柄',T([-41,0,0]));label(s.shape,T([20,2,0]));
  }else{
   let grit=s.grit,thickness=grit===80?.9:grit===120?.63:grit===180?.37:.22;
   for(let i=0;i<40;i++){
    let x=-71+i*47%132,z=-35+i*23%75,L=3+(i*11%15)*(1-progress*.8);
    line([x,top+.18,z],[Math.min(73,x+L),top+.18,z],thickness,'#98744e',1.35);
   }
   let x=-47+94*progress+(s.demoMotion||0)*5;
   box([x,top+2,10],[43,4,29],'#665f51',undefined,2);box([x,top+8,10],[41,9,27],rust,undefined,2);
   cyl([x-12,top+13,10],[x+12,top+13,10],6,rust,6,12,2);
   for(let i=0;i<20;i++){let xx=x-19+(i*17%38),zz=-3+i*9%26;disk(xx,top+4.1,zz,thickness*.5,'#a69b83',2.05)}
   label('#'+grit+' 砂紙',[x,top+3,24]);label('研磨墊塊',[x,top+15,10]);
  }
 }
 // Perspective camera. Coordinates and mesh normal lighting are recalculated for every camera view.
 const target=['studentSaw','foldSaw'].includes(kind)?[105,kind==='studentSaw'?4:16,kind==='studentSaw'?88:62]:[0,kind==='drill'?52:17,15];
 const yaw=camera.yaw,pitch=camera.pitch,dist=camera.dist,
  eye=add(target,[Math.sin(yaw)*Math.cos(pitch)*dist,Math.sin(pitch)*dist,Math.cos(yaw)*Math.cos(pitch)*dist]),
  forward=unit(sub(target,eye)),right=[Math.cos(yaw),0,-Math.sin(yaw)],up=cross(right,forward),
  focal=Math.min(w*.95,h*1.20),
  transform=v=>{const r=sub(v,eye);return {x:dot(r,right),y:dot(r,up),z:dot(r,forward)}},
  project=v=>{const o=transform(v);if(o.z<2)return null;return {x:w*.5+o.x*focal/o.z,y:h*.51-o.y*focal/o.z,z:o.z}};
 sevenStage(c,w,h,false);
 if(pitch>.03)sevenShadow(c,[[-145,-97,-86],[-145,-97,86],[145,-97,-86],[145,-97,86]].map(project).filter(Boolean).map(q=>[q.x,q.y]),.22);
 // Render opaque mesh faces from rear to front, respecting separate surface layers.
 const light=unit([-0.43,0.82,0.53]);

 const arr=sc.faces.map(face=>({...face,screen:face.verts.map(project),depth:transform(face.avg).z})).filter(f=>f.screen.every(Boolean)).sort((a,b)=>a.layer-b.layer||b.depth-a.depth);
 for(const f of arr){
  // Surface lines are intentionally double sided; solid faces facing away are culled.
  if(f.edge&&dot(f.n,sub(eye,f.avg))<-.001)continue;
  c.beginPath();f.screen.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.closePath();
  c.fillStyle=sevenFacePaint(c,f.color,f.n,f.screen.map(q=>[q.x,q.y]),light,sub(eye,f.avg));c.fill();
  if(f.edge){c.lineWidth=.55;c.strokeStyle='rgba(54,66,68,.25)';c.stroke()}
 }
 // Ruler numerals are annotations anchored to actual projected tick marks.
 c.font='600 '+Math.max(8,Math.min(11,w/65))+'px system-ui, sans-serif';c.textAlign='center';c.textBaseline='middle';
 for(const d of sc.digits){let q=project(d.pos);if(q&&q.x>5&&q.x<w-5&&q.y>5&&q.y<h-5){c.fillStyle='#433f2f';c.fillText(d.name,q.x,q.y)}}
 if(camera.labels!==false){
  const tags=sc.labelList.map((l,i)=>({name:l.name,q:project(l.pos),i})).filter(l=>l.q&&l.q.x>10&&l.q.x<w-10&&l.q.y>10&&l.q.y<h-16);
  c.textBaseline='alphabetic';sevenModelLabels(c,w,h,tags.map(t=>({name:t.name,p:[t.q.x,t.q.y]})));
 }
 c.textBaseline='alphabetic';c.textAlign='left';
 return sc;
}

// Short, reversible demonstrations show state changes in the virtual model.
// They are not an authorization or a substitute for step-by-step teacher training.
function workshopDemoState(kind,t,initial){
 t=Math.max(0,Math.min(1,t));const s={...initial},E=(a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),pct=(a,b)=>Math.round(100*E(a,b));
 let label='';
 if(kind==='drill'){
  s.attached=t>=.20;s.bitBlend=E(.04,.2);s.backer=t>=.30;s.clamped=t>=.42;s.angle=Math.round(16*(1-E(.42,.58)));
  s.progress=pct(.60,.96);s.demoMotion=t>.6?Math.sin(E(.60,.96)*Math.PI*14)*.4:0;
  label=t<.2?'觀察鑽頭與夾頭配置':t<.42?'墊木與工件固定':t<.6?'比較垂直方向':t<.98?'搖柄與鑽頭的運動關係':'完成數位展示';
 }else if(kind==='studentSaw'||kind==='foldSaw'){
  const fold=kind==='foldSaw';
  s.backer=t>=.12;s.overhang=t>=.24;s.clamped=t>=.38;
  s.attached=t>=.45;s.tension=t>=.55;s.opened=t>=.45;s.locked=t>=.55;if(fold)s.foldBlend=E(.39,.45);
  const ready=workshopSawConfig(kind,s).ready;
  s.progress=ready?pct(.58,.96):0;s.stroke=ready?Math.round(Math.sin(E(.58,.96)*Math.PI*16)*100):0;
  label=t<.12?'停止：工件未配置':t<.24?'先放入墊木':t<.38?'整條鋸線移至桌邊外':t<.45?'C 型夾固定':t<.58?(fold?'確認展開及定位／鎖定':'確認鋸條裝設及張力'):t<.96?(fold?'沿鋸片長軸往復，逐步直線鋸切':'鋸條垂直上下往復，沿標記推進'):'保留未鋸斷部分，等待教師確認';
 }else if(kind==='ruler'){
  s.angle=Math.round(-16*(1-E(.1,.72)));label=t<.75?'移動直尺，讓零刻度對齊起點':'讀取 60 mm（6 cm）';
 }else if(kind==='square'){
  s.angle=Math.round(15*(1-E(.06,.46)));s.progress=Math.round(25+35*E(.48,.76));
  s.marked=t>=.8?{p:s.progress,angle:0}:null;label=t<.48?'觀察尺座與基準邊':t<.8?'沿基準邊移動尺座':'比較畫出的 90° 線';
 }else if(kind==='backer'){
  s.backer=t>.45;s.clamped=t>.55;s.progress=t>.62?pct(.62,.96):0;
  label=t<.45?'未支承：停止鑽孔':t<.62?'加入墊木與固定配置':'對照支承效果（不鑽入桌板）';
 }else if(kind==='pliers'){
  s.progress=pct(.06,.48);s.angle=Math.round(75*E(.55,.95));
  label=t<.5?'觀察鉗口開合':'夾持線材與彎折模型';
 }else if(kind==='cutters'){
  s.progress=pct(.08,.82);label=t<.82?'觀察斜向刃口接近線材':'剪切後的模型狀態';
 }else if(kind==='clamp'){
  s.backer=t>.20;s.progress=pct(.25,.95);label=t<.25?'工件及墊木配置':'螺桿位置與壓頭移動示意';
 }else if(kind==='file'||kind==='sandpaper'){
  s.progress=pct(.08,.97);s.demoMotion=Math.sin(E(.08,.97)*Math.PI*22);label=kind==='file'?'觀察銼刀移動與局部輪廓':'觀察砂磨墊塊與不同磨痕';
 }
 return {state:s,label};
}
