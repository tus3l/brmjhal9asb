// الاختبار العملي: كود فيه خطأ واحد فقط
// c: الكود، n: رقم السطر الخطأ، f: السطر بعد التصحيح، w: الشرح
// d فقط: اختر التصحيح الصحيح. a مع d: ما الخطأ؟ بدونهما: في أي سطر الخطأ؟
[
[ // 1 HTML5
{c:`<nav>
  <a href="index.html">الرئيسية</a>
  <a href="about.html">من نحن<a>
  <a href="contact.html">اتصل بنا</a>
</nav>`, n:3, f:`  <a href="about.html">من نحن</a>`, w:'وسم الإغلاق تنقصه الشرطة المائلة، فاعتبره المتصفح رابطا جديدا.'},
{c:`<header>
  <h1>متجر الكتب</h2>
  <p>أهلا بك</p>
</header>`, n:2, f:`  <h1>متجر الكتب</h1>`, w:'فتح العنوان بوسم h1 وأغلق بوسم h2. وسم الإغلاق يجب أن يطابق وسم الفتح.'},
{c:`<head>
  <meta charset="UTF-8">
  <titel>صفحتي</title>
</head>`, n:3, f:`  <title>صفحتي</title>`, d:['<title>صفحتي</titel>','<titel>صفحتي</titel>','<tittle>صفحتي</tittle>'], w:'الاسم الصحيح title في الفتح والإغلاق.'},
{c:`<main>
  <ul>
    <li>قلم</li>
    <li>دفتر</li>
</main>`, n:5, f:`  </ul>
</main>`, a:'وسم ul غير مقفل', d:['وسم li الأول غير مقفل','وسم main غير مقفل','وسم main لا يقبل القوائم'], w:'القائمة فتحت في السطر 2 ولم تغلق قبل نهاية main.'},
{c:`<head>
  <meta charest="UTF-8">
  <title>متجري</title>
</head>`, n:2, f:`  <meta charset="UTF-8">`, d:['<meta char="UTF-8">','<meta lang="UTF-8">','<charset meta="UTF-8">'], w:'الخاصية اسمها charset، وبدونها قد تظهر العربية رموزا.'},
{c:`<meta name="viewport"
  content="width=device-widht, initial-scale=1">`, n:2, f:`  content="width=device-width, initial-scale=1">`, d:['content="widht=device-width, initial-scale=1">','content="width=device, initial-scale=1">','content="width=device-width, initial-scal=1">'], w:'القيمة الصحيحة device-width، والحرفان الأخيران t ثم h.'},
{c:`<!DOCTIPE html>
<html lang="ar" dir="rtl">
  <head><title>متجري</title></head>
  <body><p>أهلا</p></body>
</html>`, n:1, f:`<!DOCTYPE html>`, w:'الكلمة الصحيحة DOCTYPE. الخطأ فيها قد يدخل المتصفح في وضع Quirks Mode.'},
{c:`<figure>
  <img src="logo.png alt="الشعار">
</figure>`, n:2, f:`  <img src="logo.png" alt="الشعار">`, d:['<img src=logo.png" alt="الشعار">','<img src="logo.png" alt=الشعار">','<img scr="logo.png" alt="الشعار">'], w:'علامة التنصيص بعد logo.png ناقصة، فاختلطت قيمة src مع alt.'},
{c:`<figure>
  <img src="shop.png" alt="المتجر">
  <figcaption>صورة المتجر</figcaptoin>
</figure>`, n:3, f:`  <figcaption>صورة المتجر</figcaption>`, w:'خطأ إملائي في وسم الإغلاق، والصحيح figcaption.'},
{c:`<head>
  <title>متجري</title>
  <link rel="stylesheet" href="style.css">
  <script src="app.js" defer><script>
</head>`, n:4, f:`  <script src="app.js" defer></script>`, w:'وسم script يحتاج إغلاقا بشرطة مائلة، وإلا اعتبر المتصفح ما بعده كود JavaScript.'},
{c:`<section>
  <p>أهلا <strong>بكم</p></strong>
</section>`, n:2, f:`  <p>أهلا <strong>بكم</strong></p>`, a:'ترتيب الإغلاق خاطئ', d:['وسم strong غير موجود في HTML','وسم section غير مقفل','وسم p يحتاج خاصية id'], w:'آخر وسم يفتح هو أول وسم يغلق: strong ثم p.'},
{c:`<head>
  <title>متجري</title>
  <link rel="stylesheet" herf="style.css">
</head>`, n:3, f:`  <link rel="stylesheet" href="style.css">`, d:['<link rel="stylesheet" src="style.css">','<link rel="stylesheat" href="style.css">','<style rel="stylesheet" href="style.css">'], w:'الخاصية اسمها href، وبسبب الخطأ لا يصل ملف التنسيق للصفحة.'}
],
[ // 2 CSS3
{c:`.card {
  color: #333333
  padding: 16px;
  margin: 8px;
}`, n:2, f:`  color: #333333;`, w:'الفاصلة المنقوطة ناقصة، فيضيع سطر اللون والسطر الذي بعده.'},
{c:`.menu {
  dispaly: flex;
  gap: 12px;
}`, n:2, f:`  display: flex;`, d:['display: flexs;','display; flex:','displey: flex;'], w:'الخاصية display، والمتصفح يتجاهل أي خاصية لا يعرف اسمها.'},
{c:`.box {
  width: 200px;
.title {
  color: red;
}`, n:2, f:`  width: 200px;
}`, a:'قوس إغلاق box ناقص', d:['النقطة قبل title زائدة','القيمة 200px بلا تنصيص','اللون red غير معروف'], w:'كل قاعدة تفتح بقوس وتغلق بقوس قبل بداية القاعدة التالية.'},
{c:`.bar {
  display: flex;
  justify-contnet: center;
}`, n:3, f:`  justify-content: center;`, d:['justify-content; center:','justfy-content: center;','justify-content: centre;'], w:'الصحيح justify-content، وهي تتحكم في المحور الرئيسي.'},
{c:`.card {
  width: 200px;
  padding: 20px;
  box-sizing: boder-box;
}`, n:4, f:`  box-sizing: border-box;`, w:'القيمة border-box تنقصها r، فيبقى الحساب على content-box.'},
{c:`@meida (max-width: 600px) {
  .menu { display: none; }
}`, n:1, f:`@media (max-width: 600px) {`, d:['@media (max-width; 600px) {','#media (max-width: 600px) {','@media (max-widht: 600px) {'], w:'الكلمة media، وقبلها علامة @ وليس #.'},
{c:`.page {
  display: grid;
  grid-template-colums: 1fr 1fr;
  gap: 16px;
}`, n:3, f:`  grid-template-columns: 1fr 1fr;`, w:'الصحيح columns بحرف n قبل s.'},
{c:`.btn {
  color #0f716a;
  padding: 12px;
}`, n:2, f:`  color: #0f716a;`, d:['color = #0f716a;','color: 0f716a;','color; #0f716a:'], w:'بين اسم الخاصية وقيمتها نقطتان، واللون السداسي يبدأ بعلامة #.'},
{c:`.btn {
  transition: transform 0.3s;
}
.btn:hover {
  transfrom: scale(1.1);
}`, n:5, f:`  transform: scale(1.1);`, w:'الصحيح transform، وبسبب الخطأ لا يكبر الزر.'},
{c:`@font-face {
  font-family: "Cairo";
  src: url("cairo.woff2";
}`, n:3, f:`  src: url("cairo.woff2");`, d:['src: url"cairo.woff2");','src; url("cairo.woff2");','scr: url("cairo.woff2");'], w:'قوس الدالة url مفتوح ولم يغلق قبل الفاصلة المنقوطة.'}
],
[ // 3 النماذج
{c:`<form>
  <label for="name">الاسم<label>
  <input type="text" id="name">
  <button type="submit">إرسال</button>
</form>`, n:2, f:`  <label for="name">الاسم</label>`, w:'وسم label يحتاج إغلاقا بشرطة مائلة.'},
{c:`<form>
  <input type="emial" name="email">
</form>`, n:2, f:`  <input type="email" name="email">`, d:['<input typ="email" name="email">','<input type="e-mail" name="email">','<input type=email" name="email">'], w:'النوع غير المعروف يعامله المتصفح كحقل نص عادي، فلا يتحقق من البريد.'},
{c:`<form>
  <input type="text" name="city" requierd>
</form>`, n:2, f:`  <input type="text" name="city" required>`, d:['<input type="text" name="city" requred>','<input type="text" name="city" require>','<input type="text" name="city" requird>'], w:'الصحيح required، وبدونها يرسل النموذج والحقل فارغ.'},
{c:`<form>
  <input type="tel" placeholdar="05xxxxxxxx">
</form>`, n:2, f:`  <input type="tel" placeholder="05xxxxxxxx">`, d:['<input type="tel" placholder="05xxxxxxxx">','<input type="tel" placeholder=05xxxxxxxx">','<input type="tel" place-holder="05xxxxxxxx">'], w:'الخاصية placeholder كلمة واحدة تنتهي بـ er.'},
{c:`<select name="city">
  <option value="1">الرياض</option>
  <option value="2">جدة<option>
  <option value="3">ينبع</option>
</select>`, n:3, f:`  <option value="2">جدة</option>`, w:'بدل إغلاق الخيار فتح خيار جديد فارغ.'},
{c:`<form>
  <textarea name="note">
  <button type="submit">إرسال</button>
</form>`, n:2, f:`  <textarea name="note"></textarea>`, a:'وسم textarea غير مقفل', d:['وسم button غير مقفل','وسم form غير مقفل','الخاصية name غير صحيحة'], w:'بدون الإغلاق يظهر كود الزر كنص داخل مربع الكتابة.'},
{c:`<input type="tel"
  pattern="05[0-9]{8">`, n:2, f:`  pattern="05[0-9]{8}">`, d:['pattern="05[0-9{8}">','pattern="05[0-9]8}">','patern="05[0-9]{8}">'], w:'القوس الذي يحدد عدد الأرقام يجب أن يغلق بعد 8.'},
{c:`const form = document.querySelector("form");
if (form.checkValidty()) {
  form.submit();
}`, n:2, f:`if (form.checkValidity()) {`, w:'الصحيح checkValidity، والاسم الخطأ يوقف الكود برسالة is not a function.'},
{c:`const phone = document.querySelector("#phone");
phone.setCustomValidity("الرقم غير صحيح";
phone.reportValidity();`, n:2, f:`phone.setCustomValidity("الرقم غير صحيح");`, d:['phone.setCustomValidity"الرقم غير صحيح");','phone.setCustomValidity("الرقم غير صحيح);','phone.setCustomValidty("الرقم غير صحيح");'], w:'قوس استدعاء الدالة يجب أن يغلق قبل الفاصلة المنقوطة.'}
],
[ // 4 Cordova
{c:`cordova create shop com.example.shop Shop
cd shop
cordova platfrom add android`, n:3, f:`cordova platform add android`, d:['cordova platform add andriod','cordova add platform android','cordova platform android add'], w:'الصحيح platform ثم add ثم اسم المنصة.'},
{c:`document.addEventListener("devicready", onReady);

function onReady() {
  console.log("جاهز");
}`, n:1, f:`document.addEventListener("deviceready", onReady);`, w:'اسم الحدث deviceready. إذا كتب خطأ فلن تستدعى الدالة ولن تظهر رسالة خطأ.'},
{c:`function saveDraft() {
  localStorage.setItem("draft", "نص");
}
document.addEventListner("pause", saveDraft);`, n:4, f:`document.addEventListener("pause", saveDraft);`, w:'الصحيح addEventListener، والناقص حرف e بعد t.'},
{c:`<body>
  <script src="cordva.js"></script>
  <script src="app.js"></script>
</body>`, n:2, f:`  <script src="cordova.js"></script>`, d:['<script scr="cordova.js"></script>','<script src="cordova.js"><script>','<script src="cordova.sj"></script>'], w:'الملف اسمه cordova.js، وبدونه لا يطلق الحدث deviceready.'},
{c:`function onReady() {
  console.log("جاهز");

document.addEventListener("deviceready", onReady);`, n:3, f:`}`, a:'قوس إغلاق الدالة ناقص', d:['الدالة تحتاج اسما مختلفا','الحدث deviceready خطأ إملائي','الأمر console.log غير موجود'], w:'جسم الدالة فتح في السطر 1 ولم يغلق قبل السطر 4.'},
{c:`npm install -g cordvoa
cordova --version`, n:1, f:`npm install -g cordova`, d:['npm install g- cordova','npm -g cordova install','nmp install -g cordova'], w:'اسم الحزمة cordova، والخيار g- يكتب بشرطة قبله.'},
{c:`<widget id="com.example.shop" version="1.0.0">
  <name>متجري<name>
  <description>تطبيق متجر</description>
  <content src="index.html" />
</widget>`, n:2, f:`  <name>متجري</name>`, w:'ملف config.xml من نوع XML، وأي وسم غير مقفل فيه يفشل البناء.'},
{c:`<widget id="com.example.shop" version="1.0.0">
  <name>متجري</name>
  <content scr="index.html" />
</widget>`, n:3, f:`  <content src="index.html" />`, d:['<content href="index.html" />','<content src="index.html>','<contnet src="index.html" />'], w:'الخاصية src تحدد صفحة البداية في التطبيق.'}
],
[ // 5 واجهة الجوال
{c:`<p>خدمة العملاء</p>
<a href="tel;0500000000">اتصل بنا</a>`, n:2, f:`<a href="tel:0500000000">اتصل بنا</a>`, d:['<a href="tell:0500000000">اتصل بنا</a>','<a href="tel:0500000000>اتصل بنا</a>','<a herf="tel:0500000000">اتصل بنا</a>'], w:'بعد tel نقطتان وليس فاصلة منقوطة.'},
{c:`<head>
  <meta name="format-detecton" content="telephone=no">
</head>`, n:2, f:`  <meta name="format-detection" content="telephone=no">`, d:['<meta name="format-detection" content="telphone=no">','<meta name="formt-detection" content="telephone=no">','<meta name="format-detection" contnet="telephone=no">'], w:'الاسم الصحيح format-detection.'},
{c:`function show(e) {
  console.log(e.gamma);
}
windw.addEventListener("deviceorientation", show);`, n:4, f:`window.addEventListener("deviceorientation", show);`, w:'الكائن اسمه window، والخطأ يظهر في الكونسول: is not defined.'},
{c:`const btn = document.querySelector("#alert");
btn.onclick = function () {
  navigator.vibrat(200);
};`, n:3, f:`  navigator.vibrate(200);`, d:['navigator.vibrate(200;','navigater.vibrate(200);','navigator.vibrate[200];'], w:'الدالة vibrate تنتهي بحرف e، والرقم مدة الاهتزاز بالمللي ثانية.'},
{c:`.gallery { display: grid; }
@media (orientation: portriat) {
  .gallery { gap: 8px; }
}`, n:2, f:`@media (orientation: portrait) {`, w:'القيمة portrait للوضع العمودي، والخطأ يجعل الشرط لا يتحقق.'},
{c:`<div class="row">
  <div class="col-12 col-md-6">
    <p>بطاقة المنتج</p>
</div>`, n:4, f:`  </div>
</div>`, a:'وسم div الداخلي غير مقفل', d:['وسم p غير مقفل','الصنف row خطأ إملائي','وسم p لا يوضع داخل div'], w:'فتح وسمان div وأغلق واحد فقط. عد وسوم الفتح والإغلاق.'}
],
[ // 6 التخزين
{c:`const lang = "ar";
localStorage.setitem("lang", lang);`, n:2, f:`localStorage.setItem("lang", lang);`, d:['localStorage.setItem("lang" lang);','localstorage.setItem("lang", lang);','localStorage.SetItem("lang", lang);'], w:'JavaScript تفرق بين الحرف الكبير والصغير: setItem بحرف I كبير.'},
{c:`const text = localStorage.getItem("user");
const user = JSON.prase(text);
if (user) {
  console.log(user.name);
}`, n:2, f:`const user = JSON.parse(text);`, w:'الصحيح parse، وهي تحول النص إلى كائن.'},
{c:`localStorage.removeItem("lang);
console.log("تم الحذف");`, n:1, f:`localStorage.removeItem("lang");`, d:['localStorage.removeItem(lang");','localStorage.removItem("lang");','localStorage.removeItem("lang";'], w:'علامة التنصيص بعد lang ناقصة.'},
{c:`const reader = new FileReader();
reader.onload = function (e) {
  console.log(e.target.result);
};
reader.readAsTxt(file);`, n:5, f:`reader.readAsText(file);`, w:'الدالة اسمها readAsText كاملة بدون اختصار.'},
{c:`const user = { name: "سارة" };
localStorage.setItem("user", JSON.stringify(user);
console.log("تم الحفظ");`, n:2, f:`localStorage.setItem("user", JSON.stringify(user));`, a:'قوس إغلاق ناقص في السطر 2', d:['علامة تنصيص ناقصة في السطر 1','الدالة stringify خطأ إملائي','فاصلة منقوطة زائدة في السطر 3'], w:'فتح قوسان: واحد لـ setItem وواحد لـ stringify، وأغلق واحد فقط.'},
{c:`db.transaction(function (tx) {
  tx.executSql("SELECT * FROM notes");
});`, n:2, f:`  tx.executeSql("SELECT * FROM notes");`, d:['tx.executeSql("SELECT * FROM notes);','tx.executeSql("SELCT * FROM notes");','tx.exceuteSql("SELECT * FROM notes");'], w:'الدالة executeSql فيها حرف e قبل Sql.'},
{c:`const step = "2";
sessionStorge.setItem("step", step);
const saved = sessionStorage.getItem("step");
console.log(saved);`, n:2, f:`sessionStorage.setItem("step", step);`, w:'الصحيح sessionStorage، والناقص حرف a.'},
{c:`const lang = localStorage.getItem("lang");
if (lang = null) {
  console.log("لا توجد لغة محفوظة");
}`, n:2, f:`if (lang === null) {`, d:['if (lang == "null") {','if lang === null {','if (lang => null) {'], w:'علامة = واحدة تعني إسناد قيمة، والمقارنة تكون بـ ===.'}
],
[ // 7 الكاميرا والاتصال
{c:`navigator.camera.getPictur(onSuccess, onFail, {
  quality: 50,
  destinationType: Camera.DestinationType.FILE_URI
});`, n:1, f:`navigator.camera.getPicture(onSuccess, onFail, {`, w:'الدالة getPicture تنتهي بحرف e.'},
{c:`const options = {
  quality: 50
  targetWidth: 800
};`, n:2, f:`  quality: 50,`, d:['quality: 50;','quality = 50,','quality 50,'], w:'خصائص الكائن تفصل بينها فاصلة عادية.'},
{c:`function onSuccess(uri) {
  const img = document.querySelector("#photo");
  img.scr = uri;
  img.hidden = false;
}`, n:3, f:`  img.src = uri;`, w:'الخاصية src. لا يظهر أي خطأ في الكونسول، لكن الصورة لا تظهر.'},
{c:`<label for="cam">صورة المنتج</label>
<input type="file" id="cam" captrue="environment">`, n:2, f:`<input type="file" id="cam" capture="environment">`, d:['<input type="file" id="cam" capture="enviroment">','<input type="flie" id="cam" capture="environment">','<input type="file" id="cam" capture=environment">'], w:'الخاصية capture، والقيمة environment تعني الكاميرا الخلفية.'},
{c:`const contact = navigator.contacts.create();
contact.displayName = "خالد";
contact.nickname = "أبو فهد";
contact.sava(onSaved, onError);`, n:4, f:`contact.save(onSaved, onError);`, w:'الدالة save، وبدونها لا تنحفظ جهة الاتصال في الجهاز.'},
{c:`function onFail(message) {
  if (message) {
    alert("تعذر التقاط الصورة");
}`, n:4, f:`  }
}`, a:'قوس إغلاق if ناقص', d:['قوس alert غير مقفل','كلمة function خطأ إملائي','المتغير message غير معرف'], w:'فتح قوسان: للدالة ولـ if، وأغلق واحد فقط.'}
],
[ // 8 الموقع
{c:`if (navigator.geolocation) {
  navigator.geolocaton.getCurrentPosition(show, fail);
}`, n:2, f:`  navigator.geolocation.getCurrentPosition(show, fail);`, d:['navigator.geolocation.getCurentPosition(show, fail);','navigator.geolocation.getCurrentPosition(show fail);','navigater.geolocation.getCurrentPosition(show, fail);'], w:'الصحيح geolocation بحرف i قبل on.'},
{c:`function show(position) {
  const lat = position.coords.latitud;
  const lng = position.coords.longitude;
  console.log(lat, lng);
}`, n:2, f:`  const lat = position.coords.latitude;`, w:'الصحيح latitude. الخاصية الخطأ ترجع undefined بدون رسالة خطأ.'},
{c:`function show(position) {
  const lng = position.coord.longitude;
  console.log(lng);
}`, n:2, f:`  const lng = position.coords.longitude;`, d:['const lng = position.coords.longtude;','const lng = position.longitude.coords;','const lng = postion.coords.longitude;'], w:'الكائن اسمه coords بحرف s في آخره.'},
{c:`const id = navigator.geolocation.watchPosition(show);
function stop() {
  navigator.geolocation.clearWach(id);
  console.log("توقف التتبع");
}`, n:3, f:`  navigator.geolocation.clearWatch(id);`, w:'الصحيح clearWatch، وبدونه يستمر التتبع وتنزل البطارية.'},
{c:`const options = {
  enableHighAccurcy: true,
  timeout: 5000
};`, n:2, f:`  enableHighAccuracy: true,`, d:['enableHighAccuracy: ture,','enableHighAccuracy = true,','enableHigthAccuracy: true,'], w:'الصحيح Accuracy. الخيار الخطأ يتجاهله المتصفح بصمت.'},
{c:`const options = {
  timeout: 5000,
  maximumAge: 0
navigator.geolocation.getCurrentPosition(show, fail, options);`, n:3, f:`  maximumAge: 0
};`, a:'قوس إغلاق options ناقص', d:['القيمة 5000 تحتاج تنصيصا','الخاصية maximumAge خطأ إملائي','الدالة لا تقبل ثلاث قيم'], w:'الكائن فتح بقوس في السطر 1 ويجب أن يغلق قبل استدعاء الدالة.'}
],
[ // 9 النشر
{c:`cordova platform add android
cordova build android --relase`, n:2, f:`cordova build android --release`, d:['cordova biuld android --release','cordova build andriod --release','cordova build android release--'], w:'الخيار اسمه release وقبله شرطتان.'},
{c:`function sum(a,b){return a+b
console.log(sum(2,3));`, n:1, f:`function sum(a,b){return a+b}`, d:['function sum(a,b){return a+b)','function sum(a,b{return a+b}','functon sum(a,b){return a+b}'], w:'قوس الدالة لم يغلق، وهذا الخطأ يوقف أداة التصغير أيضا.'},
{c:`if ("serviceWorker" in navigator) {
  navigator.serviceWorker.registr("sw.js");
}`, n:2, f:`  navigator.serviceWorker.register("sw.js");`, d:['navigator.serviceWorker.register("sw.js);','navigator.serviceWorkr.register("sw.js");','navigator.serviceWorker.regester("sw.js");'], w:'الدالة register تسجل Service Worker لتطبيق PWA.'},
{c:`<widget id="com.example.shop" version="1.0.0">
  <name>متجري</name>
  <description>تطبيق متجر</description>
  <content src="index.html" />
</widgt>`, n:5, f:`</widget>`, w:'وسم الإغلاق يجب أن يطابق وسم الفتح widget حرفا بحرف.'},
{c:`document.addEventListener("deviceready", function () {
  if (cordova.platfromId === "ios") {
    document.body.classList.add("ios");
  }
});`, n:2, f:`  if (cordova.platformId === "ios") {`, d:['if (cordova.platformId === "ios) {','if (cordva.platformId === "ios") {','if (cordova.platformId === "ios" {'], w:'الصحيح platformId، وتستعمل لمعرفة المنصة الحالية.'}
]
].forEach((list, u) => window.UNITS[u].p = list.map(x => {
  const right = x.d ? x.a || x.f.trim() : 'السطر ' + x.n;
  const near = x.c.split('\n').map((l, i) => l.trim() ? i + 1 : 0).filter(i => i && i !== x.n).sort((a, b) => Math.abs(a - x.n) - Math.abs(b - x.n)).slice(0, 3);
  return [x.a ? 'ما الخطأ في هذا الكود؟' : x.d ? `السطر ${x.n} فيه خطأ. ما التصحيح الصحيح؟` : 'في أي سطر يوجد الخطأ؟', [right, ...(x.d || near.map(i => 'السطر ' + i))], x.w, null, x];
}));
