<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/heygen-com/hyperframes/main/docs/logo/dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/heygen-com/hyperframes/main/docs/logo/light.svg">
    <img alt="HyperFrames" src="https://raw.githubusercontent.com/heygen-com/hyperframes/main/docs/logo/light.svg" width="300">
  </picture>
</p>

<p align="center">
  <a href="https://skills.sh/heygen-com/hyperframes"><img src="https://img.shields.io/endpoint?style=flat&url=https%3A%2F%2Fskills.sh%2Fapi%2Fbadge%2Fheygen-com%2Fhyperframes" alt="Skills downloads"></a>
  <a href="https://www.star-history.com/heygen-com/hyperframes"><picture><source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/badge?repo=heygen-com/hyperframes&type=rank&theme=dark"><img alt="GitHub top repository global rank" src="https://api.star-history.com/badge?repo=heygen-com/hyperframes&type=rank" height="36"></picture></a>
  <a href="https://www.npmjs.com/package/hyperframes"><img src="https://img.shields.io/npm/v/hyperframes.svg?style=flat" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/hyperframes"><img src="https://img.shields.io/npm/dm/hyperframes.svg?style=flat" alt="npm downloads"></a>
  <a href="https://github.com/heygen-com/hyperframes/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-blue.svg" alt="License"></a>
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/node-%3E%3D22.19-brightgreen" alt="Node.js"></a>
  <a href="https://discord.gg/fzbdWyjphr"><img src="https://img.shields.io/badge/Discord-Join-5865F2?logo=discord&logoColor=white" alt="Discord"></a>
</p>

<p align="center"><b>开源 AI 视频编辑器：创作、剪辑、复刻。</b></p>

<p align="center">用 HTML 写视频。渲染成片。为智能体而生。</p>

<p align="center">
  <a href="https://hyperframes.studio/studio/download?utm_source=github&utm_medium=readme&src=github-readme">下载应用</a> ·
  <a href="https://hyperframes.heygen.com/quickstart?utm_source=github&utm_medium=readme">快速开始</a> ·
  <a href="https://hyperframes.heygen.com/examples?utm_source=github&utm_medium=readme">作品展示</a> ·
  <a href="https://hyperframes.heygen.com/catalog/blocks/data-chart?utm_source=github&utm_medium=readme">组件库</a> ·
  <a href="https://hyperframes.heygen.com/introduction?utm_source=github&utm_medium=readme">文档</a> ·
  <a href="https://discord.gg/fzbdWyjphr">Discord</a> ·
  <a href="https://x.com/HyperFrames_">X</a> ·
  <a href="https://www.youtube.com/@HyperFrames_Official">YouTube</a>
</p>

<p align="center"><a href="https://static.heygen.ai/hyperframes-oss/site/studio-launch-nib-sf-audio.mp4"><picture><source type="image/avif" srcset="https://static.heygen.ai/hyperframes-oss/readme/2026-11/hero-studio-intro-26s-v3.avif"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/hero-studio-intro-v1.webp" width="800" alt="HyperFrames Studio AI 视频编辑器：描述一支发布视频，得到可编辑工程，点选一个词即可让智能体精准修改"></picture></a></p>

HyperFrames 是 HeyGen 面向人类与智能体打造的 AI 视频编辑器。描述你想要的视频、导入自己的素材，或者复刻一支喜欢的视频，就能获得一个可精确到帧的真实工程：想要更大的标题、更快的剪辑或全新字幕，只需一句话，它就只改那一处。

在底层，HyperFrames 是一个免费开源框架（Apache 2.0），可将 HTML、CSS、JavaScript、媒体与可定位（seekable）动画转化为确定性的 MP4 视频。你可以在本地通过 CLI 使用它，在 Claude Code、Codex、Cursor 等 AI 编程智能体中借助 skills 使用它，或者把它作为托管创作工作流背后的渲染核心。无需 React。

## 三种使用方式

|                                     | 最适合                                                                                                   | 开始使用                                                                                                                                                                     |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **HyperFrames Studio 应用**         | 任何人，零代码。描述视频或拖入素材，通过打字或点选剪辑。Pro 版内置智能体，也可接入你自己的 Claude Code 或 Codex。 | [下载 macOS / Windows / Linux 版](https://hyperframes.studio/studio/download?src=github-readme)（含免费计划）                                                                |
| **你的编程智能体**                  | Claude Code、Codex、Cursor、Gemini CLI 及其他智能体。                                                     | `npx skills add heygen-com/hyperframes`                                                                                                                                      |
| **Claude、ChatGPT 或 Grok**（Beta） | 在聊天窗口直接做视频，零安装。ChatGPT 支持 Business、Enterprise 与 Edu 工作区。                           | 连接 [HyperFrames by HeyGen](https://hyperframes.heygen.com/guides/mcp?utm_source=github&utm_medium=readme)，已上架 [Claude 连接器目录](https://claude.com/connectors/hyperframes-heygen) |

[HyperFrames Studio 应用](https://hyperframes.studio/studio?utm_source=github&utm_medium=readme) 提供免费计划。[Pro 计划](https://hyperframes.studio/pricing?utm_source=github&utm_medium=readme)（每月 $25）额外提供顶尖视频、图像、语音与音乐模型（HeyGen Video 1、Seedance 2.5、Lyria 3 Pro 等）以及每月 25,000 积分。

## 使用 HyperFrames 创作

<table>
<tr><td align="center" valign="bottom"><a href="https://x.com/HyperFrames_/status/2113670541274144802"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/script-based-editing-v1.webp" width="195" alt="在 HyperFrames Studio 中通过编辑脚本来剪辑口播视频"></a><br><b>脚本式剪辑</b></td><td align="center" valign="bottom"><a href="https://x.com/liu8in/status/2123562606535565629"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/edit-your-own-footage-v1.webp" width="195" alt="用 HyperFrames 将创作者的手机实拍素材剪辑成社交短视频"></a><br><b>剪辑你的实拍素材</b></td><td align="center" valign="bottom"><a href="https://x.com/HyperFrames_/status/2112960682526490691"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/captions-v1.webp" width="195" alt="用 HyperFrames 为口播视频添加动态字幕"></a><br><b>为视频添加动态字幕</b></td><td align="center" valign="bottom"><a href="https://x.com/HyperFrames_/status/2110784695634178256"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/remake-any-video-v1.webp" width="195" alt="将视频重建为可编辑的 HyperFrames 工程并自由修改"></a><br><b>复刻任意视频</b></td></tr>
<tr><td align="center" valign="bottom"><a href="https://static.heygen.ai/hyperframes-oss/homepage/showcase/hq/website-to-launch-v1.mp4"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/launch-from-website-v1.webp" width="195" alt="从公司官网直接生成产品发布视频"></a><br><b>从官网生成发布片</b></td><td align="center" valign="bottom"><a href="https://x.com/WaterrrMiao/status/2114585876160455057"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/faceless-explainer-v1.webp" width="195" alt="使用 HyperFrames 制作的无人出镜 YouTube 科普解说"></a><br><b>无人出镜解说</b></td><td align="center" valign="bottom"><a href="https://static.heygen.ai/hyperframes-oss/readme/2026-11/films/flat-cartoon-explainer-v1.mp4"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/flat-cartoon-explainer-v1.webp" width="195" alt="使用 HyperFrames 制作的关于太阳的扁平卡通科普视频"></a><br><b>扁平卡通科普</b></td><td align="center" valign="bottom"><a href="https://static.heygen.ai/hyperframes-oss/homepage/showcase/hq/real-ui-newspaper-1969-v2.mp4"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/real-ui-newspaper-v1.webp" width="195" alt="基于 1969 年真实报纸头版构建的动态图形"></a><br><b>真实 UI 动态图形</b></td></tr>
<tr><td align="center" valign="bottom"><a href="https://static.heygen.ai/hyperframes-oss/homepage/showcase/hq/cartoon-frameys-launch-one-take-v1.mp4"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/3d-one-take-trailer-v1.webp" width="195" alt="使用 HyperFrames 制作的 3D 一镜到底发布预告片"></a><br><b>3D 一镜到底预告片</b></td><td align="center" valign="bottom"><a href="https://static.heygen.ai/hyperframes-oss/readme/2026-11/films/3d-type-v1.mp4"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/3d-type-v1.webp" width="195" alt="使用 HyperFrames 制作的 3D 动态字体"></a><br><b>3D 动态字体</b></td><td align="center" valign="bottom"><a href="https://static.heygen.ai/hyperframes-oss/homepage/showcase/hq/remotion-to-hyperframes-v1.mp4"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/remotion-ported-voxels-v1.webp" width="195" alt="将含 3D 体素的 Remotion 项目迁移至 HyperFrames"></a><br><b>Remotion 项目迁移</b></td><td align="center" valign="bottom"><a href="https://static.heygen.ai/hyperframes-oss/homepage/showcase/hq/generative-replica-v1.mp4"><img src="https://static.heygen.ai/hyperframes-oss/readme/2026-11/generative-motion-v1.webp" width="195" alt="使用 HyperFrames 制作的生成式动态设计"></a><br><b>生成式动态设计</b></td></tr>
</table>

点击任意片段观看有声版本。

## 你可以制作什么

| 视频类型                                                                          | 实现方式                                                                                                                                              |
| --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| 基于手机实拍的品牌 UGC 短视频（TikTok / Instagram）：字幕、音乐、文案钩子、快速改稿 | Studio 应用：拖入素材，通过打字或点选剪辑                                                                                                             |
| 视频播客节目：多机位对齐、自动切到发言人、音频降噪清理、添加字幕                    | Studio 应用的播客剪辑功能                                                                                                                             |
| 产品演示、教程、发布视频与功能公告（来自你的官网或录屏）                            | 将 URL 粘贴进 Studio 应用，或直接吩咐你的智能体                                                                                                       |
| 从主题、脚本或配音生成的无人出镜 YouTube 科普与解说节目                            | 直接提出需求；使用 [`/style-sampling`](https://github.com/heygen-com/hyperframes/tree/main/skills/style-sampling) 复用五种成熟系列风格                |
| 复刻一支你喜欢的视频，然后改成你自己的内容                                          | [`/reverse-any-video`](https://github.com/heygen-com/hyperframes/tree/main/skills/reverse-any-video)                                                  |
| 带动态字幕、叠层与配乐的社交视频                                                    | [`/hyperframes`](https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes) 配合 [组件库](https://hyperframes.heygen.com/catalog/blocks/data-chart?utm_source=github&utm_medium=readme) |
| 数据可视化、动态图表竞速与地图动画                                                  | 使用组件库中的图表与地图块                                                                                                                            |
| 带动态代码 diff、旁白与字幕的 PR 讲解与更新日志视频                                | 让你的智能体指向对应 Pull Request                                                                                                                     |
| 文档转视频与网站导览解说                                                            | 把文档或链接交给智能体                                                                                                                                |
| 用代码替代 After Effects 制作动态图形，可复用于自动化内容流水线                     | 使用 CLI、云端渲染或 AWS Lambda                                                                                                                       |
| 带演讲者模式的演示文稿 Deck                                                         | [`/slideshow`](https://github.com/heygen-com/hyperframes/tree/main/skills/slideshow)                                                                  |
| 从 Figma 文件生成动效                                                               | [`/figma`](https://github.com/heygen-com/hyperframes/tree/main/skills/figma)                                                                          |
| 迁移现有的 Remotion 项目                                                            | [`/remotion-to-hyperframes`](https://github.com/heygen-com/hyperframes/tree/main/skills/remotion-to-hyperframes)                                      |

按场景直达：[AI 视频编辑器](https://hyperframes.heygen.com/tools/ai-video-editor?utm_source=github&utm_medium=readme) · [动态字幕](https://hyperframes.heygen.com/tools/animated-captions?utm_source=github&utm_medium=readme) · [视频加文字](https://hyperframes.heygen.com/tools/add-text-to-video?utm_source=github&utm_medium=readme) · [AI 动态图形](https://hyperframes.heygen.com/tools/ai-motion-graphics?utm_source=github&utm_medium=readme) · [HTML 转 MP4](https://hyperframes.heygen.com/tools/html-to-video?utm_source=github&utm_medium=readme) · [Lottie 转 MP4](https://hyperframes.heygen.com/tools/lottie-to-mp4?utm_source=github&utm_medium=readme) · [SVG 转 MP4](https://hyperframes.heygen.com/tools/svg-animation-to-mp4?utm_source=github&utm_medium=readme)

**社区 Skills**（[hyperframes-community-skills](https://github.com/heygen-com/hyperframes-community-skills)，由社区维护，使用前请自行审阅）：`camera-3d-captions`（围绕演讲者的 3D 字幕）、`vox-explainer`（拼贴风解说）、`p5-paint-animation`（手写与涂绘动画）、`prod-by-claude`（实时编码音乐视频）、`session-story` 与 `day-in-my-life`（将你的智能体会话拍成短片）、`duo`（并排手机梗图）、`x-posting-license`（为任意 X 主页生成证件卡视频）。

## 开发者快速开始

正在使用 Claude Code、Codex、Cursor 或其他编程智能体？安装一次 skills，然后让你的智能体去制作视频。

### 为你的编程智能体安装 Skills（推荐）

```bash
npx skills add heygen-com/hyperframes     # 在选择器中勾选 "Core Skills"
# 或者在无选择器环境（脚本、CI）中：
npx hyperframes skills update
```

然后试着这样提问：_使用 `/hyperframes`，制作一段 10 秒的产品宣传片，包含淡入标题、背景视频，以及轻微的背景音乐。_

### Claude Code 插件

```bash
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes
```

### Codex、Cursor、Gemini CLI、Copilot

请参阅 [插件指南](https://hyperframes.heygen.com/guides/plugins?utm_source=github&utm_medium=readme)。

### 手动使用 CLI

```bash
npx hyperframes init my-video
cd my-video
npx hyperframes preview      # 在浏览器中实时预览
npx hyperframes render       # 渲染输出 MP4
```

环境要求：Node.js 22.19+ 与 FFmpeg。可使用 `hyperframes cloud render` 在云端渲染，或部署到你自己的 [AWS Lambda](https://hyperframes.heygen.com/deploy/aws-lambda?utm_source=github&utm_medium=readme)。

<details>
<summary>Skill 安装选项、更新方式与核心集合（完整说明）</summary>

### Claude Code 插件更新

要为 **hyperframes** 市场启用自动更新，请在你项目的终端中运行 `claude`。在 Claude Code 的终端界面里执行 `/plugin`，然后选择 **Marketplaces** → **hyperframes** → **Enable auto-update**。之后使用 `/hyperframes:hyperframes`。关于 Copilot、VS Code、Cursor、Gemini CLI、更新与迁移，请参阅 [插件指南](https://hyperframes.heygen.com/guides/plugins?utm_source=github&utm_medium=readme)。

### 独立 Skills（含 OpenCode）

> 选择器打开时默认不预选任何项 —— 你只需要 **Core Skills** 分组；`/slideshow`、`/remotion-to-hyperframes` 与 `/figma` 按需安装。在没有选择器的场景（脚本或 CI），`npx hyperframes skills update` 会精确安装核心集合，而 `skills add --all` 会安装全部 9 个已发布 skills。`.claude/skills` / `.agents/skills` 下的六个仓库内部 skills 默认被排除。完整的已发布集合请使用 `npx hyperframes skills`。
>
> `skills add` 解析的是 skills.sh 注册表的 blob，可能比 `main` 分支滞后数小时。`npx hyperframes skills update` 会安装与你 CLI 版本相匹配的 release tag 中的 skills，因此它们与你正在运行的 CLI 保持一致。

请在你的视频项目目录中运行项目内安装。如果你在 HyperFrames 仓库内，请改用 `npx hyperframes skills update` 做全局安装：项目内的安装目标可能与仓库跟踪的 `skills/` 源码目录重叠，并覆盖未提交的改动。

</details>

这些 skills 会教智能体掌握 HyperFrames 的生产闭环：规划视频、编写合法的 HTML、接入可定位动画、添加媒体、做 lint 检查、预览并渲染。它们适用于 Claude Code、Codex、Cursor、Gemini CLI、IBM Bob 以及其他支持 skills 的编程智能体。

### 分享视频以供审阅

先运行 `npx hyperframes auth login` 登录，再运行 `npx hyperframes share` 选择谁可以打开渲染后的审阅链接。后续修改需要发布为新版本时运行 `share --update`，打开网页设置运行 `share --manage`。CLI 与桌面端共用同一套分享系统，每个工作区包含 5 个免费项目；既有旧版发布链接仍可访问。

## Skills

HyperFrames 提供 9 个 skills。提出你想做的任何视频即可；`/hyperframes` 承载了核心契约与参考文档（成片、字幕、叠层、动效、视觉风格），请先阅读它。

下方的 **核心集合** 是 `npx hyperframes skills update` 默认安装的内容，也是选择器中列出的 "Core Skills"。可使用 `npx skills add heygen-com/hyperframes --skill <name>` 安装单个 skill，或使用 `--all` 安装全部 9 个。非交互式或智能体在不带 `--skill` 参数时运行 `npx skills add` 会安装全部 9 个。`npx hyperframes init` 仅在缺失时补充核心集合，不会覆盖你已有的 skill；按需 skills 可通过 `npx hyperframes skills update <name>` 安装。

### 核心集合

| Skill                   | 适用场景                                                                                                                                                                          |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/hyperframes`          | **优先阅读**：用于任何通过 HyperFrames（HTML 渲染为视频）制作、编辑、动画化或渲染视频、动态图形、字幕或叠层的需求。包含渲染契约与工作闭环，并指向格式、动效、视觉、字幕、成片与分镜参考。 |
| `/hyperframes-cli`      | 按任务使用 HyperFrames CLI —— 脚手架、检查、查看帧、编辑时间线、预览、本地或云端渲染、分享、项目历史 —— 外加读取 JSON 输出以及从构建或渲染失败中恢复。                            |
| `/hyperframes-registry` | 约 450 个以可编辑源码安装的现成块与组件 —— 转场、叠层、标题、动态字体、字幕、图表、地图、3D、镜头运动。在手写任何具名视觉之前先用它；也用于 `hyperframes add` 与 `catalog`。       |
| `/media-use`            | 获取或制作视频所需的任何媒体 —— 音乐、音效、图片、图标、Logo、配音、数字人、生成视频、转录、抠像、调色与视觉风格 —— 支持 HeyGen 或免费本地工具，并完成混音。也用于修复偏暗、偏平的素材。 |
| `/reverse-any-video`    | 将任意视频文件重建为可编辑的 HyperFrames 工程（动态图形、真人出镜、实拍、AI 生成素材），并与原片逐帧比对校验。                                                                     |
| `/style-sampling`       | 用五种经过验证的风格为你的主题制作新一期节目：拼贴解说、财经解说、动画科学解说、3D 品牌解说、3D 真实犯罪。                                                                        |

### 按需安装

| Skill                      | 适用场景                                                                                                                                           |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/figma`                   | 将 Figma 引入视频 —— 渲染素材、品牌令牌、组件、重建为运动的分镜帧、着色器与连接器辅助动效。粘贴 figma.com 链接时使用。                              |
| `/slideshow`               | 演示文稿、路演 deck 或交互式 deck —— 离散幻灯片、分段揭示、分支、热点导航、带演讲者备注的演讲者模式。输出是可导航的 deck，而非渲染出的 MP4。         |
| `/remotion-to-hyperframes` | 将既有视频代码或素材迁移至 HyperFrames（优先 Remotion；也支持 Motion Canvas、Lottie、Three.js、canvas 及其他工具的渲染结果），并逐帧校验。          |

关于视觉设计交接工作流，请参阅 [Claude Design 指南](https://hyperframes.heygen.com/guides/design-tools?utm_source=github&utm_medium=readme#start-from-claude-design-or-open-design) 与 [Open Design 指南](https://hyperframes.heygen.com/guides/design-tools?utm_source=github&utm_medium=readme#start-from-claude-design-or-open-design)。

更多社区作品见：[hyperframes-community-skills](https://github.com/heygen-com/hyperframes-community-skills)。

## Frame.md

**frame.md —— 面向视频准备就绪的设计系统。**

每个品牌都有一份 `design.md`，但它们都不是为镜头而写的。`frame.md` 补上了这层缺失的转译：它接收你面向 Web 的设计规范，并为画面镜头做反转 —— 同样的令牌、同样的规则，但重写为 AI 智能体无需猜测比例、也不必套用网页壳子就能直接编排宣传片的格式。

输出是一份整个工具链都能读取的 `DESIGN.md` 超集。原子保持神圣，构图保持自由，数字来自脚本。

<table>
  <tr>
    <td width="50%" align="center">
      <a href="https://hyperframes.studio/design/biennale-yellow?utm_source=github&utm_medium=readme"><img src="https://static.heygen.ai/hyperframes-oss/docs/images/design-templates/biennale-yellow.png" alt="Biennale Yellow" width="100%"></a>
      <br><b><a href="https://hyperframes.studio/design/biennale-yellow?utm_source=github&utm_medium=readme">Biennale Yellow</a></b>
    </td>
    <td width="50%" align="center">
      <a href="https://hyperframes.studio/design/blockframe?utm_source=github&utm_medium=readme"><img src="https://static.heygen.ai/hyperframes-oss/docs/images/design-templates/blockframe.png" alt="BlockFrame" width="100%"></a>
      <br><b><a href="https://hyperframes.studio/design/blockframe?utm_source=github&utm_medium=readme">BlockFrame</a></b>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <a href="https://hyperframes.studio/design/blue-professional?utm_source=github&utm_medium=readme"><img src="https://static.heygen.ai/hyperframes-oss/docs/images/design-templates/blue-professional.png" alt="Blue Professional" width="100%"></a>
      <br><b><a href="https://hyperframes.studio/design/blue-professional?utm_source=github&utm_medium=readme">Blue Professional</a></b>
    </td>
    <td width="50%" align="center">
      <a href="https://hyperframes.studio/design/bold-poster?utm_source=github&utm_medium=readme"><img src="https://static.heygen.ai/hyperframes-oss/docs/images/design-templates/bold-poster.png" alt="Bold Poster" width="100%"></a>
      <br><b><a href="https://hyperframes.studio/design/bold-poster?utm_source=github&utm_medium=readme">Bold Poster</a></b>
    </td>
  </tr>
</table>

在 [hyperframes.studio/design](https://hyperframes.studio/design?utm_source=github&utm_medium=readme) 浏览并二创全部模板。

## 工作原理

用 HTML 定义视频，用 `data-*` 属性标注时间与轨道，用 GSAP、CSS、Lottie、Three.js、Anime.js、WAAPI 或自定义帧适配器驱动可定位动画。

```html
<div id="stage" data-composition-id="launch" data-start="0" data-width="1920" data-height="1080">
  <video
    class="clip"
    data-start="0"
    data-duration="6"
    data-track-index="0"
    src="intro.mp4"
    muted
    playsinline
  ></video>

  <h1 id="title" class="clip" data-start="1" data-duration="4" data-track-index="1">Launch day</h1>

  <audio
    data-start="0"
    data-duration="6"
    data-track-index="2"
    data-volume="0.5"
    src="music.wav"
  ></audio>

  <script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>
  <script>
    const tl = gsap.timeline({ paused: true });
    tl.from("#title", { opacity: 0, y: 40, duration: 0.8 }, 1);
    window.__timelines = window.__timelines || {};
    window.__timelines.launch = tl;
  </script>
</div>
```

在浏览器中即时预览，在本地或 Docker 中渲染。渲染器通过无头 Chrome 逐帧定位并用 FFmpeg 编码，确保相同输入始终产出完全相同的视频。

## 为什么选择 HyperFrames？

- **HTML 原生**：用 HTML、CSS 和 JavaScript 编程式制作视频；合成就是带 `data-*` 属性的 HTML 文件，无需 React，也没有专有时间线格式。
- **对智能体友好**：智能体天生就会写 HTML，且 CLI 默认非交互。
- **确定性输出**：相同输入、相同帧、相同成片。为 CI、回归测试与自动化渲染而生。
- **零构建步骤**：`index.html` 合成原样可播放，可直接在浏览器中预览。
- **基于适配器的动画**：自由接入 GSAP、CSS 动画、Lottie、Three.js、Anime.js、WAAPI 或自定义运行时。
- **完全开源**：Apache 2.0 许可证，无按次渲染费用或商业使用门槛。

## HyperFrames vs Remotion

HyperFrames 受到 [Remotion](https://www.remotion.dev) 启发。两者都使用无头 Chrome 与 FFmpeg 渲染视频。主要区别在于创作模型：Remotion 押注 React 组件；HyperFrames 押注人类与智能体都能轻松编写的纯 HTML。

|            | **HyperFrames**                | **Remotion**                 |
| ---------- | ------------------------------ | ---------------------------- |
| 创作方式   | HTML + CSS + 可定位动画        | React 组件                   |
| 构建步骤   | 无；`index.html` 原样可播放    | 需要打包器                   |
| 智能体交付 | 纯 HTML 文件                   | JSX / React 项目             |
| 库时钟动画 | 通过适配器实现可定位、帧级精确 | 墙钟动画模式需额外处理       |
| 分布式渲染 | 本地与 AWS Lambda 渲染路径     | Remotion Lambda，成熟云渲染  |
| 许可证     | Apache 2.0                     | Source-available Remotion 许可 |

阅读完整对比：[HyperFrames vs Remotion 指南](https://hyperframes.heygen.com/guides/hyperframes-vs-remotion?utm_source=github&utm_medium=readme)，或 [并排对比页面](https://hyperframes.heygen.com/vs/remotion?utm_source=github&utm_medium=readme)。

## 组件库（Catalog）

安装开箱即用的块与组件：

```bash
npx hyperframes add flash-through-white   # 着色器转场
npx hyperframes add instagram-follow      # 社交叠层
npx hyperframes add data-chart            # 动态图表
```

浏览组件库：[hyperframes.heygen.com/catalog](https://hyperframes.heygen.com/catalog/blocks/data-chart?utm_source=github&utm_medium=readme)。

## HyperFrames 技术栈

HyperFrames 是开源渲染引擎，外加围绕 HTML 原生视频创作不断壮大的工具生态。

| 组件                                                                                  | 状态             | 作用                                                                            |
| ------------------------------------------------------------------------------------- | ---------------- | ------------------------------------------------------------------------------- |
| CLI                                                                                   | 已可用           | 为本地视频项目做脚手架、预览、lint、检查与渲染                                  |
| Core / Engine / Producer                                                              | 已可用           | 解析合成、驱动无头 Chrome、编码视频与混音                                       |
| Catalog                                                                               | 已可用           | 用于转场、叠层、字幕、图表、地图与特效的可复用块与组件                          |
| 智能体 Skills                                                                         | 已可用           | 把通用 Web 文档所缺失的视频生产模式教给编程智能体                               |
| 浏览器编辑器（`hyperframes preview`）                                                 | 已可用，持续演进 | 在浏览器中预览与编辑合成：画布、时间线、关键帧                                  |
| AWS Lambda 渲染                                                                       | 已可用           | 部署分布式渲染栈，并从笔记本或 CI 驱动渲染                                      |
| [hyperframes.studio](https://hyperframes.studio/?utm_source=github&utm_medium=readme) | 已可用           | 面向 Mac、Windows 与 Linux 的 HyperFrames Studio 应用、订阅方案与社区           |
| [frame.md](https://hyperframes.studio/design?utm_source=github&utm_medium=readme)     | 已可用           | 为镜头反转你的设计系统 —— 一份智能体可据此编排视频的 `DESIGN.md` 超集           |

## 代码包

| 包名                                                                                                  | 说明                                              |
| ----------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| [`hyperframes`](https://github.com/heygen-com/hyperframes/tree/main/packages/cli)                     | 用于创建、预览、lint 与渲染合成的 CLI             |
| [`@hyperframes/core`](https://github.com/heygen-com/hyperframes/tree/main/packages/core)              | 类型、解析器、生成器、linter、运行时与帧适配器    |
| [`@hyperframes/engine`](https://github.com/heygen-com/hyperframes/tree/main/packages/engine)          | 使用 Puppeteer 与 FFmpeg 的可定位页面转视频引擎   |
| [`@hyperframes/producer`](https://github.com/heygen-com/hyperframes/tree/main/packages/producer)      | 涵盖捕获、编码与混音的完整渲染流水线              |
| [`@hyperframes/studio`](https://github.com/heygen-com/hyperframes/tree/main/packages/studio)          | 基于浏览器的合成编辑器 UI                         |
| [`@hyperframes/player`](https://github.com/heygen-com/hyperframes/tree/main/packages/player)          | 可嵌入的 `<hyperframes-player>` Web 组件          |
| [`@hyperframes/shader-transitions`](https://github.com/heygen-com/hyperframes/tree/main/packages/shader-transitions) | 用于合成的 WebGL 着色器转场                       |
| [`@hyperframes/aws-lambda`](https://github.com/heygen-com/hyperframes/tree/main/packages/aws-lambda)  | 用于分布式渲染的 AWS Lambda SDK 与部署工具        |

## 文档

完整文档：[hyperframes.heygen.com/introduction](https://hyperframes.heygen.com/introduction?utm_source=github&utm_medium=readme)

- [快速开始](https://hyperframes.heygen.com/quickstart?utm_source=github&utm_medium=readme)
- [作品展示](https://hyperframes.heygen.com/examples?utm_source=github&utm_medium=readme)
- [指南](https://hyperframes.heygen.com/guides/gsap-animation?utm_source=github&utm_medium=readme)
- [API 参考](https://hyperframes.heygen.com/packages/core?utm_source=github&utm_medium=readme)
- [组件库](https://hyperframes.heygen.com/catalog/blocks/data-chart?utm_source=github&utm_medium=readme)
- [示例](https://hyperframes.heygen.com/examples?utm_source=github&utm_medium=readme)
- [AWS Lambda 渲染](https://hyperframes.heygen.com/deploy/aws-lambda?utm_source=github&utm_medium=readme)

## 社区

HyperFrames 已在 [HeyGen](https://www.heygen.com?utm_source=github&utm_medium=readme) 投入生产使用，社区案例还包括 [tldraw](https://tldraw.com)、[TanStack](https://tanstack.com) 等团队，详见 [ADOPTERS.md](https://github.com/heygen-com/hyperframes/blob/main/ADOPTERS.md)。如果你的团队也在使用 HyperFrames，欢迎提 PR。

- 提问与交流：[Discord](https://discord.gg/fzbdWyjphr)
- Bug 与功能建议：[GitHub Issues](https://github.com/heygen-com/hyperframes/issues)
- 用户访谈：[与 HyperFrames 团队预约 30 分钟轻松交流](https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2cSpKoDgmcmRrgekrnrgqmvPT8W6F2Zg6e7MY7IJqaZKwpn_I0NdTHkN390iguMepE_NVg8ezb?gv=true) —— 无需准备，非销售推销
- 安全报告：[SECURITY.md](https://github.com/heygen-com/hyperframes/blob/main/SECURITY.md)
- 参与贡献：[CONTRIBUTING.md](https://github.com/heygen-com/hyperframes/blob/main/CONTRIBUTING.md)
- 关注动态：[X](https://x.com/HyperFrames_) · [YouTube](https://www.youtube.com/@HyperFrames_Official)

[![Star History Chart](https://api.star-history.com/svg?repos=heygen-com/hyperframes&type=Date)](https://www.star-history.com/#heygen-com/hyperframes&Date)

## 开发说明

上游仓库使用 [Git LFS](https://git-lfs.com) 管理位于 `packages/producer/tests/**/output.mp4` 下的黄金回归测试基线（约 240 MB 的 `.mp4` 文件）。如果你需要完整克隆上游仓库进行开发，请先安装 Git LFS：

```bash
# macOS
brew install git-lfs

# Ubuntu / Debian
sudo apt install git-lfs

# Windows
winget install GitHub.GitLFS

# 然后每台机器运行一次
git lfs install
```

如果只需要源码文件，可以跳过 LFS 内容：

```bash
GIT_LFS_SKIP_SMUDGE=1 git clone https://github.com/heygen-com/hyperframes.git
```

## 许可证

[Apache 2.0](LICENSE)
