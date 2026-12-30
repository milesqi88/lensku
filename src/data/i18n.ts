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
      'Pick a task to see a worked example. Wave 1 releases of Lensku Browser, Lensku Lab, Lensku AST, and Lensku Runtime are now available as source-available repositories; Spider and Skills are in preparation.',
    workflowNotice: 'This example illustrates the planned workflow.',
    viewOnGithub: 'View repository on GitHub',
    latestRelease: 'Release v0.1.0',
    quickstartGuide: 'Wave 1 Quickstart guide',
    owlLabel: 'Lensku pixel owl — click to interact',
    licenseIntro:
      'Lensku is preparing a source-available release. These proposed terms cover original Lensku code. Check the license included with each release for the exact terms.',
    licenseTerms: [
      {
        heading: 'Personal use',
        body: 'You may read, build, run and modify published code for personal study, research and non-commercial projects at no cost.',
      },
      {
        heading: 'Organizations and commercial work',
        body: 'Organizations need separate permission for internal development, testing and production. Freelance work, paid services and other commercial use also require permission.',
      },
      {
        heading: 'Redistribution',
        body: 'Releasing a modified version as a standalone product requires permission, including free releases and products with a different name. Platform source forks (such as GitHub Fork) for personal non-commercial study or upstream pull requests are permitted as long as the license remains intact and the fork is not distributed as a standalone product.',
      },
      {
        heading: 'Third-party components',
        body: 'Chromium and other third-party components remain subject to their own licenses.',
      },
    ],
    licenseContactHeading: 'Commercial & organizational licensing',
    licenseContactIntro:
      'For organizational use, commercial work, or standalone redistribution permission, contact us directly. Standard pricing is not published in advance; terms are arranged individually.',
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
    docsIntro: '按任务选择工具或查阅实战指南。Lensku Browser、Lensku Lab、Lensku AST 与 Lensku Runtime 的 Wave 1 均已以源码可见方式公开，Spider 与 Skills 正在整理发布。',
    workflowNotice: '以上为使用场景示例。',
    viewOnGithub: '查看 GitHub 仓库',
    latestRelease: '查看 v0.1.0 发行版',
    quickstartGuide: '查看 Wave 1 构建与验收指南',
    owlLabel: 'Lensku 像素猫头鹰 — 点击互动',
    licenseIntro:
      'Lensku 计划以源码可见的方式发布。以下是自研代码的拟定使用范围，具体条款以各版本附带的许可文件为准。',
    licenseTerms: [
      {
        heading: '个人非商业使用',
        body: '个人学习、研究、实验及非商业兴趣项目可免费阅读、编译、运行和修改已公开代码。',
      },
      {
        heading: '组织及商业用途',
        body: '公司或其他组织的内部研发、测试与生产使用，以及个人接单、付费服务等商业用途，均需另行授权。',
      },
      {
        heading: '修改版的独立发行',
        body: '将修改版作为独立产品发布需要另行授权，包括免费发布和更换品牌。仅通过 GitHub 等代码托管平台标准 Fork 功能用于个人非商业学习或提交 Pull Request 的源码 Fork 允许保留，但不得对外发行或包装成独立产品。',
      },
      {
        heading: '第三方组件',
        body: 'Chromium 和其他第三方组件沿用各自适用的许可。',
      },
    ],
    licenseContactHeading: '组织与商业授权联系',
    licenseContactIntro:
      '如需组织内部使用、商业用途或独立发行授权，请直接邮件联系沟通。暂不公布统一标准报价，授权范围与条款按实际需求单独确认。',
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
      '目的に合ったツールやガイドをご覧ください。Lensku Browser・Lensku Lab・Lensku AST・Lensku Runtime の Wave 1 は Source Available として公開中、Spider と Skills は順次公開準備中です。',
    workflowNotice: '上記は利用方法の一例です。',
    viewOnGithub: 'GitHub リポジトリを見る',
    latestRelease: 'リリース v0.1.0',
    quickstartGuide: 'Wave 1 クイックスタートを見る',
    owlLabel: 'Lensku ピクセルフクロウ — クリックして遊ぶ',
    licenseIntro:
      'Lensku はソースコードの公開を準備しています。以下は独自コードに適用する予定の条件です。正式な内容は各リリースに同梱するライセンスをご確認ください。',
    licenseTerms: [
      {
        heading: '個人での利用',
        body: '個人の学習、研究、実験、非営利の趣味のプロジェクトでは、公開されたコードを無料で閲覧、ビルド、実行、変更できます。',
      },
      {
        heading: '組織利用と商用利用',
        body: '企業や団体での社内開発、テスト、本番利用には別途許可が必要です。受託開発、有料サービスなどの商用利用も同様です。',
      },
      {
        heading: '改変版の配布',
        body: '改変版を独立した製品として公開するには、無料配布や別名での公開も含めて許可が必要です。GitHub の標準的な Fork 機能による個人の非営利学習やプルリクエスト作成は、ライセンス表示を保持し独立製品として配布しない限り許可されます。',
      },
      {
        heading: 'サードパーティ製コンポーネント',
        body: 'Chromium などのサードパーティ製コンポーネントには、それぞれのライセンスが適用されます。',
      },
    ],
    licenseContactHeading: '組織・商用ライセンスのお問い合わせ',
    licenseContactIntro:
      '組織での利用、商用利用、または改変版の独立配布については、事前にメールでお問い合わせください。一律の定価は設けず、用途に応じて個別に条件をご案内します。',
    moreDocsHeading: 'ガイドと動画解説',
    tocHeading: '目次',
    videoPlayLabel: '動画を再生',
  },
};
