// V0.11 original offline interactive models. All dimensions/forces are schematic
// unless explicitly identified as ideal mathematical ratios. No engineering certification.
const mechCatalog = [
 ['gear','正齒輪','手搖鑽、機械鐘錶','兩個外嚙合齒輪反向旋轉；齒數越多，同模數下節圓越大。從動轉速＝主動轉速×主動齒數÷從動齒數。',[['z1','主動齒數',20,12,36,2,'齒'],['z2','從動齒數',32,16,48,2,'齒']]],
 ['bevel','傘齒輪','手搖鑽轉角傳動、汽車差速器','傾斜齒面使兩個相交軸之間傳遞旋轉。模型展示垂直軸與水平軸，不模擬精確齒面。',[]],
 ['worm','蝸桿蝸輪','手搖絞盤、調整機構','螺旋狀蝸桿帶動蝸輪，通常可取得大減速比；是否自鎖須視導程與摩擦，不一定自鎖。',[['teeth','蝸輪齒數',24,12,40,2,'齒']]],
 ['rack','齒輪齒條','汽車齒條轉向、滑動門','旋轉齒輪與直線齒條嚙合，將轉動轉為直線位移；實物行程受齒條長度限制。',[['range','往復角幅',65,20,110,5,'°']]],
 ['cam','凸輪','引擎汽門、凸輪木製玩具','凸輪輪廓控制從動件位置，將旋轉轉成升降。偏心圓凸輪的理想行程為偏心量兩倍。',[['ecc','偏心量／凸起',12,0,24,1,'相對值'],['shape','凸輪形狀',0,0,2,1,'樣式']]],
 ['crank','曲柄滑塊','活塞引擎、縫紉機','曲柄旋轉，連桿將轉動轉成滑塊的直線往復；理想行程等於曲柄半徑的兩倍。',[['r','曲柄半徑',24,10,38,1,'mm'],['len','連桿長度',96,78,135,1,'mm']]],
 ['four','四連桿','汽車雨刷的部分驅動連桿','四件剛性構件構成閉迴路。曲柄帶動連桿與搖桿，輸出可為擺動。',[['r','曲柄長度',23,13,30,1,'mm'],['rock','搖桿長度',75,64,88,1,'mm']]],
 ['belt','皮帶與帶輪','跑步機、傳統鑽床','無打滑的理想情況下，從動轉速與帶輪直徑成反比；開口帶同向、交叉帶反向。',[['radius','從動輪半徑',42,28,56,1,'mm'],['cross','交叉皮帶（0否／1是）',0,0,1,1,'']]],
 ['chain','鏈條與鏈輪','腳踏車、輸送機','鏈條與鏈輪嚙合傳動；一般開口配置同向，速度比由齒數決定。',[['teeth','從動鏈輪齒數',32,16,42,2,'齒']]],
 ['ratchet','棘輪','棘輪扳手、絞盤止逆','棘爪跨越齒面時允許單向轉動，反向時抵住棘齒。模型僅呈現單向原理。',[['reverse','嘗試反轉（0否／1是）',0,0,1,1,'']]],
 ['scissor','剪式升降','剪式千斤頂、升降平台','兩根交叉桿件的角度改變使平台升降；真實升降設備須有導引與安全鎖定。',[['open','展開程度',65,15,95,1,'%']]],
 ['lever','槓桿','剪刀、開瓶器、鑷子','理想平衡：施力×施力臂＝負載×負載臂；三類槓桿的支點、施力點、抗力點排列不同。',[['arm','施力臂',80,40,110,5,'mm'],['load','負載力臂',45,20,65,5,'mm']]],
 ['pulley','滑輪','旗桿、吊車','定滑輪主要改變施力方向；理想動滑輪由兩段繩支承時，所需拉力約為負載一半，拉繩距離為提升高度兩倍。',[['moving','動滑輪（0否／1是）',1,0,1,1,'']]],
 ['wheel','輪軸','門把、方向盤','輪與軸同角速度，較大的輪半徑可增加力矩；理想機械利益是輪半徑÷軸半徑。',[['radius','輪半徑',55,35,65,5,'mm'],['axle','軸半徑',15,10,30,5,'mm']]],
 ['ramp','斜面','無障礙坡道、推車坡板','相同提升高度、忽略摩擦時，坡道越長，沿斜面所需力越小。',[['rise','坡高',55,25,85,5,'相對值']]],
 ['screw','螺旋','C 型夾、螺絲','螺紋把旋轉轉為軸向位移；單線螺紋每圈位移等於螺距。',[['pitch','螺距',8,4,12,1,'mm']]],
 ['wedge','楔形','鑿刀、斧頭','楔形把沿楔子的推力轉換為兩側分開的作用；動畫只顯示原理，不作工具操作示範。',[['angle','楔角',32,16,60,4,'°']]]
];
const structureCatalog=[
 ['pull','拉力','吊橋鋼索、繩索','沿構件軸向向外拉，構件有伸長趨勢。',[]],
 ['press','壓力','建築柱子、椅腳','沿構件軸向向內壓；細長受壓構件也可能挫屈。',[]],
 ['shear','剪力','螺栓接合、剪刀','平行相反的作用使材料兩部分有相對滑移趨勢。',[]],
 ['bend','彎曲','橋面、書架','梁受橫向負荷會彎曲，其兩側通常分別受拉、受壓。',[['span','支撐跨度',170,110,220,10,'相對值']]],
 ['twist','扭轉','傳動軸、轉門把','梁或軸受到力矩時，截面有相對轉動。',[]],
 ['buckle','挫屈','細長柱、受壓斜桿','細長構件受壓時可能突然側向變形；此處不預測實際臨界荷重。',[]],
 ['brace','三角形與四邊形','桁架屋頂、腳踏車車架、門窗框','相同邊長的理想鉸接三角形可維持形狀；四邊形易側移，加入斜撐後形成三角形，限制變形。',[['brace','四邊形加斜撐（0無／1有）',0,0,1,1,'']]],
 ['arcshape','圓環與拱形','圓管、瓶蓋、拱門、石拱橋','圓環及拱形會沿曲線傳遞力量；拱腳需要可靠支撐，局部受壓的圓環仍可能變形。',[['form','幾何形狀（0圓環／1拱形）',1,0,1,1,'']]],
 ['section','截面形狀比較','工字梁、角材、槽鋼','材料分布、截面幾何和方向影響抗彎能力。不能僅以形狀判定絕對強度。',[['section','截面（0平板、1 L、2 U、3 工字）',0,0,3,1,'']]],
 ['fold','摺疊與蜂巢形狀','瓦楞紙板、蜂巢板','立體摺線或蜂巢芯可使薄片在特定方向更抗彎，同時保持輕量。',[['honey','蜂巢（0摺疊／1蜂巢）',0,0,1,1,'']]],
 ['balance','重心與底座','吊車支腿、寬底家具','靜止且只有重力及支撐反力時，重心投影在支撐範圍內較不易傾倒。',[['width','底座寬度',106,55,180,5,'相對值'],['offset','重心偏移',25,-100,100,5,'相對值']]],
 ['join','接合方式','木工膠、螺栓、榫槽','不同接合適用不同材料與作用方向；接合品質會影響力如何傳遞。',[['joint','接合（0黏合、1螺栓、2插榫）',0,0,2,1,'']]],
 ['beam','梁橋','一般跨河橋、公路高架橋','橋面梁將荷重傳遞至橋墩或橋台。',[]],
 ['arch','拱橋','石拱橋、鋼拱橋','拱形構件主要以壓力傳力，側向推力須由支承承接。',[]],
 ['truss','桁架橋','鋼桁架鐵路橋','由三角形桿件組成，理想桁架中各桿主要受拉或受壓。',[]],
 ['suspension','懸索橋','吊橋、金門大橋（美國）','橋板經吊索將荷重傳給主纜，再傳向塔柱與錨定。',[]],
 ['cable','斜張橋','淡江大橋、高屏溪斜張橋','斜拉索直接連接橋塔及橋面；塔、索與橋面共同傳力。',[]],
 ['moving','活動橋','雙葉開合橋','橋面由轉軸及機構控制開合；固定段與橋台提供支承。',[['angle','開合角度',35,0,75,5,'°']]]
];
const structureForceIds=['pull','press','shear','bend','twist','buckle'];
const structureGeometryIds=['brace','arcshape','section','fold','balance','join'];
const structureBridgeIds=['beam','arch','truss','suspension','cable','moving'];
const expColor={teal:'#438c87',blue:'#547d9c',gold:'#d5a35f',steel:'#9aafb9',dark:'#314b58',red:'#c8664d',wood:'#d1a26e',light:'#dee8e9'};
function expScene(c,w,h,scene,cam,labels){
 const {add,sub,mul,dot:vdot,cross,unit}=W3;
 const t=[0,0,0], yaw=cam.yaw,pitch=cam.pitch,
 eye=[Math.sin(yaw)*Math.cos(pitch)*470,Math.sin(pitch)*470,Math.cos(yaw)*Math.cos(pitch)*470],
 forward=unit(sub(t,eye)),right=unit(cross(forward,Math.abs(Math.cos(pitch))<.001?[0,0,1]:[0,1,0])),up=cross(right,forward),
 scale=Math.min(w/(scene.bridge?385:350),h/(scene.bridge?275:235))*(cam.zoom||1), proj=v=>[w/2+vdot(v,right)*scale,h/2-vdot(v,up)*scale,vdot(v,forward)];
 c.clearRect(0,0,w,h);const bg=c.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#eff5f5');bg.addColorStop(1,'#e5eeee');c.fillStyle=bg;c.fillRect(0,0,w,h);gridBg(c,w,h,24,'#a7c1c528');
 const light=unit([-.4,.8,.55]);
 function shade(hex,n){let a=hex.slice(1).match(/.{2}/g).map(s=>parseInt(s,16)),f=.65+.35*Math.max(0,vdot(n,light));return 'rgb('+a.map(x=>Math.round(x*f)).join(',')+')'}
 const faces=scene.faces.map(f=>({...f,pts:f.verts.map(proj),dep:vdot(f.avg,forward)})).sort((a,b)=>a.layer-b.layer||b.dep-a.dep);
 for(let f of faces){if(f.edge&&vdot(f.n,sub(eye,f.avg))<0)continue;c.beginPath();f.pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fillStyle=shade(f.color,f.n);c.fill();if(f.edge){c.strokeStyle='#2d465d30';c.lineWidth=.7;c.stroke()}}
 if(labels){let used=[];for(let l of scene.labelList){let [x,y]=proj(l.pos),xx=x<w*.5?12:w-12,yy=Math.max(15,Math.min(h-17,y));let side=xx===12;for(let k of used)if(k.side===side&&Math.abs(k.y-yy)<25)yy=Math.min(h-17,k.y+27);used.push({side,y:yy});c.font='600 12px system-ui';let tw=c.measureText(l.name).width+13, bx=side?xx:xx-tw;line(c,[[x,y],[side?bx+tw:bx,yy]],'#41656caa',1);dot(c,x,y,3,'#286e64');hwRound(c,bx,yy-10,tw,21,4,'#ffffff','#b1c8ca',1);textC(c,l.name,bx+tw/2,yy+4,'#244652',12,'center','600')}}
}
// All bridge pieces share a single coordinate system. Angles/loads are visual only.
// Deck thickness, bearing height, pier cap, foundations and hinge axes meet in 3D.
function expBridgeAssembly(sc,mode,a,V={}){
 sc.bridge=true;
 const {box,cyl,rod,extrusion,label}=sc,C=expColor;
 const P=(x,y,z=0)=>[x,y,z], span=114, end=126, deckTop=-8,deckBottom=-16,girderBottom=-28,capTop=-32,ground=-108,roadWidth=60;
 const railZ=[-19,19],edgeZ=[-28,28],towerZ=[-33,33];
 const strut=(u,v,r=3,col=C.teal)=>rod(u,v,r,col);
 const joint=(name,pos)=>label(name,pos);
 const column=(x,z,low,high,dx,dz,color)=>{if(high>low)box(P(x,(low+high)/2,z),[dx,high-low,dz],color)};
 // Foundation top -> pier shaft -> cap top -> bearing pad -> girder lower face.
 function pier(x,wide=0){
  const width=wide?34:32,depth=wide?84:76;
  column(x,0,ground,ground+13,width+10,depth+6,C.dark);
  column(x,0,ground+13,capTop-11,width,depth-13,C.steel);
  column(x,0,capTop-11,capTop,width+9,depth,C.steel);
 }
 function bearings(x){for(const z of railZ)column(x,z,capTop,girderBottom,13,17,C.dark)}
 function road(x1,x2){const x=(x1+x2)/2,L=x2-x1;box(P(x,(deckTop+deckBottom)/2,0),[L,deckTop-deckBottom,roadWidth],C.wood);for(const z of railZ)box(P(x,(deckBottom+girderBottom)/2,z),[L,deckBottom-girderBottom,10],C.gold)}
 function loadArrow(x,y){const f=(V.force??50)/100*(V.animate?(1+Math.sin(a))/2:1);if(f<=0)return;const tip=P(x,y+2,0),start=P(x,y+16+34*f,0);rod(start,P(x,tip[1]+7,0),1.7,C.red,2);cyl(P(x,tip[1]+8,0),tip,4.5,C.red,.1,12,2)}
 pier(-span,mode==='moving');pier(span,mode==='moving');
 if(mode==='moving'){
  // A fixed cross-axis passes through both stationary hinge housings and the rotating slab.
  // The inner deck tips meet at x=0 at 0 degrees; the axis never leaves the pier.
  const angle=(V.angle??35)*Math.PI/180*(V.animate?(1-Math.cos(a))/2:1),pivotY=(deckTop+deckBottom)/2;
  for(const side of [-1,1]){
   const x=side*span,dir=-side;
   // Fixed approach slab and its two bearings over the outer half of the abutment.
   const outer=x+side*24,inner=x+side*3;
   road(Math.min(outer,inner),Math.max(outer,inner));
   bearings(x+side*10);
   for(const z of [-35,35]){
    column(x,z,capTop,pivotY+3,16,12,C.blue);
   }
   cyl(P(x,pivotY,-42),P(x,pivotY,42),5,C.dark,5,20);
   const T=v=>P(x+dir*(v[0]*Math.cos(angle)-v[1]*Math.sin(angle)),pivotY+v[0]*Math.sin(angle)+v[1]*Math.cos(angle),v[2]);
   box([span/2,0,0],[span,deckTop-deckBottom,roadWidth],C.wood,T);
   for(const z of railZ)box([span/2,-10,z],[span-6,12,10],C.gold,T);
   if(V.truss){for(const z of edgeZ){const n=4,step=span/n;for(let k=0;k<n;k++){let u=k*step,v=u+step,m=(u+v)/2;strut(T([u,3,z]),T([m,24,z]),2.2,C.teal);strut(T([m,24,z]),T([v,3,z]),2.2,C.teal);if(k<n-1)strut(T([m,24,z]),T([m+step,24,z]),2.2,C.teal)}}}
   if(side===-1)joint('固定轉軸',P(x,pivotY,39));
   if(side===1)joint('橋台與軸承座',P(x,capTop+8,32));
  }
  joint('可開合橋面',P(-span+span*.56*Math.cos(angle),pivotY+span*.56*Math.sin(angle),0));
  return [['開合角度',Math.round(angle*180/Math.PI)+'°'],['橋面狀態',angle<.001?'閉合':'開啟'],['轉軸','固定於橋台']];
 }
 bearings(-span);bearings(span);road(-end,end);
 joint('橋台',P(-span,capTop-27,36));joint('支承墊',P(span,(capTop+girderBottom)/2,19));joint('橋面與主梁',P(0,deckTop,30));
 if(mode==='arch'){
  // Deck arch: the arch ends enter the abutments; spandrel posts reach the girder underside.
  const R=106,yFoot=-82,yCrown=-32,half=5,archY=x=>yFoot+(yCrown-yFoot)*(1-(x/R)**2);
  for(const z of railZ){
   const xs=Array.from({length:33},(_,i)=>-R+2*R*i/32);
   const profile=xs.map(x=>[x,archY(x)+half]).concat([...xs].reverse().map(x=>[x,archY(x)-half]));
   extrusion(profile,12,C.teal,v=>P(v[0],v[1],v[2]+z));
   for(const x of [-87,-58,-29,0,29,58,87])column(x,z,archY(x)+half-1,girderBottom,7,9,C.blue);
  }
  joint('拱腳連至橋台',P(-R,yFoot,19));joint('拱肋',P(0,yCrown,19));joint('支柱',P(58,archY(58)+12,19));
 }else if(mode==='truss'){
  // Bottom chord joints overlap the deck edge; diagonal ends share exact node coordinates.
  const N=6,step=2*span/N;
  for(const z of edgeZ){
   const bot=Array.from({length:N+1},(_,i)=>P(-span+i*step,deckTop,z));
   const top=Array.from({length:N},(_,i)=>P(-span+(i+.5)*step,46,z));
   for(let i=0;i<N;i++){strut(bot[i],bot[i+1],3.6,C.teal);strut(bot[i],top[i],3.6,C.teal);strut(top[i],bot[i+1],3.6,C.teal);if(i<N-1)strut(top[i],top[i+1],3.6,C.teal)}
  }
  for(let k=0;k<N;k++){let x=-span+(k+.5)*step;strut(P(x,46,-28),P(x,46,28),2.8,C.blue)}
  joint('三角形桿件',P(0,42,28));
 }else if(mode==='suspension'||mode==='cable'){
  const tx=64,towerTop=80;
  // Towers stand on real piers; crossbeams connect legs. The deck has bearings at tower caps.
  for(const x of [-tx,tx]){
   pier(x,1);bearings(x);
   for(const z of towerZ)column(x,z,capTop,towerTop,11,12,C.blue);
   box(P(x,61,0),[11,9,66],C.blue);
  }
  joint('橋塔與橋墩',P(-tx,capTop-30,33));
  if(mode==='suspension'){
   const ax=136,anchorY=-20,centerY=19,cableY=x=>Math.abs(x)<=tx?centerY+(towerTop-centerY)*(x/tx)**2:towerTop+(anchorY-towerTop)*(Math.abs(x)-tx)/(ax-tx);
   for(const z of towerZ){
    for(const side of [-1,1])column(side*ax,z,ground+13,anchorY+7,18,18,C.steel);
    // The anchorage block rests on the outer part of the abutment foundation; cable ends are embedded inside.
    const xs=Array.from({length:49},(_,i)=>-ax+2*ax*i/48).concat([-tx,tx]).sort((x,y)=>x-y).filter((x,i,arr)=>i===0||x-arr[i-1]>.001);
    for(let i=0;i<xs.length-1;i++)strut(P(xs[i],cableY(xs[i]),z),P(xs[i+1],cableY(xs[i+1]),z),2.5,C.dark);
    for(const x of [-114,-98,-82,-48,-32,-16,0,16,32,48,82,98,114]){let cy=cableY(x);if(cy>deckTop+2){const bottom=P(x,deckTop-1,z>0?28:-28);strut(P(x,cy,z),bottom,1.5,C.steel)}}
   }
   joint('主纜',P(0,centerY,33));joint('吊索',P(32,(cableY(32)+deckTop)/2,33));joint('纜索錨定',P(136,anchorY,33));
  }else{
   for(const z of towerZ)for(const side of [-1,1]){
    let x=side*tx;
    for(const [offset,height] of [[-54,76],[-37,65],[-19,52],[19,52],[37,65],[54,76]]){
     let dx=x+side*offset;if(Math.abs(dx)>end)continue;strut(P(x,height,z),P(dx,deckTop-1,z>0?28:-28),1.8,C.teal);
    }
   }
   joint('斜拉索',P(36,40,33));joint('橋塔',P(64,76,33));
  }
 }
 const x=Number.isFinite(V.loadX)?V.loadX:(V.animate?-80+160*(1+Math.sin(a))/2:0);
 box(P(x,deckTop+7,0),[25,14,18],C.teal);loadArrow(x,deckTop+14);
 return [['荷重','觀察作用位置與支承關係'],['模型','定性示意，非承載計算']];
}

function expModel(mode,a,V,isStruct){
 const sc=WorkshopScene(),{box,cyl,rod,extrusion,poly,label}=sc,C=expColor;
 const P=(x,y,z=0)=>[x,y,z], Z=(p,k)=>[p[0],p[1],k], disk=(x,y,r,color,z=0,t=10)=>cyl(P(x,y,z-t/2),P(x,y,z+t/2),r,color,r,24,1),
 link=(u,v,col=C.teal,th=4,z=0)=>{rod(Z(u,z),Z(v,z),th,col,1);disk(u[0],u[1],th*1.24,C.dark,z+2,5);disk(v[0],v[1],th*1.24,C.dark,z+2,5)},
 arrow=(u,v,color=C.red)=>{let d=W3.sub(v,u),n=W3.unit(d);rod(u,W3.add(v,W3.mul(n,-9)),1.8,color,2);cyl(W3.add(v,W3.mul(n,-10)),v,5.2,color,.1,12,2)},
 gear=(x,y,r,z,n,rot,color,T=null)=>{let pts=[];for(let i=0;i<n*4;i++){let th=TAU*i/(n*4)+rot,rr=r*(i%4===0||i%4===3?.91:1.06);pts.push([Math.cos(th)*rr,Math.sin(th)*rr])}const ff=T||((v)=>[x+v[0],y+v[1],z+v[2]]);extrusion(pts,9,color,ff,1);cyl(ff([0,0,-7]),ff([0,0,7]),r*.16,C.dark,r*.16,16,2);rod(ff([0,0,5]),ff([r*.74,0,5]),1.5,C.light,2);};
 const tag=(name,x,y,z=8)=>label(name,P(x,y,z)), sine=(1+Math.sin(a))/2, f=V.force/100*(V.animate?sine:1),q=Math.sin(a),metrics=[];
 if(!isStruct){
  switch(mode){
  case 'gear':{let k=1.45,r=V.z1*k,R=V.z2*k,x=-(r+R)/2,y=0;gear(x,0,r,0,V.z1,a,C.teal);gear(x+r+R,0,R,0,V.z2,-a*V.z1/V.z2+Math.PI/V.z2,C.gold);tag('主動輪',x,-r-9);tag('從動輪',x+r+R,-R-9);metrics.push(['傳動比',(V.z2/V.z1).toFixed(2)+' : 1'],['從動轉速（理想）',(V.rpm*V.z1/V.z2).toFixed(1)+' RPM'],['方向','相反']);break}
  case 'bevel':{const aa=a,bb=-a;const T=v=>[v[2]-17,v[0]-20,v[1]],U=v=>[v[0]+13,v[2]+13,v[1]];gear(0,0,37,0,24,aa,C.teal,T);cyl(P(-58,-20,0),P(-22,-20,0),13,C.steel,27,20);rod(P(-105,-20,0),P(-55,-20,0),6,C.dark);gear(0,0,37,0,24,bb,C.gold,U);cyl(P(13,17,0),P(13,56,0),26,C.steel,12,24);rod(P(13,54,0),P(13,98,0),6,C.dark);tag('水平輸入軸',-85,-20);tag('垂直輸出軸',13,82);metrics.push(['軸交角','90°'],['示意傳動比','1 : 1']);break}
  case 'worm':{let r=V.teeth*1.45,x=10,y=-25;gear(x,y,r,0,V.teeth,-a/V.teeth,C.gold);let yy=y+r+13;rod(P(-82,yy,0),P(80,yy,0),8,C.steel);for(let i=0;i<100;i++){const p=j=>P(-70+140*j/100,yy+12*Math.cos(j*TAU/15+a),12*Math.sin(j*TAU/15+a));rod(p(i),p(i+1),2.4,C.teal)}tag('單線蝸桿',0,yy+18);tag('蝸輪',x,y-r*.8);metrics.push(['減速比（單線）',V.teeth+' : 1'],['輪轉速',(V.rpm/V.teeth).toFixed(2)+' RPM']);break}
  case 'rack':{let t=Math.sin(a)*V.range*Math.PI/180,r=38,x=-t*r;gear(0,26,r,0,26,t,C.teal);box(P(x,-20,0),[205,13,10],C.gold);for(let j=-9;j<=9;j++)box(P(x+j*10,-11,0),[5,6,10],C.gold);arrow(P(-105,-54,0),P(105,-54,0),C.blue);tag('齒輪',0,60);tag('齒條',x,-20);metrics.push(['相對位移',Math.round(x)+' mm'],['運動轉換','旋轉 ⇄ 直線']);break}
  case 'cam':{let rad=34,e=V.ecc,shape=V.shape,pts=[];let support=-Infinity;for(let i=0;i<96;i++){const t=TAU*i/96,r=shape===0?rad:rad+e*(shape===1?.5+.5*Math.cos(t):.48+.28*Math.cos(t)+.2*Math.cos(3*t));let x=r*Math.cos(t),y=r*Math.sin(t);if(!shape)x+=e;let X=x*Math.cos(a)-y*Math.sin(a),Y=x*Math.sin(a)+y*Math.cos(a)-38;pts.push([X,Y]);support=Math.max(support,Y)}extrusion(pts,12,C.gold);disk(0,-38,5,C.dark,8,8);box(P(0,support+5,0),[110,10,16],C.teal);box(P(0,support+36,0),[12,56,12],C.teal);for(let x of [-24,24])box(P(x,55,0),[6,70,20],C.steel);tag('凸輪',0,-65);tag('平底從動件',0,support+30);metrics.push(['輪廓',['偏心圓','梨形近似','多凸起近似'][shape]],['高度（相對）',support.toFixed(1)],['運動','旋轉 → 往復']);break}
  case 'crank':{let r=V.r,l=V.len,A=[-78,0],B=[A[0]+r*Math.cos(a),r*Math.sin(a)],D=[B[0]+Math.sqrt(l*l-B[1]*B[1]),0];disk(A[0],0,r+5,C.steel);link(A,B,C.gold,4,8);link(B,D,C.teal,5,13);box(P(D[0],0,10),[28,24,24],C.blue);for(let y of [-20,20])rod(P(-25,y,0),P(155,y,0),3,C.dark);tag('曲柄',A[0],-r-12);tag('連桿',(B[0]+D[0])/2,20);tag('滑塊',D[0],-18);metrics.push(['理想行程',2*r+' mm'],['滑塊位置',D[0].toFixed(1)+' mm']);break}
  case 'four':{let A=[-65,-30],D=[65,-30],r=V.r,R=V.rock,L=114,B=[A[0]+r*Math.cos(a),A[1]+r*Math.sin(a)],dx=D[0]-B[0],dy=D[1]-B[1],d=Math.hypot(dx,dy),u=(L*L-R*R+d*d)/(2*d),hh=Math.sqrt(Math.max(0,L*L-u*u)),X=[B[0]+u*dx/d-hh*dy/d,B[1]+u*dy/d+hh*dx/d];link(A,D,C.dark,4,-5);link(A,B,C.gold,5,3);link(B,X,C.teal,5,7);link(X,D,C.blue,5,3);tag('機架',0,-48);tag('曲柄',B[0],B[1]);tag('連桿',(B[0]+X[0])/2,(B[1]+X[1])/2);tag('搖桿',X[0],X[1]);metrics.push(['輸出擺角',Math.round(Math.atan2(X[1]-D[1],X[0]-D[0])*180/Math.PI)+'°'],['閉迴路','四構件']);break}
  case 'belt':case 'chain':{let chain=mode==='chain',r=30,R=chain?V.teeth*1.14:V.radius,x1=-73,x2=73,crossed=!chain&&V.cross,ratio=r/R,rot2=a*ratio*(crossed?-1:1);if(chain){let z1=26;gear(x1,0,r,0,z1,a,C.teal);gear(x2,0,R,0,V.teeth,rot2,C.gold);}else{for(let [x,rr,rot,col] of [[x1,r,a,C.teal],[x2,R,rot2,C.gold]]){disk(x,0,rr,col);disk(x,0,rr*.84,C.steel,6,2);rod(P(x,0,8),P(x+rr*.72*Math.cos(rot),rr*.72*Math.sin(rot),8),2,C.dark)}}let ang=Math.asin(crossed?(R+r)/(x2-x1):(R-r)/(x2-x1));let pts;
   if(crossed){let s=Math.sin(ang),c=Math.cos(ang);pts=[[x1+r*s,r*c],[x2-R*s,-R*c],[x2-R*s,R*c],[x1+r*s,-r*c]]}else{let s=Math.sin(-ang),c=Math.cos(ang);pts=[[x1+r*s,r*c],[x2+R*s,R*c],[x2+R*s,-R*c],[x1+r*s,-r*c]]}
   // Connect both common tangents with the external wrap arcs, including chain links across both wraps.
   const path=[pts[0],pts[1]],arc=(cx,rr,start,end,farSide)=>{let t0=Math.atan2(start[1],start[0]-cx),t1=Math.atan2(end[1],end[0]-cx),ccw=(t1-t0+TAU)%TAU,cw=ccw-TAU,delta=Math.sign(Math.cos(t0+ccw/2))===farSide?ccw:cw;for(let j=1;j<=24;j++){let t=t0+delta*j/24;path.push([cx+rr*Math.cos(t),rr*Math.sin(t)])}};arc(x2,R,pts[1],pts[2],1);path.push(pts[3]);arc(x1,r,pts[3],pts[0],-1);
   const segs=[];let total=0;for(let j=0;j<path.length-1;j++){let u=path[j],v=path[j+1],len=Math.hypot(v[0]-u[0],v[1]-u[1]);if(len<.01)continue;rod(P(...u,0),P(...v,0),chain?2.6:3.2,C.dark);segs.push({u,v,len,at:total});total+=len}
   if(chain){let n=Math.round(total/9);for(let i=0;i<n;i++){let t=((i*total/n+a*r)%total+total)%total,k=segs.find(k=>t<k.at+k.len)||segs.at(-1),u=(t-k.at)/k.len;disk(k.u[0]+(k.v[0]-k.u[0])*u,k.u[1]+(k.v[1]-k.u[1])*u,2.3,C.steel,4,3)}}tag(chain?'鏈條':'皮帶',0,Math.max(r,R)+6);tag('主動輪',x1,-r-9);tag('從動輪',x2,-R-9);metrics.push(['理想轉速',(V.rpm*ratio).toFixed(1)+' RPM'],['轉向',crossed?'相反':'相同']);break}
  case 'ratchet':{let rot=V.reverse?0:Math.floor(a/TAU*16)*TAU/16;let pts=[];for(let i=0;i<16;i++)for(let j=0;j<3;j++){let t=TAU*(i+[0,.72,.94][j])/16+rot,r=[44,51,44][j];pts.push([r*Math.cos(t),r*Math.sin(t)])}extrusion(pts,12,C.gold);disk(0,0,8,C.dark,10);let hinge=[61,42],tip=[32,38+(V.reverse?0:5*Math.abs(Math.sin(a*8)))];link(hinge,tip,C.teal,6,12);tag('棘爪',61,42,12);tag('棘輪',0,-55);metrics.push(['嘗試方向',V.reverse?'逆向':'正向'],['結果',V.reverse?'棘爪止逆':'逐齒前進']);break}
  case 'scissor':{let L=140,t=(.12+.75*V.open/100)*Math.PI/2*(.82+.18*sine),dx=L*Math.cos(t)/2,dy=L*Math.sin(t),y=-65;box(P(0,y-7,0),[175,12,50],C.dark);box(P(0,y+dy+6,0),[175,12,50],C.gold);for(let z of [-17,17]){link([-dx,y],[dx,y+dy],C.teal,5,z);link([dx,y],[-dx,y+dy],C.blue,5,z+4);disk(0,y+dy/2,6,C.dark,z+5)}tag('升降平台',0,y+dy+12);tag('交叉連桿',0,y+dy/2);metrics.push(['平台高度（相對）',dy.toFixed(1)],['展開角',Math.round(t*180/Math.PI)+'°']);break}
  case 'lever':{let a1=V.arm,a2=V.load,t=q*.24,A=P(-a1*Math.cos(t),-a1*Math.sin(t)),B=P(a2*Math.cos(t),a2*Math.sin(t));rod(A,B,5,C.teal);extrusion([[-19,-30],[19,-30],[0,0]],26,C.steel);disk(0,0,6,C.dark,6);box(W3.add(B,[0,13,0]),[24,20,20],C.gold);arrow(W3.add(A,[0,42,0]),W3.add(A,[0,4,0]));tag('施力點',A[0],A[1]);tag('支點',0,-27);tag('負載',B[0],B[1]+22);metrics.push(['理想機械利益',(a1/a2).toFixed(2)],['負載10N所需施力',(10*a2/a1).toFixed(1)+' N']);break}
  case 'pulley':{let h=-65+sine*40,r=21;rod(P(-85,103,0),P(67,103,0),4,C.dark);const wrap=(cx,cy,t0,t1)=>{for(let j=0;j<24;j++){let p=k=>P(cx+r*Math.cos(t0+(t1-t0)*k/24),cy+r*Math.sin(t0+(t1-t0)*k/24),0);rod(p(j),p(j+1),1.7,C.dark)}};if(V.moving){let x=-30,y=h+26,xf=x-2*r;disk(x,y,r,C.gold);disk(xf,68,r,C.blue);rod(P(xf,89,0),P(xf,102,0),4,C.steel);box(P(x,h-1,0),[35,27,32],C.gold);rod(P(x+r,102,0),P(x+r,y,0),1.7,C.dark);wrap(x,y,0,-Math.PI);rod(P(x-r,y,0),P(x-r,68,0),1.7,C.dark);wrap(xf,68,0,Math.PI);let end=-8-sine*80;rod(P(xf-r,68,0),P(xf-r,end,0),1.7,C.dark);arrow(P(xf-r,end),P(xf-r,end-25));tag('動滑輪',x,y);tag('繩端固定',x+r,102);tag('定滑輪',xf,68)}else{disk(0,68,r,C.blue);rod(P(0,89,0),P(0,102,0),4,C.steel);wrap(0,68,0,Math.PI);rod(P(-r,68),P(-r,-8-sine*40),1.7,C.dark);rod(P(r,68),P(r,h),1.7,C.dark);box(P(r,h-10),[32,25,25],C.gold);tag('定滑輪',0,68)}metrics.push(['承重繩段',V.moving?'2':'1'],['理想10N負載的拉力',V.moving?'5 N':'10 N']);break}
  case 'wheel':{disk(0,0,V.radius,C.teal,0,12);cyl(P(0,0,-38),P(0,0,30),V.axle,C.gold);rod(P(0,0,8),P(V.radius*.83*Math.cos(a),V.radius*.83*Math.sin(a),8),2.5,C.steel);tag('輪',-V.radius,0);tag('軸',0,0,30);metrics.push(['半徑比',(V.radius/V.axle).toFixed(2)],['角速度','相同']);break}
  case 'ramp':{let y=-55,run=190,rise=V.rise,t=sine,xx=-95+run*t,yy=y+rise*t,tilt=Math.atan2(rise,run);extrusion([[-95,y],[95,y],[95,y+rise]],70,C.wood);let T=v=>[xx+v[0]*Math.cos(tilt)-v[1]*Math.sin(tilt),yy+v[0]*Math.sin(tilt)+v[1]*Math.cos(tilt),v[2]];box([0,14,0],[30,28,32],C.teal,T);tag('坡面',0,y+rise/2);metrics.push(['坡角',(tilt*180/Math.PI).toFixed(1)+'°'],['理想施力／重量',Math.sin(tilt).toFixed(2)]);break}
  case 'screw':{let rot=Math.sin(a)*TAU,y=rot/TAU*V.pitch;rod(P(0,-75+y),P(0,80+y),9,C.steel);for(let i=0;i<84;i++){let pt=j=>P(15*Math.cos(j*TAU/9+rot),-66+y+j*V.pitch/9,15*Math.sin(j*TAU/9+rot));rod(pt(i),pt(i+1),1.8,C.dark)}box(P(0,-5,0),[55,18,45],C.gold);rod(P(-60*Math.cos(rot),80+y,-60*Math.sin(rot)),P(60*Math.cos(rot),80+y,60*Math.sin(rot)),5,C.teal);tag('螺紋',0,28);tag('螺帽',0,-6);metrics.push(['一圈理想位移',V.pitch+' mm'],['旋轉 → 直線','往復示意']);break}
  case 'wedge':{let h=70,b=h*Math.tan(V.angle*Math.PI/360),y=38-sine*30,d=sine*b*.5;extrusion([[-b,y+70],[b,y+70],[0,y]],26,C.steel);box(P(-44-d,-30,0),[74,45,46],C.wood);box(P(44+d,-30,0),[74,45,46],C.wood);arrow(P(0,y+100),P(0,y+72));arrow(P(-42,-25),P(-85,-25));arrow(P(42,-25),P(85,-25));tag('楔形',0,y+45);metrics.push(['楔角',V.angle+'°'],['作用方向','向兩側']);break}
  }
 }else{
  const base=-64,beam=(u,v,col=C.blue,r=4,z=0)=>rod(Z(u,z),Z(v,z),r,col),support=x=>{box(P(x,base-7,0),[42,14,60],C.steel);box(P(x,base-23,0),[50,18,68],C.dark)}, load=(x,y,z=0)=>arrow(P(x,y+35+22*f,z),P(x,y+4,z));
  switch(mode){
  case 'brace':{
   // Same lateral force and anchored bottom nodes. Ideal pin-jointed members, not material tests.
   const B=52,H=76,y0=-58,shift=V.brace?0:Math.min(H*.45,f*40),h=Math.sqrt(H*H-shift*shift);
   for(const [cx,tri] of [[-77,true],[75,false]]){
    const bottom=[cx-B,y0],right=[cx+B,y0];
    for(const z of [-17,17]){
     const member=(u,v,col=C.blue,r=3.8)=>beam(u,v,col,r,z);
     member(bottom,right,C.dark,4);
     if(tri){const apex=[cx,y0+H];member(bottom,apex);member(apex,right)}
     else{const lt=[bottom[0]+shift,y0+h],rt=[right[0]+shift,y0+h];member(bottom,lt);member(right,rt);member(lt,rt);if(V.brace)member(bottom,rt,C.teal,4.3)}
    }
    box(P(cx,y0-9,0),[2*B+14,10,48],C.steel);
    // Direction of applied force; the triangle keeps its ideal shape.
    const topX=tri?cx:cx-B+shift,topY=tri?y0+H:y0+h;
    if(f>0)arrow(P(topX-25-12*f,topY,0),P(topX-4,topY,0));
    tag(tri?'三角形':V.brace?'四邊形＋斜撐':'四邊形',cx,y0-16,21);
   }
   metrics.push(['三角形','理想模型形狀不變'],['四邊形',V.brace?'加斜撐後限制側移':f?'向側邊變形':'未施加外力'],['紅色箭頭','相同方向的外力（示意）']);break
  }
  case 'arcshape':{
   let foot=-60, form=V.form??1, R=67, shrink=f*7;
   if(form===0){
    const rx=R+f*8,ry=R-shrink,cy=foot+ry;
    for(let z of [-14,14])for(let i=0;i<48;i++){
     const point=j=>P(rx*Math.cos(j*TAU/48),cy+ry*Math.sin(j*TAU/48),z);rod(point(i),point(i+1),4.4,C.teal)
    }
    for(const t of [0,Math.PI/2,Math.PI,Math.PI*1.5])rod(P(rx*Math.cos(t),cy+ry*Math.sin(t),-14),P(rx*Math.cos(t),cy+ry*Math.sin(t),14),4,C.teal);
    box(P(0,foot-9,0),[128,10,46],C.steel);
    if(f>0){load(0,cy+ry+4);arrow(P(0,foot-22,0),P(0,foot-4,0),C.blue)}
    tag('圓環',0,cy,14);metrics.push(['形變','局部受壓可能變扁'],['箭頭','紅：外力；藍：支撐反力']);
   }else{
    // Arch feet are embedded in the two supports; support reactions act inward.
    let apex=foot+100-shrink,archY=x=>foot+(apex-foot)*(1-(x/R)**2);
    for(const z of [-15,15]){
     const x=Array.from({length:33},(_,i)=>-R+2*R*i/32),profile=x.map(u=>[u,archY(u)+5]).concat([...x].reverse().map(u=>[u,archY(u)-5]));
     extrusion(profile,12,C.teal,v=>[v[0],v[1],v[2]+z]);
    }
    for(const x of [-R,R]){
     box(P(x,foot-8,0),[32,20,46],C.steel);
     if(f>0)arrow(P(x+Math.sign(x)*28,foot,0),P(x+Math.sign(x)*6,foot,0),C.blue)
    }
    if(f>0)load(0,apex+5);
    tag('拱形',0,apex-13,18);tag('拱腳支承',R,foot,23);
    metrics.push(['拱腳','兩端需要支承'],['箭頭','紅：外力；藍：支撐反力']);
   }break
  }
  case 'pull':case 'press':{let pull=mode==='pull',L=154+(pull?1:-1)*f*30;box(P(0,0,0),[L,27,27],C.blue);for(let side of [-1,1]){let end=side*L/2;arrow(P(end+side*(pull?0:46),0),P(end+side*(pull?46:0),0))}tag(pull?'軸向拉伸':'軸向壓縮',0,20);break}
  case 'shear':{let dx=25*f;box(P(dx,15,0),[150,30,38],C.teal);box(P(-dx,-15,0),[150,30,38],C.gold);arrow(P(-110,18),P(-66+dx,18));arrow(P(110,-18),P(66-dx,-18));tag('剪切面',0,0,20);break}
  case 'bend':{let span=V.span,pts=[];for(let i=0;i<=30;i++){let x=-span/2+span*i/30;pts.push([x,base+52-f*35*(1-(2*x/span)**2)])}for(let i=0;i<30;i++)beam(pts[i],pts[i+1],C.blue,8,0);for(let x of [-span/2,span/2]){support(x);rod(P(x,base,0),P(x,base+46,0),8,C.steel)}load(0,base+52-f*35);tag('彎曲形變',0,base+30-f*35);break}
  case 'twist':{for(let i=0;i<28;i++){let x=-105+i*7.5,t=f*i/27*1.25, T=v=>[x+v[0],v[1]*Math.cos(t)-v[2]*Math.sin(t),v[1]*Math.sin(t)+v[2]*Math.cos(t)];box([0,0,0],[7.8,34,34],i%2?C.blue:C.teal,T)}for(let side of [-1,1])rod(P(side*106,-27,0),P(side*106,27,0),3,C.dark);tag('截面相對旋轉',65,28);metrics.push(['示意扭角',Math.round(f*1.25*180/Math.PI)+'°']);break}
  case 'buckle':{let ps=[];for(let i=0;i<=30;i++){let y=base+130*i/30;ps.push([36*f*Math.sin(Math.PI*i/30),y])}for(let i=0;i<30;i++)beam(ps[i],ps[i+1],C.blue,6);support(0);load(0,base+130);tag('側向變形',36*f,0);break}
  case 'section':{let shape=V.section,panels=shape===0?[[0,0,70,8]]:shape===1?[[0,-21,72,7],[-32,0,7,49]]:shape===2?[[0,-21,72,7],[-32,0,7,49],[32,0,7,49]]:[[0,-23,72,8],[0,23,72,8],[0,0,8,48]];let bottom=Math.min(...panels.map(([x,y,w,h])=>y-h/2)),top=Math.max(...panels.map(([x,y,w,h])=>y+h/2));for(let [x,y,w1,h1] of panels)box(P(x,y,0),[w1,h1,175],C.teal);for(const z of [-67,67])box(P(0,bottom-15,z),[84,30,22],C.steel);if(f>0)load(shape===1||shape===2?-32:0,top);tag(['平板','L 型','U 型','工字型'][shape],0,top,87);tag('兩端支撐',0,bottom-9,67);metrics.push(['外力方向','向下'],['比較','截面與支撐位置；非強度數值']);break}
  case 'fold':{if(V.honey){for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++){let cx=i*31,cz=j*36+(i%2)*18;for(let k=0;k<6;k++){let t=k*TAU/6,u=(k+1)*TAU/6;poly([P(cx+18*Math.cos(t),-20,cz+18*Math.sin(t)),P(cx+18*Math.cos(u),-20,cz+18*Math.sin(u)),P(cx+18*Math.cos(u),20,cz+18*Math.sin(u)),P(cx+18*Math.cos(t),20,cz+18*Math.sin(t))],C.gold)}}}else{for(let i=0;i<12;i++){let x=-108+i*18;poly([P(x,i%2?20:-20,-55),P(x+18,i%2?-20:20,-55),P(x+18,i%2?-20:20,55),P(x,i%2?20:-20,55)],i%2?C.gold:C.wood)}}box(P(0,-23,0),[226,6,128],C.steel);box(P(0,23,0),[226,6,128],C.wood);if(f>0)load(0,26);tag(V.honey?'蜂巢芯':'摺線',0,0,55);metrics.push(['外力方向','面板向下受力'],['支承','下方底板']);break}
  case 'balance':{let width=V.width,off=V.offset,stable=Math.abs(off)<=width/2;box(P(0,base,0),[width,12,68],C.steel);box(P(off/2,base+50,0),[40,90,40],C.teal);box(P(off,base+100,0),[42,28,42],C.gold);arrow(P(off,base+130),P(off,base+111));rod(P(off,base+100,8),P(off,base+6,8),1.4,stable?C.teal:C.red,2);tag('重心投影（可拖滑桿）',off,base+5,10);metrics.push(['投影',stable?'在支撐範圍內':'超出支撐範圍'],['模型','重心指定位置']);break}
  case 'join':{let j=V.joint,gap=f*22;if(j===2){box(P(-60,0,0),[90,40,45],C.wood);box(P(-7,0,0),[22,18,23],C.wood);for(let y of [-16,16])box(P(55+gap,y,0),[104,14,45],C.gold);for(let z of [-18,18])box(P(55+gap,0,z),[104,16,10],C.gold)}else{box(P(-38-gap/2,0,0),[95,28,48],C.wood);box(P(38+gap/2,-18,0),[95,28,48],C.gold);if(j===1){for(let z of [-12,12]){cyl(P(0,-28,z),P(0,21,z),3,C.dark);cyl(P(0,15,z),P(0,20,z),6,C.steel)}}else box(P(0,-10,0),[20,3,46],C.teal)}tag(['黏合面','螺栓接合','榫與槽'][j],0,20);metrics.push(['畫面','分解示意，非失效模擬']);break}
  case 'beam':case 'arch':case 'truss':case 'suspension':case 'cable':case 'moving':{
   metrics.push(...expBridgeAssembly(sc,mode,a,V));break}

  }
  if(mode!=='moving')metrics.unshift(['示意外力',Math.round(f*100)+'%']);
 }
 return {sc,metrics}
}
// Student-facing descriptions distinguish advantages from limits; geometry is not a strength rating.
const structureAnalysis={
 brace:[
  ['三角形不易側移；四邊形提供較大的開放空間。','理想三角形仍需可靠接合；未補強的鉸接四邊形受到側向力時較容易變形。','屋頂桁架、腳踏車三角車架；四邊形門窗框可用斜撐增加穩定。'],
  ['斜撐把四邊形分成三角形，限制側向變形。','斜撐占用框內空間，實物仍取決於接合與材料。','抗震模型、棚架、橋梁桁架。']
 ],
 arcshape:[
  ['圓滑的外形在均勻受力時有利於將力分布於周圍。','集中受壓仍可能變扁；薄壁也可能產生局部變形。','圓管、輪圈、瓶蓋。'],
  ['拱形可藉弧線將上方負荷傳到兩端，常以壓力傳遞。','拱腳若沒有可靠支撐，兩端可能向外推移。','石拱橋、拱門、拱形屋頂。']
 ],
 section:[
  ['平板容易裁切、加工與拼接。','相同材料用量下，薄平板在某些方向容易彎曲。','薄木板、層架、作品底板。'],
  ['L 型把材料分布於兩個方向，可補強轉角。','不同方向的抗彎能力不一，偏心作用也可能使其扭轉。','角鐵、家具轉角、箱體邊角。'],
  ['U 型有兩側立邊，可增加特定方向的抗彎能力。','開口截面仍可能出現扭轉或側向變形。','槽鋼、導軌、書架支撐。'],
  ['工字形把材料分布在上下兩側，有利於主要方向抗彎。','弱軸、扭轉及細長構件失穩仍須注意。','工字梁、橋面主梁、建築梁。']
 ],
 fold:[
  ['摺線增加薄片在特定方向的立體深度，有助於抗彎。','沿不同方向受力的表現不同，摺痕可能形成弱點。','瓦楞紙板、折紙橋梁、包裝。'],
  ['蜂巢芯搭配上下板可在較少材料下提供立體支撐。','芯材與面板接合、局部集中負荷都會影響表現。','蜂巢紙板、輕量夾層板、模型板件。']
 ],
 balance:[['較寬的底座能讓重心投影更容易留在支撐範圍。','底座寬會占用空間；高重心或外力仍可能造成傾倒。','三腳架、椅腳、吊車支腿。']],
 join:[
  ['黏合可讓接觸面共同工作，外觀整潔。','受材料、表面處理、固化與使用環境影響。','木工拼接、紙板結構。'],
  ['螺栓可拆裝，接合位置容易辨識。','開孔會改變構件局部形狀，鬆動及孔邊受力須注意。','機械框架、鋼構件、可拆裝教具。'],
  ['插榫可藉幾何形狀定位，便於對齊。','尺寸公差不合、材料裂開或榫頭過薄會影響接合。','魯班鎖、雷切箱體、木作拼接。']
 ]
};
function structureAnalysisFor(mode,V={}){
 let options=structureAnalysis[mode];if(!options)return null;
 let index=mode==='brace'?V.brace:mode==='arcshape'?V.form:mode==='section'?V.section:mode==='fold'?V.honey:mode==='join'?V.joint:0;
 return options[index??0]||options[0];
}
function structureAnalysisMarkup(mode,V){
 const a=structureAnalysisFor(mode,V);if(!a)return '';
 return '<div class="structure-analysis"><h3>優缺點與生活應用</h3><div class="structure-analysis-grid">'+[['優點',a[0]],['限制與缺點',a[1]],['生活應用',a[2]]].map(([k,v],i)=>'<div class="structure-analysis-card structure-analysis-'+i+'"><strong>'+esc(k)+'</strong><p>'+esc(v)+'</p></div>').join('')+'</div><p class="small muted">比較的是形狀與支撐的原理。材料、尺寸、接合和外力條件不同時，不能只憑形狀判定承載能力。</p></div>';
}

function expLab(d,struct){
 const catalog=struct?structureCatalog:mechCatalog;
 const groups=struct?[['受力方式',catalog.filter(m=>structureForceIds.includes(m[0]))],['幾何與結構的力量分析',catalog.filter(m=>structureGeometryIds.includes(m[0]))],['橋梁實例',catalog.filter(m=>structureBridgeIds.includes(m[0]))]]:[['常見機構',catalog.slice(0,11)],['簡單機械',catalog.slice(11)]];
 let item=catalog[0],V={},phase=0,running=false,last=0,labels=true,camState={yaw:.30,pitch:.22};
 d.innerHTML='<div class="exp-library"><div class="exp-categories">'+groups.map(([name,items])=>'<div class="exp-cat"><h3>'+name+'</h3><div class="exp-buttons">'+items.map(m=>'<button class="btn secondary smallbtn" data-model="'+m[0]+'">'+m[1]+'</button>').join('')+'</div></div>').join('')+'</div><div class="exp-workbench"><div class="section-head"><div><h3 id="expTitle"></h3><p id="expExamples"></p></div><button class="btn secondary smallbtn" id="expReset">重設視角</button></div><div class="lesson-visual bigvisual orbit-panel"><canvas id="expandedCanvas"></canvas><div class="orbit-help">上下左右拖曳 · 方向鍵旋轉</div></div><div class="exp-controls"><div class="actions"><button id="expPlay" class="btn">播放動畫</button><button id="expStep" class="btn secondary">單步</button><label class="checkbox-row"><input id="expLabel" type="checkbox" checked>構件標示</label></div>'+activitySlider('expPhase','運動／測試進度',0,0,360,1,'°')+'<div id="expParams" class="exp-paramgrid"></div></div><div id="expStat" class="statbar"></div><div class="info" id="expPrinciple"></div><div id="expAnalysis" hidden></div><div class="small muted" id="expCaution"></div></div></div>';
 const canvas=$('#expandedCanvas',d),orbit=bindOrbit(canvas,state=>{camState=state;draw()},camState);
 function draw(){let ctx=canvasCtx(canvas);if(!ctx)return;let {c,w,h}=ctx;let shownPhase=phase%TAU;$('#expPhase',d).value=Math.round(shownPhase*180/Math.PI);$('#expPhasev',d).textContent=Math.round(shownPhase*180/Math.PI);let {sc,metrics}=expModel(item[0],phase,V,struct);expScene(c,w,h,sc,camState,labels);$('#expStat',d).innerHTML=metrics.map(([k,v])=>metricHTML(k,v)).join('');}
 function updateAnalysis(){const node=$('#expAnalysis',d),content=struct?structureAnalysisMarkup(item[0],V):((window.grade7MechanismAnalysis||{})[item[0]]?'<div class="seven-analysis">'+['優點','限制','生活應用'].map((n,i)=>'<div><strong>'+n+'</strong>'+esc(window.grade7MechanismAnalysis[item[0]][i])+'</div>').join('')+'</div>':'');node.hidden=!content;node.innerHTML=content}
 function setItem(m){item=m;phase=0;running=false;V={force:50,rpm:30,animate:false};for(let [key,,val] of item[4])V[key]=val;
  $('#expTitle',d).textContent=item[1];$('#expExamples',d).textContent='生活實例：'+item[2];$('#expPrinciple',d).textContent=item[3];
  $('#expCaution',d).textContent=struct?'變形與外力為定性原理動畫，非材料強度、實際承載或耐震分析。實測須由教師在安全條件下確認。':'以理想運動或較簡化的零件外觀呈現；不含摩擦、齒面接觸、實物負載與加工尺寸驗證。';
  $$('[data-model]',d).forEach(b=>{b.classList.toggle('active',b.dataset.model===item[0]);b.setAttribute('aria-pressed',String(b.dataset.model===item[0]))});
  $('#expPlay',d).textContent='播放動畫';const controls=[...(struct?(item[0]==='moving'?[]:[['force','相對外力',50,0,100,5,'%']]):[['rpm','示意輸入速度',30,0,90,5,'RPM']]),...item[4]];$('#expParams',d).innerHTML=controls.map(([key,label,v,min,max,step,unit])=>activitySlider('exp-'+key,label,v,min,max,step,unit)).join('');
  for(let [key] of controls){const e=$('#exp-'+key,d);e.oninput=()=>{V[key]=+e.value;$('#exp-'+key+'v',d).textContent=e.value;updateAnalysis();draw()}}
  updateAnalysis();draw()
 }
 $$('[data-model]',d).forEach(b=>b.onclick=()=>setItem(catalog.find(m=>m[0]===b.dataset.model)));
 $('#expPlay',d).onclick=()=>{running=!running;V.animate=true;$('#expPlay',d).textContent=running?'暫停動畫':'播放動畫';if(!running)draw()};
 $('#expStep',d).onclick=()=>{running=false;V.animate=true;phase+=Math.PI/12;$('#expPlay',d).textContent='播放動畫';draw()};
 $('#expPhase',d).oninput=e=>{running=false;V.animate=true;phase=+e.target.value*Math.PI/180;$('#expPlay',d).textContent='播放動畫';draw()};
 $('#expReset',d).onclick=()=>orbit.reset();$('#expLabel',d).onchange=e=>{labels=e.target.checked;draw()};
 function frame(ts){if(!canvas.isConnected)return;if(running){phase+=clamp((ts-last)/1000,0,.05)*(struct?1.8:V.rpm*TAU/60);draw()}last=ts;anim=requestAnimationFrame(frame)}
 setItem(item);labResize(draw);anim=requestAnimationFrame(frame)
}
function labMechanismExpanded(d){expLab(d,false)}
function labStructureExpanded(d){expLab(d,true)}
// Retain the original, specific labs and insert expanded resources at the front.
lessonDetails.mechanism.units=mechCatalog.map(m=>[m[1],m[3],m[2]]);
lessonDetails.mechanism.labs=[['mechanism3d','機構 3D 互動圖鑑'],['base','齒輪傳動計算'],['mechanical','槓桿／滑輪／曲柄'],['gearLink','齒輪設計']];
lessonDetails.mechanism.guide=['選擇齒輪、凸輪、曲柄滑塊、四連桿等模型，先辨認輸入、輸出與構件。','播放、單步或拖曳進度，改變齒數、曲柄半徑、連桿長度等參數，記錄運動與生活應用。','比較簡單機械的理想機械利益；選擇凸輪或曲柄實作活動，使用設計、測試與改良迴圈。'];
lessonDetails.structure.units=structureCatalog.map(m=>{const defaults=Object.fromEntries(m[4].map(([key,,value])=>[key,value])),a=structureAnalysisFor(m[0],defaults);return [m[1],m[3]+(a?' 優點：'+a[0]+' 限制：'+a[1]:''),a?a[2]:m[2]]});
lessonDetails.structure.labs=[['structure3d','結構 3D 互動圖鑑'],['base','框架補強比較'],['stability','重心與穩定']];
lessonDetails.structure.guide=['切換拉、壓、剪、彎、扭與挫屈，觀察物體受力時的形變趨勢。','在相同示意外力下比較三角形與四邊形、圓環與拱形、截面、摺疊與蜂巢、重心及接合；閱讀各設計的優點、限制與生活應用。','比較六種橋梁的橋面、支承及傳力路徑；操作活動橋開合，觀察固定轉軸與橋台的連接。','由教師設定一致且安全的實測條件，以紀錄及證據改良模型；數位動畫不是承載能力驗證。'];
const mechTopic=topics.find(t=>t.id==='mechanism'),strTopic=topics.find(t=>t.id==='structure');
mechTopic.desc='簡單機械、齒輪與多種傳動、凸輪、連桿及生活應用。';
strTopic.desc='六種受力現象、幾何形狀受力比較、設計優缺點及六種橋梁。';
mechTopic.concepts=mechCatalog.map(m=>m[1]+'：'+m[2]);strTopic.concepts=structureCatalog.map(m=>m[1]+'：'+m[2]);
mechTopic.objectives=['國中七年級學生','辨識構件與輸入／輸出運動，說明機構原理並組裝原型','操作互動模型、比較參數，使用教師核可材料與示範','正確說明至少兩種機構的運動轉換及生活實例，完成能連續運作三次的原型'];
strTopic.objectives=['國中七年級學生','辨認受力方向、比較幾何形狀與支承的優缺點，設計及測試橋梁原型','使用互動模型、教師核可材料及一致安全測試條件','能說明三種受力現象、兩種幾何設計的優缺點及生活應用，記錄實測並提出至少一項有依據的改良'];
// Remove retired links everywhere. Drawing practice remains.
topics.forEach(t=>{if(t.tool==='plate')t.tool='box'});
for(const l of Object.values(lessonDetails))l.labs=l.labs.filter(x=>x[0]!=='plateLink');
