// TechLab V0.13: task-based navigation and progressive disclosure.
const uxGrades=[7,8,9];
const uxGradeArt={7:'mechanism',8:'transport',9:'control'};
const uxToolData=[
 {id:'gear',title:'齒輪設計',description:'調整齒數、模數與軸孔，觀察傳動並匯出雷切圖檔。',art:'gear'},
 {id:'box',title:'雷切箱體設計',description:'輸入箱體尺寸、板厚與切縫，預覽卡榫與板件。',art:'box'},
 {id:'arduino',title:'Arduino 麵包板接線',description:'放置電子元件、接線，觀察電路的模擬運作。',art:'arduino'}
];
const uxStageNames=[['overview','認識原理'],['examples','生活實例'],['explore','互動探索'],['practice','動手實作']];
function uxArt(){refreshArt();window.addEventListener('resize',refreshArt);cleanups.push(()=>window.removeEventListener('resize',refreshArt))}
function uxGradeCards(teacher=false){return '<div class="ux-grade-grid">'+uxGrades.map(g=>{const v=gradeInfo[g],list=topics.filter(t=>t.grade===g);return '<a class="card ux-grade-card ux-grade-'+g+'" href="#'+(teacher?'teacher':'learn')+'/grade-'+g+'"><div class="ux-grade-visual"><canvas data-art="'+uxGradeArt[g]+'" aria-hidden="true"></canvas></div><div class="ux-grade-body"><span class="ux-grade-name">'+v.full+'</span><h2>'+v.subtitle+'</h2><p>'+v.desc+'</p><div class="ux-card-foot"><span>'+list.length+' 個課程單元</span><strong>查看課程 <span aria-hidden="true">→</span></strong></div></div></a>'}).join('')+'</div>'}
function uxToolCards(teacher=false){return '<div class="ux-tool-grid">'+uxToolData.map(t=>'<a class="card ux-tool-card" href="#'+(teacher?'teacher-tools':'studio')+'/'+t.id+'"><div class="ux-tool-art"><canvas data-art="'+t.art+'" aria-hidden="true"></canvas></div><div><h3>'+t.title+'</h3><p>'+t.description+'</p><span class="ux-link">開啟工具 →</span></div></a>').join('')+'</div>'}
function uxTrail(items){return '<div class="ux-breadcrumb" aria-label="目前位置">'+items.map(([name,href],i)=>i===items.length-1?'<span aria-current="page">'+esc(name)+'</span>':'<a href="'+esc(href)+'">'+esc(name)+'</a><span aria-hidden="true">›</span>').join('')+'</div>'}
function uxDownloads(){return '<div class="ux-downloads"><a class="btn secondary smallbtn" href="TechLab_三年課程總表.csv" download>下載課程總表</a><a class="btn secondary smallbtn" href="TechLab_操作教材總表.csv" download>下載操作教材總表</a><a class="btn secondary smallbtn" href="'+curriculumURL+'" target="_blank" rel="noopener">課綱與課程手冊 ↗</a></div>'}
function uxTaskCard(title,desc,href){return '<a class="card ux-task-card" href="'+href+'"><div><h3>'+title+'</h3><p>'+desc+'</p></div><span aria-hidden="true">→</span></a>'}
function renderHomeV13(teacher=false){
 const last=get(teacher?'last-teacher-topic':'last-student-topic',get('last-topic',null)),lastTopic=last&&topics.find(t=>t.id===last);
 if(teacher){
  app.innerHTML='<div class="ux-page-heading"><div><h1>教師備課總覽</h1><p>選擇要進行的工作，或直接從年級開始備課。</p></div></div>'+
  '<section class="ux-section"><h2>我要準備一堂課</h2>'+uxGradeCards(true)+(lastTopic?'<a class="ux-resume" href="#teacher/'+lastTopic.id+'">繼續備課：'+esc(lastTopic.title)+' <span>→</span></a>':'')+'</section>'+
  '<section class="ux-section"><h2>教學工作台</h2><div class="ux-task-grid">'+uxTaskCard('實作資源','從作品題材找到操作教材及實作步驟。','#teacher/projects')+uxTaskCard('設計工坊','準備齒輪、雷切箱體及 Arduino 接線教具。','#teacher/tools')+uxTaskCard('課程競賽','設計班級競賽規則、評量及實測紀錄。','#competition')+uxTaskCard('校外競賽與科技教育資源','查看國中參賽資格、競賽及國內外組織。','#resources')+uxTaskCard('教甄練習區','查詢歷屆試卷、自編練習及錯題。','#exam')+uxTaskCard('工具與操作安全','先備妥安全觀念、手工具知識及示範。','#teacher/safety')+'</div></section>'+
  '<section class="ux-section card ux-support"><h2>課程與教學設計支援</h2>'+uxDownloads()+'<details><summary>課綱與教材對照表</summary><div class="compare-table"><table><thead><tr><th>課綱代碼</th><th>簡要主題</th><th>對應教材</th></tr></thead><tbody>'+Object.entries(curriculumCodes).map(([code,title])=>'<tr><td>生 '+esc(code)+'</td><td>'+esc(title)+'</td><td>'+topics.filter(t=>t.codes.includes(code)).map(t=>'<a class="inline-link" href="#teacher/'+t.id+'">'+gradeInfo[t.grade].full+' '+esc(t.title)+'</a>').join('、')+'</td></tr>').join('')+'</tbody></table></div></details><details><summary>TechLab 教學設計架構（ADDIE、ABCD 與做中學）</summary>'+educationHome()+'</details></section>';
 }else{
  app.innerHTML='<div class="ux-page-heading"><div><h1>生活科技課程</h1><p>選擇年級，找到你想學習的主題。</p></div><a class="btn secondary" href="#learn">搜尋所有課程</a></div>'+
  uxGradeCards(false)+(lastTopic?'<a class="ux-resume" href="#learn/'+lastTopic.id+'">繼續學習：'+esc(lastTopic.title)+' <span>→</span></a>':'')+
  '<section class="ux-section"><div class="ux-section-heading"><div><h2>實作資源</h2><p>依年級、主題或關鍵字尋找實作題材。</p></div><a class="btn secondary" href="#projects">瀏覽所有作品</a></div></section>'+
  '<section class="ux-section"><div class="ux-section-heading"><div><h2>設計工坊</h2><p>直接開啟工具，動手設計或模擬接線。</p></div></div>'+uxToolCards(false)+'</section>';
 }
 uxArt()
}
function uxCourseCard(t,teacher){
 const l=lessonFor(t);
 const title=t.id==='drawing'?'識圖與製圖（三視圖）與繪製':t.title;
 const label=teacher?'開始備課':'開始學習';
 return '<article class="card ux-course-card"><a class="ux-course-main" href="#'+(teacher?'teacher':'learn')+'/'+t.id+'"><div class="ux-course-art"><canvas data-art="'+t.id+'" aria-hidden="true"></canvas></div><div class="ux-course-body"><span class="small muted">'+gradeInfo[t.grade].full+(t.grade===7&&!t.core7?' · 延伸':'')+'</span><h3>'+esc(title)+'</h3><p>'+esc(t.desc)+'</p><span class="ux-course-meta">'+l.labs.length+' 個操作活動'+(allPractices().some(p=>p.topic===t.id&&!p.pending)?' · 附實作':'')+'</span></div></a><div class="ux-course-actions"><a class="btn smallbtn" href="#'+(teacher?'teacher':'learn')+'/'+t.id+'">'+label+' →</a>'+(teacher?'<a class="btn secondary smallbtn" href="#learn/'+t.id+'">預覽教材</a>':'')+'</div></article>'
}
function uxFilterTopics(list,grade,query){const q=String(query||'').normalize('NFKC').toLowerCase().replace(/臺/g,'台').trim();return list.filter(t=>{if(grade&&t.grade!==grade)return false;const l=lessonFor(t),words=[t.title,t.subtitle,t.desc,...t.concepts,...l.units.flat(),...l.labs.flat(),...allPractices().filter(p=>p.topic===t.id).map(p=>p.title)].join(' ').normalize('NFKC').toLowerCase().replace(/臺/g,'台');return q.split(/\s+/).every(k=>!k||words.includes(k))})}
function renderCatalog(teacher=false,initialGrade=0){
 let grade=initialGrade;
 app.innerHTML=uxTrail([[teacher?'備課總覽':'首頁',teacher?'#teacher/home':'#home'],[teacher?'課程與教案':'所有課程','']])+'<div class="ux-page-heading"><div><h1>'+(teacher?'課程與教案':'自主學習')+'</h1><p>'+(teacher?'選擇年級與單元，開始編輯教案。':'選擇年級或搜尋想學習的主題。')+'</p></div>'+(teacher?uxDownloads():'<a class="btn secondary" href="'+projectCatalogHref(false,initialGrade)+'">瀏覽實作資源</a>')+'</div>'+
 '<div class="card ux-catalog-filter"><div class="ux-grade-filter" aria-label="篩選年級">'+[[0,'所有年級'],...uxGrades.map(g=>[g,gradeInfo[g].full])].map(([g,name])=>'<button type="button" data-ux-grade="'+g+'" class="ux-filter-btn '+(grade===g?'active':'')+'" aria-pressed="'+(grade===g)+'">'+name+'</button>').join('')+'</div><div class="field ux-search"><label for="uxCourseSearch">搜尋課程</label><input type="search" id="uxCourseSearch" placeholder="例如：三視圖、齒輪、馬達"></div></div>'+
 '<div class="ux-list-heading"><h2 id="uxCourseHeading"></h2><p id="uxCourseCount" role="status" aria-live="polite"></p></div><div id="uxCourseList" class="ux-course-grid"></div>';
 const draw=()=>{
  const found=uxFilterTopics(topics,grade,$('#uxCourseSearch').value);
  $('#uxCourseHeading').textContent=grade?gradeInfo[grade].full+' · '+gradeInfo[grade].subtitle:'所有年級';
  $('#uxCourseCount').textContent=found.length+' 個單元';
  $('#uxCourseList').innerHTML=found.length?found.map(t=>uxCourseCard(t,teacher)).join(''):'<div class="card ux-empty">找不到符合的課程，請更換關鍵字或年級。<button type="button" id="uxClearCourse" class="btn secondary smallbtn">清除篩選</button></div>';
  const clear=$('#uxClearCourse');if(clear)clear.onclick=()=>{grade=0;$('#uxCourseSearch').value='';sync();draw()};
  refreshArt()
 };
 function sync(){$$('[data-ux-grade]').forEach(b=>{const on=+b.dataset.uxGrade===grade;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))})}
 $$('[data-ux-grade]').forEach(b=>b.onclick=()=>{grade=+b.dataset.uxGrade;sync();draw()});$('#uxCourseSearch').oninput=draw;draw();uxArt()
}
function renderToolCatalog(teacher=false){
 app.innerHTML=uxTrail([[teacher?'備課總覽':'首頁',teacher?'#teacher/home':'#home'],['設計工坊','']])+'<div class="ux-page-heading"><div><h1>設計工坊</h1><p>選擇你要使用的設計工具。</p></div></div>'+uxToolCards(teacher);uxArt()
}
function renderProjectCatalog(){
 app.innerHTML=uxTrail([['備課總覽','#teacher/home'],['實作資源','']])+'<div class="ux-page-heading"><div><h1>實作資源</h1><p>依作品題材查看數位操作、材料與實作流程。</p></div><a class="btn secondary" href="TechLab_國一實作單元總表.csv" download>下載國一實作總表</a><a class="btn secondary" href="TechLab_國二實作單元總表.csv" download>下載國二實作總表</a></div>'+projectCards(7,true)+projectCards(8,true);hydratePhotos(app)
}
function uxUnitNav(page,id){
 const t=topic(id),teacher=page==='teacher',base=teacher?'#teacher':'#learn';
 const list=topics.filter(x=>x.grade===t.grade);
 return '<div class="ux-unit-nav">'+uxTrail([[teacher?'備課總覽':'首頁',teacher?'#teacher/home':'#home'],[gradeInfo[t.grade].full+'課程',base+'/grade-'+t.grade],[t.title,'']])+
 '<div class="ux-unit-select"><label for="uxUnitSelect">切換單元</label><select id="uxUnitSelect">'+list.map(x=>'<option value="'+x.id+'"'+(x.id===id?' selected':'')+'>'+esc(x.title)+'</option>').join('')+'</select><a class="btn secondary smallbtn" href="'+base+'/grade-'+t.grade+'">返回課程清單</a></div></div>'
}
function uxBindUnitNav(page){
 const unitSelect=$('#uxUnitSelect');if(unitSelect)unitSelect.onchange=()=>{location.hash='#'+page+'/'+unitSelect.value};
}
function uxBindStageKeys(buttons,switchStage){buttons.forEach((b,i)=>{b.onclick=()=>switchStage(b.dataset.uxStage);b.onkeydown=e=>{let index=e.key==='ArrowRight'?(i+1)%buttons.length:e.key==='ArrowLeft'?(i+buttons.length-1)%buttons.length:e.key==='Home'?0:e.key==='End'?buttons.length-1:-1;if(index>=0){e.preventDefault();buttons[index].click();buttons[index].focus()}}})}
function uxStagesMarkup(names,id){
 return '<div class="ux-stage-nav" role="tablist" aria-label="'+(id==='teacher'?'備課步驟':'學習步驟')+'">'+names.map(([key,label],i)=>'<button type="button" class="ux-stage-tab" data-ux-stage="'+key+'" role="tab" id="uxTab-'+id+'-'+key+'" aria-controls="uxPanel-'+id+'-'+key+'" aria-selected="false"><span>'+Number(i+1)+'</span>'+label+'</button>').join('')+'</div>'
}
function uxKnowledge(l){return '<div class="ux-knowledge-grid">'+l.units.map(([name,desc])=>'<article class="card ux-knowledge"><h3>'+esc(name)+'</h3><p>'+esc(desc)+'</p></article>').join('')+'</div>'}
function uxExamples(l){return '<div class="ux-example-grid">'+l.units.map(([name,,hardware])=>'<article class="card ux-example"><h3>'+esc(name)+'</h3><p>'+esc(hardware||'透過互動教材觀察相關實物與材料。')+'</p></article>').join('')+'</div>'}
function renderLearnV13(id,initial='overview',initialLab=''){
 const t=topic(id),l=lessonFor(t),note=get('lab-note-'+id,''),saved=get('plan-'+id,null),objectives=saved?.abcd||t.objectives;
 const stage=(key,html)=>'<section class="ux-stage-panel" id="uxPanel-learn-'+key+'" role="tabpanel" aria-labelledby="uxTab-learn-'+key+'" data-ux-panel="'+key+'" hidden>'+html+'</section>';
 app.innerHTML=uxUnitNav('learn',id)+'<div class="ux-page-heading ux-lesson-heading"><div><h1>'+esc(t.title)+'</h1><p>'+esc(t.subtitle)+'</p></div></div>'+uxStagesMarkup(uxStageNames,'learn')+
 stage('overview','<div class="ux-stage-heading"><h2>認識原理</h2><p>先了解核心概念，再進入生活實例與操作。</p></div>'+
 (id==='safety'?safetyMarkup():'')+uxKnowledge(l)+'<details class="card ux-lesson-objectives"><summary>本單元學習目標</summary><p>'+esc(objectives[0])+'在「'+esc(objectives[2])+'」的條件下，能夠'+esc(objectives[1])+'，並達到「'+esc(objectives[3])+'」的標準。</p></details>')+
 stage('examples','<div class="ux-stage-heading"><h2>生活實例與實物</h2><p>觀察這些概念如何運用於日常物品、材料與工具。</p></div>'+uxExamples(l))+
 stage('explore','<section class="card panel learning-lab ux-lab-panel"><div class="ux-stage-heading"><h2>互動探索</h2><p>選擇活動後，依畫面提示操作。</p></div><div class="ux-lab-choice"><label for="uxLabSelect">操作活動</label><select id="uxLabSelect">'+l.labs.map(([mode,name])=>'<option value="'+esc(mode)+'">'+esc(name)+'</option>').join('')+'</select><span id="uxLabCount" class="small muted">'+l.labs.length+' 個可選活動</span></div><div id="learningTool"></div></section>')+
 stage('practice','<div class="ux-stage-heading"><h2>動手實作</h2><p>根據操作流程完成設計、製作、測試與紀錄。</p></div>'+projectCards(id)+'<section class="card panel ux-practice-guide"><h2>學習操作流程</h2>'+l.guide.map((s,i)=>'<div class="step"><i>'+(i+1)+'</i><p>'+esc(s)+'</p></div>').join('')+'<div class="info">實體工具、機具及電路操作須由教師確認設備、材料與安全。</div><h3>我的實驗紀錄</h3><div class="field"><label for="labNote">觀察、數據、設計想法與改良紀錄</label><textarea id="labNote" rows="5" placeholder="記錄你觀察到的現象、操作結果或想改良的地方…">'+esc(note)+'</textarea></div><div class="actions"><button class="btn" id="saveLabNote">儲存紀錄</button><button class="btn secondary" id="downloadLabNote">下載紀錄</button></div></section>')+
 '<div class="ux-lesson-footer"><button id="uxPrevStage" class="btn secondary" type="button">上一步</button><span id="uxStageStatus" class="small muted" aria-live="polite"></span><button id="uxNextStage" class="btn" type="button">下一步</button></div>';
 uxBindUnitNav('learn');hydratePhotos(app);
 let active='',mounted=false,mode=l.labs.some(x=>x[0]===initialLab)?initialLab:l.labs[0][0];$('#uxLabSelect').value=mode;
 const openLab=()=>{reset();const area=$('#learningTool');area.replaceChildren();mountLessonLab(t,mode,area);mounted=true};
 const switchStage=key=>{
  const index=uxStageNames.findIndex(s=>s[0]===key);if(index<0)return;
  if(active===key)return;
  if(active==='explore'&&mounted){reset();$('#learningTool').replaceChildren();mounted=false}
  active=key;
  $$('[data-ux-panel]').forEach(panel=>panel.hidden=panel.dataset.uxPanel!==key);
  $$('[data-ux-stage]').forEach(btn=>{const selected=btn.dataset.uxStage===key;btn.classList.toggle('active',selected);btn.setAttribute('aria-selected',String(selected));btn.tabIndex=selected?0:-1});
  $('#uxPrevStage').disabled=index===0;$('#uxNextStage').textContent=index===uxStageNames.length-1?'返回課程清單':'下一步：'+uxStageNames[index+1][1];
  $('#uxStageStatus').textContent=(index+1)+' / '+uxStageNames.length+' · '+uxStageNames[index][1];
  $('#uxPrevStage').onclick=()=>{if(index>0){switchStage(uxStageNames[index-1][0]);window.scrollTo({top:0,behavior:'smooth'})}};
  $('#uxNextStage').onclick=()=>{if(index===uxStageNames.length-1)location.hash='#learn/grade-'+t.grade;else{switchStage(uxStageNames[index+1][0]);window.scrollTo({top:0,behavior:'smooth'})}};
  if(key==='explore'&&!mounted)openLab()
 };
 uxBindStageKeys($$('[data-ux-stage]'),switchStage);
 $('#uxLabSelect').onchange=e=>{mode=e.target.value;openLab()};
 $('#saveLabNote').onclick=()=>{save('lab-note-'+id,$('#labNote').value);toast('紀錄已儲存')};
 $('#downloadLabNote').onclick=()=>download('TechLab_'+t.title+'_實驗紀錄.txt',t.title+' · 實驗紀錄\n\n'+$('#labNote').value);
 switchStage(uxStageNames.some(s=>s[0]===initial)?initial:'overview')
}
// Reorganize the original teacher editor after its events are attached. Inputs are not recreated.
function uxTeacherSections(){
 const t=topic(currentId),nav=$('.ux-unit-nav',app),two=$('.two-col',app);if(!two)return;
 const left=two.firstElementChild,aside=two.lastElementChild;const blocks=Array.from(left.children);
 if(blocks.length<4)return;
 const safety=Array.from(app.children).filter(node=>node!==two&&node!==nav&&!node.classList.contains('page-title'));
 const heading=$('.page-title',app);
 if(heading){heading.querySelector('h1').textContent=t.title;heading.querySelector('p').textContent='選擇備課步驟，編輯與儲存教案。';}
 const tabs=[['goal','教案與目標'],['activities','活動與評量'],['addie','ADDIE 教學設計'],['materials','教材與實作']];
 const wrapper=document.createElement('div');wrapper.className='ux-teacher-stages';
 wrapper.innerHTML=uxStagesMarkup(tabs,'teacher')+tabs.map(([key])=>'<div id="uxPanel-teacher-'+key+'" data-ux-panel="'+key+'" class="ux-stage-panel" role="tabpanel" aria-labelledby="uxTab-teacher-'+key+'" hidden></div>').join('');
 two.before(wrapper);
 const panel=key=>wrapper.querySelector('[data-ux-panel="'+key+'"]');
 const goalLayout=document.createElement('div');goalLayout.className='two-col ux-teacher-goal';
 const main=document.createElement('div');main.append(blocks[0]);goalLayout.append(main,aside);panel('goal').append(goalLayout);
 panel('activities').append(blocks[1]);panel('addie').append(blocks[2]);
 safety.forEach(n=>{if(n!==wrapper)panel('materials').append(n)});blocks.slice(3).forEach(n=>panel('materials').append(n));
 two.remove();
 function open(key){wrapper.querySelectorAll('[data-ux-panel]').forEach(p=>p.hidden=p.dataset.uxPanel!==key);wrapper.querySelectorAll('[data-ux-stage]').forEach(b=>{const on=b.dataset.uxStage===key;b.classList.toggle('active',on);b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1})}
 uxBindStageKeys([...wrapper.querySelectorAll('[data-ux-stage]')],open);open('goal');
 // Save and print controls remain accessible in every editing tab.
 const bar=document.createElement('div');bar.className='ux-teacher-save actions';bar.innerHTML='<button type="button" class="btn" id="uxSavePlan">儲存教案</button><button type="button" class="btn secondary" id="uxDownloadPlan">下載教案</button><button type="button" class="btn secondary" id="uxPrintPlan">列印教案</button>';wrapper.append(bar);
 $('#uxSavePlan').onclick=()=>$('#savePlan').click();$('#uxDownloadPlan').onclick=()=>$('#downloadPlan').click();$('#uxPrintPlan').onclick=()=>$('#printPlan').click();
}

function uxStudioGuide(mode){
 const steps={
 gear:['點選畫布上的齒輪，或從零件庫新增齒輪。','調整齒數、模數、軸孔；兩個相容齒輪可使用自動對齊及運動預覽。','確認尺寸與切縫補償，再匯出 SVG 或 DXF；實際加工由教師確認。'],
 box:['填寫所需內部尺寸及實測板厚。','調整卡榫節距、留隙、切縫；在 3D 組裝及單片面板間切換檢查。','確認板材排版，下載測試片或向量圖檔；加工前依機台與試切校正。'],
 arduino:['先讓電源關閉；選擇「引導配置」中的回路，載入完整範例或自行新增元件。','點選兩個端點完成導線，依檢核結果調整接線。','連線確認後在數位工作區開啟電源，操作元件並觀察結果。真實接線須由教師檢查。']
 }[mode];
 return steps?'<details class="card ux-studio-guide"><summary>第一次使用？查看操作步驟</summary><ol>'+steps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></details>':'';
}
