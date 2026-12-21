// TechLab hardware workbench - offline educational DC model.
const hwCatalog={
 battery:{name:'AA 電池盒',label:'電源',desc:'提供低壓直流電。紅色為正極，黑色為負極；勿直接短接。',pins:[['+','正極',100,-24],['−','負極',100,24]],w:178,h:102,defaults:{voltage:4.5}},
 switch:{name:'滑動開關',label:'開關',desc:'閉合時接通兩端，斷開時切斷回路。',pins:[['A','端子 A',-65,0],['B','端子 B',65,0]],w:100,h:66,defaults:{closed:false}},
 motor:{name:'TT 直流減速馬達',label:'TT 馬達',desc:'直流馬達經齒輪箱帶動輸出軸。兩端極性互換時，旋轉方向相反。常見教具規格約 3–6 V；實物以型號為準。',pins:[['A','紅色端',-115,-24],['B','黑色端',-115,24]],w:205,h:112,defaults:{}},
 led:{name:'紅色 LED',label:'LED',desc:'長腳是陽極（A），短腳是陰極（K）；需要正向極性與適當的限流電阻。',pins:[['A','陽極／長腳',-24,65],['K','陰極／短腳',24,65]],w:90,h:135,defaults:{}},
 resistor:{name:'固定電阻',label:'電阻',desc:'限制電流、分配電壓，無極性。阻值單位為 Ω。',pins:[['A','端子 A',-78,0],['B','端子 B',78,0]],w:126,h:48,defaults:{resistance:220}}
};
function hwType(p){return hwCatalog[p.type]}
function hwPinID(p,i){return p.id+':'+i}
function hwPins(parts){return parts.flatMap(p=>hwType(p).pins.map(([label,desc,dx,dy],i)=>({id:hwPinID(p,i),part:p.id,index:i,label,desc,x:p.x+dx,y:p.y+dy,type:p.type})))}
function solveLinear(A,b){const n=b.length;A=A.map((r,i)=>[...r,b[i]]);for(let i=0;i<n;i++){let best=i;for(let j=i+1;j<n;j++)if(Math.abs(A[j][i])>Math.abs(A[best][i]))best=j;[A[i],A[best]]=[A[best],A[i]];let v=A[i][i];if(Math.abs(v)<1e-15)continue;for(let k=i;k<=n;k++)A[i][k]/=v;for(let j=0;j<n;j++)if(j!==i){let f=A[j][i];for(let k=i;k<=n;k++)A[j][k]-=f*A[i][k]}}return A.map(row=>row[n]||0)}
function solveHardware(parts,wires,powered=true){
 let pinList=hwPins(parts),parent=new Map(pinList.map(p=>[p.id,p.id]));
 let root=p=>{if(!parent.has(p))return null;let r=p;while(parent.get(r)!==r)r=parent.get(r);let q=p;while(parent.get(q)!==q){let z=parent.get(q);parent.set(q,r);q=z}return r};
 let union=(a,b)=>{let u=root(a),v=root(b);if(u&&v&&u!==v)parent.set(u,v)};
 for(let w of wires)union(w.a,w.b);
 for(let p of parts)if(p.type==='switch'&&p.closed)union(hwPinID(p,0),hwPinID(p,1));
 let battery=parts.find(p=>p.type==='battery'),result=Object.fromEntries(parts.map(p=>[p.id,{voltage:0,current:0,rpm:0,direction:0,lit:false,overload:false}]));
 let base={off:!powered,noBattery:!battery,short:false,overload:false,total:0,results:result,nodes:{}};
 if(!battery||!powered)return base;
 let plus=root(hwPinID(battery,0)),minus=root(hwPinID(battery,1));
 if(plus===minus){base.short=true;return base}
 let V=battery.voltage,nodes=[...new Set(pinList.map(p=>root(p.id)))],unknown=nodes.filter(n=>n!==plus&&n!==minus),index=new Map(unknown.map((n,i)=>[n,i])),known=n=>n===plus?V:n===minus?0:0;
 let loads=parts.filter(p=>['motor','resistor','led'].includes(p.type)).map(p=>({p,a:root(hwPinID(p,0)),b:root(hwPinID(p,1)),r:p.type==='motor'?30:p.type==='resistor'?p.resistance:15,vf:p.type==='led'?1.9:0,active:p.type!=='led'}));
 let voltages=new Map([[plus,V],[minus,0]]);
 for(let iter=0;iter<25;iter++){
   const n=unknown.length,A=Array.from({length:n},()=>Array(n).fill(0)),B=Array(n).fill(0);for(let i=0;i<n;i++)A[i][i]=1e-9;
   for(let e of loads){if(!e.active||e.a===e.b)continue;let g=1/e.r;for(let [a,b,s] of [[e.a,e.b,1],[e.b,e.a,-1]]){if(!index.has(a))continue;let i=index.get(a);A[i][i]+=g;if(index.has(b))A[i][index.get(b)]-=g;else B[i]+=g*known(b);B[i]+=s*g*e.vf}}
   let x=solveLinear(A,B);unknown.forEach((u,i)=>voltages.set(u,x[i]));
   let changed=false;
   for(let e of loads)if(e.p.type==='led'){let dv=(voltages.get(e.a)||0)-(voltages.get(e.b)||0),active=e.a!==e.b&&dv>=e.vf-1e-7;if(active!==e.active){e.active=active;changed=true}}
   if(!changed)break
 }
 let total=0;for(let e of loads){const dv=(voltages.get(e.a)||0)-(voltages.get(e.b)||0),i=e.active&&e.a!==e.b?(e.p.type==='led'?Math.max(0,(dv-e.vf)/e.r):dv/e.r):0;if(e.a===plus)total+=i;if(e.b===plus)total-=i;const q=result[e.p.id];q.voltage=dv;q.current=i;if(e.p.type==='motor'){q.rpm=Math.abs(dv)>=1.2?Math.abs(dv)*40:0;q.direction=q.rpm?Math.sign(dv):0}if(e.p.type==='led'){q.overload=i>0.02000001;q.lit=i>0.0005&&!q.overload}}
 for(let p of parts)if(p.type==='switch')result[p.id].voltage=(voltages.get(root(hwPinID(p,0)))||0)-(voltages.get(root(hwPinID(p,1)))||0);result[battery.id]={voltage:V,current:Math.max(0,total),rpm:0,direction:0,lit:false,overload:false};
 base.total=Math.max(0,total);base.overload=Object.values(result).some(q=>q.overload)||total>1;for(let p of pinList)base.nodes[p.id]=voltages.get(root(p.id))||0;return base
}
const HW=960,HH=545;
function hwRound(c,x,y,w,h,r,fill,stroke='#465b68',lw=1){c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}}
function hwGrad(c,x,y,x2,y2,stops){let g=c.createLinearGradient(x,y,x2,y2);stops.forEach(([n,col])=>g.addColorStop(n,col));return g}
function hwLabel(c,s,x,y,col='#284052',size=15,align='center',weight='650'){c.font=weight+' '+size+'px "Microsoft JhengHei", system-ui, sans-serif';c.textAlign=align;c.fillStyle=col;c.fillText(s,x,y)}
function hwLine(c,points,col,lw=2){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.stroke()}
function hwEllipse(c,x,y,rx,ry,fill,stroke){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=1.3;c.stroke()}}
function hwDrawPart(c,p,result,rotation=0,selected=false){
 const t=hwType(p);c.save();c.translate(p.x,p.y);const silver=hwGrad(c,0,-40,0,45,[[0,'#f3f5f6'],[.23,'#b1b8bd'],[.54,'#d6dadd'],[.8,'#8c979f'],[1,'#c5ccd1']]);
 if(selected)hwRound(c,-t.w/2-12,-t.h/2-12,t.w+24,t.h+24,16,'#e1f6f055','#198b79',2);
 c.save();c.shadowBlur=13;c.shadowColor='#243e5038';c.shadowOffsetY=5;
 if(p.type==='battery'){
   hwRound(c,-89,-50,178,100,12,'#26343c','#111d22',2);c.shadowColor='transparent';
   for(let i=0;i<3;i++){let y=-35+i*35;hwRound(c,-76,y-12,145,24,9,hwGrad(c,0,y-12,0,y+12,[[0,'#c7d4dd'],[.4,'#798e9f'],[.8,'#526978'],[1,'#273b49']]),'#142631');hwRound(c,35,y-12,34,24,6,hwGrad(c,0,y-12,0,y+12,[[0,'#eac27b'],[.5,'#c28b43'],[1,'#926735']]),'#91652f');hwRound(c,68,y-6,7,12,2,'#c5ccd0','#66717a');hwLabel(c,'AA',-24,y+5,'#edf5f7',12);hwLabel(c,'+',55,y+4,'#593b19',14)}
   hwLine(c,[[81,-22],[94,-24]],'#c94740',5);hwLine(c,[[81,23],[94,24]],'#303941',5);
   hwLabel(c,p.voltage+' V',0,-61,'#294e64',15)
 }else if(p.type==='switch'){
   hwRound(c,-49,-30,98,60,8,'#1e303d','#0d2029',2);c.shadowColor='transparent';
   hwRound(c,-33,-17,66,34,7,'#0d1821','#526672',1.6);hwRound(c,p.closed?5:-29,-15,24,30,5,hwGrad(c,0,-15,0,15,[[0,'#d8e3e7'],[1,'#8397a1']]),'#405b67');for(let j=0;j<3;j++)hwLine(c,[[p.closed?10+j*5:-24+j*5,-10],[p.closed?10+j*5:-24+j*5,10]],'#60747c',1.6);hwLine(c,[[-60,0],[-49,0]],'#a6b2bb',6);hwLine(c,[[49,0],[60,0]],'#a6b2bb',6);hwLabel(c,p.closed?'ON':'OFF',0,47,p.closed?'#0c806d':'#617380',13)
 }else if(p.type==='motor'){
   // Metal motor can, rear terminal cap and yellow molded reduction gearbox.
   hwRound(c,-92,-32,87,66,10,silver,'#64737d',1.7);c.shadowColor='transparent';
   hwRound(c,-100,-29,17,59,6,'#25343b','#1b262b',1.5);hwRound(c,-80,-36,12,74,4,'#a6afb5','#77828c');
   for(let x of [-63,-42]){hwRound(c,x,-20,12,7,3,'#657782',null);hwRound(c,x,10,12,7,3,'#657782',null)}
   const yellow=hwGrad(c,0,-48,0,50,[[0,'#ffe58d'],[.15,'#f5cd40'],[.55,'#eab819'],[.83,'#d79c09'],[1,'#b98005']]);
   hwRound(c,-11,-48,104,96,15,yellow,'#9c7008',2);hwRound(c,-3,-40,88,81,10,null,'#fce381',1.6);
   hwRound(c,13,-43,56,9,3,'#eac443','#a77b10');hwRound(c,14,35,56,9,3,'#e0ad20','#a77b10');
   hwEllipse(c,7,-24,5,5,'#ded4a3','#b78e19');hwEllipse(c,7,24,5,5,'#ded4a3','#b78e19');hwEllipse(c,73,-30,5,5,'#d9c893','#a37809');hwEllipse(c,73,30,5,5,'#d9c893','#a37809');
   hwEllipse(c,66,0,23,23,'#f3d458','#c59616');hwEllipse(c,66,0,16,16,'#f5f2dd','#a7a391');hwEllipse(c,66,0,8,8,'#d4d8d0','#969b98');c.save();c.translate(66,0);c.rotate(rotation);hwRound(c,-12,-5,24,10,2,'#f7f7ec','#747f79');c.restore();
   // two colored motor leads terminate at explicit connector pads
   hwLine(c,[[-97,-17],[-106,-24],[-109,-24]],'#c74742',5);hwLine(c,[[-97,16],[-106,24],[-109,24]],'#26333c',5);
   hwLabel(c,'TT · 1:48 示意',41,65,'#8a6a19',12)
 }else if(p.type==='led'){
   const lit=result?.lit; if(lit){let g=c.createRadialGradient(0,-20,2,0,-20,78);g.addColorStop(0,'#ff534aaa');g.addColorStop(1,'#ff4b3900');hwEllipse(c,0,-20,78,78,g,null)}
   hwRound(c,-27,-57,54,74,26,hwGrad(c,-22,-57,24,18,[[0,lit?'#fff4d8':'#f48072'],[.35,lit?'#ff6250':'#bb3c32'],[1,lit?'#f52a17':'#902a26']]),'#a8342b',1.7);c.shadowColor='transparent';
   hwRound(c,-32,10,64,12,5,lit?'#ff7969':'#bd4035','#8a2f2a');hwLine(c,[[-16,20],[-18,48],[-24,61]],'#87979f',5);hwLine(c,[[16,20],[19,39],[24,61]],'#aebbc2',5);hwLabel(c,lit?'發光':result?.overload?'電流過大':'未發光',0,-72,lit?'#bd3f28':'#4c7385',13)
 }else if(p.type==='resistor'){
   hwLine(c,[[-73,0],[-40,0]],'#778c96',5);hwLine(c,[[40,0],[73,0]],'#778c96',5);
   hwRound(c,-43,-17,86,34,15,hwGrad(c,0,-17,0,17,[[0,'#f0dfb9'],[.4,'#d7c09a'],[1,'#ad9368']]),'#927a54',1.5);c.shadowColor='transparent';
   let col=p.resistance===100?['#824c30','#202329','#824c30','#ba932b']:p.resistance===220?['#c4382b','#c4382b','#824c30','#ba932b']:p.resistance===330?['#db702e','#db702e','#824c30','#ba932b']:['#824c30','#263039','#c4382b','#ba932b'];[-25,-11,6,27].forEach((x,i)=>hwRound(c,x,-16,7,32,3,col[i],null));hwLabel(c,p.resistance+' Ω',0,-26,'#3b5c6d',15)
 }
 c.restore();c.restore()
}
function hwWirePath(a,b){const dx=b.x-a.x,dy=b.y-a.y;const offset=Math.min(150,Math.max(40,Math.abs(dx)*.3+Math.abs(dy)*.16));return [[a.x,a.y],[a.x+(dx>=0?offset:-offset),a.y],[b.x-(dx>=0?offset:-offset),b.y],[b.x,b.y]]}
function hwDrawWire(c,a,b,col,selected,pulses,ts){let p=hwWirePath(a,b);c.beginPath();c.moveTo(...p[0]);c.bezierCurveTo(...p[1],...p[2],...p[3]);c.strokeStyle=selected?'#1e446c':'#2b3843bb';c.lineWidth=selected?11:8;c.stroke();c.strokeStyle=col;c.lineWidth=5.5;c.stroke();if(pulses){let f=(ts*.00032)%1,g=1-f,x=g*g*g*p[0][0]+3*g*g*f*p[1][0]+3*g*f*f*p[2][0]+f*f*f*p[3][0],y=g*g*g*p[0][1]+3*g*g*f*p[1][1]+3*g*f*f*p[2][1]+f*f*f*p[3][1];hwEllipse(c,x,y,4.5,4.5,'#fef8c4','#7b7e3b')}}
function renderHardwareLab(d){
 let parts=[],wires=[],nextId=1,nextWire=1,powered=false,pending=null,selectedPart=null,drag=null,preview=null,result=null,mode='motor',rotations={},last=0,wireColor='#dc5b4e';
 const colors=['#dc5b4e','#263b50','#3b9e93','#3379c4','#c8a044'];
 const positions={battery:[140,140],switch:[455,115],motor:[785,140],resistor:[445,390],led:[785,365]};
 d.innerHTML='<div class="lab-intro"><div><h3>低壓電路實作桌</h3><p class="muted">像操作真實教具一樣，使用元件、拖曳導線、調整電源，觀察通電後的反應。先斷電接線，再啟動電源。</p></div><span class="pill">互動硬體模型</span></div><div class="lab-toolbar"><div class="materialrow lab-modes"><button data-preset="motor" class="active">TT 馬達實驗</button><button data-preset="led">LED 限流實驗</button><button data-preset="series">電阻串聯</button><button data-preset="parallel">電阻並聯</button><button data-preset="free">自由接線</button></div><div class="actions"><button class="btn" id="hwPower">電源：關閉</button><button class="btn secondary" id="hwDemo">載入示範接線</button><button class="btn secondary" id="hwClear">清除接線</button><button class="btn secondary" id="hwReset">重設工作桌</button></div></div><div class="hw-main"><aside class="hw-rack"><h3>元件庫</h3><p class="small muted">點選加入，或拖到工作桌。</p><div id="hwRack"></div><h3>導線顏色</h3><div class="wire-colors" id="hwColors">'+colors.map((c,i)=>'<button style="--wire:'+c+'" data-color="'+c+'" aria-label="'+['紅色','黑色','綠色','藍色','黃色'][i]+'導線" class="'+(!i?'active':'')+'"></button>').join('')+'</div><p class="small muted">紅黑是標示習慣，線色不會改變電氣特性。</p></aside><section class="hw-work"><div class="hw-workhead"><strong>接線工作區</strong><span class="hw-indicator" id="hwIndicator">電源關閉</span></div><div class="hw-board"><canvas id="hwCanvas" aria-label="虛擬低壓電路硬體工作桌"></canvas></div><p class="small muted hw-foot">拖曳元件移動；從端子圓點拖到另一端子，或依序點選兩個端子接線。底部亦提供下拉接線方式。</p><div class="hw-connect"><div class="field"><label for="hwFrom">起點端子</label><select id="hwFrom"></select></div><div class="field"><label for="hwTo">終點端子</label><select id="hwTo"></select></div><button class="btn" id="hwConnect">連接</button></div><div id="hwConnections" class="hw-connections"></div></section><aside class="hw-inspect"><h3>元件檢視</h3><div id="hwInspector"></div><section class="hw-readings"><h3>電路回饋</h3><div id="hwResult"></div></section></aside></div><div class="lab-guide"><div><strong>實作流程</strong><div id="hwGuide"></div></div><div><strong>觀察與紀錄</strong><p class="small muted">用示範先了解原理，再清線自己接一次。比較極性、開關及電阻的影響。</p><button class="btn secondary smallbtn" id="hwRecord">下載接線紀錄 JSON</button></div></div><div class="warn" style="margin-top:14px">此為教學用理想低壓 DC 模型。TT 馬達以等效電阻與近似空載轉速呈現，不模擬啟動電流、過熱、負載、齒輪摩擦或實體精密規格；LED 以簡化導通模型呈現。實體接線須依各元件資料、電流限制及教師指導，不可直接使用市電。<span class="small"> <a class="inline-link" href="https://www.adafruit.com/product/3777" target="_blank" rel="noopener">TT 馬達實物規格與照片參考</a></span></div>';
 const cv=$('#hwCanvas');
 function createPart(type,x,y,props={}){if(type==='battery'&&parts.some(p=>p.type==='battery')){toast('此入門工作桌僅支援一個電源');return null}if(parts.length>=9){toast('最多可放置九個元件');return null}let p={id:'p'+nextId++,type,x,y,...hwCatalog[type].defaults,...props};parts.push(p);return p}
 function clampPart(p){let type=hwType(p),padX=Math.max(type.w/2+22,...type.pins.map(q=>Math.abs(q[2])+18)),padY=Math.max(type.h/2+35,...type.pins.map(q=>Math.abs(q[3])+24));p.x=clamp(p.x,padX,HW-padX);p.y=clamp(p.y,padY,HH-padY)}
 function loadPreset(m){mode=m;parts=[];wires=[];nextId=1;nextWire=1;powered=false;pending=null;selectedPart=null;preview=null;drag=null;rotations={};
   if(m==='motor'){createPart('battery',140,145);createPart('switch',455,115);createPart('motor',785,145);createPart('resistor',445,370);createPart('led',785,365)}
   else if(m==='led'){createPart('battery',140,145);createPart('switch',455,115);createPart('resistor',445,370);createPart('led',785,365)}
   else if(m==='series'||m==='parallel'){createPart('battery',140,145,{voltage:6});createPart('switch',440,115);createPart('resistor',755,145,{resistance:100});createPart('resistor',755,365,{resistance:220})}
   else{createPart('battery',140,145)} selectedPart=parts[0]?.id;$$('[data-preset]').forEach(b=>b.classList.toggle('active',b.dataset.preset===mode));refresh()
 }
 function pinLabel(id){let pp=hwPins(parts).find(p=>p.id===id);if(!pp)return id;let p=parts.find(p=>p.id===pp.part);return hwCatalog[p.type].label+' '+p.id.toUpperCase()+' · '+pp.desc}
 function renderRack(){$('#hwRack').innerHTML=Object.entries(hwCatalog).map(([k,t])=>'<button class="hw-asset" data-hwtype="'+k+'" draggable="true"><canvas class="hw-thumb" data-hwthumb="'+k+'" aria-hidden="true"></canvas><span>'+t.label+'</span></button>').join('');$$('[data-hwthumb]').forEach(canvas=>{canvas.width=120;canvas.height=74;let c=canvas.getContext('2d');c.save();c.translate(60,36);let type=hwCatalog[canvas.dataset.hwthumb],scale=Math.min(110/(type.w+35),64/(type.h+45));c.scale(scale,scale);hwDrawPart(c,{type:canvas.dataset.hwthumb,x:0,y:0,...type.defaults},{},0,false);c.restore()});$$('[data-hwtype]').forEach(b=>{b.onclick=()=>addPart(b.dataset.hwtype);b.ondragstart=e=>e.dataTransfer.setData('text/plain',b.dataset.hwtype)})}
 function addPart(type,x,y){if(!hwCatalog[type])return;let center=positions[type]||[450,260];let same=parts.filter(p=>p.type===type).length,p=createPart(type,x??center[0]+same*35,y??center[1]+same*70);if(p){clampPart(p);selectedPart=p.id;powered=false;refresh()}}
 function conn(a,b,notify=true,col=wireColor){if(!a||!b||a===b){if(notify)toast('請選擇不同的兩個端子');return false}let pins=hwPins(parts);if(!pins.some(p=>p.id===a)||!pins.some(p=>p.id===b))return false;if(wires.some(w=>(w.a===a&&w.b===b)||(w.a===b&&w.b===a))){if(notify)toast('此導線已存在');return false}wires.push({id:nextWire++,a,b,color:col});powered=false;pending=null;refresh();return true}
 function showDemo(){
   // Restore educational preset before wiring so the demo is reproducible.
   let m=mode==='free'?'motor':mode;loadPreset(m);
   let battery=parts.find(p=>p.type==='battery'),sw=parts.find(p=>p.type==='switch'),rs=parts.filter(p=>p.type==='resistor'),motor=parts.find(p=>p.type==='motor'),led=parts.find(p=>p.type==='led');
   const p=(x,i)=>hwPinID(x,i),w=(a,b,c,d,col)=>conn(p(a,b),p(c,d),false,col);
   w(battery,0,sw,0,colors[0]);if(m==='motor'){w(sw,1,motor,0,colors[0]);w(motor,1,battery,1,colors[1])}
   else if(m==='led'){w(sw,1,rs[0],0,colors[0]);w(rs[0],1,led,0,colors[2]);w(led,1,battery,1,colors[1])}
   else if(m==='series'){w(sw,1,rs[0],0,colors[0]);w(rs[0],1,rs[1],0,colors[2]);w(rs[1],1,battery,1,colors[1])}
   else{w(sw,1,rs[0],0,colors[0]);w(sw,1,rs[1],0,colors[0]);w(rs[0],1,battery,1,colors[1]);w(rs[1],1,battery,1,colors[1])}
   sw.closed=true;powered=true;selectedPart=(motor||led||rs[0]).id;refresh();toast('已載入示範接線並通電，可修改參數或斷電後重接。')
 }
 function refresh(){result=solveHardware(parts,wires,powered);$('#hwPower').textContent='電源：'+(powered?'開啟':'關閉');$('#hwPower').classList.toggle('secondary',!powered);const status=$('#hwIndicator');status.className='hw-indicator '+(powered?(result.short||result.overload?'danger':'on'):'');status.textContent=powered?(result.short?'短路保護':result.overload?'過流提醒':'通電模擬'):'電源關閉';
   const pinOptions='<option value="">選擇端子</option>'+hwPins(parts).map(p=>'<option value="'+p.id+'">'+esc(pinLabel(p.id))+'</option>').join('');let a=$('#hwFrom').value,b=$('#hwTo').value;$('#hwFrom').innerHTML=$('#hwTo').innerHTML=pinOptions;if(hwPins(parts).some(p=>p.id===a))$('#hwFrom').value=a;if(hwPins(parts).some(p=>p.id===b))$('#hwTo').value=b;
   $('#hwConnections').innerHTML=wires.length?'<details><summary>已接 '+wires.length+' 條導線 · 展開管理</summary>'+wires.map(w=>'<div class="hw-wire-row"><span class="wire-swatch" style="background:'+w.color+'"></span><span>'+esc(pinLabel(w.a))+' — '+esc(pinLabel(w.b))+'</span><button class="btn secondary smallbtn" data-deletewire="'+w.id+'">拆除</button></div>').join('')+'</details>':'<p class="small muted">尚未接線。以滑鼠或觸控連接端子。</p>';
   $$('#hwConnections [data-deletewire]').forEach(b=>b.onclick=()=>{wires=wires.filter(w=>w.id!==+b.dataset.deletewire);powered=false;refresh()});
   renderInspector();renderResults();$('#hwGuide').innerHTML=({motor:'<ol><li>電池正極接開關 A，開關 B 接馬達紅端。</li><li>馬達黑端接電池負極。</li><li>閉合開關並通電，觀察輸出軸；斷電後互換馬達兩端連線，比較方向。</li></ol>',led:'<ol><li>正極經開關和限流電阻接 LED 陽極。</li><li>LED 陰極接負極。</li><li>閉合開關、通電，調整電阻值觀察亮燈與電流。</li></ol>',series:'<ol><li>正極經開關，依序連接兩顆電阻。</li><li>最後一顆電阻接負極，形成閉合回路。</li><li>通電觀察總電流，改變電阻再比較各元件電壓。</li></ol>',parallel:'<ol><li>正極經開關後分接到兩個電阻的一端。</li><li>另一端都接回負極。</li><li>通電比較兩支路電壓與總電流。</li></ol>',free:'<ol><li>選擇元件並拖放至工作桌。</li><li>參考端子名稱建立完整回路。</li><li>通電觀察，再修改接線與元件參數。</li></ol>'})[mode];
 }
 function renderInspector(){let p=parts.find(p=>p.id===selectedPart),box=$('#hwInspector');if(!p){box.innerHTML='<p class="small muted">點選工作桌上的元件，查看名稱、端子及設定。</p>';return}const t=hwType(p),q=result.results[p.id];box.innerHTML='<h4>'+t.name+'</h4><p class="small muted">'+t.desc+'</p><div class="hw-pin-list">'+t.pins.map(([l,desc])=>'<span>'+l+' · '+desc+'</span>').join('')+'</div>'+(p.type==='battery'?'<div class="field"><label for="hwV">電源電壓</label><select id="hwV">'+[3,4.5,6].map(v=>'<option value="'+v+'" '+(v===p.voltage?'selected':'')+'>'+v+' V</option>').join('')+'</select></div>':p.type==='switch'?'<button class="btn secondary" id="hwSwitch">'+(p.closed?'斷開開關':'閉合開關')+'</button>':p.type==='resistor'?'<div class="field"><label for="hwR">阻值</label><select id="hwR">'+[100,220,330,1000].map(v=>'<option value="'+v+'" '+(v===p.resistance?'selected':'')+'>'+v+' Ω</option>').join('')+'</select></div>':'')+'<div class="hw-mini-metrics">'+metricHTML('兩端電壓',num(q?.voltage||0,2)+' V')+metricHTML('電流（模型）',num(Math.abs(q?.current||0)*1000,1)+' mA')+(p.type==='motor'?metricHTML('近似空載轉速',num(q?.rpm||0,0)+' RPM')+metricHTML('旋轉方向',q?.direction===1?'正向':q?.direction===-1?'反向':'停止'):p.type==='led'?metricHTML('狀態',q?.overload?'過流':q?.lit?'發光':'未發光'):'')+'</div><button class="btn secondary smallbtn" id="hwDelete">移除元件</button>';
   if($('#hwV'))$('#hwV').onchange=e=>{p.voltage=+e.target.value;refresh()};if($('#hwR'))$('#hwR').onchange=e=>{p.resistance=+e.target.value;refresh()};if($('#hwSwitch'))$('#hwSwitch').onclick=()=>{p.closed=!p.closed;refresh()};$('#hwDelete').onclick=()=>{parts=parts.filter(v=>v!==p);wires=wires.filter(w=>!w.a.startsWith(p.id+':')&&!w.b.startsWith(p.id+':'));powered=false;selectedPart=null;pending=null;refresh()}
 }
 function renderResults(){let h=$('#hwResult');if(!powered)h.innerHTML='<div class="info">先完成接線，確認後開啟電源。</div>';else if(result.noBattery)h.innerHTML='<div class="warn">工作區尚無電源。請加入電池盒。</div>';else if(result.short)h.innerHTML='<div class="warn">電源正負極經導線或閉合開關直接相連。已停止模擬輸出，請斷電並拆除短路。</div>';else if(result.overload)h.innerHTML='<div class="warn">模型偵測電流過大。負載或 LED 限流設定可能不適當；請先斷電，檢查限流電阻與回路。</div>';else h.innerHTML='<div class="info">'+(result.total>1e-5?'電路已形成有效回路。':'尚未形成有效導通回路。檢查開關、端子與極性。')+'</div>'+metricHTML('電源總電流',num(result.total*1000,1)+' mA')+parts.filter(p=>p.type==='motor'||p.type==='led').map(p=>{let q=result.results[p.id];return metricHTML(hwType(p).label+' '+p.id.toUpperCase(),p.type==='motor'?(q.rpm?num(q.rpm,0)+' RPM '+(q.direction>0?'正向':'反向'):'停止'):(q.lit?'亮燈':'未發光'))}).join('')}
 function draw(ts){let box=cv.getBoundingClientRect(),w=box.width,h=box.height;if(!w||!h){anim=requestAnimationFrame(draw);return}let ratio=devicePixelRatio||1;if(cv.width!==Math.round(w*ratio)||cv.height!==Math.round(h*ratio)){cv.width=Math.round(w*ratio);cv.height=Math.round(h*ratio)}let c=cv.getContext('2d');c.setTransform(cv.width/HW,0,0,cv.height/HH,0,0);c.clearRect(0,0,HW,HH);c.fillStyle='#ecf2f4';c.fillRect(0,0,HW,HH);c.fillStyle='#adcad5';for(let x=16;x<HW;x+=20)for(let y=16;y<HH;y+=20)c.fillRect(x,y,1.6,1.6);hwLabel(c,'虛擬接線桌 · 點選圓點端子',18,25,'#718893',14,'left','500');
   const pins=hwPins(parts),map=new Map(pins.map(p=>[p.id,p]));for(let wire of wires){let a=map.get(wire.a),b=map.get(wire.b);if(a&&b)hwDrawWire(c,a,b,wire.color,false,false,ts)}
   if(pending&&preview&&map.has(pending))hwDrawWire(c,map.get(pending),preview,wireColor,false,false,ts);
   const dt=Math.min(.05,Math.max(0,(ts-last)/1000));last=ts;
   for(let p of parts){let q=result.results[p.id];if(p.type==='motor'&&powered&&!result.short&&!result.overload)rotations[p.id]=(rotations[p.id]||0)+dt*(q.rpm/60)*2*Math.PI*q.direction;hwDrawPart(c,p,q,rotations[p.id]||0,p.id===selectedPart);hwLabel(c,hwType(p).label+' '+p.id.toUpperCase(),p.x,p.y+hwType(p).h/2+26,'#21485b',15)}
   for(let p of pins){let selected=p.id===pending;hwEllipse(c,p.x,p.y,selected?12:9,selected?12:9,selected?'#09ad96':'#fff',selected?'#066b60':'#36576a');hwEllipse(c,p.x,p.y,4.7,4.7,p.type==='battery'?(p.index===0?'#d95349':'#243b4d'):p.type==='motor'?(p.index===0?'#d95349':'#243b4d'):'#436d80',null);hwLabel(c,p.label,p.x,p.y-15,'#34586b',14)}
   anim=requestAnimationFrame(draw)
 }
 function pt(e){let r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*HW/r.width,y:(e.clientY-r.top)*HH/r.height}}
 function hit(p){let best=hwPins(parts).map(a=>({a,d:Math.hypot(a.x-p.x,a.y-p.y)})).sort((a,b)=>a.d-b.d)[0];return best&&best.d<19?best.a:null}
 cv.onpointerdown=e=>{let p=pt(e),pin=hit(p);cv.setPointerCapture(e.pointerId);if(pin){selectedPart=pin.part;renderInspector();if(pending&&pending!==pin.id){conn(pending,pin.id);preview=null;return}pending=pin.id;preview=p;drag={kind:'wire',start:pin.id};return}if(pending){pending=null;preview=null}let item=[...parts].reverse().find(a=>Math.abs(a.x-p.x)<hwType(a).w/2+14&&Math.abs(a.y-p.y)<hwType(a).h/2+16);if(item){selectedPart=item.id;drag={kind:'part',part:item,dx:p.x-item.x,dy:p.y-item.y,x:p.x,y:p.y};renderInspector();}else{selectedPart=null;drag=null;renderInspector()}}
 cv.onpointermove=e=>{let p=pt(e);if(drag?.kind==='part'){drag.part.x=p.x-drag.dx;drag.part.y=p.y-drag.dy;clampPart(drag.part)}else if(pending)preview=p};
 cv.onpointerup=e=>{let p=pt(e),pin=hit(p);if(drag?.kind==='wire'){if(pin&&pin.id!==drag.start){conn(drag.start,pin.id);pending=null;preview=null}else{pending=drag.start;preview=null}}else if(drag?.kind==='part'){let a=drag.part;if(a.type==='switch'&&Math.hypot(drag.x-p.x,drag.y-p.y)<7){a.closed=!a.closed;refresh()}}drag=null};
 cv.onpointercancel=()=>{drag=null;pending=null;preview=null};cv.ondragover=e=>e.preventDefault();cv.ondrop=e=>{e.preventDefault();let type=e.dataTransfer.getData('text/plain'),p=pt(e);addPart(type,p.x,p.y)};
 $$('[data-preset]').forEach(b=>b.onclick=()=>loadPreset(b.dataset.preset));$('#hwPower').onclick=()=>{powered=!powered;pending=null;preview=null;refresh()};$('#hwDemo').onclick=showDemo;$('#hwClear').onclick=()=>{wires=[];powered=false;pending=null;preview=null;refresh()};$('#hwReset').onclick=()=>loadPreset(mode);$('#hwConnect').onclick=()=>conn($('#hwFrom').value,$('#hwTo').value);$$('[data-color]').forEach(b=>b.onclick=()=>{wireColor=b.dataset.color;$$('[data-color]').forEach(x=>x.classList.toggle('active',x===b))});$('#hwRecord').onclick=()=>download('TechLab-電路接線紀錄.json',JSON.stringify({preset:mode,powered,parts,wires,results:result},null,2),'application/json');renderRack();loadPreset('motor');anim=requestAnimationFrame(draw)
}
