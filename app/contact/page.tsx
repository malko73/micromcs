'use client';
import styles from './page.module.css';

/**
 * Google Forms 埋め込み iframe
 *
 * 【利用方法】
 * 1. Google Forms を作成する
 *    - https://forms.google.com から新しいフォームを作成
 *    - 必要フィールド: 姓, 名, 会社名, メールアドレス, メッセージ
 * 2. 「送信」→「</> 埋め込み」から iframe コードを取得する
 * 3. 下記 src を自分のフォームの埋め込みURLに差し替える
 *
 * 例:
 *   https://docs.google.com/forms/d/e/FAKE_ID/viewform?embedded=true
 *   ↓
 *   https://docs.google.com/forms/d/e/YOUR_REAL_FORM_ID/viewform?embedded=true
 */
const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScT3ct6dhulo8NzH3VSYc3x4ftCRyHzgdNGa0Y69dxfIjggVA/viewform?embedded=true';

export default function Page() {
  return (
    <div className={styles.container}>
      <p className={styles.text}>
        ご質問、ご相談は下記フォームよりお問い合わせください。
        <br />
        内容確認後、担当者より通常3営業日以内にご連絡いたします。
      </p>
      <div className={styles.formWrapper}>
        <iframe
          src={GOOGLE_FORM_URL}
          className={styles.iframe}
          title="お問い合わせフォーム"
        >
          読み込んでいます…
        </iframe>
      </div>
    </div>
  );
}
