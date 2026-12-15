'use strict';
// 別担当（「SV名乗り」）が架電する会社と期間の取り決め。日付はすべてJST（from を含み、to は含まない）。
//   SV名乗りタブ: STのみ（AM・NLはタブを分けない。AMは12/16からオーナー自身が架電に戻す）
//   重複判定を「対応中のみ」にする対象: 12/16〜はNL・ST
const SV_TAB = {
  st: { from: '2026-12-14' },
};
// 以前「AM_SV名乗り」タブに書いていた分。タブは廃止（AMは通常のAMタブに戻した）が、シートに残っている入力を取り込めるよう、取込（pull）だけは読む。
const LEGACY_PULL_TABS = { am: ['_SV名乗り'] };
// 重複判定を「対応中」の人だけにする会社と期間（AMは12/16から通常の重複判定に戻す）
const ACTIVE_DUP = {
  am: { to: '2026-12-16' },
  st: {},
  nl: { from: '2026-12-16' },
};
const inRange = (r, ymd) => !!r && (!r.from || ymd >= r.from) && (!r.to || ymd < r.to);
const todayJst = () => new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
function jstDate(a) {
  const raw = String((a && a.created_at) || '');
  if (!raw) return '';
  const t = Date.parse(/[zZ]|[+-]\d\d:?\d\d$/.test(raw) ? raw : raw.replace(' ', 'T') + 'Z');
  return isNaN(t) ? raw.slice(0, 10) : new Date(t + 9 * 3600 * 1000).toISOString().slice(0, 10);
}
module.exports = {
  SV_COMPANIES: new Set(Object.keys(SV_TAB)),
  LEGACY_PULL_TABS,
  isSvTabDate: (company, ymd) => inRange(SV_TAB[company], ymd),
  isActiveOnlyDup: (company, ymd = todayJst()) => inRange(ACTIVE_DUP[company], ymd),
  jstDate, todayJst,
};
