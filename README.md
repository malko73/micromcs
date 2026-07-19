# シンプルなコーポレートサイト

![](public/img-cover.png)

microCMS 公式のシンプルなコーポレートサイトのテンプレートをベースに、静的配信・外部フォーム対応に改修したものです。

## 特徴

- **静的配信**: Next.js の `output: 'export'` により、ビルド時に完全な静的HTMLを生成します。本番実行に Node.js は不要です。
- **外部フォーム**: お問い合わせは Google Forms の埋め込みに移行済み。サーバーサイドで入力情報を処理・転送することはありません。
- **CMS駆動**: microCMS からコンテンツを取得し、ビルド時に全ページを生成します。

## 動作環境

Node.js 20 以上

## 環境変数の設定

ルート直下に`.env`ファイルを作成し、下記の情報を入力してください。

```
MICROCMS_API_KEY=xxxxxxxxxx
MICROCMS_SERVICE_DOMAIN=xxxxxxxxxx
BASE_URL=xxxxxxxxxx
```

`MICROCMS_API_KEY`  
microCMS 管理画面の「サービス設定 > API キー」から確認することができます。

`MICROCMS_SERVICE_DOMAIN`  
microCMS 管理画面の URL（https://xxxxxxxx.microcms.io）の xxxxxxxx の部分です。

`BASE_URL`
デプロイ先の URL です。プロトコルから記載してください。

例）  
開発環境 → http://localhost:3000  
本番環境 → https://xxxxxxxx.vercel.app/ など

## お問い合わせフォームの設定

お問い合わせページは Google Forms の埋め込みを使用しています。利用するには:

1. [Google Forms](https://forms.google.com) で新しいフォームを作成してください
2. 必要フィールド: 姓, 名, 会社名, メールアドレス, メッセージ
3. 「送信」→「</> 埋め込み」から iframe コードを取得
4. `app/contact/page.tsx` の `GOOGLE_FORM_URL` 定数をあなたのフォームURLに差し替えてください

## 開発の仕方

1. パッケージのインストール

```bash
npm install
```

2. 開発環境の起動

```bash
npm run dev
```

3. 開発環境へのアクセス  
   [http://localhost:3000](http://localhost:3000)にアクセス

4. 本番ビルド（静的出力）

```bash
npm run build
```

`out/` ディレクトリに静的ファイルが生成されます。任意のWebサーバーに配置して配信してください。

## 解説ドキュメント

- [コンテンツ管理](https://github.com/microcmsio/nextjs-simple-corporate-site-template/blob/main/docs/content-management.md)
- [画面プレビューの設定](https://github.com/microcmsio/nextjs-simple-corporate-site-template/blob/main/docs/content-preview.md)
- [ディレクトリ構成](https://github.com/microcmsio/nextjs-simple-corporate-site-template/blob/main/docs/directory-structure.md)
- [Vercel へのデプロイ](https://github.com/microcmsio/nextjs-simple-corporate-site-template/blob/main/docs/vercel-deploy.md)
