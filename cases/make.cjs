const fs=require('fs');process.chdir(__dirname)
let l=require('vm').runInNewContext(fs.readFileSync('lessons.js','utf8')+';lessons')
const R=String.raw
let figs=[R`\addplot[teal,thick,domain=-.6:.6,samples=80]{ln(1+x)};\addplot[red,domain=-.6:.6]{x};\legend{log(1+x),x}`,R`\addplot[ybar,fill=teal] coordinates {(1,.25)(2,.25)(3,.25)(4,.25)(5,.125)};`,R`\foreach \n in {10,30,60}{\addplot[thick] table {curve\n.dat};}\legend{10,30,60}`,R`\addplot[teal,thick] table[header=false,x index=0,y index=1]{pc.dat};\addplot[red,thick] table[header=false,x index=0,y index=2]{pc.dat};\legend{Raw,Scaled}`]
l.forEach(([a,b,c,d,m,id,p,steps],i)=>{
let tex=R`\documentclass[11pt]{article}
\usepackage[a4paper,margin=24mm]{geometry}
\usepackage[UTF8,fontset=none]{ctex}
\setCJKmainfont{Songti.ttc}[Path=/System/Library/Fonts/Supplemental/,FontIndex=6,BoldFont=Songti.ttc,BoldFeatures={FontIndex=1}]
\usepackage{pgfplots,amsmath,amssymb,hyperref}
\pgfplotsset{compat=1.18}
\definecolor{ink}{HTML}{143248}
\definecolor{sea}{HTML}{146258}
\setlength{\parindent}{0pt}\pagestyle{empty}
\begin{document}\color{ink}\linespread{1.25}\selectfont
`
let math=s=>s.replaceAll('−','-').replaceAll('→','\\to ').replaceAll('√n','\\sqrt n').replaceAll('x̄','\\bar x').replaceAll('ᵀ','^T').replaceAll('⁻¹','^{-1}').replaceAll('¹ᐟ²','^{1/2}').replaceAll('²','^2').replaceAll('³','^3').replaceAll('⁴','^4').replaceAll('⁶','^6').replaceAll('₁₋α','_{1-\\alpha}').replaceAll('₀.₉₅','_{0.95}').replaceAll('₀.₈₀','_{0.80}').replaceAll('₀','_0').replaceAll('₁','_1').replaceAll('ⱼ','_j').replaceAll('ₖ','_k').replace(/[αβγδλμσφπΦΛΣ≥≤≠≈]/g,x=>'\\'+['alpha','beta','gamma','delta','lambda','mu','sigma','phi','pi','Phi','Lambda','Sigma','ge','le','ne','approx']['αβγδλμσφπΦΛΣ≥≤≠≈'.indexOf(x)]+' ')
let escape=s=>s.replaceAll('%','\\%').replace(/[²³₀₁−γφα×≥σμδ]/g,x=>'$'+math(x).replace('×','\\times')+'$')
steps.forEach(([h,e,t,u,f,g,v,q,z,k,y],j)=>{
tex+=R`{\color{sea}\bfseries 叶珅儒 \quad / \quad ${a} \hfill ${m} min \quad ${j+1} / ${steps.length}}\par\medskip\hrule
\vspace{7mm}{\Large\bfseries ${c}}\par\smallskip\textit{${d}}
\par\vspace{6mm}{\large\bfseries\color{sea}${String(j+1).padStart(2,'0')} \quad ${h}}\quad\textit{${e}}\par\medskip
${escape(t)}\par{\small ${escape(u)}}\par
\begin{center}\color{sea}${f.includes('HH:')||f.includes('UCI')?f:'$'+math(f)+'$'}\end{center}
${escape(g)}\par{\small ${escape(v)}}\par
\vfill
${j===[0,3,5,4][i]?R`\begin{center}\begin{tikzpicture}\begin{axis}[width=13cm,height=4.7cm,grid=major,grid style={gray!15},legend style={font=\small},legend pos=${i==3?'north east':'north west'},${['xlabel=x','xtick={1,2,3,4,5},xticklabels={AB,AC,BC,ABC,Product},ymin=0,ymax=.32','xlabel=$\\delta$,ylabel=Power','xlabel=PC,ylabel={Share (\\%)}'][i]}]${figs[i]}\end{axis}\end{tikzpicture}\end{center}`:''}
\vfill\hrule\medskip
{\bfseries\color{sea}课堂追问}\quad ${escape(q)}\par{\small ${escape(z)}}\par\medskip
{\bfseries\color{sea}参考解答}\quad ${escape(k)}\par{\small ${escape(y)}}\par\vfill
{\small ${b} \quad / \quad 原讲义 PDF ${p} 页 \hfill Teaching Notes \quad 0${i+1}}
\newpage
`})
fs.writeFileSync('case'+(i+1)+'.tex',tex+'\\end{document}')
})
