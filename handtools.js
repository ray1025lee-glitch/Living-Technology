// Simplified, original interactive workshop diagrams. Physical procedures require teacher supervision.
function handToolLab(area){
 let selected=0, state={}, viewMode='student', camera={yaw:-.28,pitch:.72,dist:270,labels:true};
 let demoFrame=0,demoPlaying=false,demoTime=0,demoStart=0,demoBase=null,lastPaint=0;
 const DEMO_DURATION=8500;

 const toolState=()=>({progress:0,angle:0,attached:false,backer:false,clamped:false,opened:false,locked:false,overhang:false,stroke:0,curve:false,reverse:false,tension:false,shape:'平銼',grit:80,marked:null});
 state=toolState();
 area.innerHTML='<p class="muted">從學生站在工作桌前的視角觀察立體工具，也能自由旋轉模型、播放動畫，或切換 2D 圖解。所有操作都是數位示意，實體操作須由教師指導。</p><div class="hand-picker" aria-label="手工具清單">'+handToolCatalog.map((t,i)=>'<button class="hand-pick" data-hand="'+i+'"><span>'+t.category+'</span><strong>'+t.name+'</strong></button>').join('')+'</div><div class="hand-layout"><div><div class="workshop-viewport"><div class="workshop-toolbar"><div class="workshop-views" aria-label="觀察視角"><button data-hand-view="student" class="active" aria-pressed="true">學生視角</button><button data-hand-view="orbit" aria-pressed="false">自由觀察</button><button data-hand-view="top" aria-pressed="false">俯視</button><button data-hand-view="2d" aria-pressed="false">2D 圖解</button></div><div class="workshop-view-options"><label class="checkbox-row"><input type="checkbox" id="handLabels" checked>部位標示</label><div><button id="handZoomOut" class="btn secondary smallbtn" aria-label="縮小 3D 模型">−</button><button id="handZoomIn" class="btn secondary smallbtn" aria-label="放大 3D 模型">＋</button></div></div></div><div class="hand-visual workshop-canvas"><canvas id="handCanvas" aria-label="立體工作台互動操作示意" tabindex="0"></canvas><span class="hand-visual-note" id="handViewHint">學生視角 · 拖曳操作模型</span></div><div class="workshop-demo"><div class="workshop-demo-head"><div><strong>3D 動畫示範</strong><p id="handDemoTitle" class="small muted">播放動畫，觀察工具構造與操作原理。</p></div><div class="actions"><button id="handDemoPlay" class="btn smallbtn">播放示範</button><button id="handDemoReset" class="btn secondary smallbtn">重播</button></div></div><div class="demo-scrub"><input id="handDemoSeek" type="range" min="0" max="100" step="1" value="0" aria-label="示範動畫進度"><span id="handDemoPercent">0%</span></div></div></div><div id="handControls" class="hand-controls"></div><div id="handFeedback" class="info" aria-live="polite"></div></div><aside class="hand-reference" id="handReference"></aside></div>';
 const canvas=$('#handCanvas',area),ctrl=$('#handControls',area),feedback=$('#handFeedback',area);
 const getKind=()=>handToolCatalog[selected].id, isSaw=k=>k==='studentSaw'||k==='foldSaw';
 function stopDemo(){if(demoFrame)cancelAnimationFrame(demoFrame);demoFrame=0;demoPlaying=false;$('#handDemoPlay',area).textContent=demoTime>=1?'播放示範':'繼續播放';}
 function setView(mode){
  viewMode=mode;
  if(mode==='student')Object.assign(camera,isSaw(getKind())?{yaw:getKind()==='foldSaw'?.65:1.0,pitch:.48,dist:getKind()==='studentSaw'?375:310}:{yaw:-.28,pitch:.72,dist:270});
  if(mode==='top')Object.assign(camera,{yaw:0,pitch:1.48,dist:isSaw(getKind())?390:355});
  $$('[data-hand-view]',area).forEach(b=>{const active=b.dataset.handView===mode;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
  $('#handLabels',area).disabled=mode==='2d';$('#handZoomIn',area).disabled=mode==='2d';$('#handZoomOut',area).disabled=mode==='2d';
  canvas.style.cursor=mode==='orbit'?'grab':isSaw(getKind())?'ns-resize':'ew-resize';
  $('#handViewHint',area).textContent=mode==='orbit'?'自由觀察 · 拖曳旋轉模型，滾輪縮放':mode==='2d'?'2D 圖解 · 拖曳操作模型':mode==='top'?'俯視 · 拖曳操作模型':'學生視角 · 拖曳操作模型';
  if(isSaw(getKind())&&mode!=='orbit')$('#handViewHint',area).textContent=mode==='2d'?'2D 安全配置圖 · 以滑桿操作': '安全配置完成後，可上下拖曳示意往復';
  draw();
 }
 function updateDemoDisplay(title){
  const titleEl=$('#handDemoTitle',area),msg=title||'播放動畫，觀察工具構造與操作原理。';if(titleEl.textContent!==msg)titleEl.textContent=msg;
  $('#handDemoSeek',area).value=Math.round(demoTime*100);
  $('#handDemoPercent',area).textContent=Math.round(demoTime*100)+'%';
 }
 function freshDemoBase(){return {...toolState(),shape:state.shape,grit:state.grit,curve:state.curve,reverse:state.reverse}}
 function syncControls(){
  $$('[data-range]',ctrl).forEach(el=>el.value=state[el.dataset.range]);
  $$('[data-toggle]',ctrl).forEach(el=>el.checked=!!state[el.dataset.toggle]);
  $$('[data-opt]',ctrl).forEach(el=>el.classList.toggle('active',String(state[el.dataset.opt])===el.dataset.value));
 }
 function seekDemo(time){
  demoTime=Math.max(0,Math.min(1,time));if(!demoBase)demoBase=freshDemoBase();
  const frame=workshopDemoState(getKind(),demoTime,demoBase);state=frame.state;syncControls();updateDemoDisplay(frame.label);draw();
 }
 function manualMode(){
  stopDemo();demoTime=0;demoBase=null;delete state.demoMotion;delete state.foldBlend;delete state.bitBlend;
  $('#handDemoPlay',area).textContent='播放示範';updateDemoDisplay('自由操作 · 可隨時播放示範。');
 }
 function playDemo(restart=false){
  if(demoPlaying&&!restart){stopDemo();return}
  stopDemo();
  if(restart||demoTime>=1||!demoBase){demoBase=freshDemoBase();demoTime=0;}
  if(viewMode==='2d')setView('student');
  demoPlaying=true;$('#handDemoPlay',area).textContent='暫停';
  demoStart=performance.now()-demoTime*DEMO_DURATION;lastPaint=0;
  const tick=now=>{
   if(!demoPlaying)return;
   const t=Math.min(1,(now-demoStart)/DEMO_DURATION);
   if(now-lastPaint>=34||t>=1){lastPaint=now;seekDemo(t)}
   if(t>=1){demoPlaying=false;demoFrame=0;$('#handDemoPlay',area).textContent='播放示範';return}
   demoFrame=requestAnimationFrame(tick);
  };
  demoFrame=requestAnimationFrame(tick);
 }
 function zoomBy(f){if(viewMode==='2d')return;camera.dist=Math.max(isSaw(getKind())?235:210,Math.min(540,camera.dist*f));draw()}

 const field=(key,label,min,max,step=1)=>'<div class="field"><label for="hand-'+key+'">'+label+' <b id="hand-val-'+key+'"></b></label><input id="hand-'+key+'" data-range="'+key+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+state[key]+'"></div>';
 const toggle=(key,label)=>'<label class="checkbox-row"><input type="checkbox" data-toggle="'+key+'" '+(state[key]?'checked':'')+'>'+label+'</label>';
 const choices=(key,items)=>'<div class="materialrow">'+items.map(([value,label])=>'<button data-opt="'+key+'" data-value="'+value+'" class="'+(String(state[key])===String(value)?'active':'')+'">'+label+'</button>').join('')+'</div>';
 function controls(){
  const t=handToolCatalog[selected], k=t.id;
  let h='';
  if(k==='drill')h='<h3>鑽頭拆裝與鑽孔</h3>'+toggle('attached','鑽頭已裝入夾頭（數位模擬）')+toggle('backer','放入墊木')+toggle('clamped','放入 C 型夾固定')+field('angle','鑽頭與垂直方向的偏角（°）',-25,25)+field('progress','搖柄轉動／鑽孔進度',0,100);
  if(isSaw(k)){
   h='<h3>安全配置：先固定，再鋸切</h3><div class="saw-setup">'+toggle('backer','工件下方放置墊木')+toggle('overhang','整條鋸線移出桌板與墊木邊緣')+toggle('clamped','使用 C 型夾固定支承側')+(k==='studentSaw'?toggle('attached','鋸條已安裝')+toggle('tension','鋸條方向及張力已確認（模擬）'):toggle('opened','鋸片已展開')+toggle('locked','定位／鎖定已確認（模擬）'))+'</div><div class="saw-status" id="sawStatus" role="status"></div>';
   if(k==='studentSaw')h+=choices('curve',[[false,'直線'],[true,'緩曲線']]);
   h+=field('stroke',k==='studentSaw'?'鋸條上下往復':'沿鋸片長軸往復',-100,100)+field('progress',k==='studentSaw'?'沿鋸線推進（保留未切斷部分）':'直線鋸入深度（保留未切斷部分）',0,100)+'<p class="small muted">配戴護目鏡，檢查木料及鋸具。數位配置不是實體安全許可。末段停止，請教師確認餘料的支承及手部位置。</p>';
  }
  if(k==='ruler')h='<h3>量測木材長度</h3>'+field('angle','移動直尺零點（mm）',-20,20)+choices('shape',[['mm','毫米 mm'],['cm','公分 cm']])+'<p class="small muted">木板長度固定；比較兩端讀值相減，以及零點對齊後的直接讀值。</p>';
  if(k==='square')h='<h3>以直角規畫垂直線</h3>'+field('progress','沿木板邊緣移動尺座',0,100)+field('angle','尺座偏轉角度（°）',-20,20)+'<div class="actions"><button class="btn secondary smallbtn" data-hand-action="align">尺座貼齊基準邊</button><button class="btn smallbtn" data-hand-action="mark">沿尺身畫線</button></div>';
  if(k==='backer')h='<h3>有無墊木的對照</h3>'+toggle('backer','在木板下方放入墊木')+toggle('clamped','用 C 型夾固定')+field('progress','鑽孔示意進度',0,100);
  if(k==='pliers')h='<h3>夾持及彎折模型</h3>'+field('progress','鉗嘴閉合程度',0,100)+field('angle','線材彎折角度（°）',0,90);
  if(k==='cutters')h='<h3>斜口鉗剪切線材</h3>'+field('progress','鉗嘴閉合程度',0,100)+'<p class="small muted">僅示意適合工具規格且未通電的線材。</p>';
  if(k==='clamp')h='<h3>調整螺桿與固定工件</h3>'+toggle('backer','搭配墊木')+field('progress','旋轉旋柄／壓頭移動',0,100);
  if(k==='file')h='<h3>銼刀形狀及表面修整</h3>'+choices('shape',[['平銼','平銼'],['半圓銼','半圓銼'],['圓銼','圓銼']])+field('progress','銼削進度（示意）',0,100);
  if(k==='sandpaper')h='<h3>比較砂紙粒度及磨痕</h3>'+choices('grit',[[80,'#80 粗磨'],[120,'#120 整平'],[180,'#180 細磨'],[240,'#240 細緻修整']])+field('progress','研磨進度（示意）',0,100)+'<p class="small muted">同一粒度標準下，號數越大通常越細。依材料與作品需求由粗至細選擇，不必每次使用所有號數。</p>';
  ctrl.innerHTML=h+'<button data-hand-action="reset" class="btn secondary smallbtn">重設此工具</button>';
  $$('[data-range]',ctrl).forEach(el=>el.oninput=()=>{manualMode();state[el.dataset.range]=Number(el.value);draw()});
  $$('[data-toggle]',ctrl).forEach(el=>el.onchange=()=>{manualMode();state[el.dataset.toggle]=el.checked;draw()});
  $$('[data-opt]',ctrl).forEach(el=>el.onclick=()=>{manualMode();const key=el.dataset.opt,v=el.dataset.value;state[key]=key==='grit'?Number(v):key==='curve'?v==='true':v;if(key==='curve'){state.progress=0;state.stroke=0}controls();draw()});
  $$('[data-hand-action]',ctrl).forEach(el=>el.onclick=()=>{manualMode();if(el.dataset.handAction==='reset'){state=toolState();if(k==='ruler')state.shape='mm';controls()}else if(el.dataset.handAction==='align'){state.angle=0;$('#hand-angle').value=0}else if(el.dataset.handAction==='mark'){state.marked={p:state.progress,angle:state.angle}}draw()});
 }
 function select(i){
  stopDemo();demoTime=0;demoBase=null;selected=i;state=toolState();$('#handDemoPlay',area).textContent='播放示範';updateDemoDisplay();if(handToolCatalog[i].id==='ruler')state.shape='mm';
  const t=handToolCatalog[selected];
  $$('[data-hand]',area).forEach(b=>{const yes=+b.dataset.hand===i;b.classList.toggle('active',yes);b.setAttribute('aria-pressed',String(yes))});
  $('#handReference',area).innerHTML='<span class="small muted">'+esc(t.category)+'</span><h2>'+esc(t.name)+'</h2><h3>構造辨識</h3><p>'+esc(t.parts)+'</p><h3>操作、用途與安全</h3><p>'+esc(t.description)+'</p>'+(isSaw(t.id)?'<div class="info small">校內實際鋸具型號、齒向、夾具及餘料支承須由教師確認。未經指導不得模仿實體操作。</div>':'');
  controls();setView(viewMode==='2d'?'2d':'student');
 }
 function draw(){
  if(isSaw(getKind())){const a=workshopSawConfig(getKind(),state);if(!a.ready){state.progress=0;state.stroke=0;}for(const key of ['progress','stroke']){const el=$('#hand-'+key,ctrl);if(el){el.disabled=!a.ready;el.value=state[key]}}const status=$('#sawStatus',ctrl);if(status){status.className='saw-status '+(a.ready?'ready':'blocked');status.textContent=a.ready?'配置齊全（僅模型）・可觀察鋸切':'禁止鋸切・'+a.missing.join('、')}}
  if(['drill','backer'].includes(getKind())){const a=state.backer&&state.clamped&&(getKind()==='backer'||(state.attached&&Math.abs(state.angle)<=4)),el=$('#hand-progress',ctrl);if(!a)state.progress=0;if(el){el.disabled=!a;el.value=state.progress;}}
  let ctx=canvasCtx(canvas);if(!ctx)return;
  const {c,w,h}=ctx;c.clearRect(0,0,w,h);gridBg(c,w,h,22,'#a9c3cf25');
  const scale=Math.min(w/600,h/340);c.save();c.translate((w-600*scale)/2,(h-340*scale)/2);c.scale(scale,scale);
  const s=state,k=handToolCatalog[selected].id, p=s.progress/100;
  const block=(x,y,ww,hh,color='#d4ae76')=>{hwRound(c,x,y,ww,hh,4,color,'#8e6945',1.3);if(color==='#d4ae76')for(let j=0;j<6;j++){let yy=y+6+(hh-12)*j/5;hwLine(c,[[x+4,yy],[x+ww-4,yy]],'#ad82544d',1)}};
  const label=(str,x,y,sz=14,color='#29485d')=>textC(c,str,x,y,color,sz);
  const steel=c.createLinearGradient(0,-20,0,25);steel.addColorStop(0,'#e5edf1');steel.addColorStop(.5,'#9db2c0');steel.addColorStop(1,'#597687');
  // Side-view clamp: upper fixed pad touches the workpiece, lower screw pad approaches the underside.
  const clampPic=(x,top,bottom,close=1)=>{c.save();c.strokeStyle='#446879';c.lineWidth=13;c.beginPath();c.moveTo(x,top-11);c.lineTo(x-31,top-11);c.quadraticCurveTo(x-49,top-11,x-49,top+8);c.lineTo(x-49,bottom+12);c.quadraticCurveTo(x-49,bottom+27,x-30,bottom+27);c.lineTo(x,bottom+27);c.stroke();hwRound(c,x-15,top-8,30,8,3,steel,'#466475',1);const pad=bottom+(1-close)*18;hwLine(c,[[x,bottom+38],[x,pad+5]],'#4e6675',7);hwRound(c,x-14,pad,28,8,3,steel,'#466475',1);hwLine(c,[[x-20,bottom+38],[x+20,bottom+38]],'#4e6675',5);c.restore()};
  const tooth=(x,y,flip)=>poly(c,[[x,y],[x+(flip?3:6),y+7],[x+9,y]],'#8ea3b0','#435c6d',.7);
  const drawRuler=(x,y)=>{hwRound(c,x,y,320,42,3,'#f3d398','#9a7943',1.4);for(let i=0;i<=100;i++){let xx=x+10+i*3;hwLine(c,[[xx,y],[xx,y+(i%10===0?23:i%5===0?16:9)]],'#514d3e',1);if(i%10===0)label(String(s.shape==='cm'?i/10:i),xx,y+36,10)}label(s.shape==='cm'?'cm':'mm',x+305,y-8,12)};
  let msg='';
  if(k==='drill'||k==='backer'||k==='clamp'){
   block(150,267,374,30,'#a8b7bd');label('工作桌',300,287,14);
   const by=s.backer?226:246;block(159,by,282,20);label('木板',300,by+15,12);
   if(s.backer){block(148,246,304,20,'#ad875f');label('墊木',300,261,12,'#fff')}
   if(s.clamped||k==='clamp'){clampPic(180,by,297,k==='clamp'?p:1);label('C 型夾',105,by-26,13)}
   if(k==='clamp'){
    msg=p>.74?'壓頭已靠近工件。模型只示意固定狀態；實際夾持力及位置由教師確認。':'旋柄改變螺桿位置，壓頭逐步接近工件；觀察工件與墊木的支承。';label('轉動旋柄 · 壓頭移動',300,82,18);
   }else{
    let ready=s.clamped&&s.backer&&(k==='backer'||(s.attached&&Math.abs(s.angle)<=4));
    let travel=ready?p*56:0;
    c.save();c.translate(300,83+travel);c.rotate((k==='drill'?s.angle:0)*Math.PI/180);
    if(k==='drill'){
     hwRound(c,-17,-110,34,43,12,'#92623c','#654729',1.5);
     hwRound(c,-15,-67,30,88,8,steel,'#4f6879');dot(c,0,-20,36,'#6f9bac','#355d71');dot(c,0,-20,25,'#d0e0e5','#426a7a');let ang=p*Math.PI*10;hwLine(c,[[0,-20],[Math.cos(ang)*45,-20+Math.sin(ang)*45],[Math.cos(ang)*53,-20+Math.sin(ang)*53]],'#456676',7);dot(c,Math.cos(ang)*53,-20+Math.sin(ang)*53,9,'#a87845','#6c4b2e');
     hwRound(c,-18,21,36,24,5,'#677e8a','#334d5c');label('夾頭',55,39,12);
    }
    if(s.attached||k==='backer'){let len=68;hwLine(c,[[0,45],[0,45+len]],'#536c79',7);for(let j=0;j<6;j++)hwLine(c,[[-4,47+j*9],[4,51+j*9]],'#d8e6ec',2);poly(c,[[-4,108],[0,119],[4,108]],'#536c79','#4b636d');label('鑽頭',38,75,12)}
    else{hwLine(c,[[70,53],[70,117]],'#617d8b',7);label('待裝鑽頭',115,87,12)}
    c.restore();
    if(p>.43&&ready){dot(c,300,by+3,5,'#634930');if(p>.86&&!s.backer)poly(c,[[290,by+19],[296,by+31],[300,by+25],[305,by+34],[311,by+19]],'#9b6f43','#8b5d38')}
    label(k==='drill'?'保持鑽頭軸線垂直桌面':'觀察木板背面支承',365,320,14);
    msg=k==='backer'?(ready?'墊木支承鑽孔出口並保護工作桌。':'先放墊木並固定工件；未配置時禁止模擬鑽孔。'):(ready?'條件已在模擬中對齊，可觀察搖柄與鑽孔進度。':'請觀察鑽頭安裝、墊木、工件固定及垂直角度；模型不會在未齊全時推進鑽孔。');
   }
  }
  else if(isSaw(k)){
   // Plan and side section are generated from exactly the same coordinates as the 3D scene.
   const a=workshopSawConfig(k,s),X=x=>40+(x+60)*1.65,Z=z=>38+z*.73;
   label('俯視配置｜工件、墊木、桌邊及鋸線',300,22,15);
   block(X(-60),Z(0),X(140)-X(-60),Z(85)-Z(0),'#a8b7bd');
   if(s.backer){block(X(a.xMin),Z(a.zMin-6),X(a.backerMax)-X(a.xMin),Z(a.zMax+6)-Z(a.zMin-6),'#aa8157');label('墊木',X(a.xMin+22),Z(a.zMin-10),11)}
   block(X(a.xMin),Z(a.zMin),X(a.xMax)-X(a.xMin),Z(a.zMax)-Z(a.zMin));
   label('工件',X(a.xMin+12),Z((a.zMax+a.zMin)/2),12);
   hwLine(c,[[X(140),Z(0)-4],[X(140),Z(85)+8]],'#344b52',3);label('桌邊',X(140),Z(85)+22,12);
   c.setLineDash([5,4]);hwLine(c,Array.from({length:51},(_,i)=>{let v=a.point(i/50);return [X(v[0]),Z(v[2])]}),a.clear?'#206e5d':'#b74737',3);c.setLineDash([]);
   if(s.clamped){hwRound(c,X(a.clampX)-10,Z(a.clampZ)-9,20,25,3,'#497a73','#254f49');label('C 型夾',X(a.clampX),Z(a.clampZ)+31,12)}
   if(a.ready&&!a.fold){
    const q=p*.94,v=a.point(q),tangent=a.point(Math.min(1,q+.002)),dx=v[0]-tangent[0],dz=v[2]-tangent[2],norm=Math.hypot(dx,dz)||1;
    const back=[v[0]+dx/norm*103,v[2]+dz/norm*103];
    c.setLineDash([4,3]);hwLine(c,[[X(v[0]),Z(v[2])],[X(back[0]),Z(back[1])]],'#546c85',2);c.setLineDash([]);
    dot(c,X(v[0]),Z(v[2]),3.5,'#34495b');dot(c,X(back[0]),Z(back[1]),3.5,'#34495b');
    label('鋸條與鋸背同平面',Math.min(515,X(back[0])-68),Math.min(176,Z(back[1])-9),11);
   }
   const [cut]=a.point(.5);label(a.clear?'桌外鋸線':'桌內禁止鋸切',Math.min(545,X(cut)+62),Z(4),12,a.clear?'#206e5d':'#ae372a');
   label('側視剖面｜確認鋸線下方淨空',300,190,15);
   const D=270,Y=y=>D-y*1.6;
   block(X(-60),Y(0),X(140)-X(-60),24,'#a8b7bd');
   if(s.backer)block(X(a.xMin),Y(9),X(a.backerMax)-X(a.xMin),14.4,'#a97d52');
   block(X(a.xMin),Y(a.top),X(a.xMax)-X(a.xMin),(a.top-a.base)*1.6);
   if(s.clamped){hwRound(c,X(a.clampX)-9,Y(a.top)-8,18,8,2,'#4e7a76','#345e5b');hwRound(c,X(a.clampX)-9,Y(0)+24,18,6,2,'#8499a5','#456575');hwLine(c,[[X(a.clampX),Y(0)+30],[X(a.clampX),Y(0)+39]],'#3c5b61',3)}
   hwLine(c,[[X(140),Y(0)],[X(140),Y(0)+24]],'#344b52',3);
   const cutX=a.point(a.fold?0:p*.94)[0];c.setLineDash([4,4]);hwLine(c,[[X(cutX),Y(a.top)-5],[X(cutX),Y(0)+48]],a.clear?'#267c67':'#b74737',2);c.setLineDash([]);
   label(a.clear?'鋸切下方淨空':'鋸線撞桌：禁止',Math.min(520,X(cutX)+50),Y(0)+53,12,a.clear?'#206e5d':'#ae372a');
   if(a.ready){
    const bladeX=X(cutX),yy=Y(a.top)-13+(s.stroke||0)*.12;
    if(!a.fold){hwLine(c,[[bladeX,yy-20],[bladeX,Math.min(yy+10,Y(a.top))]],'#60747d',3);hwLine(c,[[bladeX,Y(a.base)],[bladeX,Y(a.base)+27+(s.stroke||0)*.12]],'#60747d',3);label('上下往復',bladeX+56,yy-11,12)}
    else{label('沿鋸片長軸往復（垂直紙面）',300,322,11)}
   }
   msg=workshopSawMessage(k,s);
  }
  else if(k==='ruler'){
   block(180,108,180,86);label('待量測木板',270,153,17);drawRuler(170+s.angle*3,208);
   let a=-s.angle,b=60-s.angle;
   const unit=s.shape==='cm'?'cm':'mm',val=n=>s.shape==='cm'?(n/10).toFixed(1):String(n);
   label('起點',180,94);label('終點',360,94);hwLine(c,[[180,101],[180,208]],'#2c846f',1.5);hwLine(c,[[360,101],[360,208]],'#2c846f',1.5);
   msg=s.angle>0?'零點已超過木板起點；將尺往左移，讓兩端都能對應刻度。':s.angle===0?'零點對齊木板起點，直接讀出 '+val(60)+' '+unit+'。':'讀值差：'+val(b)+' − '+val(a)+' = '+val(60)+' '+unit+'。比較零點對齊與非零起點的量測。';
  }
  else if(k==='square'){
   block(105,86,390,185);const x=145+p*310,y=263;
   if(s.marked){let ang=s.marked.angle*Math.PI/180,xx=145+s.marked.p/100*310;hwLine(c,[[xx,264],[xx+Math.sin(ang)*163,264-Math.cos(ang)*163]],'#2c7c71',3)}
   c.save();c.translate(x,y);c.rotate(s.angle*Math.PI/180);hwRound(c,-40,-1,80,24,2,'#a77640','#785333',1.5);hwRound(c,-7,-173,25,174,3,steel,'#547282');for(let j=0;j<15;j++)hwLine(c,[[11,-164+j*11],[18,-164+j*11]],'#526e7b',1);c.restore();label('木板基準邊',300,292,13);
   msg=s.angle===0?'尺座貼合基準邊時，沿尺身畫出的線與基準邊呈 90°。':'尺座偏離基準邊 '+Math.abs(s.angle)+'°，畫線可能不再垂直。';
  }
  else if(k==='pliers'||k==='cutters'){
   const isCut=k==='cutters',open=(1-p)*.34;
   const cy=168;
   c.save();c.translate(300,cy);
   const bent=k==='pliers'&&p>.65?s.angle:0;
   const wy=isCut?-51:-92;
   if(isCut&&p>.92){hwLine(c,[[-150,wy],[-9,wy]],'#9a713a',5);hwLine(c,[[9,wy],[150,wy-10]],'#9a713a',5)}
   else{hwLine(c,[[-150,wy],[0,wy],[Math.cos(bent*Math.PI/180)*65,wy-Math.sin(bent*Math.PI/180)*65]],'#a47b44',5)}
   for(const sign of [-1,1]){
    c.save();c.rotate(sign*open);c.scale(sign,1);hwRound(c,6,10,31,145,14,'#287e70','#1d5c53',2);poly(c,[[0,3],[8,-17],[isCut?22:14,isCut?-62:-103],[isCut?-1:-2,isCut?-66:-110],[-5,-13]],steel,'#506c7a',1.4);c.restore();
   }
   dot(c,0,0,12,'#a4b8c1','#4b6574');c.restore();label(isCut?'斜向刃口':'細長鉗嘴',300,36,14);
   msg=isCut?(p>.92?'剪斷狀態：刃口適用於符合規格的線材。':'移動鉗嘴，觀察刃口接近線材的姿態。'):(p>.65?'夾住模型線材後，可調整彎折角度。':'鉗嘴開合；觀察細長鉗嘴與轉軸。');
  }
  else{
   block(95,132,410,116);
   if(k==='file'){
    const amplitude=8*(1-p);let coords=Array.from({length:51},(_,i)=>[95+i*8.2,132+Math.sin(i*2.3)*amplitude]);poly(c,[[95,248],...coords,[505,248]],'#d4ae76','#966e48');c.save();c.translate(170+p*190,113);hwRound(c,-100,-20,90,35,13,'#a56c3b','#795338');hwRound(c,-12,-13,190,s.shape==='圓銼'?17:27,3,steel,'#526978');for(let j=0;j<24;j++)hwLine(c,[[-7+j*7,-10],[-2+j*7,9]],'#5f7b8a',.8);c.restore();label('木材邊緣 · '+s.shape,300,277,15);
    msg='銼刀主要修整局部輪廓。'+(s.shape==='平銼'?'平銼適用平面。':s.shape==='半圓銼'?'半圓銼可修整適合的弧面。':'圓銼適合部分孔洞或內弧面。')+' 進度僅示意，不代表實際尺寸。';
   }else{
    const grit=s.grit,texture=grit===80?5:grit===120?3.5:grit===180?2:1;
    for(let i=0;i<42;i++){let yy=140+(i*17)%98,xx=104+(i*97)%350;hwLine(c,[[xx,yy],[Math.min(499,xx+25+((i*31)%70)*(1-p)),yy+((i%3)-1)*texture]],'#866241'+(p>.7?'44':'77'),Math.max(.5,texture*(1-p*.75)))}
    c.save();c.translate(153+p*290,140);hwRound(c,-58,-43,116,48,8,'#aa7848','#795333');hwRound(c,-63,-5,126,12,3,'#6c6256','#514838');for(let i=0;i<70;i++){let x=-60+i*29%120,y=-3+i*7%8;dot(c,x,y,texture/2,'#c2b19a')}label('#'+grit,0,-55,16);c.restore();label('木材表面磨痕（定性示意）',300,277,14);
    msg='#'+grit+'：'+(grit===80?'粗粒度，適合初步修整。':grit===120?'中等粒度，常用於一般整平。':grit===180?'較細粒度，用於減少磨痕。':'細粒度，適用較細緻的表面處理。');
   }
  }
  c.restore();if(viewMode!=='2d'){c.save();renderWorkshop3D(c,w,h,k,s,camera);c.restore()}if(feedback.textContent!==msg)feedback.textContent=msg;
  $$('[data-range]',ctrl).forEach(el=>{const k=el.dataset.range;$('#hand-val-'+k).textContent=state[k]+(k==='progress'?'%':'')});
 }

 // Dragging: student/top/2D views adjust the tool; free observation moves the 3D camera instead.
 let drag=false,startX=0,startY=0,startValue=0,dragKey='',yawStart=0,pitchStart=0,orbitDrag=false;
 canvas.addEventListener('pointerdown',e=>{
  if(e.button!==undefined&&e.button!==0)return;
  orbitDrag=viewMode==='orbit';startX=e.clientX;startY=e.clientY;yawStart=camera.yaw;pitchStart=camera.pitch;
  if(!orbitDrag){const k=getKind();dragKey=isSaw(k)?'stroke':k==='ruler'?'angle':'progress';const el=$('#hand-'+dragKey,ctrl);if(!el||el.disabled)return;manualMode();startValue=state[dragKey];}
  drag=true;canvas.setPointerCapture(e.pointerId);
 });
 canvas.addEventListener('pointermove',e=>{
  if(!drag)return;
  if(orbitDrag){camera.yaw=yawStart-(e.clientX-startX)*.011;camera.pitch=Math.max(-.43,Math.min(1.48,pitchStart+(e.clientY-startY)*.009));draw();return}
  let el=$('#hand-'+dragKey,ctrl);if(!el||el.disabled)return;
  const min=+el.min,max=+el.max;state[dragKey]=Math.round(Math.min(max,Math.max(min,startValue+(dragKey==='stroke'?(startY-e.clientY)/Math.max(1,canvas.clientHeight):(e.clientX-startX)/Math.max(1,canvas.clientWidth))*(max-min))));el.value=state[dragKey];draw();
 });
 const stop=()=>drag=false;
 canvas.addEventListener('pointerup',stop);canvas.addEventListener('pointercancel',stop);canvas.addEventListener('lostpointercapture',stop);
 canvas.addEventListener('wheel',e=>{if(viewMode==='2d')return;e.preventDefault();zoomBy(Math.exp(e.deltaY*.0012))},{passive:false});
 canvas.addEventListener('keydown',e=>{
  if(viewMode==='orbit'&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();if(e.key==='ArrowLeft')camera.yaw-=.13;if(e.key==='ArrowRight')camera.yaw+=.13;if(e.key==='ArrowUp')camera.pitch=Math.min(1.48,camera.pitch+.1);if(e.key==='ArrowDown')camera.pitch=Math.max(-.43,camera.pitch-.1);draw();}
  if(e.key==='+'||e.key==='='){e.preventDefault();zoomBy(.90)}if(e.key==='-'){e.preventDefault();zoomBy(1.1)}
 });
 $$('[data-hand-view]',area).forEach(b=>b.onclick=()=>setView(b.dataset.handView));
 $('#handZoomIn',area).onclick=()=>zoomBy(.89);$('#handZoomOut',area).onclick=()=>zoomBy(1.12);
 $('#handLabels',area).onchange=e=>{camera.labels=e.currentTarget.checked;draw()};
 $('#handDemoPlay',area).onclick=()=>playDemo(false);$('#handDemoReset',area).onclick=()=>playDemo(true);
 $('#handDemoSeek',area).oninput=e=>{stopDemo();if(viewMode==='2d')setView('student');seekDemo(+e.currentTarget.value/100);$('#handDemoPlay',area).textContent=demoTime>=1?'播放示範':'繼續播放'};
 $$('[data-hand]',area).forEach(b=>b.onclick=()=>select(+b.dataset.hand));
 cleanups.push(()=>{if(demoFrame)cancelAnimationFrame(demoFrame);demoPlaying=false;demoFrame=0;});
 labResize(draw);select(0);
}
