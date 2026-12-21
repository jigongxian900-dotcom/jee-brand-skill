import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
export const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const issue = (code,file) => ({code,file});
function checkBytes(a,bytes,issues) {
  if (sha(bytes)!==a.sha256.toLowerCase()) issues.push(issue('hash',a.file));
  if (a.widthMm!==undefined || a.heightMm!==undefined) {
   if (!Number.isFinite(a.widthMm) || !Number.isFinite(a.heightMm) || a.widthMm<=0 || a.heightMm<=0) {issues.push(issue('size-spec',a.file));return;}
   const tag=bytes.toString('utf8').replace(/<!--[\s\S]*?-->|<\?[\s\S]*?\?>/g,'').match(/^\s*<svg\b[^>]*>/i)?.[0]??'';
   const get=k=>tag.match(new RegExp('\\s'+k+'=["\']([^"\']+)["\']','i'))?.[1];
   const mm=k=>{const v=get(k);return /^(?:\d+(?:\.\d+)?|\.\d+)mm$/i.test(v??'')?Number(v.slice(0,-2)):NaN;};
   if (mm('width')!==a.widthMm || mm('height')!==a.heightMm) issues.push(issue('size',a.file));
   const vb=(get('viewBox')??'').trim().split(/[\s,]+/).map(Number);
   if(vb.length!==4 || vb.some(x=>!Number.isFinite(x)) || vb[2]<=0 || vb[3]<=0 || Math.abs(vb[2]/vb[3]-a.widthMm/a.heightMm)>0.001) issues.push(issue('viewbox-ratio',a.file));
  }
}
// This checks the initial, static download contract only. Never run client scripts here.
function downloadLinks(filename) {
 const html = fs.readFileSync(filename,'utf8')
  .replace(/<!--[\s\S]*?-->|<(script|style|template|textarea)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,'');
 const links = new Map(), issues=[];
 for (const tag of html.matchAll(/<a\s(?:[^"'<>]|"[^"]*"|'[^']*')*>/gi)) {
  const attrs = new Map();
  for (const [,key,,value] of tag[0].matchAll(/\s([\w:-]+)\s*=\s*(["'])(.*?)\2/gs)) {
   const name=key.toLowerCase();
   if(!attrs.has(name)) attrs.set(name,value.replaceAll('&amp;','&'));
  }
  const file=attrs.get('download'), uri=attrs.get('href')||'';
  if (!file && /^data:image\/svg\+xml/i.test(uri)){issues.push(issue('download-name',path.basename(filename)));continue;}
  if(!file || (!/\.svg$/i.test(file) && !/^data:image\/svg\+xml/i.test(uri))) continue;
  if(links.has(file)){issues.push(issue('download-duplicate',file));continue;}
  const data=uri.match(/^data:image\/svg\+xml(?:;charset=utf-8)?(;base64)?,([^#]+)$/i);
  try {
   if(!data)throw Error();
   const payload=decodeURIComponent(data[2]);
   const bytes=Buffer.from(payload,data[1]?'base64':'utf8');
   if (!bytes.length || (data[1] && bytes.toString('base64')!==payload))throw Error();
   links.set(file,bytes);
  }catch{ issues.push(issue('download-format',file)); }
 }
 return {links,issues};
}

export function check(dir,{downloads}={}) {
 const issues=[];
 let p;
 try { p=JSON.parse(fs.readFileSync(path.join(dir,'brand-pack.json'),'utf8')); }
 catch { return [issue('manifest','brand-pack.json')]; }
 if (!p?.brand || !p.version || !Array.isArray(p.assets) || !p.assets.length || !Array.isArray(p.currentRoles) || !p.currentRoles.length) return [issue('shape','brand-pack.json')];
 let links=new Map();
 if (downloads) {
  if (!p.assets.some(a=>a?.status==='selected' && /\.svg$/i.test(a.file)))return [issue('download-empty','brand-pack.json')];
  try {const parsed=downloadLinks(downloads);links=parsed.links;issues.push(...parsed.issues);}
  catch {return [issue('download-html',path.basename(downloads))];}
 }
 const ids=new Set(), files=new Set(), current=new Set(p.currentRoles);
 for (const a of p.assets) {
  if (typeof a?.file==='string' && !/^[a-z0-9][a-z0-9_.-]*$/i.test(a.file)) {issues.push(issue('filename',a.file)); continue;}
  if (!a || typeof a.file!=='string' || !a.role || !a.origin || !a.use || !a.purpose || !/^[\da-f]{64}$/i.test(a.sha256)) {issues.push(issue('entry',a?.file)); continue;}
  if (ids.has(a.role) || files.has(a.file.toLowerCase())) issues.push(issue('duplicate',a.file));
  ids.add(a.role); files.add(a.file.toLowerCase());
  if ((a.status==='selected')!==current.has(a.role) || !['selected','reference','rejected','superseded'].includes(a.status)) issues.push(issue('selection',a.file));
  const file=path.join(dir,a.file);
  let bytes;
  try { if(!fs.lstatSync(file).isFile()) throw Error(); bytes=fs.readFileSync(file); }
  catch {issues.push(issue('missing',a.file));continue;}
  checkBytes(a,bytes,issues);
  if(downloads && a.status==='selected' && /\.svg$/i.test(a.file)){
   const data = links.get(a.file);
   if (!data)issues.push(issue('download-missing',a.file));
   else {
    const faults=[];
    checkBytes(a,data,faults);
    for (const e of faults)issues.push(issue('download-'+e.code,e.file));
    links.delete(a.file);
   }
  }
 }
 for(const file of links.keys())issues.push(issue('download-unselected',file));
 for(const role of current) if(!ids.has(role)) issues.push(issue('unknown-selection',role));
 return issues;
}
if (process.argv[1] && import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href) {
 const [dir,flag,downloads,...extra]=process.argv.slice(2);
 if(!dir || extra.length || (flag!==undefined && (flag!=='--downloads' || !downloads))){console.error('Usage: node scripts/check-brand-pack.mjs <pack-dir> [--downloads <page.html>]');process.exitCode=2;}
 else {const issues=check(dir,{downloads});console.log(JSON.stringify({ok:!issues.length,issues},null,2));process.exitCode=issues.length?1:0;}
}
