import { verifySignature, createCheckoutSession, getCheckoutSession, createPortalSession } from './stripe.js';
import {
  upsertMember, insertMemberIfAbsent, setStatus, recordEvent, forgetEvent, isActive,
  newToken, claimCheckout, createSession, findBySession, consumeRecoveryLink, saveFeedback, saveInquiry,
} from './db.js';
import { TEMPLATES, LEVELS, findTemplate } from './content.js';
import { contactPage, contactThanksPage, INQUIRY_KINDS, layout, html, landing, samplePage, SAMPLE_ID, mailLoginOn, loginOffPage, guidePage, recoverPage, recoverFailPage, comingSoonPage, successPage, claimedPage, pendingPage, planChoicePage, SCHOOL_LEVELS, ROLES, feedbackPage, feedbackThanksPage, memberPage, templatePage, inactivePage, notFound, loginPage, codePage } from './pages.js';
import { issueCode, verifyCode, sendCodeMail, sendInquiryNotice, looksLikeEmail, normalizeEmail } from './login.js';
import { testmakerOn, parseInput, runTestMaker, usedThisMonth, jstMonth, testFormPage, testResultPage, MONTHLY_LIMIT, parseEditedTest, docxFileName, parseRating, saveRating, testPrintPage } from './testmaker.js';
import { buildTestDocx } from './docx.js';
import { isCountedPath, isBot, visitRow, recordVisit } from './visits.js';
import { blogOpen, ARTICLES, findArticle, blogIndexPage, articlePage, sitemapXml, robotsTxt } from './blog.js';

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json' } });

import { COMPANY, legalMissing } from './company.js';
import { tokushohoPage, termsPage, privacyPage } from './legal.js';

const LEGAL_PAGES = { '/legal/tokushoho': tokushohoPage, '/legal/terms': termsPage, '/legal/privacy': privacyPage };
export const legalOpen = (env, company = COMPANY) => env.LEGAL_PUBLIC === 'true' && legalMissing(company).length === 0;

const COOKIE = 'sakumon_session';

// 流入元の目印(?src=note など)。英小文字・数字・_・- の30文字まで。それ以外は無視する
const srcOf = (url) => {
  const v = (url.searchParams.get('src') || '').toLowerCase();
  return /^[a-z0-9_-]{1,30}$/.test(v) ? v : '';
};

function readCookie(request, name) {
  for (const part of (request.headers.get('cookie') || '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i).trim() === name) return part.slice(i + 1).trim();
  }
  return null;
}

// URL に秘密を載せず、購入したブラウザだけが持つ Cookie で本人を確認する
const sessionCookie = (token) => `${COOKIE}=${token}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=31536000`;
const currentMember = (request, env) => findBySession(env.DB, readCookie(request, COOKIE));

const redirect = (url) => Response.redirect(url, 303);

// Stripe イベント → 契約状態。到着順が前後しても upsert で収束させる
export async function handleEvent(db, ev) {
  const o = ev.data?.object || {};
  switch (ev.type) {
    case 'checkout.session.completed':
      if (o.mode === 'subscription' && o.customer) {
        await upsertMember(db, {
          customer: o.customer,
          subscription: o.subscription,
          email: o.customer_details?.email,
          status: o.payment_status === 'paid' ? 'active' : 'incomplete',
        });
      }
      break;
    case 'customer.subscription.created':
    case 'customer.subscription.updated':
    case 'customer.subscription.deleted':
      await upsertMember(db, {
        customer: o.customer,
        subscription: o.id,
        status: ev.type === 'customer.subscription.deleted' ? 'canceled' : o.status,
      });
      break;
    case 'invoice.paid':
      if (o.customer) await setStatus(db, o.customer, 'active', 'canceled');
      break;
    case 'invoice.payment_failed':
      if (o.customer) await setStatus(db, o.customer, 'past_due', 'canceled');
      break;
  }
}

async function webhook(request, env) {
  const body = await request.text();
  const ok = await verifySignature(body, request.headers.get('stripe-signature'), env.STRIPE_WEBHOOK_SECRET);
  if (!ok) return json({ error: 'bad signature' }, 400);
  let ev;
  try {
    ev = JSON.parse(body);
  } catch {
    return json({ error: 'bad json' }, 400);
  }
  if (!ev.id) return json({ error: 'no id' }, 400);
  if (!(await recordEvent(env.DB, ev.id))) return json({ received: true, duplicate: true });
  try {
    await handleEvent(env.DB, ev);
  } catch {
    await forgetEvent(env.DB, ev.id); // 失敗は Stripe に再送してもらう
    return json({ error: 'handler failed' }, 500);
  }
  return json({ received: true });
}

export default {
  // 閲覧数を数える(ロボット・確認用アクセスは除く)。数えるのに失敗しても、ページの表示には影響させない
  async fetch(request, env, ctx) {
    const res = await handle(request, env);
    try {
      const url = new URL(request.url);
      if (request.method === 'GET' && res.status === 200 && env.DB && ctx && isCountedPath(url.pathname) && !isBot(request.headers.get('user-agent'))) {
        ctx.waitUntil(recordVisit(env.DB, visitRow(request, url, Date.now())).catch(() => {}));
      }
    } catch {}
    return res;
  },
};

const handle = (request, env) => handlerObj.fetch(request, env);

const handlerObj = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;
    const method = request.method;

    if (pathname === '/stripe/webhook' && method === 'POST') return webhook(request, env);
    // LPは、オーナーの承認と監査役のレビューが済むまで非公開。公開するときは wrangler.toml の LP_PUBLIC を "true" にする
    if (pathname === '/' && method === 'GET') return html(env.LP_PUBLIC === 'true' ? landing(legalOpen(env), srcOf(url), mailLoginOn(env), testmakerOn(env), blogOpen(env) ? ARTICLES : [], url.origin) : comingSoonPage());

    // お問い合わせフォーム(LPと同じく、LP_PUBLIC が "true" のときだけ)。内容はDBに保存し、CONTACT_TO があればメールでも知らせる
    if (pathname === '/contact' && (method === 'GET' || method === 'POST')) {
      if (env.LP_PUBLIC !== 'true') return notFound();
      if (method === 'GET') return html(contactPage());
      const origin = request.headers.get('origin');
      if (origin && origin !== url.origin) return notFound();
      const form = await request.formData().catch(() => null);
      const text = (k, max) => String((form && form.get(k)) || '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max);
      if (text('website', 100)) return html(contactThanksPage()); // 自動投稿の対策。見えない欄に入っていたら、受け付けたふりをして保存しない
      const kept = { name: text('name', 60), email: normalizeEmail(text('email', 254)), kind: text('kind', 60), message: text('message', 2000) };
      if (!kept.name) return html(contactPage('お名前を入力してください。', kept), 400);
      if (!looksLikeEmail(kept.email)) return html(contactPage('メールアドレスを、正しく入力してください。', kept), 400);
      if (!INQUIRY_KINDS.includes(kept.kind)) return html(contactPage('ご用件を選んでください。', kept), 400);
      if (kept.message.length < 5) return html(contactPage('お問い合わせの内容を入力してください。', kept), 400);
      const saved = await saveInquiry(env.DB, kept);
      if (saved === 'limit') return html(contactPage('本日は、これ以上お送りできません。明日以降に、もう一度お試しください。', kept), 429);
      try { await sendInquiryNotice(env, kept); } catch {}
      return html(contactThanksPage());
    }

    // ひな形の見本(申し込む前に見られる)。LPと同じく、LP_PUBLIC が "true" のときだけ出す
    if (pathname === '/sample' && method === 'GET') {
      return env.LP_PUBLIC === 'true' ? html(samplePage(findTemplate(SAMPLE_ID), srcOf(url), legalOpen(env), url.origin)) : notFound();
    }

    // 先生向けの読みもの(ブログ)と、検索用のファイル。BLOG_PUBLIC と LP_PUBLIC が両方 "true" のときだけ出す(それ以外は404)
    if (method === 'GET' && (pathname === '/blog' || pathname.startsWith('/blog/') || pathname === '/sitemap.xml' || pathname === '/robots.txt')) {
      if (!blogOpen(env)) return notFound();
      if (pathname === '/blog') return html(blogIndexPage(url.origin, legalOpen(env)));
      if (pathname === '/sitemap.xml') return new Response(sitemapXml(url.origin), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
      if (pathname === '/robots.txt') return new Response(robotsTxt(url.origin), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
      const art = findArticle(pathname.slice('/blog/'.length));
      return art ? html(articlePage(art, url.origin, legalOpen(env), testmakerOn(env))) : notFound();
    }

    // 法務ページ。LEGAL_PUBLIC が "true" で、会社情報の必須項目がすべて埋まっているときだけ公開する(空欄があれば404)
    const legalPage = LEGAL_PAGES[pathname];
    if (legalPage && method === 'GET') return legalOpen(env) ? html(legalPage(COMPANY, mailLoginOn(env), testmakerOn(env))) : notFound();

    if (pathname === '/subscribe' && method === 'GET') {
      // ?plan=month|year を指定すれば、そのままStripeの決済画面へ。指定がなければ、月額・年間を選ぶ画面を出す
      // (年間の価格ID STRIPE_PRICE_ID_YEAR が設定されていないあいだは、年間は選べない)
      const yearOn = !!env.STRIPE_PRICE_ID_YEAR;
      const plan = url.searchParams.get('plan');
      if (plan === 'month' || (plan === 'year' && yearOn)) {
        const s = await createCheckoutSession(env, url.origin, Date.now(), srcOf(url), plan);
        return redirect(s.url);
      }
      return html(planChoicePage(srcOf(url), yearOn));
    }

    // 申込完了。会員証(Cookie)を渡せるのは、1回の申込につき最初の1回だけ
    if (pathname === '/success' && method === 'GET') {
      const id = url.searchParams.get('session_id');
      if (!id) return notFound();
      const s = await getCheckoutSession(env, id);
      if (s.status !== 'complete' || !s.customer) return html(pendingPage());
      const m = await insertMemberIfAbsent(env.DB, {
        customer: s.customer,
        subscription: s.subscription,
        email: s.customer_details?.email,
        status: s.payment_status === 'paid' ? 'active' : 'incomplete',
      });
      if (await claimCheckout(env.DB, s.id)) {
        const token = newToken();
        await createSession(env.DB, m.customer_id, token);
        return html(successPage(mailLoginOn(env)), 200, { 'Set-Cookie': sessionCookie(token) });
      }
      // 2回目以降: すでにこのブラウザが会員証を持っていれば、そのまま案内する。持っていなければ渡さない
      const me = await currentMember(request, env);
      return me && me.customer_id === m.customer_id ? html(successPage(mailLoginOn(env))) : html(claimedPage(mailLoginOn(env)), 403);
    }

    // メールの確認コードでログイン(別の端末・Cookie消去後の入口)
    // 運営が発行した、1回限りの入り直しのリンク(メールのログインが未設定のあいだの復旧手段)
    const rec = pathname.match(/^\/recover\/([0-9a-f]{48})$/);
    if (rec && method === 'GET') return html(recoverPage(rec[1]));
    if (rec && method === 'POST') {
      const origin = request.headers.get('origin');
      if (origin && origin !== url.origin) return notFound();
      const token = await consumeRecoveryLink(env.DB, rec[1]);
      if (!token) return html(recoverFailPage(), 403);
      return new Response(null, { status: 303, headers: { Location: '/m', 'Set-Cookie': sessionCookie(token), 'Cache-Control': 'no-store' } });
    }

    // メールの確認コードでログイン。メール送信が未設定のあいだは、問い合わせ経由の案内を出す
    if ((pathname === '/login' || pathname === '/login/verify') && !mailLoginOn(env)) return html(loginOffPage());
    if (pathname === '/login' && method === 'GET') return html(loginPage());
    if ((pathname === '/login' || pathname === '/login/verify') && method === 'POST') {
      const origin = request.headers.get('origin');
      if (origin && origin !== url.origin) return notFound();
      const form = await request.formData().catch(() => null);
      if (!form) return html(loginPage('入力内容を読み取れませんでした。もう一度お試しください。'), 400);
      const email = normalizeEmail(form.get('email'));

      if (pathname === '/login') {
        // 契約の有無にかかわらず同じ画面を返す(登録の有無を外から探られないため)
        try {
          const issued = await issueCode(env.DB, email);
          if (issued) await sendCodeMail(env, issued.email, issued.code);
        } catch (e) {
          console.error('login mail failed:', e && e.message);
        }
        return html(codePage(email));
      }

      const token = await verifyCode(env.DB, email, form.get('code'));
      if (!token) return html(codePage(email, '確認コードが正しくないか、期限が切れています。'), 400);
      return new Response(null, { status: 303, headers: { Location: '/m', 'Set-Cookie': sessionCookie(token), 'Cache-Control': 'no-store' } });
    }

    if (pathname === '/m' || pathname.startsWith('/m/')) {
      if (method !== 'GET' && !(method === 'POST' && (pathname === '/m/feedback' || pathname === '/m/test' || pathname === '/m/test/docx' || pathname === '/m/test/print' || pathname === '/m/test/rating'))) return notFound();
      const member = await currentMember(request, env);
      if (!member) return html(inactivePage(mailLoginOn(env)), 403);
      if (!isActive(member)) return html(inactivePage(mailLoginOn(env)), 403);
      // テストのたたき台づくり(AI版)。TESTMAKER_ENABLED="true" と ANTHROPIC_API_KEY が揃うまでは、存在しないのと同じ(404)
      if (pathname === '/m/test') {
        if (!testmakerOn(env)) return notFound();
        const used = await usedThisMonth(env.DB, member.customer_id, jstMonth());
        if (method === 'GET') return html(testFormPage(used));
        const origin = request.headers.get('origin');
        if (origin && origin !== url.origin) return notFound();
        const form = await request.formData().catch(() => null);
        if (!form) return html(testFormPage(used, '入力内容を読み取れませんでした。もう一度お試しください。'), 400);
        const p = parseInput((k) => form.get(k));
        if (!p.ok) return html(testFormPage(used, p.error, p.kept), 400);
        const r = await runTestMaker(env, env.DB, member.customer_id, p.value);
        if (r.status === 'limit') return html(testFormPage(used, `今月の作成回数(${MONTHLY_LIMIT}回)を使い切りました。毎月1日に戻ります。`, p.kept), 429);
        if (r.status === 'error') return html(testFormPage(used, '作成できませんでした。回数には数えていません。しばらくしてから、もう一度お試しください。', p.kept), 502);
        return html(testResultPage(r, p.value), 200, { 'Cache-Control': 'no-store' });
      }
      // 先生が画面で直した内容を、Word(.docx)にして返す。内容は保存しない。回数には数えない
      if (pathname === '/m/test/docx') {
        if (!testmakerOn(env) || method !== 'POST') return notFound();
        const origin = request.headers.get('origin');
        if (origin && origin !== url.origin) return notFound();
        const form = await request.formData().catch(() => null);
        const p = form ? parseEditedTest((k) => form.get(k)) : { ok: false, error: '入力内容を読み取れませんでした。' };
        if (!p.ok) return html(testFormPage(await usedThisMonth(env.DB, member.customer_id, jstMonth()), p.error), 400);
        const bytes = buildTestDocx(p.value);
        return new Response(bytes, {
          headers: {
            'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'Content-Disposition': `attachment; filename="test.docx"; filename*=UTF-8''${encodeURIComponent(docxFileName(p.value.title))}`,
            'Cache-Control': 'no-store',
          },
        });
      }
      // スマホ向けの印刷用ページ(ブラウザの「PDFとして保存」でPDFにできる)。内容は保存しない・回数には数えない
      if (pathname === '/m/test/print') {
        if (!testmakerOn(env) || method !== 'POST') return notFound();
        const origin = request.headers.get('origin');
        if (origin && origin !== url.origin) return notFound();
        const form = await request.formData().catch(() => null);
        const p = form ? parseEditedTest((k) => form.get(k)) : { ok: false, error: '入力内容を読み取れませんでした。' };
        if (!p.ok) return html(testFormPage(await usedThisMonth(env.DB, member.customer_id, jstMonth()), p.error), 400);
        return html(testPrintPage(p.value), 200, { 'Cache-Control': 'no-store' });
      }
      // 先生の評価(使えそうか・直す時間)。選択式の2項目と種類だけを、会員ごとに記録する
      if (pathname === '/m/test/rating') {
        if (!testmakerOn(env) || method !== 'POST') return notFound();
        const origin = request.headers.get('origin');
        if (origin && origin !== url.origin) return notFound();
        const form = await request.formData().catch(() => null);
        const r = form && parseRating((k) => form.get(k));
        if (!r) return html(testFormPage(await usedThisMonth(env.DB, member.customer_id, jstMonth()), '評価を読み取れませんでした。'), 400);
        const saved = await saveRating(env.DB, member.customer_id, r);
        return html(layout('ありがとうございました', `<div class="hero"><h1 style="font-size:24px">${saved ? 'ありがとうございました' : '本日は、これ以上送れません'}</h1><p><a class="btn" href="/m/test">もう1つ作る</a></p><p><a href="/m">ひな形一覧へ</a></p></div>`), saved ? 200 : 429);
      }
      if (pathname === '/m/feedback') {
        if (method === 'GET') return html(feedbackPage(findTemplate(url.searchParams.get('t') || '')));
        const origin = request.headers.get('origin');
        if (origin && origin !== url.origin) return notFound();
        const form = await request.formData().catch(() => null);
        const text = (k) => String((form && form.get(k)) || '').replace(/[ --]/g, '').trim().slice(0, 1000);
        const kept = { rating: text('rating'), want: text('want'), trouble: text('trouble'), comment: text('comment') };
        kept.school_level = Object.hasOwn(SCHOOL_LEVELS, text('school_level')) ? text('school_level') : '';
        kept.roles = form ? form.getAll('roles').map(String).filter((r, i, a) => Object.hasOwn(ROLES, r) && a.indexOf(r) === i) : [];
        const tpl = findTemplate(text('t'));
        if (!/^[1-5]$/.test(kept.rating)) return html(feedbackPage(tpl, '満足度を選んでください。', kept), 400);
        const saved = await saveFeedback(env.DB, member.customer_id, { rating: Number(kept.rating), templateId: tpl && tpl.id, want: kept.want, trouble: kept.trouble, comment: kept.comment, schoolLevel: kept.school_level, roles: kept.roles.join(',') });
        if (!saved) return html(feedbackPage(tpl, '本日は、これ以上送れません。明日以降に、もう一度お試しください。', kept), 429);
        return html(feedbackThanksPage());
      }
      if (pathname === '/m') { const lv = url.searchParams.get('level'); return html(memberPage(TEMPLATES, Object.hasOwn(LEVELS, lv) ? lv : '', { testmaker: testmakerOn(env) })); }
      if (pathname === '/m/guide') return html(guidePage(testmakerOn(env)));
      if (pathname === '/m/portal') {
        if (member.customer_id.startsWith('manual_')) return html(layout('お支払いの設定', '<div class="hero"><h1 style="font-size:24px">お支払いの設定</h1><p>この契約は、運営が開通した無料のご利用期間中です。お支払いの設定はありません。期間が終わったら、お申し込みのうえ、続けてご利用いただけます。</p><p><a href="/m">ひな形一覧へ</a></p></div>'));
        const p = await createPortalSession(env, member.customer_id, `${url.origin}/m`);
        return redirect(p.url);
      }
      const t = pathname.match(/^\/m\/t\/([\w-]+)$/);
      const tpl = t && findTemplate(t[1]);
      return tpl ? html(templatePage(tpl)) : notFound();
    }

    return notFound();
  },
};
