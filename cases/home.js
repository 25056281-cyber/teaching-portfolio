let chosen=0
function openCase(i){
chosen=i
let root=document.querySelector('#method'),e=Number(en),l=lessons[i]
let slider=(id,name,a,b,v)=>'<label>'+name+' <input type=range id='+id+' min='+a+' max='+b+' value='+v+'> <output></output></label>'
let controls=[slider('r','−log₁₀ x',1,6,2),'<label><input id=r type=checkbox>'+t('已知两枚正面','Given both heads')+'</label>',slider('r','n',5,120,30)+slider('a','α (%)',1,15,5),'<label><input id=r type=checkbox checked>'+t('标准化','Standardise')+'</label>'][i]

root.innerHTML='<h2>'+t('独立教研与教学案例','Teaching cases & course design')+'</h2><div class="topics">'+lessons.map((v,k)=>'<button class="'+(i===k?'active':'')+'" onclick="openCase('+k+')">'+v[e]+'</button>').join('')+'</div><small>'+t(i<2?'本科基础':'高阶专题',i<2?'Foundations':'Advanced')+' · '+l[4]+' min</small><h2>'+l[2+e]+'</h2><div class="experiment"><b>'+t('课堂实验','Interactive lab')+'</b>　'+controls+'<canvas width="900" height="290"></canvas><div id="result" aria-live="polite"></div></div>'+l[7].map((v,j)=>'<div class="step"><h3>'+(j+1)+'　'+v[e]+'</h3><p>'+v[2+e]+'</p><blockquote>'+v[4]+'</blockquote><p>'+v[5+e]+'</p><details><summary>'+v[7+e]+'</summary>'+v[9+e]+'</details></div>').join('')+'<h3>R · '+t('计算复核','Reproduce')+'</h3><pre></pre><div class="row"><a href="cases/lab.R" download>'+t('下载 R 代码','Download R code')+'</a><button onclick="openCase('+((i+1)%4)+');location.hash=\'method\';document.querySelector(\'#method\').scrollIntoView()">'+t('下一案例','Next case')+' →</button></div>'
root.oninput=()=>draw()
root.querySelector('pre').textContent=['x <- 10^-(1:6)\n(log1p(x)-x)/x^2','set.seed(2026)\nA <- sample(0:1,100000,TRUE)==1\nB <- sample(0:1,100000,TRUE)==1\nC <- A==B\nmean(A & B & C)  # 0.25005','pnorm(sqrt(c(10,30,60))*.4-qnorm(.95))\n# 0.3519940 0.7074796 0.9269621','source("lab.R")\nround(std$v[1:4],3)\n# 36.199 19.207 11.124 7.069'][i]
const C=root.querySelector('canvas').getContext('2d'),r=root.querySelector('#r')
function draw(){
root.querySelectorAll('output').forEach(o=>o.value=o.previousElementSibling.value)
C.clearRect(0,0,900,290);C.font='24px Arial';C.fillStyle='#153450';let n=+r.value,z=r.checked,res=''
function bars(v,labels){let w=820/v.length;v.forEach((y,j)=>{C.fillStyle=j?'#167269':'#913d48';C.fillRect(40+w*j,235-y*190,w*.75,y*190);C.fillText(labels[j],40+w*j,269);if(v.length<8)C.fillText(y.toFixed(3),40+w*j,221-y*190)})}
if(i===0){let v=Array.from({length:6},(_,j)=>{let x=10**(-1-j);return (x-Math.log1p(x))/x**2});bars(v,[1,2,3,4,5,6]);res='x = 10⁻'+n+' · (x − log(1+x))/x² = '+v[n-1].toFixed(7)}
if(i===1){bars([.5,.5,z?1:.5],['P(C)','P(C | A)',z?'P(C | AB)':'P(C | B)']);res=z?'HH → C':'HH, TT → C'}
if(i===2){let a=root.querySelector('#a').value/100;function phi(x){let b=Math.abs(x),t=1/(1+.2316419*b),y=.39894228*Math.exp(-b*b/2)*t*(.31938153+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return x<0?y:1-y}
let lo=0,hi=5;for(let j=0;j<35;j++){let m=(lo+hi)/2;if(phi(m)<1-a)lo=m;else hi=m}
let power=x=>phi(Math.sqrt(n)*x-hi);C.strokeStyle='#156556';C.lineWidth=4;C.beginPath();for(let j=0;j<=800;j++)C.lineTo(50+j,235-207*power(j/800));C.stroke();C.fillText('1',10,35);C.fillText('0',10,235);C.fillText('δ = 0',50,269);C.fillText('δ = 1',790,269);C.fillStyle='#963547';C.fillRect(364,229-207*power(.4),12,12);res='π(0) = '+a+' · π(0.4) = '+power(.4).toFixed(4)}
if(i===3){let v=(z?wine.std:wine.raw).v;bars(v.map(y=>y/100),v.map((y,j)=>j+1));res='PC1: '+v[0].toFixed(3)+'% · PC1 + PC2: '+(v[0]+v[1]).toFixed(3)+'% · UCI Wine'}
root.querySelector('#result').textContent=res}
draw()
}
