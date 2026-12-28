// 先生向けの読みもの(ブログ)。検索から来た先生に、LPとサンプルを見てもらうための記事。
// 公開スイッチは wrangler.toml の BLOG_PUBLIC。LP_PUBLIC も "true" のときだけ公開する(LPが準備中のまま記事だけ出さない)。
// 記事を足すときの決まり:
//  ・効果の数字(時間が半分など)、「学校のPCで使えます」は書かない(評価10件がたまるまで)
//  ・児童生徒の個人情報は、例文に入れない(架空の内容だけ)
//  ・確認できていないことは断定しない。出典があるものはリンクを付ける
import { layout, esc } from './pages.js';
import { COMPANY } from './company.js';
import { MORE_ARTICLES } from './blog-more.js';
import { MORE_ARTICLES_2 } from './blog-more2.js';
import { MORE_ARTICLES_3 } from './blog-more3.js';
import { MORE_ARTICLES_4 } from './blog-more4.js';
import { MORE_ARTICLES_5 } from './blog-more5.js';
import { MORE_ARTICLES_6 } from './blog-more6.js';
import { MORE_ARTICLES_7 } from './blog-more7.js';
import { MORE_ARTICLES_8 } from './blog-more8.js';
import { MORE_ARTICLES_9 } from './blog-more9.js';
import { MORE_ARTICLES_10 } from './blog-more10.js';
import { MORE_ARTICLES_11 } from './blog-more11.js';
import { MORE_ARTICLES_12 } from './blog-more12.js';
import { MORE_ARTICLES_13 } from './blog-more13.js';
import { MORE_ARTICLES_14 } from './blog-more14.js';
import { MORE_ARTICLES_15 } from './blog-more15.js';
import { MORE_ARTICLES_16 } from './blog-more16.js';
import { MORE_ARTICLES_17 } from './blog-more17.js';
import { MORE_ARTICLES_18 } from './blog-more18.js';
import { MORE_ARTICLES_19 } from './blog-more19.js';
import { MORE_ARTICLES_20 } from './blog-more20.js';
import { MORE_ARTICLES_21 } from './blog-more21.js';
import { MORE_ARTICLES_22 } from './blog-more22.js';
import { MORE_ARTICLES_23 } from './blog-more23.js';
import { MORE_ARTICLES_24 } from './blog-more24.js';
import { MORE_ARTICLES_25 } from './blog-more25.js';
import { MORE_ARTICLES_26 } from './blog-more26.js';
import { MORE_ARTICLES_27 } from './blog-more27.js';
import { MORE_ARTICLES_28 } from './blog-more28.js';

export const blogOpen = (env) => env.LP_PUBLIC === 'true' && env.BLOG_PUBLIC === 'true';

// 本文の書き方: 空行で段落を区切る。行頭が「## 」は見出し、「### 」は小見出し、「- 」は箇条書き、「> 」は例文(引用)。
// [文字](https://...) はリンク(https:// のみ)
const inline = (s) =>
  esc(s).replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, (_, text, href) => `<a href="${href}" rel="noopener">${text}</a>`);

export const renderBody = (src) =>
  src
    .trim()
    .split(/\n{2,}/)
    .map((block) => {
      const lines = block.split('\n');
      if (lines.every((l) => l.startsWith('- '))) return `<ul class="tips">${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;
      if (lines.every((l) => l.startsWith('> '))) return `<blockquote>${lines.map((l) => inline(l.slice(2))).join('<br>')}</blockquote>`;
      if (lines.length === 1 && lines[0].startsWith('## ')) return `<h2>${inline(lines[0].slice(3))}</h2>`;
      if (lines.length === 1 && lines[0].startsWith('### ')) return `<h3>${inline(lines[0].slice(4))}</h3>`;
      return `<p>${lines.map(inline).join('<br>')}</p>`;
    })
    .join('\n');

const BASE_ARTICLES = [
  {
    slug: 'gakkyu-tsushin-kakidashi',
    title: '学級通信の書き出し 季節別の例文12か月分',
    description: '学級通信の書き出しで手が止まる先生へ。4月〜3月の季節別の例文12か月分と、書き出しの型、書くときに気をつけたいことをまとめました。',
    date: '2026-11-25',
    body: `
学級通信の最初の一文で、手が止まる。そんな経験はありませんか。この記事では、4月から3月までの書き出しの例文と、書き出しの型をまとめました。そのまま使っても、ご自身の言葉に直して使っても構いません。

## 書き出しの基本の型

書き出しには、次の3つの型があります。

- 季節の型:季節の様子から入る。やわらかい印象になります。
- 出来事の型:最近の学級の出来事から入る。保護者が子どもの様子を想像しやすくなります。
- ひとことの型:先生の気持ちを短く伝える。親しみが生まれます。

迷ったら、季節の型で1文、出来事の型で1文、と続けると書きやすくなります。

## 月別の例文

### 4月

> 桜の花びらが舞うなか、新しい学年が始まりました。子どもたちの元気な声が、教室に戻ってきました。

### 5月

> 新緑がまぶしい季節になりました。新しい環境にも少しずつ慣れ、友だちとの笑顔が増えてきました。

### 6月

> 雨の日が続いていますが、教室では、雨の日ならではの遊びを楽しむ姿が見られます。

### 7月

> 夏の日差しが強くなってきました。1学期もあとわずかです。これまでの頑張りを、振り返る時期になりました。

### 8月(夏休み中に出す場合)

> 暑い日が続いています。お変わりなくお過ごしでしょうか。2学期に、元気な顔で会えることを楽しみにしています。

### 9月

> 夏休みが明け、教室に子どもたちの声が戻ってきました。それぞれの夏の思い出を、楽しそうに話してくれています。

### 10月

> 空が高く、秋の深まりを感じる季節になりました。行事が続く時期です。子どもたちの頑張る姿を、ぜひ見守ってください。

### 11月

> 朝晩の冷え込みが、少しずつ厳しくなってきました。体調を崩しやすい時期です。教室では、手洗い・うがいを続けています。

### 12月

> 今年も残りわずかとなりました。2学期のまとめの時期です。一人ひとりの成長を、あらためて感じています。

### 1月

> 新しい年が始まりました。本年も、どうぞよろしくお願いいたします。3学期は、学年のまとめの学期です。

### 2月

> 寒さの厳しい日が続いています。風邪などがはやりやすい時期です。ご家庭でも、体調管理にお気をつけください。

### 3月

> 春の足音が聞こえてきました。1年間を振り返ると、子どもたちの成長を、あらためて感じます。

例文はそのまま使えますが、ご自身の学級の出来事を1文足すと、より伝わります。

## 書き出しで気をつけたいこと

- 長くしすぎない:書き出しは2〜3文までにとどめます。
- 児童生徒の名前を出すときは配慮する:学校の方針に従い、本人・ご家庭の了承が必要な場合があります。
- 特定の子と比べない:誰かの成果だけを大きく取り上げると、保護者の受け取り方が変わります。
- 専門用語を避ける:保護者が読んですぐに分かる言葉を使います。

## 書き出しのあとの流れ

学級通信は、次の3つを決まった型で並べると、伝わりやすくなります。

- 学級の様子:最近の出来事を、具体的に書く
- これからの予定:行事や持ち物を、日付つきで書く
- 家庭へのお願い:お願いは短く、理由を添える
`,
    cta: '毎回の学級通信を、一から書くのは大変です。サクモンには、学級通信・行事のお知らせ・面談の案内など、保護者向けの文書のひな形があります。申し込む前に、見本を1つ見られます。',
  },
  {
    slug: 'ai-test-checklist',
    title: 'AIでテストを作るときの注意点 先生が確認する5つの場所',
    description: '生成AIでテストのたたき台を作るときに、先生が必ず確認したい5つの場所を、チェックリストにまとめました。AIの出力は、そのまま使わずに確認する前提で使います。',
    date: '2026-11-25',
    body: `
生成AIに、テストの問題を作ってもらう先生が増えています。ただし、AIが出した問題は、あくまで「たたき台」です。そのまま使うと、思わぬ誤りが紛れ込むことがあります。この記事では、使う前に先生が確認したい5つの場所を、チェックリストにしました。

## 先に知っておきたいこと

文部科学省の事例集には、AIで作った確認テストの下書きを、出したい問題の意図や形式を細かく入力し、できた下書きを全部チェックしたため、効率化になったのか疑問が残った、という学校の報告があります([出典:足立区立第十四中学校の事例](https://leadingdxschool.mext.go.jp/files/achieve_r5/ai/132121_15.pdf))。

AIを使えば楽になるとは限りません。確認の手間を見込んだうえで、「ゼロから書く」よりも「直す」ほうが向いている場面で使うのが現実的です。

## 確認する5つの場所

### 1. 答えが正しいか

計算問題や、年号・用語などは、必ず先生が解き直してください。AIが自分で解き直して、答えが合うかを確かめる方法(検算)もありますが、一致しても正しいとは限りません。

### 2. 授業で扱った内容と合っているか

授業で扱っていない範囲や、習っていない言葉が入っていないかを確認します。学年や教科書に合わせて、出題範囲を直してください。

### 3. 難しさと配点

問題が、学級の実態に合っているかを確認します。配点の合計や、記述式の採点基準も、先生ご自身で決めてください。

### 4. 教科書や問題集と似すぎていないか

既存の教材と似た問題が出ていないかを確認します。市販の問題集や教科書の問題を、そのまま写していないかも、見ておきましょう。

### 5. 個人情報を入れていないか

AIに入力する条件に、児童生徒の氏名・答案・成績など、個人が分かる情報を入れないでください。入力した内容は、外部のAIサービスに送られる場合があります。学校や自治体のルールも、あわせて確認してください。

## チェックリスト

- 答えを、先生が解き直した
- 授業で扱った範囲か確認した
- 難しさと配点を決めた
- 既存の教材と似ていないか確認した
- 個人情報を入力していない
- 学校・自治体の情報の取り扱いのルールを確認した

## AIは「下書き」として使う

AIが作る問題は、先生が確認して初めて、テストとして使えるものになります。時間を短縮できるかどうかは、教科や単元、確認の進め方によって変わります。まずは、小テストなど、影響の小さいところから試すのがおすすめです。
`,
    cta: 'サクモンには、テストのたたき台をAIで作る機能があります。画面で直して、Wordに出力できます。検算つきですが、一致しても正しいとは限りません。必ず先生が確認してお使いください。',
  },
];

export const ARTICLES = [...BASE_ARTICLES, ...MORE_ARTICLES, ...MORE_ARTICLES_2, ...MORE_ARTICLES_3, ...MORE_ARTICLES_4, ...MORE_ARTICLES_5, ...MORE_ARTICLES_6, ...MORE_ARTICLES_7, ...MORE_ARTICLES_8, ...MORE_ARTICLES_9, ...MORE_ARTICLES_10, ...MORE_ARTICLES_11, ...MORE_ARTICLES_12, ...MORE_ARTICLES_13, ...MORE_ARTICLES_14, ...MORE_ARTICLES_15, ...MORE_ARTICLES_16, ...MORE_ARTICLES_17, ...MORE_ARTICLES_18, ...MORE_ARTICLES_19, ...MORE_ARTICLES_20, ...MORE_ARTICLES_21, ...MORE_ARTICLES_22, ...MORE_ARTICLES_23, ...MORE_ARTICLES_24, ...MORE_ARTICLES_25, ...MORE_ARTICLES_26, ...MORE_ARTICLES_27, ...MORE_ARTICLES_28];

export const findArticle = (slug) => ARTICLES.find((a) => a.slug === slug) || null;

const jsonLd = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

const BLOG_CSS = `<style>blockquote{margin:0 0 14px;padding:12px 16px;background:var(--tint);border-left:4px solid var(--brand);border-radius:6px}.meta{font-size:13px;color:var(--sub);margin-bottom:18px}.cta{background:var(--card);border:2px solid var(--brand);border-radius:14px;padding:20px;margin:30px 0}article h2{margin-top:30px}article h3{margin-top:20px}</style>`;

const legalLinks = `<p><a href="/legal/tokushoho">特定商取引法に基づく表記</a>　<a href="/legal/terms">利用規約</a>　<a href="/legal/privacy">プライバシーポリシー</a></p>`;

export const blogIndexPage = (origin, legalOpen = false) =>
  layout(
    '先生向けの読みもの | サクモン',
    `${BLOG_CSS}<div class="hero" style="padding-top:8px">
<a class="back" href="/">← サクモンのトップへ</a>
<h1 style="font-size:26px">先生向けの読みもの</h1>
<p class="lead">学級通信や保護者へのお知らせ、テスト作りのヒントをまとめています。</p>
<ul class="list">${ARTICLES.map((a) => `<li><a href="/blog/${esc(a.slug)}">${esc(a.title)}<span>${esc(a.description)}</span></a></li>`).join('')}</ul>
</div>
<footer>運営:${esc(COMPANY.sellerName)}${legalOpen ? legalLinks : ''}</footer>`,
    {
      index: true,
      meta: `<meta name="description" content="学級通信や保護者へのお知らせ、テスト作りのヒントをまとめた、先生向けの読みものです。">\n<link rel="canonical" href="${esc(origin)}/blog">`,
    },
  );

export const articlePage = (a, origin, legalOpen = false, ai = false) => {
  const url = `${origin}/blog/${a.slug}`;
  const cta = a.slug === 'ai-test-checklist' && !ai ? 'サクモンには、学級通信や保護者へのお知らせのひな形があります。申し込む前に、見本を1つ見られます。' : a.cta;
  return layout(
    `${a.title} | サクモン`,
    `${BLOG_CSS}<div class="hero" style="padding-top:8px">
<a class="back" href="/blog">← 読みもの一覧</a>
<article>
<h1 style="font-size:26px">${esc(a.title)}</h1>
<p class="meta">${esc(a.date.replace('-', '年').replace('-', '月') + '日')}掲載 / 運営:${esc(COMPANY.sellerName)}</p>
${renderBody(a.body)}
</article>
<nav class="related"><h2 style="font-size:18px">ほかの読みもの</h2><ul class="list">${ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 4).map((x) => `<li><a href="/blog/${esc(x.slug)}">${esc(x.title)}</a></li>`).join('')}</ul></nav>
<div class="cta"><h2 style="margin-top:0">サクモン</h2>
<p>${esc(cta)}</p>
<p><a class="btn" href="/?src=blog">サクモンを見る</a> <a class="btn sub" href="/sample?src=blog">ひな形の見本を見る</a></p>
<p class="note">7日間無料体験・その後 月額1,980円(税込)・いつでも解約できます</p></div>
</div>
<footer>運営:${esc(COMPANY.sellerName)}${legalOpen ? legalLinks : ''}</footer>
${jsonLd({ '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.description, datePublished: a.date, inLanguage: 'ja', mainEntityOfPage: url, author: { '@type': 'Organization', name: COMPANY.sellerName }, publisher: { '@type': 'Organization', name: COMPANY.sellerName } })}`,
    {
      index: true,
      meta: `<meta name="description" content="${esc(a.description)}">\n<link rel="canonical" href="${esc(url)}">\n<meta property="og:type" content="article">\n<meta property="og:title" content="${esc(a.title)}">\n<meta property="og:description" content="${esc(a.description)}">\n<meta property="og:url" content="${esc(url)}">\n<meta name="twitter:card" content="summary">`,
    },
  );
};

export const sitemapXml = (origin) => {
  const urls = ['/', '/sample', '/blog', ...ARTICLES.map((a) => `/blog/${a.slug}`)];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${esc(origin + u)}</loc></url>`).join('\n')}\n</urlset>\n`;
};

export const robotsTxt = (origin) => `User-agent: *\nAllow: /\nDisallow: /m\nDisallow: /subscribe\nDisallow: /login\nDisallow: /recover\nDisallow: /success\n\nSitemap: ${origin}/sitemap.xml\n`;
