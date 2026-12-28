# AI Wiki — 690+ 视觉与动效术语图鉴 & 实战交互沙盒

在线访问：**https://aiwiki.ldddd.eu.org/**  
关联主站：**https://clawrere.github.io/**

一套专为 AI 时代产品经理、前端创意工程与编码 Agent 打造的**可视化视觉与动效术语词典**。采用高对比编辑杂志风设计系统（Editorial Paper `#f3f1ec` / Deep Obsidian `#101114` + 午夜动效舞台 `16:10`），将抽象的审美感受转化为**肉眼可见的 60fps 动态标本 + 一键可复制的结构化 AI 提示词**。

## 收录规模（共 690 个标本）

- **实战特效沙盒（92）**：融合自 `ClawRere.github.io` 动效实验室的 92 个零 404 原生 HTML / Canvas / CSS 3D / WebGL 微型创意程序（悬停卡片自动按需挂载实时 `iframe`，点击可打开全屏沙盒）。
- **动效字典（434）**：网页动效 160 / 动效组件 35 / 微交互 62 / PPT 动效 45 / 36 微交互·UI 组件篇 36 / 36 微交互·黑白篇 36 / 28 语义动效 28 / 拆解 APP·顶部导航栏 6 / 图表与图示 24 / 动效方法与分类 2。
- **视频镜头（73）**：镜头与转场 49 / 视频生成与渲染（Remotion、Motion Canvas、Manim 等）11 / 视频制作流程 13。
- **图片与光影（68）**：影调与光线 24 / 图片风格与处理 34 / 生图规范与穿搭 10。
- **方法与工具（23）**：去 AI 味设计方法 7 / 工具目录 8 / Agent 工具与 Skill 8。

## 核心特性

1. **视口感知 60fps Canvas 2D 动效引擎**：内置 20+ 种定制程序化矢量动画原型，通过 `IntersectionObserver` 仅渲染视口内舞台，690 张卡片同屏丝滑零卡顿，并自动响应 `prefers-reduced-motion`。
2. **悬停即动的 Live Sandbox**：92 个实战特效平时以轻量矢量线框运转，鼠标悬停 140ms 后按需挂载真实交互页面，移开自动销毁释放内存。
3. **编号直呼与一键复制 AI Prompt**：每张标本拥有唯一三位数编号（`#001` ~ `#690`），支持单卡一键复制喂给 Claude / Cursor / Gemini 的精确实现提示词。
4. **Agent 机器可读开放索引**：提供 [`data/catalog.json`](data/catalog.json) 与 [`search-index.json`](search-index.json) 供外部 Agent 检索引用。

## 本地构建与预览

```bash
# 重新构建 690 条统一目录与同步 92 个实战特效
node scripts/build-catalog.mjs

# 启动本地静态预览
npx serve . -l 4323
```
