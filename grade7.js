// V0.15 — grade 7 curriculum enrichment. Loaded after original lesson registrations.
// All activities are exploratory; no student quiz or automatic grading is introduced.
(function(){
 const find=id=>topics.find(t=>t.id===id);
 const add=(id,rows)=>lessonDetails[id].units.push(...rows);
 const prepend=(id,rows)=>lessonDetails[id].units.unshift(...rows);
 const lab=(id,key,title,first=false)=>{let x=lessonDetails[id].labs;(first?x.unshift.bind(x):x.push.bind(x))([key,title])};
 const life=find('techlife');
 Object.assign(life,{title:'科技與生活',subtitle:'觀察生活需求、產品演進與社會影響',desc:'科技的本質、產品演進、科技產品選用及社會影響。',codes:['N-IV-1','A-IV-1','S-IV-1'],core7:true,note:'七年級建議學習內容；科技與科學的深入關係可延伸至九年級。',objectives:['國中七年級學生','比較科技產品的功能、演進與影響，依需求提出選用理由','提供產品演進時間軸、使用情境與產品比較矩陣','說明一項產品的兩次功能變化，列出至少兩項選用依據及一項正面與一項可能負面影響'],tasks:['操作時間軸，觀察同一需求的不同技術方案。','在產品比較矩陣調整權重，記錄兩項依據。','討論科技如何改變生活，提出改善方案。'],rubric:'產品演進 30%；需求與選用依據 40%；社會影響與反思 30%。'});
 lessonDetails.techlife.units=[
 ['科技是什麼？','科技是人類運用知識、工具、材料與方法解決需求的活動及成果；不只指電腦或電子產品。','鉛筆、衣物、腳踏車、飲水設備'],
 ['科技的起源與演進','需求、發明、材料、能源、知識、製造技術與社會條件會共同促成改良；新技術不一定完全淘汰舊技術。','石器、手工具、現代機具'],
 ['科技與科學','科學探究自然現象，科技著重提出滿足需求的方案；兩者互相支持。工程將知識與限制整合為可用的設計。','透鏡成像與照相設備、槓桿原理與剪刀'],
 ['交通科技','步行、畜力、輪車、腳踏車與機動運輸改變移動距離和方式；應同時考量安全、成本及能源。','腳踏車、汽車、大眾運輸'],
 ['資訊與通訊','通訊工具的演進改善傳遞的速度、距離與內容形式，也帶來隱私、數位落差及使用習慣的問題。','書信、有線電話、行動通訊'],
 ['選擇合適產品','依使用者年齡、功能、成本、安全、耐用性、維護與環境條件比較；最高規格未必最合適。','手動與電動削筆器、不同材質水壺'],
 ['科技與社會','科技可能提高效率及可近性，也可能改變工作方式、資源分配與生活習慣；不同使用者的需求不一定相同。','無障礙坡道、網路學習、智慧交通'],
 ['科技與環境','產品從取得原料、製造、運輸到使用、修理及廢棄皆可能消耗資源。國一先觀察減量、耐用及維修的實例。','可維修文具、重複使用容器'],
 ['創意與改良','先界定需求、觀察既有設計，再提出多種構想、比較及修正；可前往創意思考與設計單元使用草圖工作板。','便利貼、設計草圖']
 ];
 lessonDetails.techlife.guide=['切換照明、通訊及交通時間軸，比較不同階段的技術與代價。','調整產品選擇權重，觀察合適的方案因需求改變。','記錄一項科技的正面與可能負面影響；到創意思考單元發想一項改良。'];
 lab('techlife','timeline7','科技演進互動時間軸',true);
 const creative=unit('creativity7',7,'創意思考與設計','從生活問題到可測試的設計構想','腦力激盪、心智圖、6W2H、SCAMPER、構想草圖與比較。',['P-IV-1','P-IV-2'],'創造','發現使用者需求，運用創意技法提出不同方案並繪製草圖','給予生活情境、數位構想工作板、比較準則與草圖工具','描述至少一項需求、提出至少三個構想、依兩項準則選擇方案，完成一張標示功能與尺寸的草圖及一項測試方式',
 ['創意從需求出發，先發散再收斂。','腦力激盪、心智圖、6W2H 和 SCAMPER 各有用途。','草圖及低成本原型有助比較方案，測試結果可以促成改良。'],
 ['觀察桌面收納、手機擺放或班級用品等實際問題。','使用創意工作板選擇方法，紀錄至少三種構想、草圖和比較依據。','下載設計紀錄，依測試結果修正方案。'],[], 'project',
 {prior:'生活中的科技產品與基本長度單位。',supplies:'紙筆、便利貼、方格紙、電腦或平板；可用紙板驗證原型。',rubric:'需求 20%；多元構想 25%；比較依據 20%；功能與尺寸草圖 25%；測試及改良 10%。',note:'國一以創意思考為主；完整工程設計流程的正式細目主要安排於八年級。',tool:'box'});
 creative.core7=true;topics.push(creative);
 lessonDetails.creativity7={units:[
 ['問題與需求','觀察使用者在何處遇到困難；區分問題、需求及限制。例：手機滑倒是問題，希望一手即可取放是需求，桌面深度是限制。','生活用品、使用者觀察紀錄'],
 ['腦力激盪','短時間提出多個點子，暫緩批判，鼓勵結合別人的構想；之後再比較可行性。','便利貼、構想清單'],
 ['心智圖','以核心問題為中心，向外延伸功能、使用者、材料、外形、限制等分支；建立關聯以找出新組合。','紙筆、心智圖'],
 ['6W2H','用 Who、What、When、Where、Why、Which、How、How much 釐清使用者、需求、情境、原因、選項、做法及成本／數量。','觀察提問卡；不同教材可能使用不同 W/H 版本'],
 ['SCAMPER','替代、結合、調整、修改、轉作其他用途、刪減、反轉／重排七種提示，幫助從既有物品改良。','可拆式手機架、改良收納盒'],
 ['發散與收斂','發散是增加不同可能；收斂以需求、安全、成本和好製作程度等準則選擇合適方案。不要只挑第一個點子。','比較矩陣、三份草圖'],
 ['設計草圖','用簡明線條表現形狀，搭配箭頭、功能說明、預計尺寸及材料；草圖可自由修改，不等於正式加工圖。','鉛筆、方格紙、數位草圖'],
 ['原型、測試與改良','先用簡單材料檢查主要功能，記錄測試條件與結果，再調整。失敗也是設計的資訊來源。','紙板模型、測試表']
 ],guide:['選一個生活問題、使用者與限制。','切換創意技法並寫下三個不同方案；用草圖畫出一個方案。','記錄兩項選擇依據與如何測試，下載草圖及構想紀錄。'],labs:[['creativeBoard7','創意構想與草圖工作板'],['project','原有設計工作表'],['laserLink','雷切箱體設計工作室']]};
 prepend('drawing',[
 ['生活中的圖','照片表達外觀，草圖傳達構想，工程圖傳達形狀、尺寸與加工資訊。先想清楚圖要讓誰看、用來做什麼。','組裝說明書、家具設計圖、地圖'],
 ['製圖工具','直尺用於量測與直線、三角板可協助固定角度、圓規繪圓、方格紙輔助比例。鉛筆線條深淺可區分草稿與定稿。','直尺、三角板、圓規、鉛筆、橡皮擦'],
 ['徒手草圖','先畫外形的大比例，再加主要構件、尺寸及功能註記；不需一開始就精確。','手機架構想草圖'],
 ]);
 add('drawing',[
 ['五種常用線型','可見輪廓用粗實線；不可見邊緣常用細虛線；中心線用細長短畫線；尺寸線與尺寸界線用細實線。完整工程圖須依適用製圖規範。','帶孔板件正視圖、直尺'],
 ['等角、斜視與透視','等角圖三主軸投影尺度相同；斜視圖的正面保持真形，深度沿斜向表示；透視圖的遠物看起來較小，有消失點。','盒子、積木、室內透視草圖'],
 ['三視圖對位','前、上共有寬度，前、右共有高度，上、右共有深度；在第三角法排法，上視放前視上方、右視放前視右側。先確認教師指定的投影法。','前／上／右視圖方格練習'],
 ['比例與尺度','1:1 原大，1:2 縮小一半，2:1 放大兩倍；標註始終代表實際尺寸。mm 與 cm 不能混用。','20 mm 實物、不同圖面比例'],
 ['圖面檢核與匯出','檢查投影方向、共同尺寸、線型、單位、封閉切割輪廓，再下載。SVG 或 DXF 不代表已符合實體加工條件。','方格圖、數位圖檔']
 ]);
 lab('drawing','drawingLines7','線型、比例與尺寸示範');
 lab('drawing','drawingStyles7','立體圖與投影比較');
 add('safety',[
 ['工具選擇與工件固定','量測畫線、切削、鑽孔、夾持、研磨及組裝使用不同工具。固定工件、保護桌面、確認加工行程與安全空間是教師示範的重要內容。','直尺、直角規、C 型夾、墊木'],
 ['工具檢查與保養','使用前向教師確認工具完整、牢固、適用；工作中如發現損壞、鬆動或不適應立即停止。清理、維護與歸位依教師及設備要求。','工具架、檢查表'],
 ['加工精度與品質','先量測畫線，再依教師核可的工序加工。以指定基準面檢查長度、直角與接合；逐步修整，不因求快而忽略安全。','量尺、直角規、索馬利方塊'],
 ['操作練習注意事項','3D 動畫為構造與操作原理的示意，不是獨立操作的授權；小工件、餘料、工具型式、護具與現場機具由教師確認。','教師示範、檢核表']
 ]);
 prepend('materials',[
 ['實木與人造板','實木紋理及方向影響加工和強度；夾板由交錯木皮疊合，MDF 為木纖維板，均應依種類及實際條件選用。','松木、夾板、MDF 樣品'],
 ['塑膠與金屬','壓克力透明但可能脆裂，其他塑膠的柔韌與耐熱性不同。鋼、鋁等金屬強度、重量及加工性也有差異。','壓克力、鋁、鋼樣品'],
 ['紙材與複合材料','一般紙、卡紙、瓦楞紙板與蜂巢板可製作低成本原型；只改幾何形狀也可能改變抗彎表現。','厚紙板、瓦楞紙、蜂巢板'],
 ['材料性質','硬度指抵抗局部壓痕或刮傷的能力；強度涉及抵抗破壞；韌性涉及破壞前吸收能量。重量還取決於體積與密度。','比較等體積材料、折紙板'],
 ['材料選用','以用途、環境、加工工具、成本、安全、尺寸及維修來取捨；材料好壞不能只靠一種相對評分。','模型橋梁、收納盒、透明視窗'],
 ]);
 add('materials',[
 ['基礎加工順序','設計與選材、量測畫線、教師確認固定與工具、加工、檢查、接合與修整。實際順序依作品、材料與現場規範調整。','紙板原型、木工模型'],
 ['接合方式','黏合適合一定的材料與面積；螺絲及螺帽可拆裝；插榫依間隙配合。選擇時考量所需方向、拆卸、力與可加工性。','榫槽、黏合片、螺栓'],
 ['數位加工入門','設計圖、尺寸單位、閉合刀路、板厚與切縫需核對。雷射切割僅適用經教師及設備確認的材料；未知材料不試切。','雷切箱體、試切片']
 ]);
 lab('materials','materialOrbit7','3D 材料截面觀察',true);
 prepend('mechanism',[
 ['機構與零件','機構利用構件、接合處與相對運動傳遞或改變運動。固定件提供基準，主動件接受輸入，從動件產生輸出。','腳踏車、剪刀、雨刷'],
 ['四種基本運動','直線運動沿直線移動；旋轉繞軸轉動；往復沿同一路徑來回；擺動在角度範圍來回。運動形式可經機構轉換。','滑軌、風扇、活塞、雨刷'],
 ['傳動與運動轉換','傳動改變方向、速度或力矩；運動轉換可將轉動變直線往復或擺動。理想條件的關係與真實摩擦、負載有差異。','齒輪組、曲柄滑塊、凸輪']
 ]);
 const analysis={
 gear:['齒輪嚙合傳動比明確，可靠傳力','需要正確齒形、同模數及相容壓力角，間隙和噪音需考量','手搖鑽、齒輪箱'],
 bevel:['轉換相交軸的旋轉方向','裝配與軸線定位要求較高','轉角傳動'],
 worm:['單級可有較大減速比','滑動摩擦及發熱，並非一定自鎖','調整機構'],
 rack:['旋轉和直線位移直接轉換','受齒條行程與對準精度限制','轉向機構'],
 cam:['可用輪廓設計特定從動件運動','輪廓精度、接觸與磨耗會影響動作','機械玩具、汽門'],
 crank:['連續旋轉可形成規律往復','行程、連桿角度與導向需要配合','活塞、縫紉機'],
 four:['構件少，可設計擺動等軌跡','桿長與接頭間隙影響可運動範圍','雨刷驅動'],
 belt:['可跨較遠兩軸、緩衝振動','摩擦式皮帶可能滑動、需適當張力','跑步機'],
 chain:['嚙合傳動可跨較遠兩軸','需張緊、維護，可能有噪音','腳踏車'],
 ratchet:['讓輸入單向傳遞或止逆','棘齒有間隙與磨耗','棘輪扳手'],
 scissor:['可用交叉桿改變平台高度','承載與穩定需專業設計，夾點危險','升降平台'],
 lever:['改變力臂可用較小的力','所需移動距離可能增加','開瓶器'],
 pulley:['改變方向或降低理想施力','需較長拉繩與適合支承','升旗、吊車'],
 wheel:['大輪可增加輸入力矩','輪軸需要可靠固定','門把'],
 ramp:['較長路徑降低理想施力','佔用距離且受摩擦影響','坡道'],
 screw:['旋轉轉換成小幅直線位移','摩擦、磨耗與螺紋配合','C 型夾'],
 wedge:['改變力的作用方向','摩擦與材料性質影響效果','楔形門擋']
 };
 for(const row of lessonDetails.mechanism.units){let m=mechCatalog.find(x=>x[1]===row[0]);if(m&&analysis[m[0]]){let [a,b]=analysis[m[0]];row[1]+=' 優點：'+a+'。限制：'+b+'。'}}
 lab('mechanism','motion7','四種基本運動與轉換',true);
 // The analysis panel is also used inside each 3D model.
 window.grade7MechanismAnalysis=analysis;
 prepend('structure',[
 ['結構的用途','結構使物品維持形狀、承受作用力並把負荷傳給支承。外形、材料、接合和支承條件會共同決定表現。','椅子、橋梁、球場屋頂'],
 ['荷重與傳力','沿著荷重開始的位置、構件、接點到支承畫出傳力路徑。例如橋面負荷經主梁傳到橋墩，再到基礎。','梁橋、書架、桌腳'],
 ['形變與穩定','形變是形狀改變，穩定是物體維持原先平衡的能力。構件未斷裂也可能因過度形變或失去穩定而不能正常使用。','紙橋、桌子、細長柱']
 ]);
 add('structure',[
 ['承重與抗震比較','承重測試與抗震測試要分別記錄負荷、位移或損壞情形；同組比較須使用一致材料、尺寸限制、支承與測試方法。由教師設定停止條件。','7_9 橋梁競賽工作室'],
 ['設計改良','從觀察結果推測較弱的構件或接點，修改一個主要變因，再用一致條件測試。模型表現不能直接推論真實建築安全。','紙板、木條、測試紀錄']
 ]);
 lab('structure','loadPath7','橋梁荷重與傳力路徑');
 // Assign detailed default goals and lesson flow to every grade-seven topic. Keep existing IDs and saved plans.
 find('drawing').codes=['P-IV-2'];
 Object.assign(find('drawing'),{desc:'製圖工具、線型、立體圖、三視圖、比例及尺寸標註。'});
 Object.assign(find('materials'),{note:'國一前導教材：材料選用與加工正式細目生 P-IV-5 建議於八年級深化。',objectives:['國中七年級學生','比較材料用途及限制，規劃基本加工與接合，完成數位箱體圖草案','提供常見材料樣本模型、實測板厚、切縫資料與設計工坊','比較三種材料、說明一項選材及接合理由，並確認尺寸、厚度、榫槽配合及圖檔單位四項'],rubric:'材料與加工比較 30%；尺寸與實測板厚 25%；榫槽與圖檔單位 25%；安全與試切規劃 20%。'});
 const order=['techlife','creativity7','drawing','safety','materials','mechanism','structure'];
 for(let t of topics.filter(x=>x.grade===7)){
   t.core7=t.id!=='materials';
   t.concepts=lessonDetails[t.id].units.map(([a,b])=>a+'：'+b);
   t.stages=[['5 分','引起動機',lessonDetails[t.id].units[0][2]],['10 分','觀察與預測',lessonDetails[t.id].guide[0]],['10 分','原理解釋',lessonDetails[t.id].units[0][1]],['15 分','動手操作',lessonDetails[t.id].guide[1]||t.tasks[1]],['5 分','評量與反思',lessonDetails[t.id].guide.at(-1)]];
 }
 topics.sort((a,b)=>a.grade-b.grade||(a.grade===7?order.indexOf(a.id)-order.indexOf(b.id):0));
 gradeInfo[7].desc='科技與生活、創意思考、識圖製圖、工具安全、材料、機構與結構。';
})();

const sevenTechHistory={
 light:{name:'照明',need:'在黑暗中看清環境',items:[
 ['火光','利用燃燒發光','取材與維護方式受環境限制，火焰和煙霧需要安全管理。','flame'],['油燈','以燈芯與燃料維持光源','可攜帶，但需要補充燃料並留意火災。','oil'],['白熾燈','電流使燈絲發光','使用方便，部分能量以熱形式散失。','bulb'],['LED 照明','半導體元件發光','通常具有較高照明效率，但仍須考量驅動元件、散熱與回收。','led']]},
 communication:{name:'通訊',need:'讓遠方的人取得訊息',items:[
 ['書信','以文字記錄並傳送','不必同時在線，傳遞需要時間及運輸。','letter'],['有線電話','以電訊號傳遞聲音','可即時通話，但受線路與服務範圍限制。','phone'],['行動電話','利用無線通訊網路','提升行動便利，需要基地台、能源及服務。','mobile'],['智慧型手機','整合通訊、運算、影像與網路','功能多元，也需要兼顧隱私、使用時間與數位落差。','smart']]},
 transport:{name:'交通',need:'移動人員或物品',items:[
 ['步行','由人體提供動力','不需額外載具，距離、時間與載重能力有限。','walk'],['輪車','利用輪軸降低移動阻力','可移動較重物品，仍需要動力與適當路面。','cart'],['腳踏車','踩踏與鏈輪帶動車輪','使用人力，較省空間，需安全的道路與保養。','bike'],['機動運輸','由動力系統驅動車輪','可擴大運輸距離與運量，但需要能源、道路及安全管理。','car']]}
};
function sevenLabHTML(intro,extra,canvasId='sevenCanvas'){return '<p class="muted">'+intro+'</p>'+extra+'<div class="lesson-visual bigvisual seven-visual"><canvas id="'+canvasId+'" aria-label="互動示意模型"></canvas></div>'}
function sevenPaint(cv,draw){const a=canvasCtx(cv);if(a){sevenStage(a.c,a.w,a.h);draw(a)}}
function sevenTechIcon(c,w,h,k){
 const s=Math.min(w/320,h/230);c.save();c.translate(w/2,h/2+10);c.scale(s,s);
 const r=(x,y,W,H,col,rad=8)=>hwRound(c,x,y,W,H,rad,col,'#47616a',1.5);
 const l=(a,col='#385866',n=5)=>line(c,a,col,n);
 const wheel=(x,y,rad)=>{dot(c,x,y,rad,'#35444b');dot(c,x,y,rad-7,'#d3e0e3','#61808b');dot(c,x,y,4,'#526770')};
 if(k==='flame'||k==='oil'){
   if(k==='oil'){r(-70,35,140,35,'#ad794a',16);r(-9,9,18,28,'#54636a',3)}else{l([[-55,65],[55,30]],'#966238',17);l([[-55,30],[55,65]],'#b27b4b',16)}
   c.beginPath();c.moveTo(0,-95);c.bezierCurveTo(-10,-40,-70,-20,-30,18);c.bezierCurveTo(0,48,50,18,43,-32);c.bezierCurveTo(16,-20,31,-55,0,-95);c.fillStyle='#e99b46';c.fill();c.beginPath();c.moveTo(4,-32);c.quadraticCurveTo(-32,10,0,22);c.quadraticCurveTo(30,15,4,-32);c.fillStyle='#ffe7a2';c.fill();
 }else if(k==='bulb'||k==='led'){
   c.beginPath();c.moveTo(-25,49);c.bezierCurveTo(-25,18,-57,5,-57,-40);c.bezierCurveTo(-57,-109,57,-109,57,-40);c.bezierCurveTo(57,5,25,18,25,49);c.closePath();let g=c.createRadialGradient(0,-40,3,0,-40,76);g.addColorStop(0,'#fffcee');g.addColorStop(1,'#d5e8e6');c.fillStyle=g;c.fill();c.strokeStyle='#719ba3';c.lineWidth=2;c.stroke();
   if(k==='bulb'){l([[-18,45],[-18,-25],[-8,-34],[0,-23],[8,-34],[18,-25],[18,45]],'#bc883e',3)}else{r(-28,-7,56,12,'#d8c48b',2);for(let x of [-16,0,16])r(x-5,-12,10,7,'#fff4af',2)}
   r(-25,45,50,33,'#9aaeb5',4);for(let i=0;i<4;i++)l([[-24,49+i*7],[24,54+i*7]],'#687e87',2);r(-15,78,30,8,'#344c57',3);
 }else if(k==='letter'){r(-99,-63,198,126,'#fff2d8',4);l([[-98,-62],[0,11],[98,-62]],'#ad8e63',2);l([[-98,62],[-28,-8]],'#ad8e63',2);l([[98,62],[28,-8]],'#ad8e63',2);r(62,-48,26,28,'#91aba7',3)}
 else if(k==='phone'){r(-91,-4,182,82,'#426d71',16);r(-72,-72,144,36,'#3b555d',15);r(-74,-66,42,49,'#405a62',15);r(33,-66,42,49,'#405a62',15);dot(c,0,36,29,'#cdd7d5','#46666c');for(let i=0;i<10;i++)dot(c,Math.cos(i*TAU/10)*21,36+Math.sin(i*TAU/10)*21,4,'#47636c')}
 else if(k==='mobile'||k==='smart'){r(-50,-93,100,184,k==='mobile'?'#566b73':'#29424d',15);r(-41,-81,82,k==='mobile'?63:151,k==='mobile'?'#abc498':'#d8edf1',7);if(k==='mobile'){for(let i=0;i<12;i++)r(-32+i%3*24,-4+Math.floor(i/3)*19,16,12,'#a1b9bc',3)}else{for(let i=0;i<12;i++)r(-32+i%3*24,-56+Math.floor(i/3)*29,18,18,['#7aa6b2','#d9a968','#86b5aa'][i%3],4)}dot(c,0,80,4,'#c5d7da')}
 else if(k==='walk'){dot(c,0,-75,21,'#cda477','#8f7558');l([[0,-52],[0,13]],'#3a8581',24);l([[0,-35],[-30,-3],[-47,17]],'#445d65',10);l([[0,-35],[33,-14],[46,8]],'#445d65',10);l([[0,11],[-21,49],[-51,79]],'#39525d',12);l([[0,11],[29,48],[50,77]],'#39525d',12)}
 else if(k==='cart'){wheel(-61,52,32);wheel(61,52,32);r(-94,-20,188,47,'#c8a06d',4);l([[91,0],[128,-25]],'#536d74',8)}
 else if(k==='bike'){wheel(-77,29,48);wheel(77,29,48);let p=[-17,29],a=[-45,-45],b=[45,-43];l([[-77,29],a,p,[-77,29]],'#2f8580',7);l([a,b,p], '#2f8580',7);l([b,[77,29]],'#526b78',7);l([[45,-43],[35,-70],[61,-78]],'#526b78',6);l([[-59,-49],[-32,-49]],'#384852',8);dot(c,...p,14,'#b9c8cc','#526b78');l([p,[-2,49]],'#526b78',5)}
 else if(k==='car'){wheel(-76,42,30);wheel(76,42,30);r(-120,-5,240,54,'#3d8284',12);c.beginPath();c.moveTo(-72,-5);c.lineTo(-43,-59);c.lineTo(45,-59);c.lineTo(83,-5);c.closePath();c.fillStyle='#c5e0e6';c.fill();c.strokeStyle='#47616a';c.stroke();l([[0,-57],[0,-7]],'#4f6975',3);r(-123,8,24,15,'#f1ce81',3);r(99,8,24,15,'#ce755b',3)}
 c.restore();
}
function sevenTimeline(d){
 d.innerHTML=sevenLabHTML('選擇生活需求並移動時間軸。各技術可能同時存在，時間軸表示技術方式的演進，不是精確年代。','<div class="materialrow">'+Object.entries(sevenTechHistory).map(([k,v])=>'<button data-hist="'+k+'" class="btn secondary">'+v.name+'</button>').join('')+'</div>')+'<div class="seven-timeline" id="sevenTimeSteps"></div><div class="card panel" id="sevenTimeInfo"></div>';
 let key='light',index=0;const cv=$('#sevenCanvas',d);
 function draw(){const data=sevenTechHistory[key],it=data.items[index];sevenPaint(cv,({c,w,h})=>sevenTechIcon(c,w,h,it[3]));$('#sevenTimeInfo',d).innerHTML='<h3>'+it[0]+'</h3><p><strong>共同需求：</strong>'+data.need+'</p><p><strong>運作方式：</strong>'+it[1]+'</p><p><strong>取捨：</strong>'+it[2]+'</p>';$$('[data-hist]',d).forEach(b=>b.classList.toggle('active',b.dataset.hist===key));$$('[data-time]',d).forEach(b=>{b.classList.toggle('active',+b.dataset.time===index);b.setAttribute('aria-pressed',+b.dataset.time===index)})}
 function stages(){$('#sevenTimeSteps',d).innerHTML=sevenTechHistory[key].items.map((v,i)=>'<button type="button" data-time="'+i+'" class="btn secondary">'+v[0]+'</button>').join('');$$('[data-time]',d).forEach(b=>b.onclick=()=>{index=+b.dataset.time;draw()});draw()}
 $$('[data-hist]',d).forEach(b=>b.onclick=()=>{key=b.dataset.hist;index=0;stages()});stages();labResize(draw);
}
function sevenCreativeBoard(d,grade=7){
 const storageKey='creative-board-'+grade+'-v1';
 const methods={brain:['腦力激盪','先提出多個不同構想，暫緩評價。','改變外形、用途、材料、使用方式；結合兩個點子。'],mind:['心智圖','以問題為中心，展開不同面向。','使用者、功能、材料、外形、限制。'],six:['6W2H','以問題釐清設計需求。','誰？什麼？何時？何地？為什麼？哪一種？如何做？需要多少？'],scam:['SCAMPER','從既有產品找改良方向。','替代、結合、調整、修改、轉作他用、刪減、反轉／重排。']};
 const fields=[['problem','生活問題與使用者','例：課桌上的手機容易滑倒'],['limits','需求與限制','使用情境、空間、安全、材料'],['idea1','構想一','第一種做法'],['idea2','構想二','不同的做法'],['idea3','構想三','另一種做法'],['choice','選擇方案與依據','至少兩項比較依據'],['test','預計功能、尺寸與測試','標示尺寸、如何確認原型達到需求']];
 const stored=get(storageKey,{});let method=methods[stored.method]?stored.method:'brain',strokes=Array.isArray(stored.strokes)?stored.strokes.filter(x=>Array.isArray(x)&&x.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite))):[],drag=null;
 d.innerHTML='<p class="muted">從生活問題開始，使用一種創意技法發想方案，再畫草圖。可儲存於本機或下載成果。</p><div class="materialrow">'+Object.entries(methods).map(([k,v])=>'<button class="btn secondary" data-creative="'+k+'">'+v[0]+'</button>').join('')+'</div><div id="sevenMethod" class="info"></div><div class="seven-board-fields">'+fields.map(([key,label,p])=>'<label class="field"><strong>'+label+'</strong><textarea rows="2" data-cfield="'+key+'" placeholder="'+esc(p)+'"></textarea></label>').join('')+'</div><h3>構想草圖</h3><div class="actions"><button id="sevenUndo" class="btn secondary smallbtn">復原一筆</button><button id="sevenClear" class="btn secondary smallbtn">清除草圖</button></div><div class="seven-sketch"><canvas id="sevenSketch" aria-label="以滑鼠或觸控繪製草圖"></canvas></div><div class="actions"><button class="btn" id="sevenSave">儲存構想</button><button class="btn secondary" id="sevenDownload">下載設計紀錄</button><button class="btn secondary" id="sevenSVG">下載草圖 SVG</button></div>';
 const cv=$('#sevenSketch',d);$$('[data-cfield]',d).forEach(e=>e.value=String(stored.fields?.[e.dataset.cfield]||''));
 function updateMethod(){let m=methods[method];$('#sevenMethod',d).innerHTML='<strong>'+m[0]+'</strong><p>'+m[1]+'</p><p>'+m[2]+'</p>';$$('[data-creative]',d).forEach(b=>b.classList.toggle('active',b.dataset.creative===method))}
 function draw(){let a=canvasCtx(cv);if(!a)return;let {c,w,h}=a;c.fillStyle='#fff';c.fillRect(0,0,w,h);gridBg(c,w,h,20,'#a5c5cb40');for(const stroke of strokes){const p=stroke.map(([x,y])=>[x*w,y*h]);if(p.length===1){dot(c,p[0][0],p[0][1],1.5,'#234c60')}else line(c,p,'#234c60',2.1)}}
 function point(e){const r=cv.getBoundingClientRect();return [clamp((e.clientX-r.left)/r.width,0,1),clamp((e.clientY-r.top)/r.height,0,1)]}
 cv.onpointerdown=e=>{if(drag!==null)return;drag=e.pointerId;cv.setPointerCapture(drag);strokes.push([point(e)]);draw()};cv.onpointermove=e=>{if(e.pointerId!==drag)return;strokes.at(-1).push(point(e));draw()};cv.onpointerup=cv.onpointercancel=cv.onlostpointercapture=()=>drag=null;
 $$('[data-creative]',d).forEach(b=>b.onclick=()=>{method=b.dataset.creative;updateMethod()});
 $('#sevenUndo',d).onclick=()=>{strokes.pop();draw()};$('#sevenClear',d).onclick=()=>{if(strokes.length&&confirm('清除目前草圖？')){strokes=[];draw()}};
 function result(){return {method,fields:Object.fromEntries($$('[data-cfield]',d).map(e=>[e.dataset.cfield,e.value])),strokes}}
 function svg(){let w=800,h=420;return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'"><rect width="100%" height="100%" fill="white"/><g stroke="#234c60" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" fill="none">'+strokes.map(p=>p.length===1?'<circle cx="'+p[0][0]*w+'" cy="'+p[0][1]*h+'" r="1.5" fill="#234c60"/>':'<polyline points="'+p.map(([x,y])=>num(x*w,2)+','+num(y*h,2)).join(' ')+'"/>').join('')+'</g></svg>'}
 $('#sevenSave',d).onclick=()=>{save(storageKey,result());toast('已儲存構想與草圖')};$('#sevenDownload',d).onclick=()=>{let r=result();download('TechLab_'+(grade===8?'國二':'國一')+'_創意設計紀錄.txt','創意技法：'+methods[method][0]+'\n\n'+fields.map(([k,label])=>label+'\n'+r.fields[k]).join('\n\n')+'\n\n草圖請另下載 SVG。')};$('#sevenSVG',d).onclick=()=>download('TechLab_創意草圖.svg',svg(),'image/svg+xml');
 updateMethod();draw();labResize(draw);
}
function sevenDrawingLines(d){
 const info=[['輪廓線','粗實線，用於可見的外形與邊緣。'],['隱藏線','細虛線，用於不可直接看到的孔或邊（此例為側視示意）。'],['中心線','細長短畫線，表示圓孔或對稱構造中心。'],['尺寸線','細實線，配箭頭與尺寸數值，指出量測方向。'],['尺寸界線','細實線，由被標註的輪廓延伸至尺寸線之外。']];
 d.innerHTML=sevenLabHTML('點選線型，觀察其用途。切換圖面比例：物件的真實尺寸維持 60 × 40 mm。','<div class="materialrow">'+info.map((x,i)=>'<button class="btn secondary" data-linekind="'+i+'">'+x[0]+'</button>').join('')+'</div><label class="field">比例<select id="sevenScale"><option value="1">1:1</option><option value="0.5">1:2</option><option value="2">2:1</option></select></label>')+'<div class="info" id="sevenLineInfo"></div>';
 const cv=$('#sevenCanvas',d);let active=0;
 function draw(){sevenPaint(cv,({c,w,h})=>{let ratio=+$('#sevenScale',d).value,s=Math.min(w/215,h/145)*ratio,x=w/2-30*s,y=h/2-20*s;let X=q=>x+q*s,Y=q=>y+q*s;
 const path=(p,id,dash=[],th=1.2)=>{c.save();c.setLineDash(dash);line(c,p.map(([a,b])=>[X(a),Y(b)]),id===active?'#bd542f':'#345565',id===active?th+1.2:th);c.restore()};
 path([[0,0],[60,0],[60,40],[0,40],[0,0]],0,[],2.1);path([[22,0],[22,40]],1,[5,4]);path([[38,0],[38,40]],1,[5,4]);path([[30,-5],[30,45]],2,[12,4,2,4]);path([[0,40],[0,54]],4);path([[60,40],[60,54]],4);path([[0,50],[60,50]],3);path([[4,48],[0,50],[4,52]],3);path([[56,48],[60,50],[56,52]],3);textC(c,'60',X(30),Y(48)-3,active===3?'#bd542f':'#345565',13);path([[60,0],[73,0]],4);path([[60,40],[73,40]],4);path([[69,0],[69,40]],3);path([[67,4],[69,0],[71,4]],3);path([[67,36],[69,40],[71,36]],3);textC(c,'40',X(72),Y(20),active===3?'#bd542f':'#345565',12,'left');textC(c,'側視圖示意：內部孔道',w/2,25,'#365a6c',14,'center','600');textC(c,'圖面比例 '+$('#sevenScale',d).selectedOptions[0].text+'；真實寬度 60 mm',w/2,h-13,'#365a6c',12)});$('#sevenLineInfo',d).innerHTML='<strong>'+info[active][0]+'</strong>：'+info[active][1];$$('[data-linekind]',d).forEach(b=>b.classList.toggle('active',+b.dataset.linekind===active))}
 $$('[data-linekind]',d).forEach(b=>b.onclick=()=>{active=+b.dataset.linekind;draw()});$('#sevenScale',d).onchange=draw;draw();labResize(draw)
}
function sevenDrawingStyles(d){
 const data=[['等角圖','三個主軸投影相隔 120°，同一軸上比例一致，平行邊不會匯聚。'],['斜視圖','正面保留真形，深度以斜角縮短表示；這裡採半深度的斜視示意。'],['透視圖','遠端物體看起來較小。此二消失點方向的透視示意不適合直接量取加工尺寸。'],['正投影','沿垂直觀察方向投影，前視圖表達寬與高、上視表達寬與深。']];
 d.innerHTML=sevenLabHTML('觀察相同盒體的不同繪圖方式，特別注意平行邊、深度與尺寸表達。','<div class="materialrow">'+data.map((x,i)=>'<button class="btn secondary" data-style7="'+i+'">'+x[0]+'</button>').join('')+'</div>')+'<div class="info" id="sevenStyleInfo"></div>';
 let idx=0;const cv=$('#sevenCanvas',d);
 function draw(){sevenPaint(cv,({c,w,h})=>{const s=Math.min(w/290,h/240)*1.05;let project=([x,y,z])=>{if(idx===0)return [w/2+(x-y)*.866*s,h/2+((x+y)*.5-z)*s];if(idx===1)return [w/2+(x+y*.354)*s,h/2+(-z-y*.354)*s];if(idx===2){let a=(x-y)*Math.SQRT1_2,b=(x+y)*Math.SQRT1_2,sp=Math.sin(.36),cp=Math.cos(.36),zv=260+b*cp-z*sp;return [w/2+a*s*260/zv,h/2+(-z*cp-b*sp)*s*260/zv]}return [w/2+x*s,h/2-z*s]};const V=[[-55,-35,-38],[55,-35,-38],[55,35,-38],[-55,35,-38],[-55,-35,38],[55,-35,38],[55,35,38],[-55,35,38]].map(project);if(idx===0){poly(c,[V[1],V[2],V[6],V[5]],'#83a9b7','#476d80');poly(c,[V[2],V[3],V[7],V[6]],'#aac9d4','#476d80');poly(c,[V[4],V[5],V[6],V[7]],'#d1e9ed','#476d80')}else if(idx===1){poly(c,[V[1],V[2],V[6],V[5]],'#83a9b7','#476d80');poly(c,[V[0],V[1],V[5],V[4]],'#aac9d4','#476d80');poly(c,[V[4],V[5],V[6],V[7]],'#d1e9ed','#476d80')}else if(idx===2){poly(c,[V[0],V[3],V[7],V[4]],'#83a9b7','#476d80');poly(c,[V[0],V[1],V[5],V[4]],'#aac9d4','#476d80');poly(c,[V[4],V[5],V[6],V[7]],'#d1e9ed','#476d80')}else{poly(c,[V[0],V[1],V[5],V[4]],'#d1e9ed','#476d80',2);textC(c,'前視圖',w/2,h-20,'#476d80',13)}textC(c,data[idx][0],w/2,28,'#2d4e5d',16,'center','700')});$('#sevenStyleInfo',d).innerHTML='<strong>'+data[idx][0]+'</strong>：'+data[idx][1];$$('[data-style7]',d).forEach(b=>b.classList.toggle('active',+b.dataset.style7===idx))}
 $$('[data-style7]',d).forEach(b=>b.onclick=()=>{idx=+b.dataset.style7;draw()});draw();labResize(draw)
}
function sevenMaterialOrbit(d){
 const samples=[
 ['松木（實木）','#cda878','紋理方向影響加工與強度。','模型、木製支架','避免只依木種名稱判斷強度；注意節疤與含水率。','wood'],
 ['夾板','#d6b485','多層木皮交錯黏合。','箱體、板件','注意板厚、膠層、表面品質及切割設備相容性。','ply'],
 ['MDF 木纖維板','#ad916f','纖維均勻、表面平整。','平面模型、內部板件','加工粉塵和耐水性須考量；依教師核可流程。','mdf'],
 ['壓克力','#96cbd2','可透明、尺寸穩定但可能脆裂。','展示窗與透明模型','注意缺口、衝擊與設備允許的加工方式。','acrylic'],
 ['鋁板','#a8b8bf','相對鋼材密度較低，具金屬光澤。','輕量支架','硬度、強度、可加工性依合金與厚度而異。','metal'],
 ['瓦楞紙板','#bc955f','波浪芯夾在面紙間形成截面。','低成本原型、包裝','紙材受潮或作用方向不同，表現會改變。','paper']
 ];
 d.innerHTML=sevenLabHTML('拖曳旋轉板材、改變示意厚度，觀察材料截面。模型不提供強度或真實密度數據。','<div class="materialrow">'+samples.map((m,i)=>'<button data-sample7="'+i+'" class="btn secondary">'+m[0]+'</button>').join('')+'</div>')+activitySlider('sevenThickness','板材厚度',6,2,18,1,'mm')+'<div class="info" id="sevenMatInfo"></div>';
 const cv=$('#sevenCanvas',d);let idx=0,canvasState={yaw:.52,pitch:.42,zoom:1};let orbit=bindOrbit(cv,s=>{canvasState=s;draw()},canvasState);
 function draw(){let a=canvasCtx(cv);if(!a)return;let m=samples[idx],t=activityRead('sevenThickness'),th=t*2.6,sc=WorkshopScene(),k=m[5];$('#sevenThicknessv',d).textContent=t;
 if(k==='ply'){const layers=5;for(let i=0;i<layers;i++)sc.box([0,-th/2+th*(i+.5)/layers,0],[190,th/layers,105],i%2?'#a98150':m[1])}
 else if(k==='paper'){
 const cover=Math.min(2,th/4);sc.box([0,-th/2+cover/2,0],[190,cover,105],m[1],undefined,Math.sin(canvasState.pitch)<0?1.02:1);
 sc.box([0,th/2-cover/2,-22.5],[190,cover,60],m[1],undefined,Math.sin(canvasState.pitch)>=0?1.02:1);
 const N=40;for(let i=0;i<N;i++){let x=-95+190*i/N,x2=-95+190*(i+1)/N,y=(th/2-cover)*Math.sin(i*Math.PI/4),y2=(th/2-cover)*Math.sin((i+1)*Math.PI/4);sc.poly([[x,y,-52.5],[x2,y2,-52.5],[x2,y2,52.5],[x,y,52.5]],'#c6a16b')}
 }else sc.box([0,0,0],[190,th,105],m[1]);
 if(k==='wood'||k==='ply'){for(let i=0;i<22;i++){let z=-48+i*4.5;sc.line([-91,th/2+.05,z],[91,th/2+.05,z+Math.sin(i)*1.7],.22,'#ac8358',1.01);Object.assign(sc.faces.at(-1),{n:[0,1,0],edge:true})}}
 if(k==='mdf'){for(let i=0;i<60;i++){let x=-91+(i*47%181),z=-49+(i*31%97);sc.disk(x,th/2+.05,z,.35+(i%3)*.2,'#927a5c',1.01);Object.assign(sc.faces.at(-1),{n:[0,1,0],edge:true})}}
 sc.label('板材表面',[0,th/2,0]);sc.label(t+' mm 厚度',[95,0,52.5]);if(k==='ply')sc.label('木皮疊層',[0,0,53]);if(k==='paper')sc.label('瓦楞芯（局部剖視）',[45,0,52.5]);
 expScene(a.c,a.w,a.h,sc,canvasState,true);
 $('#sevenMatInfo',d).innerHTML='<h3>'+m[0]+'</h3><p><strong>特性：</strong>'+m[2]+'</p><p><strong>用途：</strong>'+m[3]+'</p><p><strong>限制：</strong>'+m[4]+'</p>'+(k==='acrylic'?'<p class="small muted">為清楚觀察截面，此模型使用不透明材質示意透明壓克力。</p>':'');$$('[data-sample7]',d).forEach(b=>b.classList.toggle('active',+b.dataset.sample7===idx))}
 $$('[data-sample7]',d).forEach(b=>b.onclick=()=>{idx=+b.dataset.sample7;draw()});$('#sevenThickness',d).oninput=draw;draw();labResize(draw)
}
function sevenMotion(d){
 const modes=[['直線運動','滑軌／推拉門','沿直線前進；重複示範時位置重設。'],['旋轉運動','風扇／車輪','繞固定軸轉動。'],['往復運動','活塞／縫紉機','沿同一路線反覆運動。'],['擺動','雨刷／鐘擺','在一定角度內來回。']];
 d.innerHTML=sevenLabHTML('選擇運動形式，移動進度或播放動畫。觀察固定件（灰）、活動件（綠）和運動軌跡（橘）。','<div class="materialrow">'+modes.map((m,i)=>'<button class="btn secondary" data-motion7="'+i+'">'+m[0]+'</button>').join('')+'</div>')+activitySlider('sevenMotion','運動進度',0,0,360,1,'°')+'<div class="actions"><button id="sevenPlay" class="btn">播放動畫</button><button id="sevenStep" class="btn secondary">單步</button></div><div class="info" id="sevenMotionInfo"></div>';
 let idx=0,phase=0,running=false,last=0;const cv=$('#sevenCanvas',d);let camera={yaw:.36,pitch:.35,zoom:1};
 const orbit=bindOrbit(cv,s=>{camera=s;draw()},camera);
 function draw(){let a=canvasCtx(cv);if(!a)return;let sc=WorkshopScene(),C=expColor,rad=phase*Math.PI/180,sa=Math.sin(rad),p=(x,y,z=0)=>[x,y,z];sc.box(p(0,-47),[240,10,90],'#9eafb3');if(idx===0||idx===2){const x=idx===0?-83+166*(phase/360):74*sa;for(let z of [-20,20])sc.rod(p(-100,-29,z),p(100,-29,z),3.6,'#637884');sc.box(p(x,-12),[34,29,62],C.teal);sc.box(p(-100,-32),[8,28,85],C.steel);sc.box(p(100,-32),[8,28,85],C.steel);sc.label('滑動件',p(x,4));sc.rod(p(-83,25),p(83,25),1.4,'#c66a42');sc.cyl(p(73,25),p(89,25),4,'#c66a42',.2,15);if(idx===2)sc.cyl(p(-73,25),p(-89,25),4,'#c66a42',.2,15)}
 else{sc.box(p(0,-7),[13,72,26],C.steel);sc.cyl(p(0,20,-22),p(0,20,22),8,C.dark,8,20);let r=idx===1?rad:sa*.8;for(let i=0;i<(idx===1?3:1);i++){let a=r+i*TAU/3,tip=p(67*Math.sin(a),20+67*Math.cos(a),24);sc.rod(p(0,20,24),tip,idx===1?9:5,C.teal);sc.cyl(tip,p(tip[0],tip[1],26),idx===1?9:7,C.teal)}sc.label('固定轉軸',p(0,20,25));
 const angles=idx===1?Array.from({length:37},(_,i)=>i*TAU/36):Array.from({length:17},(_,i)=>-.8+i*.1);for(let i=1;i<angles.length;i++){let x=angles[i-1],y=angles[i];sc.rod(p(81*Math.sin(x),20+81*Math.cos(x),25),p(81*Math.sin(y),20+81*Math.cos(y),25),1,'#c66a42')}}
 expScene(a.c,a.w,a.h,sc,camera,true);$('#sevenMotion',d).value=phase;$('#sevenMotionv',d).textContent=Math.round(phase);$('#sevenMotionInfo',d).innerHTML='<strong>'+modes[idx][0]+'</strong><p>'+modes[idx][1]+'：'+modes[idx][2]+'</p><p>比較：'+(idx<2?'直線移動或繞軸轉動可透過機構轉換成往復與擺動。':'觀察來回的路徑：'+(idx===2?'沿直線':'沿角度範圍'))+'</p>';$$('[data-motion7]',d).forEach(b=>b.classList.toggle('active',+b.dataset.motion7===idx))}
 function toggle(on){running=on;$('#sevenPlay',d).textContent=on?'暫停動畫':'播放動畫'}
 $$('[data-motion7]',d).forEach(b=>b.onclick=()=>{idx=+b.dataset.motion7;phase=0;toggle(false);draw()});$('#sevenMotion',d).oninput=e=>{phase=+e.target.value;toggle(false);draw()};$('#sevenPlay',d).onclick=()=>toggle(!running);$('#sevenStep',d).onclick=()=>{toggle(false);phase=(phase+15)%360;draw()};function frame(t){if(!cv.isConnected)return;if(running){phase=(phase+Math.min(.05,(t-last)/1000)*75)%360;draw()}last=t;anim=requestAnimationFrame(frame)}draw();labResize(draw);anim=requestAnimationFrame(frame)
}
function sevenLoadPath(d){
 d.innerHTML=sevenLabHTML('移動荷重位置，觀察梁橋的傳力路徑。箭頭是定性示意，不能當作應力、承載能力或抗震數據。','')+activitySlider('sevenLoadPos','荷重位置（左 → 右）',50,0,100,5,'%')+'<label class="checkbox-row"><input id="sevenShowPath" type="checkbox" checked>顯示荷重到橋墩的傳力路徑</label><div class="info">橘色：外加荷重；青綠色：從橋面經主梁、支承及橋墩傳至基礎的路徑。荷重靠近某一支承時，理想簡支梁該側的支承反力較大；此處忽略梁自重，以箭頭粗細示意荷重分配。</div><div id="sevenLoadMetrics" class="statbar"></div>';
 const cv=$('#sevenCanvas',d);let camera={yaw:.4,pitch:.29,zoom:1};let orbit=bindOrbit(cv,s=>{camera=s;draw()},camera);
 function draw(){let a=canvasCtx(cv);if(!a)return;const sc=WorkshopScene(),x=-114+228*activityRead('sevenLoadPos')/100;expBridgeAssembly(sc,'beam',0,{force:0,loadX:x});const arrow=(a,b,r,col)=>{let dist=Math.hypot(...W3.sub(b,a));if(dist<.5)return;let v=W3.unit(W3.sub(b,a)),q=W3.sub(b,W3.mul(v,Math.min(dist*.5,8)));sc.rod(a,q,r,col,2);sc.cyl(q,b,r*2.6,col,.15,18,2)};arrow([x,49,0],[x,8,0],2.7,'#d36f42');
 if($('#sevenShowPath',d).checked)for(let side of [-1,1]){const rx=side*114,f=side<0?(114-x)/228:(x+114)/228;if(f<.001)continue;let width=1.2+2.2*f;if(Math.abs(x-rx)>.5)arrow([x,-20,35],[rx,-20,35],width,'#278e85');arrow([rx,-30,39],[rx,-93,39],width,'#278e85')}
 $('#sevenLoadPosv',d).textContent=activityRead('sevenLoadPos');$('#sevenLoadMetrics',d).innerHTML=metricHTML('外力位置',x<-1?'偏左':x>1?'偏右':'跨距中央')+metricHTML('理想左側反力占比',Math.round((114-x)/228*100)+'%')+metricHTML('理想右側反力占比',Math.round((x+114)/228*100)+'%');expScene(a.c,a.w,a.h,sc,camera,true)}
 $('#sevenLoadPos',d).oninput=$('#sevenShowPath',d).onchange=draw;draw();labResize(draw)
}
// Dispatch new labs, preserving every earlier activity.
const sevenLabHandlers={timeline7:sevenTimeline,creativeBoard7:sevenCreativeBoard,drawingLines7:sevenDrawingLines,drawingStyles7:sevenDrawingStyles,materialOrbit7:sevenMaterialOrbit,motion7:sevenMotion,loadPath7:sevenLoadPath};
const mountLessonLabBefore7=mountLessonLab;
mountLessonLab=function(t,mode,d){const handler=sevenLabHandlers[mode];return handler?handler(d):mountLessonLabBefore7(t,mode,d)};
