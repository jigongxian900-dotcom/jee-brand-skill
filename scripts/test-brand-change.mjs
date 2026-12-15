import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {sha} from './check-brand-pack.mjs';
import {checkChange} from './check-brand-change.mjs';
const root=fs.mkdtempSync(path.join(os.tmpdir(),'brand-change-'));
const a=path.join(root,'a'),b=path.join(root,'b');
const files=['one.svg','two.svg'],write=(d,f,v)=>fs.writeFileSync(path.join(d,f),v);
const orig='<svg width="10mm" height="20mm" viewBox="0 0 10 20"><text data-field="name">原</text><text data-field="size">原规格</text><text data-field="locked">定</text></svg>';
const next=orig.replace('原规格','大').replace('原','甲&amp;乙');
const spec={name:{value:'甲&乙',files},size:{value:'大',files}};
try{
 fs.mkdirSync(a);fs.mkdirSync(b);
 const assets=files.map(file=>({file,role:file,status:'selected',origin:'example',use:'test',purpose:'demo',sha256:sha(orig),widthMm:10,heightMm:20}));
 write(a,'brand-pack.json',JSON.stringify({brand:'test',version:'1',assets,currentRoles:files}));
 for(const f of files){write(a,f,orig);write(b,f,next)}
 const run=(s=spec)=>checkChange(a,b,s);
 assert.deepEqual(run(),[]);
 for(const [code,v] of [['value',orig],['canvas',next.replace('10mm','15mm')],['unsupported-field',next.replace('大','<tspan>大</tspan>')],['occurrence',next.replace('data-field="size"','')],['unplanned',next.replace('定','错')],['svg',next.slice(0,-1)]]){
   write(b,files[1],v);assert(run().some(x=>x.code===code),code)
 }
 write(b,files[1],next);
 assert(run({name:{value:'甲&乙',files:[files[0]]}}).some(x=>x.code==='coverage'));
 assert(run({locked:{value:'定',files}}).some(x=>x.code==='not-a-change'));
 assert(run({}).some(x=>x.code==='spec'));
 fs.unlinkSync(path.join(b,files[1]));assert(run().some(x=>x.code==='missing'));
 console.log('PASS 1 valid change, 10 rejected conditions');
}finally{fs.rmSync(root,{recursive:true,force:true})}
