<div align="center">

<img src="./public/favicon.svg" width="76" height="76" alt="VisionLex 图词相机图标" />

# VisionLex · 图词

**把日常拍成一本英文手账。**

上传一张照片，让 AI 从画面里挑出一个入门的英文词。读一句例句，听一遍发音，再把这一刻收进自己的学习手账。

<p>
  <a href="https://vision-lex.vercel.app/"><img src="https://img.shields.io/badge/%E5%9C%A8%E7%BA%BF%E4%BD%93%E9%AA%8C-Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="在线体验 VisionLex" /></a>
  <img src="https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 7" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 6" />
  <img src="https://img.shields.io/badge/Responsive-320px+-132D40?style=flat-square" alt="响应式布局" />
  <img src="https://img.shields.io/badge/Local_first-132D40?style=flat-square" alt="本地优先" />
</p>

[产品实景](#产品实景) · [30 秒演示](#30-秒演示) · [功能](#能做什么) · [设计](#摄影手账的设计语言) · [快速开始](#快速开始) · [架构](#架构一览) · [调研](#github-同类项目调研) · [限制](#已知限制)

</div>

---

## 看见，就记住

VisionLex 是一本会认照片的英语手账。它把一次学习压缩成三步：**留一张影 → 捉到一个词 → 收进手账**。

没有账号、课程目录或每日打卡压力。打开页面，上传眼前的照片，或者直接翻一张内置示例胶卷，就可以开始。

## 产品实景

以下画面均来自本地真实运行态，使用内置示例胶卷即可复现，不需要任何 API Key。

<p align="center">
  <img src="https://github.com/WildBlue58/VisionLex/releases/download/readme-demo-media/VisionLex-desktop.png" alt="VisionLex 桌面端界面：中央取景器、单词便笺，以及右侧学习步骤、统计与手账入口" width="100%" />
</p>

<p align="center"><sub>桌面端 1440 × 1000：左边是取景器与单词便笺，右边是三步学习路径、学习统计与手账入口。</sub></p>

<table>
  <tr>
    <td width="34%" valign="top" align="center">
      <img src="https://github.com/WildBlue58/VisionLex/releases/download/readme-demo-media/VisionLex-mobile.png" alt="VisionLex 移动端全页界面" width="100%" />
    </td>
    <td width="66%" valign="top">
      <h3>把桌面手账折成一条可读的学习路径</h3>
      <ul>
        <li><b>取景器先行</b>：上传框、对焦角标与摄影三分格只围绕照片出现。</li>
        <li><b>便笺紧跟画面</b>：英文词、例句、主动回忆和解释按学习顺序展开。</li>
        <li><b>移动端重排而非缩小</b>：统计、步骤、历史与生词本依次落入单列，320 px 仍可操作。</li>
        <li><b>暖纸、深海军蓝与相机黄</b>：分别承担阅读、专注和当前动作，不再使用蓝粉渐变。</li>
      </ul>
      <p>可以直接打开<a href="https://vision-lex.vercel.app/">在线体验</a>使用内置示例胶卷与本地手账，克隆到本地同样可以离线体验示例。公开仓库不内置在线密钥，真实识图与语音按部署环境按需配置，步骤见<a href="#接入识图与语音">快速开始</a>。</p>
    </td>
  </tr>
</table>

### 内置示例胶卷

<table>
  <tr>
    <td align="center" width="25%"><img src="./public/samples/coffee.webp" alt="正在将牛奶倒进咖啡杯" /></td>
    <td align="center" width="25%"><img src="./public/samples/lake.webp" alt="山谷松林与湖边木屋" /></td>
    <td align="center" width="25%"><img src="./public/samples/cat.webp" alt="窗边抬头望着的长毛橘猫" /></td>
    <td align="center" width="25%"><img src="./public/samples/bicycle.webp" alt="深色墙边的一辆自行车" /></td>
  </tr>
  <tr>
    <td align="center"><code>coffee</code> · 清晨的咖啡</td>
    <td align="center"><code>lake</code> · 山谷里的湖</td>
    <td align="center"><code>cat</code> · 窗边的橘猫</td>
    <td align="center"><code>bicycle</code> · 墙边的单车</td>
  </tr>
</table>

<p align="center"><sub>内置示例胶卷来自本地 WebP 图片与人工编写的入门例句，不调用在线识图服务。</sub></p>

## 30 秒演示

> **在线体验**：[https://vision-lex.vercel.app/](https://vision-lex.vercel.app/)  
> 可以直接体验内置示例胶卷、主动回忆、本地手账与 JSON 备份；无需安装，也无需 API Key。

1. **打开取景器**：直接访问 [在线体验](https://vision-lex.vercel.app/)，或本地运行后打开 `http://127.0.0.1:5179`，在“内置示例胶卷”里点选任意一张照片。
2. **先想再揭晓**：在单词便笺里点击“遮住例句，先试着自己说”，回忆后揭晓原句；这里不消耗任何网络额度。
3. **收进手账**：收藏这个词，再打开学习手账或生词本，观察今日新词、累计学习与收藏数同步变化。
4. **带走自己的记录**：导出 JSON 备份，刷新或换一个浏览器后再恢复，已学内容和收藏会一起回来。

示例便笺会明确标注“示例”，不会伪装成 AI 返回。真实识图需要先按下文配置 Moonshot 密钥，语音同样按需配置。

## 能做什么

| 能力 | 用户得到什么 |
| --- | --- |
| **取景器上传** | 点击、拖拽或更换照片；支持 JPG、JPEG、PNG、WebP、GIF，最大 10 MB。大图会先在浏览器压缩。 |
| **AI 单词便笺** | 配置 Moonshot 视觉服务后，返回一个 A1–A2 英文词、例句、画面描述、分句解释与两个回答示例。 |
| **语音朗读** | 配置语音服务后生成例句音频；播放与停止都有明确状态。没有语音配置时直接说明，不留一个无响应的喇叭。 |
| **主动回忆** | 每个词都可以先“遮住例句，试着自己说”，再揭晓原句。想得起来，再继续读解释。 |
| **学习手账** | 自动记录学过的内容，分别统计今日新词、累计学习与收藏生词。可从历史里重新打开任意一页。 |
| **可携带的数据** | 导出带版本的 JSON 备份，包含学习历史、生词与示例照片数据；在新浏览器里确认后即可恢复。 |
| **明确的状态** | 空手账、上传错误、服务缺失、识图取消、加载中与完成态都有对应界面。 |
| **人人可用的细节** | 原生按钮、文件输入、`dialog` 焦点管理与 Esc 关闭；键盘焦点环、读屏名称、减弱动态与 320 px 起的单列布局。 |

## 摄影手账的设计语言

不是把学习塞进仪表盘，而是让照片像贴在纸页上。

- **暖纸 `#F3EBDD`、深海军蓝 `#132D40`、相机黄 `#F4C84F`**：三块颜色分工，纸承担阅读，蓝承担专注，黄只给主动作与当前步骤。
- **中央取景器**：取景框、对焦角标与摄影三分格只出现在照片周围。空状态也像正在等待按下快门。
- **右侧学习手账**：把三步路径、真实统计、历史入口与生词本放在同一块深蓝笔记里。移动端折成单列，统计仍然一眼可读。
- **有性格的字体分工**：Fraunces 负责英文目标词与例句，Noto Serif SC 写中文大标题，Manrope 管界面，Caveat 只写一句 `take a closer look.`。所有字体自托管。
- **克制的动效**：取景角标只收拢一次，状态反馈控制在 150–220 ms；开启“减少动态效果”后停转并保留所有内容。

完整 token、组件状态、响应式规则、动效与反模式记录在 [`DESIGN.md`](./DESIGN.md)，产品边界见 [`PRODUCT.md`](./PRODUCT.md)。

## 从照片到记住

1. **留影** — 在取景器选择或拖入照片。服务尚未配置时，照片仍会留在取景器里，界面告诉你下一步要配置什么。
2. **捕捉** — 服务就绪后，AI 选一个最适合画面的入门词；你也可以随时取消这次识别。
3. **收进手账** — 先听、先回忆、再读解释，把想记住的词收藏。历史与生词本都保存在当前浏览器。

没有 API 密钥也能完整体验第 3 步：点选任一示例胶卷，生成一张明确标注“示例便笺”的真实学习记录。示例不会被伪装成 AI 返回。

## 快速开始

不想在本地运行，可以直接打开 [在线体验](https://vision-lex.vercel.app/)。

环境要求：Node.js 20 或更高版本，npm 10 或更高版本。

```bash
git clone https://github.com/WildBlue58/VisionLex.git
cd VisionLex
npm install
npm run dev
```

打开终端输出的本地地址，默认预览端口为 **5179**。只体验示例、布局与本地手账不需要任何环境变量。

### 接入识图与语音

在项目根目录创建 `.env.local`，按需填写。Vite 只会把以 `VITE_` 开头的变量注入前端。

```env
# 识图：Moonshot / Kimi
VITE_KIMI_API_KEY=sk-your-moonshot-key

# 语音：四项都配置后才会请求发音
VITE_AUDIO_ACCESS_TOKEN=your-access-token
VITE_AUDIO_APP_ID=your-app-id
VITE_AUDIO_CLUSTER_ID=your-cluster-id
VITE_AUDIO_VOICE_NAME=your-voice-name
```

修改 `.env.local` 后需要重启开发服务器。Moonshot 密钥可在 [Moonshot 控制台](https://platform.moonshot.cn/console/api-keys) 创建；语音配置来自[火山引擎语音服务](https://console.volcengine.com/speech/service)。

### 常用命令

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 启动 Vite 开发服务器，端口 5179，并代理 `/tts` 到火山引擎语音服务 |
| `npm run typecheck` | 用 `tsc --noEmit` 检查全部 TypeScript / TSX 源码 |
| `npm run build` | 先执行类型检查，再把生产资源输出到 `dist/` |
| `npm run preview` | 在 5179 端口本地预览生产构建 |

## 架构一览

```text
照片 / 示例胶卷
       │
       ├─ useImageUpload ── 验证、压缩、预览
       │        └─ useAIAnalysis ── Moonshot Vision ── 单词、例句、解释
       │                 └─ useAudio ── /tts 代理 ── 例句播放
       │
       └─ JournalRecord ── localStorage（通过 useSyncExternalStore 实时同步）
                              ├─ 学习手账与统计
                              ├─ 生词本
                              └─ JSON 导出 / 恢复
```

- **界面**：React 19 函数组件、原生 `<dialog>`、原生 `<input type="file">`，没有为视觉引入 UI 框架。
- **语言**：应用源码全部是 TypeScript / TSX；`npm run build` 把严格类型检查作为前置步骤。
- **状态**：`useLocalStorage` 用外部存储快照让首页统计、历史弹窗、生词本共享同一份响应式状态。
- **纯规则**：`src/lib/journal.ts` 管理学习步骤与统计，`src/lib/backup.ts` 校验备份，组件负责呈现。
- **样式**：语义 CSS 变量集中在 `src/styles/variables.css`，@font-face 与全局表面在 `src/index.css`。

```text
src/
├─ components/        Words, photos, ledger, dialogs and authored SVG icons
│  ├─ PictureCard/    取景器与上传状态
│  ├─ WordNote/       单词便笺、主动回忆、解释展开
│  ├─ HistoryPanel/   学习手账、备份导出恢复
│  ├─ WordCollection/ 收藏按钮、生词本弹窗
│  └─ Icons/          统一线性图标
├─ data/              内置示例便笺
├─ hooks/             上传、AI、语音、存储与原生对话框
├─ lib/               统计、备份、校验与 API 适配
├─ styles/            色彩、字体、重置与布局 token
├─ types.ts           学习记录、便笺与提示类型
├─ App.tsx            页面编排与状态推进
└─ main.tsx           应用入口
```

## 数据与隐私

- 学习历史与收藏分别保存在 `visionlex_learning_history`、`visionlex_word_collection`，不上传到自有服务器。浏览器本地存储空间有限，上传大图过多可能触发配额限制。
- 配置识图后，所选图片会直接发给 Moonshot API；配置语音后，例句文本会经 `/tts` 发给语音服务。没有配置时，内置示例完全留在本地。
- **导出备份**生成 `visionlex-journal-日期.json`，其中含历史、收藏与图片数据，请把它当作私人文件保管。**恢复备份**只接受本应用导出的版本 1 JSON；会先让你确认替换范围，非法文件不会改动现有数据。

## GitHub 同类项目调研

这轮改版阅读了 Earthworm、Word Atlas、WordPecker App、Read Frog、Echo Loop、Memex 与 Immich 的公开 README 和产品呈现，并把两个回报最高的模式直接做进了界面。

- 从 **Earthworm + Word Atlas** 的主动回忆得到启发，例句可以一键遮住，先回忆再揭晓。
- 从 **Word Atlas + Memex** 的本地数据可携带性得到启发，手账和生词本现在可以导出、校验并恢复。
- **Read Frog + WordPecker** 验证了语境优先和渐进披露，和现有的“照片为核心、解释按需展开”一致。
- 没有照搬它们的品牌、插画、题库、账号体系或收费功能。完整来源、观察与未采纳理由见 [`docs/GITHUB_RESEARCH.md`](./docs/GITHUB_RESEARCH.md)。

## 已知限制

- AI 识图依赖 Moonshot 的外部服务与用户自备密钥；密钥在客户端注入，只适合个人使用或可信环境。公开多用户部署应把密钥与调用迁到自己的服务端代理。
- 语音播放需要同时配置四项语音变量，并且只在 Vite 开发服务器上自带 `/tts` 代理。部署到其他平台时，需要为 `/tts` 配置等价反向代理，否则仍可使用识图与全部文字功能。
- 没有账号、跨设备同步、间隔复习算法或原生应用。记录与备份以当前浏览器和设备为边界。
- 四张示例图片用于演示学习方法，不等同于在线模型对用户新照片的识别结果。

## 致谢

- [Moonshot AI](https://platform.moonshot.cn/) 的视觉模型与 [火山引擎](https://console.volcengine.com/speech/service) 的语音能力。
- [Fraunces](https://fonts.google.com/specimen/Fraunces)、[Manrope](https://fonts.google.com/specimen/Manrope)、[Noto Serif SC](https://fonts.google.com/noto/specimen/Noto+Serif+SC) 与 [Caveat](https://fonts.google.com/specimen/Caveat) 字体。
- 示例照片来自 [Unsplash](https://unsplash.com/)，每张原始图片地址记录在 [`src/data/sampleJournal.ts`](./src/data/sampleJournal.ts)。

<div align="center">

**拍下眼前，记住一个词。**

</div>
