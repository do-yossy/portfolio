// 訪問の数え方。LP・見本・ブログのページを開かれた回数を、日(日本時間)・流入元・ページ・参照元サイト・国ごとに集計する。
// 個人を特定する情報(IPアドレス・Cookie・端末の情報)は保存しない。ロボットと確認用アクセス(curl など)は数えない。
// 失敗してもページの表示には影響させない(呼び出し側で握りつぶす)。

const BOT_RE = /bot|crawl|spider|slurp|curl|wget|python|java\/|go-http|okhttp|axios|node-fetch|headless|monitor|preview|scan|fetch|http-client|libwww|facebookexternalhit|embed|validator|lighthouse|uptime|pingdom/i;

// 数える対象のページ(GETで200を返したものだけ)
export const isCountedPath = (pathname) =>
  pathname === '/' || pathname === '/sample' || pathname === '/blog' || /^\/blog\/[a-z0-9-]+$/.test(pathname);

export const isBot = (ua) => !ua || BOT_RE.test(ua);

// 参照元は、サイト名(ホスト)だけを持つ。自分のサイトからの移動は「self」
export const refHostOf = (referer, selfHost) => {
  if (!referer) return '';
  try {
    const h = new URL(referer).hostname.toLowerCase().slice(0, 60);
    return h === selfHost ? 'self' : h;
  } catch {
    return '';
  }
};

// 日本時間の日付 YYYY-MM-DD
export const jstDay = (ms) => new Date(ms + 9 * 3600 * 1000).toISOString().slice(0, 10);

export function visitRow(request, url, now) {
  return {
    day: jstDay(now),
    src: (() => {
      const v = (url.searchParams.get('src') || '').toLowerCase();
      return /^[a-z0-9_-]{1,30}$/.test(v) ? v : '';
    })(),
    path: url.pathname,
    ref: refHostOf(request.headers.get('referer'), url.hostname),
    country: (request.cf && request.cf.country) || '',
  };
}

export async function recordVisit(db, row) {
  await db
    .prepare(
      `INSERT INTO page_views (day, src, path, ref, country, count) VALUES (?, ?, ?, ?, ?, 1)
       ON CONFLICT(day, src, path, ref, country) DO UPDATE SET count = count + 1`
    )
    .bind(row.day, row.src, row.path, row.ref, row.country)
    .run();
}
