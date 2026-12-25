"use strict";

const briefFields = ["business", "audience", "goal", "evidence", "touch", "taste", "assets", "limits"];
const directionFields = ["business", "audience", "goal", "touch"];
const vague = {
  business:/^(?:给|为)?(?:一[个家])?(?:店|小店|门店|品牌|公司)$/,
  audience:/^(?:人群|大家|所有人|用户|顾客|客户)$/,
  goal:/^(?:好看|高级|高级感|好一点|提升形象)$/,
  touch:/^(?:先)?(?:做|出|搞)?(?:一套|整套|全套|全部|品牌全案|全案)$/
};
const fieldWeights = {business:4, audience:5, goal:7, evidence:6, touch:7, taste:9, assets:3, limits:4};

// Work clause by clause so that "保留日期，重做标志" does not lock the mark.
const identity = /品牌标识|(?:品牌|视觉|现有|原有)识别|官方(?:资产|原件)|logo|标志|标识|字标|图标|商标|(?:旧|原)标(?:志|识)?|\bvi\b/gi;
const keep = "(?:沿用|保留|保持|照用|维持|锁定)";
const forbid = "(?:别|不|不要|不必|禁止|不允许|不许|不得|不用|无需|不能|请勿|勿|不可|不需要)";
const change = "(?:改动?|动|修改|更换|换|替换|调整|重做|重画|重绘|设计|重设计|变更|重塑|更新|重新(?:制作|做|设计|绘制))";
const subject = "(?:原有|现有|已有|当前|官方|旧版|原版|原来|原|老|旧|品牌|主|的|这个|全套|任何|核心|公司)*";
const noChange = forbid + "(?:再|去|重新)?" + change;
const dropBefore = new RegExp(forbid + "(?:再)?" + keep + subject + "$");
const lockBefore = new RegExp("(?:" + keep + "|" + noChange + ")" + subject + "$");
const lockAfter = new RegExp("^(?:本身|整体|继续|请|要|需|必须|务必|一律|仍|先|都|均|全部|设计)*(?:不变|原封不动|原样|照旧|" + keep + "|" + noChange + ")");
const onlyAttribute = new RegExp("^(?:只|仅)?(?:" + keep + ")?(?:现有|原来|原有|原先|原本)?(?:的)?(?:原色|配色|颜色|位置|尺寸|大小|比例|色值|色彩|占比|间距|摆放)");
function locksIdentity(clause) {
  const text = clause.replace(/\s+/g, "");
  for (const match of text.matchAll(identity)) {
    const before = text.slice(0, match.index);
    const after = text.slice(match.index + match[0].length);
    if (onlyAttribute.test(after)) continue;
    if (lockAfter.test(after) || (!dropBefore.test(before) && lockBefore.test(before))) return true;
  }
  return false;
}

function recommend(catalog, brief) {
  const chunks = Object.fromEntries(briefFields.map(key => [
    key, String(brief[key] ?? "").normalize("NFKC").split(/[，。；、！？,;\n]/).map(text => text.trim()).filter(Boolean)
  ]));
  const combined = briefFields.flatMap(key => chunks[key]).join(" ");
  const explicitlyStatic = /(?:不要|不用|不需要|禁止|不做|去掉)\s*(?:任何|全部)?\s*(?:动效|动画|动态)|无动效|纯静态|仅静态|必须静态|只要静态/i.test(combined);
  const staticTouch = chunks.touch.some(text => /静态.{0,14}(?:门头|招牌|菜单|海报|主视觉|封面|手册|标志|logo|包装|图|设计)/i.test(text));
  const hasMotionTouch = chunks.touch.some(text => /手机|视频|动态|动效|互动|数字|网页|屏幕|H5|网站/i.test(text));
  const staticOnly = explicitlyStatic || (staticTouch && !hasMotionTouch);
  const fixedFields = briefFields.filter(key => chunks[key].some(locksIdentity));
  // A concept can transform the campaign while leaving the identity intact.
  // Keep quotes and previous projects in evidence/assets out of intent matching.
  const creativeFields = ["business","goal","touch","taste","limits"].filter(key => chunks[key].some(text => {
    const clause = text.replace(/\s+/g, "");
    const hit = /二次创作|二创|再诠释|重新诠释|创意再演绎|品牌再创作|品牌新演绎|品牌再演绎/.exec(clause);
    return hit && !/(?:不必|无需|不要|不做|禁止|不想|避免|不允许|拒绝|不用|不需要|非|别|不)(?:任何|进行|做|再做|对|这个|品牌|新的|再|现有|的|商品|原图|素材|图片|标志|logo|创意|官方|基于原作|再次|相关|形式|要求|本次|本案)*$/.test(clause.slice(0,hit.index))
      && !/^(?:取消|禁止|不用|不做|不需要|待定|待确认)/.test(clause.slice(hit.index+hit[0].length));
  }));
  const reinterpretation = creativeFields.length > 0;
  const explicitlyLocked = fixedFields.length > 0;
  const requestsRedesign = !explicitlyLocked && ["business","goal","touch","limits"].some(key => chunks[key].some(text =>
    /(?:重做|重绘|改版|重新设计|更换|不保留|不沿用|重画|改造)(?:原有|现有|品牌|原|旧|主|的|这个|全套|官方|旧版|原版|视觉|公司|\s)*(?:logo|标志|标识|字标|识别|旧标)|(?:logo|标志|标识|字标|识别|旧标)\s*(?:重新设计|重做|重绘|更换|重画|改造)|设计新标/i.test(text)
  ));
  const allowIdentityChange = !explicitlyLocked && briefFields.some(key => chunks[key].some(text =>
    /(?:重做|重绘|改版|重新设计|更换|不保留|不沿用).{0,10}(?:logo|标志|标识|字标|识别|旧标)|设计新标|新建品牌/i.test(text)
  ));
  const preserveIdentity = explicitlyLocked || (reinterpretation && !requestsRedesign);
  const veto = /^(?:请\s*)?(?:避免|不要|不希望|禁止|排除|不用|不做|忌|反感|不想|不走)/;
  const pastOrUnknown = /待确认|待核|未知|未定|待补|不清楚/;
  const topics = catalog.topics.map(topic => {
    const pattern = new RegExp(topic.pattern, "i");
    const hits = [];
    const avoided = [];
    for (const key of briefFields) {
      const candidate = chunks[key].find(text => !veto.test(text) && !pastOrUnknown.test(text) && pattern.test(text));
      if (candidate) hits.push({key, text:candidate, weight:fieldWeights[key]});
      if (key === "taste" && chunks[key].some(text => veto.test(text) && pattern.test(text))) avoided.push(key);
    }
    return {id:topic.id, name:topic.name, hits, weight:hits.reduce((sum, item) => sum + item.weight, 0), avoided};
  });
  const active = topics.filter(topic => topic.weight || topic.avoided.length);
  const isMissing = key => !chunks[key].some(text =>
    !/^(未定|未知|待确认|待核|待补|暂无|无|不清楚)[。.!！]*$/.test(text) && !vague[key]?.test(text)
  );
  const missing = catalog.fields.filter(field => isMissing(field.id)).map(field => ({
    id:field.id, name:field.name, question:field.question, priority:directionFields.includes(field.id)
  }));
  const unverified = catalog.fields.flatMap(field => chunks[field.id]
    .filter(text => /待确认|待核|待补|未定|未知|没给|没发|不清楚|还没|未.{0,5}确定|还未|尚未/.test(text))
    .map(text => ({id:field.id,name:field.name,text})));
  const usable = ["business","goal","touch"].some(key => !isMissing(key)) && active.some(topic => topic.weight);
  const rank = (items, skip = () => false) => items.filter(item => !skip(item)).map(item => {
    const matches = active.filter(topic => topic.weight && item.tags.includes(topic.id));
    const excluded = active.filter(topic => topic.avoided.length && item.tags.includes(topic.id));
    const score = matches.reduce((sum, topic) => sum + topic.weight, 0);
    return {
      id:item.id,
      score:excluded.length ? 0 : score,
      why:matches.sort((a,b) => b.weight-a.weight).map(topic => ({
        id:topic.id, name:topic.name, fields:topic.hits.map(hit => hit.key)
      }))
    };
  }).filter(item => item.score > 0).sort((a,b) => b.score-a.score || a.id.localeCompare(b.id));
  const rankedStyles = usable ? rank(catalog.curatedStyles) : [];
  const styleFamily = new Map(catalog.curatedStyles.map(item => [item.id, item.family]));
  const families = new Set();
  const styles = rankedStyles.filter(item => {
    const family = styleFamily.get(item.id);
    if (families.has(family)) return false;
    families.add(family);
    return true;
  }).slice(0,3);
  const methodLookup = new Map(catalog.methods.map(item => [item.id,item]));
  const rankedMethods = usable ? rank(catalog.methods, item =>
    (item.id === "I04" && !preserveIdentity && ((reinterpretation ? requestsRedesign : allowIdentityChange) || !active.some(t => t.id === "fixed" && t.weight))) ||
    (item.id === "H03" && !chunks.touch.concat(chunks.limits).some(text => !veto.test(text) && /供应商|施工|打样|印前|投产|生产文件|送印/.test(text)))
  ) : [];
  if (preserveIdentity && usable) {
    const existing = rankedMethods.findIndex(item => item.id === "I04");
    if (existing >= 0) rankedMethods.splice(existing,1);
    rankedMethods.unshift({id:"I04",score:1,why:[{id:"fixed",name:"保留已确认的识别资产",fields:explicitlyLocked ? fixedFields : creativeFields}]});
  }
  const slots = new Set();
  const methods = rankedMethods.filter(item => {
    const key = methodLookup.get(item.id).slot;
    if (slots.has(key)) return false;
    slots.add(key);
    return true;
  });
  const motionRequested = active.some(topic => topic.id === "motion" && topic.weight && !topic.avoided.length);
  const motions = usable && motionRequested && !staticOnly ? rank(catalog.motions).slice(0,2) : [];
  const cases = usable ? rank(catalog.cases).slice(0,3) : [];
  return {
    missing, unverified, usable, staticOnly, staticTouch, preserveIdentity, reinterpretation, motionRequested,
    directionReady: usable && !missing.some(item => item.priority),
    styles, methods, motions, cases
  };
}

function selectionConflicts(recommendation, selected) {
  const issues = [];
  if (recommendation.staticOnly && selected.motions.length) issues.push("本案交付为静态，已选动效需取消或重新确认。");
  if (recommendation.staticTouch && !recommendation.staticOnly && selected.motions.length) issues.push("简报含静态触点，先明确哪些其他触点使用选定动效。");
  if (recommendation.preserveIdentity && selected.methods.some(id => ["I01","I02","I03"].includes(id))) {
    issues.push("本案保留现有识别。请核对所选方法是否涉及更改标志或字标，创作层可独立推进。");
  }
  return issues;
}
function validatePacket(catalog, styles, packet) {
  if (!packet || packet.schema !== "commercial-brand-brief/1") throw Error("未知的简报格式");
  if (!packet.brief || typeof packet.brief !== "object" || Array.isArray(packet.brief)) throw Error("缺少八项简报");
  for (const key of briefFields) {
    if (typeof packet.brief[key] !== "string" || packet.brief[key].length > 1600) throw Error("字段不符合格式 " + key);
  }
  const groups = [["styles",styles],["methods",catalog.methods],["motions",catalog.motions],["cases",catalog.cases]];
  const selected = packet.selected;
  if (!selected || typeof selected !== "object") throw Error("缺少选型记录");
  for (const [key, rows] of groups) {
    const ids = selected[key];
    const known = new Set(rows.map(item => item.id));
    if (!Array.isArray(ids) || ids.some(id => typeof id !== "string" || !known.has(id)) || new Set(ids).size !== ids.length) throw Error("选型编号无效 " + key);
  }
  if (selected.styles.length > 1) throw Error("只能锁定一个主风格");
  const methodSlots = selected.methods.map(id => catalog.methods.find(item => item.id === id).slot);
  if (new Set(methodSlots).size !== methodSlots.length) throw Error("每一个设计决策只能锁定一个选项");
  const recommendation = recommend(catalog,packet.brief);
  return {selected, brief:packet.brief, recommendation, conflicts:selectionConflicts(recommendation, selected)};
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {recommend, validatePacket, selectionConflicts};
  if (require.main === module) {
    const fs = require("node:fs");
    const path = require("node:path");
    const read = name => JSON.parse(fs.readFileSync(name,"utf8").replace(/^\uFEFF/,""));
    const library = path.resolve(__dirname,"../references");
    const catalog = read(path.join(library,"selection-catalog.json"));
    const styles = read(path.join(library,"styles.json")).styles;
    try {
      if (!process.argv[2]) throw Error("请提供简报 JSON 路径");
      const input = read(process.argv[2]);
      const result = input.schema ? validatePacket(catalog,styles,input) : recommend(catalog,input);
      process.stdout.write(JSON.stringify(result,null,2)+"\n");
    } catch (error) {
      console.error(error.message);
      process.exitCode = 1;
    }
  }
}
