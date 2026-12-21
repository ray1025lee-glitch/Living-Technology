const TAU=Math.PI*2,rad=d=>d*Math.PI/180, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), num=(v,d=2)=>Number(v.toFixed(d)), polar=(r,a)=>[r*Math.cos(a),r*Math.sin(a)];
const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
const circle=(x,y,r,n=72)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(TAU*i/n),y+r*Math.sin(TAU*i/n)]);
const translate=(p,x,y)=>p.map(([a,b])=>[a+x,b+y]);
function bounds(paths){const all=paths.flat();return {minX:Math.min(...all.map(p=>p[0])),maxX:Math.max(...all.map(p=>p[0])),minY:Math.min(...all.map(p=>p[1])),maxY:Math.max(...all.map(p=>p[1]))}}
function gearProfile(z,m,pa){ // involute flank with radial transition to root
 const rp=m*z/2,rb=rp*Math.cos(rad(pa)),ra=rp+m,rf=Math.max(m*.4,rp-1.25*m),half=Math.PI/(2*z),inv=t=>t-Math.atan(t),tP=Math.tan(rad(pa)),tA=Math.sqrt(Math.max(0,(ra/rb)**2-1)),r0=Math.max(rb,rf),t0=Math.sqrt(Math.max(0,(r0/rb)**2-1)),phi=t=>half+inv(tP)-inv(t),p=[];
 for(let i=0;i<z;i++){const c=i*TAU/z,rootAngle=phi(t0);p.push(polar(rf,c-Math.PI/z),polar(rf,c-rootAngle));for(let j=0;j<=8;j++){let t=t0+(tA-t0)*j/8;p.push(polar(rb*Math.sqrt(1+t*t),c-phi(t)))}for(let j=1;j<=4;j++)p.push(polar(ra,c-phi(tA)+2*phi(tA)*j/4));for(let j=7;j>=0;j--){let t=t0+(tA-t0)*j/8;p.push(polar(rb*Math.sqrt(1+t*t),c+phi(t)))}p.push(polar(rf,c+rootAngle),polar(rf,c+Math.PI/z))}
 return p.filter((v,i)=>!i||Math.hypot(v[0]-p[i-1][0],v[1]-p[i-1][1])>1e-8)
}
function offsetPolygon(poly,amount){ // miter offset; positive expands a CCW loop
 if(!amount)return poly;const p=poly.filter((v,i)=>!i||Math.hypot(v[0]-poly[i-1][0],v[1]-poly[i-1][1])>1e-7);if(Math.hypot(p[0][0]-p.at(-1)[0],p[0][1]-p.at(-1)[1])<1e-7)p.pop();
 return p.map((b,i)=>{const a=p[(i+p.length-1)%p.length],c=p[(i+1)%p.length];const u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-b[0],c[1]-b[1]],ul=Math.hypot(...u),vl=Math.hypot(...v);if(ul<1e-8||vl<1e-8)return b;const n1=[u[1]/ul,-u[0]/ul],n2=[v[1]/vl,-v[0]/vl],den=1+n1[0]*n2[0]+n1[1]*n2[1];if(den<.05)return [b[0]+amount*n1[0],b[1]+amount*n1[1]];return [b[0]+amount*(n1[0]+n2[0])/den,b[1]+amount*(n1[1]+n2[1])/den]})
}
function partPaths(part,k=0){return [offsetPolygon(part.outline,k/2),...part.holes.map(h=>offsetPolygon(h,-k/2))]}
function placeParts(parts,gap=10){let x=8,y=8,rowH=0;return parts.map(p=>{const b=bounds([p.outline]),w=b.maxX-b.minX,h=b.maxY-b.minY;if(x+w>Math.max(460,w+16)&&x>8){x=8;y+=rowH+gap;rowH=0}const dx=x-b.minX,dy=y-b.minY;x+=w+gap;rowH=Math.max(rowH,h);return {...p,outline:translate(p.outline,dx,dy),holes:p.holes.map(h=>translate(h,dx,dy))}})}
function makeBox(b){
 const {w,d,h,t,clear,tabs}=b,margin=2*t,fw=w-2*margin,sd=d-2*margin-2*t,wall=h-t,tabLen=Math.min(18,Math.min(fw,sd)/(tabs*2.2)),slots=[],parts=[];
 function panel(name,len,at,axis){const centers=Array.from({length:tabs},(_,i)=>len*(i+1)/(tabs+1)),o=[[0,0],[len,0],[len,wall]];for(const c of centers.slice().reverse()){o.push([c+tabLen/2,wall],[c+tabLen/2,wall+t],[c-tabLen/2,wall+t],[c-tabLen/2,wall])}o.push([0,wall]);for(const c of centers){const sw=t+clear,sl=tabLen+clear;slots.push(axis==='x'?rect(margin+c-sl/2,at-sw/2,sl,sw):rect(at-sw/2,margin+t+c-sl/2,sw,sl))}parts.push({name,outline:o,holes:[]})}
 panel('前板',fw,margin+t/2,'x');panel('後板',fw,d-margin-t/2,'x');panel('左側板',sd,margin+t/2,'y');panel('右側板',sd,w-margin-t/2,'y');
 return {parts:[{name:'底板',outline:rect(0,0,w,d),holes:slots},...parts],margin,fw,sd,wall,tabLen,inside:[fw-2*t,sd,wall],slot:t+clear}
}
function exportSVG(parts,file,k=0){const paths=parts.flatMap(p=>partPaths(p,k)),b=bounds(paths),w=b.maxX-b.minX+10,h=b.maxY-b.minY+10;const d=p=>p.map(([x,y],i)=>(i?'L':'M')+num(x-b.minX+5,4)+' '+num(y-b.minY+5,4)).join(' ')+' Z';const s='<svg xmlns="http://www.w3.org/2000/svg" width="'+num(w,4)+'mm" height="'+num(h,4)+'mm" viewBox="0 0 '+num(w,4)+' '+num(h,4)+'"><g fill="none" stroke="#ff0000" stroke-width="0.1">'+paths.map(p=>'<path d="'+d(p)+'"/>').join('')+'</g></svg>';download(file+'.svg',s,'image/svg+xml')}
function exportDXF(parts,file,k=0){const paths=parts.flatMap(p=>partPaths(p,k)),b=bounds(paths);let v=['0','SECTION','2','HEADER','9','$ACADVER','1','AC1015','9','$INSUNITS','70','4','0','ENDSEC','0','SECTION','2','ENTITIES'];for(const p of paths){v.push('0','LWPOLYLINE','100','AcDbEntity','8','CUT','62','1','100','AcDbPolyline','90',String(p.length),'70','1');for(const [x,y] of p)v.push('10',String(num(x-b.minX+5,4)),'20',String(num(b.maxY-y+5,4)))}v.push('0','ENDSEC','0','EOF');download(file+'.dxf',v.join('\n')+'\n','application/dxf')}
function download(name,content,type='text/plain;charset=utf-8'){const url=URL.createObjectURL(new Blob([content],{type})),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500)}
