/**
 * CMS レスポンスのスキーマ検証
 *
 * microCMSからの全APIレスポンスを検証する。
 * 必須フィールド欠落・型不一致・不正なURLを検出し、
 * ビルド時にエラーとして報告する。
 */

// microCMS の型定義
import type {
  MicroCMSQueries,
} from 'microcms-js-sdk';
import type { News, Member, Business, Meta } from './microcms';

/**
 * バリデーションエラー
 */
export class ValidationError extends Error {
  constructor(
    public readonly endpoint: string,
    public readonly field: string,
    public readonly detail: string,
  ) {
    super(`[CMS Validation] ${endpoint}: ${field} — ${detail}`);
    this.name = 'ValidationError';
  }
}

const URL_PATTERN = /^https?:\/\/.+/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * URLが有効な絶対URLか検証する
 */
function validateUrl(value: string | undefined | null, endpoint: string, field: string): void {
  if (value === undefined || value === null) return;
  if (typeof value !== 'string') {
    throw new ValidationError(endpoint, field, `expected string, got ${typeof value}`);
  }
  if (!URL_PATTERN.test(value)) {
    throw new ValidationError(endpoint, field, `invalid URL format: "${value.slice(0, 100)}"`);
  }
}

/**
 * 文字列が空でないか検証する
 */
function validateNonEmpty(value: string | undefined | null, endpoint: string, field: string): void {
  if (value === undefined || value === null || (typeof value === 'string' && value.trim() === '')) {
    throw new ValidationError(endpoint, field, 'required field is missing or empty');
  }
}

/**
 * 文字数制限を検証する
 */
function validateMaxLength(value: string | undefined, endpoint: string, field: string, max: number): void {
  if (value && value.length > max) {
    throw new ValidationError(endpoint, field, `exceeds max length ${max} (actual: ${value.length})`);
  }
}

/**
 * ニュース一覧を検証する
 */
export function validateNewsList(data: { contents: News[]; totalCount: number }, endpoint: string): void {
  if (!Array.isArray(data.contents)) {
    throw new ValidationError(endpoint, 'contents', 'expected array');
  }
  if (typeof data.totalCount !== 'number') {
    throw new ValidationError(endpoint, 'totalCount', 'expected number');
  }
  for (const item of data.contents) {
    validateNewsItem(item, endpoint);
  }
}

/**
 * ニュース個別記事を検証する
 */
export function validateNewsItem(item: News, endpoint: string): void {
  validateNonEmpty(item.title, endpoint, 'title');
  validateMaxLength(item.title, endpoint, 'title', 200);
  validateNonEmpty(item.description, endpoint, 'description');
  validateMaxLength(item.description, endpoint, 'description', 500);
  if (item.thumbnail?.url) {
    validateUrl(item.thumbnail.url, endpoint, 'thumbnail.url');
  }
  if (item.category?.name) {
    validateMaxLength(item.category.name, endpoint, 'category.name', 100);
  }
  // content（リッチテキスト）は必須ではないが、あればチェック
  if (item.content) {
    validateMaxLength(item.content, endpoint, 'content', 100000);
  }
}

/**
 * メンバー一覧を検証する
 */
export function validateMembersList(data: { contents: Member[] }, endpoint: string): void {
  if (!Array.isArray(data.contents)) {
    throw new ValidationError(endpoint, 'contents', 'expected array');
  }
  for (const item of data.contents) {
    validateMemberItem(item, endpoint);
  }
}

function validateMemberItem(item: Member, endpoint: string): void {
  validateNonEmpty(item.name, endpoint, 'name');
  validateMaxLength(item.name, endpoint, 'name', 100);
  validateNonEmpty(item.position, endpoint, 'position');
  validateMaxLength(item.position, endpoint, 'position', 100);
  validateNonEmpty(item.profile, endpoint, 'profile');
  validateMaxLength(item.profile, endpoint, 'profile', 500);
  if (item.image?.url) {
    validateUrl(item.image.url, endpoint, 'image.url');
  }
}

/**
 * 事業内容一覧を検証する
 */
export function validateBusinessList(data: { contents: Business[] }, endpoint: string): void {
  if (!Array.isArray(data.contents)) {
    throw new ValidationError(endpoint, 'contents', 'expected array');
  }
  for (const item of data.contents) {
    validateBusinessItem(item, endpoint);
  }
}

function validateBusinessItem(item: Business, endpoint: string): void {
  validateNonEmpty(item.description, endpoint, 'description');
  validateMaxLength(item.description, endpoint, 'description', 2000);
  validateUrl(item.link, endpoint, 'link');
  if (item.image?.url) {
    validateUrl(item.image.url, endpoint, 'image.url');
  }
  if (item.logo?.url) {
    validateUrl(item.logo.url, endpoint, 'logo.url');
  }
}

/**
 * メタ情報を検証する
 */
export function validateMeta(data: Meta, endpoint: string): void {
  if (data.title) {
    validateMaxLength(data.title, endpoint, 'title', 100);
  }
  if (data.description) {
    validateMaxLength(data.description, endpoint, 'description', 300);
  }
  if (data.ogImage?.url) {
    validateUrl(data.ogImage.url, endpoint, 'ogImage.url');
  }
  if (data.canonical) {
    validateUrl(data.canonical, endpoint, 'canonical');
  }
}
