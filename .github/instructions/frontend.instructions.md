---
applyTo: "**/*.{astro,css,tsx,html}"
description: "フロントエンドのデザイントークン（Phosphor Cosmos HUD テーマ）"
---

# フロントエンド設計ルール

スタイル・コンポーネント・レイアウトを触るときは、以下のトークンを必ず適用する。

## テーマ

Phosphor Cosmos HUD — 深宇宙の暗色サーフェスに 28px のブループリント座標グリッド、フォスファー系テレメトリカラー、読みやすい日本語サンセリフとテレメトリ等幅バッジを組み合わせる。

## カラー

| 役割                 | Hex       | Tailwind              |
| -------------------- | --------- | --------------------- |
| 深淵インセット       | `#04080e` | `bg-shadow-ink`       |
| ベースコスモス       | `#060b12` | `bg-midnight`         |
| HUD パネル           | `#0b1420` | `bg-deep-purple`      |
| フォスファーシアン   | `#5eead4` | `text-neon-cyan`      |
| フォスファーグリーン | `#86efac` | `text-gb-green`       |
| スターライトマゼンタ | `#93a8ff` | `text-neon-magenta`   |
| ソーラーアンバー     | `#fcd34d` | `text-crt-amber`      |
| コーラルアラート     | `#fb7185` | `text-coral-alert`    |
| 見出しテキスト       | `#ecf7fb` | `text-phosphor`       |
| 本文テキスト         | `#bad0de` | `text-phosphor-body`  |
| 補助テキスト         | `#728fa3` | `text-phosphor-muted` |

`body` 背景は `#060b12` ベースに 28px のブループリント座標グリッドを重ねる。

## フォント

| 用途                                  | フォント                             | Tailwind       |
| ------------------------------------- | ------------------------------------ | -------------- |
| ヒーロー見出し (H1・セクション見出し) | `'Orbitron', 'IBM Plex Sans JP'`     | `font-display` |
| 本文・カード見出し・説明              | `'IBM Plex Sans JP', 'Noto Sans JP'` | `font-body`    |
| HUD バッジ・タグ・コードブロック      | `'IBM Plex Mono'`                    | `font-mono`    |

ヒーロー見出しには `font-display`、ステータスバッジ・タグ・コードには `font-mono`、**本文・カード見出し・プロースには `font-body` (IBM Plex Sans JP)** を使って高い可読性を保つ。

## エフェクト

- カードサーフェス: `rgba(11, 20, 32, 0.86)`、角丸 `3px`、上端に `2px` の発光ステータスレール。
- ボーダー: `1px solid rgba(94, 234, 212, 0.16)`（強調時 `rgba(94, 234, 212, 0.32)`）。
- 塗りつぶしアクセントボタン上の文字は `#04080e` (`text-shadow-ink` + `font-semibold`) で高コントラストを確保する。

## してはいけないこと

- 明るい / 白の背景。
- 過度な角丸（カード・バッジは `3px` に統一）。
- 本文や長文ラベルへのピクセルフォントの乱用。