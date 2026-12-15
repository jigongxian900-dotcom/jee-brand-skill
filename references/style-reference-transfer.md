# 扩展风格与品牌参考

取用前先查品牌事实、目标触点与[风格主目录](styles.json)。外部参考不能代替品牌规范、资产许可或真实使用任务。

## Claude Artisan：风格辨析

[源目录](artisan-source/catalog.json)来自 [Claude Artisan 固定版本](https://github.com/ara-mkr/claude-artisan/tree/ae6d3add319e7be885f8b02fc0feec8085b0bfc1/design-language)，有 224 个条目与 9 类。以 JSON 数量为准，不等于 224 个方向都做过品牌实样。保留[MIT 许可](artisan-source/LICENSE.txt)，不导入脚本、Tailwind 或网页组件。

1. 先问在选**排版骨架、材质、文化语汇还是屏幕交互**。按名称、别名、类别或可见特征查候选；按 `confuse_with` 比最接近的两项。写出差别及为何另一项不适合。
2. 定一个主导关系，必要时让次要风格只负责另一件事。瑞士风借对齐与信息秩序，不是把内容删空；套印借颗粒和色层，不让错版妨碍口味和净含量；粗野主义可以让构造直白，但不等于让顾客找不到入口。
3. 将选型译成品牌自己的动作：从哪个事实来，用在画面哪里，跨到难触点后保留什么、让掉什么。写进[项目单](../assets/project-form.md#方向样稿)。同一品牌用真内容试主视觉和一个难触点，只换皮肤看不出本品牌规则就退回。网页尺寸不能充当印刷、导视或包装工艺标准。

## Awesome DESIGN.md：数字触点的成套参考

查本地可选的 `awesome-design-md`，缺本地才查 [VoltAgent 上游](https://github.com/VoltAgent/awesome-design-md)。现有 74 份不再复制。它是对公开网站的第三方拆解，不是品牌签署的 VI。先按顾客任务挑媒介与页面，最多用一个主参考和一个补缺参考。

| 要解决的任务 | 可查案例 | 要借的关系 |
| --- | --- | --- |
| 产品要主导，手机仍有张力 | Apple | 窄屏重取景，不把桌面整块缩小 |
| 叙事与选择要共存 | Airbnb | 叙事留白、比选紧凑，窄屏不丢规格与操作 |
| 摄影突出，行动也不能埋 | Nike | 图承担情绪，行动用自己的对比 |
| 信息复杂仍有辨识度 | Stripe | 把品牌氛围、正文和操作强调分开，不抄招牌渐变 |

只记录一条「原作的阅读任务 → 本品牌的对应动作 → 用什么画幅和换内容测试」。用本品牌的图、字、形状与色彩，不借外部资产，不把原作的像素、字体或色号当事实规范。例：拾声可借档案字段的网格，但真正的识别仍来自录音接带；让接缝做封面和播放器的共用边界，不增一条疑似播放轨。按[验收门](quality-gates.md)检查迁移；跨题未测就标候选。

## 把开源风格做成一件样稿

当选型停在风格名、参照多但成稿像换皮，或某个触点套用后失灵时，固定同一份品牌事实、素材、文案和幅面，只借上游一个可观察的做法。把它写成「用途 → 可见动作与数值 → 试样」：例如，编辑式编排借标题的断行与对齐来表现先后；测试时先去色，构图和读序仍应不同。用带真内容的主画面与最难应用原尺寸并排，记录哪个差异值得留下。遇同质感时，下一笔先调整现有主题和主次，让已有元素彼此承担关系。

| 上游原件 | 取法 | 迁移范围 |
| --- | --- | --- |
| [Google Stitch DESIGN.md](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-design-md/) | 同时留下角色的用途和实际值，让接手人知道哪种情况该保留它 | 品牌包已有同义字段时直接用；有工程交接需求才另导机器可读配置 |
| [UI UX Pro Max：Master + Overrides](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill#persist-design-system-master--overrides-pattern) | 共用决定留一份；触点只记自己因使用条件改变的项 | 把数字页面的办法迁移为品牌物料规则，详情见[触点差量](visual-foundations.md#触点只记差量) |
| [Anthropic Canvas Design](https://github.com/anthropics/skills/blob/main/skills/canvas-design/SKILL.md) | 先以空间、形状和节奏表达主题，二稿优先把已有元素做成一体 | 用在整页海报和 KV 创作；密集应用保留其所需的信息量 |
| [32 UI Design Styles：样例与来源](https://github.com/Spikesix/32-ui-design-styles#whats-included) | 分开标记上游证据与自己的实施选择，用可运行样张解释差别 | 用于数字触点与选型试样；学习对照方法，样张和参数由本案重新设计 |

原始案例放链接索引；同题实样放项目。样张证明确实解决了当前难点，再用新题测试是否值得升成通用配方。
## 整库替换评估

将候选库作为全套方案，不按风格总数或流行标签定输赢。用同一品牌的海报、包装、电商和 VI 简报，分别按现役库与候选库起稿；冻结两组首稿，用相同尺寸和匿名顺序比较第一眼、字体构图、品牌识别及触点任务。可先用视觉预览、官方原作、实际可读性淘汰明显不合适的整库方案。候选胜出且没有丢失主要触点后，版本化切换主目录并留回退点。历史引用仍能依旧编号读到。

本轮首选试用 [Yan Liu Design Style](https://github.com/yanliudesign/design-style-skill)：预览、配色角色、相邻风格和制作提示能帮助起稿，但网页 CSS 不是包装工艺或已发布 VI。辅助核对 [32 UI Design Styles](https://github.com/Spikesix/32-ui-design-styles) 的交互状态，及已接入的 [Claude Artisan](https://github.com/ara-mkr/claude-artisan) 的近邻辨析。当前样本不足以切换整库；把原站、预览与规则文件留在索引，不重抄样例。

## 2026 原作校准

[Adobe 2026 调研](https://business.adobe.com/resources/creative-trends-report.html) 用作找方向，[D&AD 2026 年鉴](https://www.dandad.org/work/annual-2026) 用作查同行认可；两者都不替代本案试样。优先练三个方向：

- **把感官拍出来。** 对照 [12 Matcha 主创案](https://www.basedesign.com/projects/12-matcha)：由真实冲调与触感生成形态。用一张主视觉和一张材质近景验证商品具体可感。
- **让地方性进入规则。** 对照 [Design Doha Biennial](https://www.pentagram.com/work/design-doha-biennial)：双语共同构图。用真文案在两个幅面检查两种文字的分量、顺序和完整性。
- **让俏皮服务于品牌。** 对照 [LenLen](https://www.pentagram.com/work/lenlen)：从餐厅的真实语气中找可表演的个性。先出一个遮掉标志后还记得的画面动作，再做不共用主图的规格面或次张图验证。

## 先看实样，再借一个做法

新品牌、重塑，或给已有品牌新做重要推广物料且需要选表达时，用现有起稿流程，先打开两件同职责原作或可见样张。**先看图，后读风格词。** 在相同品牌原件、文案和幅面下，分开写两案的主角、阅读路径、版式结构和制作方法。样张缺失时做真实内容小样；修改既定方向时直接改受影响的位置。

**看实稿确认方向确实拉开。** 方向容易撞样时，分别从本案形态或动作、同职责原作的一条机制、已经打开的相邻风格样张取构图。先写清第一眼、主角位置和难点触点的用法。制作后对照同尺整屏，在颜色暂退时也能指出不同的字图关系和读序。两案仍同序时，先把其中一案的主体、标题或入口重排，再看难点是否好用。调色、换图等已定方向的修改按原任务验收。

[花叔 Design 的方向工作流](https://github.com/alchaincyf/huashu-design/blob/v3.5.0/references/directions.md)可用于找不同骨架。已有本地花叔时，按媒介打开 `assets/style-specimens/sheet-web.jpg`、`sheet-ppt.jpg`或中文排印样张，再取一个可在原图指出的关系。用本案的商品、字体和构图实现。团邻同题中，改变底色和按钮位置后，两稿仍共用居中标题及双只平排；把两句标题放到产品相挨之前与之后的视觉位置，首屏读序才出现实质差别。

## 开源能力按工序取用

| 开源原件 | 发生在哪一笔 | 交付检查 |
| --- | --- | --- |
| [OpenDesign](https://github.com/nexu-io/open-design) | 在同一项目留共用简报、候选、定版和反馈，供接手人定位；不要求接入云服务 | 放弃的稿和正式源分开，反馈落到实际成品的位置 |
| [OpenTempl](https://github.com/noah-thing/opentempl) | 常做物料先制可换文字与商品的本案版型；学其分层编辑与改完即看渲染，不搬默认模板 | 换一条最长的实际品名或规格，重开正式源并导出两种画幅 |
| [Impeccable](https://github.com/pbakaus/impeccable#three-ways-to-run-the-detector) | 数字物料查真实渲染的标题、低对比和密度；针对检测到的问题修局部 | 检查实际导出，保留前后图；检测通过与审美分开 |
| [Qwen-Image-Layered](https://github.com/QwenLM/Qwen-Image-Layered) | 整图定版后缺干净底板或可移动主体时，适合试拆透明像素层 | 核原件、透明边缘及露出的底；可改文字和标志应以文本或原始矢量重建，像素层不等于这些源件 |

跨尺寸物料把「成功替换」具体化：固定本次改动的字段与应保持的资产，产出时用最坏内容渲染一次。对同源套件，比较两张预览，检查修改是否串到锁定的图、品牌标志及其它不相关字段。画面在每个触点以实际用途重构，文案与核定资产只有一份来源。
