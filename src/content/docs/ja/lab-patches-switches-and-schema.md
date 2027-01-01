---
title: 'Lensku Lab 8 パッチ・16 スイッチ・12 JSONL スキーマ'
description: '全 8 個の純粋 BSD 観測パッチ（31 ファイル・LGPL 0 件）、16 個の --lensku-* スイッチ構文、12 プローブの C++ 出力 JSONL スキーマと Wave 1 境界の概要。'
locale: ja
order: 22
tool: lab
draft: false
updatedAt: "2027-01-01"
---

本ガイドの完全版は英語・中国語および AI エージェント向け単一テキスト版で提供しています：

- **English (Canonical)**: [Lensku Lab 8 Patches, 16 Switches & 12 JSONL Schemas](/docs/lab-patches-switches-and-schema/)
- **简体中文**: [Lensku Lab 8 个补丁、16 个开关与 12 类 JSONL Schema 全鉴](/zh/docs/lab-patches-switches-and-schema/)
- **AI Agent Single-File Reference**: [`/llms/lab.txt`](/llms/lab.txt)

## 主な内容

1. **8 純粋 BSD パッチ（31 ファイル・LGPL 0）**: 共通コア、WebIDL `get/set/call`、Fetch / WebSocket / WebStorage、JS / `eval` / Wasm バイナリダンプ、`SubtleCrypto` / `postMessage` / Canvas・WebGL 読戻し、時計・PRNG 固定、JSON / `btoa` / `TextEncoder` / `sendBeacon`、V8 ホスト値・不在プロパティ・ディスクリプタ観測。
2. **16 個の `--lensku-*` スイッチ**: URL・キー・アルゴリズム・インターフェース部分一致フィルタと `.ctrl` 重複排除リセットを制御。
3. **12 プローブ JSONL スキーマ**: `env`, `envval`, `net`, `storage`, `script`, `wasm`, `crypto`, `ipc`, `readback`, `entropy`, `json`, `codec` の正確な出力構造を定義しています。
