# Jee Brand · 公开发行说明

当前 main 包含[自有 Skill 的非商业许可](LICENSE)和[商用授权说明](COMMERCIAL.md)。旧标签和发行 ZIP 仍沿用其原说明。

**4.44.0** 延续通用发行范围。

为已有品牌做二次创作时，先查原作，确认哪些资产必须保留、哪些细节可以改动，再把创意放进实际使用场景。选型工具可以识别二创意图，并单独处理重画标志的明确要求。

外部搜图和生图取决于宿主能力及已有授权。仅向外部工具提供获准发送的描述或素材。敏感数据、真实数字和受限原件可留在本地完成合成。

Reinterpret an existing brand using approved originals. Separate protected assets from the new creative work and specify any requested changes to the mark. The brief selector now recognizes reinterpretation requests. Image search and generation are optional and depend on the host and permissions. Share only approved material with external services. Keep private data and restricted originals local.

[打开 4.43 的十组原稿](docs/edition-4-43/index.html)，或查看[版本变化与历史发布](RELEASE.md)。适合做新品牌、更新旧识别、制作包装与传播物料，或把现有资产交给下一位设计师。无需专用品牌素材库；要复刻现有商品、角色或字标，请使用已获准的原件。

## 安装

在项目根目录，用 Git 克隆到支持项目级 Agent Skills 的宿主目录：

```sh
git clone https://github.com/jigongxian900-dotcom/jee-brand-skill.git .agents/skills/jee-brand
```

也可从 GitHub 下载 ZIP，解压后将包含 `SKILL.md` 的目录命名为 `jee-brand`，放入宿主识别的技能目录，再重新加载技能。已有同名安装时先备份；不要把两个版本的文件混用。手动精简安装当前版须一并保留 `LICENSE`、`COMMERCIAL.md`、`SKILL.md`、`PUBLIC-RELEASE.md`、`RELEASE.md`、`agents/`、`assets/`、`evals/`、`references/` 和 `scripts/`。作品集网页和旧预览不参与运行。

## 试一件真能交接的东西

> 用 $jee-brand 为虚构的折潮通勤包设计一张 85 × 54 mm 的外片更换卡。沿用随包原件。看图要能依次读出拆下、对齐、装回；同时交单色可编辑稿。不要把概念样称为已经打样。

先看[原件包](assets/handoff/zhechao/README.md)，再打开交来的小卡，核对四个安装点是否对应、步骤是否可读、文字是否仍可改。另一道题可以用[回签](assets/handoff/huiqian/README.md)的手机异常页，验证从收货到签收再到结算的不同状态。

本地打开 `assets/brief-workbench.html`，填写并导出项目单。普通浏览器将文件保存到本机；若宿主提供会话提交功能，使用提交按钮会把项目单交给当前会话。已有方向可打开 `assets/brand-extension.html` 做延展练习。GitHub 的文件页显示源码，请下载后在本地打开。

## 可选的本地检查

阅读与选案不要求运行命令。以下命令均在技能根目录执行。结构检查可用 Node.js 22 或 24；风格检索用 Python 3 的标准库。工具只检查其定义的内容，不判断设计是否好看。

```sh
node scripts/check-brand-pack.mjs assets/handoff/zhechao --downloads assets/handoff/zhechao/vi.html
node scripts/check-brand-pack.mjs assets/handoff/huiqian
node scripts/test-brand-select.cjs
node scripts/test-brand-pack.mjs
node scripts/test-brand-change.mjs
python scripts/search_styles.py 编辑 --limit 3
```

将 `node scripts/brand-select.cjs` 后接导出的 JSON 文件路径，可查看简报匹配与冲突。另有可选浏览器回归 `node --test scripts/test-print-zones.mjs`，需本机能解析 `playwright` 并已安装 Chromium，或将环境变量 `CHROMIUM_PATH` 指向可用的 Chromium 浏览器可执行文件。宿主能否生成图像、视频或可编辑文件，取决于实际工具与素材；不具备的环节需标明待办。

## 版本范围与来源

- 保留通用制作流程、风格与案例研究、选型、项目单、交接检查和评测。品牌核对改用[通用原件检查](references/brand-fidelity.md)。不含特定机构的内部规范、客户项目原件、第三方模板图或私有历史。
- 折潮、回签、间刻为虚构练习。样包中原图用于演示，不证明真实商品、客户关系、市场成效或生产条件。引用的品牌、商标及外链作品属于相应权利人。
- 随包的 [Claude Artisan 风格索引](references/artisan-source/catalog.json) 来自[固定版本的原始目录](https://github.com/ara-mkr/claude-artisan/blob/ae6d3add319e7be885f8b02fc0feec8085b0bfc1/design-language/scripts/style_catalog.json)，保留[原许可与版权声明](references/artisan-source/LICENSE.txt)。该许可仅适用于对应上游材料。
- 当前版自有 Skill 部分按 [PolyForm Noncommercial License 1.0.0](LICENSE) 授权。商用超出许可范围的，须先取得[单独书面授权](COMMERCIAL.md)。作品、样包和第三方素材维持原有权利状态。
