---
title: 'Lensku AST アーキテクチャと設計原則'
description: '6層アーキテクチャ、宣言的 pipeline.json スナップショット、DispatcherShape 境界、Relooper、読み取り専用抽象解釈および安全性ガードの概要（全文は EN / ZH・AI 向け単一ファイル参照）。'
locale: ja
order: 31
tool: ast
draft: false
updatedAt: "2027-01-01"
---

本ガイドの完全版は英語・中国語および AI エージェント向け単一テキスト版で提供しています：

- **English (Canonical)**: [Lensku AST Architecture & Design](/docs/ast-architecture/)
- **简体中文**: [Lensku AST 架构与设计原理](/zh/docs/ast-architecture/)
- **AI Agent Single-File Reference**: [`/llms/ast.txt`](/llms/ast.txt)

## アーキテクチャ概要

1. **宣言的レシピ（`pipeline.json`）＋番号付きスナップショット**: ブラックボックス一括変換ではなく、再現可能なステップ列と差分確認を標準化。
2. **プラガブル `DispatcherShape` 境界**: `packed-switch` / `opcode-array` / `simple-switch` の判定と遷移デコードだけを分離し、CFG BFS・Relooper（既約／非既約 CFG 両対応）・定数伝播・生存区間分割を完全汎用化。
3. **保守的サウンドネスと `node:vm` 差分等価検証**: 証明できない書き換えは安全にスキップ／フォールバックし、復元前後を `node:vm` で境界入力検証します。
