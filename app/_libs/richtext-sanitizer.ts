/**
 * リッチテキストサニタイザー
 *
 * DOMPurify による許可リスト方式のHTMLサニタイズ。
 * 正規表現ではなくパース済みDOMツリーで処理するため、
 * XSSに対して安全保証が可能。
 *
 * @see https://github.com/cure53/DOMPurify
 */

import { JSDOM } from 'jsdom';
import DOMPurify from 'dompurify';

const window = new JSDOM('').window;
const purify = DOMPurify(window);

/**
 * 許可するタグの許可リスト
 * microCMSのリッチテキストエディタが生成する標準タグのみ。
 */
const ALLOWED_TAGS = [
  // ブロック要素
  'p', 'div', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'blockquote', 'pre', 'hr',

  // リスト
  'ul', 'ol', 'li',

  // テーブル
  'table', 'thead', 'tbody', 'tr', 'th', 'td',

  // インライン
  'a', 'strong', 'em', 'b', 'i', 'u', 's',
  'span', 'br', 'code', 'small',
  'sup', 'sub',

  // 埋め込み
  'img', 'figure', 'figcaption',

  // その他
  'dl', 'dt', 'dd',
];

/**
 * 許可する属性
 */
const ALLOWED_ATTR = [
  // グローバル
  'class', 'id', 'style',

  // リンク
  'href', 'target', 'rel', 'title',

  // 画像
  'src', 'alt', 'width', 'height', 'loading',

  // テーブル
  'colspan', 'rowspan', 'scope',
];

/**
 * URI属性（javascript: などを自動ブロック）
 */
const ALLOWED_URI_REGEXP = /^(?:(?:https?|mailto|tel):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i;

/**
 * HTML文字列をサニタイズする。
 * DOMPurify の許可リスト設定で危険なHTML/URLを除去する。
 *
 * @param html - サニタイズ前のHTML文字列
 * @returns サニタイズ後のHTML文字列
 */
export function sanitizeRichText(html: string): string {
  if (!html) return '';

  return purify.sanitize(html, {
    ALLOWED_TAGS,
    ALLOWED_ATTR,
    ALLOWED_URI_REGEXP,
    ALLOW_DATA_ATTR: false,
    ADD_ATTR: ['target'],
    FORBID_TAGS: ['style', 'script', 'iframe', 'object', 'embed', 'form', 'input'],
    FORBID_ATTR: ['onclick', 'onerror', 'onload', 'onmouseover', 'onfocus', 'onblur', 'onchange', 'onsubmit'],
  });
}
