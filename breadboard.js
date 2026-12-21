// TechLab original Arduino pin-map and breadboard topology editor.
// This is a wiring/layout learning model, not a firmware emulator or a real electrical safety certificate.
const bbCatalog={
 led:{name:'LED',roles:['陽極 A','陰極 K'],offsets:[0,1],color:'#db4841'},
 resistor:{name:'限流電阻',roles:['端子 1','端子 2'],offsets:[0,4],color:'#cbb78b'},
 button:{name:'四腳輕觸開關',roles:['A1','B1','A2','B2'],offsets:[0,0,2,2],cross:true,color:'#405258'},
 pot:{name:'可變電阻',roles:['VCC','滑動端','GND'],offsets:[0,1,2],color:'#527d91'},
 ldr:{name:'光敏電阻',roles:['端子 1','端子 2'],offsets:[0,2],color:'#b58b43'},
 servo:{name:'伺服馬達',roles:['GND','VCC','SIGNAL'],external:true,color:'#2e587f'},
 ultrasonic:{name:'HC-SR04',roles:['VCC','TRIG','ECHO','GND'],external:true,color:'#377ba1'},
 oled:{name:'I2C OLED（5V 相容型）',roles:['GND','VCC','SCL','SDA'],external:true,color:'#244b61'},
 motor:{name:'TT 直流減速馬達',roles:['M1','M2'],external:true,color:'#d5a34b'},
 driver:{name:'TB6612FNG A 通道教學板',roles:['VM','VCC','GND','STBY','PWMA','AIN1','AIN2','AO1','AO2'],external:true,color:'#9f2634'},
 supply:{name:'獨立穩壓 5V 電源',roles:['+5V EXT','GND EXT'],external:true,color:'#46505e'}
};
const bbBoards={
 uno:{name:'Arduino Uno R3',pwm:[3,5,6,9,10,11],sda:'A4',scl:'A5'},
 leonardo:{name:'Arduino Leonardo',pwm:[3,5,6,9,10,11,13],sda:'D2',scl:'D3'}
};
const bbRows='ABCDE FGHIJ'.replace(' ','').split(''),bbColors=['#c64939','#283b4a','#178168','#305eaf','#a96831','#8053a2'];
const bbDefault=()=>({kind:'techlab-arduino',schemaVersion:1,name:'我的接線專案',board:'uno',parts:[],wires:[],next:1,split:true,control:null});
const bbClone=s=>JSON.parse(JSON.stringify(s));
const bbHole=(row,col)=>'h:'+row+':'+col,bbBoard=pin=>'b:'+pin;
const bbRail=(side,sign,col)=>'r:'+side+':'+sign+':'+col;
const bbMaxOffset=p=>p.type==='button'&&p.footprint!==4?0:Math.max(...bbCatalog[p.type].offsets);
const bbNum=(v,lo,hi)=>Number.isInteger(v)&&v>=lo&&v<=hi;
function bbPartPins(p){
 const d=bbCatalog[p.type];
 if(d.external)return d.roles.map((r,i)=>'p:'+p.id+':'+i);
 if(p.type==='button')return p.footprint===4?[bbHole('E',p.col),bbHole('F',p.col),bbHole('E',p.col+2),bbHole('F',p.col+2)]:[bbHole('E',p.col),bbHole('F',p.col)];
 return d.offsets.map((k,i)=>bbHole(p.row,p.col+k))
}
function bbPinMap(s){
 const pins=new Map(),add=(id,x,y,label,net,type)=>pins.set(id,{id,x,y,label,net,type});
 const cfg=bbBoards[s.board];if(!cfg)throw Error('不支援的板型');
 for(const p of bbHeaderPoints(s.board))if(p.active)add(bbBoard(p.id),p.x,p.y,p.id.startsWith('GND')?'GND '+p.id.at(-1):p.id==='3V3'?'3.3V':p.id+(cfg.pwm.includes(+p.id.slice(1))&&p.id.startsWith('D')?' ~':''),p.net,'board');
 const X=n=>407+(n-1)*23,Y={A:225,B:248,C:271,D:294,E:317,F:362,G:385,H:408,I:431,J:454};
 for(let col=1;col<=30;col++){
  for(const r of bbRows)add(bbHole(r,col),X(col),Y[r],r+col,'col:'+(r<='E'?'a':'b')+':'+col,'hole');
  for(const [side,sign,y] of [['top','+',163],['top','-',186],['bottom','+',493],['bottom','-',516]])add(bbRail(side,sign,col),X(col),y,(side==='top'?'上':'下')+sign+'排 '+col,'rail:'+side+':'+sign+':'+(s.split?(col<=15?1:2):1),'rail');
 }
 for(const p of s.parts){if(!bbCatalog[p.type]?.external)continue;bbCatalog[p.type].roles.forEach((r,i)=>{let [x,y]=bbExternalPoint(p,i);add('p:'+p.id+':'+i,x,y,bbCatalog[p.type].name+' '+r,'ext:'+p.id+':'+i,'external')})}
 return pins
}
function bbGraph(s){
 const pins=bbPinMap(s),parent=new Map(),net=new Map();
 const root=id=>{if(!parent.has(id))return null;let x=id;while(parent.get(x)!==x)x=parent.get(x);let a=id;while(a!==x){let b=parent.get(a);parent.set(a,x);a=b}return x};
 const union=(a,b)=>{let x=root(a),y=root(b);if(x&&y&&x!==y)parent.set(x,y)};
 for(const p of pins.values()){parent.set(p.id,p.id);if(net.has(p.net))union(p.id,net.get(p.net));else net.set(p.net,p.id)}
 for(const p of s.parts)if(p.type==='button'&&p.footprint===4){const [a,b,c,d]=bbPartPins(p);union(a,c);union(b,d)}
 for(const w of s.wires)union(w.a,w.b);
 return {pins,root}
}
function bbOccupied(s,except=null){
 const used=new Set();
 for(const p of s.parts)if(p.id!==except&&!bbCatalog[p.type].external)bbPartPins(p).forEach(id=>used.add(id));
 for(const w of s.wires){used.add(w.a);used.add(w.b)}return used
}
function bbValidPlace(s,p,strict=false){
 const d=bbCatalog[p.type];if(!d)return false;
 if(d.external)return bbNum(p.slot,0,3)&&!s.parts.some(q=>q.id!==p.id&&bbCatalog[q.type].external&&q.slot===p.slot);
 if(!bbRows.includes(p.row)||!bbNum(p.col,1,30-bbMaxOffset(p))||(d.cross&&p.row!=='E'))return false;
 let used=bbOccupied(s,p.id);if(bbPartPins(p).some(id=>used.has(id)))return false;
 // Avoid overlapping bodies on the same row (and reserve both rows for the bridge button).
 const rows=q=>bbCatalog[q.type].cross?['E','F']:[q.row],end=q=>q.col+bbMaxOffset(q);
 if(s.parts.some(q=>q.id!==p.id&&!bbCatalog[q.type].external&&rows(q).some(r=>rows(p).includes(r))&&p.col<=end(q)&&end(p)>=q.col))return false;
 if(strict){let g=bbGraph(s),roots=new Set(s.parts.flatMap(bbPartPins).concat(s.wires.flatMap(w=>[w.a,w.b])).map(g.root));if(bbPartPins(p).some(id=>roots.has(g.root(id))))return false}
 return true
}
function bbAdd(s,type,strict=false){
 const d=bbCatalog[type];if(!Object.hasOwn(bbCatalog,type)||s.parts.length>=25)throw Error('元件種類或數量超出範圍');
 const p={id:s.next++,type,col:1,row:d.cross?'E':'C',slot:0,value:type==='resistor'?330:['pot','ldr','servo','motor','ultrasonic'].includes(type)?50:0,pwm:false,on:true,pressed:false};
 if(type==='button')p.footprint=4;
 if(d.external){for(let slot=0;slot<4;slot++){p.slot=slot;if(bbValidPlace(s,p)){s.parts.push(p);return p}}}
 else for(let row of d.cross?['E']:['C','H','B','I','D','G','A','J','E','F'])for(let col=2;col<=30-Math.max(...d.offsets);col++){p.row=row;p.col=col;if(bbValidPlace(s,p,strict)){s.parts.push(p);return p}}
 throw Error('沒有足夠的空位')
}
function bbUniqueWire(s,a,b,color='#178168'){
 const m=bbPinMap(s),used=bbOccupied(s);
 // External pin is connectable despite being a terminal; breadboard component holes are occupied.
 if(a===b||!m.has(a)||!m.has(b)||used.has(a)||used.has(b))throw Error('端點已占用或無效，請使用同一孔群的其他插孔');
 if(bbGraph(s).root(a)===bbGraph(s).root(b))throw Error('兩個端點已經連通');
 if(s.wires.length>=100)throw Error('導線數量達上限');
 s.wires.push({id:s.next++,a,b,color:bbColors.includes(color)?color:bbColors[2]})
}
function bbFreeNet(s,id){
 let g=bbGraph(s),r=g.root(id),used=bbOccupied(s);
 if(!r)throw Error('找不到端子');
 if(!used.has(id))return id;
 for(const type of [g.pins.get(id)?.type,'hole','rail','board'])for(const p of g.pins.values())if(p.type===type&&g.root(p.id)===r&&!used.has(p.id)&&['hole','rail','board'].includes(p.type))return p.id;
 throw Error('此網路無可用插孔')
}
function bbJoin(s,a,b,color){let g=bbGraph(s);if(g.root(a)===g.root(b))return;bbUniqueWire(s,bbFreeNet(s,a),bbFreeNet(s,b),color)}
function bbEnsureRail(s,power){
 const p=power==='gnd'?'GND1':'5V',r=bbRail('top',power==='gnd'?'-':'+',1),g=bbGraph(s);
 if(g.root(bbBoard(p))!==g.root(r))bbJoin(s,bbBoard(p),r,power==='gnd'?bbColors[1]:bbColors[0]);return r
}
function bbAuto(s,type,pin){
 if(Object.hasOwn(bbControlTypes,type))return bbControlAuto(s,type);
 const z=bbClone(s),d=bbBoards[z.board],analog=['pot','ldr'].includes(type),pwm=['pwm','motor'].includes(type),validD=/^D(?:[2-9]|1[0-3])$/;
 const available=p=>{let g=bbGraph(z),r=g.root(bbBoard(p));return r&&!z.wires.some(w=>g.root(w.a)===r||g.root(w.b)===r)};
 const other=(excluded=[])=>{let p=Array.from({length:12},(_,i)=>'D'+(i+2)).find(p=>!excluded.includes(p)&&available(p));if(!p)throw Error('沒有更多可用數位腳位');return p};
 if(type!=='oled'&&(!(analog?/^A[0-5]$/.test(pin):validD.test(pin))||(pwm&&!d.pwm.includes(+pin.slice(1)))||!available(pin)))throw Error('請選擇未使用的相容腳位');
 const wire=(a,b,col=2)=>bbJoin(z,a,b,bbColors[col]),gnd=()=>bbEnsureRail(z,'gnd'),vcc=()=>bbEnsureRail(z,'plus'),P=p=>bbPartPins(p),B=bbBoard;
 const supply=()=>{let e=z.parts.find(q=>q.type==='supply');if(!e)e=bbAdd(z,'supply');let [v,g]=P(e);wire(g,gnd(),1);const rail=bbRail('bottom','+',1),gg=bbGraph(z);if(gg.root(rail)!==gg.root(v)){if(z.wires.some(w=>gg.root(w.a)===gg.root(rail)||gg.root(w.b)===gg.root(rail)))throw Error('下方正電源排已使用，請先清空或手動配置獨立電源');wire(v,rail,0)}return rail};
 if(type==='led'||type==='pwm'){
   const l=bbAdd(z,'led',true),r=bbAdd(z,'resistor',true);l.pwm=type==='pwm';if(l.pwm)l.value=50;r.value=330;
   const [a,k]=P(l),[r1,r2]=P(r);wire(B(pin),a);wire(k,r1,3);wire(r2,gnd(),1);
 }else if(type==='button'){const p=bbAdd(z,'button',true),[a,b]=P(p);wire(B(pin),a);wire(b,gnd(),1)}
 else if(type==='pot'){const p=bbAdd(z,'pot',true),[a,b,c]=P(p);wire(a,vcc(),0);wire(b,B(pin));wire(c,gnd(),1)}
 else if(type==='ldr'){const p=bbAdd(z,'ldr',true),r=bbAdd(z,'resistor',true);r.value=10000;const [a,b]=P(p),[c,e]=P(r);wire(a,vcc(),0);wire(b,c,3);wire(b,B(pin));wire(e,gnd(),1)}
 else if(type==='ultrasonic'){const t=other([pin]),p=bbAdd(z,'ultrasonic'),[a,b,c,e]=P(p);wire(a,vcc(),0);wire(b,B(pin));wire(c,B(t),3);wire(e,gnd(),1)}
 else if(type==='servo'){const power=supply(),p=bbAdd(z,'servo'),[a,b,c]=P(p);wire(a,gnd(),1);wire(b,power,0);wire(c,B(pin),4)}
 else if(type==='motor'){const a1=other([pin]),a2=other([pin,a1]),power=supply(),driver=bbAdd(z,'driver'),p=bbAdd(z,'motor');
   const [vm,vc,g,st,pw,i1,i2,o1,o2]=P(driver);wire(vm,power,0);wire(vc,vcc(),0);wire(g,gnd(),1);wire(st,vcc(),0);wire(pw,B(pin),3);wire(i1,B(a1));wire(i2,B(a2),4);wire(o1,P(p)[0],4);wire(o2,P(p)[1],3);
 }else if(type==='oled'){
  if(!available('SDA')||!available('SCL'))throw Error('I²C 腳位已使用');const p=bbAdd(z,'oled'),[g,v,scl,sda]=P(p);wire(g,gnd(),1);wire(v,vcc(),0);wire(scl,B('SCL'),3);wire(sda,B('SDA'));
 }else throw Error('沒有此引導範例');
 return z
}
function bbAnalyze(s){
 const g=bbGraph(s),errs=[],warn=[],actions=[],cfg=bbBoards[s.board],pinRoot=p=>g.root(bbBoard(p)),plus=pinRoot('5V'),three=pinRoot('3V3'),ground=pinRoot('GND1'),signals=new Map();
 for(let p of g.pins.values())if(p.type==='board'&&/^[DA][0-9]+$/.test(p.net)){let a=signals.get(g.root(p.id))||new Set();a.add(p.net);signals.set(g.root(p.id),a)}
 const term=s.parts.flatMap(p=>bbPartPins(p).map((id,i)=>({p,i,r:g.root(id)}))),nodes=p=>bbPartPins(p).map(g.root);
 const supplies=s.parts.filter(p=>p.type==='supply'),source=supplies[0],ext=source?nodes(source)[0]:null;
 if(supplies.length>1)errs.push('本模型僅支援一組獨立穩壓電源');
 if(plus===ground||three===ground||plus===three)errs.push('電源與接地／不同電壓直接相連：短路風險');
 if(source&&(nodes(source)[1]!==ground||[plus,three,ground].includes(ext)||signals.has(ext)))errs.push('獨立電源須與 Arduino 共地，正極不可接板上電源、GND 或 GPIO');
 for(let [r,ss] of signals){if(ss.size>1)errs.push('腳位衝突：'+[...ss].join('、')+' 在同一網路');if([plus,three,ground,ext].includes(r))errs.push('GPIO 直接連到電源或接地：'+[...ss].join('、'))}
 const sig=(r,kind='digital')=>[...(signals.get(r)||[])].find(p=>kind==='analog'?/^A[0-5]$/.test(p):/^D(?:[2-9]|1[0-3])$/.test(p));
 const pw=p=>p&&cfg.pwm.includes(+p.slice(1)),res=s.parts.filter(p=>p.type==='resistor'),usedR=new Set(),usedDriver=new Set(),usedSupply=new Set();
 const count=r=>term.filter(t=>t.r===r).length,isolated=r=>![plus,three,ground,ext].includes(r)&&!signals.has(r);
 const other=(r,v)=>{let [x,y]=nodes(r);return x===v?y:y===v?x:null};
 for(const p of s.parts){
  const n=nodes(p),d=bbCatalog[p.type],same=p.type==='button'?n[0]===n[1]:p.type==='driver'?n.filter((v,i)=>i!==3).length!==new Set(n.filter((v,i)=>i!==3)).size||(n[3]!==n[1]&&n.filter((v,i)=>i!==3).includes(n[3])):n.length!==new Set(n).size;
  if(same)errs.push(d.name+' #'+p.id+' 有不應相連的端子在同一網路');
  if(p.type==='led'){
    let match;
    for(const r of res.filter(q=>[220,330,470,680,1000].includes(q.value))){
      let k=other(r,n[1]),a=other(r,n[0]),pin=sig(n[0]);const pure=r0=>count(r0)===2&&isolated(r0);
      if(k===ground&&pin&&pure(n[1]))match={pin,resistor:r.id};
      else if(a&&n[1]===ground&&sig(a)&&pure(n[0]))match={pin:sig(a),resistor:r.id};
    }
    if(!match)errs.push('LED #'+p.id+'：需要正確極性、220–1000 Ω 限流及完整 GPIO 回路');
    else if(p.pwm&&!pw(match.pin))errs.push('LED #'+p.id+' 需要 PWM 腳位');
    else {actions.push({id:p.id,type:'led',...match,pwm:p.pwm,pins:[match.pin]});usedR.add(match.resistor)}
  }else if(p.type==='button'){
   let pin=n[0]===ground?sig(n[1]):n[1]===ground?sig(n[0]):null;
   if(pin)actions.push({id:p.id,type:'button',pin,pins:[pin]});else errs.push('按鈕 #'+p.id+'：請跨中央溝槽，完成 INPUT_PULLUP 信號與 GND');
  }else if(p.type==='pot'){
   const pin=sig(n[1],'analog');if(n[0]===plus&&n[2]===ground&&pin)actions.push({id:p.id,type:'pot',pin,pins:[pin]});else errs.push('可變電阻 #'+p.id+'：需 5V、GND 與類比輸入');
  }else if(p.type==='ldr'){
   let match;for(const r of res.filter(q=>q.value===10000)){
    for(let i=0;i<2;i++){let j=1-i,pin=sig(n[j],'analog');if(n[i]===plus&&pin&&other(r,n[j])===ground&&count(n[j])===2)match={pin,resistor:r.id}}
   }
   if(match){usedR.add(match.resistor);actions.push({id:p.id,type:'ldr',...match,pins:[match.pin]})}else errs.push('光敏電阻 #'+p.id+'：請與 10 kΩ 電阻組成 5V—光敏—類比輸入—10kΩ—GND 分壓');
  }else if(p.type==='ultrasonic'){
   let trig=sig(n[1]),echo=sig(n[2]);if(n[0]===plus&&n[3]===ground&&trig&&echo&&trig!==echo)actions.push({id:p.id,type:'ultrasonic',pin:trig,echo,pins:[trig,echo]});else errs.push('HC-SR04 #'+p.id+'：確認 5V、TRIG、ECHO（不同 GPIO）、GND');
  }else if(p.type==='servo'){
   let pin=sig(n[2]);if(source&&n[0]===ground&&n[1]===ext&&pin){actions.push({id:p.id,type:'servo',pin,pins:[pin]});usedSupply.add(source.id)}else errs.push('伺服馬達 #'+p.id+'：需獨立適當的 5V 電源、共地及訊號腳位');
  }else if(p.type==='motor'){
   let match;for(const driver of s.parts.filter(q=>q.type==='driver')){
    const [vm,vc,gnd,st,pwm,i1,i2,o1,o2]=nodes(driver),pin=sig(pwm),in1=sig(i1),in2=sig(i2);
    if(source&&vm===ext&&vc===plus&&gnd===ground&&st===plus&&pw(pin)&&in1&&in2&&new Set([pin,in1,in2]).size===3&&((n[0]===o1&&n[1]===o2)||(n[1]===o1&&n[0]===o2))&&isolated(o1)&&isolated(o2)&&count(o1)===2&&count(o2)===2)match={driver:driver.id,pin,in1,in2,reversed:n[0]===o2,pins:[pin,in1,in2]};
   }
   if(match){usedDriver.add(match.driver);usedSupply.add(source.id);actions.push({id:p.id,type:'motor',...match})}else errs.push('TT 馬達 #'+p.id+'：必須經驅動板 A01/A02 接線；VM 接獨立電源、VCC 與 STBY 接 Arduino 5V、共地、PWM 與兩方向控制');
  }else if(p.type==='oled'){
    if(n[0]===ground&&n[1]===plus&&n[2]===pinRoot(cfg.scl)&&n[3]===pinRoot(cfg.sda))actions.push({id:p.id,type:'oled',pin:cfg.sda,pins:[cfg.sda,cfg.scl]});else errs.push('OLED #'+p.id+'：確認 5V 相容模組、GND、SCL、SDA（板型對應）');
  }
 }
 for(const r of res)if(!usedR.has(r.id))warn.push('電阻 #'+r.id+' 未納入受支援回路');
 for(const p of s.parts){if(p.type==='driver'&&!usedDriver.has(p.id))warn.push('驅動板 #'+p.id+' 尚未建立有效馬達輸出');if(p.type==='supply'&&!usedSupply.has(p.id))warn.push('獨立電源 #'+p.id+' 尚未供應支援負載')}
 const use=new Set();for(const a of actions){for(const pin of a.pins||[]){if(use.has(pin))errs.push('同一腳位分配給多個功能：'+pin);use.add(pin)}}
 const rids=actions.filter(a=>a.resistor).map(a=>a.resistor);if(new Set(rids).size!==rids.length)errs.push('多個元件共用一個電阻，本模型不支援');
 // Do not allow other components or supply terminals to silently share a signal node.
 const owners=new Map();for(const a of actions){const p=s.parts.find(p=>p.id===a.id);for(const pin of a.pins||[]){const r=pinRoot(pin),okIds=new Set([p.id,a.resistor,a.driver].filter(Boolean));if(term.some(t=>t.r===r&&!okIds.has(t.p.id)))errs.push(pin+' 連到不屬於該功能的元件端子')}}
 if(actions.some(a=>a.type==='servo')&&actions.some(a=>(a.type==='motor'||a.type==='led'&&a.pwm)&&['D9','D10'].includes(a.pin)))errs.push('此範例避免 Servo 函式庫與 D9/D10 PWM 計時器衝突，請改用其他 PWM 腳位');
 if(!s.parts.length)warn.push('請新增元件或選擇引導配置');
 if(!actions.length&&s.parts.length)warn.push('目前沒有可執行的受支援回路');
 return {g,errors:[...new Set(errs)],warnings:[...new Set(warn)],actions,ready:!errs.length&&!warn.length&&actions.length>0}
}
function bbLdrValue(p){return Math.round(1023*10000/(10000+100000*Math.pow(.025,p.value/100)))}
// Small, deterministic input-output programs; not an AVR firmware emulator.
const bbControlTypes={
 'button-led':{input:'button',output:'led',label:'按鈕控制 LED'},
 'ldr-led':{input:'ldr',output:'led',label:'光控夜燈（暗時亮）',threshold:500,min:0,max:1023,unit:'ADC'},
 'pot-servo':{input:'pot',output:'servo',label:'旋鈕控制伺服角度'},
 'ultrasonic-led':{input:'ultrasonic',output:'led',label:'距離警示燈（靠近時亮）',threshold:30,min:2,max:400,unit:'cm'}
};
function bbControlOptions(s,a){
 const list=[];if(!a.ready)return list;
 for(const [kind,cfg] of Object.entries(bbControlTypes))for(const source of a.actions.filter(ac=>ac.type===cfg.input))for(const target of a.actions.filter(ac=>ac.type===cfg.output))list.push({key:kind+':'+source.id+':'+target.id,kind,cfg,source,target});
 return list
}
function bbControlCurrent(s,a){if(!s.control)return null;return bbControlOptions(s,a).find(o=>o.kind===s.control.kind&&o.source.id===s.control.source&&o.target.id===s.control.target)||null}
function bbApplyControl(s,a){
 const o=bbControlCurrent(s,a);if(!o)return;const i=s.parts.find(p=>p.id===o.source.id),p=s.parts.find(p=>p.id===o.target.id),t=s.control.threshold;
 if(o.kind==='pot-servo'){p.value=i.value;return}
 const on=o.kind==='button-led'?i.pressed:o.kind==='ldr-led'?bbLdrValue(i)<t:Math.round(2+i.value*3.98)<t;
 p.on=on;if(p.pwm)p.value=on?100:0
}
function bbControlAuto(s,kind){
 const cfg=bbControlTypes[kind];if(!cfg)throw Error('沒有此控制活動');let z=bbClone(s);
 const pin=(type)=>{const g=bbGraph(z),ids=['pot','ldr'].includes(type)?['A0','A1','A2','A3','A4','A5']:['D8','D7','D6','D5','D4','D3','D2','D9','D10','D11','D12','D13'];const p=ids.find(id=>!z.wires.some(w=>g.root(w.a)===g.root(bbBoard(id))||g.root(w.b)===g.root(bbBoard(id))));if(!p)throw Error('沒有足夠可用腳位');return p};
 let next=z.next;z=bbAuto(z,cfg.input,pin(cfg.input));const source=z.parts.find(p=>p.id>=next&&p.type===cfg.input).id;
 next=z.next;z=bbAuto(z,cfg.output,pin(cfg.output));const target=z.parts.find(p=>p.id>=next&&p.type===cfg.output).id;
 z.control={kind,source,target,threshold:cfg.threshold??0};return z
}

function bbValidateProject(s){
 if(!s||s.kind!=='techlab-arduino'||s.schemaVersion!==1||!Object.hasOwn(bbBoards,s.board)||typeof s.name!=='string'||s.name.length>60||typeof s.split!=='boolean'||!Array.isArray(s.parts)||!Array.isArray(s.wires)||s.parts.length>25||s.wires.length>100)throw Error('專案格式不相容');
 const ids=new Set();for(const p of s.parts){if(!p||!bbNum(p.id,1,1000000)||ids.has(p.id)||!Object.hasOwn(bbCatalog,p.type)||!bbValidPlace({...s,wires:[]},p))throw Error('元件位置重疊或不正確');ids.add(p.id);if(p.type==='resistor'&&![220,330,470,680,1000,10000].includes(p.value))throw Error('不支援的電阻');if(!['pwm','on','pressed'].every(k=>typeof p[k]==='boolean')||p.type!=='resistor'&&!bbNum(p.value,0,100))throw Error('電位器數值無效')}
 const m=bbPinMap(s),used=bbOccupied({...s,wires:[]});for(const w of s.wires){if(!w||!bbNum(w.id,1,1000000)||ids.has(w.id)||w.a===w.b||!m.has(w.a)||!m.has(w.b)||used.has(w.a)||used.has(w.b)||!bbColors.includes(w.color))throw Error('導線端點或占用資料無效');ids.add(w.id);used.add(w.a);used.add(w.b)}
 if(s.control!=null){const c=s.control,cfg=bbControlTypes[c.kind];if(!Object.hasOwn(bbControlTypes,c.kind)||!s.parts.some(p=>p.id===c.source&&p.type===cfg.input)||!s.parts.some(p=>p.id===c.target&&p.type===cfg.output)||!bbNum(c.threshold,cfg.min??0,cfg.max??0))throw Error('控制規則資料無效')}else s.control=null;
 s.next=Math.max(0,...ids)+1;return s
}
function bbCode(s,result){
 if(!result.ready)return '// 完成接線及安全檢核後，產生對應程式範本。';
 const pin=p=>p[0]==='D'?p.slice(1):p;let setup=[],loop=[],head=[],globals=[],control=bbControlCurrent(s,result);
 for(let a of result.actions){const p=s.parts.find(p=>p.id===a.id),x=pin(a.pin),id=a.id;
  if(a.type==='led'){setup.push('  pinMode('+x+', OUTPUT);');if(control?.target.id!==a.id)loop.push(a.pwm?'  analogWrite('+x+', '+Math.round(p.value/100*255)+');':'  digitalWrite('+x+', '+(p.on?'HIGH':'LOW')+');')}
  if(a.type==='button'){setup.push('  pinMode('+x+', INPUT_PULLUP);');loop.push('  Serial.println(digitalRead('+x+')); // LOW = pressed')}
  if(['pot','ldr'].includes(a.type))loop.push('  Serial.println(analogRead('+x+'));');
  if(a.type==='servo'){head.push('#include <Servo.h>');globals.push('Servo servo'+id+';');setup.push('  servo'+id+'.attach('+x+');');if(control?.target.id!==a.id)loop.push('  servo'+id+'.write('+Math.round(p.value*1.8)+');')}
  if(a.type==='ultrasonic'){const e=pin(a.echo);setup.push('  pinMode('+x+', OUTPUT);','  pinMode('+e+', INPUT);');loop.push('  digitalWrite('+x+', LOW);','  delayMicroseconds(2);','  digitalWrite('+x+', HIGH);','  delayMicroseconds(10);','  digitalWrite('+x+', LOW);','  unsigned long echo'+id+' = pulseIn('+e+', HIGH, 30000UL);','  if (echo'+id+') Serial.println(echo'+id+' / 58.0);');}
  if(a.type==='motor'){let i=pin(a.in1),j=pin(a.in2);setup.push('  pinMode('+x+', OUTPUT);','  pinMode('+i+', OUTPUT);','  pinMode('+j+', OUTPUT);','  analogWrite('+x+', 0);');loop.push('  analogWrite('+x+', 0);','  digitalWrite('+i+', '+(p.on?'HIGH':'LOW')+');','  digitalWrite('+j+', '+(p.on?'LOW':'HIGH')+');','  analogWrite('+x+', '+Math.round(p.value/100*255)+');');}
  if(a.type==='oled'){head.push('#include <Wire.h>','#include <Adafruit_GFX.h>','#include <Adafruit_SSD1306.h>');globals.push('Adafruit_SSD1306 display'+id+'(128, 64, &Wire, -1);');setup.push('  if (!display'+id+'.begin(SSD1306_SWITCHCAPVCC, 0x3C)) while (true) {}','  display'+id+'.clearDisplay();','  display'+id+'.setTextSize(1);','  display'+id+'.setTextColor(SSD1306_WHITE);','  display'+id+'.setCursor(0, 0);','  display'+id+'.println("TECHLAB");','  display'+id+'.display();');}
 }
 if(control){const src=pin(control.source.pin),dst=pin(control.target.pin),t=s.control.threshold,p=s.parts.find(p=>p.id===control.target.id),id=control.source.id;
  if(control.kind==='pot-servo')loop.push('  servo'+control.target.id+'.write(map(analogRead('+src+'), 0, 1023, 0, 180));');
  else{const expr=control.kind==='button-led'?'digitalRead('+src+') == LOW':control.kind==='ldr-led'?'analogRead('+src+') < '+t:'echo'+id+' > 0 && echo'+id+' / 58.0 < '+t;loop.push(p.pwm?'  analogWrite('+dst+', ('+expr+') ? 255 : 0);':'  digitalWrite('+dst+', ('+expr+') ? HIGH : LOW);')}
 }
 return '// TechLab '+bbBoards[s.board].name+' 教學範本（老師核對實物與電源後使用）\n// Servo/OLED 需相應函式庫；OLED 範本假設 SSD1306 128x64、0x3C。\n'+[...new Set(head)].join('\n')+'\n'+globals.join('\n')+'\nvoid setup() {\n  Serial.begin(9600);\n'+setup.join('\n')+'\n}\n\nvoid loop() {\n'+loop.join('\n')+'\n  delay(100);\n}\n'
}
function bbDraw(c,W,H,s,selected,pending,hover,energized,a,pan,scale,time=0){
 c.clearRect(0,0,W,H);c.fillStyle='#ecf3f4';c.fillRect(0,0,W,H);
 c.save();c.translate(W/2+pan.x,H/2+pan.y);c.scale(scale,scale);c.translate(-bbWorld.w/2,-bbViewHeight(s)/2);
 gridBg(c,bbWorld.w,bbViewHeight(s),24,'#7f9ca51c');const m=a.g.pins,point=id=>m.get(id);
 const label=(str,x,y,color='#29485d',size=12,align='center',weight='600')=>textC(c,str,x,y,color,size,align,weight);
 const drawBox=(x,y,w,h,r,fill,stroke='#3f5963')=>hwRound(c,x,y,w,h,r,fill,stroke,1);
 bbDrawPCB(c,s,energized);
 // Breadboard with a split central groove and optionally divided supply rails.
 drawBox(381,134,722,407,14,'#fcfbf6','#bac6c8');
 drawBox(390,337,704,13,6,'#cbd4d2','#dfe4e1');
 label('中央溝（不相通）',742,347,'#6f8489',11);
 for(let n=1;n<=30;n++){const x=407+(n-1)*23;label(String(n),x,212,'#607680',10);label(String(n),x,478,'#607680',10)}
 for(const [i,r] of bbRows.entries()){const y=i<5?225+i*23:362+(i-5)*23;label(r,392,y+4,'#536b76',10);label(r,1090,y+4,'#536b76',10)}
 for(const y of [155,485]){label('+',392,y+6,'#bd453e',13);label('−',392,y+29,'#496da2',13);for(const [yy,col] of [[y,'#dc8880'],[y+23,'#788fae']]){c.lineWidth=2;c.strokeStyle=col;c.beginPath();c.moveTo(407,yy);c.lineTo(s.split?733:1074,yy);if(s.split){c.moveTo(748,yy);c.lineTo(1074,yy)}c.stroke()}}
 label(s.split?'電源排中間分段':'電源排整段連通',742,128,'#64767a',11);
 const used=bbOccupied(s),focus=pending||hover,net=focus&&a.g.root(focus);
 for(const p of m.values()){
   const same=net&&a.g.root(p.id)===net;
   if(p.type==='hole'||p.type==='rail'){dot(c,p.x,p.y,same?6.7:4.1,same?'#eabc66':used.has(p.id)?'#5d686c':'#bec6c4','#909f9e');dot(c,p.x,p.y,2,used.has(p.id)?'#484f51':'#788785')}
   else if(p.type==='board'){drawBox(p.x-5,p.y-5,10,10,1.5,same?'#eabc66':used.has(p.id)?'#e1b56a':'#3b4c51','#171f23');drawBox(p.x-2.3,p.y-2.3,4.6,4.6,.4,'#a1abaa');label(bbHeaderPoints(s.board).find(q=>bbBoard(q.id)===p.id)?.label||p.label,p.x+(p.x>100?-15:15),p.y+4,'#e8f6f6',10,p.x>100?'right':'left')}
 }
 for(const p of s.parts){
  const d=bbCatalog[p.type],ps=bbPartPins(p).map(point);if(ps.some(x=>!x))continue;const x=ps.reduce((v,o)=>v+o.x,0)/ps.length,y=Math.min(...ps.map(o=>o.y)),on=energized&&a.actions.some(o=>o.id===p.id&&o.type==='led')&&(p.pwm?p.value>0:p.on);
  if(d.external){bbDrawModule(c,p,ps,energized,a,time,selected,used);
  }else{
   if(p.type==='led'){
    line(c,[[ps[0].x,y],[x-7,y-22]],'#84969b',3);line(c,[[ps[1].x,y],[x+7,y-22]],'#84969b',3);
    if(on){c.save();c.globalAlpha=p.pwm?.25+.75*p.value/100:1;c.shadowColor='#ff5536';c.shadowBlur=p.pwm?5+14*p.value/100:16;dot(c,x,y-23,13,'#ff6a3b');c.restore()}
    const lamp=c.createLinearGradient(x-9,y-34,x+10,y-16);const lum=on?(p.pwm?p.value/100:1):0;lamp.addColorStop(0,'rgb('+Math.round(207+48*lum)+','+Math.round(128+49*lum)+','+Math.round(112+26*lum)+')');lamp.addColorStop(.48,'rgb('+Math.round(178+77*lum)+','+Math.round(52+39*lum)+','+Math.round(49+10*lum)+')');lamp.addColorStop(1,'#902d2e');drawBox(x-10,y-39,20,25,10,lamp,'#863b32');drawBox(x-12,y-18,24,5,2,on?'#ff6951':'#b2433e');label('+',ps[0].x-5,y-7,'#af4d44',10);label('−',ps[1].x+6,y-7,'#516e7a',10);
   }else if(p.type==='resistor'){
    line(c,[[ps[0].x,y],[ps[0].x+13,y-13],[ps[1].x-13,y-13],[ps[1].x,y]],'#849598',3);drawBox(x-26,y-21,52,16,7,'#d9c297','#a28866');const bands={220:['#c74740','#c74740','#835334'],330:['#e28a2c','#e28a2c','#835334'],470:['#e6c344','#8a58b0','#835334'],680:['#3f6db6','#888','#835334'],1000:['#835334','#222','#c74740'],10000:['#835334','#222','#e28a2c']}[p.value]||[];for(const [i,col] of [...bands,'#bc9a51'].entries())drawBox(x-17+i*11,y-21,4,16,1,col,col)
   }else if(p.type==='button'){const x0=Math.min(...ps.map(t=>t.x)),x1=Math.max(...ps.map(t=>t.x));for(const pt of ps)line(c,[[pt.x,pt.y],[pt.x,y+21]],'#a1a9aa',3);drawBox(x0-9,y+1,x1-x0+18,42,5,'#39494d','#697f86');for(let xx of [x0,x1]){dot(c,xx,y+9,3,'#bfc8c7');dot(c,xx,y+35,3,'#bfc8c7')}dot(c,x,y+22,p.pressed?11:14,p.pressed?'#63766f':'#1e2a2f','#a9b9b9');}
   else if(p.type==='pot'){ps.forEach(pt=>line(c,[[pt.x,pt.y],[pt.x,y-21]],'#809295',3));drawBox(x-20,y-41,40,28,5,'#4f83a2');dot(c,x,y-29,12,'#d4d8d5','#7c8e8e');let r=(p.value/100)*Math.PI*1.5-Math.PI*.75;line(c,[[x,y-29],[x+Math.sin(r)*9,y-29-Math.cos(r)*9]],'#30464d',2)}
   else {line(c,[[ps[0].x,y],[x-8,y-17]],'#89989b',2);line(c,[[ps[1].x,y],[x+8,y-17]],'#89989b',2);dot(c,x,y-22,14,'#dbb87e','#9a713a');c.strokeStyle='#8b4634';c.lineWidth=1.8;c.beginPath();for(let i=0;i<7;i++){const xx=x-9+i*3,top=y-30,bottom=y-14;if(i===0)c.moveTo(xx,top);else c.lineTo(xx,i%2?bottom:top);c.lineTo(xx,i%2?top:bottom)}c.stroke();if(energized&&a.actions.some(ac=>ac.id===p.id)&&p.value>12){c.save();c.globalAlpha=p.value/150;for(let i=0;i<3;i++)line(c,[[x-30+i*10,y-58],[x-19+i*10,y-42]],'#eeb842',2);c.restore()}}
   label('#'+p.id+' '+(p.type==='resistor'?p.value+'Ω':d.name.split('（')[0]),x,y-(p.type==='button'?17:44),'#315360',10);
   if(energized&&a.actions.some(v=>v.id===p.id)){let msg=p.type==='pot'?'ADC '+Math.round(p.value*10.23):p.type==='ldr'?'ADC '+bbLdrValue(p):p.type==='button'?(p.pressed?'LOW':'HIGH'):p.type==='led'&&p.pwm?'PWM '+p.value+'%':'';if(msg){const yy=y+(p.type==='button'?66:18);c.fillStyle='#e5f5ed';c.fillRect(x-30,yy-11,60,15);label(msg,x,yy,'#16705c',10)}}
   if(p.id===selected){c.strokeStyle='#238572';c.lineWidth=2;c.setLineDash([4,3]);c.strokeRect(Math.min(...ps.map(p=>p.x))-17,y-48,Math.max(...ps.map(p=>p.x))-Math.min(...ps.map(p=>p.x))+34,d.cross?108:55);c.setLineDash([])}
  }
 }
 // Keep every wire and both endpoints visible, including external module connectors.
 for(const wire of s.wires){const p=point(wire.a),q=point(wire.b);if(!p||!q)continue;c.save();const active=net&&(a.g.root(wire.a)===net||a.g.root(wire.b)===net);c.globalAlpha=net&&!active?.28:.9;let k=Math.max(22,Math.min(130,Math.abs(p.x-q.x)*.25)),dir=q.x>p.x?1:-1;c.beginPath();c.moveTo(p.x,p.y);
  if(p.type==='external'&&q.type==='external'){let ay=p.y,by=q.y;const lane=Math.min(bbWorld.h-12,Math.max(ay,by)+30+(wire.id%4)*7);c.bezierCurveTo(p.x,lane,q.x,lane,q.x,q.y)}
  else if(p.type==='external'||q.type==='external'){const st=p.type==='external'?p:q,en=p.type==='external'?q:p;c.beginPath();c.moveTo(st.x,st.y);c.bezierCurveTo(st.x,st.y-60,en.x,en.y+75,en.x,en.y)}
  else c.bezierCurveTo(p.x+dir*k,p.y,q.x-dir*k,q.y,q.x,q.y);
  c.strokeStyle='#273a4460';c.lineWidth=active?6:4.2;c.stroke();c.strokeStyle=wire.color;c.lineWidth=active?4.4:2.8;c.stroke();dot(c,p.x,p.y,3.5,wire.color,'#293e4160');dot(c,q.x,q.y,3.5,wire.color,'#293e4160');c.restore()}
 if(focus&&m.has(focus)){const p=m.get(focus);c.strokeStyle='#e29b2c';c.lineWidth=2;c.beginPath();c.arc(p.x,p.y,10,0,TAU);c.stroke()}
 c.restore();
}
function mountBreadboard(root){
 let s=get('arduino-project-v1',null);try{s=bbValidateProject(s)}catch{s=bbAuto(bbDefault(),'led','D8')}
 let selected=s.parts[0]?.id??null,pending=null,hover=null,energized=false,zoom=1,pan={x:0,y:0},drag=null,viewScale=1,frame=0,lastTime=0,rt={time:0,phase:{},servo:{}};
 const q=sel=>root.querySelector(sel),qa=sel=>[...root.querySelectorAll(sel)];
 root.innerHTML='<div class="tl-studio bb-studio"><div class="tl-side"><section class="card panel"><h3>電路配置</h3><label class="tl-field">專案名稱<input id="bbName" maxlength="60"></label><label class="tl-field">Arduino 板型<select id="bbBoard"><option value="uno">Uno R3</option><option value="leonardo">Leonardo</option></select></label><label class="checkbox-row"><input id="bbSplit" type="checkbox">電源排中間分段</label><p class="small muted">使用 30 欄教學麵包板；請核對實物電源排是否相通。</p><label class="tl-field">新增元件<select id="bbType">'+Object.entries(bbCatalog).map(([k,v])=>'<option value="'+k+'">'+v.name+'</option>').join('')+'</select></label><button class="btn" id="bbAdd">＋ 放置元件</button><h3>引導配置</h3><label class="tl-field">選擇回路<select id="bbTemplate"><option value="led">LED 串聯限流電阻</option><option value="pwm">PWM LED 調光</option><option value="button">按鈕 INPUT_PULLUP</option><option value="pot">可變電阻類比輸入</option><option value="ldr">光敏電阻：環境亮度</option><option value="ultrasonic">HC-SR04：超音波測距</option><option value="servo">SG90：伺服角度</option><option value="motor">TT 馬達：驅動與正反轉</option><option value="oled">OLED：I²C 顯示</option><optgroup label="輸入與輸出控制活動"><option value="button-led">按鈕控制 LED</option><option value="ldr-led">光控夜燈</option><option value="pot-servo">旋鈕控制伺服角度</option><option value="ultrasonic-led">距離警示燈</option></optgroup></select></label><label class="tl-field">建議腳位<select id="bbSignal"></select></label><button id="bbAuto" class="btn secondary">加入建議回路</button> <button id="bbLoad" class="btn secondary smallbtn">載入完整範例</button><p class="small muted">載入範例會取代目前工作區；可觀察每條導線或移除後自行接線。</p></section><section class="card panel"><h3>元件與端子</h3><div id="bbParts"></div><div id="bbInspect"></div></section></div><div class="tl-main"><section class="card panel"><div class="tl-toolbar"><div class="tl-segments"><button class="active" id="bbPower">電源：關閉</button><button id="bbClearPending">取消選線</button></div><label class="tl-field tl-inline">導線顏色<select id="bbColor">'+bbColors.map((c,i)=>'<option value="'+c+'">'+['紅','黑','綠','藍','橙','紫'][i]+'</option>').join('')+'</select></label><div class="actions"><button class="btn secondary smallbtn" id="bbMinus">−</button><button class="btn secondary smallbtn" id="bbPlus">＋</button><button class="btn secondary smallbtn" id="bbHome">重設視角</button><button class="btn secondary smallbtn" id="bbFocus">放大工作區</button></div></div><div class="bb-canvas-wrap"><canvas id="bbCanvas" aria-label="Arduino 與麵包板接線工作區"></canvas></div><p class="small muted">點選兩個未被占用的孔／端子接線；斷電後拖曳元件吸附孔位（原導線留在原孔位）；通電時可直接按畫面中的輕觸開關；拖曳空白處平移、滾輪縮放。點選孔位時，同網路會高亮。板上灰色標記的腳位僅供辨識。</p><div id="bbHint" class="info" role="status">選擇第一個端點。</div><div id="bbChecks"></div></section><section class="card panel bb-runtime"><h3>元件操作與即時讀值</h3><div id="bbControlPanel"></div><div id="bbRunPanel"></div></section><section class="card panel"><h3>導線與接線清單</h3><div id="bbWires" class="bb-wire-list"></div><div class="actions"><button id="bbSave" class="btn secondary smallbtn">儲存專案</button><button id="bbJSON" class="btn secondary smallbtn">下載 JSON</button><label class="btn secondary smallbtn tl-file">匯入 JSON<input id="bbImport" type="file" accept=".json,application/json"></label><button id="bbPNG" class="btn secondary smallbtn">下載接線圖 PNG</button><button id="bbCSV" class="btn secondary smallbtn">接線表 CSV</button><button id="bbReset" class="btn secondary smallbtn">清空工作區</button></div></section><section class="card panel"><h3>Arduino 程式範本</h3><p class="small muted">依已檢核回路產生範本，不執行或燒錄韌體。Servo／OLED 程式須安裝對應函式庫，並由教師核對實物。</p><textarea id="bbCode" readonly rows="8" class="bb-code"></textarea><button id="bbCodeOut" class="btn secondary smallbtn">下載 .ino</button></section></div></div>';
 const cv=q('#bbCanvas');let a=bbAnalyze(s);
 function hint(msg,bad=false){const el=q('#bbHint');el.textContent=msg;el.classList.toggle('tl-error',bad)}
 function draw(){if(energized)bbApplyControl(s,a);const ctx=canvasCtx(cv);if(!ctx)return;const {c,w,h}=ctx;viewScale=Math.min(w/bbWorld.w,h/bbViewHeight(s))*zoom;bbDraw(c,w,h,s,selected,pending,hover,energized,a,pan,viewScale,rt)}
 function tick(now){frame=0;if(!energized)return;if(now-lastTime<30){frame=requestAnimationFrame(tick);return}const dt=Math.min(.06,Math.max(0,(now-lastTime)/1000));lastTime=now;rt.time=now;for(const ac of a.actions){const p=s.parts.find(v=>v.id===ac.id);if(ac.type==='motor')rt.phase[p.id]=((rt.phase[p.id]||0)+dt*(p.on?1:-1)*(ac.reversed?-1:1)*p.value*.11)%(Math.PI*2);if(ac.type==='servo'){const current=rt.servo[p.id]??90,target=p.value*1.8;rt.servo[p.id]=current+clamp(target-current,-dt*360,dt*360)}}draw();frame=requestAnimationFrame(tick)}
 function animate(){const moving=energized&&a.actions.some(v=>['motor','servo','ultrasonic'].includes(v.type));if(moving&&!frame){lastTime=performance.now();frame=requestAnimationFrame(tick)}else if(!moving&&frame){cancelAnimationFrame(frame);frame=0}}
 function pinChoices(){
  const type=q('#bbTemplate').value,cfg=bbBoards[s.board],old=q('#bbSignal').value,combo=Object.hasOwn(bbControlTypes,type);
  let pins=combo?[]:['pot','ldr'].includes(type)?Array.from({length:6},(_,i)=>'A'+i):['pwm','motor'].includes(type)?cfg.pwm.map(i=>'D'+i):type==='oled'?['SDA']:Array.from({length:12},(_,i)=>'D'+(i+2));
  pins=pins.filter(pin=>{let r=a.g.root(bbBoard(pin));return !s.wires.some(w=>a.g.root(w.a)===r||a.g.root(w.b)===r)});
  q('#bbSignal').innerHTML=pins.map(p=>'<option value="'+p+'">'+p+(cfg.pwm.includes(+p.slice(1))&&p.startsWith('D')?' ~':'')+'</option>').join('');
  if(pins.includes(old))q('#bbSignal').value=old;else if(pins.includes('D8'))q('#bbSignal').value='D8';
  q('#bbAuto').disabled=!combo&&!pins.length;q('#bbSignal').disabled=type==='oled'||combo;
 }
 function inspection(){
  q('#bbParts').innerHTML=s.parts.length?s.parts.map(p=>'<div class="tl-list-item"><button class="btn secondary smallbtn '+(selected===p.id?'active':'')+'" data-bbselect="'+p.id+'">#'+p.id+' '+bbCatalog[p.type].name+'</button><button data-bbdelete="'+p.id+'" class="btn secondary smallbtn">移除</button></div>').join(''):'<p class="small muted">尚無元件</p>';
  qa('[data-bbselect]').forEach(b=>b.onclick=()=>{selected=+b.dataset.bbselect;inspection();draw()});qa('[data-bbdelete]').forEach(b=>b.onclick=()=>{let id=+b.dataset.bbdelete,p=s.parts.find(p=>p.id===id);if(bbCatalog[p.type].external)s.wires=s.wires.filter(w=>!w.a.startsWith('p:'+id+':')&&!w.b.startsWith('p:'+id+':'));s.parts=s.parts.filter(p=>p.id!==id);if(s.control?.source===id||s.control?.target===id)s.control=null;if(selected===id)selected=null;refresh()});
  let p=s.parts.find(p=>p.id===selected),el=q('#bbInspect');if(!p){el.innerHTML='';return}
  const d=bbCatalog[p.type],ports=bbPartPins(p),note={button:p.footprint===4?'同一側兩腳相通；按下時兩側相通。':'舊版兩端按鈕模型。',motor:'不可直接接 Arduino GPIO 或 5V 排針；需驅動板及適當獨立電源。',driver:'教學板只提供 A 通道；VM 供馬達、VCC 供邏輯，STBY 接 VCC。',servo:'採用獨立 5V 穩壓電源及共地。',oled:'僅限 5V 相容 SSD1306 模組；實物順序與地址可能不同。',supply:'限流穩壓電源示意，正極與 Arduino 5V 分開。'}[p.type]||'';
  el.innerHTML='<div class="tl-inspect"><strong>'+d.name+'</strong>'+ports.map((id,i)=>'<div class="small muted">'+d.roles[i]+'：'+esc(a.g.pins.get(id)?.label||'')+'</div>').join('')+(note?'<p class="small muted">'+note+'</p>':'')+(p.type==='resistor'?'<label class="tl-field">阻值（Ω）<select id="bbRes">'+[220,330,470,680,1000,10000].map(v=>'<option value="'+v+'" '+(v===p.value?'selected':'')+'>'+v+' Ω</option>').join('')+'</select></label>':p.type==='led'?'<label class="checkbox-row"><input id="bbPwm" type="checkbox" '+(p.pwm?'checked':'')+'>PWM 模式</label>':'')+'</div>';
  if(q('#bbRes'))q('#bbRes').onchange=e=>{p.value=+e.target.value;refresh()};if(q('#bbPwm'))q('#bbPwm').onchange=e=>{p.pwm=e.target.checked;if(p.pwm&&p.value===0)p.value=50;refresh()};

 }
 function valueText(p,action){
  if(!energized)return '等待通電';
  if(p.type==='led')return p.pwm?'PWM '+p.value+'% · '+(p.value?'發光':'熄滅'):(p.on?'HIGH · 發光':'LOW · 熄滅');
  if(p.type==='button')return p.pressed?'LOW · 按下（0）':'HIGH · 放開（1）';
  if(p.type==='pot')return 'ADC '+Math.round(p.value*10.23)+' / 1023 · '+(p.value*.05).toFixed(2)+' V';
  if(p.type==='ldr'){let v=bbLdrValue(p);return 'ADC '+v+' / 1023 · '+(v/1023*5).toFixed(2)+' V';}
  if(p.type==='ultrasonic'){let cm=Math.round(2+p.value*3.98);return cm+' cm · ECHO ≈ '+(cm*58)+' μs';}
  if(p.type==='servo')return '目標 '+Math.round(p.value*1.8)+'°';
  if(p.type==='motor')return p.value?(p.on!==action.reversed?'正轉':'反轉')+' · PWM '+p.value+'%':'停止';
  if(p.type==='oled')return 'I²C 已連接 · TECHLAB';
  return '—';
 }
 function readings(){
  for(const e of qa('[data-bbread]')){let p=s.parts.find(p=>p.id===+e.dataset.bbread),ac=a.actions.find(ac=>ac.id===p?.id);if(p&&ac)e.textContent=valueText(p,ac)}
 }
 function controlPanel(){
  const el=q('#bbControlPanel'),opts=bbControlOptions(s,a),active=bbControlCurrent(s,a);
  if(!opts.length){el.innerHTML='';return}
  el.innerHTML='<div class="bb-control-row"><label class="tl-field">控制關係<select id="bbControlSelect"><option value="">獨立操作</option>'+opts.map(o=>'<option value="'+o.key+'" '+(active?.key===o.key?'selected':'')+'>'+o.cfg.label+'（#'+o.source.id+' → #'+o.target.id+'）</option>').join('')+'</select></label>'+(active?.cfg.unit?'<label class="tl-field">觸發門檻（'+active.cfg.unit+'）<input id="bbThreshold" type="number" min="'+active.cfg.min+'" max="'+active.cfg.max+'" step="1" value="'+s.control.threshold+'"></label>':'')+'</div>';
  q('#bbControlSelect').value=active?.key||'';q('#bbControlSelect').onchange=e=>{const o=opts.find(z=>z.key===e.target.value);s.control=o?{kind:o.kind,source:o.source.id,target:o.target.id,threshold:o.cfg.threshold??0}:null;if(energized)bbApplyControl(s,a);controlPanel();runPanel();q('#bbCode').value=bbCode(s,a);draw()};
  if(q('#bbThreshold'))q('#bbThreshold').onchange=e=>{const v=Number(e.target.value);if(!Number.isFinite(v)){e.target.value=s.control.threshold;return}s.control.threshold=clamp(Math.round(v),active.cfg.min,active.cfg.max);e.target.value=s.control.threshold;if(energized)bbApplyControl(s,a);readings();q('#bbCode').value=bbCode(s,a);draw()};
 }
 function runPanel(){if(energized)bbApplyControl(s,a);const active=bbControlCurrent(s,a);
  const el=q('#bbRunPanel'),dis=energized?'':' disabled';
  if(!a.ready){el.innerHTML='<div class="bb-runtime-empty">完成回路檢查後，這裡會顯示元件操作及即時讀值。</div>';return}
  const controls=p=>{
   if(active?.target.id===p.id)return '<p class="small muted">由 '+bbCatalog[active.source.type].name+' #'+active.source.id+' 控制；改變輸入以觀察效果。</p>';
   const sliders={led:'亮度',pot:'旋鈕位置',ldr:'環境亮度（暗 → 亮）',ultrasonic:'目標物距離（2–400 cm）',servo:'角度（0–180°）',motor:'馬達 PWM（0–100%）'};
   const range=(p.type!=='led'||p.pwm)&&sliders[p.type]?'<label class="bb-runtime-range">'+sliders[p.type]+'<input type="range" min="0" max="100" value="'+p.value+'" data-bbvalue="'+p.id+'"'+dis+'></label>':'';
   if(p.type==='led'&&!p.pwm)return '<button class="btn secondary smallbtn" data-bbtoggle="'+p.id+'"'+dis+'>'+(p.on?'關閉 LED':'開啟 LED')+'</button>';
   if(p.type==='button')return '<button class="btn secondary smallbtn" data-bbpress="'+p.id+'"'+dis+'>按住開關</button><p class="small muted">放開即回到 HIGH</p>';
   if(p.type==='motor')return range+'<div class="actions"><button class="btn secondary smallbtn" data-bbtoggle="'+p.id+'"'+dis+'>切換轉向</button><button class="btn secondary smallbtn" data-bbstop="'+p.id+'"'+dis+'>停止</button></div><p class="small muted">切換轉向時先停轉，再調整 PWM。</p>';
   if(p.type==='oled')return '<p class="small muted">已連接 5V 相容 SSD1306 顯示器，顯示測試文字。</p>';
   return range;
  };
  el.innerHTML='<div class="bb-runtime-grid">'+a.actions.map(ac=>{const p=s.parts.find(p=>p.id===ac.id);return '<article class="bb-runtime-card"><div class="bb-runtime-head"><strong>'+bbCatalog[p.type].name.split('（')[0]+' #'+p.id+'</strong><span class="bb-live-dot '+(energized?'running':'')+'"></span></div><div class="small muted">'+ac.pins.join(' · ')+'</div><div class="bb-readout" data-bbread="'+p.id+'">'+valueText(p,ac)+'</div>'+controls(p)+'</article>'}).join('')+'</div>';
  const changed=()=>{if(energized)bbApplyControl(s,a);readings();q('#bbCode').value=bbCode(s,a);draw()};
  for(const el of qa('[data-bbvalue]'))el.oninput=e=>{let p=s.parts.find(p=>p.id===+el.dataset.bbvalue);if(energized){p.value=+e.target.value;changed()}};
  for(const el of qa('[data-bbtoggle]'))el.onclick=()=>{if(!energized)return;let p=s.parts.find(p=>p.id===+el.dataset.bbtoggle);p.on=!p.on;if(p.type==='motor')p.value=0;runPanel();changed()};
  for(const el of qa('[data-bbstop]'))el.onclick=()=>{if(!energized)return;let p=s.parts.find(p=>p.id===+el.dataset.bbstop);p.value=0;runPanel();changed()};
  for(const el of qa('[data-bbpress]')){
   const state=pressed=>{if(!energized)return;let p=s.parts.find(p=>p.id===+el.dataset.bbpress);p.pressed=pressed;el.classList.toggle('active',pressed);changed()};
   el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture?.(e.pointerId);state(true)};el.onpointerup=el.onpointercancel=el.onlostpointercapture=()=>state(false);
   el.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();state(true)}};el.onkeyup=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();state(false)}};el.onblur=()=>state(false);
  }
 }

 function refresh(turnoff=true){
  if(turnoff)energized=false;pending=null;hover=null;a=bbAnalyze(s);if(!a.ready)energized=false;if(!energized)s.parts.filter(p=>p.type==='button').forEach(p=>p.pressed=false);
  q('#bbName').value=s.name||'我的接線專案';q('#bbBoard').value=s.board;q('#bbSplit').checked=s.split;
  q('#bbPower').textContent='電源：'+(energized?'模擬開啟':'關閉');q('#bbPower').classList.toggle('active',energized);
  q('#bbChecks').innerHTML='<div class="tl-checks '+(a.errors.length?'bad':a.ready?'good':'')+'"><strong>'+(a.ready?'簡化回路檢核通過':a.errors.length?'接線需修正':'接線配置待確認')+'</strong>'+[...a.errors,...a.warnings].map(m=>'<p>'+esc(m)+'</p>').join('')+'<p class="small">數位模型只檢查受支援的低壓拓撲，不驗證額定電流、熱與真實硬體安全。</p></div>';
  q('#bbWires').innerHTML=s.wires.length?s.wires.map(w=>'<div class="tl-list-item"><span class="bb-swatch" style="background:'+w.color+'"></span><span>'+esc(a.g.pins.get(w.a)?.label||w.a)+' → '+esc(a.g.pins.get(w.b)?.label||w.b)+'</span><button data-bbwire="'+w.id+'" class="btn secondary smallbtn">移除</button></div>').join(''):'<p class="small muted">尚無導線</p>';
  qa('[data-bbwire]').forEach(b=>b.onclick=()=>{s.wires=s.wires.filter(w=>w.id!==+b.dataset.bbwire);refresh()});pinChoices();inspection();q('#bbCode').value=bbCode(s,a);q('#bbCodeOut').disabled=!a.ready;controlPanel();runPanel();cv.parentElement?.classList.toggle('bb-short',bbViewHeight(s)<600);draw();animate();
 }
 const world=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left-r.width/2-pan.x)/viewScale+bbWorld.w/2,y:(e.clientY-r.top-r.height/2-pan.y)/viewScale+bbViewHeight(s)/2}};
 const nearest=(x,y)=>{let best=null,k=11;for(let p of a.g.pins.values()){const d=Math.hypot(x-p.x,y-p.y);if(d<k){k=d;best=p}}return best};
 const body=(x,y)=>s.parts.slice().reverse().find(p=>{let d=bbCatalog[p.type],ps=bbPartPins(p).map(id=>a.g.pins.get(id));if(d.external){const k=bbSlot(p.slot);return x>=k.x&&x<=k.x+k.w&&y>=k.y&&y<=k.y+k.h}return x>=Math.min(...ps.map(v=>v.x))-17&&x<=Math.max(...ps.map(v=>v.x))+17&&y>=Math.min(...ps.map(v=>v.y))-46&&y<=Math.max(...ps.map(v=>v.y))+(p.type==='button'?15:8)});
 function connect(p){if(!p)return;if(!pending){if(bbOccupied(s).has(p.id)){hint('該孔已占用，請點選同一導通孔群的其他空孔。',true);hover=p.id;draw();return}pending=p.id;hint('已選 '+p.label+'，請點選第二個端點。');draw();return}
  if(p.id===pending){pending=null;hint('已取消接線');draw();return}
  try{bbUniqueWire(s,pending,p.id,q('#bbColor').value);hint('已接線，模擬電源關閉');refresh()}catch(e){hint(e.message,true);draw()}
 }
 cv.onpointerdown=e=>{let w=world(e),p=nearest(w.x,w.y);if(p){connect(p);return}let part=body(w.x,w.y);if(part){selected=part.id;if(energized&&part.type==='button'&&a.actions.some(ac=>ac.id===part.id)){part.pressed=true;drag={type:'press',id:part.id};cv.setPointerCapture(e.pointerId);bbApplyControl(s,a);readings();draw();return}drag={type:'part',id:part.id,x:e.clientX,y:e.clientY,origin:bbClone(part)};inspection();draw()}else drag={type:'pan',x:e.clientX,y:e.clientY,pan:{...pan}};cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{let w=world(e);if(!drag){hover=nearest(w.x,w.y)?.id||null;draw();return}
  if(drag.type==='press')return;if(drag.type==='pan'){pan={x:drag.pan.x+e.clientX-drag.x,y:drag.pan.y+e.clientY-drag.y};draw();return}
  const p=s.parts.find(p=>p.id===drag.id);if(!p)return;
  if(bbCatalog[p.type].external){let candidate={...p,slot:clamp(Math.round((w.x-151)/286),0,3)};if(bbValidPlace(s,candidate)){Object.assign(p,candidate);energized=false;a=bbAnalyze(s);draw()}}
  else {const col=clamp(Math.round((w.x-407)/23)+1,1,30-bbMaxOffset(p)),row=bbCatalog[p.type].cross?'E':bbRows.reduce((best,r)=>Math.abs(a.g.pins.get(bbHole(r,1)).y-(w.y+22))<Math.abs(a.g.pins.get(bbHole(best,1)).y-(w.y+22))?r:best,'A');let candidate={...p,col,row};if(bbValidPlace(s,candidate)){Object.assign(p,candidate);energized=false;a=bbAnalyze(s);draw()}}
 };
 cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=()=>{if(drag?.type==='press'){const part=s.parts.find(p=>p.id===drag.id);if(part)part.pressed=false;bbApplyControl(s,a);readings();draw()}if(drag?.type==='part'){hint('已移動元件；原導線仍在原孔位，請重新檢查。');refresh()}drag=null};
 cv.onpointerleave=()=>{if(!drag){hover=null;draw()}};cv.onwheel=e=>{e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*.001),.7,3);draw()};
 q('#bbPlus').onclick=()=>{zoom=clamp(zoom*1.2,.7,3);draw()};q('#bbMinus').onclick=()=>{zoom=clamp(zoom/1.2,.7,3);draw()};q('#bbHome').onclick=()=>{zoom=1;pan={x:0,y:0};draw()};
 q('#bbFocus').onclick=()=>{const el=root.querySelector('.bb-studio');if(!el)return;const wide=el.classList.toggle('bb-wide');q('#bbFocus').textContent=wide?'恢復版面':'放大工作區';zoom=1;pan={x:0,y:0};draw()};
 q('#bbClearPending').onclick=()=>{pending=null;hint('選擇第一個端點');draw()};
 q('#bbName').onchange=e=>s.name=e.target.value;q('#bbBoard').onchange=e=>{s.board=e.target.value;refresh();hint('板型已更換，請檢查腳位及 I2C 對應。')};q('#bbSplit').onchange=e=>{s.split=e.target.checked;refresh()};
 q('#bbTemplate').onchange=pinChoices;q('#bbAdd').onclick=()=>{try{let p=bbAdd(s,q('#bbType').value);selected=p.id;refresh();hint('已放置元件，請接線')}catch(e){hint(e.message,true)}};
 q('#bbAuto').onclick=()=>{try{s=bbAuto(s,q('#bbTemplate').value,q('#bbSignal').value);selected=s.parts.at(-1)?.id;refresh();hint('已加入建議回路，可逐條檢查。')}catch(e){hint(e.message,true)}};
 q('#bbLoad').onclick=()=>{if(s.parts.length&&!confirm('載入完整範例會取代未儲存的工作區，是否繼續？'))return;try{let type=q('#bbTemplate').value,blank={...bbDefault(),board:s.board,split:s.split},pin=['pot','ldr'].includes(type)?'A0':type==='pwm'||type==='motor'?'D9':type==='oled'?'SDA':'D8';s=bbAuto(blank,type,pin);selected=s.parts.at(-1)?.id;rt={time:0,phase:{},servo:{}};zoom=1;pan={x:0,y:0};refresh();hint('已載入完整範例，檢查接線後開啟數位電源。')}catch(e){hint(e.message,true)}};
 q('#bbPower').onclick=()=>{if(energized){energized=false;refresh(false);return}if(!a.ready){hint('檢核未通過，數位通電已鎖定。',true);return}energized=true;refresh(false);hint('簡化數位回路啟用；不代表實物可直接接電。')};
 q('#bbSave').onclick=()=>{save('arduino-project-v1',s);toast('接線專案已儲存')};q('#bbJSON').onclick=()=>download('TechLab-arduino.json',JSON.stringify(s,null,2),'application/json');
 q('#bbImport').onchange=async e=>{try{let f=e.target.files[0];if(!f||f.size>200000)throw Error('檔案過大');s=bbValidateProject(JSON.parse(await f.text()));rt={time:0,phase:{},servo:{}};selected=s.parts[0]?.id;zoom=1;pan={x:0,y:0};refresh();hint('專案已匯入')}catch(err){hint(err.message||'匯入失敗',true)}e.target.value=''};
 q('#bbPNG').onclick=()=>{const canvas=document.createElement('canvas');canvas.width=bbWorld.w*1.5;canvas.height=bbViewHeight(s)*1.5;bbDraw(canvas.getContext('2d'),canvas.width,canvas.height,s,null,null,null,energized,a,{x:0,y:0},1.5,rt);canvas.toBlob(blob=>{if(!blob)return;let u=URL.createObjectURL(blob),link=document.createElement('a');link.href=u;link.download='TechLab-arduino-wiring.png';link.click();setTimeout(()=>URL.revokeObjectURL(u),1500)},'image/png')};
 q('#bbCSV').onclick=()=>{let rows=[['導線','起點','終點','色碼'],...s.wires.map(w=>[w.id,a.g.pins.get(w.a)?.label,a.g.pins.get(w.b)?.label,w.color]),[],['元件','端子','插孔／接點'],...s.parts.flatMap(p=>bbPartPins(p).map((id,i)=>[bbCatalog[p.type].name+' #'+p.id,bbCatalog[p.type].roles[i],a.g.pins.get(id)?.label]))];download('TechLab-接線表.csv','\uFEFF'+rows.map(r=>r.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\r\n'),'text/csv;charset=utf-8')};
 q('#bbCodeOut').onclick=()=>{if(a.ready)download('TechLab-circuit.ino',bbCode(s,a))};
 q('#bbReset').onclick=()=>{if(s.parts.length&&!confirm('清空目前工作區？（已儲存的專案不受影響）'))return;s={...bbDefault(),board:s.board,split:s.split};rt={time:0,phase:{},servo:{}};selected=null;refresh();hint('工作區已清空，可自行新增元件。')};
 window.addEventListener('resize',draw);cleanups.push(()=>{window.removeEventListener('resize',draw);energized=false;if(frame)cancelAnimationFrame(frame)});refresh();
}
