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
    keywords: 'JS 代码分析 JavaScript analysis 構文解析 JavaScript AST deobfuscation Relooper DispatcherShape equivalence Wave 1',
    category: 'DeveloperApplication',
    showStateOnCard: true,
    published: true,
    repoUrl: 'https://github.com/milesqi88/lensku-ast',
    quickstartSlug: 'docs/ast-wave1-quickstart',
    versionLabel: 'Wave 1 (Node.js >= 20)',
    operatingSystem: 'Linux, macOS, Windows (Node.js >= 20)',
    copy: {
      en: {
        sub: 'JavaScript AST engine · Wave 1',
        desc: 'Generic JavaScript AST deobfuscation, control-flow recovery, and executable equivalence verification toolkit.',
        detail:
          'Wave 1 publishes the zero-site-coupling generic AST engine with 18 built-in transforms, 3 pluggable DispatcherShape strategies (packed-switch, opcode-array, simple-switch), generic Relooper control-flow structuring, read-only abstract interpreter (interpret), 7 static reconnaissance probes, declarative pipeline.json CLI (lensku-ast profile / run), 222/222 automated tests, and a 4-case zero-network synthetic differential verification suite.',
        head: 'Install and run the 3-minute local verification',
        steps: [
          'Clone milesqi88/lensku-ast (Node.js >= 20) and install the 4 minimal Babel dependencies via npm install.',
          'Run npm run typecheck and npm test (222/222 tests covering transforms, Relooper fuzzing, and abstract interpretation).',
          'Run npm run verify:local to profile, recover, and differentially verify all 4 synthetic obfuscated fixtures in under a second with zero network access.',
        ],
        state: 'Wave 1 available · Source Available (Node.js >= 20)',
      },
      zh: {
        sub: 'JS 代码分析引擎 · Wave 1 已发布',
        desc: '通用 JavaScript AST 反混淆、控制流结构化还原与可执行等价验证工具集。',
        detail:
          'Wave 1 已以源码可见方式公开零站点耦合的通用 AST 引擎：内置 18 个通用变换、3 种可插拔 DispatcherShape（packed-switch / opcode-array / simple-switch）、通用 Relooper 控制流还原（支持不可约 CFG）、只读抽象解释器（interpret）、7 个静态特征探针与声明式 pipeline.json CLI（lensku-ast profile / run），配套 222/222 自动化测试与 4 个纯合成零外网差分验收样例。',
        head: '安装并运行 3 分钟本地合成验收',
        steps: [
          '克隆 milesqi88/lensku-ast（需 Node.js >= 20）并执行 npm install 安装仅 4 个精简 Babel 依赖。',
          '运行 npm run typecheck（0 错误）与 npm test（222/222 测试全通过，含 5,700+ 例 Relooper fuzz）。',
          '运行 npm run verify:local，零外网 1 秒内完成 4 个纯合成混淆样例的特征探测、配方还原与 node:vm 差分等价验证。',
        ],
        state: 'Wave 1 已发布 · 源码可见（Node.js >= 20）',
      },
      ja: {
        sub: 'JavaScript AST 解析エンジン · Wave 1 公開中',
        desc: '汎用 JavaScript AST 難読化解除・制御フロー復元・実行等価性検証ツールキットです。',
        detail:
          'Wave 1 では 18 個の汎用トランスフォーム、3 種のプラガブル DispatcherShape（packed-switch / opcode-array / simple-switch）、汎用 Relooper 制御フロー復元、読み取り専用抽象解釈（interpret）、7 つの静的プローブ、宣言的 pipeline.json CLI（lensku-ast profile / run）、222/222 テスト、外部通信不要の 4 合成ケース検証スイートを公開しています。',
        head: 'インストールして 3 分ローカル検証を実行する',
        steps: [
          'milesqi88/lensku-ast（Node.js >= 20）をクローンし、npm install で最小限の Babel 依存を導入します。',
          'npm run typecheck および npm test（222/222 テスト、Relooper ファジング含む）を実行します。',
          'npm run verify:local を実行し、外部ネットワークなしで 4 つの合成難読化サンプルのプロファイル・復元・node:vm 差分等価検証を確認します。',
        ],
        state: 'Wave 1 公開中 · Source Available（Node.js >= 20）',
      },
    },
  },
  {
    id: 'runtime',
    name: 'Lensku Runtime',
    group: 2,
    tag: 'Node.js',
    keywords: '本地虚拟环境 Local runtime ローカル実行環境 Loki Node.js node:vm profile target CDP browser emulation Wave 1',
    category: 'DeveloperApplication',
    showStateOnCard: true,
    published: true,
    repoUrl: 'https://github.com/milesqi88/lensku-runtime',
    quickstartSlug: 'docs/runtime-wave1-quickstart',
    versionLabel: 'Wave 1 (Node.js >= 21 · zero deps)',
    operatingSystem: 'Linux, macOS, Windows (Node.js >= 21)',
    copy: {
      en: {
        sub: 'Local Node.js runtime · Wave 1',
        desc: 'Zero-dependency Node.js browser environment emulation and local script parity testing runtime (profile × target over node:vm).',
        detail:
          'Wave 1 publishes the decoupled profile × target emulation core (internal Loki engine) with zero third-party npm dependencies (Node.js >= 21 stdlib only), built-in CDP capture and drift verification tools (tools/capture.js & verify.js), Web IDL parity stubs (native Error, zero-own Navigator, Blink CSS named getters, iframe lifecycle, optional document.all [[IsHTMLDDA]]), explicit SECURITY.md isolation boundaries, and 8-group zero-network local verification.',
        head: 'Clone and run zero-dependency verification in 2 seconds',
        steps: [
          'Clone milesqi88/lensku-runtime (Node.js >= 21; no npm install required).',
          'Run npm test to verify all 15 core environment smoke assertions offline.',
          'Run npm run verify:local (8/8 parity groups) and npm run verify:local:standard to test both V8 natives mode and standard Node fallback.',
        ],
        state: 'Wave 1 available · Source Available (Node.js >= 21 · 0 deps)',
      },
      zh: {
        sub: 'Node.js 本地仿真环境 · Wave 1 已发布',
        desc: '零第三方依赖的 Node.js 浏览器环境仿真与本地脚本行为对比框架（基于 node:vm 与 Loki 内核的 profile × target 双轴架构）。',
        detail:
          'Wave 1 已以源码可见方式公开 profile × target 双轴解耦仿真核心（内部 Loki 引擎）：纯 Node.js >= 21 标准库实现、0 个第三方 npm 依赖（无需 npm install），内置零依赖 CDP 画像采集与漂移对拍工具（capture.js / verify.js）、高保真 Web IDL 语义（原生 Error、Navigator 零自有属性、Blink 短横线 CSS、iframe 生命周期、可选 document.all）、明确 SECURITY.md 安全边界与 8 组零外网本地验收断言。',
        head: '零依赖克隆，2 秒完成本地一致性验收',
        steps: [
          '克隆 milesqi88/lensku-runtime（需 Node.js >= 21，无需执行 npm install）。',
          '运行 npm test 验证 15/15 项核心环境冒烟断言。',
          '运行 npm run verify:local（8/8 浏览器一致性断言组）与 npm run verify:local:standard 验证标准 Node 平稳降级模式。',
        ],
        state: 'Wave 1 已发布 · 源码可见（Node.js >= 21 · 零依赖）',
      },
      ja: {
        sub: 'ローカル Node.js 実行環境 · Wave 1 公開中',
        desc: '外部 npm 依存ゼロの Node.js ブラウザ環境エミュレーション・ローカル挙動比較ランタイム（node:vm × profile/target 分離設計）。',
        detail:
          'Wave 1 では profile × target の 2 軸分離アーキテクチャによるエミュレーションコア（内部 Loki エンジン）を公開しています。Node.js >= 21 標準 API のみ・サードパーティ依存ゼロ（npm install 不要）で動作し、CDP 取得・ドリフト検証ツール（capture.js / verify.js）、Web IDL 整合スタブ、明示的な SECURITY.md 境界、8 グループのオフライン検証スイートを含みます。',
        head: 'クローン後すぐ 2 秒でローカル検証を実行する',
        steps: [
          'milesqi88/lensku-runtime（Node.js >= 21）をクローンします（npm install 不要）。',
          'npm test を実行し、15/15 のコア環境スモークテストを確認します。',
          'npm run verify:local（8/8 検証グループ）および npm run verify:local:standard で標準 Node フォールバック動作を確認します。',
        ],
        state: 'Wave 1 公開中 · Source Available（Node.js >= 21 · 依存ゼロ）',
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
