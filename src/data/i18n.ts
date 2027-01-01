import type { Locale } from './site';

export interface LicenseTerm {
  heading: string;
  body: string;
}

export interface LocaleDictionary {
  homeTitle: string;
  summary: string;
  heroLine1: string;
  heroLine2: string;
  navTools: string;
  navDocs: string;
  navPlay: string;
  navLicense: string;
  ctaExplore: string;
  ctaDocs: string;
  toolboxHeading: string;
  filters: [string, string, string, string];
  searchLabel: string;
  searchPlaceholder: string;
  searchEmpty: string;
  languageLabel: string;
  menuLabel: string;
  closeLabel: string;
  fileSelectLabel: string;
  copyLabel: string;
  copiedText: string;
  selectedText: string;
  readyText: string;
  runLabel: string;
  gettingStarted: string;
  docsIntro: string;
  workflowNotice: string;
  viewOnGithub: string;
  latestRelease: string;
  quickstartGuide: string;
  aiQuickstartTitle: string;
  aiQuickstartSub: string;
  copyPrompt: string;
  copiedPrompt: string;
  toolDocsHeading: string;
  aiRefTitle: string;
  aiRefDesc: string;
  aiRefBadge: string;
  docUpdated: string;
  docPrev: string;
  docNext: string;
  codeCopy: string;
  codeCopied: string;
  aiSingleFileShort: string;
  owlLabel: string;
  licenseIntro: string;
  licenseTerms: LicenseTerm[];
  licenseContactHeading: string;
  licenseContactIntro: string;
  moreDocsHeading: string;
  tocHeading: string;
  videoPlayLabel: string;
}

export const DICT: Record<Locale, LocaleDictionary> = {
  en: {
    homeTitle: 'Web scraping and JavaScript analysis tools',
    summary: 'A developer toolkit for web scraping, JavaScript analysis, and browser emulation.',
    heroLine1: 'See the web',
    heroLine2: 'through code.',
    navTools: 'Tools',
    navDocs: 'Docs',
    navPlay: 'Playground',
    navLicense: 'License',
    ctaExplore: 'Explore tools',
    ctaDocs: 'Read docs',
    toolboxHeading: 'The toolbox',
    filters: ['All tools', 'Browsers', 'JavaScript', 'Automation'],
    searchLabel: 'Search',
    searchPlaceholder: 'Search tools and docs',
    searchEmpty: 'No results found. Try another term.',
    languageLabel: 'Language',
    menuLabel: 'Menu',
    closeLabel: 'Close',
    fileSelectLabel: 'Choose a JavaScript example',
    copyLabel: 'Copy code',
    copiedText: 'Copied',
    selectedText: 'Selected',
    readyText: 'Ready to run',
    runLabel: 'Run code',
    gettingStarted: 'Getting started',
    docsIntro:
      'Pick a task to see a worked example. Lensku Browser (v0.2.1), Lensku Lab, Lensku AST, and Lensku Runtime are open source under Apache-2.0; Spider and Skills are in preparation.',
    workflowNotice: 'This example illustrates the planned workflow.',
    viewOnGithub: 'View repository on GitHub',
    latestRelease: 'Release v0.2.1',
    quickstartGuide: 'Quickstart guide',
    aiQuickstartTitle: 'Start with Your AI Agent (Recommended)',
    aiQuickstartSub:
      'Click Copy and paste into Claude Code, Codex, Cursor, or Antigravity — your agent will clone the repo, read AGENTS.md, set up the environment, and run verification automatically.',
    copyPrompt: 'Copy Prompt',
    copiedPrompt: 'Copied ✓',
    toolDocsHeading: 'Technical Documentation & AI Reference',
    aiRefTitle: 'AI-Readable Single-File Reference',
    aiRefDesc:
      'Zero-fluff plain-text specification (capability boundaries, decision matrix, all plugin options & --json schemas) built for LLM context windows.',
    aiRefBadge: 'LLMs · Raw .txt',
    docUpdated: 'Updated',
    docPrev: 'Previous',
    docNext: 'Next',
    codeCopy: 'Copy',
    codeCopied: 'Copied ✓',
    aiSingleFileShort: 'AI .txt Reference',
    owlLabel: 'Lensku pixel owl — click to interact',
    licenseIntro:
      'Lensku public repositories are open source under the Apache License 2.0. You are free to use, modify, and distribute the code for personal and commercial projects.',
    licenseTerms: [
      {
        heading: 'Apache License 2.0 (Open Source)',
        body: 'All published Lensku repositories (Browser, Lab, AST, Runtime, and this website) are licensed under the OSI-approved Apache License 2.0. Personal use, internal organizational use, commercial deployment, modification, and redistribution are all permitted at no cost, provided you keep the LICENSE, copyright notices, and NOTICE file intact.',
      },
      {
        heading: 'Trademarks and branding',
        body: 'Under Apache-2.0 Section 6, the license does not grant trademark rights in "Lensku", product names ("Lensku Browser", "Lensku Lab", "Lensku AST", "Lensku Runtime"), or the Lensku pixel owl logo. If you redistribute a modified version, please use your own name and branding so users do not confuse it with official Lensku releases.',
      },
      {
        heading: 'Third-party and upstream components',
        body: 'Chromium/Blink/V8 patches under patches/ remain under their respective upstream BSD-2-Clause / BSD-3-Clause licenses; dynamic libffmpeg.so in prebuilt Linux binaries remains under LGPL 2.1; third-party libraries (such as Babel) remain under their own licenses as documented in each repository’s THIRD_PARTY_NOTICES.md.',
      },
      {
        heading: 'Warranty disclaimer',
        body: 'Published software is provided "AS IS", without warranties or conditions of any kind. Review each repository’s SECURITY.md for runtime isolation guidance.',
      },
    ],
    licenseContactHeading: 'Commercial support & custom engineering',
    licenseContactIntro:
      'You do not need a paid license to use published Lensku repositories commercially. If your team needs priority support, custom builds, or consulting, feel free to reach out directly.',
    moreDocsHeading: 'Guides & tutorials',
    tocHeading: 'On this page',
    videoPlayLabel: 'Play video',
  },
  zh: {
    homeTitle: '网页采集与 JavaScript 分析工具集',
    summary: '用 Lensku 采集网页、分析 JavaScript，在本地模拟浏览器环境。',
    heroLine1: '用代码，',
    heroLine2: '读懂网页。',
    navTools: '工具',
    navDocs: '文档',
    navPlay: '在线示例',
    navLicense: '授权说明',
    ctaExplore: '探索工具',
    ctaDocs: '阅读文档',
    toolboxHeading: '工具箱',
    filters: ['全部工具', '浏览器', 'JavaScript', '自动化'],
    searchLabel: '搜索',
    searchPlaceholder: '搜索工具和文档',
    searchEmpty: '没有匹配结果，请换一个关键词。',
    languageLabel: '语言',
    menuLabel: '菜单',
    closeLabel: '关闭',
    fileSelectLabel: '选择 JavaScript 示例',
    copyLabel: '复制代码',
    copiedText: '已复制',
    selectedText: '已选中',
    readyText: '等待运行',
    runLabel: '运行代码',
    gettingStarted: '快速入门',
    docsIntro: '按任务选择工具或查阅实战指南。Lensku Browser（v0.2.1）、Lensku Lab、Lensku AST 与 Lensku Runtime 均已采用 Apache-2.0 协议开源，Spider 与 Skills 正在整理发布。',
    workflowNotice: '以上为使用场景示例。',
    viewOnGithub: '查看 GitHub 仓库',
    latestRelease: '查看 v0.2.1 发行版',
    quickstartGuide: '查看快速上手指南',
    aiQuickstartTitle: '用 AI Agent 一键上手（推荐）',
    aiQuickstartSub:
      '点击「一键复制」直接粘贴给 Claude Code / Codex / Cursor / Antigravity —— Agent 会从 git clone 开始，自动阅读 AGENTS.md、装好环境并完成本地验活。',
    copyPrompt: '一键复制',
    copiedPrompt: '已复制 ✓',
    toolDocsHeading: '深度技术文档与 AI 参考手册',
    aiRefTitle: 'AI 专用高密度单文件手册',
    aiRefDesc:
      '零修饰纯文本技术字典（能力边界、混淆→插件决策表、全量插件参数与 --json 返回结构），可直接喂给 AI Agent 上下文。',
    aiRefBadge: 'AI 专用 · 纯文本',
    docUpdated: '更新于',
    docPrev: '上一篇',
    docNext: '下一篇',
    codeCopy: '复制',
    codeCopied: '已复制 ✓',
    aiSingleFileShort: 'AI 纯文本手册',
    owlLabel: 'Lensku 像素猫头鹰 — 点击互动',
    licenseIntro:
      'Lensku 全系列公开仓库均采用 OSI 认证的 Apache License 2.0 开源协议，个人与商业项目均可免费使用、修改与分发。',
    licenseTerms: [
      {
        heading: 'Apache License 2.0 开源许可',
        body: '所有已公开的 Lensku 仓库（Browser、Lab、AST、Runtime 及本官网）均遵循 Apache License 2.0。个人学习、企业内部研发、商业生产部署、二次修改与再分发均完全免费，只需按协议保留 LICENSE、版权声明与 NOTICE 文件即可。',
      },
      {
        heading: '商标与品牌边界',
        body: '依据 Apache-2.0 第 6 条，代码开源不授予 "Lensku" 品牌名、系列产品名（Lensku Browser / Lab / AST / Runtime）以及像素猫头鹰图标的商标使用权。如对外发布修改版，请使用独立名称与标识，避免与官方版本混淆。',
      },
      {
        heading: '上游与第三方组件',
        body: 'patches/ 目录下修改上游 Chromium / Blink / V8 的补丁文件沿用原上游 BSD-2-Clause / BSD-3-Clause 许可；Linux 预编译包中动态链接的 libffmpeg.so 沿用 LGPL 2.1；其他第三方依赖（如 Babel）沿用各自开源协议，详见各仓库的 THIRD_PARTY_NOTICES.md。',
      },
      {
        heading: '免责声明',
        body: '开源软件按「现状（AS IS）」提供，不附带任何明示或默示担保。在生产环境或分析不可信脚本时，请务必阅读对应仓库的 SECURITY.md。',
      },
    ],
    licenseContactHeading: '商业支持与定制合作',
    licenseContactIntro:
      '商用已公开仓库无需单独购买授权。如果您的团队需要商业技术支持、定制构建或深度工程合作，欢迎直接邮件联系。',
    moreDocsHeading: '技术文档与视频讲解',
    tocHeading: '本页目录',
    videoPlayLabel: '播放视频',
  },
  ja: {
    homeTitle: 'Web スクレイピングと JavaScript 解析ツール',
    summary: 'Web スクレイピング、JavaScript の解析、ブラウザ環境の再現に使える開発ツール集です。',
    heroLine1: 'コードで読み解く',
    heroLine2: 'ウェブの仕組み。',
    navTools: 'ツール',
    navDocs: 'ドキュメント',
    navPlay: 'プレイグラウンド',
    navLicense: 'ライセンス',
    ctaExplore: 'ツールを見る',
    ctaDocs: 'ドキュメント',
    toolboxHeading: 'ツール一覧',
    filters: ['すべて', 'ブラウザ', 'JavaScript', '自動化'],
    searchLabel: '検索',
    searchPlaceholder: 'ツールやドキュメントを検索',
    searchEmpty: '該当する項目がありません。別のキーワードをお試しください。',
    languageLabel: '言語',
    menuLabel: 'メニュー',
    closeLabel: '閉じる',
    fileSelectLabel: 'JavaScript の例を選択',
    copyLabel: 'コードをコピー',
    copiedText: 'コピー済み',
    selectedText: '選択済み',
    readyText: '実行できます',
    runLabel: '実行',
    gettingStarted: 'はじめに',
    docsIntro:
      '目的に合ったツールやガイドをご覧ください。Lensku Browser（v0.2.1）・Lensku Lab・Lensku AST・Lensku Runtime は Apache-2.0 オープンソースとして公開中、Spider と Skills は順次公開準備中です。',
    workflowNotice: '上記は利用方法の一例です。',
    viewOnGithub: 'GitHub リポジトリを見る',
    latestRelease: 'リリース v0.2.1',
    quickstartGuide: 'クイックスタートを見る',
    aiQuickstartTitle: 'AI エージェントで始める（推奨）',
    aiQuickstartSub:
      'コピーして Claude Code / Codex / Cursor / Antigravity に貼り付けるだけで、git clone から AGENTS.md の読み込み・環境構築・検証まで自動実行します。',
    copyPrompt: 'プロンプトをコピー',
    copiedPrompt: 'コピーしました ✓',
    toolDocsHeading: '技術ドキュメント・AI リファレンス',
    aiRefTitle: 'AI エージェント向け単一テキスト仕様',
    aiRefDesc:
      '機能境界・決定テーブル・全オプション・--json スキーマを凝縮した LLM 向けプレーンテキスト仕様書です。',
    aiRefBadge: 'AI 向け · .txt',
    docUpdated: '更新日',
    docPrev: '前のページ',
    docNext: '次のページ',
    codeCopy: 'コピー',
    codeCopied: '完了 ✓',
    aiSingleFileShort: 'AI テキスト仕様',
    owlLabel: 'Lensku ピクセルフクロウ — クリックして遊ぶ',
    licenseIntro:
      'Lensku の公開リポジトリは OSI 承認の Apache License 2.0 によるオープンソースソフトウェアです。個人・商用を問わず無料で利用・改変・再配布できます。',
    licenseTerms: [
      {
        heading: 'Apache License 2.0（オープンソース）',
        body: '公開済みの Lensku 各リポジトリ（Browser・Lab・AST・Runtime および本サイト）は Apache License 2.0 で提供されます。個人利用、企業内の開発・本番利用、商用サービス、改変・再配布がいずれも無料です（LICENSE・著作権表示・NOTICE の保持が必要です）。',
      },
      {
        heading: '商標およびブランド',
        body: 'Apache-2.0 第 6 条に基づき、"Lensku" および各製品名・ピクセルフクロウロゴの商標権は付与されません。改変版を再配布する場合は公式版と混同しない独自の名称をご利用ください。',
      },
      {
        heading: 'サードパーティおよびアップストリームコンポーネント',
        body: 'patches/ 配下の Chromium / Blink / V8 パッチは元の BSD-2-Clause / BSD-3-Clause ライセンスに、Linux ビルド済みバイナリ同梱の動的 libffmpeg.so は LGPL 2.1 に、その他依存ライブラリは各リポジトリの THIRD_PARTY_NOTICES.md に記載されたライセンスに従います。',
      },
      {
        heading: '免責事項',
        body: 'ソフトウェアは現状有姿（AS IS）で提供され、いかなる保証もありません。実行時の分離要件は各リポジトリの SECURITY.md をご確認ください。',
      },
    ],
    licenseContactHeading: '商用サポート・カスタム開発のお問い合わせ',
    licenseContactIntro:
      '公開リポジトリの商用利用に有償ライセンスは不要です。チーム向けの優先サポートやカスタムビルド・技術相談をご希望の場合はメールでお問い合わせください。',
    moreDocsHeading: 'ガイドと動画解説',
    tocHeading: '目次',
    videoPlayLabel: '動画を再生',
  },
};
