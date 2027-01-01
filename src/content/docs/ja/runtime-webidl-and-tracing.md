---
title: 'Lensku Runtime Web IDL 整合マトリクスと Proxy 追跡'
description: 'Wave 1 実装済み Web IDL / DOM / BOM / CSSOM 一覧、safefunction・NativeShape 不変条件、document.all フォールバック、Proxy 未定義 API 追跡スイッチと非目標境界の概要。'
locale: ja
order: 42
tool: runtime
draft: false
updatedAt: "2027-01-01"
---

本ガイドの完全版は英語・中国語および AI エージェント向け単一テキスト版で提供しています：

- **English (Canonical)**: [Lensku Runtime Web IDL Parity & Proxy Tracing](/docs/runtime-webidl-and-tracing/)
- **简体中文**: [Lensku Runtime Web IDL 仿真矩阵与 Proxy 追踪](/zh/docs/runtime-webidl-and-tracing/)
- **AI Agent Single-File Reference**: [`/llms/runtime.txt`](/llms/runtime.txt)

## 主な内容

1. **ネイティブ形状の再現**: Own-property Symbol による `Function.prototype.toString` 偽装、改ざん耐性のある `lokiVm.invoke`、`Navigator` 独自プロパティゼロ、Blink ケバブケース `CSSStyleDeclaration` Proxy、`HTMLIFrameElement.contentWindow` ライフサイクル、`--allow-natives-syntax` 下での `document.all` `[[IsHTMLDDA]]`。
2. **Proxy 追跡スイッチ**: `--proxy`（`config.proxy: true`）で未実装プロパティ参照を即時可視化（`--json` とは併用せず、切り分け後に `--json` のみで構造化検証します）。
3. **Wave 1 非目標の明示**: 実レイアウト計算・実ネットワーク通信・マルチスレッド Worker・セキュリティサンドボックス用途は対象外として明記しています。
