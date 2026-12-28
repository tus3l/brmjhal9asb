// إنجليزي 4: بنك الأسئلة العشوائية
// السؤال: [نص, [الصحيح أولا, ثم المشتتات] أو true/false, الشرح, صورة أو null, رقم القاعدة في english-rules.js أو -1, النوع]
{
const Q = [];
const add = (type, rule, rows) => rows.forEach(([t, o, why, pic]) => Q.push([t, o, why, pic || null, rule, type]));
const pic = (f, w, h) => `<img src="img/${f}.jpg" width="${w}" height="${h}" alt="صورة السؤال">`;
const ROOM = pic('office', 904, 544), PILOT = pic('p-pilot', 318, 240), CASHIER = pic('p-cashier', 329, 240), CHEF = pic('p-chef', 214, 240);

/* ---------- جمل فيها كلمتين ناقصة ---------- */
add('two', 0, [
  ['My brother ______ two phones, but I ______ one.', ['has – have', 'have – has', 'has – has', 'have – have'], 'My brother مفرد فيأخذ has، ومع I نستخدم have.'],
  ['We ______ a big car, and she ______ a small one.', ['have – has', 'has – have', 'has – has', 'have – have'], 'مع We نستخدم have، ومع she نستخدم has.']]);
add('two', 1, [
  ['She ______ English, but she ______ speak French.', ["speaks – doesn't", "speak – don't", "speaks – don't", "speak – doesn't"], "مع She نضيف s للفعل: speaks، والنفي يكون بـ doesn't."],
  ['I ______ a cat, but I ______ have a dog.', ["have – don't", "has – don't", "have – doesn't", "has – doesn't"], "مع I نستخدم have، والنفي don't."],
  ['He ______ a bike, but he ______ have a car.', ["has – doesn't", "have – don't", "has – don't", "have – doesn't"], "مع He نستخدم has، والنفي doesn't."],
  ['They ______ in Jeddah, but they ______ work in Jeddah.', ["live – don't", "lives – don't", "live – doesn't", "lives – doesn't"], "مع They الفعل بدون s، والنفي don't."],
  ['The bird ______ two wings, but it ______ have hands.', ["has – doesn't", "have – don't", "has – don't", "have – doesn't"], "The bird مفرد مثل it، فيأخذ has والنفي doesn't."],
  ['You ______ a laptop, but you ______ have a printer.', ["have – don't", "has – doesn't", "have – doesn't", "has – don't"], "مع You نستخدم have، والنفي don't."]]);
add('two', 2, [
  ['What ______ your sister ______ in the evening?', ['does – do', 'do – does', 'does – does', 'do – do'], 'your sister مفرد فنسأل بـ does، والفعل بعدها بأصله: do.'],
  ['Where ______ they ______?', ['do – live', 'does – live', 'do – lives', 'are – live'], 'مع they نسأل بـ do، والفعل live بدون s.'],
  ['When ______ she ______ shopping?', ['does – go', 'do – go', 'does – goes', 'is – go'], 'مع she نسأل بـ does، والفعل بعدها بأصله: go.']]);
add('two', 3, [
  ['He ______ to school ______ bus.', ['goes – by', 'go – by', 'goes – in', 'go – in'], 'مع He نقول goes، والمواصلات تأتي مع by: by bus.'],
  ['My parents ______ in a hospital, and my sister ______ in a school.', ['work – works', 'works – work', 'works – works', 'work – work'], 'My parents جمع فالفعل بدون s، وmy sister مفرد فنضيف s.'],
  ['He ______ coffee, but we ______ tea.', ['drinks – drink', 'drink – drinks', 'drinks – drinks', 'drink – drink'], 'مع He نضيف s للفعل، ومع we بدون s.']]);
add('two', 4, [
  ['Ali and Omar ______ friends, and Ali ______ a student.', ['are – is', 'is – are', 'is – is', 'are – are'], 'Ali and Omar اثنين فنستخدم are، وAli وحده يأخذ is.'],
  ['I ______ a student, and you ______ a teacher.', ['am – are', 'is – are', 'am – is', 'are – am'], 'مع I نستخدم am، ومع you نستخدم are.'],
  ['She ______ from Spain, and she ______ Spanish.', ['is – speaks', 'does – speaks', 'is – speak', 'are – speaks'], 'للبلد نستخدم is، ومع she نضيف s للفعل: speaks.']]);
add('two', 5, [
  ['______ your father work here? Yes, he ______.', ['Does – does', 'Do – do', 'Does – is', 'Is – does'], 'your father مفرد وفيه الفعل work، فالسؤال بـ Does والجواب does.'],
  ["______ you like tea? No, I ______.", ["Do – don't", "Does – doesn't", "Do – doesn't", "Are – don't"], "مع you نسأل بـ Do، وجواب I يكون don't."],
  ['______ she a nurse? Yes, she ______.', ['Is – is', 'Does – does', 'Is – does', 'Does – is'], 'ما فيه فعل ثاني، فالسؤال بـ Is والجواب is.'],
  ['______ they from Japan? No, they ______.', ["Are – aren't", "Do – don't", "Are – don't", "Is – isn't"], "للبلد مع they نستخدم Are، والجواب aren't."],
  ['______ your sister have a car? No, she ______.', ["Does – doesn't", "Do – don't", "Does – isn't", "Is – isn't"], "السؤال فيه الفعل have، فنستخدم Does والجواب doesn't."],
  ['______ the chef wear a uniform? Yes, ______ does.', ['Does – he', 'Do – he', 'Is – he', 'Does – they'], 'the chef مفرد فالسؤال بـ Does، وفي الجواب يصير he.'],
  ['Does Sara ______ near the school? Yes, ______ does.', ['live – she', 'lives – she', 'live – he', 'living – she'], 'بعد Does الفعل بأصله: live، وSara تصير she.']]);
add('two', 6, [
  ['______ do you live? ______ Riyadh.', ['Where – In', 'When – In', 'Who – At', 'Where – By'], 'الجواب مكان فنسأل بـ Where، ومع المدن نستخدم In.'],
  ['______ do you go to the gym? ______ a week.', ['How often – Twice', 'Where – Twice', 'How often – At', 'When – By'], 'مرتين في الأسبوع عدد مرات، فنسأل بـ How often.'],
  ['______ do you study with? I study ______ my sister.', ['Who – with', 'Where – with', 'Who – at', 'When – by'], 'الجواب شخص فنسأل بـ Who، ومع الشخص نستخدم with.'],
  ["______ does he get up? ______ six o'clock.", ['When – At', 'Where – At', 'When – With', 'Who – In'], 'الجواب وقت فنسأل بـ When، ومع الساعة نستخدم At.']]);
add('two', 7, [
  ['______ I have your ______, please?', ['Could – name', 'Would – name', 'Could – spell', 'Does – name'], 'للطلب بأدب نقول Could I have، وبعدها الشيء المطلوب: name.'],
  ['______ you tell me your phone ______, please?', ['Could – number', 'Are – number', 'Could – spell', 'Does – number'], 'نقول Could you tell me، ورقم الجوال هو phone number.'],
  ['How do you ______ your ______?', ['spell – name', 'spelling – name', 'spells – name', 'spelled – name'], 'بعد do you يأتي الفعل بأصله: spell.']]);
add('two', 8, [
  ['The keys are next ______ the lamp, ______ the left.', ['to – on', 'on – to', 'at – in', 'to – at'], 'نقول next to بمعنى بجانب، وon the left بمعنى على اليسار.'],
  ['The picture is ______ the wall, ______ the sofa.', ['on – over', 'in – on', 'to – next', 'at – in'], 'على الجدار on the wall، وفوق الكنب over the sofa.'],
  ['The cat is in front ______ the TV, and the dog is ______ the sofa.', ['of – behind', 'to – behind', 'of – next', 'at – next'], 'نقول in front of بمعنى قدام، وbehind بمعنى خلف. وnext لازم معها to.']]);
add('two', 9, [
  ['She gets up ______ the morning and works ______ night.', ['in – at', 'on – at', 'in – on', 'at – in'], 'نحفظها: in the morning وat night.'],
  ['I play football ______ school ______ Friday.', ['at – on', 'on – at', 'to – at', 'at – in'], 'نقول at school، ومع أيام الأسبوع نستخدم on.']]);

/* ---------- خيارات ---------- */
add('mc', 0, [
  ['My friend ______ a new phone.', ['has', 'have', 'having', 'are'], 'My friend مفرد، فنستخدم has.'],
  ['We ______ a test today.', ['have', 'has', 'having', 'is'], 'مع We نستخدم have.'],
  ['The teacher ______ a blue pen.', ['has', 'have', 'having', 'are'], 'The teacher مفرد، فنستخدم has.'],
  ['You ______ a nice house.', ['have', 'has', 'having', 'is'], 'مع You نستخدم have.']]);
add('mc', 1, [
  ['He ______ like fish.', ["doesn't", "don't", "isn't", "aren't"], "مع He النفي يكون بـ doesn't."],
  ['We ______ live in Dubai.', ["don't", "doesn't", "isn't", "aren't"], "مع We النفي يكون بـ don't."],
  ["My mother doesn't ______ a car.", ['have', 'has', 'having', 'had'], "بعد doesn't يرجع الفعل لأصله: have."],
  ["They don't ______ on Friday.", ['work', 'works', 'working', 'to work'], "بعد don't يأتي الفعل بأصله: work."]]);
add('mc', 2, [
  ['______ your friends play football?', ['Do', 'Does', 'Is', 'Are'], 'your friends جمع وفيه الفعل play، فنستخدم Do.'],
  ['______ Khalid work at night?', ['Does', 'Do', 'Is', 'Are'], 'Khalid مفرد وفيه الفعل work، فنستخدم Does.'],
  ['Where ______ you study?', ['do', 'does', 'is', 'are'], 'مع you نستخدم do في السؤال.'],
  ['When ______ the class start?', ['does', 'do', 'is', 'are'], 'the class مفرد، فنستخدم does.'],
  ['Does she ______ French?', ['speak', 'speaks', 'speaking', 'spoke'], 'بعد Does يأتي الفعل بأصله بدون s.'],
  ['What time do they ______ up?', ['get', 'gets', 'getting', 'got'], 'بعد do they يأتي الفعل بأصله: get.']]);
add('mc', 3, [
  ['My father ______ in a bank.', ['works', 'work', 'working', 'to work'], 'My father مفرد، فنضيف s للفعل.'],
  ['The children ______ milk every day.', ['drink', 'drinks', 'drinking', 'to drink'], 'The children جمع، فالفعل بدون s.'],
  ['Noura ______ English very well.', ['speaks', 'speak', 'speaking', 'to speak'], 'Noura مفرد مثل she، فنضيف s للفعل.'],
  ['I ______ to work by car.', ['go', 'goes', 'going', 'to go'], 'مع I الفعل بدون إضافات: go.']]);
add('mc', 4, [
  ['______ you from Kuwait?', ['Are', 'Is', 'Do', 'Does'], 'السؤال عن البلد وما فيه فعل، ومع you نستخدم Are.'],
  ['Where ______ your brother from?', ['is', 'are', 'do', 'does'], 'السؤال عن البلد، وyour brother مفرد، فنستخدم is.'],
  ['My sister ______ a doctor.', ['is', 'are', 'do', 'does'], 'للمهنة مع المفرد نستخدم is.'],
  ['______ I early?', ['Am', 'Is', 'Are', 'Does'], 'مع I نستخدم Am.'],
  ['The students ______ from Saudi Arabia.', ['are', 'is', 'do', 'does'], 'The students جمع، فنستخدم are.']]);
add('mc', 5, [
  ['Does he have a bike?', ["No, he doesn't", "No, he isn't", "No, he don't", "No, I don't"], "السؤال بـ Does he، فالجواب he doesn't."],
  ['Are they students?', ['Yes, they are', 'Yes, they do', 'Yes, he is', 'Yes, they is'], 'السؤال بـ Are they، فالجواب they are.'],
  ['Is he from China?', ["No, he isn't", "No, he doesn't", "No, she isn't", "No, he aren't"], "السؤال بـ Is he، فالجواب he isn't."],
  ['Do your parents live here?', ['Yes, they do', 'Yes, they are', 'Yes, he does', 'Yes, they does'], 'your parents تصير they، والسؤال بـ Do فالجواب do.'],
  ['Are you a student?', ['Yes, I am', 'Yes, I do', 'Yes, you are', 'Yes, I are'], 'السؤال بـ you جوابه بـ I، ومع I نستخدم am.'],
  ['Does Mona work outdoors?', ["No, she doesn't", "No, she isn't", "No, he doesn't", "No, she don't"], "Mona تصير she، والسؤال بـ Does فالجواب doesn't."]]);
add('mc', 6, [
  ['Where does your uncle work?', ['In a hospital', 'At night', 'By car', 'Twice a week'], 'Where تسأل عن المكان.'],
  ['When do you play tennis?', ['On Saturday', 'At the park', 'With Ali', 'By bus'], 'When تسأل عن الوقت.'],
  ['Who do you live with?', ['My family', 'In Riyadh', 'At night', 'Once a week'], 'Who تسأل عن الأشخاص.'],
  ['How often do you go shopping?', ['Twice a month', 'At the mall', 'With my mother', 'By car'], 'How often تسأل عن عدد المرات.'],
  ['What does your father do?', ['He is a teacher', 'He is at work', 'He is fifty years old', 'He is very tall'], 'هذا السؤال عن المهنة.'],
  ['______ do you study? At the library.', ['Where', 'When', 'Who', 'What'], 'الجواب مكان، فنسأل بـ Where.'],
  ['______ do you eat pizza? Once a week.', ['How often', 'Where', 'Who', 'What'], 'الجواب عدد مرات، فنسأل بـ How often.'],
  ['______ do you go jogging? In the evening.', ['When', 'Where', 'Who', 'What'], 'الجواب وقت، فنسأل بـ When.']]);
add('mc', 7, [
  ['Could you ______ me your address, please?', ['tell', 'tells', 'telling', 'told'], 'بعد Could you يأتي الفعل بأصله: tell.'],
  ['Could I ______ a pen, please?', ['have', 'has', 'having', 'had'], 'بعد Could I يأتي الفعل بأصله: have.'],
  ['Could you spell your name, please?', ["Sure, it's A-L-I", "Sure, it's twenty", "Sure, it's a book", "Sure, it's on Friday"], 'spell تعني تتهجى، فالجواب حروف الاسم.'],
  ['Could you tell me your name, please?', ["Sure, it's Huda", "Sure, it's blue", "Sure, it's at night", "Sure, it's by bus"], 'السؤال يطلب الاسم، فالجواب اسم.'],
  ['How do you ______ "book"?', ['spell', 'spells', 'spelling', 'to spell'], 'بعد do you يأتي الفعل بأصله: spell.']]);
add('mc', 9, [
  ['I get up ______ the morning.', ['in', 'on', 'at', 'by'], 'نقول in the morning.'],
  ['He works ______ night.', ['at', 'in', 'on', 'to'], 'نقول at night.'],
  ["We don't have class ______ Friday.", ['on', 'in', 'at', 'to'], 'مع أيام الأسبوع نستخدم on.'],
  ['She goes to work ______ car.', ['by', 'on', 'in', 'at'], 'مع المواصلات نستخدم by.'],
  ['They go ______ every weekend.', ['shopping', 'shop', 'shops', 'to shopping'], 'بعد go في الأنشطة نستخدم ing: go shopping.'],
  ['How do you go to school?', ['By bus', "At seven o'clock", 'Every day', 'In the morning'], 'How هنا تسأل عن وسيلة المواصلات.']]);
add('mc', -1, [
  ['You use it to see in the dark.', ['flashlight', 'tent', 'scissors', 'calendar'], 'flashlight معناها كشاف، نستخدمه في الظلام.'],
  ['You use them to cut paper.', ['scissors', 'keys', 'headphones', 'weights'], 'scissors معناها مقص، نقص به الورق.'],
  ['You use them to open the door.', ['keys', 'scissors', 'sunglasses', 'weights'], 'keys معناها مفاتيح، نفتح بها الباب.'],
  ['You sleep in it when you go camping.', ['tent', 'briefcase', 'fish tank', 'calendar'], 'tent معناها خيمة، ننام فيها وقت التخييم.'],
  ['He cooks food in a restaurant.', ['chef', 'cashier', 'airline pilot', 'taxi driver'], 'chef معناها طباخ.'],
  ['He flies a plane.', ['airline pilot', 'chef', 'cashier', 'taxi driver'], 'airline pilot معناها طيار.'],
  ['You look at it to know the date.', ['calendar', 'lamp', 'briefcase', 'fish tank'], 'calendar معناها تقويم، نعرف منه التاريخ.'],
  ['You wear them in the sun.', ['sunglasses', 'headphones', 'keys', 'weights'], 'sunglasses معناها نظارة شمسية.'],
  ['You use them to listen to music.', ['headphones', 'sunglasses', 'scissors', 'keys'], 'headphones معناها سماعات رأس.']]);

/* ---------- صح وخطأ: هل الجملة مكتوبة صح؟ ---------- */
add('tf', 0, [
  ['She have a new car.', false, 'الصحيح: She has a new car.'],
  ['They have a big house.', true, 'مع They نستخدم have.'],
  ['My brother has a dog.', true, 'My brother مفرد، فنستخدم has.']]);
add('tf', 1, [
  ["He don't like coffee.", false, "الصحيح: He doesn't like coffee."],
  ["We don't have a test today.", true, "مع We النفي يكون بـ don't."],
  ["She doesn't has a phone.", false, "الصحيح: She doesn't have a phone."],
  ["I doesn't speak French.", false, "الصحيح: I don't speak French."]]);
add('tf', 2, [
  ['Does he works at night?', false, 'الصحيح: Does he work at night? بعد Does الفعل بدون s.'],
  ['Do they live here?', true, 'مع they نستخدم Do، والفعل بدون s.'],
  ['Where does she live?', true, 'مع she نستخدم does، والفعل بأصله: live.'],
  ['Do she have a bike?', false, 'الصحيح: Does she have a bike?']]);
add('tf', 3, [
  ['My mother work in a school.', false, 'الصحيح: My mother works in a school.'],
  ['He plays football on Friday.', true, 'مع He نضيف s للفعل، ومع الأيام نستخدم on.'],
  ['They plays tennis.', false, 'الصحيح: They play tennis.']]);
add('tf', 4, [
  ['Is they from Egypt?', false, 'الصحيح: Are they from Egypt?'],
  ['Are you a teacher?', true, 'مع you نستخدم Are للسؤال عن المهنة أو الصفة.'],
  ['She is from Jordan.', true, 'للبلد مع She نستخدم is.'],
  ['Do you from Qatar?', false, 'ما فيه فعل، فالصحيح: Are you from Qatar?']]);
add('tf', 5, [
  ['Does she drive? Yes, she does.', true, 'السؤال بـ Does، فالجواب does.'],
  ['Is he a chef? Yes, he does.', false, 'السؤال بـ Is، فالصحيح: Yes, he is.'],
  ["Are you late? No, I'm not.", true, 'السؤال بـ Are you، فالجواب بـ I am مع النفي.']]);
add('tf', 7, [
  ['Could I have some water, please?', true, 'Could I have صيغة صحيحة للطلب بأدب.'],
  ['How do you spelling "cat"?', false, 'الصحيح How do you spell، بدون ing.']]);
add('tf', 9, [
  ['I get up on the morning.', false, 'الصحيح: I get up in the morning.'],
  ['She goes to work by bus.', true, 'مع المواصلات نستخدم by.'],
  ['He works at night.', true, 'نقول at night.']]);

/* ---------- صور ---------- */
const O = (f, w, h, word, others, ar) => ['What is this?', [word, ...others], `${word} معناها ${ar}.`, pic('o-' + f, w, h)];
add('pic', -1, [
  O('clock', 225, 225, 'clock', ['calendar', 'camera', 'radio'], 'ساعة حائط'),
  O('briefcase', 293, 270, 'briefcase', ['laptop', 'tent', 'file cabinet'], 'شنطة أوراق'),
  O('lamp', 278, 270, 'lamp', ['clock', 'flashlight', 'camera'], 'مصباح'),
  O('camera', 288, 198, 'camera', ['radio', 'calculator', 'clock'], 'كاميرا'),
  O('laptop', 276, 270, 'laptop', ['calculator', 'briefcase', 'radio'], 'لابتوب'),
  O('fishtank', 306, 270, 'fish tank', ['tent', 'coffee maker', 'file cabinet'], 'حوض سمك'),
  O('calendar', 133, 270, 'calendar', ['newspaper', 'clock', 'calculator'], 'تقويم'),
  O('calculator', 270, 243, 'calculator', ['calendar', 'laptop', 'camera'], 'آلة حاسبة'),
  O('radio', 333, 234, 'radio', ['camera', 'laptop', 'coffee maker'], 'راديو'),
  O('coffee', 302, 270, 'coffee maker', ['fish tank', 'radio', 'lamp'], 'آلة قهوة'),
  ['What are these?', ['scissors', 'keys', 'sunglasses', 'weights'], 'scissors معناها مقص، وهي دائما جمع.', pic('o-scissors', 216, 171)],
  ['What are these?', ['keys', 'scissors', 'headphones', 'weights'], 'keys معناها مفاتيح.', pic('o-keys', 261, 189)],
  ['What does he do?', ['He is an airline pilot', 'He is a taxi driver', 'He is a cashier', 'He is a chef'], 'airline pilot معناها طيار، وهو في مقصورة الطائرة.', PILOT],
  ['What does he do?', ['He is a cashier', 'He is a chef', 'He is an airline pilot', 'He is a taxi driver'], 'cashier معناها كاشير، وقدامه جهاز المحاسبة.', CASHIER],
  ['What does he do?', ['He is a chef', 'He is a cashier', 'He is an airline pilot', 'He is a taxi driver'], 'chef معناها طباخ، وهو يذوق الأكل.', CHEF],
  ['This is a tent.', false, 'هذا flashlight يعني كشاف. أما tent فمعناها خيمة.', pic('flashlight', 375, 327)],
  ['He is a chef.', false, 'هذا airline pilot يعني طيار.', PILOT],
  ['He is a cashier.', true, 'cashier معناها كاشير.', CASHIER]]);
add('pic', 5, [
  ['Does he cook food?', ['Yes, he does', 'Yes, he is', "No, he doesn't", 'Yes, she does'], 'هو طباخ، والسؤال بـ Does he فالجواب he does.', CHEF],
  ['Does he fly a plane?', ['Yes, he does', "No, he doesn't", 'Yes, he is', 'Yes, he do'], 'هو طيار، والسؤال بـ Does he فالجواب he does.', PILOT]]);
add('pic', 8, [
  ['The radio is on the file cabinet.', true, 'الراديو فوق خزانة الملفات (file cabinet).', ROOM],
  ['The coffee maker is on the refrigerator.', true, 'آلة القهوة فوق الثلاجة (refrigerator) على اليسار.', ROOM],
  ['The clock is on the wall.', true, 'الساعة معلقة على الجدار.', ROOM],
  ['The printer is next to the computer.', true, 'الطابعة (printer) على المكتب الخلفي بجانب الكمبيوتر.', ROOM],
  ['The newspaper is in the briefcase.', true, 'الجريدة (newspaper) داخل الشنطة.', ROOM],
  ['The telephone is on the desk.', true, 'التلفون على المكتب اللي في الوسط.', ROOM],
  ['The laptop is on the floor.', false, 'اللابتوب على المكتب، وليس على الأرض (floor).', ROOM],
  ['The fish tank is next to the briefcase.', false, 'حوض السمك على اليمين، والشنطة على اليسار في الأمام.', ROOM],
  ['The trash can is on the desk.', false, 'سلة المهملات (trash can) على الأرض.', ROOM],
  ['The clock is over the fish tank.', false, 'اللي فوق حوض السمك هو التقويم (calendar)، والساعة بعيدة عنه.', ROOM],
  ['The camera is on the refrigerator.', false, 'الكاميرا على المكتب الأمامي.', ROOM],
  ['The briefcase is behind the lamp.', false, 'العكس: الشنطة قدام المصباح.', ROOM],
  ['What is on the file cabinet?', ['The radio', 'The laptop', 'The briefcase', 'The lamp'], 'الراديو فوق خزانة الملفات.', ROOM],
  ['What is on the refrigerator?', ['The coffee maker', 'The camera', 'The fish tank', 'The clock'], 'آلة القهوة فوق الثلاجة.', ROOM],
  ['What is in the briefcase?', ['A newspaper', 'A laptop', 'A clock', 'A camera'], 'داخل الشنطة جريدة (newspaper).', ROOM],
  ['What is next to the computer?', ['The printer', 'The fish tank', 'The camera', 'The radio'], 'الطابعة بجانب الكمبيوتر على المكتب الخلفي.', ROOM],
  ['Where is the clock?', ['On the wall', 'On the floor', 'On the desk', 'In the briefcase'], 'الساعة على الجدار.', ROOM],
  ['Where is the laptop?', ['On the desk', 'On the wall', 'On the floor', 'In the fish tank'], 'اللابتوب على المكتب اللي في الوسط.', ROOM],
  ['Where is the trash can?', ['On the floor', 'On the wall', 'On the desk', 'On the file cabinet'], 'سلة المهملات على الأرض بجانب المكتب.', ROOM],
  ['The calendar is ______ the fish tank.', ['over', 'under', 'in', 'in front of'], 'التقويم على الجدار فوق حوض السمك: over.', ROOM],
  ['The lamp is ______ the briefcase.', ['behind', 'in front of', 'in', 'under'], 'المصباح خلف الشنطة: behind.', ROOM]]);

window.UNITS.push({t: 'أسئلة عشوائية', q: Q});
}
