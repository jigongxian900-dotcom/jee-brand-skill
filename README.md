# jee-brand · Jee吉吉

**从一个认得出来的主视觉，做到能一起上架的品牌物料。**

![jee-brand｜折麦视觉与包装](media/jee-portfolio/brand-selected-cover.jpg)

[看作品集](#精选作品) · [播放完整 30 秒短片](media/jee-portfolio/jee-brand-showreel.mp4) · [安装](#安装) · [跑第一单](#第一次使用)

[![30 秒短片的片段预览](media/jee-portfolio/jee-brand-github-hero.gif)](media/jee-portfolio/jee-brand-showreel.mp4)

## 精选作品

### 01 折麦 ZHEMAI · 食品品牌与零售

双层断口做成主视觉，从海报延伸到货架和电商，不让消费者猜它是什么。

![折麦 ZHEMAI完整主视觉](media/jee-portfolio/fold-poster.jpg)

| 货架应用 | 电商细节 |
| --- | --- |
| [![货架应用](media/jee-portfolio/fold-retail.jpg)](media/jee-portfolio/fold-retail.jpg) | [![电商细节](media/jee-portfolio/fold-detail.jpg)](media/jee-portfolio/fold-detail.jpg) |

### 02 雨后场 AFTER RAIN · 香氛识别

同一圈雨纹，从瓶身的浅线延伸到哑纸、试香纸和发布视觉。

![雨后场 AFTER RAIN完整主视觉](media/jee-portfolio/rain-launch.jpg)

| 包装与试香纸 | 香氛产品照片 |
| --- | --- |
| [![包装与试香纸](media/jee-portfolio/rain-pack.jpg)](media/jee-portfolio/rain-pack.jpg) | [![香氛产品照片](media/jee-portfolio/rain-product-photo.jpg)](media/jee-portfolio/rain-product-photo.jpg) |

### 03 嵌光 INLAY · 美妆电商

首图先认出卸妆膏，第二张交代取膏，第三张看质地如何铺开。

![嵌光 INLAY完整主视觉](media/jee-portfolio/inlay-launch.jpg)

| 取膏动作 | 膏体质地 |
| --- | --- |
| [![取膏动作](media/jee-portfolio/inlay-usage.jpg)](media/jee-portfolio/inlay-usage.jpg) | [![膏体质地](media/jee-portfolio/inlay-swatch.jpg)](media/jee-portfolio/inlay-swatch.jpg) |


## 它能帮你做到哪一步

| 你手上有什么 | jee-brand 怎么做 | 你会拿到什么 |
| --- | --- | --- |
| 新品、brief 或一张产品图 | 从品类识别和产品特征里找能画出来的主张 | 主视觉、拍摄方向，以及 1–2 个重点应用 |
| 已有名字、Logo 或包装 | 先对上品牌资产，再把现有识别扩到指定场景 | 海报、电商图、包装正面或货架物料，视当前任务选取 |
| 一张好看的主视觉 | 保留造型、字体、色板和空间关系，按触点重做构图 | 有同一品牌识别、但各自服务不同用途的组图 |

上述作品为自发设计练习，不是客户委托。公开预览可用来走一遍小型品牌传播任务；具体可编辑层与交付文件以各案例为准。

## 安装

环境：支持 SKILL.md 的 Agent；完成影像类成品需要它能使用图像工具。Codex 用户在自己的项目目录执行：

```sh
git clone https://github.com/jigongxian900-dotcom/jee-brand-skill.git .agents/skills/jee-brand
```

Claude Code 将目录改为 `.claude/skills/jee-brand`。保持整个文件夹，开启新会话调用 `$jee-brand` 或 `/jee-brand`。旧名 kailu-brand-preview 是旧预览；GitHub 地址保持不变。

## 第一次使用

1. 把 [折麦练习简报](examples/oat-crisp.md) 交给 Agent。
2. 直接复制下面这句话。
3. 并排看主视觉和货架签：第一眼都能认出燕麦脆片，才往下扩包装和组图。

> 用 $jee-brand 做折麦。先找一个与产品有关、能拍出来的动作。做一张主视觉和一张货架签；两张各自可独立使用，并给我可替换素材清单。

现有品牌任务，把 Logo、产品图、品牌规范和投放尺寸一并给 Agent；有约束就说明哪些必须沿用。

## 当前开放范围

这里开放预览 Skill、样例简报与作品查看。没有在本仓库发布完整客户项目或商用授权。[预览范围](RELEASE.md) · [Skill 内容](SKILL.md) · [案例说明](CASEBOOK.md)
