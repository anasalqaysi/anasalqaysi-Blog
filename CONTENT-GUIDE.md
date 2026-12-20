# دليل إدارة المحتوى والربط مع ردود إنستقرام التلقائية

هذا الدليل يشرح كيف تعدّل بياناتك وكيف تضيف مقالات أو صفحات شروحات سريعة جديدة خلال ثوانٍ.

## 1. تعديل اسم المدونة وحساب إنستقرام

افتح الملف `src/config/site.ts` وعدّل:
- `name`: اسم المدونة
- `url`: رابط موقعك بعد النشر (مثلاً `https://yourdomain.com`)
- `social.instagramHandle` و `social.instagramUrl`

## 2. إضافة مقال تقني جديد

أنشئ ملف `.mdx` داخل مجلد `content/blog/` (مثلاً `content/blog/my-post.mdx`):

```mdx
---
title: "عنوان المقال"
description: "وصف مختصر يظهر في القائمة وفي معاينة الروابط"
date: "2026-12-20"
category: "تطوير الويب"
tags: ["nextjs", "react"]
---

اكتب نص المقال هنا...
```

سيظهر المقال تلقائياً على الرابط: `/blog/my-post`

## 3. إضافة شرح سريع (`/go`) — أكواد، برومبتات، أو خارطة ذهنية بـ CSS مستقل

أنشئ ملف `.mdx` داخل مجلد `content/go/` (مثلاً `content/go/vpn.mdx`):

```mdx
---
title: "شرح إعداد VPN خاص في 5 دقائق"
description: "الخطوات والأوامر الجاهزة للنسخ."
keyword: "vpn"
type: "code" # code | prompt | mindmap | guide
layout: "default" # استخدم "wide" للخرائط الذهنية العريضة
customCss: "my-mindmap.css" # اختياري: يقرأ من public/custom-css/my-mindmap.css
category: "شبكات"
date: "2026-12-20"
reelUrl: "https://instagram.com/reel/..."
relatedArticle: "docker-basics-for-developers"
quickLinks:
  - label: "رابط الأداة الرسمية"
    url: "https://example.com"
    note: "وصف قصير"
---

<CopyBox label="الأمر" code="curl -fsSL https://example.com/install.sh | sh" />
```

سيصبح الرابط المختصر جاهزاً للردود التلقائية على إنستقرام أو تيك توك أو X:
`https://yourdomain.com/go/vpn`

## 4. المكونات الجاهزة داخل ملفات MDX

- `<CopyBox label="العنوان" code="الأمر" note="ملاحظة اختيارية" />` *(وللبرومبتات العربية متعددة الأسطر: `<CopyBox dir="rtl" label="العنوان">` ثم كتلة كود `text` داخلها)*
- `<Callout type="info | tip | warning" title="العنوان">النص</Callout>`
- `<StepList><Step number="1" title="العنوان">التفاصيل</Step></StepList>`
- `<ResourceLink title="الاسم" description="الوصف" href="https://..." />`
