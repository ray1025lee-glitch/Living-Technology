// TechLab original parametric rectangular joinery. Units mm. No third-party geometry.
const lbFaces=[
 {id:'bottom',name:'底板',axis:2,side:0,u:0,v:1,color:'#c5a16d'},
 {id:'top',name:'上蓋',axis:2,side:1,u:0,v:1,color:'#e0bc89'},
 {id:'front',name:'前板',axis:1,side:0,u:0,v:2,color:'#e4bd87'},
 {id:'back',name:'後板',axis:1,side:1,u:0,v:2,color:'#d5ad76'},
 {id:'left',name:'左側板',axis:0,side:0,u:1,v:2,color:'#d2a56d'},
 {id:'right',name:'右側板',axis:0,side:1,u:1,v:2,color:'#c29460'}
];
const lbDefault=()=>({schemaVersion:1,kind:'techlab-laser-box',name:'我的雷切箱',w:100,d:80,h:60,t:3,lid:true,finger:12,fit:0,kerf:0,comp:false,sw:300,sh:200,gap:5,rotate:true,holes:[]});
const lbArea=p=>p.reduce((s,[x,y],i)=>s+x*p[(i+1)%p.length][1]-y*p[(i+1)%p.length][0],0)/2;
function lbValidateInput(s){
 if(!s||s.kind!=='techlab-laser-box'||s.schemaVersion!==1||typeof s.name!=='string'||s.name.length>60||!['lid','comp','rotate'].every(k=>typeof s[k]==='boolean'))throw Error('箱體專案格式不相容');
 const range=(k,a,b)=>Number.isFinite(s[k])&&s[k]>=a&&s[k]<=b;
 if(!['w','d','h'].every(k=>range(k,20,300))||!range('t',1,12)||!range('finger',4,50)||!range('fit',0,.8)||!range('kerf',0,1)||!range('sw',50,1200)||!range('sh',50,1200)||!range('gap',2,30))throw Error('尺寸或加工參數超出工作室範圍');
 if(!Array.isArray(s.holes)||s.holes.length>24)throw Error('孔洞資料不正確');
 if(s.holes.some(o=>!o||!lbFaces.some(f=>f.id===o.face)||(o.face==='top'&&!s.lid)||!['circle','rect'].includes(o.type)||!['x','y','w','h'].every(k=>Number.isFinite(o[k]))||o.w<2||o.h<2))throw Error('孔洞參數不正確');
}
function lbAxis(L,t,finger,fit){
 const mid=L-2*t;
 if(mid<Math.max(3*t,9))throw Error('箱體尺寸太小，無法容納三段卡榫；請增加尺寸或減少厚度');
 let n=Math.max(3,Math.round(mid/finger));if(n%2===0)n++;
 if(n>41)n=41;
 while(n>3&&mid/n<Math.max(t,fit+1))n-=2;
 if(mid/n<Math.max(t,fit+1))throw Error('卡榫太窄，請調整箱體尺寸或板厚');
 const keys=[0,t];
 for(let i=1;i<n;i++){const x=t+mid*i/n;if(fit)keys.push(x-fit/2);keys.push(x);if(fit)keys.push(x+fit/2)}
 keys.push(L-t,L);
 return {L,t,mid,n,keys,seg:mid/n,fit};
}
function lbContour(xs,ys,cells){
 const edges=new Map(),key=(x,y)=>x+','+y;
 const e=(a,b)=>{const k=key(...a)+'>'+key(...b),rev=key(...b)+'>'+key(...a);if(edges.has(rev))edges.delete(rev);else edges.set(k,[a,b])};
 for(let j=0;j<ys.length-1;j++)for(let i=0;i<xs.length-1;i++)if(cells[j][i]){
   e([i,j],[i+1,j]);e([i+1,j],[i+1,j+1]);e([i+1,j+1],[i,j+1]);e([i,j+1],[i,j]);
 }
 if(!edges.size)throw Error('板件輪廓為空');
 const next=new Map();for(const [a,b] of edges.values()){const k=key(...a);if(next.has(k))throw Error('卡榫有孤立角點');next.set(k,b)}
 const start=edges.values().next().value[0],path=[],seen=new Set();let q=start;
 while(!seen.has(key(...q))){seen.add(key(...q));path.push([xs[q[0]],ys[q[1]]]);q=next.get(key(...q));if(!q)throw Error('面板輪廓未閉合')}
 if(key(...q)!==key(...start)||seen.size!==edges.size)throw Error('板件未形成單一輪廓');
 // Remove collinear points.
 return path.filter((b,i)=>{const a=path[(i+path.length-1)%path.length],c=path[(i+1)%path.length];return Math.abs((b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]))>1e-8});
}
function lbBuild(s){
 lbValidateInput(s);
 const t=s.t,L=[s.w+2*t,s.d+2*t,s.h+t+(s.lid?t:0)],axes=L.map(n=>lbAxis(n,t,s.finger,s.fit)),faces=lbFaces.filter(f=>s.lid||f.id!=='top'),parts=[];
 const faceAt=(a,side)=>faces.find(f=>f.axis===a&&f.side===side);
 const rank=f=>lbFaces.indexOf(f);
 const sideAt=(value,a)=>value<t-1e-7?0:value>L[a]-t+1e-7?1:null;
 for(const f of faces){
   const U=axes[f.u],V=axes[f.v],xs=U.keys,ys=V.keys;
   const owns=(x,y)=>{
     const u=sideAt(x,f.u),v=sideAt(y,f.v);
     const adjacent=[f];if(u!==null&&faceAt(f.u,u))adjacent.push(faceAt(f.u,u));
     if(v!==null&&faceAt(f.v,v))adjacent.push(faceAt(f.v,v));
     if(adjacent.length===1)return true;
     const priority=adjacent.slice().sort((a,b)=>rank(a)-rank(b));
     if(adjacent.length===3||(u!==null&&v!==null))return priority[0]===f;
     const ax=u!==null?V:U,value=u!==null?y:x,p=(value-t)/ax.seg;
     const n=Math.min(ax.n-1,Math.max(0,Math.floor(p))),owner=priority[n%2];
     if(owner!==f)return false;
     // Half-gap on both sides of internal tab boundaries. Central panel remains unchanged.
     if(s.fit&&((n>0&&value-(t+n*ax.seg)<s.fit/2-1e-7)||(n<ax.n-1&&t+(n+1)*ax.seg-value<s.fit/2-1e-7)))return false;
     return true;
   };
   const cells=ys.slice(0,-1).map((a,j)=>xs.slice(0,-1).map((b,i)=>owns((b+xs[i+1])/2,(a+ys[j+1])/2)));
   const outline=lbContour(xs,ys,cells),holes=[];
   const holeBoxes=[];
   for(const o of s.holes.filter(o=>o.face===f.id)){
     const w=o.w,h=o.type==='circle'?w:o.h,edge=t+Math.max(1,t/2);
     const box=[o.x-w/2,o.y-h/2,o.x+w/2,o.y+h/2];
     if(box[0]<edge||box[1]<edge||box[2]>U.L-edge||box[3]>V.L-edge)throw Error(f.name+'孔洞太靠近板緣或卡榫');
     if(holeBoxes.some(b=>box[0]<b[2]+1&&box[2]>b[0]-1&&box[1]<b[3]+1&&box[3]>b[1]-1))throw Error(f.name+'孔洞太靠近或重疊');
     holeBoxes.push(box);holes.push(o.type==='circle'?circle(o.x,o.y,w/2,72):rect(box[0],box[1],w,h));
   }
   parts.push({...f,width:U.L,height:V.L,outline,holes,cells,xs,ys,owns});
 }
 return {L,t,axes,parts};
}
function lbIntersects(p){
 // Conservative simple polygon test including nonadjacent collinear contact.
 const eps=1e-7,ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 const between=(x,a,b)=>x>=Math.min(a,b)-eps&&x<=Math.max(a,b)+eps;
 const on=(a,b,c)=>Math.abs(ori(a,b,c))<eps&&between(c[0],a[0],b[0])&&between(c[1],a[1],b[1]);
 for(let i=0;i<p.length;i++){
   const a=p[i],b=p[(i+1)%p.length];if(Math.hypot(a[0]-b[0],a[1]-b[1])<eps)return true;
   for(let j=i+2;j<p.length;j++){if(i===0&&j===p.length-1)continue;const c=p[j],d=p[(j+1)%p.length],u=ori(a,b,c),v=ori(a,b,d),w=ori(c,d,a),z=ori(c,d,b);
    if((u*v<-eps&&w*z<-eps)||on(a,b,c)||on(a,b,d)||on(c,d,a)||on(c,d,b))return true;
   }
 }return false;
}
function lbCutModel(s,model){
 const k=s.comp?s.kerf/2:0;
 return model.parts.map(p=>{
   if(s.comp&&s.kerf>=Math.min(s.t, ...model.axes.map(v=>v.seg-s.fit))/2)throw Error('切縫補償相對卡榫太大');
   const outline=offsetPolygon(p.outline,k),holes=p.holes.map(h=>offsetPolygon(h,-k));
   for(const [i,path] of [outline,...holes].entries()){
     const orig=[p.outline,...p.holes][i];
     if(!path.every(q=>q.every(Number.isFinite))||lbArea(path)<.2||lbIntersects(path))throw Error(p.name+'補償造成無效輪廓');
     // Miter offset must preserve edge direction and path structure.
     if(k&&path.some((a,j)=>{let b=path[(j+1)%path.length],c=orig[j],d=orig[(j+1)%orig.length];return (b[0]-a[0])*(d[0]-c[0])+(b[1]-a[1])*(d[1]-c[1])<=1e-8}))throw Error(p.name+'補償使細節消失');
   }
   return {...p,outline,holes}
 });
}
function lbLayout(parts,s){
 const sheets=[],gap=s.gap;
 const normalize=(p,rot)=>{const f=q=>q.map(([x,y])=>rot?[-y,x]:[x,y]),o=f(p.outline),h=p.holes.map(f),b=bounds([o]);return {w:b.maxX-b.minX,h:b.maxY-b.minY,outline:translate(o,-b.minX,-b.minY),holes:h.map(q=>translate(q,-b.minX,-b.minY)),rot}};
 const ordered=parts.slice().sort((a,b)=>Math.max(b.width,b.height)-Math.max(a.width,a.height));
 for(const p of ordered){
   const options=[normalize(p,false),...(s.rotate?[normalize(p,true)]:[])].filter(q=>q.w+2*gap<=s.sw+1e-7&&q.h+2*gap<=s.sh+1e-7);
   if(!options.length)throw Error(p.name+'放不進指定板材，請增加板材尺寸或啟用旋轉');
   let best=null;
   for(let idx=0;idx<=sheets.length;idx++){
     const sheet=sheets[idx]||{parts:[],rows:[]};
     for(let r=0;r<=sheet.rows.length;r++)for(const o of options){
       const row=sheet.rows[r],x=row?row.x:gap,y=row?row.y:(sheet.rows.at(-1)?sheet.rows.at(-1).y+sheet.rows.at(-1).h+gap:gap);
       if(x+o.w+gap>s.sw+1e-7||y+o.h+gap>s.sh+1e-7||(row&&o.h>row.h+1e-7))continue;
       const score=idx*1e7+(row?0:1e6)+y*100+x+o.h;
       if(!best||score<best.score)best={idx,r,o,x,y,score};
     }
     if(best)break;
   }
   if(!best)throw Error('排版失敗');
   const {idx,r,o,x,y}=best;if(!sheets[idx])sheets[idx]={parts:[],rows:[]};let sheet=sheets[idx];
   if(!sheet.rows[r])sheet.rows[r]={x:gap,y,h:o.h};sheet.rows[r].x=x+o.w+gap;
   sheet.parts.push({name:p.name,id:p.id,x,y,w:o.w,h:o.h,rot:o.rot,outline:translate(o.outline,x,y),holes:o.holes.map(h=>translate(h,x,y))});
 }
 return sheets;
}
const lbPath=p=>p.map(([x,y],i)=>(i?'L':'M')+num(x,5)+' '+num(y,5)).join(' ')+' Z';
function lbSVG(sheet,s){return '<svg xmlns="http://www.w3.org/2000/svg" width="'+s.sw+'mm" height="'+s.sh+'mm" viewBox="0 0 '+s.sw+' '+s.sh+'"><g id="CUT" fill="none" stroke="#ff0000" stroke-width="0.1">'+sheet.parts.flatMap(p=>[p.outline,...p.holes]).map(p=>'<path d="'+lbPath(p)+'"/>').join('')+'</g></svg>'}
function lbDXF(sheet,s){const v=['0','SECTION','2','HEADER','9','$ACADVER','1','AC1015','9','$INSUNITS','70','4','0','ENDSEC','0','SECTION','2','ENTITIES'];for(const p of sheet.parts.flatMap(p=>[p.outline,...p.holes])){v.push('0','LWPOLYLINE','100','AcDbEntity','8','CUT','62','1','100','AcDbPolyline','90',String(p.length),'70','1');for(const [x,y] of p)v.push('10',String(num(x,5)),'20',String(num(s.sh-y,5)))}return v.concat('0','ENDSEC','0','EOF').join('\n')+'\n'}
function lb3D(c,w,h,model,yaw,pitch,zoom,explode,selected){
 const {L,t,parts}=model,cs=Math.cos(yaw),ss=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),center=L.map(x=>x/2),scale=Math.min(w,h)/(Math.hypot(...L)+explode*70)*zoom*.92;
 const project=v=>{let [x,y,z]=v.map((q,i)=>q-center[i]),a=x*cs-y*ss,b=-x*ss-y*cs;return [w/2+a*scale,h/2-(z*cp-b*sp)*scale,b*cp+z*sp]};
 sevenStage(c,w,h);
 const faces=[],labels=[];
 if(pitch>.02)sevenShadow(c,[[0,0,-explode*38],[L[0],0,-explode*38],[0,L[1],-explode*38],[L[0],L[1],-explode*38]].map(project),.21);
 for(const p of parts){
  const n=p.side?1:-1,offset=explode*38*n,at=(q,depth)=>{let v=[0,0,0];v[p.u]=q[0];v[p.v]=q[1];v[p.axis]=(p.side?L[p.axis]-t:0)+depth+offset;return project(v)};
  const face=(paths,color)=>{const P=paths.map(path=>path.map(q=>at(q[0],q[1])));faces.push({paths:P,color,depth:P[0].reduce((a,b)=>a+b[2],0)/P[0].length,selected:p.id===selected})};
  for(const depth of [0,t])face([p.outline,...p.holes].map(path=>path.map(q=>[q,depth])),p.color);
  for(const path of [p.outline,...p.holes])for(let i=0;i<path.length;i++){let a=path[i],b=path[(i+1)%path.length];face([[[a,0],[b,0],[b,t],[a,t]]],'#9a744a')}
  labels.push({name:p.name,pos:at([p.width/2,p.height/2],p.side?t:0),id:p.id});
 }
 // Positive view depth is closer to the viewer.
 const polyPath=q=>{c.moveTo(q[0][0],q[0][1]);q.slice(1).forEach(v=>c.lineTo(v[0],v[1]));c.closePath()};
 faces.sort((a,b)=>a.depth-b.depth).forEach(f=>{c.beginPath();f.paths.forEach(polyPath);const P=f.paths[0],p=P[0],q=P[1],r=P.find((x,i)=>i>1&&Math.hypot(...W3.cross(W3.sub(q,p),W3.sub(x,p)))>.001)||P[2],N=W3.unit(W3.cross(W3.sub(q,p),W3.sub(r,p)));if(N[2]<0)N.splice(0,3,...W3.mul(N,-1));c.fillStyle=sevenFacePaint(c,f.selected?'#a0c7ba':f.color,[N[0],-N[1],N[2]],P,[-.42,.72,.58],[0,0,1]);c.fill('evenodd');c.strokeStyle=f.selected?'#287967':'#896d4b99';c.lineWidth=f.selected?1.4:.6;c.stroke()});
 if(explode>.16)for(const l of labels){c.fillStyle='#254d55';c.font='12px sans-serif';c.textAlign='center';c.fillText(l.name,l.pos[0],l.pos[1]-6)}
 c.font='12px sans-serif';c.textAlign='left';c.fillStyle='#617985';c.fillText('拖曳旋轉 · 滾輪縮放',14,h-14);
}
function mountLaserStudio(root){
 let s=get('laser-project-v1',lbDefault());try{lbValidateInput(s);if(s.kind!=='techlab-laser-box')throw 0}catch{s=lbDefault()}
 let mode='3d',yaw=-.65,pitch=.55,zoom=1,explode=0,selected='front',sheet=0,model,layout,drag=null;
 const q=sel=>root.querySelector(sel),qa=sel=>[...root.querySelectorAll(sel)];
 const fld=(key,label,min,max,step=1)=>'<label class="tl-field">'+label+'<input data-lb="'+key+'" type="number" min="'+min+'" max="'+max+'" step="'+step+'"></label>';
 root.innerHTML='<div class="tl-studio"><div class="tl-side"><section class="card panel"><h3>箱體尺寸</h3><label class="tl-field">專案名稱<input data-lb="name" maxlength="60"></label><div class="tl-fields">'+fld('w','內寬 W（mm）',20,300)+fld('d','內深 D（mm）',20,300)+fld('h','內高 H（mm）',20,300)+fld('t','實測板厚（mm）',1,12,.1)+'</div><label class="checkbox-row"><input data-lb="lid" type="checkbox">包含上蓋</label><h3>卡榫與加工</h3><div class="tl-fields">'+fld('finger','目標節距（mm）',4,50)+fld('fit','組合留隙（mm）',0,.8,.05)+fld('kerf','全切縫寬（mm）',0,1,.01)+'</div><label class="checkbox-row"><input data-lb="comp" type="checkbox">輸出時補償切縫</label><p class="small muted">先量測板厚與切縫，補償不可在機台重複套用。</p></section><section class="card panel"><h3>面板開孔</h3><label class="tl-field">選擇面板<select id="lbFace"></select></label><div class="tl-fields"><label class="tl-field">形狀<select id="lbHoleType"><option value="circle">圓孔</option><option value="rect">矩形孔</option></select></label><label class="tl-field">寬／直徑 mm<input id="lbHoleW" type="number" value="10" min="2"></label><label class="tl-field">高 mm（矩形）<input id="lbHoleH" type="number" value="10" min="2"></label><label class="tl-field">中心 X mm<input id="lbHoleX" type="number" value="30"></label><label class="tl-field">中心 Y mm<input id="lbHoleY" type="number" value="30"></label></div><button class="btn secondary smallbtn" id="lbAddHole">加入孔洞</button><div id="lbHoles"></div></section></div><div class="tl-main"><section class="card panel"><div class="tl-toolbar"><div class="tl-segments"><button data-lbv="3d" class="active">3D 組裝</button><button data-lbv="face">單片面板</button><button data-lbv="layout">2D 排版</button></div><button class="btn secondary smallbtn" id="lbResetView">重設視角</button></div><div class="tl-canvas-wrap"><canvas id="lbCanvas" aria-label="雷切箱體及板件預覽"></canvas></div><div id="lbViewControls" class="tl-toolbar"><label class="tl-range">分解程度<input id="lbExplode" type="range" min="0" max="1" step=".02" value="0"></label><button class="btn secondary smallbtn" id="lbFront">前視</button><button class="btn secondary smallbtn" id="lbTop">俯視</button></div><div id="lbMetrics" class="tl-metrics"></div><div id="lbStatus" class="info" role="status"></div></section><section class="card panel"><h3>板材排版與輸出</h3><div class="tl-fields">'+fld('sw','板材寬（mm）',50,1200)+fld('sh','板材高（mm）',50,1200)+fld('gap','板件／外緣間距（mm）',2,30)+'</div><label class="checkbox-row"><input data-lb="rotate" type="checkbox">允許旋轉 90° 排版</label><div class="tl-toolbar"><label class="tl-field">板材<select id="lbSheet"></select></label><div class="actions"><button class="btn" id="lbSvg">SVG</button><button class="btn secondary" id="lbDxf">DXF</button></div></div><label class="checkbox-row"><input id="lbReview" type="checkbox">已了解輸出須經教師試切、核對尺寸與設備規範</label><div class="actions"><button class="btn secondary smallbtn" id="lbSave">儲存專案</button><button class="btn secondary smallbtn" id="lbJSON">下載 JSON</button><label class="btn secondary smallbtn tl-file">匯入 JSON<input id="lbImport" type="file" accept=".json,application/json"></label><button class="btn secondary smallbtn" id="lbReset">重設箱體</button></div></section></div></div>';
 const cv=q('#lbCanvas'),sync=()=>{qa('[data-lb]').forEach(el=>{let k=el.dataset.lb;if(el.type==='checkbox')el.checked=!!s[k];else el.value=s[k]});q('#lbFace').innerHTML=lbFaces.filter(f=>s.lid||f.id!=='top').map(f=>'<option value="'+f.id+'">'+f.name+'</option>').join('');if(!s.lid&&selected==='top')selected='front';q('#lbFace').value=selected};
 function status(msg,bad=false){q('#lbStatus').textContent=msg;q('#lbStatus').classList.toggle('tl-error',bad)}
 function draw(){
  const o=canvasCtx(cv);if(!o)return;const {c,w,h}=o;c.clearRect(0,0,w,h);c.fillStyle='#f8fbfc';c.fillRect(0,0,w,h);gridBg(c,w,h,20,'#a4b7bd25');
  if(!model){textC(c,'請修正箱體參數',w/2,h/2,'#a04735',16);return}
  if(mode==='3d'){lb3D(c,w,h,model,yaw,pitch,zoom,explode,selected);return}
  let parts,sw,sh;
  if(mode==='face'){let p=model.parts.find(p=>p.id===selected)||model.parts[0];parts=[{...p,x:0,y:0,w:p.width,h:p.height}];sw=p.width;sh=p.height}
  else {if(!layout){textC(c,'無可用排版',w/2,h/2,'#a04735',16);return}parts=layout[sheet].parts;sw=s.sw;sh=s.sh}
  const k=Math.min((w-54)/sw,(h-54)/sh),ox=(w-sw*k)/2,oy=(h-sh*k)/2;
  c.save();c.translate(ox,oy);c.scale(k,k);c.fillStyle='#f3ebdc';c.fillRect(0,0,sw,sh);c.strokeStyle='#82958d';c.lineWidth=1/k;c.strokeRect(0,0,sw,sh);
  const path=p=>{c.moveTo(...p[0]);p.slice(1).forEach(q=>c.lineTo(...q));c.closePath()};
  for(let p of parts){c.beginPath();[p.outline,...p.holes].forEach(path);c.fillStyle=mode==='layout'?'#d8e9e1':'#e4c397';c.fill('evenodd');c.strokeStyle='#b24a3c';c.lineWidth=1/k;c.stroke();c.font=(11/k)+'px sans-serif';c.fillStyle='#2c4c4f';c.textAlign='center';c.fillText(p.name,p.x+p.w/2,p.y+p.h/2)}
  c.restore();textC(c, num(sw)+' × '+num(sh)+' mm',w/2,h-8,'#56717c',12);
 }
 function buttons(){q('#lbSvg').disabled=q('#lbDxf').disabled=!layout||!q('#lbReview').checked}
 function refresh(){
  model=null;layout=null;
  try{model=lbBuild(s);const cut=lbCutModel(s,model);layout=lbLayout(cut,s);sheet=Math.min(sheet,layout.length-1);status('幾何與排版檢查通過 · 仍需教師確認試切和設備規範。')}
  catch(e){status(e.message||'參數無效',true)}
  q('#lbSheet').innerHTML=layout?layout.map((a,i)=>'<option value="'+i+'">板材 '+(i+1)+' / '+layout.length+' · '+a.parts.length+' 片</option>').join(''):'<option>無可用排版</option>';q('#lbSheet').value=sheet;
  q('#lbMetrics').innerHTML=model?'<span><b>'+model.parts.length+'</b> 片板件</span><span>外尺寸 <b>'+model.L.map(x=>num(x)).join(' × ')+' mm</b></span><span>榫深 <b>'+s.t+' mm</b></span><span>板材 <b>'+(layout?.length||'—')+' 張</b></span>':'';
  q('#lbHoles').innerHTML=s.holes.length?s.holes.map((h,i)=>'<div class="tl-list-item">'+esc(lbFaces.find(f=>f.id===h.face)?.name||h.face)+' · '+(h.type==='circle'?'圓孔':'矩形孔')+' '+num(h.w)+' mm <button class="btn secondary smallbtn" data-lbremove="'+i+'">移除</button></div>').join(''):'<p class="small muted">尚無開孔</p>';
  qa('[data-lbremove]').forEach(b=>b.onclick=()=>{s.holes.splice(+b.dataset.lbremove,1);q('#lbReview').checked=false;refresh()});buttons();draw();
 }
 const view=v=>{mode=v;qa('[data-lbv]').forEach(b=>b.classList.toggle('active',b.dataset.lbv===v));q('#lbViewControls').hidden=v!=='3d';draw()};
 sync();qa('[data-lb]').forEach(el=>el.onchange=()=>{const k=el.dataset.lb;s[k]=el.type==='checkbox'?el.checked:k==='name'?el.value:Number(el.value);q('#lbReview').checked=false;if(k==='lid'){if(!s.lid)s.holes=s.holes.filter(h=>h.face!=='top');sync()}refresh()});
 qa('[data-lbv]').forEach(b=>b.onclick=()=>view(b.dataset.lbv));q('#lbFace').onchange=e=>{selected=e.target.value;draw()};q('#lbSheet').onchange=e=>{sheet=+e.target.value;view('layout')};
 q('#lbAddHole').onclick=()=>{const h={face:selected,type:q('#lbHoleType').value,x:+q('#lbHoleX').value,y:+q('#lbHoleY').value,w:+q('#lbHoleW').value,h:+q('#lbHoleH').value};s.holes.push(h);try{lbBuild(s)}catch(e){s.holes.pop();status(e.message,true);return}q('#lbReview').checked=false;refresh();view('face')};
 q('#lbExplode').oninput=e=>{explode=+e.target.value;draw()};q('#lbFront').onclick=()=>{yaw=0;pitch=0;draw()};q('#lbTop').onclick=()=>{yaw=0;pitch=Math.PI/2-.001;draw()};q('#lbResetView').onclick=()=>{yaw=-.65;pitch=.55;zoom=1;explode=0;q('#lbExplode').value=0;draw()};
 cv.onpointerdown=e=>{if(mode==='3d'){drag={x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)}};cv.onpointermove=e=>{if(!drag)return;yaw+=(e.clientX-drag.x)*.012;pitch=clamp(pitch+(e.clientY-drag.y)*.012,-1.55,1.55);drag={x:e.clientX,y:e.clientY};draw()};cv.onpointerup=cv.onpointercancel=()=>drag=null;cv.onwheel=e=>{if(mode==='3d'){e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*.001),.5,2.5);draw()}};
 q('#lbReview').onchange=buttons;
 for(const [id,ext,f] of [['#lbSvg','svg',lbSVG],['#lbDxf','dxf',lbDXF]])q(id).onclick=()=>{if(layout&&q('#lbReview').checked)download('TechLab-box-sheet-'+(sheet+1)+'.'+ext,f(layout[sheet],s),ext==='svg'?'image/svg+xml':'application/dxf')};
 q('#lbSave').onclick=()=>{save('laser-project-v1',s);toast('箱體專案已儲存')};q('#lbJSON').onclick=()=>download('TechLab-laser-box.json',JSON.stringify(s,null,2),'application/json');
 q('#lbImport').onchange=async e=>{try{let file=e.target.files[0];if(!file||file.size>200000)throw Error('檔案過大');let z=JSON.parse(await file.text());if(z.kind!=='techlab-laser-box'||z.schemaVersion!==1)throw Error('專案格式不相容');lbValidateInput(z);lbBuild(z);s={...lbDefault(),...z};sync();q('#lbReview').checked=false;refresh();toast('已匯入')}catch(err){toast(err.message||'匯入失敗')}e.target.value=''};
 q('#lbReset').onclick=()=>{s=lbDefault();selected='front';sync();q('#lbReview').checked=false;refresh()};
 window.addEventListener('resize',draw);cleanups.push(()=>window.removeEventListener('resize',draw));refresh();
}
