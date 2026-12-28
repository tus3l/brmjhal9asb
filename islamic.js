// قسم دراسات إسلامية: يفتح على الأسئلة مباشرة. ثلاثة أجزاء: صح وخطأ، اختيارات، وصل
{
const D = window.ISL, app = document.getElementById('app'), KEY = 'islamic-v1', $ = id => document.getElementById(id);
const PARTS = {tf: 'صح وخطأ', mc: 'اختيارات', match: 'وصل'}, LET = ['أ','ب','ج','د'], N = D.match.length;
const range = n => [...Array(n).keys()];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const nq = n => n === 1 ? 'سؤال واحد' : n === 2 ? 'سؤالان' : n <= 10 ? n + ' أسئلة' : n > 99 && n % 100 < 3 ? n + ' سؤال' : n > 99 && n % 100 < 11 ? n + ' أسئلة' : n + ' سؤالا';

// حفظ التقدم في نفس المتصفح
let S = {tab: 'tf', wrong: []};
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

// رقم السؤال مثل tf-3. وأخطاء الوصل تنعاد كسؤال اختيارات
function Q(id) {
  const [k, n] = id.split('-'), i = +n, q = D[k][i];
  if (k === 'tf') return {text: q[0], opts: ['صح', 'خطأ'], right: q[1] ? 0 : 1, why: q[2], tf: true};
  if (k === 'mc') return {text: q[0], opts: q[1], right: 0, why: q[2]};
  return {text: 'اختر المناسب: ' + q[0], opts: [0, 1, 5, 9].map(d => D.match[(i + d) % N][1]), right: 0, why: `${q[0]}: ${q[1]}.`};
}
const pack = ids => ({at: 0, done: false, items: shuffle(ids).map(id => ({id, order: Q(id).tf ? [0, 1] : shuffle([0, 1, 2, 3]), ans: null}))});
const idsOf = k => D[k].map((_, i) => k + '-' + i);
// كل محاولة وصل جديدة تغير أماكن العمودين. link: المصطلح ← التعريف
const fresh = k => S[k] = k === 'match' ? {a: shuffle(range(N)), b: shuffle(range(N)), link: {}, done: false} : pack(idsOf(k));
function mark(id, ok) { S.wrong = S.wrong.filter(x => x !== id); if (!ok) S.wrong.push(id); }

let sel = null; // العنصر المختار في الوصل: ['a' أو 'b', رقمه]

const row = (id, ans) => { const q = Q(id); return `<div class="wrong"><h3>${esc(q.text)}</h3>${ans == null ? '' : `<p class="bad">إجابتك: ${esc(q.opts[ans])}</p>`}<p class="good"><b>الصحيح: ${esc(q.opts[q.right])}</b></p>${id[0] === 'm' && id[1] === 'a' ? '' : `<p>${esc(q.why)}</p>`}</div>`; };
const after = k => k === 'tf' ? '<button data-go="mc">روح للاختيارات</button>' : k === 'mc' ? '<button data-go="match">روح للوصل</button>' : '';

function quiz(k) {
  const z = S[k];
  if (z.done) return result(k, z);
  const it = z.items[z.at], q = Q(it.id), n = z.items.length, shown = it.ans != null;
  return `<div class="wrap quiz"><div class="top"><span>${k === 'retry' ? 'أخطائي' : PARTS[k]}: سؤال ${z.at + 1} من ${n}</span><button data-act="quit">إنهاء الاختبار</button></div>
  <div class="prog"><i style="width:${(z.at + (shown ? 1 : 0)) / n * 100}%"></i></div>
  <h1 tabindex="-1">${esc(q.text)}</h1><p>${q.tf ? 'صح أم خطأ؟' : 'اختر الإجابة الصحيحة'}</p>
  <div class="opts">${it.order.map((o, i) => { const ok = shown && o === q.right, no = shown && o === it.ans && !ok;
    return `<button class="opt${ok ? ' ok' : no ? ' no' : ''}" id="o${i}" data-opt="${o}" ${shown ? 'disabled' : ''}><i>${LET[i]}</i><span>${esc(q.opts[o])}</span>${ok ? '<b>✓ الإجابة الصحيحة</b>' : no ? '<b>✗ إجابتك</b>' : ''}</button>`; }).join('')}</div>
  <div aria-live="polite">${shown ? `<div class="why"><h3 class="${it.ans === q.right ? 'good' : 'bad'}">${it.ans === q.right ? 'إجابتك صحيحة' : 'إجابتك غير صحيحة'}</h3><p>${esc(q.why)}</p></div>` : ''}</div>
  <div class="act">${z.at ? '<button data-act="prev">السؤال السابق</button>' : ''}<button class="main" id="next" data-act="next" ${shown ? '' : 'disabled'}>${z.at === n - 1 ? 'اعرض النتيجة' : 'السؤال التالي'}</button></div></div>`;
}
function result(k, z) {
  const n = z.items.length, bad = z.items.filter(it => it.ans !== Q(it.id).right), ok = n - bad.length, pc = Math.round(ok / n * 100);
  return `<div class="slab"><div class="wrap res"><div class="score">${pc}%</div><div><h1 tabindex="-1">أجبت ${ok} من ${n}</h1><p>${pc >= 90 ? 'ممتاز، المادة ثابتة عندك.' : pc >= 70 ? 'جيد جدا. راجع الأسئلة اللي تحت وتكمل.' : 'شف الإجابات الصحيحة تحت، ثم أعد الأسئلة اللي أخطأت فيها.'}</p>
  <div class="act">${bad.length ? '<button class="main" data-act="again">أعد الأسئلة الخاطئة</button>' : ''}${k === 'retry' ? '' : `<button data-act="fresh">${k === 'tf' ? 'أعد صح وخطأ' : 'أعد الاختيارات'} من جديد</button>`}${after(k)}</div></div></div></div>
  <div class="wrap quiz">${bad.length ? `<div class="sec"><h2>الأسئلة اللي أخطأت فيها</h2>${bad.map(it => row(it.id, it.ans)).join('')}</div>` : ''}</div>`;
}
function match() {
  const z = S.match, back = {}, at = z.a.reduce((o, t, i) => (o[t] = i + 1, o), {}), n = Object.keys(z.link).length;
  for (const t in z.link) back[z.link[t]] = +t;
  const good = range(N).filter(t => z.link[t] === t).length, name = i => esc(D.match[i][0]);
  const cell = (c, i) => {
    const mate = c === 'a' ? z.link[i] : back[i], on = sel && sel[0] === c && sel[1] === i, t = c === 'a' ? i : mate, ok = mate === i;
    const tag = !z.done || c === 'a' ? '' : ok ? '<b class="good">✓ صحيح</b>' : `<b class="bad">✗ وصلته بـ: ${name(mate)}</b><b class="good">الصحيح: ${name(i)}</b>`;
    return `<button class="node ${c}${z.done ? ok ? ' ok' : ' no' : mate != null ? ' on' : ''}" id="${c}${i}" data-node="${c}-${i}" ${z.done ? 'disabled' : `aria-pressed="${!!on}"`}><i${t != null && !z.done && mate != null ? ` style="background:${hue(at[t])}"` : ''}>${t == null ? '' : at[t]}</i><span>${esc(D.match[i][c === 'a' ? 0 : 1])}${tag}</span></button>`;
  };
  return `${z.done ? `<div class="slab"><div class="wrap res"><div class="score">${Math.round(good / N * 100)}%</div><div><h1 tabindex="-1">وصلت ${good} من ${N} صح</h1><p>الأخضر صحيح، والأحمر خطأ ومكتوب تحته الصحيح.</p><div class="act"><button class="main" data-act="fresh">أعد الوصل بأماكن جديدة</button></div></div></div></div><div class="wrap match">`
  : `<div class="wrap match"><h1 tabindex="-1">صل كل مصطلح بتعريفه</h1><p>اضغط المصطلح ثم تعريفه. إذا غلطت وصله من جديد ويتغير. الرقم على التعريف هو رقم المصطلح اللي وصلته به.</p>`}
  <div class="board" id="board"><svg id="lines" aria-hidden="true"></svg>${range(N).map(r => cell('a', z.a[r]) + cell('b', z.b[r])).join('')}</div></div>
  ${z.done ? '' : `<div class="dock"><div class="wrap"><span aria-live="polite">${sel ? `اخترت: <b>${esc(D.match[sel[1]][sel[0] === 'a' ? 0 : 1])}</b>` : `وصلت ${n} من ${N}`}</span><button data-act="mix">لخبط الأماكن</button><button class="main" data-act="check" ${n < N ? 'disabled' : ''}>${n < N ? `باقي ${N - n}` : 'صحح الوصل'}</button></div></div>`}`;
}
const hue = n => ['#2457d6', '#c43d27', '#0f716a', '#8a3fb8', '#9a5b00', '#b0246b'][n % 6];
// يرسم الخطوط بين العمودين. to: مكان الماوس وقت السحب
function lines(to) {
  const board = $('board'); if (!board) return;
  const z = S.match, box = board.getBoundingClientRect(), svg = $('lines');
  const end = (c, i) => { const r = $(c + i).getBoundingClientRect(); return [(c === 'a' ? r.left : r.right) - box.left, r.top + r.height / 2 - box.top]; };
  const path = ([x, y], [u, v], color, cls = '') => { const m = (x + u) / 2; return `<path class="${cls}" d="M${x} ${y}C${m} ${y} ${m} ${v} ${u} ${v}" stroke="${color}"/>`; };
  svg.innerHTML = z.a.map((t, i) => z.link[t] == null ? '' : path(end('a', t), end('b', z.link[t]), z.done ? z.link[t] === t ? 'var(--ok)' : 'var(--no)' : hue(i + 1), sel && (sel[0] === 'a' ? sel[1] === t : sel[1] === z.link[t]) ? 'hot' : '')).join('')
    + (to && sel ? path(end(...sel), [to[0] - box.left, to[1] - box.top], 'currentColor', 'hot') : '');
}
function tap(c, i) {
  const z = S.match;
  if (!sel || sel[0] === c) sel = sel && sel[1] === i ? null : [c, i];
  else {
    const t = c === 'a' ? i : sel[1], d = c === 'b' ? i : sel[1];
    for (const k in z.link) if (z.link[k] === d) delete z.link[k];
    z.link[t] = d; sel = null; save();
  }
  draw(true);
}
function mistakes() {
  const w = S.wrong;
  if (!w.length) return `<div class="wrap sec empty"><h1 tabindex="-1">ما عندك أخطاء محفوظة</h1><p>أي سؤال تخطئ فيه ينحفظ هنا مع إجابته الصحيحة. إذا جاوبت عليه صح مرة ثانية ينحذف من القائمة.</p><button class="main" data-go="${S.tab}">ارجع للأسئلة</button></div>`;
  return `<div class="wrap quiz"><h1 tabindex="-1">أخطاؤك المحفوظة: ${nq(w.length)}</h1><p>السؤال ينحذف من هنا إذا جاوبت عليه صح.</p><div class="act"><button class="main" data-act="retry">اختبرني في أخطائي</button></div><div class="sec">${w.slice().reverse().map(id => row(id)).join('')}</div></div>`;
}

const route = () => { const h = location.hash.slice(1); return PARTS[h] || h === 'mistakes' || (h === 'retry' && S.retry) ? h : S.tab; };
let booted = false;
function draw(keep) {
  const v = route(), id = keep && document.activeElement?.id;
  if (PARTS[v]) { if (S.tab !== v || !S[v]) { S.tab = v; S[v] || fresh(v); save(); } }
  if (v !== 'match') sel = null;
  app.innerHTML = v === 'match' ? match() : v === 'mistakes' ? mistakes() : quiz(v);
  for (const x of [...Object.keys(PARTS), 'mistakes']) { const b = $('n-' + x); v === x || (v === 'retry' && x === 'mistakes') ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); }
  $('n-mistakes').textContent = 'أخطائي' + (S.wrong.length ? ` (${S.wrong.length})` : '');
  if (v === 'match') { lines(); new ResizeObserver(() => lines()).observe($('board')); }
  if (keep) { if (id) $(id)?.focus({preventScroll: true}); }
  else { scrollTo(0, 0); if (booted) app.querySelector('h1')?.focus({preventScroll: true}); }
}
function go(h) { if (location.hash.slice(1) === h) draw(); else location.hash = h; }
addEventListener('hashchange', () => draw());

app.parentElement.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  const d = b.dataset, v = route(), z = S[v];
  if (d.go) return go(d.go);
  if (d.node) { const [c, i] = d.node.split('-'); return tap(c, +i); }
  if (d.opt) {
    const it = z.items[z.at]; it.ans = +d.opt; mark(it.id, it.ans === Q(it.id).right); save(); draw(true);
    $('next').focus({preventScroll: true}); $('next').scrollIntoView({block: 'nearest'});
    return;
  }
  const act = {
    next: () => { if (z.at === z.items.length - 1) z.done = true; else z.at++; save(); draw(); },
    prev: () => { z.at--; save(); draw(); },
    // يحسب الأسئلة اللي جاوبت عليها فقط
    quit: () => { z.items = z.items.filter(it => it.ans != null); if (z.items.length) z.done = true; else if (v === 'retry') { S.retry = null; save(); return go('mistakes'); } else fresh(v); save(); draw(); },
    fresh: () => { sel = null; fresh(v); save(); draw(); },
    // يغير الأماكن بدون ما يحذف اللي وصله
    mix: () => { z.a = shuffle(z.a); z.b = shuffle(z.b); save(); draw(true); },
    again: () => { S.retry = pack(z.items.filter(it => it.ans !== Q(it.id).right).map(it => it.id)); save(); go('retry'); },
    retry: () => { S.retry = pack(S.wrong); save(); go('retry'); },
    check: () => { sel = null; z.done = true; range(N).forEach(t => mark('match-' + t, z.link[t] === t)); save(); draw(); },
  }[d.act];
  if (act) act();
});
// السحب بالماوس من عمود إلى الثاني
let drag = null;
const node = e => document.elementFromPoint(e.clientX, e.clientY)?.closest?.('.node:not(:disabled)');
addEventListener('pointerdown', e => { const n = e.pointerType === 'mouse' && e.button === 0 && node(e); drag = n ? {from: n.dataset.node.split('-'), x: e.clientX, y: e.clientY} : null; });
addEventListener('pointermove', e => {
  if (!drag) return;
  if (!drag.on && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8) { drag.on = true; sel = [drag.from[0], +drag.from[1]]; draw(true); }
  if (drag.on) lines([e.clientX, e.clientY]);
});
addEventListener('pointerup', e => {
  const g = drag; drag = null; if (!g?.on) return;
  const [c, i] = node(e)?.dataset.node.split('-') || [];
  if (c && c !== g.from[0]) tap(c, +i); else { sel = null; draw(true); }
  // يمنع الضغطة اللي تجي بعد السحب
  addEventListener('click', stop, {capture: true, once: true}); setTimeout(() => removeEventListener('click', stop, true));
});
const stop = e => { e.stopPropagation(); e.preventDefault(); };
// لوحة المفاتيح: 1-4 لاختيار الإجابة
addEventListener('keydown', e => { if (/^[1-4]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) $('o' + (e.key - 1))?.click(); });
draw(); booted = true;
}
