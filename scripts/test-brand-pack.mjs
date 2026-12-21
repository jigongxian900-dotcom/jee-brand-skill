import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {check,sha} from './check-brand-pack.mjs';
const source=fileURLToPath(new URL('../assets/handoff/',import.meta.url));
for (const p of ['huiqian','zhechao']) assert.deepEqual(check(path.join(source,p)),[]);
const orig=path.join(source,'zhechao');
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'brand-pack-test-'));
const read=p=>JSON.parse(fs.readFileSync(path.join(p,'brand-pack.json'),'utf8'));
try {
 for(const [i,code] of ['missing','hash','size','selection','viewbox-ratio'].entries()) {
  const dst=path.join(temp,String(i));fs.cpSync(orig,dst,{recursive:true});
  const p=read(dst), file=path.join(dst,'woven-label-art.svg');
  if (code==='missing') fs.unlinkSync(file);
  if (code==='hash') fs.copyFileSync(path.join(dst,'woven-label-study.svg'),file);
  if (code==='selection') p.currentRoles.push('label-flat');
  if (code==='size' || code==='viewbox-ratio') {
   const old=fs.readFileSync(file,'utf8');
   const val=code==='size'?old.replace('width="32mm"','width="30mm"'):old.replace('viewBox="0 0 32 14"','viewBox="0 0 32 16"');
   fs.writeFileSync(file,val);p.assets.find(a=>a.role==='label-art').sha256=sha(Buffer.from(val));
  }
  fs.writeFileSync(path.join(dst,'brand-pack.json'),JSON.stringify(p));
  assert(check(dst).some(a=>a.code===code),code);
  console.log('PASS',code);
 }
 for(const name of ['折潮手册.html','sub/file.svg','comment']){
  const dst=fs.mkdtempSync(path.join(temp,'check-'));fs.cpSync(orig,dst,{recursive:true});
  const p=read(dst), asset=p.assets.find(a=>a.role==='label-art');
  if(name==='comment'){
   const f=path.join(dst,asset.file);
   const svg='<!-- <svg width="32mm" height="14mm" viewBox="0 0 32 14"> -->'+fs.readFileSync(f,'utf8').replace('width="32mm"','width="25mm"');
   fs.writeFileSync(f,svg);asset.sha256=sha(Buffer.from(svg));
  }else asset.file=name;
  fs.writeFileSync(path.join(dst,'brand-pack.json'),JSON.stringify(p));
  assert(check(dst).some(x=>x.code===(name==='comment'?'size':'filename')));
 }
 console.log('PASS 2 original packs + 8 negative cases');
 const current=read(orig).assets.filter(a=>a.status==='selected' && /\.svg$/i.test(a.file));
 const html=path.join(temp,'downloads.html');
 const links=current.map((a,i)=>{
  const content=fs.readFileSync(path.join(orig,a.file));
  const uri=i===0?'base64,'+content.toString('base64'):'charset=utf-8,'+encodeURIComponent(content.toString('utf8'));
  return '<a download="'+a.file+'" href="data:image/svg+xml;'+uri+'">SVG</a>';
 });
 const run=body=>{fs.writeFileSync(html,body);return check(orig,{downloads:html});};
 const valid=links.join('\n');
 assert.deepEqual(run(valid),[]);
 assert.deepEqual(run(valid.replace(' download=', '\n download = ')),[]);
 const stale=valid.replace('32mm','30mm');
 const negative=[
  ['download-missing',links.slice(1).join('')+'<!--'+links[0]+'--><script>'+links[0]+'</script>'],
  ['download-hash',valid.replace('32mm','32.0mm')],
  ['download-size',stale],
  ['download-viewbox-ratio',valid.replace('32%2014%22','32%2018%22')],
  ['download-duplicate',valid+links[0]],
  ['download-unselected',valid+links[0].replace(current[0].file,'old.svg')],
  ['download-name',valid.replace('download=','not-download=')],
  ['download-format',valid.replace('base64,','base64,!')],
  ['download-format',valid.replace('charset=utf-8,','charset=utf-8,%ZZ')]
 ];
 for(const [code,body] of negative)assert(run(body).some(e=>e.code===code),code);
 assert.equal(check(orig,{downloads:html+'.missing'})[0].code,'download-html');
 console.log('PASS static SVG downloads +',negative.length+1,'negative cases');
} finally {fs.rmSync(temp,{recursive:true,force:true});}
