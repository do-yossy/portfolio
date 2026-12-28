import { TEMPLATES, LEVELS, templatesByCategory } from './content.js';
import { COMPANY } from './company.js';

export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const LOGO_SVG = `<svg viewBox="0 0 32 32" width="30" height="30" role="img" aria-label="サクモン"><rect width="32" height="32" rx="8" fill="#15120d"/><path d="M8 6.5h11.5L24 11v14.5H8z" fill="#f4f2ec"/><path d="M19.5 6.5V11H24" fill="#d6d1c4"/><path d="M11 14h9M11 17.2h6M11 20.4h4" stroke="#15120d" stroke-width="1.5" stroke-linecap="round"/><circle cx="27.50" cy="23.40" r="2.5" fill="#fff" stroke="#e0371f" stroke-width="1.4"/><circle cx="26.24" cy="26.44" r="2.5" fill="#fff" stroke="#e0371f" stroke-width="1.4"/><circle cx="23.20" cy="27.70" r="2.5" fill="#fff" stroke="#e0371f" stroke-width="1.4"/><circle cx="20.16" cy="26.44" r="2.5" fill="#fff" stroke="#e0371f" stroke-width="1.4"/><circle cx="18.90" cy="23.40" r="2.5" fill="#fff" stroke="#e0371f" stroke-width="1.4"/><circle cx="20.16" cy="20.36" r="2.5" fill="#fff" stroke="#e0371f" stroke-width="1.4"/><circle cx="23.20" cy="19.10" r="2.5" fill="#fff" stroke="#e0371f" stroke-width="1.4"/><circle cx="26.24" cy="20.36" r="2.5" fill="#fff" stroke="#e0371f" stroke-width="1.4"/><circle cx="23.2" cy="23.4" r="3.4" fill="#fff" stroke="#e0371f" stroke-width="1.4"/><circle cx="23.2" cy="23.4" r="1.4" fill="none" stroke="#e0371f" stroke-width="1.2"/></svg>`;

const CSS = `
:root{--bg:#f4f2ec;--card:#fff;--ink:#15120d;--sub:#6c665d;--line:#e1ddd2;--brand:#e0371f;--brand-d:#c42e18;--tint:#efece4;--warn:#fff6e0;--warn-line:#ecd9a0;--ease:cubic-bezier(.19,1,.22,1);color-scheme:light}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font-family:'Noto Sans JP',system-ui,"Hiragino Sans","Yu Gothic UI","Yu Gothic",sans-serif;line-height:1.85;-webkit-text-size-adjust:100%;-webkit-font-smoothing:antialiased}
.wrap{max-width:800px;margin:0 auto;padding:0 20px}
header.top{padding:20px 0}
.logo{display:inline-flex;align-items:center;gap:9px;font-family:'Syne','Noto Sans JP',sans-serif;font-weight:800;font-size:20px;letter-spacing:-.01em;color:var(--ink);text-decoration:none}
.logo:after{content:".";color:var(--brand)}
.ey{font-family:'Syne','Noto Sans JP',sans-serif;font-weight:700;font-size:12px;letter-spacing:.3em;text-transform:uppercase;color:var(--brand-d);display:inline-flex;align-items:center;gap:12px;margin-bottom:14px}
.ey:before{content:"";width:30px;height:1.5px;background:var(--brand)}
h1{font-size:clamp(28px,6vw,42px);line-height:1.35;margin:0 0 16px;font-weight:800;letter-spacing:-.01em}
h2{font-size:24px;margin:0 0 14px;font-weight:800;letter-spacing:-.01em}
h3{font-size:17px;margin:0 0 6px}
p{margin:0 0 14px}
a{color:var(--ink);text-decoration-color:var(--brand);text-underline-offset:3px}
.hero{padding:30px 0 44px}
.lead{font-size:17px;color:var(--sub)}
.btn{position:relative;display:inline-flex;align-items:center;justify-content:center;background:var(--ink);color:var(--bg);text-decoration:none;font-weight:700;font-size:16px;line-height:1.4;padding:14px 30px;border-radius:50px;border:1.5px solid var(--ink);cursor:pointer;font-family:inherit;overflow:hidden;isolation:isolate;transition:color .3s,border-color .3s}
.btn:after{content:"";position:absolute;inset:0;background:var(--brand-d);transform:translateY(101%);transition:transform .45s var(--ease);z-index:-1}
.btn:hover:after{transform:translateY(0)}
.btn:hover{color:#fff;border-color:var(--brand-d)}
.btn.sub{background:transparent;color:var(--ink)}
.btn.sub:after{background:var(--ink)}
.btn.sub:hover{color:var(--bg);border-color:var(--ink)}
:focus-visible{outline:2px solid var(--ink);outline-offset:3px}
.note{font-size:14px;color:var(--sub)}
ul.tips{padding-left:1.3em;margin:0;display:flex;flex-direction:column;gap:6px}
ul.tips li{font-size:15px}
section{padding:30px 0}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px 20px}
.card h3{padding-left:10px;border-left:3px solid var(--brand);line-height:1.4}
.card p{margin:0;color:var(--sub);font-size:15px}
.steps{counter-reset:s;list-style:none;padding:0;margin:0}
.steps li{counter-increment:s;position:relative;padding:0 0 18px 48px}
.steps li:before{content:counter(s);position:absolute;left:0;top:0;width:34px;height:34px;border-radius:50%;background:var(--ink);color:var(--bg);text-align:center;line-height:34px;font-weight:700;font-family:'Space Grotesk','Noto Sans JP',sans-serif}
.price{background:var(--card);border:1px solid var(--ink);border-radius:16px;padding:28px;text-align:center}
.price .yen{font-family:'Space Grotesk','Noto Sans JP',sans-serif;font-size:46px;font-weight:700;color:var(--brand);line-height:1.2;letter-spacing:-.02em}
.price .yen small{font-size:16px;color:var(--sub);font-weight:400}
.price ul{list-style:none;padding:0;margin:14px auto 20px;display:inline-block;text-align:left}
.price li:before{content:"\\2713  ";color:var(--brand);font-weight:700}
details{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 18px;margin-bottom:10px}
summary{cursor:pointer;font-weight:700}
details p{margin:10px 0 0;color:var(--sub)}
footer{padding:28px 0 44px;border-top:1px solid var(--line);color:var(--sub);font-size:13px}
.panel{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:22px}
.urlbox{word-break:break-all;background:var(--tint);border-radius:8px;padding:12px 14px;font-size:14px;margin:12px 0}
.warn{background:var(--warn);border:1px solid var(--warn-line);border-radius:10px;padding:12px 16px;font-size:15px;margin:16px 0}
.list{list-style:none;padding:0;margin:0}
.list a{display:block;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 18px;margin-bottom:10px;color:var(--ink);text-decoration:none;transition:border-color .3s}
.list a:hover{border-color:var(--ink)}
.list span{display:block;font-size:13px;color:var(--sub)}
pre.tpl{white-space:pre-wrap;word-break:break-word;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px;font:inherit;margin:0 0 16px}
.back{display:inline-block;margin:6px 0 14px;color:var(--ink);text-decoration:underline;text-decoration-color:var(--brand);text-underline-offset:4px;font-size:15px}
`;

const SCRIPT = `
document.querySelectorAll('[data-copy]').forEach(function(b){
  b.addEventListener('click',function(){
    var t=document.querySelector(b.getAttribute('data-copy'));
    var s=t.innerText||t.textContent;
    var done=function(){var o=b.textContent;b.textContent='コピーしました';setTimeout(function(){b.textContent=o},1800)};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(s).then(done,function(){})}
    else{var r=document.createRange();r.selectNodeContents(t);var g=getSelection();g.removeAllRanges();g.addRange(r);try{document.execCommand('copy');done()}catch(e){}}
  });
});`;

export const layout = (title, inner, { index = false, script = false, meta = '', full = false } = {}) => `<!doctype html>
<html lang="ja"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${index ? '' : '<meta name="robots" content="noindex">'}${meta}
<title>${esc(title)}</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2032%2032%22%3E%3Crect%20width%3D%2232%22%20height%3D%2232%22%20rx%3D%228%22%20fill%3D%22%2315120d%22/%3E%3Cpath%20d%3D%22M8%206.5h11.5L24%2011v14.5H8z%22%20fill%3D%22%23f4f2ec%22/%3E%3Cpath%20d%3D%22M19.5%206.5V11H24%22%20fill%3D%22%23d6d1c4%22/%3E%3Cpath%20d%3D%22M11%2014h9M11%2017.2h6M11%2020.4h4%22%20stroke%3D%22%2315120d%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22/%3E%3Ccircle%20cx%3D%2227.50%22%20cy%3D%2223.40%22%20r%3D%222.5%22%20fill%3D%22%23fff%22%20stroke%3D%22%23e0371f%22%20stroke-width%3D%221.4%22/%3E%3Ccircle%20cx%3D%2226.24%22%20cy%3D%2226.44%22%20r%3D%222.5%22%20fill%3D%22%23fff%22%20stroke%3D%22%23e0371f%22%20stroke-width%3D%221.4%22/%3E%3Ccircle%20cx%3D%2223.20%22%20cy%3D%2227.70%22%20r%3D%222.5%22%20fill%3D%22%23fff%22%20stroke%3D%22%23e0371f%22%20stroke-width%3D%221.4%22/%3E%3Ccircle%20cx%3D%2220.16%22%20cy%3D%2226.44%22%20r%3D%222.5%22%20fill%3D%22%23fff%22%20stroke%3D%22%23e0371f%22%20stroke-width%3D%221.4%22/%3E%3Ccircle%20cx%3D%2218.90%22%20cy%3D%2223.40%22%20r%3D%222.5%22%20fill%3D%22%23fff%22%20stroke%3D%22%23e0371f%22%20stroke-width%3D%221.4%22/%3E%3Ccircle%20cx%3D%2220.16%22%20cy%3D%2220.36%22%20r%3D%222.5%22%20fill%3D%22%23fff%22%20stroke%3D%22%23e0371f%22%20stroke-width%3D%221.4%22/%3E%3Ccircle%20cx%3D%2223.20%22%20cy%3D%2219.10%22%20r%3D%222.5%22%20fill%3D%22%23fff%22%20stroke%3D%22%23e0371f%22%20stroke-width%3D%221.4%22/%3E%3Ccircle%20cx%3D%2226.24%22%20cy%3D%2220.36%22%20r%3D%222.5%22%20fill%3D%22%23fff%22%20stroke%3D%22%23e0371f%22%20stroke-width%3D%221.4%22/%3E%3Ccircle%20cx%3D%2223.2%22%20cy%3D%2223.4%22%20r%3D%223.4%22%20fill%3D%22%23fff%22%20stroke%3D%22%23e0371f%22%20stroke-width%3D%221.4%22/%3E%3Ccircle%20cx%3D%2223.2%22%20cy%3D%2223.4%22%20r%3D%221.4%22%20fill%3D%22none%22%20stroke%3D%22%23e0371f%22%20stroke-width%3D%221.2%22/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;900&family=Space+Grotesk:wght@500;700&family=Syne:wght@700;800&display=swap">
<style>${CSS}</style></head><body>
${full ? inner : `<div class="wrap"><header class="top"><a class="logo" href="/">${LOGO_SVG}<span>サクモン</span></a></header>
${inner}
</div>`}${script ? `<script>${SCRIPT}</script>` : ''}</body></html>`;

export const html = (body, status = 200, headers = {}) =>
  new Response(body, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', ...headers } });

// 法務ページは、会社情報がそろって公開スイッチが入るまで出さない。そのあいだはリンクも出さない
const legalLinks = `<p><a href="/legal/tokushoho">特定商取引法に基づく表記</a>　<a href="/legal/terms">利用規約</a>　<a href="/legal/privacy">プライバシーポリシー</a></p>`;

const LP_DESC = '学級通信や保護者へのお知らせのひな形32点と、AIで作るテストのたたき台。スマホ・パソコンで使えて、画面で直してWordに出せます。7日間無料体験・その後 月額1,980円(税込)。';
const LP_TITLE = 'サクモン | 学級通信・保護者へのお知らせとテストのたたき台(先生向け)';

// 検索結果に出るQ&A。ページに見えている「よくある質問」の文と同じ内容だけを入れる(違う内容を構造化データだけに入れない)
const FAQ_LD = [
  ['料金はいつ請求されますか?', 'お申し込みの時点では、請求されません(クレジットカードの登録は必要です)。7日間の無料体験のあと、選んだプラン(月額1,980円、または年間21,780円。税込)が自動で請求され、以後、月額は毎月、年間は1年ごとに、同じ日に自動で更新されます。'],
  ['支払い方法は?', 'クレジットカードです。決済は Stripe を通じて行われ、カード番号はサクモンには保存されません。'],
  ['複数の端末で使えますか?', '同じ契約で使える端末は、最大3台までです。'],
];
const ldJson = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\u003c')}</script>`;

const lpMeta = (origin) => {
  const canon = origin ? `<link rel="canonical" href="${esc(origin)}/">\n<meta property="og:url" content="${esc(origin)}/">\n` : '';
  return `<meta name="description" content="${esc(LP_DESC)}">\n${canon}<meta property="og:type" content="website">\n<meta property="og:title" content="${esc(LP_TITLE)}">\n<meta property="og:description" content="${esc(LP_DESC)}">\n<meta property="og:locale" content="ja_JP">\n<meta name="twitter:card" content="summary">`;
};
const lpLd = (origin) =>
  ldJson({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ_LD.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }) +
  ldJson({ '@context': 'https://schema.org', '@type': 'Organization', name: COMPANY.sellerName, url: 'https://www.social-quality.com/', ...(origin ? { makesOffer: { '@type': 'Offer', name: 'サクモン', url: origin + '/', price: '1980', priceCurrency: 'JPY' } } : {}) });

const contactLink = `<p><a href="/contact">お問い合わせ</a></p>`;
const contactAnchor = `<a href="/contact">お問い合わせフォーム</a>`;

// メール送信(Resend)が設定されているか。設定されると、メールの確認コードのログインに自動で切り替わる。未設定のあいだは、問い合わせ経由の手動の復旧を案内する
export const mailLoginOn = (env) => !!(env.RESEND_API_KEY && env.MAIL_FROM);

// src: 流入元の目印(note・threads など)。申込ボタンと見本ページに引き継ぎ、Stripe の契約に記録する
const LP_CSS = `<style>
html{scroll-behavior:smooth}
.lp a:not(.btn){color:inherit}
.lp a.btn{color:var(--bg)}.lp a.btn:hover{color:#fff}.lp a.btn.sub{color:var(--ink)}.lp a.btn.sub:hover{color:var(--bg)}
.disp{font-family:'Syne','Noto Sans JP',sans-serif;font-weight:800;letter-spacing:-.025em}
.lp .btn.sm{padding:9px 20px;font-size:14px}
.lp-hd{position:sticky;top:0;z-index:50;background:rgba(244,242,236,.92);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
.lp-hd-in{max-width:1080px;margin:0 auto;padding:12px 20px;display:flex;align-items:center;gap:20px}
.lp-brand{display:inline-flex;align-items:center;gap:9px;font-family:'Syne','Noto Sans JP',sans-serif;font-weight:800;font-size:21px;text-decoration:none;color:var(--ink);letter-spacing:-.01em}
.lp-brand i{color:var(--brand);font-style:normal}
.lp-brand svg,.logo svg{width:36px;height:36px;flex:none}
.lp-sub{font-size:11px;font-weight:700;color:var(--brand-d);border:1px solid var(--brand);border-radius:20px;padding:1px 10px;letter-spacing:.04em;white-space:nowrap}
.lp-nav{display:flex;gap:20px;margin-left:auto;font-size:14px;font-weight:500}
.lp-nav a{text-decoration:none;padding:4px 0}
.lp-nav a:hover{color:var(--brand)}
@media (max-width:760px){.lp-nav{display:none}.lp-hd .btn{margin-left:auto}}
.lp-in{max-width:1080px;margin:0 auto;padding:0 20px}
.lp-hero{text-align:center;padding:56px 0 20px;position:relative;overflow:hidden}
.lp-hero:before{content:"";position:absolute;right:-6%;top:40px;width:380px;height:380px;border-radius:50%;background:rgba(224,55,31,.14);filter:blur(80px);z-index:0}
.lp-hero>*{position:relative;z-index:1}
.lp-kicker{font-size:14px;color:var(--sub);margin-bottom:14px}
.lp-tag{display:inline-block;background:var(--brand);color:#fff;font-weight:700;font-size:12px;padding:2px 12px;border-radius:20px;margin-right:10px;letter-spacing:.06em}
.lp-hero h1{font-family:'Syne','Noto Sans JP',sans-serif;font-weight:900;font-size:clamp(28px,5.2vw,54px);line-height:1.25;letter-spacing:-.02em;margin:0 0 22px;text-wrap:balance}
.lp-hero h1 em{font-style:normal;color:var(--brand)}
.lp-hero .lead{max-width:640px;margin:0 auto 24px}
.lp-cta{display:flex;gap:16px;align-items:center;justify-content:center;flex-wrap:wrap;margin-bottom:14px}
.lp-cta .lnk{font-weight:700;font-size:15px;text-decoration:underline;text-decoration-color:var(--brand);text-underline-offset:6px}
.lp-hero .note{max-width:640px;margin:0 auto 10px}
.lp-price1{font-size:15px;color:var(--sub)}
.lp-price1 b{font-family:'Space Grotesk','Noto Sans JP',sans-serif;font-size:26px;color:var(--ink);letter-spacing:-.02em}
.win{background:var(--card);border:1px solid var(--line);border-radius:16px;box-shadow:0 22px 56px rgba(21,18,13,.13);overflow:hidden;text-align:left}
.win-bar{display:flex;align-items:center;gap:7px;padding:11px 16px;background:#faf8f3;border-bottom:1px solid var(--line);font-size:12px;color:var(--sub);font-weight:700}
.win-bar i{width:9px;height:9px;border-radius:50%;background:#dcd8cd;display:inline-block}
.win-bar i:first-child{background:var(--brand)}
.win-bar span{margin-left:8px}
.win-body{padding:26px 30px}
.doc{font-family:"Noto Serif JP","Yu Mincho","Hiragino Mincho ProN",serif;font-size:15px;line-height:2}
.doc h4{font-size:19px;text-align:center;margin:0 0 14px;letter-spacing:.06em}
.doc p{margin:0 0 8px}
.doc .box{border:1px solid var(--ink);padding:10px 16px;margin:12px 0}
.doc b,.fill{color:var(--brand);font-weight:700}
.doc .r{text-align:right}
.hero-mock{position:relative;max-width:820px;margin:34px auto 90px}
.float{position:absolute;left:-26px;bottom:-72px;width:250px;background:var(--card);border:1px solid var(--line);border-radius:14px;box-shadow:0 16px 40px rgba(21,18,13,.16);padding:14px 16px;text-align:left}
.float h5{font-family:'Syne','Noto Sans JP',sans-serif;font-size:11px;letter-spacing:.2em;color:var(--brand-d);margin:0 0 6px}
.float div{display:flex;justify-content:space-between;font-size:13px;font-weight:700;padding:6px 0;border-top:1px solid var(--line)}
.float div span{color:var(--sub);font-weight:500}
@media (max-width:760px){.float{position:static;width:auto;margin-top:14px}}
.mq-wrap{overflow:hidden;white-space:nowrap;padding:16px 0;background:var(--ink);color:var(--bg);margin-top:56px}
.mq{display:inline-block;animation:mq 34s linear infinite;font-family:'Syne','Noto Sans JP',sans-serif;font-weight:800;font-size:22px}
.mq span{margin:0 22px}.mq .d{color:var(--brand)}
@keyframes mq{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.mq{animation:none}}
.stats{background:var(--ink);color:var(--bg);border-radius:22px;padding:42px 36px;display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:26px;margin:70px 0 30px}
.stats .n{font-family:'Space Grotesk','Noto Sans JP',sans-serif;font-weight:700;font-size:clamp(38px,6vw,58px);line-height:1.1;color:var(--brand);letter-spacing:-.03em}
.stats .n small{font-size:.42em;color:var(--bg);margin-left:4px}
.stats .l{font-size:13px;color:#b9b3a7;margin-top:6px}
.feat{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center;padding:64px 0}
.feat.rev .feat-txt{order:2}
.feat .ey{margin-bottom:10px}
.feat h2{font-family:'Syne','Noto Sans JP',sans-serif;font-weight:800;font-size:clamp(28px,4.4vw,42px);line-height:1.25;letter-spacing:-.02em;margin:0 0 16px}
.feat p.t{color:var(--sub);margin-bottom:14px}
.chk{list-style:none;padding:0;margin:0}
.chk li{padding:11px 0 11px 30px;border-top:1px solid var(--line);position:relative;font-size:15px}
.chk li:last-child{border-bottom:1px solid var(--line)}
.chk li:before{content:"\\2713";position:absolute;left:4px;color:var(--brand);font-weight:700}
.band{background:#fff}
@media (max-width:820px){.feat{grid-template-columns:1fr;gap:30px;padding:44px 0}.feat.rev .feat-txt{order:0}}
.sec{padding:58px 0}
.sec>h2,.sec-h{font-family:'Syne','Noto Sans JP',sans-serif;font-weight:800;font-size:clamp(26px,4vw,38px);letter-spacing:-.02em;margin:0 0 20px}
.flow{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px}
.flow .st{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:24px}
.flow .st b{display:inline-flex;width:34px;height:34px;border-radius:50%;background:var(--brand);color:#fff;align-items:center;justify-content:center;font-family:'Space Grotesk',sans-serif;margin-bottom:10px}
.flow .st h3{margin:0 0 6px}
.ba{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.ba>div{border:1px solid var(--line);border-radius:12px;padding:14px 16px;font-size:14px;line-height:1.9;background:#fff}
.ba .h{font-size:11px;font-weight:700;letter-spacing:.1em;color:var(--sub);margin-bottom:6px}
.ba .af{border-color:var(--brand)}
@media (max-width:520px){.ba{grid-template-columns:1fr}}
.chip{display:inline-block;font-size:12px;background:var(--tint);border-radius:20px;padding:3px 12px;font-weight:700;color:var(--sub)}
.peek-t h4{font-size:16px;text-align:center;margin:0 0 4px}
details.cat{padding:0;overflow:hidden}
details.cat summary{padding:14px 18px;display:flex;justify-content:space-between;gap:12px}
details.cat summary span{color:var(--sub);font-weight:400;font-size:14px}
details.cat .grid{padding:0 14px 14px}
details.notes{background:transparent;border-style:dashed}
.price-card{max-width:640px;margin:0 auto}
#price>h2{text-align:center}
.lp-foot{border-top:1px solid var(--line);margin-top:30px;padding:30px 0 50px;color:var(--sub);font-size:13px}
</style>`;

export const landing = (legalOpen = false, src = '', mail = true, ai = false, blog = [], origin = '') => {
  const q = src ? '?src=' + encodeURIComponent(src) : '';
  const cats = templatesByCategory();
  const win = (label, inner) => `<div class="win"><div class="win-bar"><i></i><i></i><i></i><span>${label}</span></div><div class="win-body">${inner}</div></div>`;
  const mq = cats.map((g) => `<span>${esc(g.category)}</span><span class="d">✦</span>`).join('') + `<span>保護者へのお知らせ</span><span class="d">✦</span>`;
  const docInterview = `<div class="doc"><h4>個人面談のお知らせ</h4><p>保護者の皆様へ</p><p>日ごろより、本学級の教育活動にご理解とご協力をいただき、ありがとうございます。下記のとおり、個人面談を行います。</p><div class="box">日時:<b>{{ 月 }}</b>月<b>{{ 日 }}</b>日(<b>{{ 曜 }}</b>)から、各<b>{{ 15 }}</b>分程度<br>場所:<b>{{ 教室名 }}</b></div><p>同封の希望調査票を、<b>{{ 提出日 }}</b>までにご提出ください。</p></div>`;
  return layout(
    LP_TITLE,
    `${LP_CSS}<div class="lp">
<header class="lp-hd"><div class="lp-hd-in"><a class="lp-brand" href="/">${LOGO_SVG}<span>サクモン<i>.</i></span></a><span class="lp-sub">教師の味方</span>
<nav class="lp-nav"><a href="#features">特長</a><a href="#flow">使い方</a><a href="#list">ひな形一覧</a><a href="#price">料金</a><a href="#faq">よくある質問</a>${blog.length ? '<a href="/blog">読みもの</a>' : ''}</nav>
<a class="btn sm" href="/subscribe${q}">7日間無料</a></div></header>

<section class="lp-hero"><div class="lp-in">
<p class="lp-kicker"><span class="lp-tag">教師の味方</span>学校の先生のための、文書づくりサービス</p>
<h1>学級通信も、保護者へのお知らせも。<br><em>ゼロから書かない。</em></h1>
<p class="lead">サクモンは、保護者向けの文書の「書き出し」を用意する、先生のためのひな形集です。ひな形を開いて、{{ }} の部分を書き換えるだけで、文面ができあがります。</p>
<div class="lp-cta"><a class="btn" href="/subscribe${q}">7日間の無料体験を始める</a><a class="lnk" href="/sample${q}">ひな形の見本を見る →</a></div>
<p class="note">7日間無料体験(お申し込みから7日後に最初の請求)・その後 月額1,980円 または 年間21,780円(税込・自動更新)・いつでも解約できます</p>
<p class="lp-price1">月額 <b>1,980円</b> / 年間 <b>21,780円</b>(税込・年間は1か月分お得)／最初の7日間は無料</p>
<div class="hero-mock">${win('画面の見本(表示はサンプルです)', docInterview)}
<div class="float"><h5>ひな形の分類</h5>${cats.slice(0, 5).map((g) => `<div>${esc(g.category)}<span>${g.items.length}点</span></div>`).join('')}</div></div>
</div></section>

<div class="mq-wrap"><div class="mq">${mq}${mq}</div></div>

<div class="lp-in">
<div class="stats"><div><div class="n">${TEMPLATES.length}<small>点</small></div><div class="l">文書のひな形</div></div><div><div class="n">${cats.length}<small>分類</small></div><div class="l">学級経営・行事・面談・テストなど</div></div><div><div class="n">1,980<small>円</small></div><div class="l">月額(税込)</div></div><div><div class="n">7<small>日間</small></div><div class="l">無料体験</div></div></div>
</div>

<div id="features">
<div class="lp-in"><div class="feat"><div class="feat-txt"><div class="ey">01 — ひな形</div><h2>書き出しから、<br>用意してある。</h2>
<p class="t">学級通信、行事、面談、連絡帳の返信など、保護者向けの文書のひな形が${TEMPLATES.length}点。どのひな形にも、使う場面の説明、記入例(架空の内容)、書き方のポイントが付いています。</p>
<ul class="chk"><li>学級経営・連絡・行事・面談・保護者会・テストなど、${cats.length}分類</li><li>使う場面と、書き方のポイントつき</li><li>記入例は架空の内容です</li></ul></div>
${win('ひな形の画面(表示はサンプルです)', `<div class="peek-t"><span class="chip">面談・家庭訪問</span><p style="margin:12px 0 2px;font-weight:700;text-align:center">使う場面</p><p class="note" style="text-align:center">個人面談の日程・場所・時間・希望の出し方を、保護者に伝えるとき</p></div>${docInterview}`)}</div></div>

<div class="band"><div class="lp-in"><div class="feat rev"><div class="feat-txt"><div class="ey">02 — 書き換える</div><h2>赤い部分を、<br>書き換えるだけ。</h2>
<p class="t">ひな形の {{ }} の部分を、ご自身の学級の内容に書き換えます。書き換えた文面は、コピーして、お使いの形で保存できます。</p>
<ul class="chk"><li>書き換える場所が、一目で分かります</li><li>ひな形のページには、文字を入力する欄がありません</li><li>書き換えた内容が、サクモンに送られることはありません(ご契約のメールアドレスなどは除きます)</li></ul></div>
${win('書き換えのイメージ(表示はサンプルです)', `<div class="ba"><div><div class="h">ひな形</div>日時:<span class="fill">{{ 月 }}</span>月<span class="fill">{{ 日 }}</span>日(<span class="fill">{{ 曜 }}</span>)<br>場所:<span class="fill">{{ 教室名 }}</span></div><div class="af"><div class="h">書き換えたあと(架空)</div>日時:12月10日(水)<br>場所:2年1組 教室</div></div>`)}</div></div></div>

${ai ? `<div class="lp-in"><div class="feat"><div class="feat-txt"><div class="ey">03 — テストのたたき台(AI)</div><h2>テストも、<br>たたき台から。</h2>
<p class="t">テストの種類(定期テスト・小テスト・漢字テスト・計算テスト・宿題プリント)と、校種・教科・学年・単元を選ぶと、問題用紙・解答用紙・模範解答と採点基準・配点表の「たたき台」を作ります。</p>
<ul class="chk"><li>画面で直してから、Wordで出力できます</li><li>AIが問題を解き直して、答えが合うかを確かめます(検算)</li><li>内容の正しさ・難しさ・配点は、先生が確認してください</li></ul></div>
${win('たたき台の画面(表示はサンプルです)', `<p style="margin:0 0 8px"><span class="chip">小テスト・中学校 数学 2年・100点満点</span></p><div class="doc" style="font-size:14px"><h4 style="font-size:16px">中2数学 一次関数 小テスト(見本・仮)</h4><p><b style="color:var(--ink)">問1(30点)</b> 一次関数 y = 2x + 1 で、x = 3 のときの y の値を求めなさい。 <span class="chip">検算:一致(正しいとは限りません)</span></p><p><b style="color:var(--ink)">問2(30点)</b> 傾きが 3 で、点(1, 2)を通る直線の式を求めなさい。</p></div>`)}</div>
<div class="panel" style="margin-bottom:30px">
<h2 style="font-size:22px;margin:0 0 12px">テストのたたき台を作る(AI)</h2>
<p>テストの種類(定期テスト・小テスト・漢字テスト・計算テスト・宿題プリント)と、校種・教科・学年・単元を選ぶと、問題用紙・解答用紙・模範解答と採点基準・配点表の「たたき台」を作ります。</p>
<ul>
<li>作ったたたき台は、画面で直してから、Wordで出力できます。スマホでは、印刷用のページから、PDFとして保存もできます。</li>
<li>AIが問題を解き直して、答えが合うかを確かめます(検算)。記述式の長い答えなど、比べられない問題もあります。検算で一致しても、正しいとは限りません。内容の正しさ・難しさ・配点は、先生が確認してください。教科書の問題と似ていないかも、ご確認ください。</li>
<li>作成できる回数は、1か月に15回までです(毎月1日に戻ります)。たたき台が返らなかった回(作成に失敗した回)は、数えません。</li>
</ul>
<h3 style="margin:18px 0 8px">外部のAIサービスへの送信</h3>
<p>入力した条件(校種・教科・学年・単元・追加の条件)は、作成のために、外部のAIサービス(Anthropic, PBC)に送信されます。児童生徒の氏名・答案・成績など、個人が分かる情報は、入力しないでください。入力した条件も、作った内容も、サクモンのサーバーには保存しません(保存するのは、作成回数と処理量、評価の選択結果(会員の識別子・テストの種類・日時とともに)です)。${legalOpen ? '詳しくは、プライバシーポリシーをご覧ください。' : ''}</p>
</div></div>
` : ''}</div>

<div class="lp-in"><section class="sec" id="flow">
<h2>使い方は3ステップ</h2>
<div class="flow">
<div class="st"><b>1</b><h3>申し込む</h3><p>クレジットカードで月額プランに申し込みます。最初の7日間は無料です。</p></div>
<div class="st"><b>2</b><h3>ひな形を開く</h3><p>申し込み後、そのブラウザで会員ページが開きます。使いたいひな形を選びます。</p></div>
<div class="st"><b>3</b><h3>書き換えてコピー</h3><p>{{ }} の部分を、ご自身の学級の内容に書き換えます。</p></div>
</div>
</section>

<section class="sec" id="list">
<h2>こんなひな形が入っています(全${TEMPLATES.length}点)</h2>
<p class="note" style="margin-bottom:10px">どのひな形にも、使う場面の説明、記入例(架空の内容)、書き方のポイントが付いています。分類をタップすると、一覧が開きます。</p>
${cats.map((g) => `<details class="cat"><summary>${esc(g.category)}<span>${g.items.length}点</span></summary><div class="grid">${g.items.map((t) => `<div class="card"><h3>${esc(t.title)}</h3><p>${esc(t.use)}</p></div>`).join('')}</div></details>`).join('')}
</section>

<section class="sec">
<details class="notes"><summary>ご利用の前に(学校での使い方・個人情報について)</summary>
<p class="note">スマホやパソコンで作れます。作ったWordやPDFを学校に持ち込むかどうか、持ち込み方(自分宛メール・コンビニのネットプリント・学校のパソコンで開いて印刷など)は、所属校・自治体の情報セキュリティの方針に従ってください。学校のパソコンで使うことが禁止されている場合があります。認められているか分からないときは、学校に持ち込まず、ご自身の端末で使うだけにしてください。</p>
<p class="note">ひな形は、ご自身で確認して書き換えてお使いください。児童・保護者の個人情報(病名など)の取り扱いは、所属校・自治体のルールに従ってください。ひな形のページには文字を入力する欄がなく、{{ }} を書き換えた内容がサクモンに送られることはありません(ご契約のメールアドレスなどは除きます)。</p>
</details>
</section>

${blog.length ? `<section class="sec">
<h2>先生向けの読みもの</h2>
<ul class="list">${blog.map((a) => `<li><a href="/blog/${esc(a.slug)}">${esc(a.title)}</a></li>`).join('')}</ul>
<p><a href="/blog">読みもの一覧へ →</a></p>
</section>

` : ''}<section class="sec" id="price">
<h2>料金</h2>
<div class="price price-card">
<div class="yen">1,980円<small>／月(税込)・7日間無料体験</small></div>
<p style="margin:6px 0 0;font-size:17px">または <b>年間プラン 21,780円／年(税込)</b>(月あたり1,815円・<b>1か月分お得</b>)</p>
<ul><li>すべてのひな形が使えます</li>${ai ? '<li>テストのたたき台の作成は、1か月に15回まで</li>' : ''}<li>最初の7日間は無料(体験期間中に解約すれば、料金はかかりません)</li><li>いつでも解約できます</li></ul>
<div><a class="btn" href="/subscribe${q}">7日間の無料体験を始める</a></div>
<details class="notes" style="text-align:left;margin-top:18px"><summary>請求・解約・返金の詳しい条件</summary><ul class="tips" style="margin-top:10px"><li>お申し込みから7日後に、選んだプラン(月額1,980円、または年間21,780円。税込)が自動で請求され、以後、月額は毎月、年間は1年ごとに、同じ日に自動で更新されます</li><li>解約後も、お支払い済みの請求期間の終わりまで使えます</li><li>お支払い済みの料金の返金はありません(ただし、当社の責めで連続7日以上ご利用いただけなかった場合は、直近にお支払いいただいた1か月分の料金を返金します)</li></ul></details>
</div>
</section>

<section class="sec" id="faq">
<h2>よくある質問</h2>
<details><summary>料金はいつ請求されますか?</summary><p>お申し込みの時点では、請求されません(クレジットカードの登録は必要です)。7日間の無料体験のあと、選んだプラン(月額1,980円、または年間21,780円。税込)が自動で請求され、以後、月額は毎月、年間は1年ごとに、同じ日に自動で更新されます。体験期間中(お申し込みから7日が経つ前)に、会員ページから解約すれば、料金はかかりません。請求のあとに解約しても、お支払い済みの1か月分は返金されません(解約後も、その請求期間の終わりまでは使えます)。</p></details>
${ai ? '<details><summary>テストのたたき台は、保存されますか?</summary><p>作った内容も、入力した条件も、サクモンのサーバーには保存されません。画面を閉じると消えるので、閉じる前に、Wordに出力してください。</p></details><details><summary>テストのたたき台は、何回まで作れますか?</summary><p>1か月に15回までです(毎月1日に戻ります)。たたき台が返らなかった回(作成に失敗した回)は、数えません。</p></details>' : ''}<details><summary>支払い方法は?</summary><p>クレジットカードです。決済は Stripe を通じて行われ、カード番号はサクモンには保存されません。</p></details>
<details><summary>解約はどうすればいいですか?</summary><p>申し込み後のあなた専用ページに、解約・支払い方法の変更・請求書の確認へのリンクがあります。いつでも、ご自身で手続きできます。解約しても、お支払い済みの請求期間の終わり(無料体験中の場合は、体験の終わり)までは利用できます。次回の請求を避けるには、請求日の前までに解約の手続きを完了してください(最初の請求は、お申し込みから7日後(お申し込みと同じ時刻)です。確実に避けるには、前日までに解約してください)。</p></details>
<details><summary>ログインは必要ですか?</summary><p>パスワードはありません。お申し込みをしたブラウザは、会員として使えます(会員証の有効期間は最長1年です)。${mail ? '別の端末や、ブラウザのデータを消した後は、お申し込みのメールアドレスに届く6桁の確認コードでログインできます。' : '別の端末で使いたいときや、ブラウザのデータを消したときは、' + contactAnchor + 'からご連絡ください。ご本人の確認のうえ、入り直しのためのリンクをお送りします。新しくお申し込みをする前に、必ずご連絡ください(二重のご請求を防ぐためです)。'}</p></details>
<details><summary>複数の端末で使えますか?</summary><p>同じ契約で使える端末は、最大3台までです。4台目で使い始めると、最も古い端末の利用が終了します。</p></details>
</section>

<footer class="lp-foot">${legalOpen ? legalLinks + contactLink : ''}© サクモン</footer>
</div></div>${lpLd(origin)}`,
    { index: true, meta: lpMeta(origin), full: true },
  );
};

// 申し込む前に見られる、ひな形の見本(集客用に共有できるページ)
export const SAMPLE_ID = 'gakkyu-tsushin';
export const samplePage = (t, src = '', legalOpen = false, origin = '') => {
  const q = src ? '?src=' + encodeURIComponent(src) : '';
  const meta = '<meta name="description" content="サクモンのひな形の見本です。{{ }} の部分を書き換えてお使いいただけます。">\n<meta property="og:type" content="website">\n<meta property="og:title" content="ひな形の見本 | サクモン">\n<meta name="twitter:card" content="summary">' + (origin ? `
<link rel="canonical" href="${esc(origin)}/sample">` : '');
  return layout(
    `ひな形の見本 | サクモン`,
    `<div class="hero" style="padding-top:8px">
<a class="back" href="/${q}">← サクモンのトップへ</a>
<h1 style="font-size:26px">ひな形の見本:${esc(t.title)}</h1>
<p class="note">サクモンのひな形の見本です。{{ }} の部分を、ご自身の内容に書き換えてお使いください。児童・保護者の個人情報(病名など)は、所属校・自治体のルールに従って取り扱ってください。</p>
<pre class="tpl" id="tpl">${esc(t.body)}</pre>
<button class="btn" type="button" data-copy="#tpl">文面をコピー</button>
<details style="margin-top:14px"><summary>記入例を見る(架空の内容)</summary><pre class="tpl" id="ex" style="margin-top:10px">${esc(t.example)}</pre></details>
<section><h2>ほかのひな形も使いたい方へ</h2>
<p>サクモンには、この見本を含めて${TEMPLATES.length}点のひな形があります。月額1,980円(税込)。7日間の無料体験のあと、自動で請求され、以後、毎月同じ日に自動で更新します。解約は、次回の請求日の前までに手続きしてください。お支払い済みの料金の返金はありません。ただし、当社の責めで連続7日以上ご利用いただけなかった場合は、直近にお支払いいただいた1か月分の料金を返金します。</p>
<p><a class="btn" href="/subscribe${q}">月額プランに申し込む</a></p></section>
<footer>運営:${esc(COMPANY.sellerName)}${legalOpen ? legalLinks + contactLink : ''}</footer>
</div>`,
    { index: true, script: true, meta },
  );
};

export const successPage = (mail = true) =>
  layout(
    'お申し込みありがとうございます',
    `<div class="hero">
<h1>お申し込みありがとうございます</h1>
<p class="lead">お支払いを確認しました。このブラウザが、会員として登録されました。</p>
<div class="panel">
<h2>さっそく使ってみましょう</h2>
<p><a class="btn" href="/m">ひな形を開く</a></p>
<p class="note">次回からは、このブラウザで、下のアドレスを開くだけで使えます。ブックマークしておくと便利です。</p>
<div class="urlbox">https://sakumon.sakumon-app.workers.dev/m</div>
</div>
<div class="warn"><strong>会員として使えるのは、お申し込みをしたブラウザです。</strong><br>アドレスだけを他の人に伝えても、開けません。別の端末で使うときや、ブラウザのデータを消したときは、${mail ? '<a href="/login">ログイン</a>から、お申し込みのメールアドレスに届く確認コードで入れます。' : contactAnchor + 'からご連絡ください。ご本人の確認のうえ、入り直しのためのリンクをお送りします。'}</div>
<h3>この後の流れ</h3>
<ol class="steps">
<li><p>「ひな形を開く」を押して、使いたいひな形を選びます。</p></li>
<li><p>{{ }} の部分を書き換えて、コピーして使います。</p></li>
<li><p>解約や支払い方法の変更は、会員ページの下のリンクからできます。</p></li>
</ol>
</div>`,
  );

const FORM_CSS = `<style>
form{margin:16px 0}
label{display:block;font-weight:700;margin-bottom:6px}
input[type=email],input[type=text]{width:100%;font-size:18px;padding:13px 14px;border:1.5px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);font-family:inherit}
input:focus{outline:2px solid var(--brand);border-color:var(--brand)}
.err{background:#fde8e8;border:1px solid #f0b4b4;color:#8a1f1f;border-radius:10px;padding:10px 14px;margin:12px 0;font-size:15px}
@media (prefers-color-scheme:dark){.err{background:#3a1c1c;border-color:#6b3030;color:#f3b4b4}}
</style>`;

export const loginPage = (error) =>
  layout(
    'ログイン',
    `${FORM_CSS}<div class="hero" style="padding-top:8px">
<h1 style="font-size:28px">ログイン</h1>
<p class="lead">お申し込みのときに入力したメールアドレスに、6桁の確認コードを送ります。</p>
${error ? `<div class="err">${esc(error)}</div>` : ''}
<form method="post" action="/login">
<label for="email">メールアドレス</label>
<input id="email" name="email" type="email" autocomplete="email" inputmode="email" required>
<p style="margin-top:16px"><button class="btn" type="submit">確認コードを送る</button></p>
</form>
<p class="note">まだお申し込みがない方は、<a href="/subscribe">こちらから</a>どうぞ。</p>
</div>`,
  );

export const codePage = (email, error) =>
  layout(
    '確認コードの入力',
    `${FORM_CSS}<div class="hero" style="padding-top:8px">
<h1 style="font-size:28px">確認コードを入力</h1>
<p class="lead">入力されたアドレス(${esc(email)})が契約中の場合は、確認コードを送りました。メールが届かないときは、迷惑メールのフォルダも確認してください。</p>
${error ? `<div class="err">${esc(error)}</div>` : ''}
<form method="post" action="/login/verify">
<input type="hidden" name="email" value="${esc(email)}">
<label for="code">6桁の確認コード</label>
<input id="code" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9 ]{6,7}" maxlength="7" required>
<p style="margin-top:16px"><button class="btn" type="submit">ログイン</button></p>
</form>
<p class="note">コードの有効期間は10分です。<a href="/login">メールアドレスを入力し直す</a></p>
</div>`,
  );

export const claimedPage = (mail = true) =>
  layout(
    'このお申し込みは開始済みです',
    `<div class="hero"><h1 style="font-size:28px">このお申し込みは開始済みです</h1>
<p class="lead">この画面は、お申し込みをしたブラウザでのみ開けます。別のブラウザや端末からは、開けません。</p>
${mail ? '<p class="note">お申し込みをしたブラウザで、会員ページをご利用ください。別の端末では、メールの確認コードでログインできます。</p><p><a class="btn sub" href="/login">メールでログインする</a></p>' : '<p class="note">お申し込みをしたブラウザで、会員ページをご利用ください。別の端末で使いたいときは、' + contactAnchor + 'からご連絡ください。</p>'}</div>`,
  );

export const planChoicePage = (src, yearOn) => {
  const q = src ? '&src=' + encodeURIComponent(src) : '';
  return layout(
    'プランを選ぶ',
    `<div class="hero"><h1 style="font-size:28px">プランを選んでください</h1>
<p class="lead">どちらも、最初の7日間は無料です。体験期間中に解約すれば、料金はかかりません。</p>
<div style="display:grid;grid-template-columns:${yearOn ? '1fr 1fr' : '1fr'};gap:16px;max-width:640px;margin:20px auto;text-align:center">
<div class="price"><h3 style="margin:0 0 6px">月額プラン</h3><div class="yen">1,980円<small style="display:block">／月(税込)</small></div><p class="note">毎月、自動で更新されます。</p><a class="btn" href="/subscribe?plan=month${q}">月額で始める</a></div>
${yearOn ? `<div class="price" style="border-color:var(--brand);border-width:2px"><h3 style="margin:0 0 6px">年間プラン <span style="font-size:12px;color:var(--brand)">1か月分お得</span></h3><div class="yen">21,780円<small style="display:block">／年(税込)</small></div><p class="note">月あたり1,815円。1年ごとに、自動で更新されます。</p><a class="btn" href="/subscribe?plan=year${q}">年間で始める</a></div>` : ''}
</div>
<p class="note">お申し込みの時点では請求されません(クレジットカードの登録は必要です)。7日間の無料体験のあと、選んだプランの料金が自動で請求されます。いつでも解約できます。</p></div>`,
  );
};

export const pendingPage = () =>
  layout(
    '決済の確認中',
    `<div class="hero"><h1>お支払いを確認しています</h1><p class="lead">確認が終わっていません。少し待ってから、このページを再読み込みしてください。</p></div>`,
  );

export const memberPage = (templates, level, extras = {}) => {
  const groups = templatesByCategory(level).map((g) => ({ category: g.category, items: g.items.filter((t) => templates.includes(t)) })).filter((g) => g.items.length);
  const shown = groups.reduce((n, g) => n + g.items.length, 0);
  const tab = (key, label) => `<a class="btn sub" style="padding:8px 16px;font-size:15px${(level || '') === key ? ';background:var(--brand);color:#fff' : ''}" href="/m${key ? '?level=' + key : ''}">${label}</a>`;
  return layout(
    'サクモン 会員ページ',
    `<div class="hero" style="padding-bottom:20px">
<h1 style="font-size:28px">ひな形一覧(${level ? LEVELS[level] + '向け ' + shown + '点 / 全' + templates.length + '点' : '全' + templates.length + '点'})</h1>
<p class="lead">使いたいものを選んでください。はじめての方は、「使い方ガイド」をご覧ください。</p>
<p class="note">校種で、絞り込めます。</p>
<p>${tab('', 'すべて')} ${tab('elementary', '小学校')} ${tab('junior', '中学校')} ${tab('high', '高校')}</p>
<p><a class="btn sub" href="/m/guide">使い方ガイド</a> <a class="btn sub" href="/m/feedback">ご意見・ご要望を送る</a>${extras.testmaker ? ' <a class="btn sub" href="/m/test">テストのたたき台を作る</a>' : ''}</p>
${groups.map((g) => `<h2 style="margin:22px 0 10px;font-size:18px">${esc(g.category)}</h2><ul class="list">${g.items.map((t) => `<li><a href="/m/t/${esc(t.id)}">${esc(t.title)}<span>${esc(t.use)}</span></a></li>`).join('')}</ul>`).join('')}
</div>
<section>
<h3>ご契約について</h3>
<p><a class="btn sub" href="/m/portal">解約・支払い方法の変更・請求書</a></p>
</section>`,
  );
};

export const templatePage = (t) =>
  layout(
    t.title,
    `<div class="hero" style="padding-top:8px">
<a class="back" href="/m">← 一覧へ戻る</a>
<p class="note">${esc(t.category)}</p>
<h1 style="font-size:26px">${esc(t.title)}</h1>
<p class="lead" style="font-size:16px">${esc(t.use)}</p>
<p class="note">{{ }} の部分を、ご自身の内容に書き換えてお使いください。コピーしたあと、お使いのワープロやメールで編集できます。児童・保護者の個人情報(病名など)は、所属校・自治体のルールに従って取り扱ってください。</p>
<pre class="tpl" id="tpl">${esc(t.body)}</pre>
<button class="btn" type="button" data-copy="#tpl">文面をコピー</button>
<section><h2>記入例(架空の内容)</h2>
<pre class="tpl" id="ex">${esc(t.example)}</pre>
<button class="btn sub" type="button" data-copy="#ex">記入例をコピー</button></section>
<section><h2>書き方のポイント</h2>
<ul class="tips">${t.tips.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
<p><a class="back" href="/m/feedback?t=${esc(t.id)}">このひな形について、ご意見を送る</a></p>
<p><a class="back" href="/m">← 一覧へ戻る</a></p>
</div>`,
    { script: true },
  );

// 会員からのアンケート。個人情報は書かないよう案内する
export const SCHOOL_LEVELS = { elementary: '小学校', junior: '中学校', high: '高校', special: '特別支援学校', other: 'その他' };
export const ROLES = { homeroom: '学級・ホームルーム担任', subject: '教科担当', club: '部活動', grade: '学年・校務分掌', other: 'その他' };

export const feedbackPage = (tpl, error, kept = {}) =>
  layout(
    'ご意見・ご要望',
    `${FORM_CSS}<style>textarea{width:100%;min-height:90px;font-size:17px;padding:12px 14px;border:1.5px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);font-family:inherit}fieldset{border:0;padding:0;margin:18px 0 0}fieldset label{display:inline-block;margin:6px 14px 6px 0;font-weight:400}</style>
<div class="hero" style="padding-top:8px">
<a class="back" href="/m">← 一覧へ戻る</a>
<h1 style="font-size:26px">ご意見・ご要望</h1>
<p class="lead" style="font-size:16px">サクモンをよくするために、使ってみた感想を教えてください。1分ほどで終わります。いただいたご意見は、ひな形の追加や見直しの参考にします。</p>
<p class="note">児童・保護者・同僚の氏名や、学校名など、個人が分かる内容は書かないでください。お返事が必要なご連絡は、お問い合わせフォームからお願いします(こちらからは返信できません)。</p>
${error ? `<div class="err">${esc(error)}</div>` : ''}
<form method="post" action="/m/feedback">
${tpl ? `<input type="hidden" name="t" value="${esc(tpl.id)}"><p>対象のひな形:<strong>${esc(tpl.title)}</strong></p>` : ''}
<fieldset><legend><strong>満足度(必須)</strong></legend>
${[5, 4, 3, 2, 1].map((n) => `<label><input type="radio" name="rating" value="${n}" ${String(kept.rating) === String(n) ? 'checked' : ''} required> ${n}${n === 5 ? '(とても満足)' : n === 1 ? '(不満)' : ''}</label>`).join('')}
</fieldset>
<fieldset><legend><strong>校種(任意)</strong></legend>
${Object.entries(SCHOOL_LEVELS).map(([k, v]) => `<label><input type="radio" name="school_level" value="${k}" ${kept.school_level === k ? 'checked' : ''}> ${v}</label>`).join('')}
</fieldset>
<fieldset><legend><strong>主な担当(任意・複数選べます)</strong></legend>
${Object.entries(ROLES).map(([k, v]) => `<label><input type="checkbox" name="roles" value="${k}" ${(kept.roles || []).includes(k) ? 'checked' : ''}> ${v}</label>`).join('')}
</fieldset>
<p class="note">校種と担当は、必要なひな形を考える参考にします。学校名や、個人が分かる内容は書かないでください。</p>
<label for="want">こんなひな形・場面がほしい(任意)</label>
<textarea id="want" name="want" maxlength="1000">${esc(kept.want || '')}</textarea>
<label for="trouble">使いにくい点・困った点(任意)</label>
<textarea id="trouble" name="trouble" maxlength="1000">${esc(kept.trouble || '')}</textarea>
<label for="comment">そのほか(任意)</label>
<textarea id="comment" name="comment" maxlength="1000">${esc(kept.comment || '')}</textarea>
<p style="margin-top:16px"><button class="btn" type="submit">送信する</button></p>
</form></div>`,
  );

export const feedbackThanksPage = () =>
  layout('ありがとうございました', `<div class="hero"><h1 style="font-size:28px">ありがとうございました</h1><p class="lead">いただいたご意見は、今後の改善の参考にします。</p><p><a class="btn" href="/m">ひな形一覧へ戻る</a></p></div>`);

export const INQUIRY_KINDS = ['サクモンの使い方について', 'お申し込み・無料体験について', 'ログインできない・入り直したい', '解約・お支払いについて', 'ご意見・ご要望', 'その他'];

export const contactPage = (error, kept = {}) =>
  layout(
    'お問い合わせ',
    `${FORM_CSS}<style>textarea,select{width:100%;font-size:17px;padding:12px 14px;border:1.5px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);font-family:inherit}textarea{min-height:170px}select:focus,textarea:focus{outline:2px solid var(--brand);border-color:var(--brand)}.field{margin:18px 0 0}.hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}</style>
<div class="hero" style="padding-top:8px">
<a class="back" href="/">← サクモンのトップへ</a>
<h1 style="font-size:28px">お問い合わせ</h1>
<p class="lead" style="font-size:16px">サクモンについてのご質問・ご相談は、こちらからお送りください。お返事は、いただいたメールアドレスに、順にお送りします。</p>
<p class="note">児童・生徒・保護者の氏名や、学校名など、個人が分かる内容は書かないでください。クレジットカード番号、パスワードも、書かないでください。</p>
${error ? `<div class="err">${esc(error)}</div>` : ''}
<form method="post" action="/contact">
<div class="field"><label for="name">お名前(必須)</label><input type="text" id="name" name="name" maxlength="60" autocomplete="name" required value="${esc(kept.name || '')}"></div>
<div class="field"><label for="email">メールアドレス(必須)</label><input type="email" id="email" name="email" maxlength="254" autocomplete="email" required value="${esc(kept.email || '')}"></div>
<div class="field"><label for="kind">ご用件(必須)</label><select id="kind" name="kind" required><option value="">選んでください</option>${INQUIRY_KINDS.map((k) => `<option value="${esc(k)}" ${kept.kind === k ? 'selected' : ''}>${esc(k)}</option>`).join('')}</select></div>
<div class="field"><label for="message">お問い合わせの内容(必須)</label><textarea id="message" name="message" maxlength="2000" required>${esc(kept.message || '')}</textarea></div>
<div class="hp" aria-hidden="true"><label>この欄は空のままにしてください<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
<p style="margin-top:22px"><button class="btn" type="submit">送信する</button></p>
</form>
<p class="note">お送りいただいた内容は、お返事とサービス改善のためにだけ使います。くわしくは、<a href="/legal/privacy">プライバシーポリシー</a>をご覧ください。</p>
</div>`,
  );

export const contactThanksPage = () =>
  layout('お問い合わせを受け付けました', `<div class="hero"><h1 style="font-size:28px">お問い合わせを受け付けました</h1><p class="lead">ありがとうございます。内容を確認して、いただいたメールアドレスにお返事します。お返事まで、しばらくお待ちください。</p><p class="note">しばらくたっても届かないときは、迷惑メールのフォルダもご確認ください。</p><p><a class="btn" href="/">サクモンのトップへ戻る</a></p></div>`);

export const inactivePage = (mail = true) =>
  layout(
    'ご利用にはお申し込みが必要です',
    `<div class="hero"><h1 style="font-size:28px">ご利用にはお申し込みが必要です</h1>
<p class="lead">このブラウザは、有効な会員として確認できません。解約済み、お支払いが確認できていない、または、お申し込みをしたブラウザではない可能性があります。</p>
${mail ? '<p><a class="btn" href="/login">メールでログインする</a></p>' : '<p class="note">お申し込み済みで、別の端末などから入れない場合は、' + contactAnchor + 'からご連絡ください。ご本人の確認のうえ、入り直しのためのリンクをお送りします。新しくお申し込みをする前に、必ずご連絡ください(二重のご請求を防ぐためです)。</p>'}
<p class="note">まだお申し込みがない方は、<a href="/subscribe">こちらから</a>どうぞ。</p></div>`,
  );

export const comingSoonPage = () =>
  layout('サクモン', `<div class="hero"><h1 style="font-size:28px">サクモン</h1><p class="lead">ただいま準備中です。</p></div>`);

export const notFound = () =>
  html(layout('見つかりません', `<div class="hero"><h1 style="font-size:28px">見つかりません</h1><p><a class="btn sub" href="/">トップへ</a></p></div>`), 404);

// メールのログインが未設定のあいだの /login
export const loginOffPage = () =>
  layout(
    '別の端末で使うには',
    `<div class="hero" style="padding-top:8px"><h1 style="font-size:28px">別の端末で使うには</h1>
<p class="lead">現在、メールの確認コードによるログインは、ご用意していません。</p>
<p>別の端末で使いたいとき、ブラウザのデータを消したときは、${contactAnchor}からご連絡ください。ご本人の確認のうえ、入り直しのためのリンク(1回限り・有効期間24時間)をお送りします。</p>
<p class="note">新しくお申し込みをする前に、必ずご連絡ください(二重のご請求を防ぐためです)。</p></div>`,
  );

// 入り直しのリンク(お問い合わせへの返信で、運営から送る1回限りのリンク)。ボタンを押して初めて使われる(メールの自動プレビューで消費されないため)
export const recoverPage = (token) =>
  layout(
    '入り直し',
    `<div class="hero" style="padding-top:8px"><h1 style="font-size:28px">入り直し</h1>
<p class="lead">下のボタンを押すと、このブラウザが、会員として登録されます。</p>
<form method="post" action="/recover/${esc(token)}"><p><button class="btn" type="submit">このブラウザで入り直す</button></p></form>
<p class="note">このリンクは、1回だけ使えます。他の人に教えないでください。</p></div>`,
  );

export const recoverFailPage = () =>
  layout(
    'このリンクは使えません',
    `<div class="hero" style="padding-top:8px"><h1 style="font-size:28px">このリンクは使えません</h1>
<p class="lead">期限が切れているか、すでに使われています。</p>
<p>お手数ですが、${contactAnchor}から、もう一度ご連絡ください。</p></div>`,
  );

// 会員向けの使い方ガイド
export const guidePage = (ai = false) =>
  layout(
    '使い方ガイド | サクモン',
    `<div class="hero" style="padding-top:8px">
<a class="back" href="/m">← ひな形一覧へ</a>
<h1 style="font-size:28px">使い方ガイド</h1>
<p class="lead">ひな形を、保護者向けの文書に、仕上げるまでの流れと、気をつけたいことです。</p>

<section><h2>1. 使い方の流れ</h2>
<ol class="steps">
<li><h3>ひな形を選ぶ</h3><p>一覧から、場面に合うものを開きます。「使う場面」の説明で、合っているか確かめられます。</p></li>
<li><h3>{{ }} を書き換える</h3><p>「文面をコピー」(コピーできないときは、文面を選んで、手動でコピーしてください)で、ワープロやメールに貼り付け、{{ }} の部分を、ご自身の学級の内容に書き換えます。「記入例」を、見ながら書けます。</p></li>
<li><h3>読み直して、出す</h3><p>下の「出す前のチェック」で、確かめてから、配付や送信をします。</p></li>
</ol></section>

<section><h2>2. 書き換えるときのコツ</h2>
<ul class="tips">
<li>{{ }} が、すべて、書き換わっているか、検索(「{{」)で確かめます。</li>
<li>ひな形の文は、ご自身の言葉に、直して構いません。学級の様子や、先生の人柄が出るところは、書き換えたほうが、伝わります。</li>
<li>長くしすぎず、「いつ・どこで・何を・いつまでに」を、先に書きます。</li>
<li>学級の様子は、ひとつの場面を、具体的に書きます。</li>
</ul></section>

<section><h2>3. 出す前のチェック</h2>
<ul class="tips">
<li>日付と曜日は、カレンダーと、合っているか。</li>
<li>時刻・場所・持ち物・提出日・連絡方法は、合っているか。</li>
<li>{{ }} が、残っていないか。</li>
<li>児童・保護者の名前や、体調などの個人情報が、ほかの人の目に触れる形で、入っていないか。</li>
<li>所属校・自治体の、文書のルール(様式、決裁、配付の方法)に、合っているか。</li>
</ul></section>

<section><h2>4. 個人情報の扱い</h2>
<ul class="tips">
<li>児童の名前や、病名など体調の詳しい情報は、ほかの人の目に触れる文書には、書きません。</li>
<li>個別の連絡(けがの連絡、欠席の返信など)は、学校の決まりに従った方法で行います。</li>
<li>サクモンのひな形のページには、文字を入力する欄がなく、{{ }} を書き換えた内容が、サクモンに送られることは、ありません。書き換えは、お使いのワープロやメールの上で行います。</li>${ai ? '\n<li>ただし、「テストのたたき台を作る」では、入力した条件(校種・教科・単元など)が、作成のために外部のAIサービスに送られます。児童生徒の氏名・答案・成績は、入力しないでください。作った内容は、サクモンには保存されません。</li>' : ''}
</ul></section>

<section><h2>5. ご注意</h2>
<ul class="tips">
<li>スマホやパソコンで作れます。作ったWordやPDFを学校に持ち込むかどうか、持ち込み方(自分宛メール・コンビニのネットプリント・学校のパソコンで開いて印刷など)は、所属校・自治体の情報セキュリティの方針に従ってください。学校のパソコンで使うことが禁止されている場合があります。認められているか分からないときは、学校に持ち込まず、ご自身の端末で使うだけにしてください。</li>
<li>ひな形は、書き出しの助けとして、用意したものです。実際に使うときの判断と責任は、ご利用の先生にあります。</li>
<li>学校ごとに、文書の決まりが違います。ひな形が、所属校の様式と、合わない場合は、所属校の様式を、優先してください。</li>
<li>けが・体調不良の連絡などは、管理職への報告や連絡の方法が、決まっている場合があります。このひな形は、その代わりにはなりません。</li>
</ul></section>
</div>`,
  );
