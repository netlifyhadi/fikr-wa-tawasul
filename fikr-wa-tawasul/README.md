# فِكْر وتواصُل — موقع ثابت جاهز للنشر على Netlify مع GitHub

موقع عربي هادئ للتعبير عن الأفكار بالكتابة، مصمم بألوان مريحة للعين (أخضر مريمي + بيج)، ومتوافق مع متطلبات **Google AdSense** للربح من الإعلانات.

---

## 1) نظرة عامة

| العنصر | التفاصيل |
|---|---|
| النوع | موقع ثابت (HTML + CSS + JS) — **لا يحتاج أي بناء أو تثبيت** |
| الصفحات | الرئيسية، من نحن، المنشورات، 6 مقالات كاملة، الفيديوهات، اتصل بنا، سياسة الخصوصية، صفحة 404 |
| اللغة | العربية (RTL) |
| الخطوط | Amiri للعناوين + Tajawal للنصوص — **مستضافة محلياً** داخل الموقع |
| النماذج | نموذج التواصل + النشرة البريدية — **Netlify Forms** تعمل تلقائياً عند النشر |
| ملفات مهمة | `netlify.toml` (إعدادات النشر)، `robots.txt`، `sitemap.xml`، `404.html` |

### هيكل الملفات

```
site/
├── index.html              الرئيسية
├── about.html              من نحن
├── posts.html              المنشورات (مع فلترة حسب القسم)
├── videos.html             الفيديوهات
├── contact.html            اتصل بنا (Netlify Forms)
├── privacy.html            سياسة الخصوصية (متوافقة مع AdSense)
├── article-*.html          6 مقالات كاملة
├── 404.html                صفحة الخطأ (يخدمها Netlify تلقائياً)
├── netlify.toml            إعدادات Netlify
├── robots.txt              خريطة محركات البحث
├── sitemap.xml             خريطة الموقع (حدّث رابط النطاق بعد النشر)
└── assets/
    ├── css/style.css       نظام التصميم الكامل
    ├── js/main.js          التنقل والفلترة والنماذج والكوكيز
    ├── js/icons.js         مجموعة الأيقونات SVG
    ├── fonts/              خطوط Amiri و Tajawal (woff2)
    └── img/                الصور (Hero، مصغرات المقالات والفيديوهات)
```

### حسابات التواصل (مربوطة فعلياً في الموقع)

| المنصة | الرابط |
|---|---|
| فيسبوك | https://www.facebook.com/azizdatch |
| تيليغرام | https://t.me/azizdatch |
| يوتيوب | https://www.youtube.com/@fikr_hadi |
| إنستغرام | https://www.instagram.com/azizhadi1 |
| إكس (تويتر) | https://twitter.com/azizdatch_azh |
| لينكدإن | https://www.linkedin.com/in/azhadi |

> هذه الروابط تظهر في: تذييل كل الصفحات، قائمة الموبايل، صفحة «اتصل بنا» (بطاقات المنصات)، وصفحة «الفيديوهات» (شريط دعوة لقناة اليوتيوب).

---

## 2) أسرع طريقة للنشر (بدون حسابات): السحب والإفلات

1. افتح <https://app.netlify.com/drop>
2. اسحب مجلد الموقع كاملاً إلى الصفحة.
3. بعد ثوانٍ يصبح الموقع منشوراً على رابط مثل `https://اسم-عشوائي.netlify.app`.

> مناسبة للتجربة السريعة، لكن **الطريقة الرسمية للتحديث المستمر هي ربط GitHub** كما في القسم التالي.

---

## 3) النشر الرسمي: ربط GitHub بـ Netlify (الطريقة الموصى بها)

### الخطوة أ — ارفع الموقع إلى مستودع GitHub

**الطريقة 1: من متصفحك (الأسهل، بدون أوامر)**

1. أنشئ حساباً في <https://github.com> إن لم يكن لديك.
2. اضغط زر **+** أعلى اليمين ثم **New repository**.
3. سمّه مثلاً `fikr-wa-tawasul`، اختر **Public**، واتركه فارغاً (لا تضف README)، ثم **Create repository**.
4. داخل صفحة المستودع اضغط **uploading an existing file**.
5. اسحب **محتويات مجلد الموقع** (كل الملفات والمجلدات: `index.html`، `assets/`، `netlify.toml`... وولّا المجلد نفسه)، وانتظر اكتمال الرفع.
6. اضغط **Commit changes**.

**الطريقة 2: من جهازك بأوامر Git** (إذا مثبت Git لديك)

```bash
cd مسار-مجلد-الموقع
git init
git add .
git commit -m "إطلاق موقع فكر وتواصل"
git branch -M main
git remote add origin https://github.com/اسم-حسابك/fikr-wa-tawasul.git
git push -u origin main
```

### الخطوة ب — اربط المستودع بـ Netlify

1. أنشئ حساباً في <https://app.netlify.com> (يمكن التسجيل بحساب GitHub مباشرة).
2. من لوحة التحكم: **Add new site → Import an existing project**.
3. اختر **Deploy with GitHub** واسمح لـ Netlify بالوصول إلى مستودعاتك.
4. اختر مستودع `fikr-wa-tawasul` من القائمة.
5. في إعدادات البناء اتركها كما هي (سيتعرف عليها Netlify من `netlify.toml`):
   - **Build command:** اتركه فارغاً
   - **Publish directory:** `.`
6. اضغط **Deploy** — بعد دقيقة سيكون موقعك حياً على رابط مثل `https://fikr-wa-tawasul.netlify.app`.

### الخطوة ج — التحديث المستمر (أهم ميزة)

من الآن فصاعداً: أي تعديل ترفعه إلى GitHub (حتى من متصفحك بزر **Edit**) يُعاد نشره **تلقائياً** على Netlify خلال دقيقة. لا تحتاج تكرار أي خطوة.

### الخطوة د — تخصيص اسم النطاق

من **Site configuration → Change site name** غيّر الاسم إلى `fikr-wa-tawasul` ليصبح الرابط:
`https://fikr-wa-tawasul.netlify.app`

ولإضافة دومين خاص بك (مثل `.com`): **Domain management → Add a domain** واتبع الخطوات، وستفعل Netlify شهادة HTTPS مجاناً تلقائياً.

---

## 4) نماذج التواصل (تعمل تلقائياً)

- نموذج **اتصل بنا** و **النشرة البريدية** مضبوطان على Netlify Forms.
- رسائل الزوار تظهر في: **لوحة Netlify → Forms → contact / newsletter**، وتُرسل إلى بريدك إن فعّلت **Form notifications → Add email notification**.
- ملاحظة: عند معاينة الموقع محلياً (خارج Netlify) يظهر تنبيه أن الإرسال "وضع معاينة" — هذا طبيعي، وعند النشر يصبح الإرسال حقيقياً.

---

## 5) خطوات Google AdSense للربح

الموقع مهيأ مسبقاً لمتطلبات القبول:

- [x] صفحة **سياسة الخصوصية** شاملة (ذكر Google AdSense وكوكيز DART والأطفال)
- [x] صفحة **من نحن** + **اتصل بنا** + نموذج تواصل حقيقي
- [x] محتوى أصلي: 6 مقالات كاملة + صفحات رئيسية غنية
- [x] تنقل واضح، تصميم متجاوب، سرعة ممتازة، إشعار كوكيز
- [x] `sitemap.xml` و `robots.txt` للمساعدة في الفهرسة

### بعد إنشاء حساب AdSense:

1. أضف موقعك من **AdSense → Sites → Add site**.
2. سيعطيك AdSense كوداً في `<head>` يشبه:
   `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>`
3. الصق الكود في **مكان التعليق المُعَدّ مسبقاً** داخل `<head>` في كل صفحة — ابحث في الملفات عن `【Google AdSense】` وستجد الموضع المخصص في كل صفحة.
4. ارفع التعديل إلى GitHub وسيُنشر تلقائياً.
5. أرسل طلب المراجعة من AdSense وانتظر (عادة من يومين إلى أسبوعين).
6. بعد القبول: أنشئ ملفاً اسمه `ads.txt` في جذر الموقع بمحتوى:
   `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`
   (استبدل `pub-XXXXXXXXXXXXXXXX` بمعرّفك من AdSense → Sites).
7. ضع وحدات الإعلانات داخل المقالات بين الفقرات (استخدم وحدات داخل المحتوى «in-article» للنتيجة الأفضل).

### نصائح ترفع فرص القبول قبل التقديم

- انشر 5–10 مقالات إضافية (القالب الجاهز يسهل عليك ذلك — انظر القسم 6).
- اربط الموقع بـ **Google Search Console** وأرسل `sitemap.xml`.
- لا تضف محتوى منسوخاً — AdSense يرفض المواقع المكرّرة.

---

## 6) كيف تضيف مقالاً جديداً؟

1. انسخ أي ملف `article-*.html` وسمّه باسم جديد (مثل `article-time.html`).
2. عدّل في `<head>`: العنوان، الوصف، الرابط القانوني (canonical)، والصورة.
3. عدّل محتوى المقال بين `<div class="article-body">` و `</div>` — استخدم نفس الأنماط (h2 للعناوين، p للفقرات، blockquote للاقتباسات، ul للقوائم).
4. أضف بطاقة المقال في `posts.html` (انسخ بطاقة موجودة وغيّر النص والرابط والصورة) — ولا تنسَ خاصية `data-cat` حتى تعمل الفلترة.
5. أضف رابط المقال في `sitemap.xml`.
6. ارفع التعديلات إلى GitHub → ينشر تلقائياً.

---

## 7) استبدال بطاقات الفيديو بمقاطع يوتيوب حقيقية

قناة اليوتيوب الرسمية مربوطة بالفعل: https://www.youtube.com/@fikr_hadi — لها زر «زيارة القناة» في صفحة الفيديوهات وزر مستقل في الرئيسية. بطاقات الفيديو الحالية تجريبية (عند الضغط تظهر رسالة «ينشر قريباً»). لربط فيديو حقيقي:

1. ارفع الفيديو إلى قناة يوتيوب الخاصة بك.
2. في `videos.html` استبدل البطاقة بهذا الكود (مع وضع معرف الفيديو):

```html
<div class="video-embed" style="position:relative; padding-top:56.25%; border-radius:18px; overflow:hidden; border:1px solid #E7E0CF">
  <iframe src="https://www.youtube.com/embed/معرف-الفيديو"
          title="عنوان الفيديو" loading="lazy"
          style="position:absolute; inset:0; width:100%; height:100%; border:0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
          allowfullscreen></iframe>
</div>
```

3. معرف الفيديو هو ما بعد `watch?v=` في رابط يوتيوب.

---

## 8) تحديثات ضرورية بعد النشر النهائي

عند تغيير اسم النطاق أو استخدام دومين خاص، عدّل الرابط في:

- [ ] `sitemap.xml` — استبدل `https://fikr-wa-tawasul.netlify.app` برابطك الجديد (12 مكاناً)
- [ ] `robots.txt` — سطر Sitemap الأخير
- [ ] وسوم `og:url` و `canonical` في رؤوس الصفحات (اختياري لكنه مفيد لSEO)
- [ ] البريد في التذييل وصفحة التواصل إن كان مختلفاً عن `hello@fikr-wa-tawasul.com`

---

## 9) ملاحظات تقنية

- الموقع ثابت 100%: لا قواعد بيانات، لا Node، لا بناء — يظهر فوراً ويعمل على أي استضافة ثابتة.
- الخطوط والصور والأيقونات **كلها داخل الموقع** (لا اتصال بخوادم خارجية للتصميم) — أسرع تحميل وخصوصية أعلى.
- الأيقونات SVG مرسومة يدوياً في `assets/js/icons.js` — أضف أيقوناتك بنفس الصيغة.
- الألوان والخطوط والأحجام كلها في متغيرات CSS أعلى `assets/css/style.css` — غيّر `--primary` مثلاً لتغيير اللون الأساسي في كل الموقع.
- الأنيميشن يحترم إعدادات «تقليل الحركة» لدى المستخدم (prefers-reduced-motion).
