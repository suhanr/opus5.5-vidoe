/* frame composer */
const M=WF.meta;
function compose(t){
 UID=0;const d=[STATIC_DEFS];let body='';
 let i=SC.findIndex(s=>t>=s.a&&t<s.b);
 if(i<0)body=bg(d,t); else{const s=SC[i];
  if(s.fade>0&&i>0&&t<s.a+s.fade){const k=eio((t-s.a)/s.fade);body=SC[i-1].f(t,d)+`<g opacity="${k.toFixed(3)}">${s.f(t,d)}</g>`;}
  else body=s.f(t,d);}
 const ro=seg(t,23.6,24.1)*(1-seg(t,69.5,69.9));
 body+=rail(d,t,ro);
 body+=grain(t,.05)+WATERMARK(.45);
 return `<defs>${d.join('')}</defs>`+body;
}
window.renderAt=t=>{document.getElementById('s').innerHTML=compose(t);};
window.ready=Promise.all(['H','B','Q'].map(f=>document.fonts.load(`40px ${f}`,'অআকখ'))).then(()=>document.fonts.load('800 40px "Inter Display"','Muse')).then(()=>document.fonts.ready);
