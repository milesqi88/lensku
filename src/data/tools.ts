import type { Locale } from './site';

export type ToolId = 'browser' | 'lab' | 'ast' | 'runtime' | 'spider' | 'skills';

export type ToolGroup = 1 | 2 | 3;

export interface ToolLocalizedCopy {
  sub: string;
  desc: string;
  detail: string;
  head: string;
  steps: string[];
  state: string;
}

export interface ToolItem {
  id: ToolId;
  name: string;
  group: ToolGroup;
  tag: string;
  keywords: string;
  category: string;
  showStateOnCard: boolean;
  published?: boolean;
  repoUrl?: string;
  releaseUrl?: string;
  quickstartSlug?: string;
  versionLabel?: string;
  operatingSystem?: string;
  copy: Record<Locale, ToolLocalizedCopy>;
}

export const TOOLS: readonly ToolItem[] = [
  {
    id: 'browser',
    name: 'Lensku Browser',
    group: 1,
    tag: 'Chromium',
    keywords: '指纹浏览器 Fingerprint browser ブラウザプロファイル Chromium 149 Profile Wave 1 Source Available',
    category: 'BrowserApplication',
    showStateOnCard: true,
    published: true,
    repoUrl: 'https://github.com/milesqi88/lensku-browser',
    releaseUrl: 'https://github.com/milesqi88/lensku-browser/releases/tag/v0.1.0',
    quickstartSlug: 'docs/browser-wave1-quickstart',
    versionLabel: 'v0.1.0 (Wave 1 · Chromium 149.0.7827.200)',
    operatingSystem: 'Linux (x64, self-build)',
    copy: {
      en: {
        sub: 'Fingerprint browser · v0.1.0 (Wave 1)',
        desc: 'Source-level Chromium 149 patch set and lease-enforced Profile Manager for isolated browser fingerprints.',
        detail:
          'Release v0.1.0 (Wave 1) publishes 12 pure-BSD Chromium 149.0.7827.200 kernel patches (OS/UA-CH, Canvas three-path noise, WebGL vendor/readPixels, Audio time/frequency noise, WebRTC fail-closed, headless geometry) together with the full-lifecycle Python Profile Manager (including profile update and host locale isolation), local HTTPS/JA3-JA4 detection lab (88/88 zero-fail/zero-warn verified), and a zero-network local verification suite (19/19 PASS) for Linux x64 self-builds.',
        head: 'Build and run the 3-minute local verification',
        steps: [
          'Clone milesqi88/lensku-browser (or download Release v0.1.0) and fetch pinned Chromium 149.0.7827.200 via scripts/pull-chromium.sh.',
          'Apply the 12 pure-BSD patches with scripts/apply-patches.sh and build with free-codec defaults via scripts/build.sh.',
          'Run uv run python3 examples/local-verify/run_demo.py (19/19 checks) or launch tools/lab-server.py to verify 88/88 zero-fail/zero-warn isolation, restart determinism, and HTTP/JS/Canvas consistency locally.',
        ],
        state: 'v0.1.0 released · Source Available (Linux x64 self-build)',
      },
      zh: {
        sub: '指纹浏览器 · v0.1.0（Wave 1 已发布）',
        desc: '基于 Chromium 149 的源码级指纹补丁集与独立 Profile 管理器，实现内核级一致的隔离浏览环境。',
        detail:
          'v0.1.0（Wave 1 正式版）已以源码可见方式公开 12 个纯 BSD 内核补丁（覆盖 CPU 核心、OS/UA-CH、Canvas 三路径不可剥离噪声、WebGL 显卡与 readPixels、Audio 时频域噪声、WebRTC fail-closed、Headless 窗口几何），配套全生命周期 Python Profile 管理器（含 update 子命令与宿主机语言环境隔离）、本地 HTTPS/TLS 检测实验室（实测 88/88 零失败零警告）与 3 分钟零外网本地验收套件（19/19 PASS，Linux x64 自编译）。',
        head: '编译并运行 3 分钟本地验收示例',
        steps: [
          '克隆 milesqi88/lensku-browser（或检出 v0.1.0 Release）并执行 scripts/pull-chromium.sh 拉取锁定版本 Chromium 149.0.7827.200。',
          '执行 scripts/apply-patches.sh 依次应用 12 个纯 BSD 补丁，使用 scripts/build.sh 按默认自由编解码器配置编译。',
          '运行 uv run python3 examples/local-verify/run_demo.py（19/19 断言）或启动 tools/lab-server.py 打开本地检测页，验证 88/88 零失败零警告的双 Profile 隔离性、重启确定性与 HTTP/JS/Canvas 一致性。',
        ],
        state: 'v0.1.0 已发布 · 源码可见（Linux x64 自编译）',
      },
      ja: {
        sub: 'フィンガープリントブラウザ · v0.1.0（Wave 1 公開中）',
        desc: 'Chromium 149 向けソースレベルパッチとプロファイル管理ツールで、環境ごとに一貫した分離プロファイルを構成できます。',
        detail:
          'v0.1.0（Wave 1 正式リリース）では 12 個の純粋 BSD パッチ（OS/UA-CH、Canvas 3経路ノイズ、WebGL、Audio、WebRTC fail-closed、Headless ウィンドウ寸法）に加え、update サブコマンドとホスト locale 分離を備えた Python 製 Profile Manager、ローカル HTTPS/TLS 検出ラボ（実測 88/88 fails=0 warns=0）、外部ネットワーク不要のローカル検証スイート（19/19 PASS）を Linux x64 セルフビルド向けに公開しています。',
        head: 'ビルドして 3 分ローカル検証を実行する',
        steps: [
          'milesqi88/lensku-browser（または Release v0.1.0）を取得し、scripts/pull-chromium.sh で Chromium 149.0.7827.200 を取得します。',
          'scripts/apply-patches.sh で 12 個の純粋 BSD パッチを適用し、scripts/build.sh（フリーコーデック標準）でビルドします。',
          'uv run python3 examples/local-verify/run_demo.py（19/19 アサーション）または tools/lab-server.py を実行し、ローカル環境で 88/88 ゼロエラーのプロファイル分離性・再起動一貫性・HTTP/JS/Canvas 整合性を検証します。',
        ],
        state: 'v0.1.0 公開中 · Source Available（Linux x64 セルフビルド）',
      },
    },
  },
  {
    id: 'lab',
    name: 'Lensku Lab',
    group: 1,
    tag: 'Web APIs',
    keywords: 'JS 观测浏览器 JS observation browser JavaScript の動作観察 Chromium 149 Web API Telemetry Deterministic Replay Wave 1',
    category: 'DeveloperApplication',
    showStateOnCard: true,
    published: true,
    repoUrl: 'https://github.com/milesqi88/lensku-lab',
    quickstartSlug: 'docs/lab-wave1-quickstart',
    versionLabel: 'Wave 1 (Chromium 149.0.7827.200)',
    operatingSystem: 'Linux (x64, self-build)',
    copy: {
      en: {
        sub: 'JS observation browser · Wave 1',
        desc: 'Engine-level Chromium 149 Web API observability, JSONL telemetry, and deterministic replay without JS prototype hooks.',
        detail:
          'Wave 1 publishes 8 pure-BSD Chromium 149.0.7827.200 patches (zero LGPL, zero dependency on fingerprint patches) exposing 16 --lensku-* switches for WebIDL access, network/storage, script/Wasm dumps, SubtleCrypto/IPC/readback, and frozen-clock/seeded-PRNG replay, paired with a zero-dependency Python stdlib CLI and 3-minute local verification suite.',
        head: 'Build and run the 3-minute local observation demo',
        steps: [
          'Clone milesqi88/lensku-lab, fetch vanilla Chromium 149.0.7827.200 via scripts/pull-chromium.sh, and apply the 8 pure-BSD patches with scripts/apply-patches.sh.',
          'Compile with free-codec defaults via scripts/build.sh and verify switches with tools/check-build.sh.',
          'Run python3 examples/local-observe/run_demo.py to verify 33 assertions across 10+ JSONL event categories and identical deterministic replay offline.',
        ],
        state: 'Wave 1 available · Source Available (Linux x64 self-build)',
      },
      zh: {
        sub: 'JS 观测浏览器 · Wave 1 已发布',
        desc: '基于纯净 Chromium 149 的引擎级无痕观测与确定性重放补丁集，零 JS 层原型污染记录 Web API 遥测。',
        detail:
          'Wave 1 已以源码可见方式公开 8 个纯 BSD 引擎补丁（零 LGPL、零依赖指纹补丁），提供 16 个 --lensku-* 开关覆盖 WebIDL 访问、Fetch/WebSocket/Storage、脚本与 Wasm 落盘、SubtleCrypto/IPC/像素读回以及时钟与随机数确定性重放，配套 100% Python 标准库 CLI 与 3 分钟零外网本地验收套件。',
        head: '编译并运行 3 分钟本地观测验收示例',
        steps: [
          '克隆 milesqi88/lensku-lab，运行 scripts/pull-chromium.sh 拉取纯净 Chromium 149.0.7827.200，并执行 scripts/apply-patches.sh 应用 8 个纯 BSD 补丁。',
          '使用 scripts/build.sh 按默认自由编解码器配置编译，并通过 tools/check-build.sh 验证观测开关生效。',
          '运行 python3 examples/local-observe/run_demo.py，离线验证 33 项断言（10+ 类 JSONL 观测事件与双次确定性重放逐位一致）。',
        ],
        state: 'Wave 1 已发布 · 源码可见（Linux x64 自编译）',
      },
      ja: {
        sub: 'JavaScript 動作観察ブラウザ · Wave 1 公開中',
        desc: 'JS プロトタイプ汚染なしで Web API 呼び出しと決定論的リプレイを JSONL 記録する Chromium 149 向けエンジン層パッチ集です。',
        detail:
          'Wave 1 では純粋 BSD の 8 パッチ（LGPL 0件・指紋パッチ非依存）と 16 個の --lensku-* スイッチを公開し、WebIDL アクセス、Fetch/WebSocket/Storage、スクリプト・Wasm ダンプ、SubtleCrypto/IPC/読戻し、時計・乱数固定リプレイを、標準ライブラリのみの Python CLI と 3 分ローカル検証デモで試せます。',
        head: 'ビルドして 3 分ローカル観察デモを実行する',
        steps: [
          'milesqi88/lensku-lab をクローンし、scripts/pull-chromium.sh で Chromium 149.0.7827.200 を取得後、scripts/apply-patches.sh で 8 個の純粋 BSD パッチを適用します。',
          'scripts/build.sh（フリーコーデック標準）でビルドし、tools/check-build.sh でスイッチ動作を確認します。',
          'python3 examples/local-observe/run_demo.py を実行し、オフラインで 33 項目の自動検証（JSONL イベント記録と決定論的リプレイ一致）を確認します。',
        ],
        state: 'Wave 1 公開中 · Source Available（Linux x64 セルフビルド）',
      },
    },
  },
  {
    id: 'ast',
    name: 'Lensku AST',
    group: 2,
    tag: 'JavaScript',
    keywords: 'JS 代码分析 JavaScript analysis 構文解析 JavaScript · AST deobfuscation',
    category: 'DeveloperApplication',
    showStateOnCard: false,
    copy: {
      en: {
        sub: 'JavaScript analysis',
        desc: 'Use abstract syntax trees to simplify expressions and recover readable JavaScript.',
        detail:
          'An abstract syntax tree represents source as typed nodes. Find expressions by structure in your own bundled scripts, then compare code and test results before and after a transformation.',
        head: 'Understand constant folding',
        steps: [
          'Start with an expression made of numeric literals, such as 2 + 3.',
          'Identify the binary expression, its operator and both literals.',
          'Replace it with 5 and run the original tests to check the output.',
        ],
        state: 'Preparing for release',
      },
      zh: {
        sub: 'JS 代码分析',
        desc: '通过抽象语法树分析 JavaScript，简化混淆表达式，还原代码结构。',
        detail:
          '抽象语法树把源代码拆成有类型的节点。处理自己维护的打包脚本时，可以按语法结构定位表达式，对照变换前后的代码与测试结果。',
        head: '理解常量折叠',
        steps: [
          '从自有代码中选择一个只包含数字字面量的表达式，例如 2 + 3。',
          '识别二元表达式、运算符和左右两侧的字面量。',
          '将表达式替换为数值 5，运行原有测试确认输出一致。',
        ],
        state: '准备发布',
      },
      ja: {
        sub: '構文解析',
        desc: '抽象構文木を使って難読化された JavaScript の式を簡略化し、コードの構造を読み解きます。',
        detail:
          '抽象構文木では、コードを種類ごとのノードとして扱います。自分で管理するスクリプトの式を見つけ、変換前後のコードとテスト結果を比較できます。',
        head: '定数畳み込みを試す',
        steps: [
          '2 + 3 のように数値リテラルだけの式を選びます。',
          '二項式の演算子と左右のリテラルを特定します。',
          '式を 5 に置き換え、テストの結果が同じになることを確認します。',
        ],
        state: '公開準備中',
      },
    },
  },
  {
    id: 'runtime',
    name: 'Lensku Runtime',
    group: 2,
    tag: 'Node.js',
    keywords: '本地虚拟环境 Local runtime ローカル実行環境 Loki · Node.js LokiVM',
    category: 'DeveloperApplication',
    showStateOnCard: false,
    copy: {
      en: {
        sub: 'Local runtime',
        desc: 'Reproduce browser APIs in Node.js with Loki and compare script behavior locally.',
        detail:
          'Built on Loki, Runtime provides a controlled set of browser interfaces for JavaScript. It helps isolate dependencies without a full page rendering engine.',
        head: 'Compare two environments',
        steps: [
          'Choose your own date formatter and note which locale it uses.',
          'Compare language and time zone settings in the browser and local runtime.',
          'Run both with the same fixed date and compare the results.',
        ],
        state: 'Preparing for release',
      },
      zh: {
        sub: '本地虚拟环境',
        desc: '通过 Loki 在 Node.js 中模拟浏览器环境，复现和测试脚本行为。',
        detail:
          'Runtime 基于 Loki，为本地 JavaScript 提供可控的浏览器接口。它适合检查一段代码依赖的环境，不包含完整的页面渲染引擎。',
        head: '对比两个运行环境',
        steps: [
          '选择一段自写的日期格式化代码，记下它依赖的语言设置。',
          '对照浏览器和本地环境中的语言与时区。',
          '用同一个固定日期运行两次，记录输出差异。',
        ],
        state: '准备发布',
      },
      ja: {
        sub: 'ローカル実行環境',
        desc: 'Loki を使って Node.js 上でブラウザ API を再現し、スクリプトの挙動を比較します。',
        detail:
          'Runtime は Loki をベースに、ブラウザの機能を選んでローカルに再現します。完全なレンダリングエンジンを使わずにコードの依存関係を調べられます。',
        head: '実行環境を比較する',
        steps: [
          '日付の表示処理を選び、参照する言語設定を確認します。',
          'ブラウザとローカル環境の言語とタイムゾーンを比較します。',
          '同じ日付を両方の環境で表示して違いを記録します。',
        ],
        state: '公開準備中',
      },
    },
  },
  {
    id: 'spider',
    name: 'Lensku Spider',
    group: 3,
    tag: 'Crawler',
    keywords: '爬虫框架 Crawling framework クローラー Framework',
    category: 'DeveloperApplication',
    showStateOnCard: true,
    copy: {
      en: {
        sub: 'Crawling framework',
        desc: 'Organize page requests, parsing and structured output in a single workflow.',
        detail:
          'Spider aims to separate fetching from parsing so you can test with saved pages. Its interface is still being designed.',
        head: 'Define the output before parsing',
        steps: [
          'Save a page you own as an HTML fixture.',
          'Define the fields, their types and how missing data is handled.',
          'Compare output with expectations, including missing titles and dates.',
        ],
        state: 'In development',
      },
      zh: {
        sub: '爬虫框架',
        desc: '将页面请求、内容解析和结构化输出组织成可复用的采集流程。',
        detail:
          'Spider 的目标是把数据获取与页面解析分开，方便使用保存的页面样本独立验证解析逻辑。当前介绍的是设计方向，接口尚未定稿。',
        head: '先定义输出，再写解析规则',
        steps: [
          '准备一个自有 HTML 页面作为固定样本。',
          '列出希望收集的字段、类型和缺失值规则。',
          '用样本验证输出，单独检查缺失标题或日期时的行为。',
        ],
        state: '开发中',
      },
      ja: {
        sub: 'クローラー',
        desc: 'リクエスト、ページ解析、構造化データの出力を、再利用できる処理にまとめるためのフレームワークです。',
        detail:
          'Spider はデータの取得と解析を分けて、保存したページで解析処理をテストできるように設計しています。インターフェースは開発中です。',
        head: '出力形式を先に決める',
        steps: [
          '自分の HTML ページをテスト用に保存します。',
          '取得する項目と型、欠損値の扱いを決めます。',
          'タイトルや日付が欠けている場合も含め、出力を確認します。',
        ],
        state: '開発中',
      },
    },
  },
  {
    id: 'skills',
    name: 'Skills & Tools',
    group: 3,
    tag: 'Utilities',
    keywords: '技能与实用工具 Skills and utilities スキルと小さなツール AI Skills · Utilities',
    category: 'DeveloperApplication',
    showStateOnCard: true,
    copy: {
      en: {
        sub: 'Skills and utilities',
        desc: 'Reusable agent skills, small scripts and utilities for recurring development tasks.',
        detail:
          'We are organizing small utilities and skill guides for recurring work. Each entry will describe its input, expected output and limits.',
        head: 'Outline a data validation skill',
        steps: [
          'Use synthetic records and list the required fields.',
          'Define the checks, such as missing values or duplicates.',
          'Compare valid and invalid samples and review the flagged rows.',
        ],
        state: 'In preparation',
      },
      zh: {
        sub: '技能与实用工具',
        desc: '把重复的开发步骤整理成可复用的 AI 技能、脚本和小工具。',
        detail:
          '这里收录日常采集开发中的小工具和技能说明。每项工具会说明输入、预期结果和使用限制，方便按任务选用。',
        head: '整理一项数据检查技能',
        steps: [
          '用合成数据举例，列出必须出现的字段。',
          '指定检查范围，例如缺失值与重复记录。',
          '准备正常和异常两组样本，验证结果是否标出了对应记录。',
        ],
        state: '整理中',
      },
      ja: {
        sub: 'スキルと小さなツール',
        desc: '繰り返し行う開発作業に使える AI エージェント向けスキルやスクリプトをまとめています。',
        detail:
          '日常の作業で使うツールとスキルを整理しています。各項目に入力、期待される出力、利用上の制限を記載する予定です。',
        head: 'データを検証するスキルを設計する',
        steps: [
          'サンプルデータを作り、必須項目を決めます。',
          '欠損値や重複などの検証条件を定義します。',
          '正常な例と異常な例を用意し、該当するデータを検出できるか確認します。',
        ],
        state: '整理中',
      },
    },
  },
] as const;

export function getToolById(id: ToolId): ToolItem {
  const found = TOOLS.find((t) => t.id === id);
  if (!found) {
    throw new Error(`Unknown tool id: ${id}`);
  }
  return found;
}
