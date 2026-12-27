// إنجليزي 4: أسئلة الاختبار
// السؤال: [نص, [الصحيح أولا, ثم المشتتات], الشرح, صورة اختيارية] أو [نص, true/false, الشرح, صورة] — الخيارات تتبدل عشوائيا وقت العرض
{
// alt ما يذكر الجواب
const pic = (f, w, h) => `<img src="img/${f}.jpg" width="${w}" height="${h}" alt="صورة السؤال">`;
const FLASHLIGHT = pic('flashlight', 375, 327), PILOT = pic('pilot', 294, 282), CASHIER = pic('cashier', 321, 282), CHEF = pic('chef', 189, 258), ROOM = pic('office', 904, 544);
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
  ['Look at the picture and choose the correct answer.', ['flashlight', 'tent', 'sunglasses', 'headphones'], 'flashlight معناها كشاف.', FLASHLIGHT],
  ['Does the airline pilot wear a uniform?', ['Yes, he does', "No, he doesn't", 'Yes, he is', 'Yes, he do'], 'الطيار يلبس زيا رسميا، والسؤال بدأ بكلمة Does فالجواب does.', PILOT],
  ['Does the cashier work outdoors?', ["No, he doesn't", 'Yes, he does', "No, he isn't", "No, he don't"], 'outdoors معناها في الخارج، والكاشير يشتغل داخل المحل.', CASHIER],
  ['Does the chef sit down at work?', ["No, he doesn't", 'Yes, he does', "No, he isn't", "No, he don't"], 'الطباخ يشتغل وهو واقف، والسؤال بدأ بكلمة Does فالجواب doesn\'t.', CHEF],
  ['______ I have your name, please?', ['Could', 'Would', 'Does', 'Are'], 'Could تستخدم للطلب بأدب: ممكن اسمك لو سمحت؟ أما Would فما تناسب I هنا.'],
  ['The calendar is on the wall on the right, over the fish tank.', true, 'التقويم معلق على الجدار في اليمين، فوق حوض السمك.', ROOM],
  ['The scissors are on the desk next to the briefcase.', true, 'المقص على المكتب الأمامي، بجانب الشنطة (briefcase) مباشرة.', ROOM],
  ['______ they speak English?', ['Do', 'Does', 'Is', 'Are'], 'مع they نستخدم Do، والفعل speak يبقى على أصله.'],
  ['How do you ______ "Alharbi"?', ['spell', 'spells', 'spelling', 'speak'], 'spell معناها تتهجى، والسؤال: كيف تتهجى اسم الحربي؟'],
  ['Could you tell me your phone number, please?', ["Sure, it's 058976345", "Sure, it's Ali Omar", "Sure, it's on the desk", "Sure, it's nine o'clock"], 'السؤال يطلب رقم الجوال (phone number)، فالجواب رقم.'],
  ['______ the woman from Spain?', ['Is', 'Are', 'Do', 'Am'], 'the woman مفرد، والسؤال عن بلدها، فنستخدم Is.'],
  ['______ the man live in the city?', ['Does', 'Do', 'Is', 'Are'], 'the man مفرد، والسؤال فيه الفعل live، فنستخدم Does.'],
  ['Am I late?', ['No, you are not', 'No, she is not', 'No, they are not', 'No, it is not'], 'السائل يسأل عن نفسه بـ I، فالجواب له بـ you.'],
  ['Does she live near the school?', ['Yes, she does', "No, she isn't", 'Yes, she is', 'Yes, she do'], 'السؤال بدأ بكلمة Does، فالجواب بنفس الفعل: does.'],
  ['They ______ in Seoul.', ['live', 'lives', 'living', 'is live'], 'مع They يبقى الفعل على أصله بدون s.'],
  ['The keys are next to the camera, on the left.', true, 'المفاتيح (keys) على المكتب الأمامي، على يسار الكاميرا مباشرة.', ROOM],
  ['The weights are on the floor behind the file cabinet.', false, 'الأثقال (weights) على الأرض قدام خزانة الملفات (file cabinet) وليست خلفها.', ROOM],
  ['The lamp is on the desk behind the briefcase.', true, 'المصباح (lamp) على المكتب الأمامي خلف الشنطة.', ROOM]
]}];
}
