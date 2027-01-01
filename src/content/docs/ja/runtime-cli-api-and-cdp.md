---
title: 'Lensku Runtime CLI・API・CDP プロファイルガイド'
description: '依存ゼロ CLI（bin/lensku-runtime.js）と --json 出力契約、index.js プログラマティック API、CDP プロファイル取得・ドリフト検証手順およびトラブルシューティングの概要。'
locale: ja
order: 43
tool: runtime
draft: false
updatedAt: "2027-01-01"
---

本ガイドの完全版は英語・中国語および AI エージェント向け単一テキスト版で提供しています：

- **English (Canonical)**: [Lensku Runtime CLI, Programmatic API & CDP Guide](/docs/runtime-cli-api-and-cdp/)
- **简体中文**: [Lensku Runtime CLI、编程 API 与 CDP 画像手册](/zh/docs/runtime-cli-api-and-cdp/)
- **AI Agent Single-File Reference**: [`/llms/runtime.txt`](/llms/runtime.txt)

## クイックリファレンス

```bash
# プロファイル・ターゲット一覧
node bin/lensku-runtime.js list --json

# 依存ゼロでスクリプト実行・結果抽出（AI エージェント向け --json）
node bin/lensku-runtime.js run sample.js --profile _example --target _example --pick __out__ --json

# document.all [[IsHTMLDDA]] を有効化して検証
node --allow-natives-syntax bin/lensku-runtime.js run sample.js --pick __out__ --json

# ローカル Chrome から CDP 取得 & ドリフト検出
node bin/lensku-runtime.js capture my-chrome
node bin/lensku-runtime.js verify my-chrome
```
