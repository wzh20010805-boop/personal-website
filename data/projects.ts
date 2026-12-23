import { studioRelease } from "./sprint-motion-studio";
import type { CategoryId } from "./categories";

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  visibility?: "private" | "public";
  typeLabel?: string;
  detailLabel?: string;
  coverCaption?: string;
  category: CategoryId;
  description: string;
  motivation?: string[];
  status: string;
  cover: { src: string; alt: string; width: number; height: number } | null;
  detailHref: string;
  standalone?: boolean;
  links: { href: string; label: string; download?: boolean }[];
  isPlaceholder: boolean;
  published: boolean;
  sourceVersion: string;
  requirements: string[];
  delivery: string;
  features: string[];
  cursorPreviewCaption?: string;
  cursorStates?: {
    id: string;
    title: string;
    description: string;
    viewBox: string;
  }[];
  steps: string[];
  notice: string;
}

export const projects: Project[] = [{
  id: "pixel-cursor",
  title: "像素光标 · Pixel Cursor",
  category: "tools",
  description: "为 Windows 换上蓝发女仆或白色小龙娘光标。每套主题都有 17 种状态，支持 32、48、64 像素，选好后可以先试用再应用。",
  motivation: [
    "最近，网上那条“吃白饭的蓝色大肥鱼”火了。它是与 DeepSeek 相关的非官方二创形象，我也非常喜欢。",
    "看到 GitHub 上已经有人把它做成桌宠，让它融入日常生活、学习和工作，陪伴我们，我也冒出了一个想法：能不能做一个大肥鱼的鼠标指针？",
    "抱着这个想法，我开始尝试，于是就有了现在这款修改鼠标指针的工具——像素光标 · Pixel Cursor。",
  ],
  status: "Windows 便携工具",
  detailLabel: "查看介绍与下载",
  coverCaption: "v0.2.0 · 双主题版",
  cover: {
    src: "/images/tools/pixel-cursor-overview.png",
    alt: "像素光标双主题界面，左侧可选蓝发女仆和白色小龙娘，中间展示白色小龙娘的 17 种光标状态",
    width: 1240,
    height: 826,
  },
  detailHref: "/tools/pixel-cursor/",
  links: [
    { href: "/downloads/PixelCursor-v0.2.0-win.zip", label: "下载 Windows 便携版", download: true },
    { href: "https://github.com/wzh20010805-boop/pointer-tool", label: "查看源码与说明" },
  ],
  isPlaceholder: false,
  published: true,
  sourceVersion: "v0.2.0",
  requirements: ["Windows 10 / 11", ".NET Framework 4.8"],
  delivery: "ZIP 便携包 · 约 714 KB，解压即用，无需管理员权限。",
  features: [
    "两套主题都包含 15 种静态光标和“等待”“后台运行”两种四帧动画。新版清理了光标边缘的杂色，保留了原来的点击位置。",
    "先预览，再决定：查看普通选择、文本选择、链接选择和后台运行等状态，点击状态卡片后，还能在右侧放大预览区看清光标的形状与细节。",
    "选择顺眼的尺寸：提供 32、48、64 像素三档大小，配合“尺寸预览”对比效果。选好主题和尺寸后，再点击“应用这个主题”。",
    "在程序里试一试：内置文字、链接和可拖动边缘的测试区域，可以体验选中文字、指向链接、调整边缘等日常操作时的光标效果。",
    "应用主题，也能恢复：手动应用后，会更改当前用户的 Windows 光标方案。需要换回时，可以选择“恢复原方案”，或“恢复 Windows 默认”；关闭程序不会自动恢复。",
  ],
  cursorPreviewCaption: "白色小龙娘主题的四种状态，截自新版软件界面。后台运行动画仅展示其中一帧。",
  cursorStates: [
    { id: "normal", title: "普通选择", description: "日常指向按钮、图标和其他可选择项目时使用。", viewBox: "294 193 54 54" },
    { id: "text", title: "文本选择", description: "在可编辑或可选中的文字区域，帮助定位文字。", viewBox: "424 193 54 54" },
    { id: "link", title: "链接选择", description: "指向可点击的链接时，提示这里可以打开。", viewBox: "554 193 54 54" },
    { id: "working", title: "后台运行", description: "程序在后台处理任务，仍可操作其他窗口。", viewBox: "424 561 54 54" },
  ],
  steps: [
    "点击上方的“下载 Windows 便携版”，完整解压 ZIP 文件，保留所有配套文件。",
    "双击 PixelCursor.exe，在左侧选择蓝发女仆或白色小龙娘。把鼠标移到状态卡片上试用，点击可放大查看。",
    "选择尺寸后点击“应用这个主题”。以后每次调整尺寸，都需要再次点击应用。",
  ],
  notice: "本工具会修改当前用户的 Windows 光标方案。关闭程序不会自动撤销已应用的主题，需要恢复时请使用恢复功能。当前展示版本未进行代码签名，Windows 可能提示未知发布者。不同系统版本、缩放设置及软件自身的光标行为可能影响效果；详细说明以仓库 README 和发布页为准。",
}, {
  id: "amazon-product-radar",
  title: "Amazon Product Radar",
  subtitle: "Amazon 选品机会雷达",
  visibility: "private",
  typeLabel: "AI SKILL",
  detailLabel: "查看项目详情",
  coverCaption: "真实历史报告 · 2026-09-14",
  category: "skills",
  description: "一个面向 Amazon 选品决策的机会发现 Skill，从真实商品与证据出发，对候选机会进行推荐理由、评分、风险和信息来源分析，帮助快速判断哪些产品值得进一步研究。",
  status: "PRIVATE PROJECT",
  cover: {
    src: "/images/skills/amazon-product-radar/report-overview.png",
    alt: "Amazon Product Radar 真实历史报告总览：2026 年 9 月 14 日的 JP 市场、2 个类目、4 个合格机会与 11 个校验候选",
    width: 1009,
    height: 505,
  },
  detailHref: "/skills/amazon-product-radar/",
  links: [],
  isPlaceholder: false,
  published: true,
  sourceVersion: "",
  requirements: [],
  delivery: "",
  features: [],
  steps: [],
  notice: "私人项目 · 源码暂不公开",
}, {
  id: "colony-roads",
  title: "Colony Roads · 微境节点战争",
  subtitle: "在像素群岛上，指挥一场据点战争。",
  typeLabel: "2D 即时策略",
  detailLabel: "查看开发进度",
  coverCaption: "真实引擎测试画面 · 2026-10-05",
  category: "games",
  description: "一款正在制作的像素风据点策略游戏。群岛地图、四类兵种与建筑攻防已接入，目前正在打磨群体移动、通道避让与战斗体验。",
  status: "开发进行中",
  cover: {
    src: "/images/games/colony-roads/battlefield.png",
    alt: "Colony Roads 真实测试画面：蓝方主城、兵营、塔与右下角群岛小地图",
    width: 1600,
    height: 900,
  },
  detailHref: "/games/colony-roads/",
  links: [],
  isPlaceholder: false,
  published: true,
  sourceVersion: "2026-10-08",
  requirements: [],
  delivery: "开发中，尚未提供公开下载。",
  features: [],
  steps: [],
  notice: "Windows 原生版已完成开发验证，微信小游戏与 Steam 发行仍在规划中。",
}, {
  id: "sprint-motion-studio",
  title: "Sprite Motion Studio",
  subtitle: "素材创意工坊",
  typeLabel: "动画素材工具",
  detailLabel: "查看工具介绍",
  coverCaption: "test 项目 · v1.0.7 实拍",
  category: "tools",
  description: "从视频完整抽帧，到抠图修正、地面对齐与审核导出。新版支持方向键逐帧查看与项目素材分类；Windows 便携版下载解压即可使用。",
  status: "v1.0.7 · 可下载",
  cover: {
    src: "/images/tools/sprint-motion-studio/v107-editor.png",
    alt: "素材创意工坊1.0.7实拍：test项目14帧动作、透明角色画布与逐帧时间轴",
    width: 1360,
    height: 900,
  },
  detailHref: "/tools/sprint-motion-studio/",
  links: [{ href: studioRelease.downloadUrl, label: "下载 Windows 便携版" }, { href: studioRelease.repoUrl, label: "查看源码与说明" }],
  isPlaceholder: false,
  published: true,
  sourceVersion: "v1.0.7 · 资料更新于2026-10-13",
  requirements: ["Windows 64 位", "解压到可写目录", "自动抠图模型需另行下载或离线导入"],
  delivery: "Windows 便携 ZIP，解压后双击 SpriteMotionStudio.exe 或 START.cmd，无需另装开发环境。",
  features: [],
  steps: [],
  notice: "模型未随包附带，自动抠图需另行准备；正式导出需完成遮罩与对齐审核，Cocos 实际播放仍待验证。",
}, {
  id: "personal-knowledge",
  title: "个人知识库",
  subtitle: "从资料，到自己的理解",
  visibility: "private",
  typeLabel: "知识管理 Agent",
  detailLabel: "查看项目与案例",
  coverCaption: "真实界面 · 演示资料与模拟模型输出",
  category: "agents",
  description: "把文档和学习笔记收进来，用摘要与标签整理，通过 DeepSeek API 带着问题找回证据。点击引用核对原文，再由自己确认观点，保留理解的来处。",
  status: "本地开发版",
  cover: {
    src: "/images/agents/personal-knowledge/source-citation.png",
    alt: "个人知识库真实界面演示：带证据的回答与右侧原文定位面板",
    width: 1600,
    height: 1100,
  },
  detailHref: "/agents/personal-knowledge/",
  links: [{ href: "https://github.com/wzh20010805-boop/personal-knowledge", label: "项目仓库（需访问权限）" }],
  isPlaceholder: false,
  published: true,
  sourceVersion: "dev · 2026-10-20",
  requirements: ["源码访问权限", "Python 与前端运行环境", "自己的模型与 API 配置"],
  delivery: "本地源码工作台，尚无公开安装包或在线问答服务。",
  features: [],
  steps: [],
  notice: "源码私有 · 本页公开展示项目与演示案例",
}, {
  id: "windbell-creek",
  title: "风铃溪 · 桥头来信",
  category: "learning",
  typeLabel: "Three.js / 交互场景",
  detailLabel: "进入风铃溪",
  coverCaption: "第四版 · 村庄俯瞰",
  description: "点一下红屋顶，从空中落到桥头。沿溪走到信箱旁，抬头看云，或切到薄暮，听听村庄的声音。推荐使用支持 WebGL 2 的桌面浏览器。",
  status: "在线体验",
  cover: {
    src: "/windbell-creek/cover.jpg",
    alt: "从空中俯瞰风铃溪的村落、田野与河道",
    width: 1920,
    height: 1080,
  },
  detailHref: "/windbell-creek/index.html",
  standalone: true,
  links: [],
  isPlaceholder: false,
  published: true,
  sourceVersion: "第四版",
  requirements: ["WebGL 2"],
  delivery: "浏览器内实时漫游。",
  features: [],
  steps: [],
  notice: "",
}, {
  id: "live2d-showcase",
  title: "和她互动一下 · Live2D 交互展示",
  subtitle: "看一段展示，也亲手导演角色的表演",
  typeLabel: "交互视频 / Live2D",
  detailLabel: "进入交互展示",
  coverCaption: "实时角色展示 · 可播放、可互动",
  category: "learning",
  description: "播放带配音的角色展示，随时接管动作、表情与服饰；试试不同瞳色和面部特写，再从暂停的位置继续观看。",
  status: "在线体验",
  cover: {
    src: "/images/learning/virtual-character/showcase.webp",
    alt: "蓝发 Live2D 角色的展示画面，进入页面可切换动作、表情与服饰",
    width: 1280,
    height: 720,
  },
  detailHref: "/live2d-showcase/index.html",
  standalone: true,
  links: [],
  isPlaceholder: false,
  published: true,
  sourceVersion: "2026-11-02",
  requirements: [],
  delivery: "浏览器内实时播放与互动。",
  features: [],
  steps: [],
  notice: "",
}, {
  id: "virtual-character-video",
  title: "从立绘到 Live2D：虚拟角色视频制作记",
  subtitle: "从序列帧，到 Live2D，再到一条完整的影片",
  typeLabel: "视频作品 / 制作复盘",
  detailLabel: "观看视频与制作过程",
  coverCaption: "Live2D 最新成片 · 2026-10-31",
  category: "learning",
  description: "三条成片，记录同一个角色的成长：从六动作序列帧口播，到可换装、可调表情的 Live2D。拆开讲清素材处理、参数绑定、动作时间轴、配音和视频导出。",
  status: "实践记录",
  cover: {
    src: "/images/learning/virtual-character/showcase.webp",
    alt: "蓝发虚拟角色 Live2D 展示片的真实画面",
    width: 1280,
    height: 720,
  },
  detailHref: "/learning/virtual-character-video/",
  links: [],
  isPlaceholder: false,
  published: true,
  sourceVersion: "2026-10-31",
  requirements: [],
  delivery: "三条可在线播放的视频与制作方法记录。",
  features: [],
  steps: [],
  notice: "",
}];

export function getPublishedProjectsByCategory(category: CategoryId) {
  return projects.filter((project) => project.category === category && project.published && !project.isPlaceholder);
}
