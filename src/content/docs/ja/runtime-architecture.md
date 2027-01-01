---
title: 'Lensku Runtime アーキテクチャと設計原則'
description: '依存ゼロ設計、profile × target 直交アーキテクチャ、7段階ブートストラップ整合パイプライン、ZFinalize 内部記号隠蔽と node:vm セキュリティ境界の概要。'
locale: ja
order: 41
tool: runtime
draft: false
updatedAt: "2027-01-01"
---

本ガイドの完全版は英語・中国語および AI エージェント向け単一テキスト版で提供しています：

- **English (Canonical)**: [Lensku Runtime Architecture & Design](/docs/runtime-architecture/)
- **简体中文**: [Lensku Runtime 架构与设计原理](/zh/docs/runtime-architecture/)
- **AI Agent Single-File Reference**: [`/llms/runtime.txt`](/llms/runtime.txt)

## アーキテクチャ概要

1. **実務志向・依存ゼロ（Node.js >= 21）**: 外部 npm 依存を一切持たず、実機ブラウザから CDP 取得したデータをもとに `node:vm` 上で高速かつ再現可能にブラウザ環境を再現します。
2. **`profile × target` の 2 軸分離**: ブラウザ・OS 側の事実（`profiles/<name>/`）と、URL・Cookie・個別スタブなどの実行コンテキスト（`targets/<name>/`）を完全に分離します。
3. **厳密な 7 段階整合パイプラインと例外時コンテキスト保持**: `ErrorStack → WindowFlags → SealNames → WindowAlign → FnArity → ZFinalize → NativeShape` の順序でネイティブ整合性を仕上げ、スクリプト例外時も `error.runtimeContext` に途中の `document.cookie` 等を保持します。
