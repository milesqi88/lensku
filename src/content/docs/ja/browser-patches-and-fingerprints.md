---
title: 'Lensku Browser 12 パッチ・プリセット・検証スイート'
description: 'Chromium 149 向け 12 個の純粋 BSD パッチ詳細、6 種の内蔵デバイスプリセット、--disable-field-trial-config と JA4、オフライン検証スイートおよび Wave 1 境界の概要。'
locale: ja
order: 12
tool: browser
draft: false
updatedAt: "2027-01-01"
---

本ガイドの完全版は英語・中国語および AI エージェント向け単一テキスト版で提供しています：

- **English (Canonical)**: [Lensku Browser 12 Patches, Fingerprints & Verification](/docs/browser-patches-and-fingerprints/)
- **简体中文**: [Lensku Browser 12 个内核补丁、指纹预设与验证套件](/zh/docs/browser-patches-and-fingerprints/)
- **AI Agent Single-File Reference**: [`/llms/browser.txt`](/llms/browser.txt)

## 主な内容

1. **12 純粋 BSD パッチ（0001–0008, 0010–0012, 0017）**: CPU コア数、Renderer IPC 転送、Canvas 3 経路決定的ノイズ、WebGL ベンダー・`readPixels`、Audio 時間・周波数ノイズ、ブラウザプロセス起点の UA-CH / `navigator.platform`、fail-closed WebRTC、Headless `outerWidth`/`outerHeight`。
2. **6 内蔵デバイスプリセット**: Windows（RTX 3060 / RTX 4070 / Intel UHD 630 / AMD RX 6600）および macOS（Apple M1 / Apple M2 Pro）に対応。
3. **外部通信ゼロ検証スイート**: `local-verify`（19 項目）、`fp-regress`（48 項目）、`golden-snapshot`、`lab-server`（生 `MSG_PEEK` JA3/JA4 + 88 JS 検証）。
