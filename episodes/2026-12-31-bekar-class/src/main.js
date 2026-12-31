import * as K from './kit.js';import {SCENES} from './scenes.js';
const c=document.getElementById('c');const W=+new URLSearchParams(location.search).get('w')||1080,H=W*1.25;c.width=W;c.height=H;
window.ready=(async()=>{await K.loadFonts();await K.loadImages(['poster','shop','medicine','father','lonely','tea','bricks','office']);const st=K.makeStage(c,W,H);window.count=SCENES.length;window.meta=SCENES.map(({id,dark})=>({id,dark}));
window.draw=i=>{const s=SCENES[i];const S=s.build(st,K);K.watermark(S,s.wm||'paper');st.render(S);st.render(S);S.scene.traverse(o=>o.geometry&&o.geometry.dispose());return s.id};return true})();
