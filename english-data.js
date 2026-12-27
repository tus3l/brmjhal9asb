// إنجليزي 4: اختبار فقط
// السؤال: [نص, [الصحيح أولا, ثم المشتتات], الشرح, صورة اختيارية] أو [نص, true/false, الشرح, صورة] — الخيارات تتبدل عشوائيا وقت العرض
{
const FLASHLIGHT = `<svg viewBox="0 0 360 150" role="img" aria-label="صورة أداة"><path d="M232 48 350 8v134l-118-40z" fill="#ffe37a"/><rect x="30" y="54" width="140" height="42" rx="10" fill="#2457d6"/><path d="M170 54l44-18v78l-44-18z" fill="#173c99"/><rect x="212" y="32" width="20" height="86" rx="6" fill="#101418"/><rect x="84" y="46" width="38" height="13" rx="6" fill="#c43d27"/><path d="M46 64v22M58 64v22M70 64v22" stroke="#8fb0ff" stroke-width="4" stroke-linecap="round"/></svg>`;
const ROOM = `<svg viewBox="0 0 520 290" role="img" aria-label="غرفة فيها مكتب وتقويم وحوض سمك وشنطة ومقص"><rect width="520" height="240" fill="#eef3f8"/><rect y="240" width="520" height="50" fill="#d9c4a5"/>
<rect x="24" y="146" width="210" height="12" rx="3" fill="#8a5a33"/><path d="M38 158v100M220 158v100" stroke="#8a5a33" stroke-width="11"/>
<path d="M50 146h40M70 146v-44" stroke="#101418" stroke-width="7" stroke-linecap="round"/><path d="M46 104 58 66h24l12 38z" fill="#e0a800"/>
<g fill="none" stroke="#c43d27" stroke-width="5"><circle cx="134" cy="136" r="8"/><circle cx="134" cy="118" r="8"/></g><path d="m141 133 48-20M141 121l48 20" stroke="#59646e" stroke-width="5" stroke-linecap="round"/>
<path d="M283 216v-8a6 6 0 0 1 6-6h22a6 6 0 0 1 6 6v8" fill="none" stroke="#3c2413" stroke-width="6"/><rect x="256" y="216" width="88" height="54" rx="7" fill="#6b4022"/><path d="M256 238h88" stroke="#3c2413" stroke-width="3"/><rect x="293" y="232" width="14" height="12" rx="2" fill="#e0a800"/>
<rect x="382" y="198" width="120" height="66" rx="4" fill="#8a5a33"/><rect x="388" y="128" width="108" height="70" rx="4" fill="#bfe3f7" stroke="#59646e" stroke-width="4"/><path d="M390 142h104v54H390z" fill="#6bb9e6"/>
<path d="M412 168c8-10 22-10 28 0-6 10-20 10-28 0zM440 168l11-8v16z" fill="#f07b2b"/><path d="M458 184c5-6 14-6 18 0-4 6-13 6-18 0zM458 184l-7-5v10z" fill="#ffd84a"/>
<rect x="402" y="24" width="80" height="78" rx="4" fill="#fff" stroke="#59646e" stroke-width="3"/><path d="M402 28a4 4 0 0 1 4-4h72a4 4 0 0 1 4 4v16h-80z" fill="#c43d27"/><path d="M414 58h6M430 58h6M446 58h6M462 58h6M414 73h6M430 73h6M446 73h6M462 73h6M414 88h6M430 88h6M446 88h6" stroke="#101418" stroke-width="6"/></svg>`;
window.UNITS = [{t: 'إنجليزي 4', q: [
  ['She ______ have headphones.', ["doesn't", "don't", "isn't", "aren't"], 'مع She نستخدم doesn\'t للنفي، وبعدها الفعل بدون إضافات: have.'],
  ['I ______ a car.', ['have', 'has', 'having', 'am'], 'مع I نستخدم have. أما has فتأتي مع He وShe وIt.'],
  ['How often do you go bowling?', ['Once a month', 'At the mall', 'With my brother', 'By car'], 'How often تسأل عن عدد المرات، والجواب "مرة في الشهر".'],
  ['He ______ a car.', ['has', 'have', 'having', 'is'], 'مع He نستخدم has.'],
  ['Do you have a CD player?', ['Yes, I do', 'Yes, I am', 'Yes, I does', 'Yes, he does'], 'السؤال بدأ بكلمة Do والكلام موجه لك، فالجواب بنفس الفعل مع I.'],
  ['Where do you play football?', ['At school', 'On Friday', 'With my friends', 'Twice a week'], 'Where تسأل عن المكان.'],
  ['What do you do?', ['I am a student', 'I am fine', 'I am from Riyadh', 'I am twenty years old'], 'هذا السؤال معناه: ما عملك أو مهنتك؟'],
  ['You ______ have a motorcycle.', ["don't", "doesn't", "isn't", "aren't"], 'مع You نستخدم don\'t للنفي.'],
  ['What do you like to do in your free time?', ['I like to play football', 'I get up at six every day', 'I am a student', 'I live in a big city'], 'السؤال عن الشيء اللي تحب تسويه في وقت فراغك.'],
  ['Who do you go shopping with?', ['Alone', 'At the mall', 'On Friday', 'By car'], 'Who تسأل عن الشخص اللي تروح معه، والجواب هنا "لوحدي".'],
  ['Does he ______ sunglasses?', ['have', 'has', 'having', 'had'], 'بعد Does يرجع الفعل لأصله، فنقول have حتى مع he.'],
  ['What does he do?', ['He is a taxi driver', 'He is at home now', 'He is thirty years old', 'He is from Jeddah'], 'السؤال عن مهنته، والجواب "سائق تاكسي".'],
  ['When does he go jogging?', ['In the morning', 'In the park', 'With his friend', 'Three kilometers'], 'When تسأل عن الوقت. انتبه: الصحيح في اللغة in the morning وليس on the morning.'],
  ['He ______ to work by bus.', ['gets', 'get', 'getting', 'to get'], 'مع He نضيف s للفعل في المضارع البسيط.'],
  ['What ______ she do?', ['does', 'do', 'is', 'are'], 'مع she نستخدم does في السؤال.'],
  ['Do ______ work at night?', ['you', 'he', 'she', 'it'], 'Do تأتي مع you. أما he وshe وit فتأخذ Does.'],
  ['Is Mary Chinese?', ['Yes, she is', 'Yes, he is', 'Yes, she does', 'Yes, I am'], 'السؤال بدأ بكلمة Is وMary مؤنث، فالجواب بـ she مع is.'],
  ['Look at the picture and choose the correct answer.', ['flashlight', 'headphones', 'sunglasses', 'motorcycle'], 'flashlight معناها كشاف.', FLASHLIGHT],
  ['Does the airline pilot wear a uniform?', ['Yes, he does', 'Yes, he is', 'Yes, he do', "No, he isn't"], 'الطيار يلبس زيا رسميا، والسؤال بدأ بكلمة Does فالجواب does.'],
  ['Does the cashier work outdoors?', ["No, he doesn't", 'Yes, he does', "No, he isn't", "No, he don't"], 'outdoors معناها في الخارج، والكاشير يشتغل داخل المحل.'],
  ['Does the chef sit down at work?', ["No, he doesn't", 'Yes, he does', "No, he isn't", "No, he don't"], 'الطباخ يشتغل وهو واقف، والسؤال بدأ بكلمة Does فالجواب doesn\'t.'],
  ['______ I have your name, please?', ['Could', 'Does', 'Are', 'Is'], 'Could تستخدم للطلب بأدب: ممكن اسمك لو سمحت؟'],
  ['The calendar is on the wall on the right, over the fish tank.', true, 'التقويم معلق على الجدار في اليمين، فوق حوض السمك.', ROOM],
  ['The scissors are on the desk next to the briefcase.', false, 'المقص على المكتب بجانب المصباح، أما الشنطة (briefcase) فعلى الأرض.', ROOM],
  ['______ they speak English?', ['Do', 'Does', 'Is', 'Are'], 'مع they نستخدم Do، والفعل speak يبقى على أصله.'],
  ['How do you ______ "Alharbi"?', ['spell', 'spells', 'spelling', 'speak'], 'spell معناها تتهجى، والسؤال: كيف تتهجى اسم الحربي؟']
]}];
}
