---
title: 'Lensku AST 対応難読化パターンと 18 プラグイン一覧'
description: '7 つの静的プローブ、18 個の汎用 Transform、3 種の DispatcherShape 戦略、対応境界の完全リファレンス（全文は EN / ZH・AI 向け単一ファイル参照）。'
locale: ja
order: 32
tool: ast
draft: false
updatedAt: "2027-01-01"
---

本リファレンスの完全版（全 18 プラグインのオプション・Before/After コード例・安全スキップ条件）は以下から閲覧できます：

- **English (Canonical)**: [Lensku AST Obfuscation Patterns & 18 Transforms](/docs/ast-obfuscation-and-transforms/)
- **简体中文**: [Lensku AST 支持的混淆形态与 18 插件全鉴](/zh/docs/ast-obfuscation-and-transforms/)
- **AI Agent Single-File Reference**: [`/llms/ast.txt`](/llms/ast.txt)

## カバー範囲（Wave 1）

- **7 静的プローブ**: `string-array-cluster` / `junk-dict` / `counter-dispatch-loop` / `switch-flattening` / `binary-search-dispatch` / `charcode-decoder-fn` / `statement-folding`
- **18 汎用 Transform**: 文字列配列復号・エイリアス伝播・辞書花指令展開・構文正規化・制御フロー復元（`recover-control-flow` / `simplify-control-flow` / `recover-if-else`）・文字コードループ復号・文字列結合・死ストア削除
- **3 `DispatcherShape` 戦略**: `packed-switch` / `opcode-array` / `simple-switch`
