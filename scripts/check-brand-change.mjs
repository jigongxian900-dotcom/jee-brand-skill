// Compare downloaded, simple live-text SVGs against a verified brand pack. No writes.
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {check} from './check-brand-pack.mjs';
const attr=(s,k)=>s.match(new RegExp('\\s'+k+'\\s*=\\s*(["\'])(.*?)\\1'))?.[2];
function read(file) {
  if (!fs.lstatSync(file).isFile()) throw Error('missing');
  const xml=fs.readFileSync(file,'utf8').replace(/<!--[\s\S]*?-->/g,'');
  const root=xml.match(/<svg\b[^>]*>/)?.[0];
  if (!root || !xml.trim().endsWith('</svg>')) throw Error('svg');
  const box=['width','height','viewBox'].map(k=>attr(root,k));
  if (!box[2] || !box.slice(0,2).every(x=>/^(?:\d*\.)?\d+mm$/.test(x))) throw Error('size');
  const values=new Map();
  const count=(xml.match(/\sdata-field\s*=/g)||[]).length;
  let seen=0;
  for (const [,attrs,raw] of xml.matchAll(/<text\b([^>]*)>([^<]*)<\/text\s*>/g)) {
    const k=attr(attrs,'data-field');
    if(!k)continue;
    const v=raw.replace(/&(amp|lt|gt|quot|apos);/g,(_,n)=>({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"})[n]);
    if(!values.has(k))values.set(k,[]);
    values.get(k).push(v);seen++;
  }
  if (seen!==count)throw Error('unsupported-field');
  return {box,values};
}
export function checkChange(original,downloaded,spec) {
  const issues=check(original);
  if(issues.length)return issues;
  if(!spec || typeof spec!=='object' || Array.isArray(spec) || !Object.keys(spec).length)return [{code:'spec'}];
  const assets=JSON.parse(fs.readFileSync(path.join(original,'brand-pack.json'),'utf8')).assets;
  const files=assets.filter(a=>a.status==='selected' && /\.svg$/i.test(a.file)).map(a=>a.file);
  const expected=new Map();
  for(const [k,r] of Object.entries(spec)){
    if(!r || typeof r.value!=='string'|| !r.value.trim() || !Array.isArray(r.files) || !r.files.length || new Set(r.files).size!==r.files.length || r.files.some(f=>!files.includes(f)))return [{code:'spec',field:k}];
    expected.set(k,r)
  }
  for (const file of files) {
    const fail=(code,field)=>issues.push({code,file,field});
    try{
      const from=read(path.join(original,file)),to=read(path.join(downloaded,file));
      if(String(from.box)!==String(to.box))fail('canvas');
      for (const [k,r] of expected)if(from.values.has(k)!==r.files.includes(file))fail('coverage',k);
      for(const k of new Set([...from.values.keys(),...to.values.keys()])){
        const prev=from.values.get(k),next=to.values.get(k);
        if(!prev || !next || prev.length!==next.length){fail('occurrence',k);continue}
        if (expected.has(k)) {
          const want=expected.get(k).value;
          if(next.some(v=>v!==want))fail('value',k);
          if(prev.every(v=>v===want))fail('not-a-change',k);
        } else if(prev.some((v,i)=>v!==next[i]))fail('unplanned',k)
      }
    }catch(e){fail(e.code==='ENOENT'?'missing':e.message)}
  }
  return issues
}
if(process.argv[1] && import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href) {
  const [a,b,s,...extra]=process.argv.slice(2);
  if(!a||!b||!s||extra.length){console.error('Usage: node scripts/check-brand-change.mjs ORIGINAL DOWNLOADED EXPECTED.json');process.exitCode=2}
  else try{
    const issues=checkChange(a,b,JSON.parse(fs.readFileSync(s,'utf8')));
    console.log(JSON.stringify({ok:!issues.length,issues},null,2));
    if(issues.length)process.exitCode=1
  }catch(e){console.error(e.message);process.exitCode=2}
}
