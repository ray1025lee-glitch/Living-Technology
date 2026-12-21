// Original schematic, offline 3D models. World units are illustrative except design drawings.
const E8={steel:'#9baeb9',dark:'#334852',rubber:'#26323a',wood:'#cda470',blue:'#2d7799',green:'#4e9a80',yellow:'#e0ac35',red:'#ce654f',copper:'#bc7542',white:'#e8eff2',water:'#58aeca',solar:'#245b83'};
const e8clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function e8Scene(mode,p={},phase=0,running=false){
 const s=WorkshopScene(),C=E8,T=Math.PI*2,a=phase,N=Number;
 s.autoFit=mode==='motorCut'?135:mode==='hand'||mode==='bristle'?165:mode==='sail'||mode==='beast'||mode==='bike'?220:200;
 const b=(c,d,col,tf)=>s.box(c,d,col,tf),c=(u,v,r,col,r2=r,n=16)=>s.cyl(u,v,r,col,r2,n),r=(u,v,rad,col)=>s.rod(u,v,rad,col),l=(n,v)=>s.label(n,v);
 const pos=(x,y,z)=>[x,y,z],rot=(v,o,ang,axis='z')=>W3.add(o,axis==='y'?W3.rotateY(W3.sub(v,o),ang):W3.rotateZ(W3.sub(v,o),ang));
 const rotate=(o,ang,axis)=>v=>rot(v,o,ang,axis);
 const wheel=(x,y,z,rad,angle)=>{
  c([x,y,z-7],[x,y,z+7],rad,C.rubber);c([x,y,z-7.1],[x,y,z+7.1],rad*.77,C.steel);
  for(let i=0;i<5;i++){let q=angle+i*T/5;r([x,y,z+7.5],[x+Math.cos(q)*rad*.66,y+Math.sin(q)*rad*.66,z+7.5],2,C.dark);r([x,y,z-7.5],[x+Math.cos(q)*rad*.66,y+Math.sin(q)*rad*.66,z-7.5],2,C.dark)}
  c([x,y,z-10],[x,y,z+10],rad*.18,C.yellow);
 };
 const panel=(o,w=85,h=55,angle=.25)=>{
  const tf=rotate(o,angle,'z');b(o,[w,3,h],C.steel,tf);b([o[0],o[1]+2,o[2]],[w-5,1,h-5],C.solar,tf);
  for(let i=1;i<6;i++)b([o[0]-w/2+w*i/6,o[1]+3,o[2]],[.7,.5,h-5],C.white,tf);
  for(let i=1;i<4;i++)b([o[0],o[1]+3,o[2]-h/2+h*i/4],[w-5,.5,.7],C.white,tf);
 };
 const motor=(o,cut=false)=>{
  const [x,y,z]=o,gap=cut?18:0;
  c([x-28-gap,y,z],[x-4-gap,y,z],12,C.steel);c([x-30-gap,y,z],[x-28-gap,y,z],10,C.dark);
  if(cut){b([x+27,y-12,z],[52,3,28],C.yellow);b([x+50,y,0+z],[4,25,26],C.yellow);b([x+27,y,z-13],[52,25,3],C.yellow)}else b([x+11,y,z],[31,26,24],C.yellow);
  if(cut){
   c([x-8,y,z],[x+17,y,z],3,C.steel);c([x-13,y,z],[x-7,y,z],6,C.copper);b([x-10,y+8,z],[5,4,6],C.dark);b([x-10,y-8,z],[5,4,6],C.dark);for(let j=0;j<6;j++){let q=j*T/6;c([x-5,y+Math.sin(q)*7,z+Math.cos(q)*7],[x+8,y+Math.sin(q)*7,z+Math.cos(q)*7],2,C.copper)}
   c([x+29,y,z-13],[x+29,y,z+13],9,C.white);c([x+42,y,z-11],[x+42,y,z+11],13,C.steel);
   for(let j=0;j<12;j++){let q=j*T/12+a;b([x+42+13*Math.cos(q),y+13*Math.sin(q),z+1],[3,3,8],C.steel)}
  }
  c([x+17+gap,y,z-19],[x+17+gap,y,z+19],3,C.steel);
 };
 const battery=(o)=>{b(o,[49,15,29],C.dark);for(let side of [-1,1]){c([o[0]-22,o[1]+4,o[2]+side*7],[o[0]+22,o[1]+4,o[2]+side*7],6,C.green);c([o[0]+22,o[1]+4,o[2]+side*7],[o[0]+24,o[1]+4,o[2]+side*7],2,C.steel)}};
 const fan=(o,rad,angle,axis='z',blades=3)=>{
  let tf=axis==='x'?v=>[o[0]+v[2],o[1]+v[1],o[2]+v[0]]:v=>W3.add(o,v);
  c(tf([0,0,-7]),tf([0,0,7]),rad*.17,C.steel);
  for(let i=0;i<blades;i++){let t=angle+i*T/blades,q=([x,y,z])=>tf([x*Math.cos(t)-y*Math.sin(t),x*Math.sin(t)+y*Math.cos(t),z]);s.extrusion([[rad*.15,-3],[rad*.68,-rad*.16],[rad*.98,-rad*.09],[rad*.95,rad*.13],[rad*.31,rad*.12]],3,C.white,q)}
 };
 const base=(x=0,y=-45,z=0,w=140,d=78)=>{b([x,y,z],[w,7,d],C.wood);for(let i=0;i<5;i++)s.line([x-w/2+4,y+3.6,z-d/2+5+i*(d-10)/4],[x+w/2-4,y+3.6,z-d/2+4+i*(d-10)/4],.6,'#b38b5f',1)};
 const spring=(x,y,z,len,rad,turns=8)=>{let prev=null;for(let j=0;j<=turns*10;j++){let q=j/(turns*10),v=[x+q*len,y+Math.cos(q*turns*T)*rad,z+Math.sin(q*turns*T)*rad];if(prev)r(prev,v,1.6,C.steel);prev=v}};
 const waterwheel=(o,rad,ang)=>{const [x,y,z]=o;c([x,y,z-17],[x,y,z+17],rad*.29,C.steel);for(let i=0;i<8;i++){let q=ang+i*T/8;let tf=rotate(o,q,'z');b([x+rad*.65,y,z],[rad*.7,6,31],C.blue,tf)}};
 const car=['motorcar','solarcar','rubber','pullback','watercar','sail','maintenanceCar'].includes(mode);
 if(car){
  let rad=(p.diameter||56)*.37,wy=-33,span=75,shift=12*Math.sin(a*.29);
  base(shift,wy+12,0,156,78);
  for(let x of [-span*.72,span*.72]){r([x+shift,wy,-52],[x+shift,wy,52],2.6,C.steel);for(let z of [-48,48])wheel(x+shift,wy,z,rad,a)}
  l('輪軸',[span*.72+shift,wy,48]); l('車架',[0+shift,wy+16,38]);
  if(mode==='motorcar'||mode==='maintenanceCar'){
   motor([-29+shift,wy+28,0]);battery([32+shift,wy+24,0]);l('TT 減速馬達',[-29+shift,wy+38,0]);l('電池盒',[32+shift,wy+38,0]);r([-10+shift,wy+28,0],[5+shift,wy+25,0],1.3,C.red);
   if(p.fault)b([span*.72+shift,wy,-48],[12,8,10],C.red);
  }else if(mode==='solarcar'){motor([-40+shift,wy+24,0]);r([shift,wy+16,0],[shift,wy+43,0],3,C.steel);panel([shift,wy+52,0],101,68,(p.angle||0)*Math.PI/180);if(p.shade>0){let o=[shift,wy+52,0],tf=rotate(o,(p.angle||0)*Math.PI/180,'z'),cover=101*p.shade/100;b([o[0]-50.5+cover/2,o[1]+4,0],[cover,1,68],C.dark,tf)}l('太陽能板',[shift,wy+60,0]);l('低壓馬達',[-40+shift,wy+33,0]);}
  else if(mode==='rubber'){let stretch=15+(p.input??50)*.36;r([-65+shift,wy+22,0],[shift+stretch,wy+22,0],3,C.red);r([-65+shift,wy+25,0],[shift+stretch,wy+25,0],2,C.red);c([shift+span*.72,wy,-8],[shift+span*.72,wy,8],7,C.dark);r([shift+stretch,wy+22,0],[shift+span*.72,wy+5,0],2,C.red);l('彈性儲能',[shift-18,wy+26,0]);}
  else if(mode==='pullback'){b([-25+shift,wy+24,0],[65,20,33],C.blue);spring(2+shift,wy+29,0,29,6,5);c([-25+shift,wy+26,-19],[-25+shift,wy+26,19],11,C.yellow);l('封閉迴力模組',[-30+shift,wy+36,0]);l('彈簧示意',[17+shift,wy+35,0]);}
  else if(mode==='watercar'){r([shift,wy+48,-25],[shift,wy+48,25],3,C.steel);waterwheel([shift,wy+48,0],27,a);for(let i=0;i<7;i++)c([shift-38+i*2,wy+85-i*5,0],[shift-36+i*2,wy+82-i*5,0],2.2,C.water);r([shift,wy+48,-23],[span*.72+shift,wy,-23],1.7,C.dark);r([shift+5,wy+48,-23],[span*.72+shift+5,wy,-23],1.7,C.dark);c([shift,wy+48,-26],[shift,wy+48,-20],8,C.steel);c([span*.72+shift,wy,-26],[span*.72+shift,wy,-20],8,C.steel);l('水輪與皮帶傳動',[shift,wy+72,0]);l('水流',[shift-34,wy+75,0]);}
  else if(mode==='sail'){const o=[shift,wy+18,0],tt=rotate(o,(p.angle||0)*Math.PI/180,'y');r(o,[shift,wy+117,0],3,C.steel);s.extrusion([[0,0],[0,93],[70*(p.area??60)/100,1]],2,C.white,v=>tt(W3.add(v,o)));l('風帆',[shift,wy+90,0]);l('桅杆',[shift,wy+50,0]);}
 }else if(mode==='solar'){base();r([0,-42,0],[0,-7,0],4,C.steel);panel([0,5,0],145,93,(p.angle||0)*Math.PI/180);l('太陽能板',[0,9,0]);for(let j=0;j<4;j++)r([-64+j*40,83,-20],[-50+j*40,40,-8],1.8,C.yellow);if((p.shade||0)>0)b([-(100-(p.shade||0))/3,38,1],[(p.shade||0)*1.2,3,75],C.dark);l('光照方向',[-45,74,-16]);}
 else if(mode==='wind'||mode==='crane'||mode==='windtoy'){base();r([0,-42,0],[0,45,0],5,C.steel);b([0,45,0],[24,15,28],C.blue);fan([0,45,20],43,a);l('風輪',[0,70,20]);l('傳動軸',[0,45,-12]);if(mode==='crane'){r([0,45,20],[0,45,-14],3,C.steel);c([0,45,-17],[0,45,-11],9,C.yellow);r([0,45,-14],[57,45,-14],3,C.steel);c([49,45,-14],[65,45,-14],9,C.yellow);let y=-23+36*(.5+.5*Math.sin(a*.4));r([57,45,-22],[57,y,-22],1,C.dark);b([57,y-8,-22],[19,16,20],C.copper);l('捲筒與負載',[57,y,-22]);}else if(mode==='windtoy'){let yy=10+Math.sin(a)*12;r([0,45,20],[0,45,-7],3,C.steel);let crank=[12*Math.cos(a),45+12*Math.sin(a),-7];r([0,45,-7],crank,3,C.steel);r(crank,[52,yy,-7],3,C.steel);b([55,yy+5,0],[16,18,14],C.green);l('連桿玩具',[55,yy+12,0]);}}
 else if(mode==='hydro'){base();b([0,-31,0],[130,12,60],C.water);waterwheel([0,15,0],39,a);r([0,15,-36],[0,15,36],3,C.steel);for(let j=0;j<9;j++)c([-65+j*5,73-j*7,0],[-61+j*5,69-j*7,0],3,C.water);l('水輪',[0,38,0]);l('水流',[-55,59,0]);}
 else if(mode==='hand'){b([-20,-20,0],[116,46,60],C.dark);c([34,-20,0],[44,-20,0],18,C.steel);const brightness=running?e8clamp((p.input||0)/180*(p.ratio||1)/8*(1-(p.load||0)/100),0,1):0,led='#'+[Math.round(166+89*brightness),Math.round(202+34*brightness),Math.round(208-113*brightness)].map(v=>v.toString(16).padStart(2,'0')).join('');c([43,-20,0],[55,-20,0],15,led);const o=[-22,8,0],pt=[-22+30*Math.cos(a),8,30*Math.sin(a)];r(o,pt,3,C.steel);r(pt,[pt[0],pt[1]+15,pt[2]],5,C.green);l('手搖柄',pt);l('發電及 LED',[47,-12,0]);}
 else if(mode==='motorCut'){motor([-5,0,0],true);l('磁鐵外殼',[-46,7,0]);l('轉子與線圈',[-3,9,0]);l('電刷與換向器',[-15,-7,0]);l('減速齒輪',[48,15,0]);l('輸出軸',[22,0,27]);}
 else if(mode==='bristle'){base(0,0,0,108,55);panel([0,25,0],83,45,.1);c([-12,9,0],[21,9,0],10,C.steel);c([21,9,0],[36,9,0],2,C.steel);c([32,9+4*Math.cos(a),4*Math.sin(a)],[39,9+4*Math.cos(a),4*Math.sin(a)],5,C.copper,5);let tilt=(p.angle??20)*Math.PI/180;for(let x=-43;x<=43;x+=10)for(let z of [-18,18])r([x,-5,z],[x-10*Math.sin(tilt)+(running?Math.sin(a)*1.4:0),-30,z],1.5,C.dark);l('刷毛腳',[24,-22,18]);l('偏心馬達',[37,10,6]);l('太陽能板',[0,30,0]);}
 else if(mode==='beast'){base(0,0,0,104,58);fan([0,45,12],33,a, 'z');r([0,6,0],[0,45,0],4,C.steel);r([0,45,12],[0,45,-12],3,C.steel);r([0,45,-12],[0,8,-12],2,C.steel);r([-46,5,-22],[46,5,-22],3,C.steel);r([-46,5,22],[46,5,22],3,C.steel);for(let side of [-1,1])for(let i=0;i<3;i++){let x=-39+i*39,q=a+i*Math.PI+(side===1?Math.PI:0),k=[x+13*Math.cos(q),-24+8*Math.sin(q),side*40],foot=[x+20*Math.cos(q),-56+Math.max(0,12*Math.sin(q)),side*48];r([x,0,side*24],k,3,C.steel);r(k,foot,3,C.green)}l('風輪',[0,62,12]);l('連桿及足',[0,-35,48]);}
 else if(mode==='hydraulic'||mode==='pneumatic'){base();b([-43,-26,0],[38,28,38],C.blue);let ang=.15+(p.input??50)*.011,origin=[-42,-9,0],end=W3.add(origin,[91*Math.cos(ang),91*Math.sin(ang),0]);r(origin,end,7,C.wood);c([origin[0],origin[1],-12],[origin[0],origin[1],12],7,C.steel);b(end,[23,9,24],C.green);const a0=[-58,-35,14],a1=W3.mix(origin,end,.58);c(a0,W3.mix(a0,a1,.65),8,C.white);r(W3.mix(a0,a1,.6),a1,3,C.blue);c([30,-34,24],[73,-34,24],8,C.white);r([73,-34,24],[86-(p.input??50)*.12,-34,24],3,C.steel);r([30,-34,24],[-58,-35,14],1.8,mode==='hydraulic'?C.water:C.steel);l('輸入活塞',[53,-25,24]);l('輸出活塞',W3.mix(a0,a1,.42));l('手臂',end);}
 else if(mode==='engine'){base();b([0,-18,0],[65,26,58],C.dark);c([0,5,-25],[0,5,25],16,C.steel);let k=[16*Math.cos(a),5+16*Math.sin(a),0],py=k[1]+Math.sqrt(45**2-k[0]**2);r(k,[0,py,0],4,C.steel);c([0,py-7,0],[0,py+7,0],19,C.steel);for(let d of [-1,1])b([d*24,55,0],[5,68,47],C.blue);b([0,89,0],[53,7,47],C.dark);for(let d of [-1,1]){r([d*13,97,0],[d*13,76+(d===1?7:0)*Math.sin(a),0],3,d===1?C.red:C.blue)}l('活塞',[0,py,12]);l('曲柄與連桿',k);l('進排氣閥',[0,94,0]);}
 else if(mode==='cycle'){base();for(let x of [-52,0,52]){c([x,-15,0],[x,27,0],22,x===-52?C.red:x===0?C.steel:C.blue)}c([0,4,-29],[0,4,29],14,C.dark);fan([0,4,32],15,a);r([-52,26,0],[0,31,0],3,C.red);r([0,31,0],[52,26,0],3,C.water);r([52,-15,0],[-52,-15,0],3,C.water);l('熱源／蒸汽',[-52,35,0]);l('渦輪與發電機',[0,35,0]);l('冷凝回流',[52,35,0]);}
 else if(mode==='fanSys'||mode==='maintenanceFan'){base();r([0,-42,0],[0,30,0],6,C.steel);c([0,30,-15],[0,30,0],14,C.dark);fan([0,30,5],43,a);for(let j=0;j<24;j++){let q=j*T/24;r([0,30,14],[44*Math.cos(q),30+44*Math.sin(q),14],.8,C.steel)}l('馬達及扇葉',[0,30,1]);l('感測／控制',[-37,-35,10]);if(p.fault)b([0,-37,22],[20,7,8],C.red);}
 else if(mode==='lampSys'){base();r([0,-42,0],[0,33,0],5,C.steel);c([0,29,0],[0,56,0],25,C.white,12);c([0,26,0],[0,29,0],18,running?'#'+[Math.round(175+(p.output??60)*.8),Math.round(185+(p.output??60)*.55),Math.round(184-(p.output??60)*1.1)].map(v=>e8clamp(v,0,255).toString(16).padStart(2,'0')).join(''):C.steel);b([-35,-35,0],[16,7,13],C.dark);l('光感測器',[-35,-28,0]);l('燈具',[0,36,0]);}
 else if(mode==='washerSys'){b([0,0,0],[105,117,77],C.white);c([0,-5,39],[0,-5,46],37,C.dark);c([0,-5,46],[0,-5,47],29,C.blue);fan([0,-5,48],22,a);b([0,43,40],[86,15,4],C.steel);l('滾筒',[0,-5,49]);l('控制面板',[0,43,44]);}
 else if(mode==='bike'){let ry=34;wheel(-63,-20,0,ry,a);wheel(63,-20,0,ry,a);const v1=[-63,-20,0],v2=[-17,33,0],v3=[8,-20,0],v4=[47,24,0],v5=[63,-20,0];for(let [u,v] of [[v1,v2],[v1,v3],[v2,v3],[v2,v4],[v3,v4],[v4,v5]])r(u,v,3,C.blue);r(v2,[-20,52,0],3,C.dark);b([-20,52,0],[21,5,13],C.dark);r(v4,[47,53,0],3,C.steel);r([47,53,-17],[47,53,17],3,C.steel);l('車輪',[63,-20,0]);l('車架',v3);if(p.fault)b([63,-49,0],[17,6,16],C.red);}
 else if(['drill','scroll','disc','belt','cordless','laser'].includes(mode)){
  const t=-41;
  base(0,t,0,150,100);b([0,t+5,0],[137,8,86],C.dark);
  if(mode==='drill'){r([-50,t+9,-28],[-50,65,-28],9,C.steel);b([-20,65,-18],[80,23,50],C.blue);r([12,54,0],[12,22-(running?8*Math.sin(a):0),0],6,C.steel);c([12,22-(running?8*Math.sin(a):0),0],[12,4-(running?8*Math.sin(a):0),0],2.3,C.dark);b([12,-9,0],[83,7,63],C.steel);b([12,-1,0],[44,8,33],C.wood);b([-14,1,17],[6,13,11],C.green);b([39,1,17],[6,13,11],C.green);l('鑽頭',[12,12,0]);l('固定工件',[12,4,0]);l('工作台',[40,-5,0]);}
  else if(mode==='scroll'){b([-56,5,0],[16,76,45],C.blue);b([-8,42,0],[104,15,35],C.blue);b([12,-5,0],[108,8,70],C.steel);b([23,3,0],[50,5,37],C.wood);r([29,36+(running?4*Math.sin(a):0),0],[29,-22+(running?4*Math.sin(a):0),0],1.2,C.dark);b([29,15,12],[15,24,3],C.white);l('鋸條與護罩',[29,17,12]);l('工作台',[38,-2,18]);}
  else if(mode==='disc'){b([0,5,-12],[92,76,43],C.blue);c([0,10,11],[0,10,16],36,C.copper);for(let i=0;i<6;i++){let q=a+i*T/6;r([0,10,16.5],[Math.cos(q)*27,10+Math.sin(q)*27,16.5],.8,C.wood)}b([0,-17,31],[100,8,38],C.steel);b([0,-10,32],[44,6,22],C.wood);l('砂磨盤',[0,22,17]);l('支撐台',[0,-14,40]);}
  else if(mode==='belt'){b([0,5,0],[95,62,45],C.blue);for(let y of [-16,28])c([-30,y,25],[30,y,25],12,C.steel);b([0,6,37],[60,47,5],C.copper);b([0,6,12],[60,47,3],C.copper);if(running)b([0,-14+(a*12%42),41],[57,1,1],C.wood);b([0,-22,45],[86,7,29],C.steel);l('砂帶',[0,15,40]);l('支撐台',[0,-18,54]);}
  else if(mode==='cordless'){b([-12,25,0],[85,33,30],C.blue);c([30,25,0],[45,25,0],14,C.dark);c([45,25,0],[66,25,0],3,C.steel);b([-15,-2,0],[25,43,25],C.dark);b([-15,-27,0],[51,15,38],C.blue);l('夾頭與鑽頭',[52,25,0]);l('電池模組',[-15,-20,0]);if(running)b([12,44,0],[9,3,8],C.green);}
  else{b([0,4,0],[130,80,90],C.white);b([0,47,0],[132,8,92],C.blue);b([0,46,0],[104,1,62],C.solar);b([0,4,46],[103,47,2],C.dark);b([0,5,47],[97,40,1],C.solar);b([49,46,33],[20,3,13],C.dark);l('封閉艙體／觀察窗',[0,30,47]);l('控制面板',[49,50,33]);if(running)b([49,50,33],[9,3,7],C.green);}
  if(mode!=='cordless'){b([62,t+12,26],[17,5,14],C.red);l('停止控制',[62,t+16,26]);}
 }else if(mode==='material'||mode==='join'){
  const col={木材:C.wood,金屬:C.steel,塑膠:C.blue,紙材:'#e3d1a8',橡膠:C.rubber,複合材料:C.green}[p.material]||C.wood;
  if(mode==='material'){base();let sag=(p.force??50)*.12*({木材:.6,金屬:.15,塑膠:.8,紙材:1.8,橡膠:2.3,複合材料:.3}[p.material]||1);for(let i=0;i<15;i++){let x=-66+i*9;b([x,-3-sag*(1-(x/70)**2),0],[10,5,35],col);}for(let x of [-68,68])b([x,-21,0],[12,28,38],C.steel);b([0,24-sag,0],[24,35,24],C.dark);l('材料試片',[0,-sag,12]);l('外力示意',[0,40-sag,0]);}
  else{let g=(p.gap||0);b([-35,0,0],[70,10,55],C.wood);b([0,0,23],[30,10,10],C.wood);b([0,0,-23],[30,10,10],C.wood);b([35+g*12,0,0],[70,10,55],C.blue);b([0+g*12,0,0],[30,10,34],C.blue);l('榫片',[0,7,0]);l('槽口',[-20,6,23]);}
 }else if(mode==='city'){
  base(0,-43,0,176,110);for(let x=-60;x<=60;x+=40)b([x,-15,-28],[22,48,23],C.white);for(let x of [-50,15]){r([x,-40,27],[x,16,27],3,C.steel);fan([x,16,29],20,a);}panel([52,-22,24],45,31,.25);l('風力與光電',[15,23,27]);l('城市用電',[0,15,-28]);
 }
 return s;
}
