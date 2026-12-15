/** Pass this self-contained function to page.evaluate after rendering a standalone SVG.
 * All zone coordinates are millimetres from the top left of the finished piece.
 * A check is conservative for rotated text. It does not prove color, occlusion or legibility.
 */
export async function checkPrintZones({width,height,zones}) {
  if (![width,height].every(v=>Number.isFinite(v)&&v>0) || !Array.isArray(zones)||!zones.length) throw Error('invalid size or zones');
  const svg=document.documentElement;
  if(svg.localName!=='svg')throw Error('open one standalone SVG');
  await document.fonts.ready;
  const view=svg.viewBox.baseVal, root=svg.getScreenCTM();
  if(!root||view.width<=0||view.height<=0||Math.abs(view.width*height/(view.height*width)-1)>.001)throw Error('viewBox must match trim ratio');
  const mm=(x,y)=>[(x-view.x)*width/view.width,(y-view.y)*height/view.height];
  const clean=t=>t.normalize('NFKC').replace(/\s+/g,'').toLowerCase();
  const boxes=[];
  for(const t of svg.querySelectorAll('text')){
    if(t.closest('defs,symbol,mask,clipPath')||!t.textContent.trim())continue;
    let visible=true;
    for(let e=t;e;e=e.parentElement){
      const c=getComputedStyle(e);
      if(c.display==='none'||c.visibility!=='visible'||Number(c.opacity)===0)visible=false;
    }
    if(!visible)continue;
    const {x,y,width:w,height:h}=t.getBBox();
    if(!w||!h)continue;
    const m=root.inverse().multiply(t.getScreenCTM());
    const pts=[[x,y],[x+w,y],[x,y+h],[x+w,y+h]].map(([a,b])=>{
      const p=new DOMPoint(a,b).matrixTransform(m);return mm(p.x,p.y);
    });
    const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
    boxes.push({text:t.textContent.trim(),rect:[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)]});
  }
  const checks=zones.map(({name,rect,required})=>{
    if(!name||!Array.isArray(rect)||rect.length!==4||!rect.every(Number.isFinite)||!Array.isArray(required)||!required.length||!required.every(k=>typeof k==='string'&&k.trim()))throw Error('invalid zone');
    const [x,y,r,b]=rect;
    if(x<0||y<0||r>width||b>height||x>=r||y>=b)throw Error('zone outside finished piece');
    const inside=[],cross=[];
    for(const {text,rect:[l,t,u,v]} of boxes){
      if(l>=x&&t>=y&&u<=r&&v<=b)inside.push(text);
      else if(l<r&&u>x&&t<b&&v>y)cross.push(text);
    }
    const missing=required.filter(w=>!inside.some(k=>clean(k)===clean(w)));
    return {name,inside,missing,cross};
  });
  return {width,height,boxes,checks,ok:checks.every(q=>!q.missing.length&&!q.cross.length)};
}
