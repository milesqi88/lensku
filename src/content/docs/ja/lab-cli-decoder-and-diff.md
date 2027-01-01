---
title: 'Lensku Lab CLI・ペイロードデコーダ・JSONL 差分ガイド'
description: '12 個の lensku_lab.py CLI サブコマンド、スキーマレス再帰デコーダ、2 セッション & lensku-runtime スナップショット差分、ビルド時トラブルシューティングの概要。'
locale: ja
order: 23
tool: lab
draft: false
updatedAt: "2027-01-01"
---

本ガイドの完全版は英語・中国語および AI エージェント向け単一テキスト版で提供しています：

- **English (Canonical)**: [Lensku Lab CLI, Payload Decoder & JSONL Diff Guide](/docs/lab-cli-decoder-and-diff/)
- **简体中文**: [Lensku Lab CLI、载荷解码器与 JSONL 差分手册](/zh/docs/lab-cli-decoder-and-diff/)
- **AI Agent Single-File Reference**: [`/llms/lab.txt`](/llms/lab.txt)

## クイックリファレンス（ビルド不要・Python 標準ライブラリのみ）

```bash
# スキーマレス再帰デコード（Protobuf / gRPC / MsgPack / CBOR / JWT / gzip）
python3 lensku_lab.py decode 082a12066c656e736b75 --encoding hex

# 2 セッション JSONL 差分解析
python3 lensku_lab.py diff --files examples/sample-trace/run-a.jsonl examples/sample-trace/run-b.jsonl --json

# ホスト環境バンドル抽出 & lensku-runtime ベースライン比較
python3 lensku_lab.py export-env-bundle --file examples/sample-trace/run-a.jsonl --out env-bundle.json
python3 lensku_lab.py diff-snapshot examples/sample-trace/baseline-env.json --bundle env-bundle.json --json
```
