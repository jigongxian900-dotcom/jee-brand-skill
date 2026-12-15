# Lovart 与开源品牌管理案例

2026-11-19 主题蒸馏。用女娲 v2.0.2 逐项寻找能推翻、加深或新增的做法。区分实见、主创说明和本项目推导。

| 来源 | 查到的动作与证据 | 可借做法与边界 |
|---|---|---|
| April Dunford 的定位方法 | 先问没有该商品时顾客会怎样做，再把差异能力接到顾客价值上。用顾客实际遇到的替代，包括维持原样 | **新增。** 开工加入替代与证据。定位判断帮助确定购买理由，愿景和感受分别处理。[原始文章](https://www.aprildunford.com/post/a-quickstart-guide-to-positioning) |
| Lovart Brand Kit | 官方说明品牌资产可设为项目默认，也能在单次任务调用。复核指南提取结果。公开画布实际打开访客入口 | **加深。** 开稿绑定项目、当前版本与资产角色。单页例外和项目默认分别记录。官方继承效果需用授权项目实测。[Brand Kit](https://www.lovart.ai/products/brand-kit) |
| Lovart Touch Edit 与 Design Review | 公开演示实见点选编号对象进入提示词。官方说明包含局部修订和审查。官方案例展示代表 SKU 试做后再扩大 | **新增。** 每次修订写明目标对象和受保护项。先试代表物料再扩。生成式局部修改仍检查实际文字、标志与关键图像。[Design Canvas](https://www.lovart.ai/features/ai-design-canvas) · [公开操作说明](https://www.lovart.ai/tools/ai-drag-and-drop) |
| Brand System Forge 输入校验 | 实跑 3630f79 的官方样例及三种变体。缺行业阻断。低可信摄影条目即使设为启用仍省略。草稿 Logo 的最终状态字段填 false 时输入校验也通过 | **推翻。** 格式、证据支持和批准是三类检查。Forge 产物聚焦现有标识与视觉手册。排除应用及强制版式是该项目范围。[源码及说明](https://github.com/sxt417/brand-system-forge/tree/3630f797ede7864e272f2f32823ceaa28fc8a279) |
| Brand System Forge 输出流程 | 构建代码先暂存源和报告，调用导出和 QA，成功才移到最终目录。本文验证了输入校验。未对输出 PDF 实跑导出及完整验稿 | **加深。** 交件保留版本及对应源资料。先检查再更新当前文件。技术规则能拦错误，设计审美需要实图评审。[构建器](https://github.com/sxt417/brand-system-forge/blob/3630f797ede7864e272f2f32823ceaa28fc8a279/scripts/build_project.py) |
| Primer Brand | v0.61.0 重新统一分散的排印，给字号分内容职责，并说明旧字重、断行的过渡。公告与同版源文件的换行选项存在差异 | **加深。** 先说资产负责什么，再给数值。记录一个适用的例外并按最终渲染验。只在有重复用途与交接证据后升格。[变更公告](https://github.com/primer/brand/discussions/1216) · [设计准则](https://primer.style/product/contribute/design/) |
| GOV.UK Frontend | v5.10.0 用刷新开关联动页面、分享图片和浏览器图标。后续迁移说明撤掉过渡开关，并明示适用渠道 | **新增。** 桌面改版用小清单找实际受影响的源稿、导出和辅助物料。过渡注明生效和何时结束。[发布记录](https://github.com/alphagov/govuk-frontend/releases/tag/v5.10.0) · [组件说明](https://design-system.service.gov.uk/components/header/) |
| Mozilla Protocol | 官方系统覆盖品牌主题、实现、内容及无障碍。更新历史可见标识留白发生改变，影响固定容器。迁移也用旧路径过渡 | **加深。** 文件名和画面实际边界分别核查。使用范围、回滚及资产许可不能靠代码版本推导。[项目](https://github.com/mozilla/protocol) · [维护指南](https://protocol.mozilla.org/) |

## 跨设计 Skill：从看图到做实样

| 借鉴 | 本 Skill 的落实 | 取舍 |
|---|---|---|
| [Anthropic Canvas Design](https://github.com/anthropics/skills/blob/main/skills/canvas-design/SKILL.md)、[Frontend Design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) | 用品牌产品的动作组织画面，标题参与构图，光色和材质承担具体感受 | 不把海报字量和视觉张力搬到读规格的物料 |
| [Impeccable Typeset](https://github.com/pbakaus/impeccable/blob/main/skill/reference/typeset.md)、[Oil UI](https://github.com/oil-oil/oil-ui) | 先定说服、阅读或选购的任务，再用真实尺寸决定字号和信息次序 | 延展用各自读序，不给所有应用套同一字体表或版式 |
| [zstvns Art Direction](https://github.com/zstvns/design-skills/blob/main/skills/art-direction/SKILL.md)、[ziguishian Brand Design](https://github.com/ziguishian/brand-design-skill/blob/main/SKILL.md)、[Oil Motion](https://github.com/oil-oil/oil-motion/blob/main/SKILL.md) | 用锁定原件留下可复作的影像关系；在组图里用同一对象交代动作前后 | 没有真实变化证据就交待能看见的材质；静态不强加动效，也不重做已批准的资产 |
| [Claude Artisan](https://github.com/ara-mkr/claude-artisan) | 沿用现有风格索引，按项目调阅 | 风格数量不解决商品与场景之间缺少独有关系 |

## 取舍与未知

### 两个公开 Skill 的开工交互

| 公开实例 | 实见 | 吸收进工作台 |
|---|---|---|
| 「Web 产品视觉设计」｜一颗小九 | 说明适用 SaaS、工作台、仪表盘、电商和内容平台。公开卡有九张效果示例、放大入口、文件上传区和补充说明 | 在开工入口并列本轮交付及效果示例。用户先知道要从哪个成果开始。[Lovart 原页](https://www.lovart.art/skills?showcaseId=pnVt9UQqBy) |
| 「封面设计」｜小林同学 | 说明多个内容平台的适用范围。公开卡有一张效果示例、放大入口、文件上传区和补充说明 | 让用户选首发触点，后续校验实际平台和比例，把其他描述集中一处。[Lovart 原页](https://www.lovart.art/skills?showcaseId=pnVxmBZpde) |

公开案例页可阅读品类说明、样张和输入入口。实查页面没有公开原始 Skill、提示词或下载包，生成链和登录后的分步追问仍待验证。此处以公开可见的交互机制为依据。[Lovart 技能库](https://www.lovart.art/skills)

- 自动应用资产能支持重复生产。定位方向、事实和批准需用项目证据确认。
- 一致性可以来自共同的语气和读序。颜色及字形换渠道后仍按实际角色验。
- 局部例外保留在本页。共用事实或承诺变更时按依赖找齐物料，核对出版与生产状态。

本轮 Lovart 证据是官方资料、公开演示及访客画布。未登录上传资产，也未跑实际项目生成和导出。成图稳定性、商业效果及成本需要另验。

## 2026-11-28 双仓库对标

| 参考 | 学到什么 | 落在哪里及不照搬的部分 |
|---|---|---|
| [zstvns 原作与说明](https://github.com/zstvns/design-skills/tree/main/examples/magister) · [艺术指导](https://github.com/zstvns/design-skills/blob/main/skills/art-direction/SKILL.md) | Magister 有失败样、通过图、影像清单；首页让任务、产出和工具在同一屏呈现。识别、物料与动效沿用同一品牌决定 | 写进影像试样、官网证据。已有项目单、资产清单和动效验收继续使用；不抄它的工具配置、终端风和整套文档结构 |
| [ziguishian 工作流](https://github.com/ziguishian/brand-design-skill/blob/main/SKILL.md) · [海涛示例](https://github.com/ziguishian/brand-design-skill/tree/main/examples/haitao) · [HTML 输出标准](https://github.com/ziguishian/brand-design-skill/blob/main/references/design-output-standards.md) | 方向、获批标志母件和应用手册是不同成果；同一图集按正确比例裁切，案例把杯身、包装、电商和使用场景拆开 | 写进标志锁定、HTML 手册复作。缺关键依据才追问，单件仍直接走原路径。不采用每轮必停、禁止矢量、全案固定章数；示例资产只作原作参考 |
