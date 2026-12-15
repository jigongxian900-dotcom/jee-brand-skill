"use strict";
const assert = require("node:assert/strict");
const {recommend, validatePacket} = require("./brand-select.cjs");
const catalog = require("../references/selection-catalog.json");
const {styles} = require("../references/styles.json");
const base = {business:"社区剧场", audience:"本地观众", goal:"开业首发", evidence:"",touch:"静态海报", taste:"识别清晰", assets:"",limits:""};
const locked = ["包装文字换新，Logo和字标都不变","门牌上的标识原封不动","沿用现有的Logo","标志与商标均不动","门店招牌不得调整原有商标","不允许更新品牌标识","原有 LOGO 不能再动","不许动现有识别","保留官方原件","现有标识禁止重新绘制","不要重做Logo","Logo不变","只改日期，标志保持原样","请勿重新设计现有标志","不得更换字标","沿用官方标识","ＬＯＧＯ 维持现状","原标志不要动","包装改版，保留旧标","只调颜色，品牌识别不变"];
const open = ["保留Logo原色，重新设计标志","Logo保持原来的颜色，改字形","标志只沿用现有尺寸，字标重做","保留标志的配色，重做字标","禁止保留旧标，改用新字标","不再沿用现有 Logo","标志位置不变，需要重做标志","不要动画，重做Logo","保留价格，重新设计标志","不保留原标志","改造字标","新建品牌","不用沿用旧标","Logo重新设计","替换现有标志"];
for (const [preserve, cases] of [[true,locked],[false,open]]) {
  for (const [i, text] of cases.entries()) {
    const key = ["limits","assets","goal"][i % 3];
    const brief = {...base,[key]:text};
    const result = recommend(catalog,brief);
    assert.equal(result.preserveIdentity,preserve,text);
    if(preserve) {
      assert.deepEqual(result.methods.filter(m=>/^I0[1234]$/.test(m.id)).map(m=>m.id),["I04"],text);
      assert.deepEqual(result.methods[0].why[0].fields,[key],text);
    }
    for(const id of ["I01","I02","I03","I04"]) {
      const packet={schema:"commercial-brand-brief/1",brief,selected:{styles:[],methods:[id],motions:[],cases:[]}};
      const {conflicts}=validatePacket(catalog,styles,packet);
      assert.equal(conflicts.length, Number(preserve && id!=="I04"), text+" "+id);
    }
  }
}
console.log("PASS",locked.length+open.length,"briefs and",4*(locked.length+open.length),"selection packets");
