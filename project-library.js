// V0.17 — three-grade project library. Existing project IDs and tools are kept.
// project-data.js supplies authored project plans and reference URLs, not third-party handouts.
const projectCollection = (() => {
 const map = new Map();
 for (const old of [...practice7,...practice8]) {
  const p = {...old,grade:old.grade||7};
  const k = projectKey(p);
  const patch = practiceSourcePatches[k]||{};
  Object.assign(p,patch);
  p.difficulty ||= (p.n===1?'基礎':'中階');
  if (!p.pending && !p.objectives) p.objectives=['國中'+gradeInfo[p.grade].full+'學生','完成'+p.title+'的觀察、設計與製作紀錄','提供原有數位操作工具、教師核可材料及安全指導',p.standard];
  p.sources ||= [];
  map.set(k,p);
 }
 for (const p of extraPractices) map.set(projectKey(p),p);
 return [...map.values()].sort((a,b)=>a.grade-b.grade||a.n-b.n);
})();
function projectGroupLabel(p){return topic(p.topic).title}
function projectListing(){return projectCollection}
function projectHref(p,teacher=false){return '#'+(teacher?'teacher-practice':'practice')+'/'+projectKey(p)}
function projectCatalogHref(teacher=false,g=0,t=''){return (teacher?'#teacher/projects':'#projects')+(g?'/'+g:'')+(t?'/'+t:'')}
function projectType(p){return p.newProject?'實作準備': '原有互動實作'}
function projectCardHTML(p,teacher=false){
 const key=projectKey(p);
 return '<article class="activity-card project-library-card">'+projectPhoto(p)+'<div class="activity-body"><div class="project-card-meta"><span>'+esc(gradeInfo[p.grade].name)+' · '+esc(key)+'</span><span>'+esc(p.difficulty)+'</span></div><h3><a href="'+projectHref(p,teacher)+'">'+esc(p.title)+'</a></h3><p>'+esc(p.summary)+'</p><div class="project-topic-name">'+esc(projectGroupLabel(p))+'</div><div class="project-card-bottom"><span class="small muted">'+projectType(p)+'</span><a class="btn smallbtn" href="'+projectHref(p,teacher)+'">'+(teacher?'查看備課':'查看實作')+'</a></div></div></article>';
}
projectCards=function(group=null,teacher=false){
 const projects=allPractices().filter(p=>!p.pending&&(typeof group==='number'?p.grade===group:group?p.topic===group:true));
 if (!projects.length) return '';
 const grade=typeof group==='number'?group:group?topic(group).grade:0;
 const unit=typeof group==='string'?group:'';
 const visible=projects.slice(0,6);
 return '<section class="card panel project-section"><div class="section-head project-section-heading"><div><h2>'+(unit?'本單元實作活動':grade?gradeInfo[grade].name+'實作活動':'實作活動')+'</h2><p>'+projects.length+' 項實作題材</p></div><a class="btn secondary smallbtn" href="'+projectCatalogHref(teacher,grade,unit)+'">查看全部</a></div><div class="project-grid project-unit-grid">'+visible.map(p=>projectCardHTML(p,teacher)).join('')+'</div>'+(projects.length>6?'<div class="actions"><a class="btn secondary" href="'+projectCatalogHref(teacher,grade,unit)+'">查看其餘 '+(projects.length-6)+' 項作品</a></div>':'')+'</section>';
};
function projectNormalize(s){return String(s??'').normalize('NFKC').toLowerCase().replace(/臺/g,'台').replace(/索馬[利立]/g,'索馬').trim()}
renderProjectCatalog=function(teacher=true,initialGrade=0,initialTopic=''){
 let grade=[7,8,9].includes(+initialGrade)?+initialGrade:0,unit=topics.some(t=>t.id===initialTopic&&(!grade||t.grade===grade))?initialTopic:'',page=1;
 const pageSize=12,projects=allPractices().filter(p=>!p.pending);
 app.innerHTML=uxTrail([[teacher?'備課總覽':'首頁',teacher?'#teacher/home':'#home'],['實作資源','']])+
 '<div class="ux-page-heading"><div><h1>實作資源</h1><p>依年級、課程單元與難度尋找作品，查看原理、材料與製作規劃。</p></div><div class="actions">'+(teacher?'<a class="btn secondary" href="TechLab_實作單元完整總表.csv" download>下載三年級實作總表</a>':'')+'</div></div>'+
 '<section class="card panel project-filter"><div class="ux-grade-filter" aria-label="年級篩選">'+[[0,'全部'],[7,'七年級'],[8,'八年級'],[9,'九年級']].map(([g,label])=>'<button type="button" class="ux-filter-btn" data-project-grade="'+g+'" aria-pressed="false">'+label+' <span class="project-count">'+projects.filter(p=>!g||p.grade===g).length+'</span></button>').join('')+'</div><div class="project-filter-fields"><div class="field"><label for="projectUnit">課程單元</label><select id="projectUnit"></select></div><div class="field"><label for="projectDifficulty">難度</label><select id="projectDifficulty"><option value="">不限</option><option>基礎</option><option>中階</option><option>進階</option></select></div><div class="field"><label for="projectSearch">搜尋題材</label><input id="projectSearch" type="search" placeholder="例如：仿生獸、電路、橋梁"></div>'+(teacher?'<div class="field"><label for="projectSource">來源</label><select id="projectSource"><option value="">不限</option><option value="training">研習與共備</option><option value="lesson">教案與教材</option><option value="all">有外部參考</option></select></div>':'')+'</div><div><button class="btn secondary smallbtn" id="projectClear">清除篩選</button></div></section>'+
 '<div class="ux-list-heading"><h2 id="projectResultHeading"></h2><p role="status" aria-live="polite" id="projectResultCount"></p></div><div class="project-grid project-library-grid" id="projectResults"></div><nav id="projectPager" class="project-pagination" aria-label="實作資源分頁"></nav>'+
 (teacher?'<section class="card panel project-reference-hub"><h2>教師研習與備課資源入口</h2><p>原始資料由各網站提供；資料夾的可下載性與使用授權依來源為準。</p><div class="project-resource-links">'+[
 ['宜蘭非專教師增能模組','https://sites.google.com/yle.ilc.edu.tw/techcourse/國中生活科技領域/未具專長教師增能模組'],
 ['臺南市科技教育資源網','https://techedu.tn.edu.tw/'],
 ['國中小科技領域微課程','https://techminicourse.mail.nknu.edu.tw/國中生活科技'],
 ['隔壁生科教室研習與作品','https://nxtc.ymtech.education/news'],
 ['機構、結構與能源動力教學分享','https://speakerdeck.com/learnenergy2/xie-yu-cang-lao-shi'],
 ['生活科技競賽指導研習','https://sites.google.com/nsysu.kksh.kh.edu.tw/living-technology/生活科技競賽'],
 ['高雄科技輔導員教案分享','https://sites.google.com/ceag.kh.edu.tw/ite/教案分享'],
 ['臺北教師e教材','https://tmrc.tiec.tp.edu.tw/']
 ].map(([name,url])=>'<a class="btn secondary smallbtn" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(name)+' ↗</a>').join('')+'</div><p class="small muted">高師大微課程網站標示 CC BY-NC-SA 4.0，個別教材仍需核對版權說明。其他來源未確認授權時僅保留連結。</p></section>':'');
 function sync(){
  $$('[data-project-grade]').forEach(b=>{let on=+b.dataset.projectGrade===grade;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});
  const list=topics.filter(t=>(!grade||t.grade===grade)&&projects.some(p=>p.topic===t.id));
  if(!list.some(t=>t.id===unit))unit='';
  $('#projectUnit').innerHTML='<option value="">所有課程單元</option>'+list.map(t=>'<option value="'+t.id+'">'+esc((grade?'':gradeInfo[t.grade].name+' · ')+t.title)+'</option>').join('');$('#projectUnit').value=unit;
 }
 function draw(scroll=false){
  const q=projectNormalize($('#projectSearch').value),diff=$('#projectDifficulty').value,source=$('#projectSource')?.value||'';
  const found=projects.filter(p=>{
    if(grade&&p.grade!==grade||unit&&p.topic!==unit||diff&&p.difficulty!==diff)return false;
    if(source==='training'&&!p.sources.some(s=>/研習|增能|共備|教師分享/.test(s.label+' '+s.evidence)))return false;
    if(source==='lesson'&&!p.sources.some(s=>/教案|教材|手冊|微課程/.test(s.label+' '+s.evidence)))return false;
    if(source==='all'&&!p.sources.length)return false;
    const words=projectNormalize([p.title,p.summary,projectGroupLabel(p),p.materials,projectKey(p),p.difficulty,...p.sources.map(s=>s.label)].join(' '));return q.split(/\s+/).every(k=>!k||words.includes(k));
  });
  const pages=Math.max(1,Math.ceil(found.length/pageSize));page=Math.min(page,pages);
  $('#projectResultHeading').textContent=unit?topic(unit).title:grade?gradeInfo[grade].full:'全部實作';
  $('#projectResultCount').textContent=found.length?('共 '+found.length+' 項 · '+((page-1)*pageSize+1)+'–'+Math.min(found.length,page*pageSize)+' 項'):'沒有符合的實作';
  $('#projectResults').innerHTML=found.length?found.slice((page-1)*pageSize,page*pageSize).map(p=>projectCardHTML(p,teacher)).join(''):'<div class="card panel project-empty">找不到符合的作品，請縮短關鍵字或清除篩選。</div>';
  $('#projectPager').innerHTML=pages>1?'<button class="btn secondary smallbtn" id="projectPrev" '+(page===1?'disabled':'')+'>上一頁</button><span>第 '+page+' / '+pages+' 頁</span><button class="btn secondary smallbtn" id="projectNext" '+(page===pages?'disabled':'')+'>下一頁</button>':'';
  const move=n=>{page+=n;draw(true)};if($('#projectPrev'))$('#projectPrev').onclick=()=>move(-1);if($('#projectNext'))$('#projectNext').onclick=()=>move(1);
  hydratePhotos($('#projectResults'));if(scroll)$('#projectResultHeading').scrollIntoView({block:'start',behavior:'instant'});
 }
 function change(){page=1;draw()}
 $$('[data-project-grade]').forEach(b=>b.onclick=()=>{grade=+b.dataset.projectGrade;unit='';sync();change()});
 $('#projectUnit').onchange=()=>{unit=$('#projectUnit').value;change()};$('#projectDifficulty').onchange=change;$('#projectSearch').oninput=change;if($('#projectSource'))$('#projectSource').onchange=change;
 $('#projectClear').onclick=()=>{grade=0;unit='';$('#projectDifficulty').value='';$('#projectSearch').value='';if($('#projectSource'))$('#projectSource').value='';sync();change()};
 sync();draw();
};
function projectReferenceHTML(p,teacher){
 if(!p.sources.length)return teacher?'<section class="card panel"><h3>參考來源</h3><p class="small muted">原有 TechLab 實作，暫無新增外部素材索引。</p></section>':'';
 return '<section class="card panel project-source-panel"><h3>原始教材與來源</h3><div class="project-source-list">'+p.sources.map(s=>'<div><a class="inline-link" href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(s.label)+' ↗</a><p class="small muted">'+esc(s.evidence)+'</p></div>').join('')+'</div><p class="small muted">來源僅供查閱與備課；本頁為 TechLab 原創實作準備，不是原教案逐字轉載。下載及改編權限依原站標示。</p></section>';
}
function projectLabLink(p,teacher){
 const labByTopic={drawing:'drawingPractice',safety:'handtools',materials:'materialOrbit7',mechanism:'mechanism3d',structure:'structure3d',techlife:'timeline7',creativity7:'creativeBoard7',transport:'transportModels8',energy:'energyModels8',fabrication8:'materialTest8',machine8:'machineRoom8',maintenance:'maintenance8',sustainability:'cityMix8',systems:'systemFlow8',designprocess:'planner8',circuit:'hardware',control:'control2',product:'project',emerging:'manufacture',science9:'base',industry:'project'};
 let lab=labByTopic[p.topic]||'base';
 // A relevant principle link does not claim to simulate the exact new project.
 if(/液壓/.test(p.title)&&p.grade===8)lab='fluidEngine8';
 if(/TT馬達|齒輪箱/.test(p.title)&&p.grade===8)lab='motorCut8';
 const topicData=topic(p.topic),name=lessonFor(topicData).labs.find(v=>v[0]===lab)?.[1]||topicData.title;
 return '<div class="project-related"><h3>相關互動教材</h3><p class="small muted">先觀察共通原理，再自行規劃本作品。連結為對應課程的互動模型，並非本作品的專屬模擬。</p><div class="actions"><a class="btn" href="#learn/'+p.topic+'/explore/'+lab+'">'+esc(name)+'</a>'+(teacher?'<a class="btn secondary" href="#teacher/'+p.topic+'">開啟單元教案</a>':'')+'</div></div>';
}
function projectPrinciple(d,p,teacher){
 const phases=p.flow||[];
 d.innerHTML='<div class="project-flow-header"><div><h3>原理流程</h3><p class="small muted">播放或逐步觀察概念，不是物理精算或機具操作模擬。</p></div><button class="btn smallbtn" id="projectPlay" type="button">播放原理</button></div><div class="project-flow" aria-label="原理流程">'+phases.map((s,i)=>'<div class="project-flow-step" data-flow="'+i+'"><span class="project-flow-dot">'+(i+1)+'</span><strong>'+esc(s)+'</strong></div>'+(i<phases.length-1?'<span class="project-flow-arrow" data-arrow="'+i+'" aria-hidden="true">→</span>':'')).join('')+'</div><div class="project-flow-controls"><button class="btn secondary smallbtn" id="projectFlowPrev">上一步</button><span id="projectFlowStatus" role="status" aria-live="polite"></span><button class="btn secondary smallbtn" id="projectFlowNext">下一步</button></div>'+projectLabLink(p,teacher);
 let step=0,timer=null;
 const stop=()=>{if(timer!==null){clearInterval(timer);timer=null}d.classList.remove('project-playing');const b=$('#projectPlay',d);if(b)b.textContent=step===phases.length-1?'重新播放':'播放原理'};
 function draw(){
  $$('[data-flow]',d).forEach(e=>{let a=+e.dataset.flow;e.classList.toggle('active',a===step);e.classList.toggle('done',a<step);if(a===step)e.setAttribute('aria-current','step');else e.removeAttribute('aria-current')});
  $$('[data-arrow]',d).forEach(e=>e.classList.toggle('flowing',+e.dataset.arrow===step&&step<phases.length-1));
  $('#projectFlowStatus',d).textContent=(step+1)+' / '+phases.length+ ' · '+phases[step];
  $('#projectFlowPrev',d).disabled=step===0;$('#projectFlowNext',d).disabled=step===phases.length-1;
 }
 $('#projectPlay',d).onclick=()=>{if(timer!==null){stop();return}if(step===phases.length-1)step=0;draw();$('#projectPlay',d).textContent='暫停';d.classList.add('project-playing');timer=setInterval(()=>{if(step<phases.length-1){step++;draw()}if(step===phases.length-1)stop()},1800)};
 $('#projectFlowPrev',d).onclick=()=>{stop();step=Math.max(0,step-1);draw()};$('#projectFlowNext',d).onclick=()=>{stop();step=Math.min(phases.length-1,step+1);draw()};
 cleanups.push(()=>{if(timer!==null)clearInterval(timer)});draw();
 mountProjectDemo(d,p);
}

function mountProjectDemo(d,p){
 const key=projectKey(p),cfg={
 '9_1':{name:'接觸與閉合電路',initial:'open',buttons:[['open','握環離開軌道'],['closed','握環接觸軌道']],draw:v=>({input:v==='closed'?'握環接觸':'握環離開',process:v==='closed'?'回路閉合':'回路斷開',output:v==='closed'?'提示燈亮':'提示燈滅',on:v==='closed'})},
 '9_2':{name:'翻轉開關與LED',initial:'up',buttons:[['up','正放'],['down','翻轉']],draw:v=>({input:v==='up'?'正放':'翻轉',process:v==='up'?'開關導通示例':'開關斷開示例',output:v==='up'?'LED亮':'LED滅',on:v==='up'})},
 '9_8':{name:'光控夜燈',initial:'day',buttons:[['day','白天'],['night','夜晚']],draw:v=>({input:v==='day'?'環境明亮':'環境昏暗',process:v==='day'?'控制器不點燈':'控制器點燈',output:v==='day'?'LED滅':'LED亮',on:v==='night'})},
 '9_18':{name:'水位與警示',initial:'low',buttons:[['low','低水位'],['high','達到警戒水位']],draw:v=>({input:v==='low'?'水位未達門檻':'水位達門檻',process:v==='low'?'保持待機':'觸發提示',output:v==='low'?'警示燈滅':'警示燈亮',on:v==='high'})},
 '9_23':{name:'雙人搶答與互鎖',initial:'ready',buttons:[['a','A方搶答'],['b','B方搶答'],['ready','復位']],latch:true,draw:v=>({input:v==='ready'?'等待兩方按鍵':v==='a'?'A方先按':'B方先按',process:v==='ready'?'兩方均可輸入':'保持首次輸入，鎖定另一方',output:v==='ready'?'等待搶答':v==='a'?'A燈亮，B燈滅':'B燈亮，A燈滅',on:v!=='ready',lights:v})},
 '9_39':{name:'馬達正反轉狀態',initial:'stop',buttons:[['forward','正轉'],['stop','停止'],['reverse','反轉']],draw:v=>({input:v==='stop'?'停止指令':v==='forward'?'正轉指令':'反轉指令',process:v==='stop'?'停止驅動':'驅動模組切換方向',output:v==='stop'?'馬達停止':v==='forward'?'馬達正轉':'馬達反轉',on:v!=='stop',motor:v})}
 }[key];
 if(!cfg)return;
 let state=cfg.initial;
 const holder=document.createElement('section');holder.className='project-demo';
 holder.innerHTML='<h3>'+esc(cfg.name)+'</h3><p class="small muted">功能狀態示意：操作按鈕觀察輸入、處理及輸出。不提供電路腳位或實際接線驗證。</p><div class="actions">'+cfg.buttons.map(([s,n])=>'<button type="button" class="btn secondary smallbtn" data-demo-state="'+s+'">'+esc(n)+'</button>').join('')+'</div><div class="project-demo-circuit"><div><span>輸入</span><b id="demoInput"></b></div><span class="project-demo-arrow" aria-hidden="true">→</span><div><span>處理</span><b id="demoProcess"></b></div><span class="project-demo-arrow" aria-hidden="true">→</span><div><span>輸出</span><div id="demoVisual"></div><b id="demoOutput" role="status" aria-live="polite"></b></div></div>';
 // Add directly before shared-model links.
 d.insertBefore(holder,$('.project-related',d)||null);
 function draw(){
  const v=cfg.draw(state);$('#demoInput',holder).textContent=v.input;$('#demoProcess',holder).textContent=v.process;$('#demoOutput',holder).textContent=v.output;
  $('#demoVisual',holder).innerHTML=v.lights?'<div class="demo-lights"><span><i class="demo-lamp '+(v.lights==='a'?'on':'')+'"></i>A</span><span><i class="demo-lamp '+(v.lights==='b'?'on':'')+'"></i>B</span></div>':v.motor?'<div class="demo-rotor '+(v.motor==='forward'?'forward':v.motor==='reverse'?'reverse':'')+'">✣</div>':'<div class="demo-lamp '+(v.on?'on':'')+'"></div>';
  $$('[data-demo-state]',holder).forEach(b=>{const on=b.dataset.demoState===state;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});
 }
 $$('[data-demo-state]',holder).forEach(b=>b.onclick=()=>{const next=b.dataset.demoState;if(cfg.latch&&state!=='ready'&&next!=='ready')return;state=next;draw()});draw();
}

function projectPracticeDownload(p){
 const key=projectKey(p),obj=p.objectives||[],txt=[p.title+'（'+key+'）','年級：'+gradeInfo[p.grade].full,'課程：'+projectGroupLabel(p),'難度：'+p.difficulty,'','學習成果：'+p.standard,'','ABCD 教學目標',...obj.map((x,i)=>'ABCD'[i]+'：'+x),'','材料設備',p.materials,'','建議流程',...p.steps.map((x,i)=>(i+1)+'. '+x),'','測試紀錄：________________','改良方案：________________','','原理與模型為教學示意；加工圖面、低壓相容性、材料、安全與測試條件均須教師核可。','',...p.sources.map(s=>s.label+'｜'+s.evidence+'\n'+s.url)].join('\n');
 download('TechLab_'+key+'_實作備課.txt','\uFEFF'+txt);
}
renderPractice=function(id){
 const p=projectFor(id),teacher=currentPage==='teacher-practice';if(!p||p.pending){renderProjectCatalog(teacher);return}
 const k=projectKey(p),t=topic(p.topic);
 app.innerHTML=uxTrail([[teacher?'備課總覽':'首頁',teacher?'#teacher/home':'#home'],['實作資源',projectCatalogHref(teacher,p.grade,p.topic)],[p.title,'']])+
 pageTitle(esc(gradeInfo[p.grade].full+' · '+k+' · '+p.difficulty),esc(p.title),esc(projectGroupLabel(p)),'<div class="actions"><a class="btn secondary" href="'+projectCatalogHref(teacher,p.grade,p.topic)+'">返回實作列表</a>'+(teacher?'<button type="button" class="btn" id="projectDownloadPlan">下載實作備課</button>':'')+'</div>')+
 '<section class="card panel practice-overview"><div><h2>作品學習目標</h2><p>'+esc(p.summary)+'</p><div class="objective">'+esc(p.standard)+'</div><p class="small muted">圖片識別碼：'+k+'</p>'+(teacher?'<details class="project-objectives" open><summary>ABCD 教學目標</summary>'+p.objectives.map((v,i)=>'<p><b>'+['A 對象','B 行為','C 條件','D 標準'][i]+'</b>：'+esc(v)+'</p>').join('')+'</details>':'')+'</div>'+projectPhoto(p,true)+'</section>'+
 '<section class="card panel learning-lab project-lab"><h2>'+(p.newProject?'數位原理與實作準備':p.grade===7&&p.n===1?'製圖工作區':p.grade===7&&p.n===9?'設計與測試紀錄':'數位操作與實作準備')+'</h2><div id="practiceTool"></div></section>'+
 '<div class="two-col"><section class="card panel"><h2>建議實作流程</h2>'+p.steps.map((s,i)=>'<div class="step"><i>'+(i+1)+'</i><p>'+esc(s)+'</p></div>').join('')+'<h3>材料與設備</h3><p>'+esc(p.materials)+'</p><div class="info small">實體製作須由教師確認尺寸、材料、加工、低壓元件相容性及現場安全。照片由使用者提供；未提供可用於加工的驗證圖面。</div></section><aside><section class="card panel"><h3>實作紀錄</h3><textarea id="practiceNote" rows="5" placeholder="記錄設計、測試與改良">'+esc(get('practice-note-'+k,''))+'</textarea><div class="actions"><button class="btn smallbtn" id="savePracticeNote">儲存</button><button class="btn secondary smallbtn" id="exportPracticeNote">下載</button></div></section>'+projectReferenceHTML(p,teacher)+'</aside></div>'+
 '<div class="actions"><a class="btn secondary" href="'+projectCatalogHref(teacher,p.grade,p.topic)+'">瀏覽本單元其他實作</a><a class="btn secondary" href="#'+(teacher?'teacher':'learn')+'/'+p.topic+(teacher?'':'/practice')+'">返回課程單元</a>'+(teacher&&p.grade===7&&p.n===9?'<a class="btn" href="#competition/bridge">競賽備課</a>':'')+'</div>';
 hydratePhotos(app);
 const d=$('#practiceTool');
 if(p.newProject)projectPrinciple(d,p,teacher);
 else if(p.grade===8)mountGrade8Practice(d,p);
 else if(p.n===1)drawingPractice(d);
 else if(p.n===2)somaLab(d);
 else if(p.n===3){d.innerHTML='<p>先練習材料量測與榫槽公差，成品尺寸依教師核可圖面。</p>';const x=document.createElement('div');d.append(x);labJoint(x)}
 else if(p.n===5)camLab(d);
 else if(p.n===6){labMechanical(d);d.querySelector('[data-mech="crank"]').click()}
 else if(p.n===8)bridgeLab(d);
 else if(p.n===9){d.innerHTML='<p>先比較支撐與補強，再依教師統一條件實測。數位模型不預測真實承載能力。</p>'+projectLabLink(p,teacher)}
 $('#savePracticeNote').onclick=()=>{save('practice-note-'+k,$('#practiceNote').value);toast('紀錄已儲存')};
 $('#exportPracticeNote').onclick=()=>download('TechLab_'+k+'_實作紀錄.txt',p.title+'\n\n'+$('#practiceNote').value);
 if(teacher)$('#projectDownloadPlan').onclick=()=>projectPracticeDownload(p);
};
