import {checkPrintZones} from './check-print-zones.mjs';
import {chromium} from 'playwright';
import test from 'node:test';
import assert from 'node:assert/strict';
test('verify transformed fields on both sides of a tear line',async t=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 t.after(()=>browser.close());
 const p=await browser.newPage();
 const check={width:100,height:40,zones:[{name:'main',rect:[0,0,75,40],required:['001']},{name:'stub',rect:[75,0,100,40],required:['001']}]};
 async function sample(x,opacity=1){
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="100mm" height="40mm" viewBox="10 20 1000 400" font-size="60"><text x="30" y="180">001</text><g opacity="'+opacity+'" transform="translate('+x+' 40)"><text x="0" y="120" transform="rotate(-3)">001</text></g></svg>';
  await p.goto('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg));
  return p.evaluate(checkPrintZones,check);
 }
 for(const width of [520,1280]){
  await p.setViewportSize({width,height:600});
  assert.equal((await sample(820)).ok,true);
  const cross=await sample(710);
  assert(!cross.ok&&cross.checks[1].cross.length);
  assert(!(await sample(820,0)).ok);
 }
 async function proof(words,required,loose=false,exclusive=false){
  const lines=words.map((s,i)=>'<text x="2" y="'+(10+i*14)+'">'+s+'</text>').join('');
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 40" font-size="6">'+lines+'</svg>';
  await p.goto('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg));
  return (await p.evaluate(checkPrintZones,{...check,zones:[{name:'id',rect:[0,0,100,40],required,loose,exclusive}]})).ok;
 }
 assert(!await proof(['Ab12'],['AB12']));
 assert(!await proof(['AB 12'],['AB12']));
 assert(!await proof(['AB12'],['AB12','AB12']));
 assert(await proof(['AB12','AB12'],['AB12','AB12']));
 assert(await proof(['Return Leaf'],['returnleaf'],true));
 assert(!await proof(['AB12','OLD9'],['AB12'],false,true));
 assert(!await proof(['AB12','AB12'],['AB12'],false,true));
 assert(await proof(['AB12','Note'],['AB12']));
 assert(await proof(['AB12'],['AB12'],false,true));
 const literal={...check,zones:[{name:'code',rect:[0,0,100,40],required:['AB12'],exclusive:true}]};
 assert.equal((await p.evaluate(checkPrintZones,literal)).physicalSizeVerified,false);
 await p.evaluate(()=>{const s=document.documentElement;s.setAttribute('width','200mm');s.setAttribute('height','80mm')});
 await assert.rejects(()=>p.evaluate(checkPrintZones,literal),/width mismatch/);
 await p.evaluate(()=>{const s=document.documentElement;s.setAttribute('width','10cm');s.setAttribute('height','40mm')});
 assert.equal((await p.evaluate(checkPrintZones,literal)).physicalSizeVerified,true);
 const duplicate={...literal,zones:[literal.zones[0],{...literal.zones[0],name:'stub'}]};
 await assert.rejects(()=>p.evaluate(checkPrintZones,duplicate),/overlap: code .* stub/);
 const two={...literal,zones:[{...literal.zones[0],required:['AB12','AB12']}]};
 await p.evaluate(()=>{const t=document.querySelector('text');t.after(t.cloneNode(true))});
 assert(!(await p.evaluate(checkPrintZones,two)).ok);
 await p.evaluate(()=>document.querySelectorAll('text')[1].setAttribute('x','55'));
 assert((await p.evaluate(checkPrintZones,two)).ok);
 const split={...literal,zones:duplicate.zones.map((z,i)=>({...z,rect:[i*50,0,i*50+50,40]}))};
 assert((await p.evaluate(checkPrintZones,split)).ok);
 await assert.rejects(()=>p.evaluate(checkPrintZones,{...check,height:70}),/ratio/);
});
