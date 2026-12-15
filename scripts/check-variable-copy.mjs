// Pass the function to page.evaluate on a local preview. Text-only leaves.
// Rectangles are axis-aligned CSS pixels. This does not test print readiness.
export async function checkVariableCopy({fields, cases, tolerance=0.5}) {
  if(!Array.isArray(fields)||!fields.length||!Array.isArray(cases)||!cases.length||
      !Number.isFinite(tolerance)||tolerance<0) throw Error('supply fields and replacement cases');
  const one=s=>{const n=document.querySelectorAll(s);if(n.length!==1)throw Error('use a unique selector: '+s);return n[0]};
  const targets=fields.map(({selector,zone,inset=0,avoid=[],singleLine=false})=>{
    const el=one(selector),box=one(zone);
    if(el===box||!box.contains(el)||el.childElementCount||!el.textContent.trim()||
       !Number.isFinite(inset)||inset<0||!Array.isArray(avoid))throw Error('require text leaf, outer zone, and nonnegative inset');
    return {selector,el,box,inset,avoid:avoid.map(one),singleLine,old:el.textContent}
  });
  if(new Set(targets.map(t=>t.el)).size!==targets.length)throw Error('duplicate field');
  for(const c of cases) if(!Array.isArray(c)||c.length!==fields.length||c.some(t=>typeof t!=='string'||!t.trim()))
    throw Error('each case must contain one nonempty string per field');
  const settle=async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));await document.fonts.ready};
  const set=row=>targets.forEach(({el},i)=>{if(el.textContent!==row[i])el.textContent=row[i]});
  const checks=[];
  try{
    for(const [index,row] of [targets.map(t=>t.old),...cases].entries()){
      set(row);await settle();
      for(const [i,{selector,el,box,inset,avoid,singleLine}] of targets.entries()){
        const issues=new Set(),r=document.createRange();r.selectNodeContents(el);
        const rects=[...r.getClientRects()].filter(x=>x.width&&x.height);
        let overflow=0;
        if(!rects.length||el.textContent!==row[i]||!el.isConnected)issues.add('not rendered');
        if(singleLine&&new Set(rects.map(x=>Math.round(x.top))).size>1)issues.add('wrapped');
        for(const a of rects){
          for(let p=el;p;p=p.parentElement){
            const css=getComputedStyle(p),g=p===box?inset:0;
            // A normal HTML body's overflow propagates to the viewport when
            // root overflow is visible. Its own box can then be zero-height.
            const root=document.documentElement,rootCSS=getComputedStyle(root);
            const viewport=p===root||(p===document.body&&p!==box&&
              rootCSS.overflowX==='visible'&&rootCSS.overflowY==='visible'&&
              rootCSS.contain==='none'&&css.contain==='none');
            const b=viewport?{left:0,top:0,right:root.clientWidth,bottom:root.clientHeight}:p.getBoundingClientRect();
            if(+css.opacity===0||css.visibility!=='visible'||css.display==='none')issues.add('hidden');
            if(p===box||css.overflowX!=='visible')overflow=Math.max(overflow,b.left+g-a.left,a.right-b.right+g);
            if(p===box||css.overflowY!=='visible')overflow=Math.max(overflow,b.top+g-a.top,a.bottom-b.bottom+g);
          }
          for(const sibling of avoid){
            const b=sibling.getBoundingClientRect();
            if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>tolerance&&
               Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>tolerance)issues.add('collision');
          }
        }
        if(overflow>tolerance)issues.add('out of bounds');
        checks.push({index,selector,overflow,issues:[...issues]});
      }
    }
  }finally{set(targets.map(t=>t.old));await settle()}
  return {ok:checks.every(c=>!c.issues.length),checks};
}
