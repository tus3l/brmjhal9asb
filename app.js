// منطق المراجعة والاختبار، مشترك بين كل الأقسام. كل صفحة قسم تعرف window.COURSE و window.UNITS قبله
{
const U = window.UNITS, app = document.getElementById('app');
const {key: KEY, names: NAMES, icons: ICONS, exam: EXAM} = window.COURSE; // exam: القسم اختبار فقط، بدون مراجعة
const HUES = ['#2457d6','#101418','#c43d27','#0f716a'];
const LET = ['أ','ب','ج','د'];

// حفظ التقدم في نفس المتصفح
let S = {best:{}, wrong:[], pick:U.map((_,i)=>i), count:20, rn:20, mode:'now', quiz:null};
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// يعزل الكلمات الإنجليزية والأكواد حتى ما ينقلب ترتيبها داخل النص العربي
const RUN = EXAM ? /[A-Za-z][\w'’,.?()\-]*(?: [A-Za-z0-9][\w'’,.?()\-]*)*/g : /(?:content:\/\/|(?:--?|:|(?:\d+ )?[@<\/#._\d]*)[A-Za-z])[\w.@:\/<>()\-+*#?=,]*(?: (?:--)?[A-Za-z0-9<][\w.@:\/<>()\-+*#?=,]*)*/g;
const T = s => {
  let out = '', last = 0;
  for (const m of s.matchAll(RUN)) {
    let r = m[0];
    for (;;) {
      const c = r.at(-1);
      if ((EXAM ? /[.,:]/ : /[.,:?]/).test(c) || (c === ')' && r.split(')').length > r.split('(').length) || c === '(') r = r.slice(0, -1); else break;
    }
    out += esc(s.slice(last, m.index)) + '<bdi dir="ltr">' + esc(r) + '</bdi>';
    last = m.index + r.length;
  }
  return out + esc(s.slice(last));
};
// نص السؤال والخيارات: النص اللي ما فيه عربي (إنجليزي أو كود) يظهر من اليسار لليمين
const X = s => !/[\u0600-\u06ff]/.test(s) ? `<bdi dir="ltr" lang="en">${esc(s)}</bdi>` : T(s), LTR = EXAM ? ' dir="ltr"' : '';
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// أسئلة الاختبار العملي (U[u].p) أرقامها تبدأ من 1000 حتى ما تختلط مع أسئلة الوحدة
const raw = id => { const [u, i] = id.split('-').map(Number); return i < 1000 ? U[u]?.q[i] : U[u]?.p?.[i - 1000]; };
const lab = id => +id.split('-')[1] >= 1000, LAB = U.some(u => u.p);
const Q = id => { const u = +id.split('-')[0], q = raw(id); return {u, code:q[4]?.c && q[4], text:q[0], opts: Array.isArray(q[1]) ? q[1] : ['صح','خطأ'], right: Array.isArray(q[1]) ? 0 : (q[1] ? 0 : 1), tf: !Array.isArray(q[1]), why: q[2], pic: q[3]}; };
S.wrong = S.wrong.filter(raw);
if (S.quiz && !S.quiz.items.every(it => raw(it.id))) S.quiz = null;
const units = n => n + (n <= 10 ? ' وحدات' : ' وحدة'), half = Math.ceil(U.length / 2);
const nq = n => n === 1 ? 'سؤال واحد' : n === 2 ? 'سؤالان' : n <= 10 ? n + ' أسئلة' : n > 99 && n % 100 < 3 ? n + ' سؤال' : n > 99 && n % 100 < 11 ? n + ' أسئلة' : n + ' سؤالا';

// خيارات أرقام الأسطر تبقى مرتبة
const order = q => q.tf ? [0,1] : /^السطر \d+$/.test(q.opts[0]) ? [0,1,2,3].sort((a, b) => q.opts[a].slice(6) - q.opts[b].slice(6)) : shuffle([0,1,2,3]);
const pack = ids => shuffle(ids).map(id => ({id, order: order(Q(id)), ans:null}));
const row = (n, l, c = '') => `<div class="ln${c}"><i>${n}</i><code>${esc(l) || ' '}</code></div>`;
// يعرض الكود بأرقام الأسطر، وبعد الإجابة يعلم السطر الخطأ ويعرض تصحيحه
const codeBox = (x, shown) => !x ? '' : `<div class="code" dir="ltr" translate="no">${x.c.split('\n').map((l, i) => row(i + 1, l, shown && i + 1 === x.n ? ' bug' : '')).join('')}</div>`;
const fixBox = x => !x ? '' : `<p><b>الكود بعد التصحيح:</b></p><div class="code" dir="ltr" translate="no">${x.c.split('\n').flatMap((l, i) => i + 1 === x.n ? x.f.split('\n').map(f => [f, ' fixed']) : [[l, '']]).map(([l, c], i) => row(i + 1, l, c)).join('')}</div>`;
// خيار السؤال: خيارات التصحيح تظهر ككود
const O = (q, o) => q.code?.d && !q.code.a ? `<code dir="ltr" translate="no">${esc(q.opts[o])}</code>` : X(q.opts[o]);
function start(ids, mode = S.mode) {
  S.quiz = {kind:1, mode, at:0, done:false, items: pack(ids)};
  save(); go('quiz');
}
const allOf = us => us.flatMap(u => U[u].q.map((_, i) => u + '-' + i));
const labOf = us => us.flatMap(u => (U[u].p || []).map((_, i) => u + '-' + (1000 + i)));
// يوزع الأسئلة بالتساوي على الوحدات المختارة
function sample(us, n, of = allOf) {
  const piles = shuffle(us).map(u => shuffle(of([u]))), out = [];
  while (out.length < n && piles.some(p => p.length)) for (const p of piles) if (p.length && out.length < n) out.push(p.pop());
  return out;
}
// قسم الإنجليزي: يخلط من كل نوع بالتساوي (صور، صح وخطأ، خيارات، كلمتين ناقصة)
function mixed(n) {
  const by = {}, out = [];
  U[1].q.forEach((q, i) => (by[q[5]] ??= []).push('1-' + i));
  const piles = shuffle(Object.values(by)).map(shuffle);
  while (out.length < n && piles.some(p => p.length)) for (const p of piles) if (p.length && out.length < n) out.push(p.pop());
  return out;
}
function mark(it) {
  const ok = it.ans === Q(it.id).right;
  S.wrong = S.wrong.filter(x => x !== it.id);
  if (!ok) S.wrong.push(it.id);
}
function finish() {
  const z = S.quiz; if (z.done) return; z.done = true;
  if (z.mode === 'end') z.items.forEach(mark);
  const by = {};
  z.items.filter(it => !lab(it.id)).forEach(it => { const q = Q(it.id), b = by[q.u] ??= [0, 0]; b[1]++; if (it.ans === q.right) b[0]++; });
  for (const u in by) if (by[u][1] === U[u].q.length) S.best[u] = Math.max(S.best[u] || 0, by[u][0]);
  save();
}

// جدول قسم الشرح: الخلايا الإنجليزية تظهر من اليسار لليمين
const grid = ([head, ...rows]) => `<div class="scroll"><table><thead><tr>${head.map(c => `<th scope="col">${T(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${X(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const VIEWS = {
rules() {
  const R = window.RULES, on = S.quiz && !S.quiz.done, N = U[1].q.length;
  return `<div class="slab"><div class="wrap head"><div><h1 tabindex="-1">شرح القواعد</h1><p>كل القواعد اللي تحتاجها في الأسئلة. راجعها ثم اختبر نفسك.</p></div><button class="main go" data-go="tests">روح للاختبارات</button></div></div>
  <div class="wrap"><section class="sec"><h2>الجدول الأساسي</h2><p class="lead">احفظ هذا الجدول أولا، أغلب الأسئلة عليه.</p>${grid(R.main)}</section>
  <div class="sec cols">${R.list.map((r, i) => `<section class="rule" id="rule${i}"><h2 tabindex="-1">${i+1}. ${T(r.h)}</h2><ul>${r.p.map(x => `<li>${T(x)}</li>`).join('')}</ul>${r.t ? grid(r.t) : ''}${r.ex ? `<div class="ex">${r.ex.map(([a, b]) => `<p dir="ltr" lang="en">${esc(a)}</p><p>${T(b)}</p>`).join('')}</div>` : ''}</section>`).join('')}</div>
  <section class="terms"><h2>كلمات الأسئلة</h2><dl class="words">${R.words.map(([a, b]) => `<div><dt>${X(a)}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
  <section class="sec" id="tests"><h2 tabindex="-1">اختبر نفسك</h2>${on ? `<button data-go="quiz">أكمل اختبارك السابق: سؤال ${S.quiz.at + 1} من ${S.quiz.items.length}</button>` : ''}
  <div class="tests"><div><button class="main go" data-act="period">أسئلة الفترة الأولى والثانية</button><p>${nq(U[0].q.length)}، تطلع لك كلها بترتيب مختلف كل مرة.</p></div>
  <div><button class="main go" id="rgo" data-act="random">أسئلة عشوائية: ${nq(S.rn)}</button><p>يختار لك من ${nq(N)}: صور، وصح وخطأ، وخيارات، وجمل فيها كلمتين ناقصة.</p>
  <label for="num">كم سؤال تبي؟</label><div class="seg"><input type="text" id="num" maxlength="3" inputmode="numeric" autocomplete="off" value="${S.rn}">${[10, 20, 30, 50, N].map(c => `<button id="r${c}" data-rn="${c}" aria-pressed="${S.rn === c}">${c === N ? 'الكل' : c}</button>`).join('')}</div></div></div></section></div>`;
},
home() {
  const n = Math.min(S.count || 999, allOf(S.pick).length), pn = Math.min(S.count || 999, labOf(S.pick).length);
  return `<div class="slab"><div class="wrap hero"><div>
  <h1 tabindex="-1">راجع واختبر نفسك في ${units(U.length)}</h1>
  <p>اضغط أي تطبيق في الجوال لمراجعة الوحدة، أو جهز اختبارك من هنا.</p>
  <fieldset><legend>الوحدات</legend><div class="nums">${U.map((u, i) => `<button id="p${i}" data-pick="${i}" aria-pressed="${S.pick.includes(i)}" aria-label="الوحدة ${i+1}: ${esc(u.t)}" title="${esc(u.t)}">${i+1}</button>`).join('')}</div>
  <div class="short"><button id="all" data-set="0,${U.length}">الكل</button><button id="h1" data-set="0,${half}">الوحدات 1-${half}</button><button id="h2" data-set="${half},${U.length}">الوحدات ${half+1}-${U.length}</button><button id="none" data-set="0,0">إلغاء التحديد</button></div></fieldset>
  <fieldset><legend>عدد الأسئلة</legend><div class="seg">${[10,20,40,0].map(c => `<button id="c${c}" data-count="${c}" aria-pressed="${S.count===c}">${c || 'كل الأسئلة'}</button>`).join('')}</div></fieldset>
  <fieldset><legend>متى تظهر الإجابة؟</legend><div class="seg"><button id="m1" data-mode="now" aria-pressed="${S.mode==='now'}">بعد كل سؤال</button><button id="m2" data-mode="end" aria-pressed="${S.mode==='end'}">في نهاية الاختبار</button></div></fieldset>
  <div class="seg"><button class="main go" id="go" data-act="start" ${n ? '' : 'disabled'}>${n ? 'ابدأ الاختبار: ' + nq(n) : 'اختر وحدة واحدة على الأقل'}</button>${LAB && pn ? `<button class="go" id="lab" data-act="lab">اختبار عملي: ${nq(pn)}</button>` : ''}${S.quiz && !S.quiz.done ? '<button class="go" data-go="quiz">أكمل اختبارك السابق</button>' : ''}</div>${LAB ? '<p class="hint">الاختبار العملي: نعرض لك كودا فيه خطأ إملائي أو وسم غير مقفل، وأنت تكتشفه من الخيارات.</p>' : ''}
  </div>
  <div class="phone"><div class="screen"><div class="bar"><span>${new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}</span><span class="cam"></span><span>${units(U.length)}</span></div>
  <div class="apps">${U.map((u, i) => { const w = S.wrong.filter(x => x.startsWith(i + '-')).length;
    return `<button class="app" data-go="unit-${i+1}" aria-label="راجع الوحدة ${i+1}: ${esc(u.t)}${w ? '، عندك فيها ' + w + ' من الأخطاء' : ''}"><i style="background:${HUES[i % 4]}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[i]}</svg></i>${w ? `<em>${w}</em>` : ''}<span>${i+1}. ${NAMES[i]}</span></button>`; }).join('')}</div></div></div>
  </div></div>
  <div class="wrap sec"><h2>كل الوحدات</h2><div class="list">${U.map((u, i) => `<div class="row"><div><b>${i+1}. ${T(u.t)}</b><small>${S.best[i] != null ? `أفضل نتيجة: ${S.best[i]} من ${u.q.length}` : `${u.q.length} سؤالا، لم تختبرها كاملة بعد`}</small></div><button data-go="unit-${i+1}">راجع</button><button data-unit="${i}">اختبر</button></div>`).join('')}</div></div>`;
},
unit(k) {
  const u = U[k];
  return `<div class="slab"><div class="wrap head"><div><p>الوحدة ${k+1}</p><h1 tabindex="-1">${T(u.t)}</h1></div><div class="seg end"><button class="main go" data-unit="${k}">اختبر نفسك: ${nq(u.q.length)}</button>${u.p ? `<button class="go" data-lab="${k}">اختبار عملي: ${nq(u.p.length)}</button>` : ''}</div></div></div>
  <div class="wrap"><div class="sec cols">${u.s.map(([h, p]) => `<section><h2>${T(h)}</h2><ul>${p.map(x => `<li>${T(x)}</li>`).join('')}</ul></section>`).join('')}</div>
  <div class="two"><section><h2>${T(u.tb.h)}</h2><div class="scroll"><table><thead><tr>${u.tb.c.map(c => `<th scope="col">${T(c)}</th>`).join('')}</tr></thead><tbody>${u.tb.r.map(r => `<tr>${r.map(c => `<td>${T(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>
  <section><h2>أخطاء شائعة انتبه لها</h2><ul>${u.m.map(x => `<li>${T(x)}</li>`).join('')}</ul></section></div>
  <section class="terms sec"><h2>مصطلحات الوحدة</h2><dl>${u.g.map(term).join('')}</dl></section>
  <div class="nav"><button class="main" data-unit="${k}">اختبر نفسك في الوحدة</button>${u.p ? `<button data-lab="${k}">الاختبار العملي</button>` : ''}${k ? `<button data-go="unit-${k}">السابقة: ${NAMES[k-1]}</button>` : ''}${k < U.length - 1 ? `<button data-go="unit-${k+2}">التالية: ${NAMES[k+1]}</button>` : ''}</div></div>`;
},
terms() {
  return `<div class="wrap sec"><h1 tabindex="-1">المصطلحات</h1><input type="search" id="find" placeholder="ابحث بالعربي أو الإنجليزي" aria-label="ابحث في المصطلحات"><dl id="tl"></dl></div>`;
},
mistakes() {
  const w = S.wrong;
  if (!w.length) return `<div class="wrap sec empty"><h1 tabindex="-1">ما عندك أخطاء محفوظة</h1><p>أي سؤال تخطئ فيه ينحفظ هنا مع إجابته الصحيحة. إذا جاوبت عليه صح في اختبار ثاني ينحذف من القائمة.</p><button class="main" ${EXAM ? 'data-act="fresh">ابدأ الاختبار' : 'data-go="home">جهز اختبارا'}</button></div>`;
  return `<div class="wrap quiz"><h1 tabindex="-1">أخطاؤك المحفوظة: ${nq(w.length)}</h1><p>السؤال ينحذف من هنا إذا جاوبت عليه صح.</p><div class="act"><button class="main" data-act="retry">اختبرني في أخطائي</button></div><div class="sec">${w.slice().reverse().map(id => wrongRow(id)).join('')}</div></div>`;
},
quiz() {
  const z = S.quiz;
  if (!z) return `<div class="wrap sec empty"><h1 tabindex="-1">ما فيه اختبار شغال</h1><p>اختر الوحدات وعدد الأسئلة من الرئيسية.</p><button class="main" data-go="home">الرئيسية</button></div>`;
  if (z.done) return result(z);
  const it = z.items[z.at], q = Q(it.id), n = z.items.length, shown = z.mode === 'now' && it.ans != null, lastQ = z.at === n - 1;
  const left = z.items.filter(x => x.ans == null).length;
  return `<div class="wrap quiz"><div class="top"><span>سؤال ${z.at+1} من ${n}</span><button data-act="quit">إنهاء الاختبار</button></div>
  <div class="prog"><i style="width:${(z.at + (shown ? 1 : 0)) / n * 100}%"></i></div>
  <h1 tabindex="-1"${LTR}>${X(q.text)}</h1><p>${EXAM ? (q.tf ? (q.pic ? 'شف الصورة: صح أم خطأ؟' : 'هل الجملة مكتوبة صح؟') : '') : `الوحدة ${q.u+1}: ${T(U[q.u].t)}${q.tf ? '. صح أم خطأ؟' : ''}`}</p>${q.pic ? `<div class="pic">${q.pic}</div>` : ''}${codeBox(q.code, shown)}
  <div class="opts"${LTR}>${it.order.map((o, i) => { const ok = shown && o === q.right, no = shown && o === it.ans && !ok;
    return `<button class="opt${ok ? ' ok' : no ? ' no' : ''}" id="o${i}" data-opt="${o}" ${shown ? 'disabled' : `aria-pressed="${it.ans === o}"`}><i>${LET[i]}</i><span>${O(q, o)}</span>${ok ? '<b>✓ الإجابة الصحيحة</b>' : no ? '<b>✗ إجابتك</b>' : ''}</button>`; }).join('')}</div>
  <div aria-live="polite">${shown ? `<div class="why"><h3 class="${it.ans === q.right ? 'good' : 'bad'}">${it.ans === q.right ? 'إجابتك صحيحة' : 'إجابتك غير صحيحة'}</h3><p>${T(q.why)}</p>${fixBox(q.code)}</div>` : ''}</div>
  <div class="act">${EXAM ? (z.at ? '<button data-act="prev">رجوع للسؤال السابق</button>' : '<button data-act="out">رجوع للاختبارات</button>') : ''}${!EXAM && z.mode === 'end' && z.at ? '<button data-act="prev">السابق</button>' : ''}
  ${lastQ ? `<button class="main" id="next" data-act="finish" ${z.mode === 'now' && !shown ? 'disabled' : ''}>${z.mode === 'end' && left ? `سلم الاختبار (باقي ${nq(left)} بدون إجابة)` : 'اعرض النتيجة'}</button>` : `<button class="main" id="next" data-act="next" ${z.mode === 'now' && !shown ? 'disabled' : ''}>${z.mode === 'end' && it.ans == null ? 'تخط السؤال' : 'السؤال التالي'}</button>`}</div></div>`;
}};
const term = ([a, b]) => `<div><dt>${T(a)}</dt><dd>${T(b)}</dd></div>`;
// القاعدة المرتبطة بالسؤال، أو -1
const ruleOf = id => !EXAM ? -1 : id[0] === '1' ? U[1].q[+id.split('-')[1]][4] : window.RULES.list.findIndex(r => r.q.includes(+id.split('-')[1]));
function wrongRow(id, ans) {
  const q = Q(id);
  return `<div class="wrong"><h3${LTR}>${X(q.text)}</h3>${codeBox(q.code, true)}${ans === undefined ? '' : `<p class="bad">إجابتك: ${ans == null ? 'بدون إجابة' : O(q, ans)}</p>`}<p class="good"><b>الصحيح: ${O(q, q.right)}</b></p><p>${T(q.why)}${EXAM ? '' : ` <button data-go="unit-${q.u+1}">راجع الوحدة ${q.u+1}</button>`}${ruleOf(id) < 0 ? '' : ` <button data-go="rule-${ruleOf(id) + 1}">راجع القاعدة</button>`}</p></div>`;
}
function result(z) {
  const n = z.items.length, bad = z.items.filter(it => it.ans !== Q(it.id).right), ok = n - bad.length, pc = Math.round(ok / n * 100), by = {};
  z.items.forEach(it => { const q = Q(it.id), b = by[q.u] ??= [0, 0]; b[1]++; if (it.ans === q.right) b[0]++; });
  const msg = pc >= 90 ? 'ممتاز، المادة ثابتة عندك.' : pc >= 70 ? 'جيد جدا. راجع الأسئلة اللي تحت وتكمل.' : EXAM ? 'شف الإجابات الصحيحة تحت، ثم أعد الأسئلة اللي أخطأت فيها.' : pc >= 50 ? 'نص الطريق. ركز على الوحدات الأقل في الأعمدة.' : 'ارجع لملخص الوحدات أولا، ثم أعد الاختبار.';
  return `<div class="slab"><div class="wrap res"><div class="score">${pc}%</div><div><h1 tabindex="-1">أجبت ${ok} من ${n}</h1><p>${msg}</p><div class="act">${bad.length ? '<button class="main" data-act="again">أعد الأسئلة الخاطئة</button>' : ''}<button data-${EXAM ? 'act="fresh"' : 'go="home"'}>اختبار جديد</button></div></div></div></div>
  <div class="wrap quiz">${Object.keys(by).length > 1 ? `<h2>${EXAM ? 'نتيجتك حسب نوع الأسئلة' : 'نتيجتك في كل وحدة'}</h2><div class="bars">${Object.keys(by).map(u => `<div><span>${+u+1}. ${NAMES[u]}</span><u><i style="width:${by[u][0] / by[u][1] * 100}%"></i></u><span>${by[u][0]}/${by[u][1]}</span></div>`).join('')}</div>` : ''}
  ${bad.length ? `<div class="sec"><h2>الأسئلة اللي أخطأت فيها</h2>${bad.map(it => wrongRow(it.id, it.ans)).join('')}</div>` : ''}</div>`;
}

function route() {
  const h = location.hash.slice(1), r = EXAM && h.match(/^rule-(\d+)$/);
  if (EXAM && h === 'tests') return ['rules', 'tests'];
  if (EXAM ? r : h === 'rules') return EXAM ? ['rules', 'rule' + (r[1] - 1)] : ['home'];
  const m = h.match(/^unit-(\d+)$/), k = m && +m[1] - 1;
  return m && U[k] ? ['unit', k] : VIEWS[h] && h !== 'unit' ? [h] : ['home'];
}
// قسم الإنجليزي: يفتح على الشرح، وإذا ما فيه اختبار شغال يروح لأزرار الاختبارات
function exam() {
  // اختبار محفوظ ما فيه كل الأسئلة (مثلا قبل إضافة أسئلة جديدة): يبدأ من جديد بالكل
  if (!booted && S.quiz && !S.quiz.done && !S.quiz.kind && S.quiz.items.length !== U[0].q.length) S.quiz = null;
  const v = route()[0];
  if (['rules','mistakes'].includes(v) || (v === 'quiz' && S.quiz)) return false;
  location.replace(v === 'quiz' ? '#tests' : '#rules');
  return true;
}
function draw(keep) {
  if (EXAM && exam()) return;
  const [v, k] = route(), id = keep && document.activeElement?.id;
  app.innerHTML = VIEWS[v](k);
  for (const x of ['home','rules','quiz','mistakes','terms']) { const b = document.getElementById('n-' + x); if (b) v === x ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); }
  document.getElementById('n-mistakes').textContent = 'أخطائي' + (S.wrong.length ? ` (${S.wrong.length})` : '');
  if (v === 'terms') { const f = document.getElementById('find'); f.oninput = filter; filter(); }
  const at = !keep && v === 'rules' && document.getElementById(k);
  if (v === 'rules') document.getElementById('num').oninput = count;
  if (at) { at.scrollIntoView(); at.querySelector('h2').focus({preventScroll:true}); }
  else if (keep) { if (id) document.getElementById(id)?.focus({preventScroll:true}); }
  else { scrollTo(0, 0); if (booted) app.querySelector('h1')?.focus({preventScroll:true}); }
}
// عدد الأسئلة العشوائية من خانة الكتابة
function count(e) {
  const N = U[1].q.length, n = Math.floor(+e.target.value.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))), b = document.getElementById('rgo'), ok = n >= 1 && n <= N;
  b.disabled = !ok; b.textContent = ok ? 'أسئلة عشوائية: ' + nq(n) : `اكتب رقما من 1 إلى ${N}`;
  if (ok) { S.rn = n; save(); }
  document.querySelectorAll('[data-rn]').forEach(x => x.setAttribute('aria-pressed', +x.dataset.rn === n));
}
function filter() {
  const s = document.getElementById('find').value.trim().toLowerCase(), all = U.flatMap(u => u.g).filter(([a, b]) => (a + ' ' + b).toLowerCase().includes(s));
  document.getElementById('tl').innerHTML = all.map(term).join('') || '<p>ما لقينا مصطلحا بهذا الاسم. جرب كلمة أقصر.</p>';
}
function go(h) { if (location.hash.slice(1) === h) draw(); else location.hash = h; }
let booted = false;
addEventListener('hashchange', () => draw());

app.parentElement.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  const d = b.dataset, z = S.quiz;
  if (d.go) return go(d.go);
  if (d.unit) return start(allOf([+d.unit]));
  if (d.lab) return start(labOf([+d.lab]));
  if (d.pick) { const i = +d.pick; S.pick = S.pick.includes(i) ? S.pick.filter(x => x !== i) : [...S.pick, i].sort((a, b) => a - b); save(); return draw(true); }
  if (d.set) { const [a, c] = d.set.split(',').map(Number); S.pick = U.map((_, i) => i).filter(i => i >= a && i < c); save(); return draw(true); }
  if (d.rn) { S.rn = +d.rn; save(); return draw(true); }
  if (d.count) { S.count = +d.count; save(); return draw(true); }
  if (d.mode) { S.mode = d.mode; save(); return draw(true); }
  if (d.opt) {
    const it = z.items[z.at]; it.ans = +d.opt;
    if (z.mode === 'now') { mark(it); save(); draw(true); document.getElementById('next').focus({preventScroll:true}); document.getElementById('next').scrollIntoView({block:'nearest'}); }
    else { save(); draw(true); }
    return;
  }
  const act = {
    start: () => start(sample(S.pick, S.count || 999)),
    lab: () => start(sample(S.pick, S.count || 999, labOf)),
    retry: () => start(S.wrong, 'now'),
    again: () => start(z.items.filter(it => it.ans !== Q(it.id).right).map(it => it.id), 'now'),
    next: () => { z.at++; save(); draw(); },
    prev: () => { z.at--; save(); draw(); },
    fresh: () => go('tests'),
    out: () => go('tests'),
    period: () => start(allOf([0]), 'now'),
    random: () => start(mixed(S.rn), 'now'),
    finish: () => { finish(); draw(); },
    quit: () => { // يحسب الأسئلة اللي جاوبت عليها فقط
      z.items = z.items.filter(it => it.ans != null);
      if (z.items.length) { finish(); draw(); } else { S.quiz = null; save(); go(EXAM ? 'tests' : 'home'); }
    }}[d.act];
  if (act) act();
});
// لوحة المفاتيح: 1-4 لاختيار الإجابة
addEventListener('keydown', e => {
  if (route()[0] !== 'quiz' || e.ctrlKey || e.metaKey || e.altKey) return;
  const b = /^[1-4]$/.test(e.key) && document.getElementById('o' + (e.key - 1));
  if (b) b.click();
});
draw(); booted = true;
}
