// 架電の見込み判定: 63歳以下を「見込み」とする。年齢が分からないものは別枠で数える。
// 年齢は架電スプレッドシートと同じく「生年月日から満年齢」で判定する（シートの年齢列は生年月日からの計算式）。
// 生年月日が無い・読めない場合だけ、DBの年齢欄・「NN歳」表記を使う。
const AGE_LIMIT = 63;

function jstToday() {
  const d = new Date(Date.now() + 9 * 60 * 60 * 1000);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() };
}
function fullYears(by, bm, bd, now) {
  let a = now.y - by;
  if (now.m < bm || (now.m === bm && now.d < bd)) a--;
  return a;
}
// 生年月日の文字列から満年齢を返す。読めなければ null。
function ageFromBirth(birth, now = jstToday()) {
  if (birth === null || birth === undefined) return null;
  const s = String(birth).trim();
  if (!s) return null;
  // Excelのシリアル値（例: 32202）
  if (/^\d{5}$/.test(s)) {
    const d = new Date(Date.UTC(1899, 11, 30) + parseInt(s, 10) * 86400000);
    return fullYears(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), now);
  }
  // 和暦（例: 昭和45年3月5日）
  const w = s.match(/(明治|大正|昭和|平成|令和)\s*(\d{1,2}|元)\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})/);
  if (w) {
    const base = { 明治: 1867, 大正: 1911, 昭和: 1925, 平成: 1988, 令和: 2018 }[w[1]];
    const yr = base + (w[2] === '元' ? 1 : parseInt(w[2], 10));
    return fullYears(yr, parseInt(w[3], 10), parseInt(w[4], 10), now);
  }
  // 1994/3/5・1994-03-05・1994年3月5日（後ろの「（32歳）」は無視）
  const m = s.match(/^(\d{4})\s*[\/\-年]\s*(\d{1,2})\s*[\/\-月]\s*(\d{1,2})/);
  if (m) return fullYears(parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3], 10), now);
  return null;
}
// 行（取込の mapped / DBの行）から年齢を決める
function resolveAge(row, now) {
  const fromBirth = ageFromBirth(row.birthDate ?? row.birth_date, now);
  if (fromBirth !== null && fromBirth > 0 && fromBirth < 120) return fromBirth;
  const n = parseInt(row.age, 10);
  if (n > 0) return n;
  const m = String(row.birthDate ?? row.birth_date ?? '').match(/^(\d{1,3})\s*歳$/);
  return m ? parseInt(m[1], 10) : null;
}
function ageBand(age) {
  const n = parseInt(age, 10);
  if (!n || n <= 0) return 'unknown';
  return n <= AGE_LIMIT ? 'under' : 'over';
}
function newAgeCount() { return { total: 0, under: 0, over: 0, unknown: 0 }; }
function addAge(c, age) { c.total++; c[ageBand(age)]++; }
module.exports = { AGE_LIMIT, ageFromBirth, resolveAge, ageBand, newAgeCount, addAge };
