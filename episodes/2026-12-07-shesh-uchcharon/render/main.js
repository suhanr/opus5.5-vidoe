/* frame composer: picks the scene(s) for t, applies freeze, crossfades, grain, watermark */
const M=WF.meta;
function vis(t){ // the 1.6 s freeze: picture holds still
 if(t>=M.freeze_at&&t<M.freeze_at+M.freeze)return M.freeze_at;
 return t;
}
function compose(t){
 UID=0;const d=[GRAIN_DEF];let body='';
 const tv=vis(t);
 if(t>=M.black[0]&&t<M.card[0]){
  body=`<rect width="${W}" height="${H}" fill="#000"/>`;
 } else if(t>=M.card[0]){
  body=endCard(t,d);
 } else {
  let i=SC.findIndex(s=>tv>=s.a&&tv<s.b); if(i<0)i=SC.length-1;
  const s=SC[i];
  if(s.fade>0&&i>0&&tv<s.a+s.fade){
   const k=eio((tv-s.a)/s.fade);
   body=SC[i-1].f(tv,d)+`<g opacity="${k.toFixed(3)}">${s.f(tv,d)}</g>`;
  } else body=s.f(tv,d);
  // fade to black after the last line
  if(t>M.voice_end)body+=`<rect width="${W}" height="${H}" fill="#000" opacity="${seg(t,M.voice_end,M.black[0])}"/>`;
  body+=grain(tv,.1)+WATERMARK(.55);
 }
 return `<defs>${d.join('')}</defs>`+body;
}
function endCard(t,d){
 const k=eo(seg(t,M.card[0],M.card[0]+.8)), k2=eo(seg(t,M.card[0]+.9,M.card[0]+1.6));
 const out=1-seg(t,M.total-.5,M.total);
 let g=`<rect width="${W}" height="${H}" fill="#07090c"/><circle cx="540" cy="620" r="520" fill="${rg(d,[[0,PAL.A.lamp,.18*k],[1,PAL.A.lamp,0]])}"/>`;
 g+=`<g opacity="${k*out}">${frameMotif(d,{x:540,y:470,w:150,h:190,col:PAL.C.legacy,q:false,glow:k})}<path d="M490 520 Q540 430 590 520" stroke="${PAL.C.legacy}" stroke-width="4" fill="none"/>${txt(540,740,'সোহানুর রহমান','H',96,PAL.A.ink)}</g>`;
 g+=`<g opacity="${k2*out}">${txt(540,860,'আপনার বাবার দাদার নাম কী ছিল?','B',52,PAL.A.lamp)}${txt(540,940,'কমেন্টে লিখে রাখুন।','B',38,'#9aa3ad')}</g>`;
 return g+grain(t,.08);
}
window.renderAt=t=>{document.getElementById('s').innerHTML=compose(t);};
window.ready=Promise.all(['H','B','Q'].map(f=>document.fonts.load(`40px ${f}`,'অআকখ'))).then(()=>document.fonts.ready);
