const fs=require('fs');global.window={};eval(fs.readFileSync('words.js','utf8'));global.WD=window.WD;
global.END=491.5;global.document={};
let code=fs.readFileSync('lib.js','utf8')+fs.readFileSync('scenes.js','utf8');
const EV=new Map();global.__rec=(k,t0,info)=>{if(typeof t0==='number'&&isFinite(t0)){const key=k+'@'+t0.toFixed(3);if(!EV.has(key))EV.set(key,[k,+t0.toFixed(3),String(info).slice(0,40)])}};
for(const [fn,argi,infoi] of [['stamp',5,0],['clip',5,0],['photo',6,0],['strike',4,0],['ring',5,0],['svgEl',5,6],['kin',6,0],['label',4,0],['panel',5,0],['typeT',5,0]]){
 code=code.replace(new RegExp('function '+fn+'\\(([^)]*)\\)\\{'),(m,args)=>m+`__rec('${fn}',arguments[${argi}],arguments[${infoi}]);`)}
eval(code+';global.SC=SC;');
for(const s of SC)for(let t=s.a;t<s.b;t+=1/15){try{s.f(t)}catch(e){}}
const out=[...EV.values()].sort((a,b)=>a[1]-b[1]);fs.writeFileSync(process.argv[2],JSON.stringify(out));
const c={};out.forEach(e=>c[e[0]]=(c[e[0]]||0)+1);console.log(out.length,c);
