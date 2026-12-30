# Echoes of God — 公式プロモーション・サポートサイト

iOS / iPadOS アプリ **「Echoes of God — 神の残響と古代ローマの民」** の公式プロモーションホームページ（Web論理対話体験版つき）、サポート・操作ガイド、プライバシーポリシー（日英）、利用規約、音源・クレジット一覧、および App Store Connect 申請資料を管理するリポジトリです。

## GitHub Pages 公開URL（公開元：`main` ブランチ `/docs`）

| App Store Connect 項目 | 公開URL |
| --- | --- |
| **マーケティングURL（公式HP）** | https://ki-84.github.io/echoes-of-god-support/ |
| **サポートURL** | https://ki-84.github.io/echoes-of-god-support/support/ |
| **プライバシーポリシーURL** | https://ki-84.github.io/echoes-of-god-support/privacy/ |
| **利用規約URL** | https://ki-84.github.io/echoes-of-god-support/terms/ |
| **音源・クレジット・ライセンス** | https://ki-84.github.io/echoes-of-god-support/sources/ |

## 主な収録コンテンツ

- **公式マニフェストHP（`docs/index.html`）**：世界観宣言、本アプリの論理監査エンジンを忠実再現した**「神の論理対話シミュレーター（Web体験版）」**、16-bit市民＆カットアウェイ建築図鑑、6段階の都市拡大テーブル、7つの社会体制スイッチ、全6種エンディング＆建国認定証プレビュー
- **サポート・FAQ（`docs/support/`）**：対応OS・Apple Intelligence／フォールバック動作案内、操作ガイド、FAQ、GitHub Issues 専用フォーム導線
- **プライバシーポリシー（`docs/privacy/`）**：`PrivacyInfo.xcprivacy` および `Info.plist` 権限（マイク・音声認識・写真追加のみ）と完全整合する日本語＆英語プライバシーポリシー
- **利用規約（`docs/terms/`）**：フィクション・AI生成コンテンツ注意、知的財産権、将来の任意課金ポリシー
- **音源・クレジット（`docs/sources/`）**：BGM全6曲（こんとどぅふぇ HiLi）およびオリジナルグラフィック・フレームワーク表記
- **App Store 申請パック（`APP_STORE.md`）**：App Store Connect 登録用メタデータ、キーワード、Appプライバシー回答、審査メモ記載例

## ローカル確認＆自動整合性チェック

外部パッケージ不要（Python 3 標準ライブラリのみ）で全ページ・リンク・画像・OGP・sitemap.xml を自動検証できます。

```sh
python3 scripts/check_site.py
python3 -m http.server 8765 --bind 127.0.0.1 --directory docs
```

ブラウザで `http://127.0.0.1:8765/` を開いて PC・スマホ表示と対話デモを確認できます。
