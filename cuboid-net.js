
(function(){
'use strict';
const $=id=>document.getElementById(id),cv=$('scene'),ctx=cv.getContext('2d'),W=1000,H=660,rad=Math.PI/180;
const st={a:5,b:3,c:2,fold:0,yaw:-27,pitch:39,zoom:1,step:0,glow:true,rise:1,auto:false,t:0};
let frames=0,ani=null,autoStart=0,last=0,drag=null,reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const add=(p,q)=>p.map((x,i)=>x+q[i]),mul=(p,s)=>p.map(x=>x*s),vsub=(p,q)=>p.map((x,i)=>x-q[i]),cross=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],norm=p=>Math.hypot(...p),clamp=(v,l,h)=>Math.max(l,Math.min(h,v)),mix=(a,b,t)=>a+(b-a)*t,tween=x=>1-Math.pow(1-clamp(x,0,1),3);
function geometry(a,b,c,f){
 const theta=f*Math.PI/2,s=Math.sin(theta),k=Math.cos(theta);const A=[-a/2,-b/2,0],B=[a/2,-b/2,0],C=[a/2,b/2,0],D=[-a/2,b/2,0],front=[0,-s*c,k*c],back=[0,s*c,k*c],left=[-s*c,0,k*c],right=[s*c,0,k*c],top=[0,-Math.cos(2*theta)*b,Math.sin(2*theta)*b];
 const d1=add(D,back),c1=add(C,back);
 return [{id:'底面',pair:0,pts:[A,B,C,D],area:a*b},{id:'前面',pair:1,pts:[A,B,add(B,front),add(A,front)],area:a*c},{id:'后面',pair:1,pts:[D,C,c1,d1],area:a*c},{id:'左面',pair:2,pts:[A,D,add(D,left),add(A,left)],area:b*c},{id:'右面',pair:2,pts:[B,C,add(C,right),add(B,right)],area:b*c},{id:'顶面',pair:0,pts:[d1,c1,add(c1,top),add(d1,top)],area:a*b}];
}
function surface(a,b,c){return 2*(a*b+a*c+b*c)}
function bounds(fs){const pts=fs.flatMap(f=>f.pts);return [Math.min(...pts.map(p=>p[0])),Math.max(...pts.map(p=>p[0])),Math.min(...pts.map(p=>p[1])),Math.max(...pts.map(p=>p[1]))]}
function makeProjection(fs){
 const th=st.yaw*rad,phi=st.pitch*rad,cs=Math.cos(th),sn=Math.sin(th),sp=Math.sin(phi),cp=Math.cos(phi);
 let b=bounds(fs),extent=Math.max(b[1]-b[0],b[3]-b[2]),sc=clamp(370/Math.max(5.5,extent),23,66)*st.zoom;
 const cy=mix(0,(b[2]+b[3])/2,st.fold*.78);
 function project(p){let x=p[0],y=p[1]-cy,z=p[2],u=x*cs+y*sn,v=-x*sn+y*cs;return [W*.49+u*sc,H*.53+(-v*sp-z*cp)*sc,v*cp-z*sp]}
 project.sc=sc;return project;
}
let seed=8291;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
let texture=null;
function desk(){
 let g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,'#e1ab64');g.addColorStop(.42,'#b97839');g.addColorStop(1,'#654021');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 if(!texture&&typeof document.createElement==='function'){const c=document.createElement('canvas');c.width=W;c.height=H;const e=c.getContext&&c.getContext('2d');if(e){seed=8291;for(let j=0;j<300;j++){let y=rand()*H;e.beginPath();e.moveTo(-50,y);let amp=rand()*4;for(let x=0;x<=W+40;x+=40)e.lineTo(x,y+Math.sin(x/95+j)*amp);e.strokeStyle=j%3?'rgba(89,43,18,0.06)':'rgba(255,223,156,0.09)';e.lineWidth=rand()*2+.25;e.stroke()}for(let j=0;j<3600;j++){e.fillStyle=j%2?'#f6c58b17':'#47240d1a';e.fillRect(rand()*W,rand()*H,rand()*3+1,.6)}texture=c}}
 if(texture)ctx.drawImage(texture,0,0);
 const light=ctx.createRadialGradient(250,50,5,250,50,850);light.addColorStop(0,'#fff4c65a');light.addColorStop(1,'#13070024');ctx.fillStyle=light;ctx.fillRect(0,0,W,H);
 ctx.fillStyle='#422e21aa';ctx.fillRect(0,0,W,24);ctx.fillStyle='#f7d19a40';ctx.fillRect(0,24,W,1);
 ctx.save();ctx.translate(837,88);ctx.rotate(.39);ctx.shadowColor='#3f210a90';ctx.shadowBlur=7;ctx.shadowOffsetY=5;ctx.fillStyle='#284d3c';ctx.beginPath();ctx.roundRect(-92,-5,146,10,3);ctx.fill();ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.fillStyle='#517b61';ctx.fillRect(-86,-4,132,3);ctx.fillStyle='#e1b981';ctx.beginPath();ctx.moveTo(-109,0);ctx.lineTo(-91,-5);ctx.lineTo(-91,5);ctx.closePath();ctx.fill();ctx.fillStyle='#282720';ctx.beginPath();ctx.moveTo(-110,0);ctx.lineTo(-103,-2);ctx.lineTo(-103,2);ctx.closePath();ctx.fill();ctx.fillStyle='#bca87a';ctx.fillRect(44,-5,7,10);ctx.fillStyle='#a44a3e';ctx.fillRect(51,-5,7,10);ctx.restore();
}
function path(pts,close=true){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));if(close)ctx.closePath()}
function line(a,b,color,w,dash=[]){ctx.save();ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.strokeStyle=color;ctx.lineWidth=w;ctx.setLineDash(dash);ctx.stroke();ctx.restore()}
function paper(pr,fs){
 const B=bounds(fs),pad=1.3,x0=Math.min(-3.6,B[0]-pad),x1=Math.max(3.6,B[1]+pad),y0=Math.min(-3.3,B[2]-pad),y1=Math.max(3.6,B[3]+pad);
 const p=(x,y,z=-.12)=>pr([x,y,z]),corn=[p(x0,y0),p(x1,y0),p(x1,y1),p(x0,y1)];
 ctx.save();ctx.shadowColor='#2f160cc9';ctx.shadowBlur=23;ctx.shadowOffsetY=17;path(corn);ctx.fillStyle='#ead7af';ctx.fill();ctx.restore();
 const d=ctx.createLinearGradient(corn[3][0],corn[3][1],corn[1][0],corn[1][1]);d.addColorStop(0,'#fff4d7');d.addColorStop(1,'#d9c49c');path(corn);ctx.fillStyle=d;ctx.fill();ctx.strokeStyle='#8f774c';ctx.lineWidth=1;ctx.stroke();
 ctx.save();path(corn);ctx.clip();seed=92823;let minX=Math.min(...corn.map(q=>q[0])),maxX=Math.max(...corn.map(q=>q[0])),minY=Math.min(...corn.map(q=>q[1])),maxY=Math.max(...corn.map(q=>q[1]));
 for(let i=0;i<1900;i++){ctx.fillStyle=i%2?'#a5864910':'#fffde339';ctx.fillRect(minX+rand()*(maxX-minX),minY+rand()*(maxY-minY),1.1,1.1)}
 for(let y=y0+.5;y<y1-.05;y+=.38){line(p(x0+.25,y),p(x1-.25,y),'#886f491e',.7)}
 line(p(x0+.39,y0+.22),p(x0+.39,y1-.22),'#b2605355',1);
 const start=p(x0+.62,y1-.38),right=p(x1-.2,y1-.38),dy=p(x0+.62,y1-.72);
 ctx.save();ctx.transform((right[0]-start[0])/(x1-x0-.82),(right[1]-start[1])/(x1-x0-.82),(dy[0]-start[0])/.34,(dy[1]-start[1])/.34,start[0],start[1]);ctx.scale(.018,.018);ctx.font='bold 23px "Noto Sans CJK SC","Microsoft YaHei",sans-serif';ctx.fillStyle='#493e2c';ctx.fillText('AI数学 · 原创几何练习 01',0,0);ctx.font='16px "Noto Sans CJK SC","Microsoft YaHei",sans-serif';ctx.fillText('长方体展开与表面积｜观察、推导与验证',0,24);ctx.restore();
 const o=p(x0+.6,y0+.85),ox=p(x0+1.6,y0+.85),oy=p(x0+.6,y0-.15);
 ctx.save();ctx.transform((ox[0]-o[0])*.018,(ox[1]-o[1])*.018,(oy[0]-o[0])*.018,(oy[1]-o[1])*.018,o[0],o[1]);ctx.fillStyle='#655537';ctx.font='bold 16px "Noto Sans CJK SC","Microsoft YaHei",sans-serif';ctx.fillText('已知长、宽、高，求长方体表面积。',0,0);ctx.font='14px "Noto Sans CJK SC","Microsoft YaHei",sans-serif';ctx.fillText('a = '+st.a+' cm     b = '+st.b+' cm     c = '+st.c+' cm',0,23);ctx.restore();ctx.restore();
}
const colors=[['#f3c669','#b17634'],['#7bd7be','#34766c'],['#c4a97d','#886647']];
function label(p,text,color='#68401d',bg='#fff4d6',offset=0){
 ctx.save();ctx.font='bold 15px "Microsoft YaHei","Noto Sans CJK SC",sans-serif';const width=ctx.measureText(text).width+17,h=28,x=clamp(p[0]-width/2,6,W-width-6),y=clamp(p[1]-h/2+offset,48,H-h-64);
 ctx.shadowColor='#3d271b60';ctx.shadowBlur=5;ctx.shadowOffsetY=3;ctx.beginPath();ctx.roundRect(x,y,width,h,7);ctx.fillStyle=bg;ctx.fill();ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.strokeStyle='#a17c42aa';ctx.lineWidth=1;ctx.stroke();ctx.fillStyle=color;ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillText(text,x+width/2,y+h/2);ctx.restore();
}
function draw(t=0){
 desk();const fs=geometry(st.a,st.b,st.c,st.fold),pr=makeProjection(fs);paper(pr,fs);const lift=(1-st.rise)*.01;const world=(p)=>[p[0],p[1],Math.max(0,p[2]*st.rise+lift)];const all=fs.map(f=>({...f,px:f.pts.map(p=>pr(world(p)))}));all.sort((a,b)=>b.px.reduce((s,p)=>s+p[2],0)-a.px.reduce((s,p)=>s+p[2],0));
 // contact and cast shadows on the real plane
 ctx.save();ctx.globalAlpha=.38;ctx.filter='blur(9px)';for(const f of fs){const sh=f.pts.map(p=>pr([p[0]+p[2]*.29,p[1]-p[2]*.20,-.08]));path(sh);ctx.fillStyle='#4a2c14';ctx.fill()}ctx.restore();
 for(const f of all){const active=st.step===1||st.step===2||st.step===3,fade=st.step===0?.48:st.step===1?.80:.84,c=colors[f.pair];const p=f.px;const gradient=ctx.createLinearGradient(p[0][0],p[0][1],p[2][0]+.01,p[2][1]+.01);gradient.addColorStop(0,c[0]);gradient.addColorStop(1,c[1]);ctx.save();ctx.globalAlpha=fade*st.rise+.16;path(p);ctx.fillStyle=gradient;ctx.fill();ctx.restore();path(p);ctx.strokeStyle='#3c2c19';ctx.lineWidth=5;ctx.stroke();path(p);ctx.strokeStyle=active?c[0]:'#d8a555';ctx.lineWidth=2.7;ctx.stroke();
  // thin specular edge and moving luminous particles
  for(let i=0;i<4;i++){let a=p[i],b=p[(i+1)%4];if(st.glow&&st.rise>.9){ctx.save();ctx.shadowColor=c[0];ctx.shadowBlur=15;line(a,b,'#ffda80a0',3.5);ctx.shadowBlur=0;line(a,b,'#fff4c9d9',1.1);const phase=reduced?.5:((t/1850+i*.171+f.pair*.22)%1);const q=[mix(a[0],b[0],phase),mix(a[1],b[1],phase)];ctx.shadowBlur=13;ctx.shadowColor='#fff2a9';ctx.fillStyle='#fffbdd';ctx.beginPath();ctx.arc(q[0],q[1],2.6,0,Math.PI*2);ctx.fill();ctx.restore()}}
  if(st.fold>.73||st.step===1){const center=[p.reduce((a,q)=>a+q[0],0)/4,p.reduce((a,q)=>a+q[1],0)/4];if(st.fold>.72)label(center,f.id+' '+f.area.toFixed(f.area%1?2:0),'#372e20','#fff4d5');}
 }
 const P=p=>pr(world(p)), a=st.a,b=st.b,c=st.c;let A=P([-a/2,-b/2,0]),B=P([a/2,-b/2,0]),C=P([a/2,b/2,0]),F=P([a/2,-b/2-Math.sin(st.fold*Math.PI/2)*c,Math.cos(st.fold*Math.PI/2)*c]), mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
 if(st.fold<.72){label(mid(A,B),'a = '+a+' cm','#713c1b','#fff0cc',23);label([mid(B,C)[0]+48,mid(B,C)[1]+12],'b = '+b+' cm','#17564a','#e2f5de',16);label([mid(B,F)[0]+40,mid(B,F)[1]-23],'c = '+c+' cm','#795330','#fff0cc',-14);for(let [i,p] of [A,B,C,F].entries()){ctx.save();ctx.fillStyle='#a83b20';ctx.shadowColor='#f9af4b';ctx.shadowBlur=st.glow?13:0;ctx.beginPath();ctx.arc(p[0],p[1],5,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#fff5c9';ctx.lineWidth=2;ctx.stroke();if(st.glow&&!reduced&&i===1){ctx.beginPath();ctx.arc(p[0],p[1],10+((t/40)%13),0,Math.PI*2);ctx.strokeStyle='#fff3c979';ctx.stroke()}ctx.restore()}}
}
const captions=['从试卷上观察长方体，找出长、宽、高。','三组相对面分别全等。按颜色找出每组。','拖动展开滑杆：六个面沿棱旋转，面积不变。','把三组面积各乘以 2，得到整个表面积。'];
function refresh(){
 let {a,b,c,step}=st;$('state').textContent=st.fold>.98?'完全展开':st.fold>.02?'沿棱展开':'立体观察';$('stepno').textContent='0'+(step+1);$('caption').textContent=captions[step];$('fold').value=Math.round(st.fold*100);$('foldval').textContent=Math.round(st.fold*100)+'%';$('angle').value=Math.round(st.yaw);$('angleval').textContent=Math.round(st.yaw)+'°';$('pitch').value=Math.round(st.pitch);$('pitchval').textContent=Math.round(st.pitch)+'°';for(let [id,v] of [['aval',a],['bval',b],['cval',c]])$(id).textContent=v;
 $('boardnum').textContent='0'+(step+1)+' / 04';$('problem').textContent='一个长方体的长为 '+a+' cm，宽为 '+b+' cm，高为 '+c+' cm。将它沿棱剪开，展开成平面图形。';
 let rows=[['已知 a = '+a+'，b = '+b+'，c = '+c,'三条尺寸决定六个矩形。'],['上下：'+a+' × '+b+' = '+a*b+' cm²<br>前后：'+a+' × '+c+' = '+a*c+' cm²<br>左右：'+b+' × '+c+' = '+b*c+' cm²','每一组有两个全等的面。'],['展开前后，六面面积保持不变。','只改变空间位置，不改变边长。'],['S = 2(ab + ac + bc)<br>= 2 × ('+a*b+' + '+a*c+' + '+b*c+')','把三组相对面都计入。']];
 $('board').innerHTML=rows.slice(0,step+1).map((r,i)=>'<div class="boardline '+(i===step?'active':'')+'">'+r[0]+'<br><span class="small">'+r[1]+'</span></div>').join('')+(step===3?'<strong class="result">S = '+surface(a,b,c)+' cm²</strong>':'');
 document.querySelectorAll('[data-step]').forEach(e=>e.classList.toggle('current',Number(e.dataset.step)===step));
}
function setStep(step,ts=performance.now(),animate=true){st.step=clamp(step,0,3);let target=st.step>=2?1:0;ani=animate&&!reduced?{start:ts,from:st.fold,to:target,ms:1000}:null;if(!ani)st.fold=target;refresh();}
function stopAuto(){st.auto=false;$('auto').textContent='自动讲解'}
function render(t){st.t=t;if(ani){let q=clamp((t-ani.start)/ani.ms,0,1);st.fold=mix(ani.from,ani.to,tween(q));$('fold').value=Math.round(st.fold*100);$('foldval').textContent=Math.round(st.fold*100)+'%';$('state').textContent=st.fold>.98?'完全展开':st.fold>.02?'沿棱展开':'立体观察';if(q>=1)ani=null}if(st.rise<1)st.rise=clamp(st.rise+.033,0,1);if(st.auto&&t-autoStart>4100){if(st.step===3){stopAuto()}else{setStep(st.step+1,t);autoStart=t}}draw(t);frames++;requestAnimationFrame(render)}
for(const [id,key] of [['length','a'],['width','b'],['height','c']])$(id).oninput=e=>{st[key]=Number(e.target.value);$('feedback').textContent='';refresh()};
$('fold').oninput=e=>{ani=null;stopAuto();st.fold=+e.target.value/100;st.step=st.fold>.03?2:0;refresh()};$('angle').oninput=e=>{st.yaw=+e.target.value;refresh()};$('pitch').oninput=e=>{st.pitch=+e.target.value;refresh()};
$('next').onclick=()=>{stopAuto();setStep(st.step+1)};$('prev').onclick=()=>{stopAuto();setStep(st.step-1)};$('top').onclick=()=>{st.pitch=st.pitch>75?39:85;refresh()};$('glow').onclick=()=>{st.glow=!st.glow;$('glow').textContent='光效：'+(st.glow?'开':'关')};$('launch').onclick=()=>{stopAuto();st.rise=reduced?1:0;st.fold=0;ani=null;setStep(0,performance.now(),false)};$('auto').onclick=()=>{if(st.auto){stopAuto();return}setStep(0);st.rise=reduced?1:0;st.auto=true;autoStart=performance.now();$('auto').textContent='暂停讲解'};$('reset').onclick=()=>{stopAuto();ani=null;Object.assign(st,{a:5,b:3,c:2,fold:0,yaw:-27,pitch:39,zoom:1,step:0,rise:1});$('length').value=5;$('width').value=3;$('height').value=2;$('answer').value='';$('feedback').textContent='';refresh()};$('check').onclick=()=>{const val=$('answer').value;if(val.trim()===''){$('feedback').textContent='先写出你的答案。';return}$('feedback').textContent=Math.abs(Number(val)-surface(st.a,st.b,st.c))<1e-7?'正确！六面面积都算到了。':'再想想：每组相对面有几个？'};
document.querySelectorAll('[data-step]').forEach(e=>e.onclick=()=>{stopAuto();setStep(Number(e.dataset.step))});cv.onpointerdown=e=>{drag=[e.clientX,e.clientY];cv.setPointerCapture?.(e.pointerId)};cv.onpointermove=e=>{if(!drag)return;st.yaw=((st.yaw+(e.clientX-drag[0])*.6+540)%360)-180;st.pitch=clamp(st.pitch+(e.clientY-drag[1])*.45,18,85);drag=[e.clientX,e.clientY];$('angle').value=Math.round(st.yaw);$('angleval').textContent=Math.round(st.yaw)+'°';$('pitch').value=Math.round(st.pitch);$('pitchval').textContent=Math.round(st.pitch)+'°'};cv.onpointerup=cv.onpointercancel=()=>drag=null;cv.onwheel=e=>{e.preventDefault();st.zoom=clamp(st.zoom*Math.exp(-e.deltaY*.001),.55,1.45)};
refresh();draw(0);requestAnimationFrame(render);
window.PaperLab={st,geometry,surface,draw,setStep,refresh,render};
})();
