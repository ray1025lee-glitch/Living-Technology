// V0.12 Teacher-only directory. No third-party request is made until a teacher opens a source link.
const resourceEligibility={
 A:{label:'已有國中組',detail:'已查到某一屆國中組或國中可報名的正式資訊。'},
 B:{label:'有條件參賽',detail:'受年齡、年級、賽項、地區或學校資格限制；須查當屆簡章。'},
 C:{label:'高中職／大專觀摩',detail:'以進階觀摩與教材發想為主，不列為國中直接報名。'},
 D:{label:'歷屆／待確認',detail:'有歷屆資料，近期續辦或參賽資格尚待確認。'}
};
const resourceTypes=['機構與製造','結構與工程','能源與永續','機器人與自動控制','AI與資訊科技','創意發明與專題','科學探究與傳播','醫療科技','跨域STEAM'];
const resourceRegions=['全國','地方／縣市','國際／臺灣選拔'];
const resourceOrgGroups=['政府與教學支持','學會／師培／研究','機器人與競賽','創客與數位製造','科普與教育推廣'];
const resourcePriority=['C21','N01','N02','N03','N04','C01','C19'];
const resourceSearchText=(value)=>String(value??'').normalize('NFKC').toLowerCase().replace(/[台臺]/g,'台').replace(/\s+/g,' ').trim();
function filterResourceItems(items,{query='',type='',eligibility='',region='',group=''}={}){
 const words=resourceSearchText(query).split(' ').filter(Boolean);
 return items.filter(r=>{
  if(type&&!(r.types||[]).includes(type))return false;
  if(eligibility&&(eligibility==='AB'?!['A','B'].includes(r.eligibility):r.eligibility!==eligibility))return false;
  if(region&&r.region!==region)return false;
  if(group&&r.group!==group)return false;
  const searchable=resourceSearchText([r.name,r.intro,r.organizer,r.qualification,r.course,r.kind,r.region,r.group,r.types?.join(' '),r.eligibility?resourceEligibility[r.eligibility].label:'',r.links.map(x=>x.label).join(' ')].filter(Boolean).join(' '));
  return words.every(word=>searchable.includes(word));
 });
}
function resourceOptions(values,all,selected){
 return '<option value="">'+esc(all)+'</option>'+values.map(v=>{const [value,label]=Array.isArray(v)?v:[v,v];return '<option value="'+esc(value)+'"'+(selected===value?' selected':'')+'>'+esc(label)+'</option>'}).join('');
}
function resourceLinkList(links){
 return '<div class="resource-source"><span class="resource-label">官方網站／公告</span><div class="resource-links">'+links.map(l=>'<a class="resource-link" href="'+esc(l.url)+'" target="_blank" rel="noopener noreferrer">'+esc(l.label)+' <span aria-hidden="true">↗</span></a>').join('')+'</div></div>';
}
function resourceCompetitionCard(r){
 const mapped=(r.topics||[]).map(id=>topics.find(t=>t.id===id)).filter(Boolean);
 return '<article class="card resource-card"><div class="resource-card-top"><span class="resource-badge resource-'+r.eligibility+'">'+esc(resourceEligibility[r.eligibility].label)+'</span><span class="resource-region">'+esc(r.region)+'</span></div><h3>'+esc(r.name)+'</h3><div class="resource-tags">'+r.types.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div><p class="resource-intro">'+esc(r.intro)+'</p><div class="resource-qual"><strong>國中參賽資格</strong><p>'+esc(r.qualification)+'</p></div><div class="resource-organizer"><span class="resource-label">辦理單位／相關組織</span><p>'+esc(r.organizer)+'</p></div><div class="resource-curriculum"><span class="resource-label">教學應用與備課連結</span><p>'+esc(r.course)+'</p>'+(mapped.length?'<div class="resource-topic-links">'+mapped.slice(0,4).map(t=>'<a href="#teacher/'+t.id+'">'+esc(t.title)+'</a>').join('')+'</div>':'')+'</div>'+resourceLinkList(r.links)+'</article>';
}
function resourceOrganizationCard(r){
 return '<article class="card resource-card resource-org-card"><div class="resource-card-top"><span class="resource-badge resource-org">'+esc(r.group)+'</span><span class="resource-region">'+esc(r.region)+'</span></div><h3>'+esc(r.name)+'</h3><p class="small muted">'+esc(r.kind)+'</p><p class="resource-intro">'+esc(r.intro)+'</p>'+resourceLinkList(r.links)+'</article>';
}
function renderResources(){
 const comps=[...resourceCompetitions].sort((a,b)=>a.eligibility.localeCompare(b.eligibility)||((resourcePriority.includes(a.id)?resourcePriority.indexOf(a.id):100)-(resourcePriority.includes(b.id)?resourcePriority.indexOf(b.id):100)));
 const state={tab:'competitions',competitions:{query:'',type:'',eligibility:'',region:''},organizations:{query:'',region:'',group:''}};
 const countA=comps.filter(r=>r.eligibility==='A').length;
 const countB=comps.filter(r=>r.eligibility==='B').length;
 const dom=resourceOrganizations.filter(r=>r.region==='國內').length;
 app.innerHTML=pageTitle('教師備課 · 資源索引','競賽與科技教育資源','依課程主題查找校外競賽、國內外科技教育組織與教師專業成長資源。','<a class="btn secondary" href="#competition">開啟課程競賽工作室</a>')+
 '<div class="resource-overview"><div><strong>'+comps.length+'</strong><span>校外競賽與挑戰活動</span></div><div><strong>'+countA+' <small>＋ '+countB+'</small></strong><span>已有國中組／有條件參賽</span></div><div><strong>'+dom+'</strong><span>國內教育資源</span></div><div><strong>'+(resourceOrganizations.length-dom)+'</strong><span>國際教育資源</span></div></div>'+
 '<div class="resource-switch" aria-label="資源類別"><button type="button" class="resource-tab active" data-resource-tab="competitions" aria-pressed="true">競賽與挑戰活動 <span>'+comps.length+'</span></button><button type="button" class="resource-tab" data-resource-tab="organizations" aria-pressed="false">科技教育組織與團隊 <span>'+resourceOrganizations.length+'</span></button></div>'+
 '<section class="card resource-filter" aria-label="資源篩選"><div id="resourceControls"></div><div id="resourceGuide"></div></section><div class="resource-results-head"><h2 id="resourceHeading">競賽資源</h2><span id="resourceCount" role="status" aria-live="polite"></span></div><div id="resourceResults" class="resource-grid"></div><p class="small muted resource-footer">資料整理日期：2026-12-21。競賽資格、主辦及時程依當屆官方公告；組織索引僅供查詢，不表示與 TechLab 合作。外部網站開啟時需連網。</p>';
 const field=(id,label,inner)=>'<div class="field"><label for="'+id+'">'+label+'</label>'+inner+'</div>';
 const renderResults=()=>{
  const isComp=state.tab==='competitions',all=isComp?comps:resourceOrganizations,found=filterResourceItems(all,state[state.tab]);
  $('#resourceHeading').textContent=isComp?'競賽資源':'科技教育組織與團隊';
  $('#resourceCount').textContent='顯示 '+found.length+' / '+all.length+' 項';
  $('#resourceResults').innerHTML=found.length?found.map(isComp?resourceCompetitionCard:resourceOrganizationCard).join(''):'<div class="card resource-empty"><h3>沒有符合條件的資源</h3><p>請調整關鍵字或取消部分篩選條件。</p><button id="resourceResetEmpty" type="button" class="btn secondary smallbtn">清除篩選</button></div>';
  const empty=$('#resourceResetEmpty');if(empty)empty.onclick=resetFilters;
 };
 const resetFilters=()=>{Object.keys(state[state.tab]).forEach(k=>state[state.tab][k]='');renderControls();};
 const renderControls=()=>{
  const isComp=state.tab==='competitions',s=state[state.tab],select=(id,values,all,value)=>'<select id="'+id+'">'+resourceOptions(values,all,value)+'</select>';
  $('#resourceControls').innerHTML='<div class="resource-filter-grid '+(isComp?'':'resource-org-filter')+'">'+field('resQuery','關鍵字','<input id="resQuery" type="search" placeholder="'+(isComp?'例如：PowerTech、橋梁、機器人、國中':'例如：ITEEA、師資、創客')+'" value="'+esc(s.query)+'">')+(isComp?field('resType','競賽類型',select('resType',resourceTypes,'所有競賽類型',s.type))+field('resEligibility','國中參賽資格',select('resEligibility',[['AB','國中組及有條件參賽'],...Object.entries(resourceEligibility).map(([key,v])=>[key,v.label])],'所有參賽資格',s.eligibility))+field('resRegion','辦理範圍',select('resRegion',resourceRegions,'所有地區與範圍',s.region)):field('resRegion','國內／國際',select('resRegion',['國內','國際'],'全部地區',s.region))+field('resGroup','組織類型',select('resGroup',resourceOrgGroups,'所有組織類型',s.group)))+'<button type="button" id="resourceReset" class="btn secondary smallbtn">清除篩選</button></div>';
  $('#resourceGuide').innerHTML=isComp?'<details class="resource-guide"><summary>參賽資格標記說明 <span>· 歷屆有國中組，不代表目前可報名</span></summary><div class="resource-guide-list">'+Object.entries(resourceEligibility).map(([key,v])=>'<div><span class="resource-badge resource-'+key+'">'+esc(v.label)+'</span><p>'+esc(v.detail)+'</p></div>').join('')+'</div></details>':'<p class="resource-org-note small muted">包含政府與課程輔導、學術師培單位、機器人協會、創客社群及科學教育館所；部分網絡以官方計畫或代表性入口呈現。</p>';
  $('#resQuery').oninput=e=>{s.query=e.target.value;renderResults();};
  [['resType','type'],['resEligibility','eligibility'],['resRegion','region'],['resGroup','group']].forEach(([id,key])=>{const el=$('#'+id);if(el)el.onchange=e=>{s[key]=e.target.value;renderResults();}});
  $('#resourceReset').onclick=resetFilters;
  renderResults();
 };
 $$('[data-resource-tab]').forEach(btn=>btn.onclick=()=>{
  state.tab=btn.dataset.resourceTab;
  $$('[data-resource-tab]').forEach(b=>{const active=b.dataset.resourceTab===state.tab;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
  renderControls();
 });
 renderControls();
}
