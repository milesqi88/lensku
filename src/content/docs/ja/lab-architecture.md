---
title: 'Lensku Lab アーキテクチャと設計原則'
description: 'ビルド不要 Python 標準ライブラリ層＋Linux x64 Chromium 149 エンジン層の2層設計、ゼロオーバーヘッド Blink/V8 フック、O_APPEND JSONL と決定論的リプレイの概要。'
locale: ja
order: 21
tool: lab
draft: false
updatedAt: "2027-01-01"
---

本ガイドの完全版は英語・中国語および AI エージェント向け単一テキスト版で提供しています：

- **English (Canonical)**: [Lensku Lab Architecture & Design](/docs/lab-architecture/)
- **简体中文**: [Lensku Lab 架构与设计原理](/zh/docs/lab-architecture/)
- **AI Agent Single-File Reference**: [`/llms/lab.txt`](/llms/lab.txt)

## アーキテクチャ概要

1. **2 層構成**: OS を問わず即座に使えるビルド不要 Python 標準ライブラリ層（デコーダ・差分・クエリ・環境バンドル出力）と、Linux x64 向け 8 純粋 BSD Chromium 149 観測パッチ層を分離しています。
2. **JS 層プロトタイプ汚染ゼロ**: 全スイッチ未指定時は完全に不活性（inert）で、Blink / V8 内部から `O_APPEND` JSONL と `.ctrl` epoch リセットで安全に記録します。
3. **決定論的リプレイ**: `--lensku-freeze-time` と `--lensku-prng-seed` により時刻・`Math.random`・`crypto.getRandomValues`・`randomUUID` をビット単位で再現します。
