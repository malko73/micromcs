import { describe, it, expect } from 'vitest';
import { CSP_META, SERVER_HEADERS, EXPECTED_HEADERS } from '../security-policy';

describe('CSP_META', () => {
  it('default-src が self に制限されている', () => {
    expect(CSP_META).toContain("default-src 'self'");
  });

  it('unsafe-eval を使用していない', () => {
    expect(CSP_META).not.toContain("'unsafe-eval'");
  });

  // unsafe-inline は Next.js 静的exportで不可避のため許容
  // 配信層で nonce ベースの strict CSP に切り替えることを推奨

  it('object-src が none に設定されている', () => {
    expect(CSP_META).toContain("object-src 'none'");
  });

  it('base-uri が self に制限されている', () => {
    expect(CSP_META).toContain("base-uri 'self'");
  });

  it('frame-src に docs.google.com が許可されている', () => {
    expect(CSP_META).toContain('frame-src https://docs.google.com');
  });

  it('form-action が self に制限されている', () => {
    expect(CSP_META).toContain("form-action 'self'");
  });
});

describe('SERVER_HEADERS', () => {
  it('X-Content-Type-Options が nosniff', () => {
    expect(SERVER_HEADERS['X-Content-Type-Options']).toBe('nosniff');
  });

  it('X-Frame-Options が DENY', () => {
    expect(SERVER_HEADERS['X-Frame-Options']).toBe('DENY');
  });

  it('Referrer-Policy が strict-origin-when-cross-origin', () => {
    expect(SERVER_HEADERS['Referrer-Policy']).toBe('strict-origin-when-cross-origin');
  });

  it('Permissions-Policy がカメラ・マイク・位置情報を拒否', () => {
    expect(SERVER_HEADERS['Permissions-Policy']).toContain('camera=()');
    expect(SERVER_HEADERS['Permissions-Policy']).toContain('microphone=()');
    expect(SERVER_HEADERS['Permissions-Policy']).toContain('geolocation=()');
  });
});

describe('EXPECTED_HEADERS', () => {
  it('すべての必須ヘッダーが含まれている', () => {
    expect(EXPECTED_HEADERS).toHaveProperty('Content-Security-Policy');
    expect(EXPECTED_HEADERS).toHaveProperty('X-Content-Type-Options');
    expect(EXPECTED_HEADERS).toHaveProperty('X-Frame-Options');
    expect(EXPECTED_HEADERS).toHaveProperty('Referrer-Policy');
    expect(EXPECTED_HEADERS).toHaveProperty('Permissions-Policy');
  });
});
