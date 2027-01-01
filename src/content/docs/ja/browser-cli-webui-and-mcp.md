---
title: 'Lensku Browser CLI・WebUI・プロキシ中継・MCP ガイド'
description: '16 個の CLI サブコマンドと --json スキーマ、ローカル WebUI、Playwright/Puppeteer/CDP 連携、Docker/WSL2、13 ツール MCP サーバーとトラブルシューティングの概要。'
locale: ja
order: 13
tool: browser
draft: false
updatedAt: "2027-01-01"
---

本ガイドの完全版は英語・中国語および AI エージェント向け単一テキスト版で提供しています：

- **English (Canonical)**: [Lensku Browser CLI, WebUI, Proxy Relay & 13-Tool MCP](/docs/browser-cli-webui-and-mcp/)
- **简体中文**: [Lensku Browser CLI、WebUI、代理转发与 13 工具 MCP 手册](/zh/docs/browser-cli-webui-and-mcp/)
- **AI Agent Single-File Reference**: [`/llms/browser.txt`](/llms/browser.txt)

## クイックリファレンス

```bash
# 環境診断 & Linux x64 ビルド済みバイナリの自動取得（SHA-256 検証付き）
python3 lensku_browser.py doctor --json
python3 lensku_browser.py install --json

# プロファイル作成・プロキシ疎通テスト・起動・自己整合チェック
python3 lensku_browser.py create work-01 --preset win-nvidia-rtx3060 --timezone Asia/Tokyo --lang ja-JP,ja,en-US
python3 lensku_browser.py test-proxy work-01 --json
python3 lensku_browser.py launch work-01 --debug-port 9222
python3 lensku_browser.py selfcheck --name work-01 --debug-port 9222

# ローカル WebUI（127.0.0.1:8760）または 13 ツール MCP サーバー起動
python3 lensku_browser.py webui --open
python3 lensku_browser.py mcp
```
