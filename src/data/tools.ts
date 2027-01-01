import type { Locale } from './site';

export type ToolId = 'browser' | 'lab' | 'ast' | 'runtime' | 'spider' | 'skills';

export type ToolGroup = 1 | 2 | 3;

export interface ToolLocalizedCopy {
  sub: string;
  desc: string;
  detail: string;
  aiPrompt?: string;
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
  aiRefPath?: string;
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
    keywords: '指纹浏览器 Fingerprint browser ブラウザプロファイル Chromium 149 Profile WebUI MCP Docker Proxy Relay Open Source Apache-2.0',
    category: 'BrowserApplication',
    showStateOnCard: true,
    published: true,
    repoUrl: 'https://github.com/milesqi88/lensku-browser',
    releaseUrl: 'https://github.com/milesqi88/lensku-browser/releases/tag/v0.2.1',
    quickstartSlug: 'docs/browser-wave1-quickstart',
    aiRefPath: '/llms/browser.txt',
    versionLabel: 'v0.2.1 (Chromium 149.0.7827.200)',
    operatingSystem: 'Linux (x64 prebuilt & Docker), macOS, Windows',
    copy: {
      en: {
        sub: 'Fingerprint browser · v0.2.1 (Apache-2.0)',
        desc: 'Open-source Chromium 149 patch set with prebuilt Linux x64 binaries, cross-platform Profile Manager, local WebUI, authenticated proxy relay, and 13-tool MCP server.',
        detail:
          'Release v0.2.1 pairs 12 pure-BSD Chromium 149.0.7827.200 kernel patches (OS/UA-CH, Canvas three-path noise, WebGL vendor/readPixels, Audio time/frequency noise, WebRTC fail-closed, headless geometry) with a 197 MB compliance-clean Linux x64 prebuilt archive, Docker/WSL2 workflow, cross-platform CLI & Windows .bat launchers, loopback-only WebUI with proxy connectivity probes & automation snippet export, built-in HTTP/SOCKS5 authenticated proxy relay, and a zero-SDK 13-tool MCP server.',
        aiPrompt: `Clone https://github.com/milesqi88/lensku-browser.git into ./lensku-browser and read its AGENTS.md, skills/lensku-browser/SKILL.md, and docs/ai-reference.md (online: https://lensku.com/llms/browser.txt).
Then:
1. Run \`python3 lensku_browser.py doctor --json\`.
2. If I am on Linux x64 / WSL2 and \`binary_exists\` is false, run \`python3 lensku_browser.py install --json\` to download and SHA-256 verify the prebuilt Chromium 149 binary.
3. Create an isolated profile (\`demo-win\`, preset \`win-nvidia-rtx3060\`) and help me either launch the local WebUI (\`python3 lensku_browser.py webui --open\`) or configure the 13-tool MCP server (\`tools/mcp-server.py\`).
Report the setup status and wait for my next browser task.`,
        head: 'Manual steps (prebuilt binary / Docker / WebUI)',
        steps: [
          'Download lensku-browser-linux-x64.tar.gz from Release v0.2.1 (or build from source via scripts/pull-chromium.sh + apply-patches.sh + build.sh) and run lensku-browser doctor.',
          'Start the local dashboard via lensku-browser webui --open (or scripts/start-webui.bat on Windows), test authenticated HTTP/SOCKS5 proxies, and copy ready-to-run Playwright / Puppeteer / CDP snippets.',
          'Run uv run python3 examples/local-verify/run_demo.py (19/19 PASS), launch lensku-browser lab (88/88 zero-fail checks), or connect AI agents via lensku-browser mcp (13 tools).',
        ],
        state: 'v0.2.1 released · Apache-2.0 (Prebuilt Linux x64 + Docker + WebUI + MCP)',
      },
      zh: {
        sub: '指纹浏览器 · v0.2.1（Apache-2.0 开源）',
        desc: '开源 Chromium 149 源码级指纹补丁集，配套 Linux x64 预编译包、跨平台多开管理器、本地 WebUI、账密代理转发与 13 工具 MCP 服务器。',
        detail:
          'v0.2.1 在 12 个纯 BSD Chromium 149.0.7827.200 内核补丁之上，提供首个 197 MB 合规 Linux x64 预编译包（免费编解码 + 动态 LGPL libffmpeg.so + 无 Widevine）、Docker/WSL2 零编译通道、跨平台 CLI 与 Windows 双击启动脚本、仅监听本地的 WebUI（含代理测通与 Playwright/Puppeteer/CDP 代码一键复制）、内置 HTTP/SOCKS5 账密代理转发器及零 SDK 依赖的 13 工具 MCP 服务器。',
        aiPrompt: `请先执行 \`git clone https://github.com/milesqi88/lensku-browser.git ./lensku-browser\`，然后阅读仓库内的 AGENTS.md、skills/lensku-browser/SKILL.md 以及 docs/ai-reference.md（在线纯文本：https://lensku.com/llms/browser.txt）。
接着帮我完成：
1. 运行 \`python3 lensku_browser.py doctor --json\` 检查本机环境；
2. 如果当前是 Linux x64 / WSL2 且 \`binary_exists\` 为 false，自动运行 \`python3 lensku_browser.py install --json\` 拉取并校验 SHA-256 安装预编译 Chromium 149 内核；
3. 创建一个示例独立环境（\`demo-win\`，预设 \`win-nvidia-rtx3060\`），并帮我启动本地 WebUI（\`python3 lensku_browser.py webui --open\`）或配置好 13 工具 MCP Server（\`tools/mcp-server.py\`）。
完成后向我汇报状态，等待我下发具体浏览器任务。`,
        head: '手工步骤（预编译包 / Docker / WebUI）',
        steps: [
          '从 Release v0.2.1 下载 lensku-browser-linux-x64.tar.gz（或用 scripts/build.sh 源码自编译），执行 lensku-browser doctor 检查运行环境。',
          '运行 lensku-browser webui --open（Windows 可双击 scripts/start-webui.bat）打开本地管理面板，一键测通带账密 HTTP/SOCKS5 代理并复制 Playwright / Puppeteer / CDP 接入代码。',
          '运行 examples/local-verify/run_demo.py（19/19 PASS）或 lensku-browser lab（88/88 零失败零警告），也可通过 lensku-browser mcp 接入 AI Agent。',
        ],
        state: 'v0.2.1 已发布 · Apache-2.0 开源（含 Linux x64 预编译包 + WebUI + MCP）',
      },
      ja: {
        sub: 'フィンガープリントブラウザ · v0.2.1（Apache-2.0）',
        desc: 'ビルド済み Linux x64 バイナリ・クロスプラットフォーム Profile Manager・ローカル WebUI・認証付きプロキシ中継・13 ツール MCP サーバーを備えたオープンソース Chromium 149 パッチ集です。',
        detail:
          'v0.2.1 では 12 個の純粋 BSD Chromium 149.0.7827.200 パッチに加え、197 MB の Linux x64 ビルド済みアーカイブ、Docker/WSL2 対応、Windows 起動バッチ、プロキシ疎通テストと自動化コード生成を備えたローカル WebUI、HTTP/SOCKS5 認証プロキシ中継、ゼロ SDK の 13 ツール MCP サーバーを提供します。',
        aiPrompt: `https://github.com/milesqi88/lensku-browser.git を ./lensku-browser に git clone し、AGENTS.md・skills/lensku-browser/SKILL.md・docs/ai-reference.md（オンライン: https://lensku.com/llms/browser.txt）を読んでください。
その後：
1. \`python3 lensku_browser.py doctor --json\` を実行して環境を確認してください。
2. Linux x64 / WSL2 で \`binary_exists\` が false の場合は \`python3 lensku_browser.py install --json\` でビルド済み Chromium 149 を取得・SHA-256 検証してください。
3. サンプルプロファイル（\`demo-win\` / \`win-nvidia-rtx3060\`）を作成し、ローカル WebUI（\`python3 lensku_browser.py webui --open\`）または 13 ツール MCP サーバー（\`tools/mcp-server.py\`）を使える状態にして報告してください。`,
        head: '手動ステップ（ビルド済みバイナリ / WebUI）',
        steps: [
          'Release v0.2.1 から lensku-browser-linux-x64.tar.gz を取得（または scripts/build.sh でソースビルド）し、lensku-browser doctor で環境診断します。',
          'lensku-browser webui --open（Windows は scripts/start-webui.bat）でローカル UI を起動し、認証付きプロキシの疎通テストと Playwright / Puppeteer / CDP コード取得を行います。',
          'examples/local-verify/run_demo.py（19/19 PASS）や lensku-browser lab（88/88 ゼロエラー）、または lensku-browser mcp（13 ツール）を実行します。',
        ],
        state: 'v0.2.1 公開中 · Apache-2.0（Linux x64 ビルド済み + WebUI + MCP）',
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
    aiRefPath: '/llms/lab.txt',
    versionLabel: 'Wave 1 (Chromium 149.0.7827.200)',
    operatingSystem: 'Linux (x64, self-build)',
    copy: {
      en: {
        sub: 'JS observation browser · Wave 1',
        desc: 'Engine-level Chromium 149 Web API observability, JSONL telemetry, and deterministic replay without JS prototype hooks.',
        detail:
          'Wave 1 publishes 8 pure-BSD Chromium 149.0.7827.200 patches (zero LGPL, zero dependency on fingerprint patches) exposing 16 --lensku-* switches for WebIDL access, network/storage, script/Wasm dumps, SubtleCrypto/IPC/readback, and frozen-clock/seeded-PRNG replay, paired with a zero-dependency Python stdlib CLI and 3-minute local verification suite.',
        aiPrompt: `Clone https://github.com/milesqi88/lensku-lab.git into ./lensku-lab and read its AGENTS.md, skills/lensku-lab/SKILL.md, and docs/ai-reference.md (online: https://lensku.com/llms/lab.txt).
Then run the zero-compile verification (Python stdlib only, no Chromium build needed):
1. Decode the sample Protobuf hex: \`python3 lensku_lab.py decode 082a12066c656e736b75 --encoding hex\`
2. Diff the built-in sample traces: \`python3 lensku_lab.py diff --files examples/sample-trace/run-a.jsonl examples/sample-trace/run-b.jsonl --json\`
3. Run \`python3 tools/test_wave1_tools.py\` to confirm everything passes.
Summarize the results and wait for my payload or JSONL trace to analyze.`,
        head: 'Manual steps (or compile Chromium 149 engine)',
        steps: [
          'Clone milesqi88/lensku-lab, fetch vanilla Chromium 149.0.7827.200 via scripts/pull-chromium.sh, and apply the 8 pure-BSD patches with scripts/apply-patches.sh.',
          'Compile with free-codec defaults via scripts/build.sh and verify switches with tools/check-build.sh.',
          'Run python3 examples/local-observe/run_demo.py to verify 33 assertions across 10+ JSONL event categories and identical deterministic replay offline.',
        ],
        state: 'Wave 1 available · Apache-2.0 (Linux x64 self-build)',
      },
      zh: {
        sub: 'JS 观测浏览器 · Wave 1 已开源',
        desc: '基于纯净 Chromium 149 的引擎级无痕观测与确定性重放补丁集，零 JS 层原型污染记录 Web API 遥测。',
        detail:
          'Wave 1 已采用 Apache-2.0 协议开源 8 个纯 BSD 引擎补丁（零 LGPL、零依赖指纹补丁），提供 16 个 --lensku-* 开关覆盖 WebIDL 访问、Fetch/WebSocket/Storage、脚本与 Wasm 落盘、SubtleCrypto/IPC/像素读回以及时钟与随机数确定性重放，配套 100% Python 标准库 CLI 与 3 分钟零外网本地验收套件。',
        aiPrompt: `请先执行 \`git clone https://github.com/milesqi88/lensku-lab.git ./lensku-lab\`，然后阅读仓库内的 AGENTS.md、skills/lensku-lab/SKILL.md 以及 docs/ai-reference.md（在线纯文本：https://lensku.com/llms/lab.txt）。
接着帮我完成免编译快速验证（纯 Python 标准库，无需编译浏览器）：
1. 解码示例 Protobuf 载荷：\`python3 lensku_lab.py decode 082a12066c656e736b75 --encoding hex\`
2. 对比内置合成追踪日志：\`python3 lensku_lab.py diff --files examples/sample-trace/run-a.jsonl examples/sample-trace/run-b.jsonl --json\`
3. 运行 \`python3 tools/test_wave1_tools.py\` 确认全部通过。
汇报结果后，等待我发给你需要解码的载荷或需要分析的 JSONL 日志。`,
        head: '手工步骤（含自编译 Chromium 149 引擎）',
        steps: [
          '克隆 milesqi88/lensku-lab，运行 scripts/pull-chromium.sh 拉取纯净 Chromium 149.0.7827.200，并执行 scripts/apply-patches.sh 应用 8 个纯 BSD 补丁。',
          '使用 scripts/build.sh 按默认自由编解码器配置编译，并通过 tools/check-build.sh 验证观测开关生效。',
          '运行 python3 examples/local-observe/run_demo.py，离线验证 33 项断言（10+ 类 JSONL 观测事件与双次确定性重放逐位一致）。',
        ],
        state: 'Wave 1 已开源 · Apache-2.0（Linux x64 自编译）',
      },
      ja: {
        sub: 'JavaScript 動作観察ブラウザ · Wave 1 公開中',
        desc: 'JS プロトタイプ汚染なしで Web API 呼び出しと決定論的リプレイを JSONL 記録する Chromium 149 向けエンジン層パッチ集です。',
        detail:
          'Wave 1 では純粋 BSD の 8 パッチ（LGPL 0件・指紋パッチ非依存）と 16 個の --lensku-* スイッチを公開し、WebIDL アクセス、Fetch/WebSocket/Storage、スクリプト・Wasm ダンプ、SubtleCrypto/IPC/読戻し、時計・乱数固定リプレイを、標準ライブラリのみの Python CLI と 3 分ローカル検証デモで試せます。',
        aiPrompt: `https://github.com/milesqi88/lensku-lab.git を ./lensku-lab に git clone し、AGENTS.md・skills/lensku-lab/SKILL.md・docs/ai-reference.md（オンライン: https://lensku.com/llms/lab.txt）を読んでください。
その後、Chromium ビルド不要の Python 標準ライブラリ検証を実行してください：
1. \`python3 lensku_lab.py decode 082a12066c656e736b75 --encoding hex\`
2. \`python3 lensku_lab.py diff --files examples/sample-trace/run-a.jsonl examples/sample-trace/run-b.jsonl --json\`
3. \`python3 tools/test_wave1_tools.py\`
結果を要約し、次に解析したいペイロードや JSONL トレースの指示を待ってください。`,
        head: '手動ステップ（Chromium 149 セルフビルド含む）',
        steps: [
          'milesqi88/lensku-lab をクローンし、scripts/pull-chromium.sh で Chromium 149.0.7827.200 を取得後、scripts/apply-patches.sh で 8 個の純粋 BSD パッチを適用します。',
          'scripts/build.sh（フリーコーデック標準）でビルドし、tools/check-build.sh でスイッチ動作を確認します。',
          'python3 examples/local-observe/run_demo.py を実行し、オフラインで 33 項目の自動検証（JSONL イベント記録と決定論的リプレイ一致）を確認します。',
        ],
        state: 'Wave 1 公開中 · Apache-2.0（Linux x64 セルフビルド）',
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
    aiRefPath: '/llms/ast.txt',
    versionLabel: 'Wave 1 (Node.js >= 20)',
    operatingSystem: 'Linux, macOS, Windows (Node.js >= 20)',
    copy: {
      en: {
        sub: 'JavaScript AST engine · Wave 1',
        desc: 'Generic JavaScript AST deobfuscation, control-flow recovery, and executable equivalence verification toolkit.',
        detail:
          'Wave 1 publishes the zero-site-coupling generic AST engine under Apache-2.0 with 18 built-in transforms, 3 pluggable DispatcherShape strategies (packed-switch, opcode-array, simple-switch), generic Relooper control-flow structuring, read-only abstract interpreter (interpret), 7 static reconnaissance probes, one-command auto-planner CLI (lensku-ast deobfuscate / profile / run / diff / verify), 222+ automated tests, and a 4-case zero-network synthetic differential verification suite.',
        aiPrompt: `Clone https://github.com/milesqi88/lensku-ast.git into ./lensku-ast, run \`npm install\`, and read its AGENTS.md, skills/lensku-ast/SKILL.md, and docs/ai-reference.md (online: https://lensku.com/llms/ast.txt).
Then verify the CLI locally:
1. Run \`npx lensku-ast deobfuscate examples/local-verify/01-string-array-junk.obf.js --json\` and inspect the size reduction and recovered code.
2. Run \`npm run verify:local\` to confirm all 4 zero-network equivalence samples pass.
Report the summary and wait for the obfuscated JavaScript file I want you to profile, deobfuscate, and verify.`,
        head: 'Manual steps (CLI & local verification)',
        steps: [
          'Clone milesqi88/lensku-ast (Node.js >= 20) and install the 4 minimal Babel dependencies via npm install.',
          'Run npx lensku-ast deobfuscate examples/local-verify/01-string-array-junk.obf.js or npm test (222+ equivalence/fuzz tests).',
          'Run npm run verify:local to profile, recover, and differentially verify all 4 synthetic obfuscated fixtures in under a second with zero network access.',
        ],
        state: 'Wave 1 available · Apache-2.0 (Node.js >= 20)',
      },
      zh: {
        sub: 'JS 代码分析引擎 · Wave 1 已开源',
        desc: '通用 JavaScript AST 反混淆、控制流结构化还原与可执行等价验证工具集。',
        detail:
          'Wave 1 已采用 Apache-2.0 协议开源零站点耦合的通用 AST 引擎：内置 18 个通用变换、3 种可插拔 DispatcherShape（packed-switch / opcode-array / simple-switch）、通用 Relooper 控制流还原（支持不可约 CFG）、只读抽象解释器（interpret）、7 个静态特征探针与自动规划 CLI（lensku-ast deobfuscate / profile / run / diff / verify），配套 222+ 自动化测试与 4 个纯合成零外网差分验收样例。',
        aiPrompt: `请先执行 \`git clone https://github.com/milesqi88/lensku-ast.git ./lensku-ast && cd lensku-ast && npm install\`，然后阅读仓库内的 AGENTS.md、skills/lensku-ast/SKILL.md 以及 docs/ai-reference.md（在线纯文本：https://lensku.com/llms/ast.txt）。
接着帮我完成本地验活：
1. 运行 \`npx lensku-ast deobfuscate examples/local-verify/01-string-array-junk.obf.js --json\` 查看体积缩减与还原代码；
2. 运行 \`npm run verify:local\` 确认 4 组零外网等价性样例全部通过。
汇报结果后，等待我发给你需要分析、反混淆并做等价验证的混淆 JS 文件。`,
        head: '手工步骤（CLI 与本地验收）',
        steps: [
          '克隆 milesqi88/lensku-ast（需 Node.js >= 20）并执行 npm install 安装仅 4 个精简 Babel 依赖。',
          '试跑 npx lensku-ast deobfuscate examples/local-verify/01-string-array-junk.obf.js，或运行 npm run typecheck 与 npm test（222+ 测试全通过）。',
          '运行 npm run verify:local，零外网 1 秒内完成 4 个纯合成混淆样例的特征探测、配方还原与 node:vm 差分等价验证。',
        ],
        state: 'Wave 1 已开源 · Apache-2.0（Node.js >= 20）',
      },
      ja: {
        sub: 'JavaScript AST 解析エンジン · Wave 1 公開中',
        desc: '汎用 JavaScript AST 難読化解除・制御フロー復元・実行等価性検証ツールキットです。',
        detail:
          'Wave 1 では Apache-2.0 のもと 18 個の汎用トランスフォーム、3 種のプラガブル DispatcherShape（packed-switch / opcode-array / simple-switch）、汎用 Relooper 制御フロー復元、読み取り専用抽象解釈（interpret）、7 つの静的プローブ、自動プランナー CLI（lensku-ast deobfuscate / profile / run / diff / verify）、222+ テストを公開しています。',
        aiPrompt: `https://github.com/milesqi88/lensku-ast.git を ./lensku-ast に git clone して \`npm install\` を実行し、AGENTS.md・skills/lensku-ast/SKILL.md・docs/ai-reference.md（オンライン: https://lensku.com/llms/ast.txt）を読んでください。
その後ローカル検証を実行してください：
1. \`npx lensku-ast deobfuscate examples/local-verify/01-string-array-junk.obf.js --json\`
2. \`npm run verify:local\`
結果を報告し、次に解析・難読化解除したい JS ファイルの指示を待ってください。`,
        head: '手動ステップ（CLI とローカル検証）',
        steps: [
          'milesqi88/lensku-ast（Node.js >= 20）をクローンし、npm install で最小限の Babel 依存を導入します。',
          'npx lensku-ast deobfuscate examples/local-verify/01-string-array-junk.obf.js または npm test を実行します。',
          'npm run verify:local を実行し、外部ネットワークなしで 4 つの合成難読化サンプルの復元と node:vm 差分等価検証を確認します。',
        ],
        state: 'Wave 1 公開中 · Apache-2.0（Node.js >= 20）',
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
    aiRefPath: '/llms/runtime.txt',
    versionLabel: 'Wave 1 (Node.js >= 21 · zero deps)',
    operatingSystem: 'Linux, macOS, Windows (Node.js >= 21)',
    copy: {
      en: {
        sub: 'Local Node.js runtime · Wave 1',
        desc: 'Zero-dependency Node.js browser environment emulation and local script parity testing runtime (profile × target over node:vm).',
        detail:
          'Wave 1 publishes the decoupled profile × target emulation core (internal Loki engine) with zero third-party npm dependencies (Node.js >= 21 stdlib only), built-in CDP capture and drift verification tools (tools/capture.js & verify.js), Web IDL parity stubs (native Error, zero-own Navigator, Blink CSS named getters, iframe lifecycle, optional document.all [[IsHTMLDDA]]), explicit SECURITY.md isolation boundaries, and 8-group zero-network local verification.',
        aiPrompt: `Clone https://github.com/milesqi88/lensku-runtime.git into ./lensku-runtime and read its AGENTS.md, skills/lensku-runtime/SKILL.md, and docs/ai-reference.md (online: https://lensku.com/llms/runtime.txt).
Then verify the zero-dependency runtime locally (no npm install required):
1. Run \`node bin/lensku-runtime.js list --json\`.
2. Run \`node bin/lensku-runtime.js run -e "window.__out__ = { href: location.href, navOwn: Object.getOwnPropertyNames(navigator).length, body: document.body.tagName }" --pick __out__ --json\`.
3. Run \`npm test && npm run verify:local\` to confirm browser-parity checks pass.
Report the output and wait for the JavaScript file I want to execute or debug in this runtime.`,
        head: 'Manual steps (zero-dependency CLI)',
        steps: [
          'Clone milesqi88/lensku-runtime (Node.js >= 21; no npm install required).',
          'Run npm test to verify all 15 core environment smoke assertions offline.',
          'Run npm run verify:local (8/8 parity groups) and npm run verify:local:standard to test both V8 natives mode and standard Node fallback.',
        ],
        state: 'Wave 1 available · Apache-2.0 (Node.js >= 21 · 0 deps)',
      },
      zh: {
        sub: 'Node.js 本地仿真环境 · Wave 1 已开源',
        desc: '零第三方依赖的 Node.js 浏览器环境仿真与本地脚本行为对比框架（基于 node:vm 与 Loki 内核的 profile × target 双轴架构）。',
        detail:
          'Wave 1 已采用 Apache-2.0 协议开源 profile × target 双轴解耦仿真核心（内部 Loki 引擎）：纯 Node.js >= 21 标准库实现、0 个第三方 npm 依赖（无需 npm install），内置零依赖 CDP 画像采集与漂移对拍工具（capture.js / verify.js）、高保真 Web IDL 语义（原生 Error、Navigator 零自有属性、Blink 短横线 CSS、iframe 生命周期、可选 document.all）、明确 SECURITY.md 安全边界与 8 组零外网本地验收断言。',
        aiPrompt: `请先执行 \`git clone https://github.com/milesqi88/lensku-runtime.git ./lensku-runtime\`，然后阅读仓库内的 AGENTS.md、skills/lensku-runtime/SKILL.md 以及 docs/ai-reference.md（在线纯文本：https://lensku.com/llms/runtime.txt）。
接着帮我完成零依赖本地验活（无需 npm install）：
1. 运行 \`node bin/lensku-runtime.js list --json\` 查看可用画像；
2. 运行 \`node bin/lensku-runtime.js run -e "window.__out__ = { href: location.href, navOwn: Object.getOwnPropertyNames(navigator).length, body: document.body.tagName }" --pick __out__ --json\`；
3. 运行 \`npm test && npm run verify:local\` 确认回归与浏览器行为等价校验全部通过。
汇报结果后，等待我发给你需要离线运行或补环境排查的 JS 脚本。`,
        head: '手工步骤（零依赖 CLI 验活）',
        steps: [
          '克隆 milesqi88/lensku-runtime（需 Node.js >= 21，无需执行 npm install）。',
          '运行 npm test 验证 15/15 项核心环境冒烟断言。',
          '运行 npm run verify:local（8/8 浏览器一致性断言组）与 npm run verify:local:standard 验证标准 Node 平稳降级模式。',
        ],
        state: 'Wave 1 已开源 · Apache-2.0（Node.js >= 21 · 零依赖）',
      },
      ja: {
        sub: 'ローカル Node.js 実行環境 · Wave 1 公開中',
        desc: '外部 npm 依存ゼロの Node.js ブラウザ環境エミュレーション・ローカル挙動比較ランタイム（node:vm × profile/target 分離設計）。',
        detail:
          'Wave 1 では Apache-2.0 のもと profile × target の 2 軸分離アーキテクチャによるエミュレーションコア（内部 Loki エンジン）を公開しています。Node.js >= 21 標準 API のみ・サードパーティ依存ゼロ（npm install 不要）で動作し、CDP 取得・ドリフト検証ツール（capture.js / verify.js）、Web IDL 整合スタブ、明示的な SECURITY.md 境界、8 グループのオフライン検証スイートを含みます。',
        aiPrompt: `https://github.com/milesqi88/lensku-runtime.git を ./lensku-runtime に git clone し、AGENTS.md・skills/lensku-runtime/SKILL.md・docs/ai-reference.md（オンライン: https://lensku.com/llms/runtime.txt）を読んでください。
その後 npm install 不要のローカル検証を実行してください：
1. \`node bin/lensku-runtime.js list --json\`
2. \`node bin/lensku-runtime.js run -e "window.__out__ = { href: location.href, navOwn: Object.getOwnPropertyNames(navigator).length, body: document.body.tagName }" --pick __out__ --json\`
3. \`npm test && npm run verify:local\`
結果を報告し、次に実行・検証したい JS スクリプトの指示を待ってください。`,
        head: '手動ステップ（依存ゼロ CLI 検証）',
        steps: [
          'milesqi88/lensku-runtime（Node.js >= 21）をクローンします（npm install 不要）。',
          'npm test を実行し、15/15 のコア環境スモークテストを確認します。',
          'npm run verify:local（8/8 検証グループ）および npm run verify:local:standard で標準 Node フォールバック動作を確認します。',
        ],
        state: 'Wave 1 公開中 · Apache-2.0（Node.js >= 21 · 依存ゼロ）',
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
