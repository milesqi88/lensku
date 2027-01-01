---
title: 'Lensku Browser アーキテクチャと設計原則'
description: '12 個の純粋 BSD Chromium 149 パッチ設計、HTTP/JS/Worker/Canvas/Audio/WebRTC 単一ソース整合、原子的プロファイル管理、stdin プロキシ中継と 13 ツール MCP の概要。'
locale: ja
order: 11
tool: browser
draft: false
updatedAt: "2027-01-01"
---

本ガイドの完全版は英語・中国語および AI エージェント向け単一テキスト版で提供しています：

- **English (Canonical)**: [Lensku Browser Architecture & Design](/docs/browser-architecture/)
- **简体中文**: [Lensku Browser 架构与设计原理](/zh/docs/browser-architecture/)
- **AI Agent Single-File Reference**: [`/llms/browser.txt`](/llms/browser.txt)

## アーキテクチャ概要

1. **最小限の 12 純粋 BSD パッチ**: JS プロトタイプ注入ではなく Chromium 149 C++ 層で HTTP `Sec-CH-UA*`、JS、Worker、Canvas 3経路（`toDataURL` / `getImageData` / `toBlob`）、WebGL、Audio、WebRTC を単一ソース整合します。
2. **クロスプラットフォーム管理層**: `O_EXCL` 原子リース、認証付き HTTP/SOCKS5 プロキシの stdin 受け渡し中継、`127.0.0.1` 限定 WebUI（`Host`/`Origin`/`Sec-Fetch-Site` 防御）、SHA-256 検証付き Linux x64 インストーラを標準ライブラリ中心で提供します。
3. **13 ツール MCP サーバー**: `chrome-devtools` MCP と同一 CDP ポートで協調し、シード固有の `HumanInput` 動作モデルによるクリック・入力・IME・スクロールを実行します。
