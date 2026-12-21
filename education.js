// V0.5: curriculum design, safety and teacher preparation.
const workshopRules=[
  "須遵照規定穿著，不得穿戴手套及領帶等易被機器捲入的衣物等操作機器。(長髮需要將頭髮綁起來)",
  "在教室不得嬉戲、做開玩笑的動作，以免造成危險，應隨時維持教室之秩序與整潔。",
  "注意工場安全與衛生，建立安全觀念與意識。",
  "未經現場老師許可，不得自行啟動機器及工具電源開關。",
  "不了解機器性能及安全規則，切勿使用。",
  "操作機器時應遵照老師指示使用，以免發生意外。",
  "機器上不得留置不必要物品，周圍隨時保持清潔。",
  "機器啟動前應先行試轉，查看有無異狀。",
  "運轉中的機器不可做加油、清掃、調速或維修等工作。",
  "如需調整機器，應俟機器斷電停止轉動後進行。",
  "工作中若有身體不適或受傷，應立即停止工作並報告現場老師。",
  "工作完畢，應俟機器斷電停止轉動後，將機器、工具清潔上油和歸位。",
  "上課完畢，請清掃環境，並關閉電源、電腦及電器設備、門窗等。"
];
const handToolCatalog=[
  {
    "id": "drill",
    "name": "手搖鑽",
    "category": "鑽孔",
    "description": "認識鑽頭、夾頭、搖柄與握柄；了解適合材料與孔徑的鑽頭選擇；學習在老師示範下拆卸、安裝鑽頭及確認是否固定牢靠；木板平放時，保持鑽頭軸線垂直於桌面及木板，平穩轉動搖柄；搭配 C 型夾固定木板、墊木支承鑽孔處並保護桌面。鑽孔時手指遠離鑽頭，發現鬆脫或異常立即停止。",
    "parts": "鑽頭、夾頭、搖柄、握柄"
  },
  {
    "id": "studentSaw",
    "name": "學生鋸",
    "category": "鋸切",
    "description": "認識握柄、鋸弓、細鋸條、固定部位與鋸齒。配戴護目鏡，檢查木料是否有釘子、裂損及異物。由教師依實物確認鋸條安裝方向、張力與有效切削方向。平夾鋸示意：工件平放，以墊木支承並搭配 C 型夾固定在桌邊；整段鋸線必須位於桌板與墊木之外，直線鋸切時，鋸路、鋸條與鋸背在同一鋸切平面（俯視呈一直線）；緩曲線時鋸弓對齊當下鋸路切線。鋸條垂直桌面、沿其長軸上下往復並緩慢沿標記推進，可練習直線或緩曲線。不可扭轉或強行施力；保持手部遠離鋸線，確認下方無桌板、夾具及其他障礙。末段由教師確認餘料支承再完成切斷；鬆脫、損壞或工件移動時立即停止。實際握持及齒向以學校工具和教師示範為準。",
    "parts": "鋸弓、握柄、細鋸條、鋸齒、鋸條固定部位"
  },
  {
    "id": "foldSaw",
    "name": "折合鋸",
    "category": "鋸切",
    "description": "認識握柄、折合鋸片、較大的鋸齒、轉軸與定位／鎖定部位（依型式）。配戴護目鏡，檢查角材有無釘子、裂損及異物。較大角材的直線鋸切：先以墊木支承、C 型夾牢固固定，將整段鋸線留在桌板及墊木之外；由教師確認鋸片展開及定位，鋸齒朝向工件，沿鋸片長軸平穩往復，逐步鋸入，不可用於曲線鋸切。手部遠離鋸線，檢查鋸片行程下方無障礙；末段由教師確認餘料支承再完成切斷。工具鬆動或異常立即停止，安全收合依實物操作。",
    "parts": "握柄、折合鋸片、鋸齒、折疊轉軸、定位／鎖定部位"
  },
  {
    "id": "ruler",
    "name": "直尺",
    "category": "量測",
    "description": "認識刻度、零點、長度單位 mm、cm，掌握 1 cm = 10 mm；使尺緣與量測方向對齊、零刻度對準起點、視線正對刻度，讀取並記錄實際尺寸；辨別尺的邊緣與零刻度不一定重合。",
    "parts": "零點、毫米刻度、公分刻度"
  },
  {
    "id": "square",
    "name": "直角規",
    "category": "畫線",
    "description": "認識靠尺／尺座、尺身及 90° 直角；將尺座緊貼木板平直的基準邊，沿尺身畫出與基準邊垂直的直線；練習檢查木材邊緣是否為直角，理解基準面不平整會影響精度。",
    "parts": "尺座、尺身、90° 基準"
  },
  {
    "id": "backer",
    "name": "墊木",
    "category": "輔助加工",
    "description": "認識墊木的支承、保護桌面及保護工件用途；鑽穿木板時承托背面，有助減少出口破損；搭配 C 型夾固定工件，砂磨時亦可選用合適墊塊輔助平整研磨；確認墊木平整且尺寸合宜。",
    "parts": "支承面、工件接觸面"
  },
  {
    "id": "pliers",
    "name": "尖嘴鉗",
    "category": "夾持與彎折",
    "description": "認識細長鉗嘴、轉軸及握柄；理解槓桿帶動鉗嘴開合；適合夾持小零件、伸入狹窄位置及彎折合適的細線材；不當作敲擊工具，不夾持超出規格的工件，注意夾手。",
    "parts": "細長鉗嘴、轉軸、握柄"
  },
  {
    "id": "cutters",
    "name": "斜口鉗",
    "category": "剪切",
    "description": "認識斜向刃口、轉軸及握柄；用途以剪斷適合規格的線材為主，與尖嘴鉗的夾持、彎折用途比較；依教師確認線材材質與粗細，避免剪切通電線材或不符合工具規格的硬材；使用眼部防護，避免剪下的小段飛散。",
    "parts": "斜向刃口、轉軸、握柄"
  },
  {
    "id": "clamp",
    "name": "C 型夾",
    "category": "固定",
    "description": "認識 C 形夾架、螺桿、旋柄及活動壓頭；透過旋柄調整開口與夾持力，理解固定工件可減少鑽孔、鋸切時晃動；學習搭配工作桌、工件及墊木，安排合適的夾持位置並保持加工路徑暢通；避免夾手、過度鎖緊、夾在不穩固的位置，操作前由教師確認固定狀態。",
    "parts": "夾架、螺桿、旋柄、活動壓頭"
  },
  {
    "id": "file",
    "name": "銼刀",
    "category": "磨削",
    "description": "認識握柄、銼身及銼齒；比較平銼、半圓銼、圓銼適合的平面、弧面及孔洞輪廓（依實際提供工具）；用適合木材的銼刀修整鋸切邊緣、毛邊及局部形狀；保持工件穩固、依銼刀齒紋與教師示範方向平穩銼削，勿使用缺損或沒有安全握柄的銼刀。區分銼刀的形狀修整與砂紙的表面研磨。",
    "parts": "安全握柄、銼身、銼齒"
  },
  {
    "id": "sandpaper",
    "name": "砂紙",
    "category": "研磨",
    "description": "認識背面標示的粒度號數；相同粒度標準下，號數較小一般較粗、磨削較快、磨痕較明顯；號數較大一般較細，適於表面修整。依木料原始表面與加工目的選擇號數，通常由較粗逐步過渡至較細，平面研磨可搭配平整砂磨墊塊，順木紋研磨並依教師指定方式處理粉塵及防護。",
    "parts": "磨料面、粒度標示、砂磨墊塊"
  }
];
const addieStages=[
 ['A','Analysis','分析','學生先備能力、授課需求、設備、材料及安全限制。'],
 ['D','Design','設計','以 ABCD 撰寫目標，對應學習活動與評量標準。'],
 ['D','Development','發展','選擇或製作互動教材、教具、實作圖檔及材料。'],
 ['I','Implementation','實施','教師示範、學生自主探索與實體實作。'],
 ['E','Evaluation','評鑑','依操作表現、作品及回饋持續修正。']
];
const abcdHints=['誰來學？指定年級、學習者或先備能力。','學完能做什麼？選擇可觀察動詞，如辨識、繪製、操作、組裝、測試。','在什麼條件下？指定工具、材料、數位模型、時間或教師指導。','做到何種程度？指定可檢核的正確性、作品功能、尺寸或安全要求。'];
function educationHome(){
 return `<section class="section education-intro">
  <div class="section-head"><div><h2>為每一堂生活科技課而設計</h2><p>結合數位自主學習、教師備課與真實製作，讓不同專業背景的教師也能循序準備課程。</p></div></div>
  <div class="education-audiences">
    <a class="card panel edu-audience" href="#learn"><span class="edu-icon">學生</span><h3>自主學習</h3><p>觀察實物與模型、拖移操作、探索原理，將數位設計轉化為作品。</p><span class="topic-link">開始學習 →</span></a>
    <a class="card panel edu-audience" href="#teacher"><span class="edu-icon">教師</span><h3>有效備課</h3><p>依 ABCD 撰寫教學目標，整合教學流程、教材、實作題材與評量。</p><span class="topic-link">進入備課 →</span></a>
    <a class="card panel edu-audience" href="#teacher/safety"><span class="edu-icon">跨域</span><h3>跨領域授課支援</h3><p>從工具認識、教學示範與安全規範開始，協助非生活科技專業及實習教師。</p><span class="topic-link">查看工具與安全教材 →</span></a>
  </div>
  <div class="card panel education-model"><div><h2>杜威的經驗教育 · 做中學</h2><p>從觀察與探索開始，透過操作、設計、製作和反思建構理解。</p><div class="doing-steps">${['觀察與探索','動手操作','設計與製作','測試與反思','修正與改良'].map(x=>'<span>'+x+'</span>').join('')}</div></div>
  <div><h2>ADDIE 教學設計</h2><p>以需求分析、目標設計、教材發展、實施與評鑑作為平台持續改善的架構。</p><div class="addie-strip">${addieStages.map(([letter,en,zh,desc])=>'<div><strong>'+letter+'</strong><b>'+zh+'</b><small>'+en+'</small><p>'+desc+'</p></div>').join('')}</div><p class="small muted">實體工具與機具操作仍須由具備適當訓練的教師指導；目前為教材開發版，尚待實際試教及評鑑。</p></div></div></section>`;
}
function safetyMarkup(){
 const groups=[['服裝與工場秩序',0,3],['機具使用前',3,8],['操作中',8,11],['工作結束',11,13]];
 return '<section class="card panel safety-first"><div class="section-head"><div><h2>工具使用安全</h2><p>先了解生活科技教室的安全守則，再進入工具操作。</p></div><span class="pill">13 項工場規範</span></div><div class="safety-rules">'+groups.map(([title,start,end])=>'<div class="safety-group"><h3>'+title+'</h3><ol start="'+(start+1)+'">'+workshopRules.slice(start,end).map(rule=>'<li>'+esc(rule)+'</li>').join('')+'</ol></div>').join('')+'</div><div class="info">實體操作需由教師依機具規範示範與確認。試轉、調整、清掃、上油或維護須遵守現場規定，數位模擬不代表獲得操作許可。</div></section>';
}
function addieDefaults(t){return [
 t.prior+'\n學生先備能力、學習需求、現有設備及安全限制：',
 '依本頁 ABCD 目標，安排對應的互動操作、實體活動及評量。',
 t.supplies+'\n教材與教具準備：'+lessonFor(t).labs.map(l=>l[1]).join('、'),
 '先介紹原理與安全規範，再示範操作，學生練習、製作及反思。',
 '依 ABCD 達成程度與作品測試紀錄，以及課堂回饋，記錄需要修正之處。'
];}
function addieMarkup(t,plan){
 const values=Array.isArray(plan.addie)&&plan.addie.length===5?plan.addie:addieDefaults(t);
 return '<section class="card panel addie-editor"><h2>ADDIE 備課工作表</h2><p class="muted">依教學環境調整五階段內容。跨領域教師可使用預填的引導逐步準備課程。</p>'+addieStages.map(([letter,en,zh,desc],i)=>'<div class="abcd"><span class="letter">'+letter+'</span><div class="field"><label for="addie'+i+'">'+zh+' · '+en+'</label><p class="small muted">'+desc+'</p><textarea id="addie'+i+'" rows="3">'+esc(values[i])+'</textarea></div></div>').join('')+'<p class="small muted">ADDIE 工作表會與 ABCD 教案一同儲存及下載。</p></section>';
}
const handTopic=topics.find(t=>t.id==='safety');
Object.assign(handTopic,{
 desc:'13 項工場安全守則、11 項手工具、數位操作與實體拼組。',
 concepts:['遵守工場安全守則。',...handToolCatalog.map(t=>t.name+'：'+t.parts)],
 supplies:'安全完好的手搖鑽、學生鋸、折合鋸、直尺、直角規、墊木、尖嘴鉗、斜口鉗、C 型夾、銼刀、砂紙、木料與教師要求的防護用品。',
 stages:[['5 分','工場安全','閱讀工場守則，確認教師示範與防護。'],['15 分','工具探索','觀察各工具構造與用途，探索數位操作。'],['15 分','示範與操作','教師示範後練習量測、畫線、固定及適當的加工方式。'],['10 分','成果與反思','檢視安全、加工結果與改良方向。']]
});
lessonDetails.safety={
 units:[['工場安全','先閱讀13項教室安全守則，由教師確認實體操作資格與防護。','教室安全守則、教師示範'],...handToolCatalog.map(t=>[t.name,t.description,t.parts])],
 guide:['先閱讀13項工場安全守則，了解教師示範的必要性。','選擇手工具，於學生視角或自由觀察查看 3D 部位，播放動畫；鋸切前檢查墊木、C 型夾及整段鋸線位於桌外，數位配置未完成時不可鋸切。','依工具選擇、量測、畫線、固定、加工、研磨及拼組等實際需求，銜接索馬利方塊或魯班鎖。','記錄操作結果與改良方式；實體操作由教師確認。'],
 labs:[['handtools','3D 手工具工作台']]
};
