# V0.12 實作更新｜2026-12-21

原始規劃文件保留於下方。V0.12 已實作 41 項競賽及 43 項組織索引，篩選依競賽類型、國中參賽資格、區域及關鍵字，組織依國內外與類別。每項提供自撰簡介與官方網站／正式公告。
以 resource-data.js 為目前網站顯示與官方來源的更新版本：補查 C03、C04、C05、C06、C07、C14、C16、C17、C18，修正辦理名稱、單位及資格；補強 N08、I01、PATT／ICTE 等來源。原規劃的歷屆或待確認說明不可當成最新報名簡章。
本次未加入指定硬體、報名日期與費用篩選（因年度資料常變動），原規劃更深入的競賽課程改編仍保留為後續工作。

---

# TechLab｜競賽與科技教育資源規劃
更新日期：2026-12-21（民國115年）；適用於後續 TechLab 網站更新，**本次僅記錄，不改動 V0.11 程式**。

## 一、定位與設計原則

建立教師專區的「競賽與科技教育資源」，服務生活科技專長與非專長教師、師培生、實習教師以及帶隊教師。既有「課程競賽工作室」是校內競賽設計與實測紀錄工具；本新增頁是校外競賽查詢、教師專業成長與跨校資源索引，兩者互相連結，不混為一談。

- 國中生實際可以報名的競賽優先呈現，保留高中職、大專進階觀摩資料。
- 競賽依年級、地區、主題、指定硬體、報名方式、年度及確認狀態篩選。
- 為每個競賽連結現有教材、可用設計工具、課堂練習方案與備課範本。不得把 TechLab 自行設計的活動誤稱官方賽制。
- 所有年度、辦理單位、費用、資格、器材與賽制查閱當屆正式簡章。歷屆有國中組不代表本屆仍開放；縣市選拔不等於全國自由報名。
- 鼓勵科學探究、設計思考、動手實作、測試與改良，符合做中學核心、ADDIE 及 ABCD。
- 使用官方外部連結；歷屆作品及賽題採索引或原創教學練習，不未經授權轉載全文、作品照片或商標素材。

### 參賽資格標記

- **A｜已查到國中組／國中可報**：列明佐證年度；不表示目前正在報名。
- **B｜部分年級、賽項、年齡或學校可報**：須查當屆與在臺選拔資格。
- **C｜高中職／大專進階參考**：不宣稱國中可報；如未核對全部組別，標示待核對。
- **D｜歷屆或使用者提供之待核實名單**：主辦、正式名稱、持續辦理情形或資格尚未逐項確認。

## 二、國內競賽：保留使用者提供的22項

下表優先保留原始名單的題材與辦理單位線索；已有證據的修正採來源所示，未驗證的單位資訊不可直接當成該年度官方名錄。

| ID | 競賽 | 資格／狀態 | 主辦、合作及查詢線索 | 對應 TechLab |
|---|---|---|---|---|
| C01 | START！AI 智慧小車全國競賽 | A，2026 計畫含國中 | 臺師大科技系、辦理縣市教育局等；各屆合作／承辦校以簡章為準。 [競賽官網](https://sites.google.com/a/go.pymhs.tyc.edu.tw/startlearning/)；[2026計畫](https://www.yphs.tp.edu.tw/wp-content/uploads/doc/yp1899/2026%20START%EF%BC%81AI%E6%99%BA%E6%85%A7%E5%B0%8F%E8%BB%8A%E5%85%A8%E5%9C%8B%E7%AB%B6%E8%B3%BD%E5%AF%A6%E6%96%BD%E8%A8%88%E7%95%AB.pdf) | 電與控制、動力車、循跡與感測 |
| C02 | 中華民國中小學科學展覽會 | A，國中組；由學校及地方選拔等管道參與 | 國立臺灣科學教育館、教育主管機關及當屆主辦縣市；[科教館科展資訊入口](https://twsf.ntsec.gov.tw/) | 全年級專題探究、變因控制、作品驗證 |
| C03 | 全國高中職科學、科學遊戲與玩具創意設計、科學議題與傳播競賽 | C／D，原名列高中職，正式賽名、是否另有國中組待核對 | 原提供：陸軍官校物理學系、中華民國物理教育學會、國科會相關科普計畫 | 機構玩具、科學傳播 |
| C04 | 全國高級中等學校生活科技生學藝競賽 | C，高中階段競賽參考 | 原提供：國教署、高中生活科技學科中心；以當屆簡章為準 | 高階機構、控制及設計製作 |
| C05 | 全國高級中等學校小論文海報發表競賽 | C／D，名稱及主辦待核對 | 原提供：國教署、高中課程推動與小論文相關工作組 | 專題海報、成果說明 |
| C06 | 高中職組醫學工程創意競賽 | C／D，高中職參考 | 原提供：台灣醫學工程學會、相關醫工系所 | 輔具設計、感測、醫療科技 |
| C07 | 全國高級中等學校小論文寫作競賽 | C，高中職進階參考 | 原提供：國教署、全國高中圖書館輔導團及承辦校 | 學習與工程紀錄、研究寫作 |
| C08 | 臺北市 STEAM 跨域競賽 | A，2026 國中組，地方資格 | 臺北市政府教育局，STEAM相關辦公室／承辦校依年度；[2026簡章](https://www.jwsh.tp.edu.tw/wp-content/uploads/2026/09/%E8%87%BA%E5%8C%97%E5%B8%822026%E5%B9%B4STEAM%E8%B7%A8%E5%9F%9F%E7%AB%B6%E8%B3%BD%E5%AF%A6%E6%96%BD%E8%A8%88%E7%95%AB.pdf) | 機構、機器人、協作 |
| C09 | 臺北市資通訊應用大賽 | A，115年智組型機器人有國中組，地方資格 | [臺北市教育局115年賽事報導](https://www.doe.gov.taipei/News_Content.aspx?n=B3DDF0458F0FFC11&s=F84D2E60861B1510&sms=72544237BBE4C5F6) | 機電整合、程式、智慧校園 |
| C10 | 台灣仿生設計競賽 | C／D，2026大專暨青創組為進階參考；仿生機器人組另查，不先列國中可報 | [台灣仿生科技發展協會](https://www.biomimicrytaiwan.org/2026-taiwan-biomimicry-design-challenge/) | 仿生機構、結構、材料與永續設計 |
| C11 | 仰望盃全國科學 HomeRun 實作大賽 | A，2026簡章含國中 | 國立彰化師範大學、財團法人仰望教育基金會；[基金會科學教育計畫](https://www.kaofamilyfoundation.org.tw/science-education/)；[2026簡章](https://www.csghs.tp.edu.tw/wp-content/uploads/doc/zs8112/%E5%9C%8B%E7%AB%8B%E5%BD%B0%E5%8C%96%E5%B8%AB%E7%AF%84%E5%A4%A7%E5%AD%B8%E3%80%8C2026%E4%BB%B0%E6%9C%9B%E7%9B%83%E5%85%A8%E5%9C%8B%E7%A7%91%E5%AD%B8HomeRun%E5%AF%A6%E4%BD%9C%E5%A4%A7%E8%B3%BD%E3%80%8D.pdf) | 力學、實驗、設計改良 |
| C12 | YTP 少年圖靈計畫／程式競賽 | A，第11屆已有國中組，2–3人一隊 | **修正原提供資訊**：官網載明主辦為精誠集團，非原述科思達思基金會或群聯；[官方介紹](https://www.tw-ytp.org/about/)、[報名資格](https://www.tw-ytp.org/program/apply/) | 資訊科技、演算法；可與電控延伸 |
| C13 | 文文盃 AIoT Sensor（智聯感測）全國聯賽 | D，2021第二屆確有國中小與高中職對象，近年是否續辦待查 | [桃園市政府2021新聞](https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=314711)顯示桃園與新竹縣合作、陽明交大參與。原稱「文石盃」是否為同一活動未證實，不合併。 | 感測器、IoT、資料蒐集 |
| C14 | 高中醫療科技創意競賽 | C／D，高中參考 | 原提供：生策會、生技醫療科技政策研究中心；正式年度辦法待核對 | 輔具、機電、醫療科技 |
| C15 | 臺灣國際科學展覽會（TISF） | B，國內一般資格從國三起，非全國中年級；其他條件依實施要點 | 國立臺灣科學教育館；[實施要點](https://edu.law.moe.gov.tw/LawContent.aspx?id=FL030579&kw=)、[2026官網](https://twsf.ntsec.gov.tw/tisf/TISF2026/about-tisf.html) | 工程專題、科研、科展進階 |
| C16 | 高級中等學校資訊學科能力競賽（全國決賽） | C，高中階段參考 | 原提供：國教署及承辦大學，年度依公告 | 程式、演算法 |
| C17 | 全國高級中等學校專業群科專題及創意製作競賽 | C，技術型高中相關群科 | 原提供：國教署、臺師大技職研究相關中心及群科中心校 | 高階製造、機電整合、專題 |
| C18 | 智慧鐵人創意競賽（Intelligent Ironman Creativity Contest） | C／D，依年度年齡及學籍資格，不列國中直接可報 | 原提供：教育部、青年發展署、臺大執行 | 設計思考、限時團隊創作 |
| C19 | 臺灣能－永續能源創意實作競賽 | A，2026中學組有國中類別 | 國立科學工藝博物館；[官網](https://twenergy.tw/)、[國中組競賽說明](https://twenergy.tw/Des?PClass=H&PN=45&Type=J) | 八年級能源與動力、永續創作 |
| C20 | 總統盃 AI 素養爭霸賽 | A，115年國中一般與偏鄉組 | 教育部；[115年度公告](https://proj.moe.edu.tw/AI-literacy/News_Content.aspx?n=6285&s=24397) | AI素養、資料、控制、資訊科技 |
| C21 | 國教署科技教育創意實作競賽 | A，國中生活科技／資訊科技等，當屆賽項與縣市選拔依簡章 | 教育部國教署，承辦單位依年度公告；[國教署賽事資訊](https://www.k12ea.gov.tw/Tw/News/K12eaNewsDetail?filter=9F92BBB7-0251-4CB7-BF06-82385FD996A0&id=f6b8aefa-ae4e-420f-a232-b30d31226d9b) | **最直接對應國中生活科技課綱**；設計、製造、機構結構、電控 |
| C22 | 全國中小學資訊應用競賽：貓咪盃 | A，115年國中生活應用等；依縣市選拔 | **修正**：年度承辦可輪替，115年教育部主辦、臺東縣政府教育局承辦，不固定寫國立臺北教育大學。[教育部新聞](https://www.edu.tw/News_Content.aspx?n=9E7AC85F1954DDA8&s=2A09F4339827372A) | 資訊科技、跨域情境設計 |

## 三、國際機器人、自造與發明競賽：保留並細分原提供的6類

| ID | 競賽 | 國中適用 | 國際組織／臺灣來源 | 對應教材 |
|---|---|---|---|---|
| I01 | FIRST Robotics Competition（FRC） | B／C：國際建議9–12年級、14–18歲；國三學生須核實臺灣賽及隊伍資格，不作七八年級主要推薦 | [FIRST 2026規則（國際）](https://firstfrc.blob.core.windows.net/frc2026/Manual/HTML/2026GameManual.htm)；臺灣各屆承辦另查 | 高階大型機器人、工程設計 |
| I02 | FIRST Tech Challenge（FTC） | B：國際規劃7–12年級，臺灣當屆資格另核 | FIRST、[玉山機器人協會臺灣選拔公告](https://www.era.org.tw/main/) | 機構、控制、機器人 |
| I03 | FIRST LEGO League（FLL Challenge） | B：適合較低年齡層，國中是否在年齡範圍及臺灣賽資格依組別 | FIRST、[玉山機器人協會 FLL Challenge](https://www.era.org.tw/main/category/game/game-fll-challenge/) | 機構積木、專題、程式 |
| I04 | VEX Robotics Competition（VEX IQ、VEX V5）臺灣相關賽事 | A／B：2026臺灣可確認IQ與V5皆有Middle School賽事；依年齡與規則確認，分項建檔 | [VEX IQ國中賽](https://events.vex.com/zh-TW/robot-competitions/vex-iq-competition/RE-VIQRC-26-4384.html)、[VEX V5國中賽](https://events.vex.com/robot-competitions/vex-robotics-competition/RE-V5RC-26-4379.html)；國際賽務與當屆臺灣主辦依官網 | 模組化機器人、機構與程式 |
| I05 | RoboCupJunior Taiwan | B：青少年賽，依臺灣分區年齡／類別查詢 | [RoboCupJunior國際官網](https://junior.robocup.org/)；臺灣當屆主辦及選拔公告待查 | 自主救援、足球、舞臺展演、控制 |
| I06 | IEYI／TEYI 世界青少年發明展臺灣選拔賽 | A：2026 IEYI簡章6–19歲在學學生；2027入口列TEYI，未查證是否更名／制度變更，照當屆名稱記錄 | [選拔賽官網](https://www.teyi.org/Client/)、[2026簡章](https://www.ttsh.tp.edu.tw/wp-content/uploads/doc/g1141/IEYI%E7%B0%A1%E7%AB%A0.pdf)；主辦依當屆簡章 | 生活問題、產品發明、SDGs、專利概念 |
| I07 | WRO World Robot Olympiad 國際奧林匹亞機器人賽 | A／B：2026聯盟賽含國中組；國際Junior等年齡別需查當屆 | WRO、[玉山機器人協會 WRO 2026](https://www.era.org.tw/main/category/game/game-wro/wro-2026/)；不宣稱唯一官方主辦，除非新簡章如此載明 | 任務機器人、感測控制、工程創意 |

## 四、本次建議補充：競賽、創客活動

優先補上 PowerTech，以及可與七年級機構／結構直接銜接的校外競賽。

| ID | 新增資源 | 資格與查核 | 辦理單位或官方來源 | TechLab可做的課堂練習（自主設計，非官方賽題） |
|---|---|---|---|---|
| N01 | **iSTEAM—PowerTech 青少年科技創作競賽** | A，2026含國中小與高中職，縣市選拔及單項報名依簡章 | 國立臺灣師範大學主辦；新北市政府教育局指導（2026轉知）。[競賽入口](http://isteam.ccda.org.tw/Client/Home)、[2026簡章轉知](https://www.jges.ntpc.edu.tw/p/406-1000-9386%2Cr43.php)、[臺南國中組賽項公告](https://schoolweb2.tn.edu.tw/~takes_www/modules/school/index.php?content_id=774&department_id=2&from_op=school_department_show&page_id=13&type=news&zone_id=0) | 連桿步行機構、曲柄、齒輪比、模型動力傳遞；可參考當年競走、滑翔等主題設計自己的活動 |
| N02 | **臺北市公私立國中生活科技創作競賽** | A，113學年度有國中；地方資格 | 臺北市政府教育局、科技領域分團等；[113年橋梁與運輸主題新聞](https://www.gov.taipei/News_Content.aspx?n=F0DDAF49B89E9413&s=EEF9C6E4C324FE58&sms=72544237BBE4C5F6) | 結構與機構整合、橋梁運輸挑戰、現場設計與製作；可連7_8、7_9 |
| N03 | **iBridge 橋梁設計與載重競賽** | A，主辦頁列國中小組與高中職組 | [亞太能源與科學教育協會 AESEA](https://www.aesea.org/competitions/ibridge) | 桁架、材料限制、橋重／實測載重比較；統一支承與安全測試；可連7_9 |
| N04 | **各縣市科技教育創意實作競賽（生活科技組）** | A，地方選拔；與C21建立「地方賽—全國賽」關聯，不重複當全國賽 | [彰化縣競賽網站](https://technology.chc.edu.tw/)、[國教署資訊](https://www.k12ea.gov.tw/Tw/News/K12eaNewsDetail?filter=9F92BBB7-0251-4CB7-BF06-82385FD996A0&id=f6b8aefa-ae4e-420f-a232-b30d31226d9b) | 歷屆橋梁、運輸裝置、機構與控制主題的自主課程改編 |
| N05 | **科學探究競賽－這樣教我就懂** | A，2026含國中及教師／師培生等對象 | [2026競賽官網](https://sciexplore2026.colife.org.tw/index.html)；辦理單位依年度 | 結構比較、齒輪轉速、摩擦、能源、影片解說 |
| N06 | Maker創意發明競賽（高雄市） | B，2026涵蓋多學級，依地方資格與賽類 | [2026簡章轉知](https://www.wzm.kh.edu.tw/view/index.php?DataId=364286&MainMenuId=6918&MainType=0&SubMenuId=9323&SubType=101&WebID=61&Work=View&page=1) | 創意構想、製圖、打樣、雷切、產品說明 |
| N07 | TIRT 國際新創機器人節／相關分站賽 | B，2026部分賽項確有國小國中組；各賽項、機器人規格、費用另查 | [官方報名平台與2026項目](https://www.tirtpointsrace.org/Registration/Event/0d622d94-48b0-4262-b44f-74c44db1b4) | 自駕車、機構、感測與自動控制 |
| N08 | 高雄市國民中學太陽能水陸車競賽 | A（2025歷屆），次屆及資格待公告 | 高雄市政府教育局、當屆學校；[2025活動報導](https://www.mdnkids.com/content.asp?Link_String_=23CJ00000BLIDTX) | 光電、動力、輪距、傳動、浮力；八年級能源單元 |
| N09 | 全國創意與智慧科技競賽暨AI協作挑戰賽 | B，2027官網資格頁明列國中／高中職；宣傳頁描述偏高中大專，須查看當屆簡章與各類別最終資格 | [CACET官方資格頁](https://www.cacet.org/web/2027creation/eligibility.html)、[活動公告](https://www.cacet.org/news-zh/recent-events-zh/243513.html) | AI輔助設計、機器人、跨域專題、AI過程紀錄 |
| N10 | IDEERS 抗震盃－地震工程模型製作國際競賽 | C，2025正式資料對象高中及大學生；不宣稱2026有國中組，依當屆規章；可作教師觀摩 | [國家地震工程研究中心2026官網](https://www.ncree.org/ideers/2026/) | 耐震模型、結構補強、紀錄變因；校內挑戰另設符合國中年齡的規則 |
| N11 | 深海打撈機器人線上挑戰賽 | B，2026限定參與特定鴻海偏鄉AI研習計畫之學校及少數歷屆參與學校，不是一般公開國中競賽 | 鴻海教育基金會主辦、台灣玉山機器人協會執行；[2026簡章資訊](https://www.era.org.tw/main/2026-%E7%AC%AC%E5%85%AD%E5%B1%86-%E6%B7%B1%E6%B5%B7%E6%89%93%E6%92%88%E6%A9%9F%E5%99%A8%E4%BA%BA%E7%B7%9A%E4%B8%8A%E6%8C%91%E6%88%B0%E8%B3%BD/) | 夾爪機構、水下裝置概念、感測與控制 |
| N12 | 南科太陽能模型車親子挑戰營 | B，2025適合國小及國中年齡，屬親子體驗及競賽活動，非一般全國正式賽 | 國科會南部科學園區管理局；[2025國科會活動](https://web.nstc.gov.tw/kissscience/2025/event074.html) | 太陽能車原型、能源轉換、齒輪傳動 |

另列活動資源（不標為正式競賽）：[Maker Faire Taipei](https://makerfairetaipei.com/) 創客展演、展示交流、師生作品分享；[Fablab Taipei](https://www.fablabtaipei.org/) 自造者場域。活動報名、設備使用及未成年參與依當期規定。

## 五、國內科技教育協會、組織、團隊與場域

依機構類型建立索引。以下大學、政府、館所與社群為專業成長及合作資源，不代表已與 TechLab 合作或授權。

### 5.1 政府與課程支持網絡
| 名稱 | 類型 | 可提供的資源與用途 | 官方入口／佐證 |
|---|---|---|---|
| 教育部國民及學前教育署 | 教育主管機關 | 科技領域政策、課程與師資支持、全國競賽公告 | [國教署](https://www.k12ea.gov.tw/) |
| 國家教育研究院（NAER） | 課程與教育研究 | 科技領域課綱、課程手冊、教師研習及教育研究 | [國教院](https://www.naer.edu.tw/) |
| 國教署科技領域中央輔導團 | 教學輔導網絡 | 教材研發、教師增能、跨縣市專業交流 | [教育部成立說明](https://www.edu.tw/News_Content.aspx?n=9E7AC85F1954DDA8&s=04E3FF4531F5DE9B) |
| 各縣市國民教育地方輔導團科技領域分團 | 地方專業團隊 | 國中生活科技共備、公開授課、競賽教師研習 | [臺北市114賽前研習](https://www.jajh.tp.edu.tw/uploads/1755566362677OrJeGXRt.pdf)、[臺中跨校共備](https://ccps.tc.edu.tw/p/404-1330-581529.php) |
| 北、中、南區科技教育推動輔導網絡 | 區域輔導團隊 | 教師培訓、課程支持與大學、科技中心串聯；各年度承接單位另查 | [整體推動架構](https://www.ey.gov.tw/File/294D1018C92995A0) |
| 各縣市自造教育及科技中心 | 教材及實作基地 | 木工、雷切、3D列印、電子、機器人、研習、借用資源等（依中心） | [國教署推動作業要點](https://www.k12ea.gov.tw/Tw/PublickInfo/EdufundDetail?filter=588AEF47-226C-4164-95A8-EE5EA941567F&id=3e7ad1c4-b310-47fc-8bf3-3089fd0f58e9) |
| 全國教師在職進修資訊網 | 研習資訊平台 | 師培生與現職教師查詢可參加研習、時數、活動名額 | [研習網](https://www1.inservice.edu.tw/) |

### 5.2 科技教育與教育科技學術單位
| 名稱 | 性質 | 建議追蹤 | 入口 |
|---|---|---|---|
| 中華民國工業科技教育學會 | 科技教育學術學會 | 生活科技教育研究、年會、教學專業交流；師培生優先 | [臺師大學會資訊](https://www.tahrd.ntnu.edu.tw/index.php/member_website/) |
| 中華民國技職教育學會 | 技職教育學會 | 技術實作課程、技職教育研究與銜接 | [學會簡介](https://www.atvenet.com/%E5%AD%B8%E6%9C%83%E7%B0%A1%E4%BB%8B) |
| 中華資訊與科技教育學會（CACET） | 資訊與教育科技學會 | STEAM、機器人活動、數位學習與教育科技研討會 | [CACET](https://www.cacet.org/) |
| 台灣教育傳播暨科技學會（TAECT） | 教育科技學術組織 | 教學設計、數位教材、學習成效、研究社群；與TechLab的ADDIE及教育科技背景相符 | [TAECT](https://taect.org.tw/about/about_taect/) |
| 國立臺灣師範大學科技應用與人力資源發展學系 | 大學師培與學術單位 | 生活科技師資培育、科技教育研究、課程競賽 | [系所](https://www.tahrd.ntnu.edu.tw/) |
| 國立高雄師範大學工業科技教育學系 | 大學師培與學術單位 | 科技教育師培、工程活動、課程教學及研習 | [系所](https://ite.nknu.edu.tw/?p=plan&type=intro) |
| 國立彰化師範大學（工業教育與技術等相關系所） | 大學與科技教育團隊 | 技職教育、工程技術、科學與實作課程 | [彰師大](https://www.ncue.edu.tw/) |
| 淡江大學教育科技學系 | 教育科技研究與教學設計系所 | 教學設計、互動教材、學習評量、數位學習；適合使用者跨域研究與專案開發 | [淡江教科系介紹](https://et.tku.edu.tw/et/?page_id=334) |
| 國立臺北教育大學相關教育科技、資訊與科教團隊 | 學術與教師培育 | 資訊科技、教育科技、跨域STEAM研究 | [北教大](https://www.ntue.edu.tw/) |

### 5.3 機器人、創客、科學與產業教育推廣
| 名稱 | 性質 | 用途 | 入口 |
|---|---|---|---|
| 台灣玉山機器人協會 ERA | 非營利社會團體 | FIRST、WRO、MARC等機器人賽事及教師培訓 | [ERA](https://www.era.org.tw/main/) |
| 台灣仿生科技發展協會 | 仿生科技設計教育 | 仿生設計、永續與自然啟發工程發想 | [Biomimicry Taiwan](https://www.biomimicrytaiwan.org/) |
| 亞太能源與科學教育協會 AESEA | 能源與科學教育 | iBridge、能源及實作競賽資源 | [AESEA](https://www.aesea.org/competitions/ibridge) |
| 社團法人台灣自造者協會 | 自造者推廣社群 | 數位製造、自造者文化、作品交流 | [Maker Faire Taipei主辦單位介紹](https://taipei.makerfaire.com/%E9%97%9C%E6%96%BC/about-2/) |
| Fablab Taipei 台北自造實驗室 | 創客工作坊／社群 | 數位製造、作品分享與自造者社群 | [場域入口](https://www.fablabtaipei.org/) |
| Maker Faire Taipei | 展覽與交流平台 | 創客作品展演及跨校、產業交流（非單一競賽） | [活動官網](https://makerfairetaipei.com/) |
| 財團法人仰望教育基金會 | 公益基金會 | 科學社團扶助、科學實作競賽 | [科學教育計畫](https://www.kaofamilyfoundation.org.tw/science-education/) |
| 鴻海教育基金會 | 教育公益資源 | 偏鄉AI、機器人、多元科技教育活動；各方案資格另查 | [基金會偏鄉AI扎根計畫](https://www.foxconnfoundation.org/plan/aicamp) |
| 國立臺灣科學教育館 | 公共科學教育館所 | 科學展覽、科展、探究與實作教育 | [科教館科展](https://twsf.ntsec.gov.tw/) |
| 國立科學工藝博物館 | 公共科技教育館所 | 教師研習、科技教室、教材教具、能源創意 | [科技教育專業教室](https://www.nstm.gov.tw/Resources/TechnologyEducation/classroom.htm) |
| 國立自然科學博物館 | 公共科學教育館所 | 科學探究、展覽及科學學習中心合作 | [三館科學學習中心說明](https://slc.nstm.gov.tw/content/index.aspx?Parser=1%2C3%2C22) |
| 國家地震工程研究中心 NCREE | 工程研究機構 | 抗震研究、工程教育、橋梁、建物模型案例 | [NCREE IDEERS](https://www.ncree.org/ideers/2026/) |
| 國科會及科學園區教育推廣單位 | 科普與科技推廣 | 科普體驗、能源動力、科研活動 | [Kiss Science活動](https://web.nstc.gov.tw/kissscience/2025/event074.html) |
| 精誠集團 YTP 執行團隊 | 企業教育計畫 | 少年圖靈程式競賽、人才培育 | [YTP](https://www.tw-ytp.org/about/) |

## 六、國際科技教育／工程教育／教育科技組織

| 名稱 | 分類 | 可參考重點 | 官方入口 |
|---|---|---|---|
| International Technology and Engineering Educators Association（ITEEA） | **科技與工程教育專業組織** | K–12科技與工程素養、課程、教師專發、標準資源；與生活科技最直接 | [ITEEA](https://www.iteea.org/about) |
| Council on Technology and Engineering Teacher Education（CTETE） | 科技與工程師資教育 | 師資教育、研究、專業發展與標準；適合師培生 | [CTETE](https://www.iteea.org/-ctete) |
| Pupils' Attitudes Toward Technology（PATT） | 國際科技教育研究交流 | 學生科技態度、科技教育研究會議與跨國交流 | [ITEEA國際合作介紹](https://www.iteea.org/international-centers) |
| International Conference on Technology Education（ICTE） | 亞太科技教育研討交流 | 科技教育與研究交流；屬研討會系列，非協會 | [ITEEA國際合作介紹](https://www.iteea.org/international-centers) |
| Design & Technology Association（英國D&T Association） | 設計與科技教育專業組織 | 課程設計、材料加工、教師專發、安全訓練、專業資源 | [D&T Association](https://www.designtechnology.org.uk/who-we-are/about-us) |
| IEEE TryEngineering | 國際工程教育推廣計畫 | K–12工程挑戰、教學活動、設計限制與學習單 | [TryEngineering 教案](https://tryengineering.org/explore-resources/lesson-plans/) |
| Fab Foundation／全球Fab Lab Network | 數位製造與自造者網絡 | 雷切、CNC、CAD、3D列印、開放實作、師資培訓 | [Fab Foundation](https://fabfoundation.org/about/) |
| FIRST | 國際青少年STEM非營利組織 | FLL、FTC、FRC等實作競賽；工程紀錄、團隊與機器人 | [FIRST](https://www.firstinspires.org/) |
| World Robot Olympiad Association（WRO） | 國際機器人教育賽事組織 | 機器人任務、創新與工程挑戰 | [WRO](https://wro-association.org/) |
| RoboCup Federation／RoboCupJunior | 國際機器人與AI教育計畫 | 自主控制、救援、足球及展演 | [RoboCupJunior](https://junior.robocup.org/) |
| VEX競賽體系與相關教育基金會 | 國際機器人教育／賽事 | 套件、機構、控制與分齡競賽；基金會名稱、臺灣合作角色依當屆官網更新 | [VEX Events](https://events.vex.com/) |
| International Society for Technology in Education（ISTE） | 教育科技專業組織 | 數位學習與科技融入教學標準；不是生活科技學科課綱 | [ISTE Standards](https://iste.org/standards) |
| Association for Educational Communications and Technology（AECT） | 教育科技／教學設計專業組織 | 教學系統設計、研究、教材與科技應用；適合TechLab教學設計理論 | [AECT](https://www.aect.org/aect/about) |

補充候選名單（未於本次查核，後續再確認正式網址與專案）：UNESCO-UNEVOC（技職教育）、Biomimicry Institute（國際仿生教育）、ASEE（美國工程教育學會）、NSTA（美國科學教學協會）、OECD（教育與技能政策研究）、日本技術教育相關學會（需查正式機構名稱）。歸類時標示一般教育、科學教育、職業教育及科技教育的差異，不混稱生活科技專業組織。

## 七、TechLab 網站新增規劃（未實作）

### 教師模式的建議導航
- 備課總覽
- 單元備課
- 課程競賽（原有校內自訂競賽工作室）
- 教甄練習區
- **競賽與科技教育資源**（新增）
  - 全國及縣市競賽
  - 國際競賽與臺灣選拔
  - 高中職進階觀摩
  - 國內科技教育組織、協會與教師團隊
  - 國際課程、教學資源、學術組織
  - 歷屆題目／官方案例連結
- 首頁維持學生學習導向，不主動展示教師選單；學生若需了解競賽，可由教師分享特定活動連結。

### 每張競賽資料卡欄位
正式名稱、年度、主題、辦理層級、年級／歲數、組別、報名方式（校內選拔、縣市推薦或直接組隊）、主辦／承辦／協辦各自欄位、指定器材與規格、報名期間／比賽日期（待查可留空）、費用（未確認留空）、官方資訊及簡章連結、最後查核日期、資格狀態、相關課程、實作題材、教師備課範本。

組織資訊欄位：正式名稱、中英文名、類型、服務區域、服務對象、資源類型（研習、教案、競賽、研究、場域、師資培育、標準）、官方連結、查核日期。禁止在未獲同意時稱為合作夥伴或使用對方Logo。

### 年級對應（優先實作）
| 年級/單元 | 競賽與教材銜接 |
|---|---|
| 國一 識圖與製圖 | 各類發明與實作設計圖、尺寸圖、3D模型及製程紀錄 |
| 國一 手工具 | PowerTech、生活科技創作競賽、橋梁原型的量測、材料、工件固定及安全操作 |
| 國一 機構 | PowerTech步行機構、凸輪、曲柄連桿、動力傳動；FTC/FLL/VEX/WRO入門 |
| 國一 結構 | iBridge、國中生活科技創作競賽、活動橋及抗震抗重橋梁；IDEERS作進階案例 |
| 國二 能源與動力 | 臺灣能、太陽能車、動力傳動、材料與製造 |
| 國三 電與控制 | START！AI智慧小車、臺北資通訊應用大賽、FTC/WRO、Arduino接線、TT馬達、感測器及控制 |
| 跨年級 | 科展、IEYI、HomeRun、科學探究、STEAM跨域題材、產品發明 |

### 競賽轉教學的範本
1. 點擊「延伸為課程活動」→ 選擇單元、競賽主題與適合學生的工具／材料。
2. 自訂 ABCD：例如國中七年級學生（A），在提供紙材、固定跨度、教師安全示範與統一測試規範的條件下（C），設計、製作並比較兩種橋梁結構（B），填寫完整實測紀錄並提出一項有證據的改良（D）。
3. 以 ADDIE 進行需求分析、教學設計、教具發展、課堂實施、蒐集證據與形成性改良。實作參考杜威經驗學習觀：問題—構想—試作—觀察—反思—改良。
4. 由教師決定統一材料及組別、測試程序、安全與停止條件及評量規準；不將網站動畫當作實務安全認證。
5. 串接V0.11的通用競賽工作室，載入自行建立之範本，輸出TXT規則與CSV實測紀錄。
6. 所有官方競賽的報名、權利、費用與器材規定以當屆簡章為準，網站只提供索引與校內練習設計。

## 八、待核實與更新任務
- 逐屆核對原使用者清單中的指導、主辦、承辦、協辦，尤其C03、C05、C06、C13、C14、C18及FRC、RoboCupJunior臺灣承辦；不得直接以原始敘述取代官方查核。
- 先維護A、B類國中確有參與管道的資源。每學年度更新一次資格、時程與資料連結；查不到當屆簡章時保留歷屆狀態。
- 確認使用者是否希望把校外競賽頁放於含教師模式的頁尾入口、教師導覽，及是否需要開放學生檢視；本次採「教師專區優先」的規劃假設。
- 保留原有競賽通用範本、38個機構／結構模型、手工具、雷切箱體、Arduino及教甄練習內容。
