---
title: 'Lensku AST CLI・レシピ作成・トラブルシューティング'
description: '全 7 サブコマンドと --json スキーマ、pipeline.json カスタマイズ、スナップショット差分、node:vm 等価検証と診断ガイド（全文は EN / ZH・/llms/ast.txt）。'
locale: ja
order: 33
tool: ast
draft: false
updatedAt: "2027-01-01"
---

本マニュアルの完全版（全サブコマンド引数・`--json` スキーマ・`pipeline.json` 実例・トラブル診断）は以下から閲覧できます：

- **English (Canonical)**: [Lensku AST CLI, Recipes & Troubleshooting](/docs/ast-cli-and-recipes/)
- **简体中文**: [Lensku AST CLI、自定义配方与排错指南](/zh/docs/ast-cli-and-recipes/)
- **AI Agent Single-File Reference**: [`/llms/ast.txt`](/llms/ast.txt)

## 主要コマンド

```bash
npx lensku-ast list --json
npx lensku-ast profile target.obf.js --json
npx lensku-ast deobfuscate target.obf.js -o target.clean.js --save-recipe ./recipe --json
npx lensku-ast verify ./recipe -c "fn(1)" --json
```
