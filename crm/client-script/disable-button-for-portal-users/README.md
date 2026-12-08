[![en](https://img.shields.io/badge/lang-en-blue.svg)](README.en.md)

> **お知らせ**：当社は、お客様により充実したサポート情報を迅速に提供するため、本ページのコンテンツは機械翻訳を用いて日本語に翻訳しています。正確かつ最新のサポート情報をご覧いただくには、本内容の英語版を参照してください。

# ポータルユーザー向けボタンの無効化

このクライアントスクリプトは、ポータルユーザーに対して、レコードが既に承認済みまたは却下済みの場合に **Approve Record** ボタンと **Reject Record** ボタンを無効化します。判断は、レコードの `Status` フィールドに基づいて行われます。

以下の例では Quotes モジュールを使用していますが、`Status` フィールドとこれらのボタンを持つ任意の CRM モジュールに同じ方法を適用できます。

- レコードが既に **Approved**（承認済み）または **Rejected**（却下済み）の場合 → **Approve Record** ボタンと **Reject Record** ボタンは無効化されます。
- レコードがまだ Approved または Rejected になっていない場合（`Status` が空の場合） → **Approve Record** ボタンと **Reject Record** ボタンは有効のままです。

# 機能

- ポータルユーザーに対し、レコードが承認済みまたは却下済みになった後、両方のボタンを無効化します。
- レコードがまだ承認済みまたは却下済みになっていない間、両方のボタンを有効にします。
- ボタン名、フィールド名、モジュール名を更新することで、他の CRM モジュールにも再利用できます。

# スクリーンショット

### ポータルユーザーの表示

レコードがまだ承認済みまたは却下済みになっていない場合、Approve Record ボタンと Reject Record ボタンは有効です。

![Screen 1](media/Screen-1.png)

レコードが既に承認済み（または却下済み）の場合、Approve Record ボタンと Reject Record ボタンは無効になります。

![Screen 2](media/Screen-2.png)

> **注意** : **Approve Record** ボタンと **Reject Record** ボタンは、ポータルユーザーのみに共有されます。

# 関連リンク

セットアップおよび設定手順については、[configuration.ja.md](configuration.ja.md) を参照してください。
