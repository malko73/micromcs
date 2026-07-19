export const safeHtml = `
  <h1>見出し</h1>
  <p>通常の段落テキスト</p>
  <ul>
    <li>リスト項目1</li>
    <li>リスト項目2</li>
  </ul>
  <p><a href="https://example.com">リンク</a></p>
  <pre><code class="language-javascript">console.log('hello');</code></pre>
  <img src="https://example.com/image.jpg" alt="画像" width="640" height="480" />
`;

export const dangerousHtml = `
  <p>正常なテキスト</p>
  <script>alert('xss')</script>
  <p><img src="javascript:alert('xss')" /></p>
  <p><a href="javascript:alert('xss')">悪意あるリンク</a></p>
  <p onmouseover="alert('xss')">ホバーで発火</p>
  <iframe src="https://evil.com"></iframe>
  <p><span style="color:red">スタイル付きテキスト</span></p>
  <div onclick="alert('xss')">クリックで発火</div>
`;

export const mixedHtml = `
  <h2>セクション見出し</h2>
  <p>正常な<a href="https://safe.com">リンク</a>と、
  <a href="javascript:alert(1)">危険なリンク</a>が混在</p>
  <table>
    <tr><th>列1</th><th>列2</th></tr>
    <tr><td>データ1</td><td>データ2</td></tr>
  </table>
`;

export const noHtml = 'プレーンテキストのみ';

export const emptyHtml = '';
