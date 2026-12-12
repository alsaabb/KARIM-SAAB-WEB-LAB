# مقال «من 600 إلى 45 جنيهًا» — حالة التجهيز وما تبقى

التاريخ: 12 ديسمبر 2026. الحالة: مسودة جاهزة للمراجعة، بانتظار موافقة كريم. لم يُدمج شيء في main ولم يُنشر شيء.

## ما جُهّز (يحاكي بنية المستودع alsaabb/KARIM-SAAB-WEB-LAB كما في قصة زبنة story-zabnah-1261)

- `dist/data/story-v3-cairo-airport-45-egp-v01.json` — بيان قصة V3 كامل: مقال عربي كامل وترجمة إنجليزية رسمية كاملة، عناوين ووصف SEO، وسوم تتضمن #عبدالكريم_ابراهيم_الصعب و#عبدالكريم_الصعب و#مغامرات_عبدالكريم_الصعب، وبصمات SHA-256 للغلافين.
- `dist/share/ar/story-cairo-airport-45-egp.html` و`dist/share/en/story-cairo-airport-45-egp.html` — صفحتا مشاركة بترتيب الجوال: العنوان ثم مشغل الفيديو (الغلاف حاليًا) ثم «محول المصدر والتوقيتات» القابل للطي ثم النص الكامل، مع canonical وhreflang ar/en/x-default وOpen Graph وJSON-LD وروابط ذات صلة. الإفصاح عن توليد الغلاف بالذكاء الاصطناعي في alt text وفي ملاحظة أسفل الصورة، دون شارة مرئية على الصورة.
- `dist/assets/stories/cairo-airport-45-egp/ar-cover-v01.webp` (62,882 بايت) و`en-cover-v01.webp` (61,496 بايت)، 560×991، كلاهما أقل من حد 250KiB، مشتقان من الثامبنيل المولّد.
- `sitemap-entries-to-add.xml.txt` — مدخلا sitemap للصفحتين (يضيفهما publish_v3.py تلقائيًا عند التجهيز الرسمي).

## لماذا لم يُدفع المقال إلى dist/ مباشرة في Draft PR كامل؟

ثلاثة عوائق موثقة في بنية المستودع نفسها:

1. مشغل قصص V3 (`dist/story-publisher-v3.js`) و`scripts/publish_v3.py` يشترطان `youtube_id` و`youtube_url` صالحين، والفيديو النهائي لم يُرفع إلى YouTube بعد. ملف MP4 النهائي (~45MB) لا يُرفع إلى المستودع؛ البديل المعتمد في الموقع هو YouTube بنقرة تشغيل واحدة (youtube-nocookie، sandbox).
2. `publish_v3.py` يشترط `editorial_approved: true` أي اعتماد كريم النصين، وهذا بانتظار موافقته، فبقيت القيمة false عمدًا.
3. موصّل GitHub يدفع ملفات UTF-8 فقط (snapshot push)، فلا يمكن دفع غلافي WebP الثنائيين عبره. يلزم رفعهما عبر git محلي أو واجهة GitHub على فرع المراجعة.
4. الغلاف الإنجليزي حاليًا نفس العمل الفني العربي بترميز مختلف (ملف مستقل كما يشترط publish_v3.py)؛ يُستبدل بغلاف إنجليزي إن أراد كريم.

لذلك فُتح Draft PR نصي فقط يحمل المسودة تحت `docs/drafts/cairo-airport-45-egp/` دون لمس `dist/` أو الصفحة الرئيسية أو sitemap أو السجلات، حتى لا تنكسر فحوص CI ولا يظهر محتوى غير معتمد. الفرع والرابط في تقرير التسليم.

## خطوات الإتمام بعد موافقة كريم (بالترتيب)

1. اعتماد كريم النص العربي والإنجليزي، ثم ضبط `editorial_approved: true` في البيان.
2. رفع الفيديو النهائي إلى YouTube (@ALSAABB) وإدخال `youtube_id` و`youtube_url` في البيان.
3. على فرع مراجعة مستقل: نسخ ملفات هذه الحزمة إلى مساراتها في المستودع (بما فيها غلافا WebP عبر git)، ثم تشغيل:
   - `python3 scripts/publish_v3.py prepare --manifest <manifest>` (ينشئ ملف البيانات وصفحتي المشاركة ومدخلي sitemap وقيد الفهرس story-publisher-v3-index.json)
   - `python3 scripts/build_seo_share.py --write` ثم `--check`
   - `python3 scripts/build_site_master_registry.py --write` ثم `--check`
4. فحوص قبل المراجعة كلها بخروج 0: `scripts/qa_gate.py`، `scripts/verify_site.py`، `build_site_master_registry.py --check`، `python3 -m unittest discover -s tests -p 'test_*.py' -v`، `scripts/verify_identity.py`، فحص صياغة JavaScript، وحداثة حزمة CSS.
5. يبقى الدمج والنشر بقرار كريم الصريح وحده.

## ما ينتظر قرار كريم

- اعتماد النصين العربي والإنجليزي.
- اعتماد الغلاف، وهل يريد غلافًا إنجليزيًا مستقلًا.
- رفع الفيديو إلى YouTube أو تفويض رفعه، ثم إعطاء الرابط.
- قرار الدمج بعد اكتمال الخطوات أعلاه ونجاح CI.
