let chosen=Math.max(0,Math.min(3,(Number(new URLSearchParams(location.search).get('case'))||1)-1))
function openCase(i){
chosen=i
const m=document.getElementById('method'), text=x=>x.split('|')[+en], esc=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
let j=0,nav='',body=''
let line=0
for(const s of booksData[i].slice(1)){
const block=typeset[i][++line]
if(s.startsWith('!'))body+='<pre>'+esc(s.slice(1))+'</pre>'
else if(s.startsWith('#')){
 const h=esc(text(s.slice(1)))
 j++
 nav+='<a href="#step'+j+'">'+j+' · '+h+'</a> '
 body+='<h3 id="step'+j+'">'+String(j).padStart(2,'0')+'　'+h+'</h3>'
}else if(s.startsWith('@'))body+='<div class="formula">'+block+'</div>'
else body+='<p>'+block[+en]+'</p>'
}
m.innerHTML='<style>#method h3{border-top:1px solid #bfd1ce;padding-top:25px;margin-top:36px;scroll-margin-top:75px}#method p{line-height:1.95;color:#223d49;font-size:17px}.formula{overflow-x:auto;color:#123c49;background:#f4f8f7;padding:0 12px}.formula+.formula{margin-top:5px}.idx a{display:inline-block;margin:6px 16px 6px 0;font-size:14px}#method .katex{font-size:1.06em}.formula .katex-display{min-width:max-content;padding:0 5px}#method{scroll-margin-top:60px;overflow-wrap:anywhere}</style><h2>'+t('独立教研与教学案例','Teaching cases')+'</h2><div class="topics">'+booksData.map((b,k)=>'<button class="'+(k===i?'active':'')+'" onclick="openCase('+k+')">'+text(b[0]).split(/[：:]/)[0]+'</button>').join('')+'</div><h2>'+text(booksData[i][0])+'</h2><div class="idx">'+nav+'</div>'+body+'<a href="#method">↑ '+t('案例目录','Case index')+'</a>'
const lab=document.createElement('div')
lab.className='experiment'
const [label,min,max,start]=[['x = 10⁻ᵏ · k',1,10,4],['λ',1,10,2],['P(reject | X = 5) %',0,100,93],[t('第二列倍数','Column 2 scale'),1,20,1]][i]
lab.innerHTML='<label>'+label+' <input type="range" min="'+min+'" max="'+max+'" value="'+start+'"></label><output style="display:block"></output>'
m.querySelector('.idx').after(lab)
const slider=lab.querySelector('input')
slider.oninput=()=>{
 const z=+slider.value,x=10**-z,d=2.5*(1+z*z),delta=Math.hypot(2.5*(1-z*z),4*z)
 lab.querySelector('output').textContent=z+'  ·  '+[
 t('直接计算','Direct')+' '+((Math.log(1+x)-x)/x**2).toFixed(7)+' / '+t('级数近似','Series')+' '+(-.5+x/3-x*x/4).toFixed(7),
 'E[X] = '+(1/z).toFixed(4)+' · E[X²] = '+(2/z**2).toFixed(4),
 t('大小','Size')+' '+(.01656361+.03608941*z/100).toFixed(6)+' · '+t('功效','Power')+' '+(.21486961+Math.exp(-4)*4**5/120*z/100).toFixed(6),
 t('第一主成分解释率','PC1 share')+' '+(50*(1+delta/d)).toFixed(2)+'%'
 ][i]
}
slider.oninput()
charts(m,i)
const fit=()=>m.querySelectorAll('.formula').forEach(el=>{
 const k=el.firstElementChild
 k.style.zoom=1
 k.style.zoom=Math.min(1,Math.max(.79,(el.clientWidth-26)/k.scrollWidth))
})
document.fonts.ready.then(fit)
window.onresize=fit
}

function charts(m,i){
const area=m.querySelector('.experiment')
const titles=[
[t('对数函数与泰勒多项式','Logarithm and Taylor polynomial'),t('绝对误差与余项上界','Absolute error and bound')],
[t('矩母函数与零点切线','MGF and tangent at zero'),t('精确尾概率与指数上界','Exact tail and exponential bound')],
[t('两种假设下的计数概率','Poisson mass under each hypothesis'),t('误报率与最优功效','Size and optimal power')],
[t('得分方差随方向的变化','Variance by direction'),t('中心化观测与正交投影','Observations and projections')]][i]
const [label,low,high,v,step]=[['m',1,7,2,1],['λ',1,5,2,.25],['γ',0,1,(.05-.0165636084806144)/.0360894088630967,.0001],['θ°',0,180,45,1]][i]
const colors=['#08675d','#bc5325','#526d90']
area.insertAdjacentHTML('beforeend','<div style="border-top:1px solid #bed2cd;margin-top:16px"><label>'+label+' <input type="range" min="'+low+'" max="'+high+'" value="'+v+'" step="'+step+'"></label><strong></strong><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(295px,100%),1fr));gap:12px">'+titles.map(s=>'<div style="min-width:0"><b>'+s+'</b><canvas width="840" height="550" style="width:100%;height:auto" aria-label="'+s+'"></canvas><small></small></div>').join('')+'</div></div>')
const control=area.querySelectorAll('input')[1]
function draw(){
const z=+control.value
area.querySelector('strong').textContent=z
area.querySelectorAll('canvas').forEach((cv,j)=>{
const g=cv.getContext('2d')
g.setTransform(2,0,0,2,0,0);g.fillStyle='white';g.fillRect(0,0,420,275)
const [a,b,c,d]=[[[-.6,.6,-1,.8],[-.6,.6,0,2.5*.6**(z+1)/(z+1)]],[[-1,1,.0,5],[0,5,0,1]],[[0,10,0,.3],[0,.16,0,.6]],[[0,180,0,5],[-3.7,3.7,-2.5,2.5]]][i][j]
const X=x=>60+338*(x-a)/(b-a),Y=y=>233-212*(y-c)/(d-c)
function line(points,color,width=2.6){
g.strokeStyle=color;g.lineWidth=width;g.beginPath();for(const [x,y] of points)g.lineTo(X(x),Y(y));g.stroke()
}
function dot(x,y,color){g.fillStyle=color;g.beginPath();g.arc(X(x),Y(y),5,0,7);g.fill()}
g.fillStyle='#304855';g.font='15px Arial'
for(let k=0;k<=4;k++){
const x=a+(b-a)*k/4,y=c+(d-c)*k/4
line([[a,y],[b,y]],'#dae4e2',1);line([[x,c],[x,d]],'#dae4e2',1)
g.textAlign='center';g.fillText(+x.toPrecision(3),X(x),255)
g.textAlign='right';g.fillText(+y.toPrecision(2),52,Y(y)+5)
}
g.save();g.beginPath();g.rect(59,16,344,223);g.clip()
const f=(fn,k)=>line(Array.from({length:401},(_,l)=>{let x=a+(b-a)*l/400;return [x,fn(x)]}),colors[k])
if(i===0){
const P=x=>Array.from({length:z},(_,k)=>x*(-x)**k/(k+1)).reduce((a,b)=>a+b)
f(x=>j?Math.abs(Math.log1p(x)-P(x)):Math.log1p(x),0)
f(x=>j?Math.abs(x)**(z+1)/((z+1)*(1-Math.abs(x))):P(x),1)
}else if(i===1){
f(x=>j?Math.exp(-z*x):z/(z-x),0)
f(x=>j?(z*x<=1?1:z*x*Math.exp(1-z*x)):1+x/z,1)
}else if(i===2){
let p=Math.exp(-2),q=Math.exp(-4),u=1,w=1,path=[[1,1]]
for(let k=0;k<=20;k++){
if(!j&&k<=10){line([[k-.09,0],[k-.09,p]],colors[0],5);line([[k+.09,0],[k+.09,q]],colors[1],5)}
u-=p;w-=q;path.push([u,w]);p*=2/(k+1);q*=4/(k+1)
}
if(j){line(path,colors[0]);line([[.05,0],[.05,.6]],colors[2],1.5);dot(.01656361+.03608941*z,.21486961+.15629345*z,colors[1])}
else dot(5,z*.3,colors[2])
}else{
let r=z*Math.PI/180,C=Math.cos(r),S=Math.sin(r)
if(!j){f(x=>2.5+2*Math.sin(x*Math.PI/90),0);dot(z,2.5+4*C*S,colors[1])}
else{line([[-6*C,-6*S],[6*C,6*S]],colors[2]);for(let [x,y] of [[-2,-1],[-1,-2],[0,1],[1,0],[2,2]]){
let h=x*C+y*S;line([[x,y],[h*C,h*S]],'#9ea5ac',1.6);dot(x,y,colors[0]);dot(h*C,h*S,colors[1])}}
}
g.restore()
cv.nextElementSibling.innerHTML=(i===2&&!j?['λ = 2','λ = 4','0.3γ']: [
[['log(1+x)','Pₘ(x)'],['|Rₘ|',t('上界','Bound')]],
[['M(t)','1 + t/λ'],['P(X ≥ a)','B(a)']],
[[],[t('最优功效','Power'),'γ', 'α = 0.05']],
[['V(θ)','θ'],['Z',t('投影','Projection'),t('方向','Axis')]]][i][j]).map((s,k)=>'<span style="color:'+colors[k]+'">● '+s+'</span>').join('　')
})
}
control.oninput=draw;draw()
if(i===1||i===2){
const prior=area.querySelector('input')
prior.closest('label').remove()
const out=area.querySelector('output')
control.oninput=()=>{prior.max=100;prior.step='any';prior.value=control.value*(i===2?100:1);prior.oninput();draw()}
control.oninput()
}
}
