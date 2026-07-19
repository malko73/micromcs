# セキュリティヘッダー設定手順

このドキュメントは `micromcs` 静的サイトの配信環境で設定すべきセキュリティヘッダーを定義します。

## 概要

このプロジェクトは以下の2層でセキュリティを確保します。

| 層 | 方法 | カバー範囲 |
|----|------|-----------|
| **meta CSP** | `layout.tsx` の `<meta httpEquiv="Content-Security-Policy">` | CSP（ブラウザ保護の基本） |
| **サーバーヘッダー** | 配信環境（nginx, Apache, Cloudflare Pages 等）の設定 | X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy |

## Content Security Policy（meta CSP）

ビルド時に `layout.tsx` に埋め込まれます。

```
default-src 'self';
script-src 'self' 'unsafe-inline';
style-src 'self' 'unsafe-inline';
img-src 'self' data:;
font-src 'self';
frame-src https://docs.google.com;
connect-src 'self';
media-src 'self';
object-src 'none';
base-uri 'self';
form-action 'self'
```

### 制限事項

- `'unsafe-inline'` は Next.js の静的exportが生成するインラインスクリプトのために必須です。配信層で nonce ベースの strict CSP に切り替える場合は、Next.js のビルド出力に合わせた nonce 管理が必要です。
- `form-action 'self'` は、Google Forms への直接送信をブロックしません（iframe 内のフォーム送信は frame-src で制御）。

## 配信層で設定すべきヘッダー

```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

### HSTS について

HSTS（`Strict-Transport-Security`）は **このテンプレートでは明示的に設定しません**。
TLS を常時・全サブドメインで維持できる配信構成が確定した後に個別判断してください。
誤設定（`max-age` が長すぎる、サブドメインを含む）は利用者を長期アクセス不能にし得ます。

## 配信環境別の設定例

### nginx

```nginx
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "DENY" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
```

### Apache (.htaccess)

```apache
Header always set X-Content-Type-Options "nosniff"
Header always set X-Frame-Options "DENY"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
```

### Cloudflare Pages

Cloudflare Pages ダッシュボードからカスタムヘッダーを追加します。

```json
{
  "headers": [
    {
      "source": "/*",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" }
      ]
    }
  ]
}
```

### GitHub Pages

GitHub Pages はカスタムセキュリティヘッダーを設定できません。
以下の保護が自動的に適用されます。

| 保護 | GitHub Pages |
|------|-------------|
| HTTPS強制 | ✅ 自動（カスタムドメイン含む） |
| Content-Security-Policy | ✅ meta CSP（本テンプレートで埋め込み済み） |
| X-Content-Type-Options | ❌ 設定不可 |
| X-Frame-Options | ❌ 設定不可 |
| Referrer-Policy | ❌ 設定不可 |
| Permissions-Policy | ❌ 設定不可 |

サーバーレベルのヘッダーが必要な場合は、Cloudflare 等のヘッダー制御可能なCDNを前段に配置してください。
GitHub Pages + Cloudflare の併用は [Cloudflareのドキュメント](https://developers.cloudflare.com/dns/zone-setups/subdomain-setup/) を参照。

## 検証方法

### ビルド時の自動テスト

```bash
npm test
```

`app/_libs/__tests__/security-policy.test.ts` で CSP ポリシーと期待ヘッダーを検証します。

### curl を使った手動検証

```bash
curl -I https://your-domain.com/ | grep -E 'Content-Security-Policy|X-Content-Type-Options|X-Frame-Options|Referrer-Policy|Permissions-Policy'
```
