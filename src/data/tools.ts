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
  repoUrl?: string;
  copy: Record<Locale, ToolLocalizedCopy>;
}

export const TOOLS: readonly ToolItem[] = [
  {
    id: 'browser',
    name: 'Lensku Browser',
    group: 1,
    tag: 'Chromium',
    keywords: '指纹浏览器 Fingerprint browser ブラウザプロファイル Chromium · Profile',
    category: 'BrowserApplication',
    showStateOnCard: false,
    copy: {
      en: {
        sub: 'Fingerprint browser',
        desc: 'Keep Chromium profiles, browser fingerprints and local storage separate for each task.',
        detail:
          'Cookies, cached data and browser settings can change what the same page shows. Keep separate profiles to return to each test environment.',
        head: 'Test a multilingual page',
        steps: [
          'Set a different preferred language in each of two test profiles.',
          'Visit the same local page and compare its language and date format.',
          'Save a language preference in one profile and check that it does not affect the other.',
        ],
        state: 'Preparing for release',
      },
      zh: {
        sub: '指纹浏览器',
        desc: '为不同任务创建隔离的 Chromium 档案，管理浏览器指纹与本地存储。',
        detail:
          '在本地测试同一个网页时，已有的 Cookie、缓存和浏览器配置都可能改变结果。Browser 把每个测试环境保存在单独的档案中，方便随时回来对照。',
        head: '测试自己的多语言页面',
        steps: [
          '准备两个独立的测试档案，分别设置不同的首选语言。',
          '访问同一个本地页面，检查页面默认语言和日期格式。',
          '在其中一个档案中保存语言偏好，确认另一个档案的结果保持不变。',
        ],
        state: '准备发布',
      },
      ja: {
        sub: 'ブラウザプロファイル',
        desc: 'Chromium のプロファイルごとにフィンガープリントとローカルストレージを分けて管理できます。',
        detail:
          '同じページでも、Cookie やキャッシュ、ブラウザの設定によって表示が変わることがあります。テスト環境を別々のプロファイルに保存すると、いつでも比較できます。',
        head: '多言語ページの表示をテストする',
        steps: [
          '独立したプロファイルを 2 つ用意し、優先言語をそれぞれ別に設定します。',
          '同じローカルページを開き、言語と日付の表示を確認します。',
          '片方だけで設定を保存し、もう片方に影響がないことを確認します。',
        ],
        state: '公開準備中',
      },
    },
  },
  {
    id: 'lab',
    name: 'Lensku Lab',
    group: 1,
    tag: 'Web APIs',
    keywords: 'JS 观测浏览器 JS observation browser JavaScript の動作観察 Chromium · Web API',
    category: 'DeveloperApplication',
    showStateOnCard: false,
    copy: {
      en: {
        sub: 'JS observation browser',
        desc: 'Observe Web API access and trace JavaScript calls inside Chromium.',
        detail:
          'Lab records activity at the boundary between JavaScript and the browser. Match call stacks to your source to see where a page reads environment data.',
        head: 'Find an environment read',
        steps: [
          'Add a browser language read to a local test page.',
          'Observe the page as it loads and when the language changes.',
          'Compare the call stacks with your code to separate initialization from user actions.',
        ],
        state: 'Preparing for release',
      },
      zh: {
        sub: 'JS 观测浏览器',
        desc: '在 Chromium 中观察 JavaScript 对 Web API 的访问，追踪调用来源。',
        detail:
          'Lab 在浏览器与 JavaScript 交互的位置记录访问行为。用它研究自己的页面时，可以对照源文件与调用栈，找出哪段脚本读取了环境信息。',
        head: '定位页面中的环境读取',
        steps: [
          '在本地测试页中添加读取浏览器语言的代码。',
          '打开观测记录，加载测试页并触发语言切换。',
          '对照调用栈和源代码，区分初始化读取与用户操作触发的读取。',
        ],
        state: '准备发布',
      },
      ja: {
        sub: 'JavaScript の動作観察',
        desc: 'Chromium 上で JavaScript による Web API へのアクセスを記録し、呼び出し元をたどります。',
        detail:
          'Lab はブラウザと JavaScript のやり取りを記録します。自分のページのソースとコールスタックを照らし合わせて、どのスクリプトが環境情報を読み取ったかを調べられます。',
        head: '言語設定の読み取り箇所を探す',
        steps: [
          'ローカルページにブラウザの言語を読み取る処理を追加します。',
          '記録を開始し、ページの読み込み後に言語を切り替えます。',
          'コールスタックを確認し、初期化時の読み取りと操作後の読み取りを区別します。',
        ],
        state: '公開準備中',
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
