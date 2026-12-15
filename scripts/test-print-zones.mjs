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
 await assert.rejects(()=>p.evaluate(checkPrintZones,{...check,height:70}),/ratio/);
});
