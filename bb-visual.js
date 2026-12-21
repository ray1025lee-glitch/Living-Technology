// Original vector hardware artwork, based on official Arduino header order.
// Board outline and component proportions are approximations, not a mechanical CAD model.
const bbWorld={w:1160,h:844};
const bbViewHeight=s=>s.parts.some(p=>bbCatalog[p.type].external)?bbWorld.h:555;
const bbHeaders={
 digitalA:['SCL','SDA','AREF','GND3','D13','D12','D11','D10','D9','D8'],
 digitalB:['D7','D6','D5','D4','D3','D2','D1','D0'],
 power:['NC','IOREF','RESET','3V3','5V','GND1','GND2','VIN'],
 analog:['A0','A1','A2','A3','A4','A5']
};
function bbHeaderPoints(board){
 const cfg=bbBoards[board],all=[];
 for(const [key,pins] of Object.entries(bbHeaders)){
   const x=key.startsWith('digital')?311:56,y=key==='digitalA'?79:key==='digitalB'?289:key==='power'?169:345;
   pins.forEach((id,i)=>{
    const label=id==='3V3'?'3.3V':id.startsWith('GND')?'GND':id==='D1'?'1 TX':id==='D0'?'0 RX':id[0]==='D'&&/^D\d/.test(id)?(cfg.pwm.includes(+id.slice(1))?'~':'')+id.slice(1):id;
    const net=id.startsWith('GND')?'GND':id==='SDA'?cfg.sda:id==='SCL'?cfg.scl:id;
    all.push({id,x,y:y+i*19,label,net,active:!['NC','IOREF','RESET','AREF','VIN'].includes(id),group:key});
   });
 }
 return all
}
function bbSlot(slot){return {x:15+286*slot,y:575,w:272,h:235}}
function bbExternalPoint(p,i){
 const {x,y,w}=bbSlot(p.slot),n=bbCatalog[p.type].roles.length;
 if(p.type==='driver'){
   const a=[[x+222,y+45],[x+222,y+69],[x+222,y+93],[x+50,y+117],[x+50,y+45],[x+50,y+93],[x+50,y+69],[x+222,y+117],[x+222,y+141]];return a[i]
 }
 if(p.type==='oled')return [x+w/2+(i-(n-1)/2)*29,y+54];
 if(p.type==='ultrasonic')return [x+w/2+(i-(n-1)/2)*31,y+146];
 return [x+w/2+(i-(n-1)/2)*47,y+176]
}
function bbDrawPCB(c,s,energized){
 const uno=s.board==='uno',box=(x,y,w,h,r,fill,stroke)=>hwRound(c,x,y,w,h,r,fill,stroke,1);
 const pcb=c.createLinearGradient(32,48,340,467);pcb.addColorStop(0,uno?'#177f91':'#117b87');pcb.addColorStop(.55,uno?'#086b7b':'#136b79');pcb.addColorStop(1,'#0b5664');
 c.save();c.shadowColor='#193e4850';c.shadowBlur=12;c.shadowOffsetY=4;poly(c,[[36,43],[326,43],[337,56],[337,444],[324,444],[324,464],[40,464],[29,453],[29,61]],pcb,'#164953',1.4);c.restore();
 // Copper traces and solder-mask detail. Lines intentionally approximate the visible board.
 c.save();c.globalAlpha=.33;c.lineWidth=1.1;
 for(let i=0;i<18;i++){let x=77+i%6*8,y=92+i*17;c.beginPath();c.moveTo(i%2?288:79,y);c.lineTo(i%2?259-i%5*8:107+i%5*8,y);c.lineTo(i%2?239-i%4*6:135+i%4*7,y+12);c.lineTo(i%2?217:155,y+12);c.strokeStyle=i%3?'#54a9a5':'#add2a3';c.stroke()}
 for(let i=0;i<25;i++){let x=92+(i*47)%175,y=75+(i*67)%352;dot(c,x,y,1.7,'#cad2a6')}
 c.restore();
 for(let [x,y] of [[49,58],[320,59],[49,445],[306,451]]){dot(c,x,y,8.5,'#d1bc84','#8b916c');dot(c,x,y,5.8,'#edf3f2','#2d616b')}
 // USB and power connectors.
 const metal=c.createLinearGradient(0,25,0,96);metal.addColorStop(0,'#dfe5e8');metal.addColorStop(.4,'#a9b5ba');metal.addColorStop(.65,'#f3f5f4');metal.addColorStop(1,'#7c929a');
 box(uno?190:212,21,uno?77:52,uno?75:58,4,metal,'#567179');box(uno?198:219,24,uno?61:38,10,2,'#68757c','#a1acaf');box(uno?207:224,26,uno?42:29,5,1,'#e5e8e8');
 box(87,23,68,85,7,'#26343a','#17282f');box(91,24,60,23,5,'#141d22');dot(c,121,37,12,'#0a1116','#758085');dot(c,121,37,5,'#b0b9bb');box(93,76,56,26,2,'#36454b');
 // Regulator, cylinders and resonator.
 box(87,118,48,21,3,'#222f32','#13282b');for(let y=120;y<139;y+=7)box(134,y,9,3,1,'#c6cecb');
 for(const [x,y] of [[98,166],[132,151]]){dot(c,x,y,13,'#182a2e','#102c31');dot(c,x,y,10,'#bbc5c3','#5c7378');line(c,[[x-5,y],[x+5,y]],'#62777b',1);line(c,[[x,y-5],[x,y+5]],'#62777b',1)}
 box(148,177,38,13,6,metal,'#849d9e');textC(c,'16.000',167,186,'#4e6669',7);
 if(uno){
  box(136,221,88,146,4,'#121d22','#2a3437');box(143,222,74,144,5,'#252e31','#10191d');
  c.fillStyle='#10191b';c.beginPath();c.arc(180,222,8,0,Math.PI);c.fill();
  for(let i=0;i<14;i++)for(const x of [132,218])box(x,228+i*9.8,11,4.7,1,metal,'#616a6e');
  textC(c,'ATMEGA328P',180,292,'#99a9a9',9);textC(c,'MICROCHIP',180,305,'#89979b',7);
  box(227,119,40,39,2,'#253638','#13272a');for(let i=0;i<7;i++){box(223,123+i*5,6,3,1,'#c5cfc8');box(267,123+i*5,6,3,1,'#c5cfc8')}
 }else{
  c.save();c.translate(182,272);c.rotate(Math.PI/4);box(-36,-36,72,72,3,'#25343a','#122a2f');for(let i=0;i<12;i++){let k=-31+i*5.6;box(k,-44,2.8,8,1,metal);box(k,36,2.8,8,1,metal);box(-44,k,8,2.8,1,metal);box(36,k,8,2.8,1,metal)}textC(c,'ATMEGA32U4',0,3,'#a0b3b7',8);dot(c,-27,-27,2.6,'#90a9b0');c.restore();
 }
 // Miscellaneous SMD passives and board silkscreen.
 for(let i=0;i<32;i++){let x=85+(i*41)%195,y=112+(i*53)%294;if(x>124&&x<231&&y>200&&y<375)continue;box(x,y,8,4,1,'#d1c4a0');box(x+2,y,4,4,0,i%3?'#4e554d':'#b3a67b')}
 box(277,49,23,24,3,'#c4cbce','#74848a');dot(c,288,61,7,'#d16f45','#7a624f');textC(c,'RESET',278,43,'#e6f3f1',8);
 for(const [x,y] of [[247,194],[246,402]]){box(x-3,y-3,22,31,2,'#26383b');for(let k=0;k<6;k++){const xx=x+(k%2)*10,yy=y+Math.floor(k/2)*10;box(xx,yy,6,6,1,metal,'#242c2c')}}
 for(const [i,name] of ['ON','L','TX','RX'].entries()){let y=101+i*19;box(228,y,8,5,1,(name==='ON'&&energized)?'#b6f77c':'#b1bd96','#729162');textC(c,name,223,y+5,'#e9f5eb',8,'right')}
 textC(c,'Arduino',183,398,'#f1f5ee',22);textC(c,uno?'UNO R3':'LEONARDO',183,420,'#e6f2ec',13);textC(c,'DIGITAL (PWM ~)',272,266,'#edfbf3',8);textC(c,'POWER',89,155,'#e0f4f2',8);textC(c,'ANALOG IN',99,333,'#e0f4f2',8);
 for(const [group,ids] of Object.entries(bbHeaders)){let pts=bbHeaderPoints(s.board).filter(p=>p.group===group);box(pts[0].x-11,pts[0].y-10,22,(pts.length-1)*19+20,2,'#222d32','#111b20');
 for(const p of pts){box(p.x-5,p.y-5,10,10,1,'#0c1719','#6f7976');box(p.x-2.5,p.y-2.5,5,5,0,'#89938f');if(!p.active)textC(c,p.label,p.x+(p.x>100?-15:15),p.y+3,'#b4c6c5',9,p.x>100?'right':'left')}
 }
}
function bbDrawModule(c,p,ps,energized,a,time,selected,used){
 const rt=typeof time==='object'?time:null;time=rt?.time??(typeof time==='number'?time:0);
 const t=bbCatalog[p.type],{x,y,w,h}=bbSlot(p.slot),cx=x+w/2,action=a.actions.find(v=>v.id===p.id),on=energized&&!!action;
 const b=(xx,yy,ww,hh,r,fill,stroke)=>hwRound(c,xx,yy,ww,hh,r,fill,stroke,1),T=(s,xx,yy,size=11,color='#38515b',align='center')=>textC(c,s,xx,yy,color,size,align,'600');
 b(x+2,y+3,w-4,h-6,11,'#f8fbfb',p.id===selected?'#21917c':'#c4d5d8');T(t.name.split('（')[0],cx,y+20,13);
 const metal=c.createLinearGradient(0,y+38,0,y+135);metal.addColorStop(0,'#f2f5f5');metal.addColorStop(.35,'#b8c6ca');metal.addColorStop(.6,'#83959c');metal.addColorStop(.85,'#dfe7e7');metal.addColorStop(1,'#a0afb4');
 if(p.type==='ultrasonic'){
   b(cx-93,y+36,186,92,5,'#237aac','#1f536c');for(let xx of [cx-65,cx+65]){dot(c,xx,y+80,30,metal,'#627981');dot(c,xx,y+80,22,'#536c76','#becdd1');dot(c,xx,y+80,17,'#273c45','#899da6');for(let j=-10;j<=10;j+=4)line(c,[[xx-10,y+80+j],[xx+10,y+80+j]],'#7e9299',.65)}
   b(cx-14,y+52,28,15,5,metal,'#9babb4');T('T',cx-65,y+122,9,'#f5f5ed');T('R',cx+65,y+122,9,'#f5f5ed');
   ps.forEach(pt=>line(c,[[pt.x,y+128],[pt.x,pt.y]],'#b4a67c',4));
   if(on){let dc=Math.round(2+p.value*3.98);T(dc+' cm  ·  ECHO ≈ '+(dc*58)+' μs',cx,y+187,12,'#146f62');for(let i=0;i<3;i++){let r=12+(time*.028+i*15)%43;c.beginPath();c.arc(cx-65,y+80,r,-Math.PI*.87,-Math.PI*.13);c.strokeStyle='#39c3b199';c.lineWidth=2;c.stroke()}T('超音波脈衝與反射（示意）',cx,y+208,10)}
 }else if(p.type==='servo'){
  const sg=c.createLinearGradient(cx-70,y+44,cx+70,y+110);sg.addColorStop(0,'#285da4');sg.addColorStop(.5,'#487cc4');sg.addColorStop(1,'#214d85');
  b(cx-99,y+83,198,25,7,'#2b5792','#24466f');for(let xx of [cx-88,cx+88])dot(c,xx,y+95,5,'#edf2f2','#486480');
  b(cx-71,y+44,142,85,9,sg,'#214e89');b(cx-65,y+49,130,74,5,'#3373bd80');T('SG90',cx-33,y+115,11,'#e6f5ff');T('Micro Servo',cx+27,y+115,9,'#e5f0f7');
  let angle=rt?.servo?.[p.id]??(on?p.value*1.8:90);c.save();c.translate(cx+40,y+79);c.rotate((angle-90)*Math.PI/180);b(-12,-12,76,24,9,'#e6e9df','#8d9a9a');for(let xx=15;xx<60;xx+=12)dot(c,xx,0,3.1,'#b0bdba');dot(c,0,0,9,'#959e99','#718b89');dot(c,0,0,3,'#c2c6be');c.restore();
  for(const [i,pt] of ps.entries())line(c,[[cx+38,y+128],[cx+38+(i-1)*7,y+143],[pt.x,pt.y]],['#6e422c','#b94631','#d99c38'][i],4);
  T(on?angle.toFixed(0)+'°  ·  訊號控制角度':'等待接線及通電',cx,y+216,12,on?'#146f62':'#667c83');
 }else if(p.type==='motor'){
  const yellow=c.createLinearGradient(0,y+36,0,y+128);yellow.addColorStop(0,'#ffe883');yellow.addColorStop(.48,'#f2c44a');yellow.addColorStop(1,'#b88b18');
  b(cx-108,y+63,111,65,11,yellow,'#9b7921');b(cx-98,y+55,63,18,4,'#e6ba46','#a17b1f');b(cx+0,y+71,68,49,9,metal,'#6e858d');b(cx+51,y+76,21,39,3,'#a1aaaa','#6e7e83');for(let yy of [y+84,y+106])b(cx+69,yy,10,5,1,'#bba06c');
  b(cx-121,y+83,12,24,3,'#f5f1d4','#bdbda8');dot(c,cx-68,y+95,15,'#fff7d7','#b59339');
  const angle=rt?.phase?.[p.id]??(on?(p.on?1:-1)*(action.reversed?-1:1)*time*.001*p.value*.11:0);
  c.save();c.translate(cx-68,y+95);c.rotate(angle);dot(c,0,0,26,'#263940','#1b262c');dot(c,0,0,20,'#586b6f','#9aaeb0');for(let i=0;i<6;i++){let q=i*Math.PI/3;line(c,[[0,0],[Math.cos(q)*18,Math.sin(q)*18]],'#c7d6d6',3)}dot(c,0,0,5,'#e8e9dd');c.restore();
  for(const [i,pt] of ps.entries())line(c,[[cx+77,y+84+i*22],[cx+86,y+147],[pt.x,pt.y]],i?'#29343c':'#b64b3d',3);
  T(on?(p.value===0?'停止':(p.on!==action.reversed?'正轉':'反轉')+' · PWM '+p.value+'%'):'需驅動板與獨立電源',cx,y+216,12,on?'#146f62':'#667c83');
 }else if(p.type==='driver'){
  b(x+23,y+31,w-46,162,5,'#b43e4b','#7d2937');for(let i=0;i<7;i++){for(let xx of [cx-31,cx+26])b(xx,y+69+i*9,8,4,1,metal)}
  b(cx-24,y+65,48,72,4,'#242d32','#14232a');T('TB6612',cx,y+98,10,'#c4dadb');T('A 通道',cx,y+111,9,'#c4dadb');
  for(let xx of [cx-39,cx+40]){b(xx-6,y+149,13,14,1,'#dad2be');b(xx-7,y+42,14,9,1,'#beb7a1')}
  // Channel B unavailable in this instructional model; show pads.
  for(let yy of [y+141,y+165])dot(c,x+50,yy,5,'#c6b97d','#73594a');
  T('STBY · PWM · H bridge',cx,y+210,10,'#566e74');
 }else if(p.type==='supply'){
  b(cx-77,y+44,154,114,10,'#34464e','#263238');b(cx-65,y+56,130,44,5,'#172d33','#72898c');T(energized?'5.0 V':'— V',cx,y+85,22,energized?'#9ee8cc':'#597d83');
  b(cx-60,y+111,120,30,5,'#42565e');T('REGULATED DC',cx,y+130,11,'#c6d6d8');ps.forEach((pt,i)=>line(c,[[cx+(i?24:-24),y+157],[pt.x,pt.y]],i?'#303a40':'#c74638',4));T('獨立馬達／伺服供電 · 共地',cx,y+215,10)
 }else if(p.type==='oled'){
  b(cx-88,y+32,176,147,5,'#16758b','#204f62');for(let xx of [cx-80,cx+80])for(let yy of [y+41,y+170])dot(c,xx,yy,4,'#cfbd7e','#517579');
  b(cx-72,y+72,144,84,4,'#15262d','#0b1921');b(cx-65,y+79,130,70,2,on?'#071b22':'#162f39');if(on){T('TECHLAB',cx,y+110,18,'#84edff');T('I²C  0x3C',cx,y+134,11,'#abeef9')}T('SSD1306 128 × 64',cx,y+208,10);
 }
 for(let i=0;i<ps.length;i++){
   const pt=ps[i],role=t.roles[i];b(pt.x-6,pt.y-6,12,12,2,'#25323a','#6c7c80');dot(c,pt.x,pt.y,3.7,used.has(pt.id)?'#eacb73':'#a3adae','#51636a');
   if(p.type==='driver')T(role,pt.x+(i===3||i===4||i===5||i===6?9:-9),pt.y+3,9,'#ffefdb',i===3||i===4||i===5||i===6?'left':'right');
   else T(role,pt.x,pt.y+(p.type==='oled'?-10:15),9,'#344d56');
 }
}
