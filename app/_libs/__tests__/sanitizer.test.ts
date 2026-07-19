import { describe, it, expect } from 'vitest';
import { sanitizeRichText } from '../richtext-sanitizer';
import { safeHtml, dangerousHtml, mixedHtml, noHtml, emptyHtml } from './fixtures';

describe('sanitizeRichText (DOMPurify)', () => {
  describe('安全なHTMLは維持される', () => {
    it('通常のHTMLがそのまま出力される', () => {
      const result = sanitizeRichText(safeHtml);
      expect(result).toContain('<h1>見出し</h1>');
      expect(result).toContain('<p>通常の段落テキスト</p>');
      expect(result).toContain('リスト項目1');
      expect(result).toContain('https://example.com');
      expect(result).toContain('language-javascript');
      expect(result).toContain('https://example.com/image.jpg');
    });
  });

  describe('危険なHTMLは除去される', () => {
    it('scriptタグが除去される', () => {
      const result = sanitizeRichText(dangerousHtml);
      expect(result).not.toContain('<script>');
      expect(result).not.toContain('alert');
    });

    it('javascript: URL が除去される', () => {
      const result = sanitizeRichText(dangerousHtml);
      expect(result).not.toContain('javascript:');
      // テキストノード内の 'alert' は残る可能性があるが href="javascript:..." は除去
      expect(result).not.toContain('href="javascript:');
    });

    it('イベントハンドラ属性が除去される', () => {
      const result = sanitizeRichText(dangerousHtml);
      expect(result).not.toContain('onmouseover');
      expect(result).not.toContain('onclick');
    });

    it('iframeが除去される', () => {
      const result = sanitizeRichText(dangerousHtml);
      expect(result).not.toContain('<iframe');
    });

    it('安全なspanのstyle属性は維持される', () => {
      const result = sanitizeRichText(dangerousHtml);
      expect(result).toContain('color:red');
    });
  });

  describe('混在HTMLの処理', () => {
    it('安全な部分は維持され危険な部分だけ除去される', () => {
      const result = sanitizeRichText(mixedHtml);
      expect(result).toContain('セクション見出し');
      expect(result).toContain('https://safe.com');
      expect(result).not.toContain('javascript:');
      expect(result).toContain('<table>');
      expect(result).toContain('データ1');
    });
  });

  describe('エッジケース', () => {
    it('プレーンテキストはそのまま', () => {
      const result = sanitizeRichText(noHtml);
      expect(result).toContain('プレーンテキストのみ');
    });

    it('空文字列は空文字列を返す', () => {
      const result = sanitizeRichText(emptyHtml);
      expect(result).toBe('');
    });
  });
});
