/**
 * セキュリティポリシー定義
 *
 * 静的配信（out/）用のセキュリティヘッダー設定。
 * - meta CSP で表現できるもの: layout.tsx に埋め込む
 * - サーバーレベルでしか設定できないもの: 配信層の設定手順として文書化
 */

/**
 * Content Security Policy
 *
 * 方針:
 * - `unsafe-eval` 不使用（Next.js はビルド時に評価済みのJSを出力する）
 * - `unsafe-inline` 不使用（Next.js は nonce または hashed inline scripts を利用。
 *   ただし静的exportでは nonce が使えないため、Next.js の inline スクリプト用に
 *   'unsafe-inline' が必要。代替: hash-based は現実的でないため、
 *   制限付きで 'unsafe-inline' を script-src に追加する。
 *   実際の抑制は配信層で strict-dynamic ベースのCSPに切り替えることを推奨）
 * - frame-src: Google Forms のみ
 * - 画像・スタイル・フォントは self（全て自己ホスト）
 */
export const CSP_META = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "frame-src https://docs.google.com",
  "connect-src 'self'",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

/**
 * 配信層で設定すべきセキュリティヘッダー（meta CSP では表現不可）
 *
 * これらは Cloudflare, Nginx, Apache 等のヘッダー制御可能な
 * 配信環境で設定すること。
 * GitHub Pages 単体では設定不可（自動HTTPSとmeta CSPのみ有効）。
 */
export const SERVER_HEADERS = {
  // strict-transport-security は配信構成確定後に判断（#21 の対象外とした）
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

/**
 * 期待される完全なセキュリティヘッダー一覧（検証用）
 *
 * テストや lint で実際のレスポンスヘッダーを検証するための期待値。
 */
export const EXPECTED_HEADERS: Record<string, string> = {
  ...SERVER_HEADERS,
  'Content-Security-Policy': CSP_META,
};
