// Student-facing interactive workspaces: no test questions or external dependencies.
const e8Modes={
 motorcar:['小馬達動力車','電能 → TT 馬達 → 減速齒輪 → 車輪',[['rpm','馬達轉速',1200,200,3000,100,'rpm'],['ratio','減速比',10,2,30,1,':1'],['diameter','輪徑',56,35,85,1,'mm']]],
 motorCut:['TT 馬達拆分觀察','磁鐵、線圈轉子、電刷／換向器與減速齒輪的位置為簡化示意。實際馬達勿自行拆解。',[['rpm','輸入轉速',1200,200,3000,100,'rpm'],['ratio','減速比',10,2,30,1,':1']]],
 solar:['太陽能板','光能 → 電能；遮蔭與角度改變有效光照。',[['input','相對光照',80,0,100,1,'%'],['angle','板面偏離正對光源',20,0,90,1,'°'],['shade','遮蔭比例',0,0,100,1,'%']]],
 solarcar:['太陽能模型車','光能 → 電能 → 馬達轉動；面板角度與遮蔭影響輸入。',[['input','相對光照',80,0,100,1,'%'],['angle','板面偏離正對光源',20,0,90,1,'°'],['shade','遮蔭比例',0,0,100,1,'%'],['diameter','輪徑',56,35,85,1,'mm']]],
 wind:['風力轉動','氣流 → 風輪 → 轉軸；可利用機械能驅動負載。',[['input','風速',5,0,10,.5,'m/s'],['angle','葉片設定角',25,0,60,1,'°'],['load','相對負載',20,0,100,1,'%']]],
 crane:['風力起重機','風輪經傳動帶動捲筒與輕質負載。',[['input','風速',5,0,10,.5,'m/s'],['load','相對負載',20,0,100,1,'%'],['diameter','示意捲筒直徑',30,15,50,1,'mm']]],
 beast:['風力仿生獸','旋轉經連桿變成多足週期運動。',[['input','風速',5,0,10,.5,'m/s'],['load','相對阻力',20,0,100,1,'%']]],
 windtoy:['廢材風力機械玩具','旋轉帶動連桿，使玩具往復運動。',[['input','風速',5,0,10,.5,'m/s'],['load','相對阻力',20,0,100,1,'%']]],
 hydro:['水力轉換','水的位能和動能 → 水輪機械能。',[['input','流量',2,0,5,.1,'L/s'],['head','落差',.5,.1,2,.1,'m'],['eff','假設效率',45,10,80,1,'%']]],
 watercar:['水力驅動小車','水輪帶動輪軸；示意裝置，實作供水方式依教師設計。',[['input','流量',2,0,5,.1,'L/s'],['head','落差',.5,.1,2,.1,'m'],['eff','假設效率',45,10,80,1,'%'],['diameter','輪徑',56,35,85,1,'mm']]],
 hand:['手搖發電手電筒','手搖機械能 → 發電機 → LED；亮度僅呈現相對趨勢。',[['input','手搖轉速',90,0,180,5,'rpm'],['ratio','傳動比',4,1,8,1,':1'],['load','相對負載',25,0,100,1,'%']]],
 hydraulic:['液壓機械手臂','理想液體不可壓縮：面積比可改變力及位移，不會增加能量。',[['input','輸入行程',30,0,60,1,'mm'],['inArea','輸入活塞面積',2,1,5,.5,'cm²'],['outArea','輸出活塞面積',4,1,8,.5,'cm²'],['force','輸入力',10,0,20,1,'N']]],
 pneumatic:['氣壓機構','氣體可壓縮，輸出反應受壓縮與負載影響；非高壓設計工具。',[['input','相對輸入行程',30,0,60,1,'%'],['load','相對負載',20,0,100,1,'%']]],
 engine:['四行程引擎','觀察活塞、曲柄和連桿；兩次曲柄轉動完成四行程。',[['input','示範速度',35,0,100,5,'%']]],
 rubber:['橡皮筋動力車','彈性儲能 → 軸旋轉 → 車輪；實際橡皮筋通常不是理想彈簧。',[['input','相對儲能',50,0,100,1,'%'],['load','相對阻力',20,0,100,1,'%'],['diameter','輪徑',56,35,85,1,'mm']]],
 pullback:['迴力車','回拉儲能，再釋放帶動輪軸；封閉模組不拆開。',[['input','相對回拉量',50,0,100,1,'%'],['load','相對阻力',20,0,100,1,'%'],['diameter','輪徑',56,35,85,1,'mm']]],
 bristle:['光能抖抖獸','光電轉換使偏心振動馬達轉動，不同刷毛配置改變接觸。',[['input','相對光照',80,0,100,1,'%'],['angle','刷毛傾角',20,0,45,1,'°'],['shade','遮蔭比例',0,0,100,1,'%']]],
 sail:['風帆車','氣流作用在帆面，輪子受地面限制；呈現理想順風分量的相對趨勢。',[['input','風速',5,0,10,.5,'m/s'],['angle','帆面偏角',20,0,90,1,'°'],['area','相對帆面',60,20,100,1,'%'],['diameter','輪徑',56,35,85,1,'mm']]],
 cycle:['熱能發電示意','熱源 → 蒸汽 → 渦輪及發電機 → 冷凝回流；火力、核能及部分地熱可採相似熱循環。',[['input','假設熱輸入',100,0,200,5,'W'],['eff','假設效率',35,10,60,1,'%']]],
 material:['材料受力觀察','同一形狀下比較示意變形；不是材料強度、承載或安全計算。',[['force','相對外力',50,0,100,1,'%']]],
 join:['材料接合','觀察榫與槽的配合方向及間隙；精確箱體請使用原有雷切工坊。',[['gap','示意組裝間隙',2,0,5,.1,'mm']]],
 city:['永續能源配置','改善能源組合與材料利用率必須同時考量多種條件。',[['input','風能相對配置',40,0,100,1,'%']]]
};
function e8Eval(m,p){
 let q,head=[],rate=0;
 const row=(k,v)=>head.push([k,String(v)]),num=(x,d=1)=>Number(x).toFixed(d);
 const light=(p.input||0)/100*Math.max(0,Math.cos((p.angle||0)*Math.PI/180))*(1-(p.shade||0)/100);
 if(['motorcar','motorCut'].includes(m)){q=p.rpm/p.ratio;rate=q/70;row('理想輸出轉速',num(q)+' rpm');row('理想扭矩倍率',p.ratio+' 倍（未計損耗）');if(p.diameter)row('無滑動理想速度',num(Math.PI*p.diameter/1000*q/60,2)+' m/s');}
 else if(['solar','solarcar','bristle'].includes(m)){q=m==='bristle'?(p.input/100)*(1-p.shade/100):light;rate=q*4;row('相對可用光照',num(q*100)+'%');row('輸出趨勢',q<.02?'接近零':q<.4?'較低':'較高');if(m==='bristle')row('腳部接觸',p.angle+'° 示意');}
 else if(['wind','crane','beast','windtoy'].includes(m)){q=(p.input/10)**3*(1-p.load/100)*(m==='wind'?Math.max(0,Math.cos((p.angle-25)*Math.PI/180)):1);rate=q*15;row('相對可用風能',num((p.input/10)**3*100)+'%');row('運動趨勢',q<.01?'停止或極低':q<.08?'低':'較高');if(m==='crane')row('捲筒每圈理想收線',num(Math.PI*p.diameter)+' mm');}
 else if(['hydro','watercar'].includes(m)){q=9.81*p.input*p.head;rate=q*p.eff/100/10;row('水力輸入功率 (理想)',num(q)+' W');row('假設有效功率',num(q*p.eff/100)+' W');}
 else if(m==='hand'){rate=p.input/40;row('理想發電軸轉速',p.input*p.ratio+' rpm');row('相對亮度指標',num(e8clamp(p.input/180*p.ratio/8*(1-p.load/100)*100,0,100))+'%');}
 else if(m==='hydraulic'){q=p.outArea/p.inArea;rate=0;row('理想輸出力',num(p.force*q)+' N');row('理想輸出位移',num(p.input/q)+' mm');}
 else if(m==='pneumatic'){rate=0;row('相對壓縮／負載',p.load+'%');row('特徵','可壓縮，有彈性反應');}
 else if(m==='engine'){rate=p.input/15;row('曲柄','720° 為一個週期');}
 else if(['rubber','pullback'].includes(m)){rate=(p.input/100)**2*(1-p.load/100)*5;row('相對儲能指標',num((p.input/100)**2*100)+'%');row('阻力','相對 '+p.load+'%');}
 else if(m==='sail'){rate=p.input/10*Math.cos(p.angle*Math.PI/180)*p.area/100*6;row('相對順風分量',num(Math.max(0,Math.cos(p.angle*Math.PI/180))*p.area)+'%');row('模型不含','側風、轉向及滑移');}
 else if(m==='cycle'){rate=p.input/200*4;row('有效輸出 (假設)',num(p.input*p.eff/100)+' W');row('其餘能量',num(p.input*(1-p.eff/100))+' W');}
 else if(m==='material')row('觀察材料',p.material||'木材');
 else if(m==='join')row('組裝間隙（示意）',p.gap+' mm');
 else if(m==='city'){rate=p.input/20;row('虛擬風能配置',p.input+'%');}
 return {rate:e8clamp(rate,0,10),head};
}
function e8Canvas(){return '<div class="e8-stage"><canvas class="e8-canvas" id="e8Canvas" aria-label="立體觀察模型"></canvas></div>'}
function e8Lab(d,modes,initial=modes[0]){
 let mode=initial,p={},running=false,phase=0,frame=0,last=0,orbit=null;
 const choose=(m)=>{stop();mode=m;p=Object.fromEntries(e8Modes[m][2].map(x=>[x[0],x[2]]));if(m==='material')p.material='木材';phase=0;mount()};
 const stop=()=>{running=false;if(frame)cancelAnimationFrame(frame);frame=0;last=0};
 const draw=cam=>{let el=$('#e8Canvas',d);if(!el)return;let v=canvasCtx(el);if(!v)return;let q=e8Eval(mode,p);let active=running&&q.rate>.0001;
  let modelp={...p};if(mode==='hydraulic')modelp.input=e8clamp(p.input*p.inArea/p.outArea,0,90);
  expScene(v.c,v.w,v.h,e8Scene(mode,modelp,phase,active),cam,$('#e8Labels',d).checked);
  let metrics=q.head;if(mode==='engine')metrics=metrics.concat([['目前行程',['進氣','壓縮','作功','排氣'][Math.floor(((phase%(4*Math.PI)+4*Math.PI)%(4*Math.PI))/Math.PI)]]]);
  if(mode==='material')metrics=metrics.concat([['外力',p.force+'%'],['限制','類比變形，非材料測試']]);$('#e8Metrics',d).innerHTML=metrics.map(x=>metricHTML(...x)).join('');};
 const tick=t=>{if(!running)return;let dt=Math.min(.07,last?(t-last)/1000:0);last=t;phase+=dt*e8Eval(mode,p).rate;orbit.redraw();frame=requestAnimationFrame(tick)};
 function mount(){
  let def=e8Modes[mode],staticMode=['hydraulic','pneumatic','material','join'].includes(mode);
  d.innerHTML=(modes.length>1?'<div class="e8-modes materialrow">'+modes.map(m=>'<button type="button" data-e8mode="'+m+'" class="'+(m===mode?'active':'')+'">'+e8Modes[m][0]+'</button>').join('')+'</div>':'')+'<div class="e8-layout"><div>'+e8Canvas()+'</div><div class="e8-controls"><h3>'+def[0]+'</h3><p>'+def[1]+'</p>'+(mode==='material'?'<div class="field"><label>試片材料</label><select id="e8Material">'+['木材','金屬','塑膠','紙材','橡膠','複合材料'].map(s=>'<option>'+s+'</option>').join('')+'</select></div>':'')+def[2].map(([k,n,v,min,max,step,u])=>activitySlider('e8-'+k,n,p[k],min,max,step,u)).join('')+'<label class="e8-check"><input type="checkbox" id="e8Labels" checked> 顯示部件標示</label><div class="actions">'+(!staticMode?'<button class="btn smallbtn" id="e8Run">播放</button><button class="btn secondary smallbtn" id="e8Step">單步</button>':'')+'<button class="btn secondary smallbtn" id="e8Reset">重設參數</button><button class="btn secondary smallbtn" id="e8Export">下載參數紀錄</button></div></div></div><div class="metric-grid" id="e8Metrics"></div><p class="small muted">此為原理與相對趨勢示意，非實物尺寸、精密模擬或安全認證；實際製作依教師檢核與量測。</p>';
  let el=$('#e8Canvas',d);orbit=bindOrbit(el,draw,{yaw:.65,pitch:.37});
  $$('[data-e8mode]',d).forEach(x=>x.onclick=()=>choose(x.dataset.e8mode));
  def[2].forEach(([k])=>{$('#e8-'+k,d).oninput=e=>{p[k]=+e.target.value;$('#e8-'+k+'v',d).textContent=p[k];orbit.redraw()}});
  if(mode==='material')$('#e8Material',d).onchange=e=>{p.material=e.target.value;orbit.redraw()};
  $('#e8Labels',d).onchange=()=>orbit.redraw();$('#e8Reset',d).onclick=()=>choose(mode);
  $('#e8Export',d).onclick=()=>download('TechLab_'+mode+'_操作紀錄.txt',def[0]+'\n'+def[2].map(([k,n,,,,,u])=>n+'：'+p[k]+' '+u).join('\n')+'\n'+e8Eval(mode,p).head.map(x=>x.join('：')).join('\n')+'\n示意模型，非實測值。');
  if(!staticMode){$('#e8Run',d).onclick=()=>{if(running){stop();$('#e8Run',d).textContent='播放';orbit.redraw()}else{running=true;$('#e8Run',d).textContent='暫停';frame=requestAnimationFrame(tick)}};$('#e8Step',d).onclick=()=>{stop();$('#e8Run',d).textContent='播放';phase+=Math.min(.5,e8Eval(mode,p).rate*.2);orbit.redraw()}}
  orbit.redraw();
 }
 cleanups.push(stop);labResize(()=>orbit?.redraw());choose(mode);
}
const e8Machines={drill:['鑽床','工作台、鑽頭、主軸、工件固定'],scroll:['線鋸機','往復鋸條、護罩、支撐台'],disc:['圓盤砂磨機','砂磨盤、支撐台、集塵'],belt:['帶式砂磨機','砂帶、滾輪、支撐台'],cordless:['充電電鑽','夾頭、握把、電池及鑽頭'],laser:['封閉雷切機','封閉艙體、觀察窗、安全連鎖及排氣']};
function e8MachineRoom(d){
 let m='drill',run=false,frame=0,phase=0,orbit,checked=[];
 const stop=()=>{run=false;if(frame)cancelAnimationFrame(frame);frame=0};
 const checks=()=>['已取得教師許可並接受機具訓練','合規穿著、束長髮並使用適合防護','教師確認機具、工件及作業方式','加工區與周圍保持清潔且無人靠近',...(m==='laser'?['封閉艙體、連鎖與排氣正常；材料已核可']:['護罩、固定或支撐及集塵符合機型要求'])];
 function draw(cam){const v=canvasCtx($('#e8Canvas',d));if(v)expScene(v.c,v.w,v.h,e8Scene(m,{},phase,run),cam,true)}
 function step(){if(!run)return;phase+=.13;orbit.redraw();frame=requestAnimationFrame(step)}
 function status(msg){$('#e8MachineState',d).textContent=msg;$('#e8Start',d).disabled=run||!checked.every(Boolean);$('#e8Stop',d).disabled=!run}
 function mount(){stop();phase=0;checked=checks().map(()=>false);d.innerHTML='<div class="materialrow e8-modes">'+Object.entries(e8Machines).map(([k,[n]])=>'<button type="button" data-machine="'+k+'" class="'+(m===k?'active':'')+'">'+n+'</button>').join('')+'</div><div class="e8-layout"><div>'+e8Canvas()+'</div><div class="e8-controls"><h3>'+e8Machines[m][0]+'</h3><p>'+e8Machines[m][1]+'</p><h4>虛擬示範安全條件</h4>'+checks().map((s,i)=>'<label class="e8-check"><input type="checkbox" data-safety="'+i+'">'+s+'</label>').join('')+'<div class="actions"><button id="e8Start" class="btn smallbtn" disabled>啟動虛擬示範</button><button id="e8Stop" class="btn secondary smallbtn" disabled>停止</button><button id="e8Fault" class="btn secondary smallbtn">模擬異常</button></div><div id="e8MachineState" class="info" role="status">未達成安全條件，機具停止。</div><p class="small muted">只示範部件運動，不是實際機具操作教學；不得依數位勾選自行啟動真實機具。</p></div></div>';
  orbit=bindOrbit($('#e8Canvas',d),draw,{yaw:.62,pitch:.33});$$('[data-machine]',d).forEach(b=>b.onclick=()=>{m=b.dataset.machine;mount()});
  $$('[data-safety]',d).forEach(b=>b.onchange=()=>{checked[+b.dataset.safety]=b.checked;if(!checked.every(Boolean))stop();status(checked.every(Boolean)?(run?'示範中':'條件已齊，僅可啟動虛擬示範'):'未達成安全條件，機具停止。');orbit.redraw()});
  $('#e8Start',d).onclick=()=>{if(!checked.every(Boolean))return;run=true;status('虛擬示範中；部件運動非實物操作參數。');if(m!=='laser'&&m!=='cordless')frame=requestAnimationFrame(step);else orbit.redraw()};
  $('#e8Stop',d).onclick=()=>{stop();status('示範已停止');orbit.redraw()};$('#e8Fault',d).onclick=()=>{stop();checked=checked.map(()=>false);$$('[data-safety]',d).forEach(x=>x.checked=false);status('異常停止：保持安全距離，通知教師，重新檢核。');orbit.redraw()};status('未達成安全條件，機具停止。');orbit.redraw()
 }
 cleanups.push(stop);labResize(()=>orbit?.redraw());mount();
}
function e8System(d){
 let mode='fanSys',closed=true,phase=0,actual=0,target=65,input=80,command=50,fault=false,frame=0,running=false,orbit;
 const slots=['輸入','處理／控制','輸出','回饋'],examples={fanSys:['溫度與設定','控制器','風扇轉動','溫度感測'],lampSys:['光線與設定','控制器','LED亮度','光感測'],washerSys:['洗程與水量','控制器','滾筒運動','水位／轉速感測']};
 function draw(cam){let v=canvasCtx($('#e8Canvas',d));if(v)expScene(v.c,v.w,v.h,e8Scene(mode,{output:actual},phase,running&&actual>.1),cam,true);$('#e8SysMetrics',d).innerHTML=metricHTML('設定值',target+'%')+metricHTML('環境輸入／擾動',input+'%')+metricHTML('相對輸出',actual.toFixed(1)+'%')}
 function tick(){if(!running)return;if(closed&&!fault)command=e8clamp(command+(target-actual)*.035,0,100);else command=target;let goal=fault?0:e8clamp(command-(input-50)*.4,0,100);actual+=(goal-actual)*.05;phase+=actual/100*.15;orbit.redraw();frame=requestAnimationFrame(tick)}
 function stop(){running=false;cancelAnimationFrame(frame);frame=0}
 function mount(){stop();actual=0;command=target;phase=0;d.innerHTML='<div class="materialrow e8-modes">'+[['fanSys','電風扇'],['lampSys','照明'],['washerSys','洗衣機']].map(([k,n])=>'<button data-system="'+k+'" class="'+(mode===k?'active':'')+'">'+n+'</button>').join('')+'</div><div class="e8-layout"><div>'+e8Canvas()+'</div><div class="e8-controls">'+activitySlider('e8Target','目標',target,0,100,1,'%')+activitySlider('e8Input','環境擾動／輸入',input,0,100,1,'%')+'<label class="e8-check"><input type="checkbox" id="e8Closed" '+(closed?'checked':'')+'> 啟用回饋控制</label><label class="e8-check"><input type="checkbox" id="e8Fault"> 模擬輸出中斷</label><button class="btn" id="e8Run">啟動</button><p class="small muted">理想相對量示意；閉迴路模型調整控制以接近目標，實物控制器及系統回饋依型號而異。</p></div></div><h3>系統流程工作板</h3><p class="small muted">拖移或點選下方元件，再點功能方塊放入；比較輸入、控制、輸出與回饋。</p><div class="e8-flow">'+slots.map((s,i)=>'<button data-slot="'+i+'" class="e8-slot"><strong>'+s+'</strong><span>放入元件</span></button>').join('')+'</div><div class="e8-palette">'+examples[mode].map((s,i)=>'<button type="button" draggable="true" class="btn secondary smallbtn" data-component="'+i+'">'+s+'</button>').join('')+'</div><div id="e8SysMetrics" class="metric-grid"></div>';
  orbit=bindOrbit($('#e8Canvas',d),draw);let selected=null;
  $$('[data-system]',d).forEach(b=>b.onclick=()=>{mode=b.dataset.system;fault=false;mount()});
  $$('[data-component]',d).forEach(b=>{b.onclick=()=>{selected=+b.dataset.component;$$('[data-component]',d).forEach(q=>q.classList.toggle('active',q===b))};b.ondragstart=e=>e.dataTransfer.setData('text/plain',b.dataset.component)});
  $$('[data-slot]',d).forEach(b=>{const put=i=>{if(Number.isInteger(i)&&i>=0&&i<4)b.querySelector('span').textContent=examples[mode][i]};b.onclick=()=>put(selected);b.ondragover=e=>e.preventDefault();b.ondrop=e=>{e.preventDefault();put(+e.dataTransfer.getData('text/plain'))}});
  for(let [id,set] of [['e8Target',v=>target=v],['e8Input',v=>input=v]])$('#'+id,d).oninput=e=>{set(+e.target.value);$('#'+id+'v',d).textContent=e.target.value;orbit.redraw()};
  $('#e8Closed',d).onchange=e=>{closed=e.target.checked};$('#e8Fault',d).onchange=e=>{fault=e.target.checked};$('#e8Run',d).onclick=()=>{if(running){stop();$('#e8Run',d).textContent='啟動'}else{running=true;$('#e8Run',d).textContent='暫停';frame=requestAnimationFrame(tick)}orbit.redraw()};orbit.redraw()
 }
 cleanups.push(stop);labResize(()=>orbit?.redraw());mount();
}
function e8Caliper(d){
 d.innerHTML='<div class="e8-layout"><div>'+e8Canvas()+'</div><div class="e8-controls"><h3>游標卡尺（0.1 mm 示意）</h3>'+activitySlider('e8Length','試片寬度',24.3,5,70,.1,'mm')+'<label class="e8-check"><input type="checkbox" id="e8Read" checked> 顯示讀值分解</label><div id="e8Measure"></div><p class="small muted">主尺：讀游標 0 左方整毫米；游標：找最接近對齊的線。此模型每 10 個游標分度對應主尺 9 mm，實際解析度依型號。</p></div></div>';
 const draw=()=>{let v=canvasCtx($('#e8Canvas',d));if(!v)return;let {c,w,h}=v,L=+$('#e8Length',d).value,whole=Math.floor(L+1e-7),dec=Math.round((L-whole)*10);sevenStage(c,w,h);let scale=(w-64)/85,x=32,y=h*.4,xp=x+L*scale;
  c.fillStyle='#9cafb8';c.fillRect(x-8,y-32,80*scale+16,45);c.fillStyle='#71838b';c.fillRect(x-8,y+13,15,70);c.fillStyle='#c3965f';c.fillRect(x+7,y+36,L*scale-8,18);
  for(let i=0;i<=80;i++){let xx=x+i*scale;line(c,[[xx,y-9],[xx,y+((i%10===0)?12:i%5===0?6:0)]],i===whole?'#b05e36':'#334852',i===whole?2:1);if(i%10===0)textC(c,i,xx,y-15,'#334852',10)}
  c.fillStyle='#d2dde0';c.fillRect(xp-7,y+13,10*scale+14,24);c.fillStyle='#71838b';c.fillRect(xp-7,y+37,14,46);
  for(let i=0;i<=10;i++){let xx=xp+i*.9*scale;line(c,[[xx,y+13],[xx,y+26]],i===dec?'#b05e36':'#334852',i===dec?2:1);if(i%5===0)textC(c,i,xx,y+35,'#334852',10)}
  textC(c,'主尺（mm）',w/2,y-49,'#334852',14);textC(c,'游標尺',xp+4.5*scale,y+58,'#334852',13);
  $('#e8Lengthv',d).textContent=L.toFixed(1);$('#e8Measure',d).innerHTML=$('#e8Read',d).checked?metricHTML('主尺',whole+' mm')+metricHTML('游標',dec+' × 0.1 mm')+metricHTML('合計',L.toFixed(1)+' mm'):'';
 };
 $('#e8Length',d).oninput=$('#e8Read',d).onchange=draw;labResize(draw);draw()
}
function e8Maintenance(d){
 const products={bike:['自行車','胎壓、輪胎外觀、煞車與固定件依說明書檢視。','輪胎疑似損壞：停止騎乘，請成人或專業人員檢查。'],maintenanceFan:['電風扇','電源隔離後，只做原廠允許的外觀清潔與檢查。','外殼或電線疑似破損：停止使用並告知教師，不自行拆修。'],maintenanceCar:['模型車','檢視輪軸、螺絲及車架；先移除電源。','車輪鬆脫：停止測試、交由教師確認固定狀況。']};let m='bike',fault=false,orbit;
 function draw(cam){let v=canvasCtx($('#e8Canvas',d));if(v)expScene(v.c,v.w,v.h,e8Scene(m,{fault},0),cam,true);$('#e8MaintInfo',d).textContent=products[m][fault?2:1]}
 function mount(){d.innerHTML='<div class="materialrow e8-modes">'+Object.entries(products).map(([k,v])=>'<button data-product="'+k+'" class="'+(m===k?'active':'')+'">'+v[0]+'</button>').join('')+'</div><div class="e8-layout"><div>'+e8Canvas()+'</div><div class="e8-controls"><label class="e8-check"><input type="checkbox" id="e8Fault"> 顯示外部異常</label><p class="info" id="e8MaintInfo"></p><textarea rows="4" id="e8MaintNote" placeholder="記錄外觀、症狀、使用條件與安全處置"></textarea><div class="actions"><button class="btn secondary smallbtn" id="e8MaintDownload">下載檢視記錄</button></div></div></div>';orbit=bindOrbit($('#e8Canvas',d),draw);$$('[data-product]',d).forEach(b=>b.onclick=()=>{m=b.dataset.product;fault=false;mount()});$('#e8Fault',d).onchange=e=>{fault=e.target.checked;orbit.redraw()};$('#e8MaintDownload',d).onclick=()=>download('TechLab_保養紀錄.txt',products[m][0]+'\n'+products[m][fault?2:1]+'\n'+$('#e8MaintNote',d).value);orbit.redraw()}
 labResize(()=>orbit?.redraw());mount();
}
function e8City(d){
 d.innerHTML='<div class="e8-layout"><div>'+e8Canvas()+'</div><div class="e8-controls"><h3>能源組合（相對權重）</h3>'+['風能','太陽能','其他能源'].map((s,i)=>activitySlider('e8Mix'+i,s,[30,30,40][i],0,100,1,'')).join('')+'<div id="e8MixBar" class="e8-stack"></div><p id="e8MixText"></p><h3>材料利用率與壽命</h3>'+activitySlider('e8Mass','投入材料',100,10,500,5,'g')+activitySlider('e8Waste','加工廢料',15,0,90,1,'%')+activitySlider('e8Uses','可使用次數',10,1,50,1,'次')+'<div class="metric-grid" id="e8CityMetrics"></div><p class="small muted">僅比較配置與材料量，不推估實際碳排、成本或可再生能源供電穩定性。</p></div></div><div class="e8-flow">'+['原料','製造','運輸','使用','維修','退役／回收'].map(x=>'<div class="e8-slot">'+x+'</div>').join('')+'</div>';
 const draw=cam=>{let v=canvasCtx($('#e8Canvas',d));if(v)expScene(v.c,v.w,v.h,e8Scene('city',{},0),cam,true);let a=[0,1,2].map(i=>+$('#e8Mix'+i,d).value),total=a.reduce((x,y)=>x+y,0),q=a.map(x=>total?x/total*100:0);$('#e8MixBar',d).innerHTML=q.map((x,i)=>'<span style="width:'+x+'%;background:'+['#388d81','#d7a244','#738da1'][i]+'"></span>').join('');$('#e8MixText',d).textContent=total?q.map((x,i)=>['風能','太陽能','其他'][i]+' '+x.toFixed(1)+'%').join(' · '):'請設定至少一項權重';let m=+$('#e8Mass',d).value,w=+$('#e8Waste',d).value,n=+$('#e8Uses',d).value;$('#e8CityMetrics',d).innerHTML=metricHTML('廢料',(m*w/100).toFixed(1)+' g')+metricHTML('製品材料',(m*(1-w/100)).toFixed(1)+' g')+metricHTML('每次分攤投入',(m/n).toFixed(1)+' g')};
 const orbit=bindOrbit($('#e8Canvas',d),draw);['e8Mix0','e8Mix1','e8Mix2','e8Mass','e8Waste','e8Uses'].forEach(k=>$('#'+k,d).oninput=e=>{$('#'+k+'v',d).textContent=e.target.value;orbit.redraw()});labResize(()=>orbit.redraw());orbit.redraw()
}
function e8Planner(d){
 let stored=get('grade8-planner',{}),fields=[['name','專題名稱'],['need','需求、使用者及情境'],['limit','規格、限制及成功標準'],['test','測試條件與結果'],['revise','問題與下一輪改良']];
 let criteria=['功能','安全與製作可行性','成本'],names=stored.names||['方案 A','方案 B','方案 C'],weights=stored.weights||[40,40,20],scores=stored.scores||[[3,3,3],[3,3,3],[3,3,3]],bom=stored.bom||[['車架材料',1,0],['動力組件',1,0],['固定件',1,0]];
 d.innerHTML='<div class="e8-form-grid">'+fields.map(([k,n])=>'<label class="field"><strong>'+n+'</strong><textarea data-plan="'+k+'" rows="2">'+esc(stored[k]||'')+'</textarea></label>').join('')+'</div><h3>方案選擇矩陣</h3><p class="small muted">輸入三個方案，依共同準則給 1–5 分，調整相對權重並記錄選擇理由；安全不應只靠分數抵銷。</p><div class="compare-table"><table><thead><tr><th>評估準則</th><th>權重</th>'+names.map((n,i)=>'<th><input aria-label="方案 '+(i+1)+'" data-name="'+i+'" value="'+esc(n)+'"></th>').join('')+'</tr></thead><tbody>'+criteria.map((n,i)=>'<tr><th>'+n+'</th><td><input type="number" min="0" max="100" data-weight="'+i+'" value="'+weights[i]+'"></td>'+scores[i].map((n,j)=>'<td><input type="number" min="1" max="5" data-score="'+i+'-'+j+'" value="'+n+'"></td>').join('')+'</tr>').join('')+'<tr><th>加權平均</th><td>1–5</td>'+names.map((_,i)=>'<td id="e8Score'+i+'"></td>').join('')+'</tr></tbody></table></div><h3>材料表與成本</h3><div class="compare-table"><table><thead><tr><th>材料／規格</th><th>數量</th><th>單價 (元)</th><th>小計</th></tr></thead><tbody id="e8Bom"></tbody></table></div><div class="actions"><button class="btn secondary smallbtn" id="e8AddBom">新增材料</button><b id="e8Cost"></b></div><div class="actions"><button class="btn" id="e8SavePlan">儲存專案</button><button class="btn secondary" id="e8ExportPlan">下載設計紀錄</button><a class="btn secondary" href="#learn/designprocess/explore/carDesigner8">車架設計</a><a class="btn secondary" href="#studio/box">雷切箱體設計</a></div><h3>設計草圖</h3><div id="e8SketchBoard"></div>';
 const value=(e,a,b)=>e8clamp(+e.value||0,a,b);
 function metrics(){let sum=weights.reduce((x,y)=>x+y,0);for(let j=0;j<3;j++)$('#e8Score'+j,d).textContent=sum?(scores.reduce((n,row,i)=>n+row[j]*weights[i],0)/sum).toFixed(2):'—';let cost=bom.reduce((v,a)=>v+a[1]*a[2],0);$('#e8Cost',d).textContent='預估 '+cost.toFixed(2)+' 元';bom.forEach((a,i)=>{let e=$('#e8Sub'+i,d);if(e)e.textContent=(a[1]*a[2]).toFixed(2)})}
 function drawBom(){$('#e8Bom',d).innerHTML=bom.map((a,i)=>'<tr>'+a.map((v,j)=>'<td><input aria-label="'+['材料','數量','單價'][j]+'" '+(j?'type="number" min="0" step="0.01"':'')+' data-bom="'+i+'-'+j+'" value="'+esc(v)+'"></td>').join('')+'<td id="e8Sub'+i+'"></td></tr>').join('');$$('[data-bom]',d).forEach(e=>e.oninput=()=>{let [i,j]=e.dataset.bom.split('-').map(Number);bom[i][j]=j?value(e,0,1000000):e.value;metrics()});metrics()}
 $$('[data-name]',d).forEach(e=>e.oninput=()=>names[+e.dataset.name]=e.value);
 $$('[data-weight]',d).forEach(e=>e.oninput=()=>{weights[+e.dataset.weight]=value(e,0,100);metrics()});
 $$('[data-score]',d).forEach(e=>e.oninput=()=>{let [i,j]=e.dataset.score.split('-').map(Number);scores[i][j]=value(e,1,5);metrics()});
 $('#e8AddBom',d).onclick=()=>{if(bom.length<30){bom.push(['',1,0]);drawBom()}};
 function read(){return {...Object.fromEntries($$('[data-plan]',d).map(e=>[e.dataset.plan,e.value])),names,weights,scores,bom}}
 $('#e8SavePlan',d).onclick=()=>{save('grade8-planner',read());toast('已儲存國二設計專案')};$('#e8ExportPlan',d).onclick=()=>{let r=read();download('TechLab_國二設計專案.txt',fields.map(([k,n])=>n+'：'+r[k]).join('\n\n')+'\n\n方案與權重：'+JSON.stringify({names,weights,scores},null,2)+'\n材料表：\n'+bom.map(a=>a.join(' / ')).join('\n')+'\n'+$('#e8Cost',d).textContent+'\n草圖請另行下載。')};
 drawBom();sevenCreativeBoard($('#e8SketchBoard',d),8);
}
function e8CarGeometry(p){
 let L=p.length,W=p.width,holes=[];for(let x of [10,L-10])for(let y of [8,W-8])holes.push([x,y,p.hole/2]);return {L,W,holes};
}
function e8CarSVG(p){let {L,W,holes}=e8CarGeometry(p);return '<svg xmlns="http://www.w3.org/2000/svg" width="'+L+'mm" height="'+W+'mm" viewBox="0 0 '+L+' '+W+'"><title>TechLab 車架板設計草案（mm）</title><g fill="none" stroke="#000" stroke-width="0.1"><path d="M0 0 H'+L+' V'+W+' H0 Z"/>'+holes.map(([x,y,r])=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>').join('')+'</g></svg>'}
function e8CarDXF(p){let {L,W,holes}=e8CarGeometry(p),pairs=[0,'SECTION',2,'HEADER',9,'$INSUNITS',70,4,0,'ENDSEC',0,'SECTION',2,'ENTITIES',0,'LWPOLYLINE',8,'CUT_DRAFT',90,4,70,1];for(let [x,y] of [[0,0],[L,0],[L,W],[0,W]])pairs.push(10,x,20,y);for(let [x,y,r] of holes)pairs.push(0,'CIRCLE',8,'CUT_DRAFT',10,x,20,W-y,30,0,40,r);pairs.push(0,'ENDSEC',0,'EOF');return pairs.join('\n')+'\n'}
function e8CarDesigner(d){
 let p={length:150,width:75,diameter:56,hole:3,thick:3,...get('grade8-car-size',{})},parts=[{name:'TT 馬達',x:.26,y:.5,w:52,h:23,color:'#e4ae39'},{name:'電池盒',x:.68,y:.5,w:52,h:32,color:'#405b6d'}],sel=0,drag=null,view;
 const fields=[['length','車架長',150,100,220,1,'mm'],['width','車架寬',75,45,120,1,'mm'],['diameter','輪徑',56,35,85,1,'mm'],['thick','預計板厚',3,2,10,.1,'mm'],['hole','示意固定孔徑',3,2,6,.1,'mm']];
 d.innerHTML='<p class="muted">拖曳 TT 馬達或電池盒配置車架。固定孔為四角草案；實際馬達座、孔位、輪軸及接合尺寸須依零件量測另定。</p><div class="e8-layout"><div class="e8-stage"><canvas class="e8-canvas" id="e8CarCanvas" tabindex="0" aria-label="平面車架配置，拖曳元件，方向鍵移動所選元件"></canvas></div><div class="e8-controls">'+fields.map(([k,n,v,min,max,step,u])=>activitySlider('e8Car'+k,n,p[k],min,max,step,u)).join('')+'<div class="field"><label>移動元件</label><select id="e8Part"><option value="0">TT 馬達</option><option value="1">電池盒</option></select></div>'+activitySlider('e8PartX','元件水平位置',26,0,100,1,'%')+activitySlider('e8PartY','元件垂直位置',50,0,100,1,'%')+'<div class="info" id="e8CarStatus"></div></div></div><div class="actions"><button class="btn" id="e8CarSVG">下載車架板 SVG</button><button class="btn secondary" id="e8CarDXF">下載車架板 DXF</button><button class="btn secondary" id="e8CarData">下載配置與尺寸紀錄</button><button class="btn secondary" id="e8CarSave">儲存尺寸</button></div><p class="small muted">SVG／DXF 只有原大外框及四個固定孔，並不包含元件安裝孔、軸承槽或切縫補償。原大毫米圖檔仍須教師確認、量測、調整與試切，不能直接當成核可加工圖。</p>';
 const cv=$('#e8CarCanvas',d);
 const sync=()=>{for(let [k,v] of [['X',parts[sel].x],['Y',parts[sel].y]]){$('#e8Part'+k,d).value=Math.round(v*100);$('#e8Part'+k+'v',d).textContent=Math.round(v*100)}$('#e8Part',d).value=String(sel)};
 function draw(){let v=canvasCtx(cv);if(!v)return;let {c,w,h}=v,{L,W,holes}=e8CarGeometry(p),s=Math.min((w-88)/(L+8),(h-108)/(W+26)),x=(w-L*s)/2,y=(h-W*s)/2;view={x,y,s,w,h};sevenStage(c,w,h);c.fillStyle='#d4b184';c.fillRect(x,y,L*s,W*s);c.strokeStyle='#805d38';c.lineWidth=2;c.strokeRect(x,y,L*s,W*s);
  for(let [hx,hy,hr] of holes)dot(c,x+hx*s,y+hy*s,hr*s,'#f4f7f7','#805d38');
  for(let xx of [18,L-18]){line(c,[[x+xx*s,y-8*s],[x+xx*s,y+(W+8)*s]],'#6f8a96',2);for(let yy of [-8,W+2]){c.fillStyle='#334852';c.fillRect(x+(xx-p.diameter/2)*s,y+yy*s,p.diameter*s,6*s)}}
  for(let [i,a] of parts.entries()){let xx=x+(a.x*L-a.w/2)*s,yy=y+(a.y*W-a.h/2)*s;c.fillStyle=a.color;c.fillRect(xx,yy,a.w*s,a.h*s);c.strokeStyle=i===sel?'#207c73':'#6b7a81';c.lineWidth=i===sel?3:1;c.strokeRect(xx,yy,a.w*s,a.h*s);textC(c,a.name,xx+a.w*s/2,yy+a.h*s/2+4,i===0?'#334852':'#fff',12)}
  line(c,[[x,y-17],[x+L*s,y-17]],'#587481',1);textC(c,L+' mm',x+L*s/2,y-23,'#304d5b',12);line(c,[[x-16,y],[x-16,y+W*s]],'#587481',1);textC(c,W+' mm',x-19,y+W*s/2,'#304d5b',11,'right');
  let outside=parts.some(a=>a.x*L-a.w/2<0||a.x*L+a.w/2>L||a.y*W-a.h/2<0||a.y*W+a.h/2>W),[a,b]=parts,overlap=Math.abs((a.x-b.x)*L)<(a.w+b.w)/2&&Math.abs((a.y-b.y)*W)<(a.h+b.h)/2;$('#e8CarStatus',d).textContent=outside||overlap?'配置提醒：'+(outside?'元件超出車架。':'')+(overlap?'元件可能重疊。':''):'元件外框暫未重疊；請確認實測零件、輪軸、孔位及固定方式。';
 }
 function point(e){let r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
 cv.onpointerdown=e=>{if(!view)return;let [x,y]=point(e);for(let i=parts.length-1;i>=0;i--){let a=parts[i],cx=view.x+a.x*p.length*view.s,cy=view.y+a.y*p.width*view.s;if(Math.abs(x-cx)<=a.w*view.s/2&&Math.abs(y-cy)<=a.h*view.s/2){sel=i;drag=e.pointerId;cv.setPointerCapture(drag);sync();draw();break}}};
 cv.onpointermove=e=>{if(drag!==e.pointerId)return;let [x,y]=point(e);parts[sel].x=e8clamp((x-view.x)/(p.length*view.s),0,1);parts[sel].y=e8clamp((y-view.y)/(p.width*view.s),0,1);sync();draw()};cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=()=>drag=null;
 cv.onkeydown=e=>{let a={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.02],ArrowDown:[0,.02]}[e.key];if(a){e.preventDefault();parts[sel].x=e8clamp(parts[sel].x+a[0],0,1);parts[sel].y=e8clamp(parts[sel].y+a[1],0,1);sync();draw()}};
 fields.forEach(([k])=>$('#e8Car'+k,d).oninput=e=>{p[k]=+e.target.value;$('#e8Car'+k+'v',d).textContent=p[k];draw()});
 $('#e8Part',d).onchange=e=>{sel=+e.target.value;sync();draw()};for(let [k,prop] of [['X','x'],['Y','y']])$('#e8Part'+k,d).oninput=e=>{parts[sel][prop]=+e.target.value/100;sync();draw()};
 $('#e8CarSVG',d).onclick=()=>download('TechLab_車架板_設計草案.svg',e8CarSVG(p),'image/svg+xml');$('#e8CarDXF',d).onclick=()=>download('TechLab_車架板_設計草案.dxf',e8CarDXF(p),'application/dxf');
 $('#e8CarData',d).onclick=()=>download('TechLab_車架配置紀錄.txt',fields.map(([k,n,,,,,u])=>n+'：'+p[k]+' '+u).join('\n')+'\n'+parts.map(a=>a.name+'：中心距左上 '+(a.x*p.length).toFixed(1)+', '+(a.y*p.width).toFixed(1)+' mm；示意外框 '+a.w+' × '+a.h+' mm').join('\n')+'\n'+$('#e8CarStatus',d).textContent);
 $('#e8CarSave',d).onclick=()=>{save('grade8-car-size',p);toast('已儲存車架尺寸')};sync();draw();labResize(draw);
}
function mountGrade8Practice(d,p){
 if(p.mode==='joint'){d.innerHTML='<div id="e8ProjectModel"></div><h3>配合與切縫</h3><div id="e8ProjectJoin"></div><div class="actions"><a class="btn" href="#studio/box">開啟雷切箱體設計工坊</a></div>';e8Lab($('#e8ProjectModel',d),['join']);labJoint($('#e8ProjectJoin',d))}
 else if(p.mode==='motorcar'){d.innerHTML='<div id="e8ProjectModel"></div><h3>車架尺寸與元件配置</h3><div id="e8ProjectCar"></div>';e8Lab($('#e8ProjectModel',d),['motorcar','motorCut']);e8CarDesigner($('#e8ProjectCar',d))}
 else e8Lab(d,[p.mode]);
}
const e8Handlers={
 systemFlow8:e8System,planner8:e8Planner,carDesigner8:e8CarDesigner,caliper8:e8Caliper,materialTest8:d=>e8Lab(d,['material','join']),machineRoom8:e8MachineRoom,maintenance8:e8Maintenance,energyModels8:d=>e8Lab(d,['solar','wind','hydro','hand','solarcar','bristle']),powerCycle8:d=>e8Lab(d,['cycle']),motorCut8:d=>e8Lab(d,['motorCut','motorcar']),transportModels8:d=>e8Lab(d,['motorcar','solarcar','rubber','pullback','sail','watercar','beast']),fluidEngine8:d=>e8Lab(d,['hydraulic','pneumatic','engine']),cityMix8:e8City
};
const mountLessonLabBefore8=mountLessonLab;
mountLessonLab=function(t,mode,d){return e8Handlers[mode]?e8Handlers[mode](d):mountLessonLabBefore8(t,mode,d)};
