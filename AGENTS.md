# AGENTS.md — مرجع مشروع المدونة التقنية (`anasalqaysi.me`)

هذا الملف هو المرجع الدائم لأي أداة AI تعمل على هذا المشروع. التزم بما هو موثّق هنا وواقع الكود الفعلي فقط بدون افتراضات.

---

## 1. التقنيات والإصدارات المعتمدة (Tech Stack & Versions)

- **الإطار الأساسي:** Next.js `^15.2.4` (App Router + Turbopack)
- **واجهة المستخدم:** React `^19.0.0` و React DOM `^19.0.0`
- **اللغة:** TypeScript `^5.8.2` (`strict: true`، alias `@/*` → `./src/*`)
- **التنسيق:** Tailwind CSS `^4.0.14` + `@tailwindcss/postcss` `^4.0.14` + متغيرات CSS في `src/app/globals.css`
- **محرك المحتوى (MDX):**
  - `next-mdx-remote` `^6.0.0` (يُستخدم عبر `next-mdx-remote/rsc` مع `blockJS: true` الافتراضي)
  - `gray-matter` `^4.0.3`
  - `remark-gfm` `^4.0.1`
  - `rehype-slug` `^6.0.0`
- **الأيقونات:** `lucide-react` `^0.475.0` + أيقونات SVG مخصصة في `src/components/SocialIcons.tsx`
- **الخطوط:** `IBM Plex Sans Arabic` و `JetBrains Mono` عبر `next/font/google`
- **الاستضافة والنشر:** Vercel (مربوط بـ `github.com/anasalqaysi/anasalqaysi-Blog` على الدومين `https://anasalqaysi.me`)

---

## 2. هيكل المجلدات (Folder Structure)

```text
├── content/
│   ├── blog/                  # المقالات التقنية الطويلة بصيغة .mdx (تُعرض على /blog/[slug])
│   └── go/                    # الشروحات السريعة والبرومبتات والخرائط الذهنية .mdx (تُعرض على /go/[slug])
├── public/
│   ├── brand/                 # أصول الهوية البصرية (logo-dark.svg, logo-light.svg, banner.png, profile-avatar.png)
│   └── custom-css/            # ملفات CSS مستقلة للخرائط الذهنية تُستدعى عبر customCss في frontmatter
├── src/
│   ├── app/                   # صفحات App Router ومسارات الـ API والميتاداتا
│   │   ├── page.tsx           # الصفحة الرئيسية (ISR revalidate = 15)
│   │   ├── layout.tsx         # التخطيط الجذري (dir="rtl", lang="ar", الخطوط، ThemeProvider)
│   │   ├── globals.css        # متغيرات الهوية (الوضع الداكن الافتراضي + html.light) وتنسيق .prose-tech
│   │   ├── not-found.tsx      # صفحة 404
│   │   ├── sitemap.ts         # توليد sitemap.xml ديناميكياً (يستثني /course)
│   │   ├── robots.ts          # توليد robots.txt (يمنع أرشفة /api/ و /course)
│   │   ├── about/page.tsx     # صفحة عن المدونة
│   │   ├── blog/              # /blog و /blog/[slug]
│   │   ├── go/                # /go و /go/[slug] (يدعم layout: "wide" و customCss)
│   │   ├── course/page.tsx    # صفحة استبيان الدورة وحجز المقعد المبكر (مخفية عن القائمة العلوية و noindex)
│   │   └── api/
│   │       ├── content-index/route.ts    # GET محمي بـ x-api-key يرجّع فهرس المقالات والشروحات للداشبورد
│   │       └── course-waitlist/route.ts  # POST يستقبل الاستبيان ويولّد كود الإحالة ويرسله لويب هوك الداشبورد
│   ├── components/
│   │   ├── Header.tsx, Footer.tsx, BrandMark.tsx, ThemeProvider.tsx, ThemeToggle.tsx, SocialIcons.tsx
│   │   ├── BlogBrowser.tsx    # بحث وتصنيف المقالات (Client Component)
│   │   ├── GuideBrowser.tsx   # بحث وتصنيف الشروحات السريعة بنظام البطاقات (Client Component)
│   │   ├── CourseSurveyForm.tsx # نموذج استبيان الدورة
│   │   └── mdx/               # MdxContent.tsx, MdxComponents.tsx (CopyBox, Callout, StepList, Step, ResourceLink), CodeBlock.tsx, CopyButton.tsx
│   ├── config/
│   │   └── site.ts            # المصدر الوحيد لبيانات الموقع والروابط والقائمة العلوية
│   └── lib/
│       ├── content.ts         # قراءة ملفات MDX، حساب وقت القراءة، استخراج TOC، تنسيق التواريخ بـ UTC، والتحقق من slug و customCss
│       └── visibility.ts      # جلب قائمة العناصر المخفية من الداشبورد الخارجي عبر /api/blog/visibility
├── next.config.ts             # إعدادات Next.js (poweredByHeader: false, images.unoptimized: true, ترويسات الأمان)
├── postcss.config.mjs         # تفعيل @tailwindcss/postcss
└── CONTENT-GUIDE.md           # دليل إضافة المقالات والشروحات السريعة
```

---

## 3. قواعد كتابة الكود والممنوعات (Coding Rules & Don'ts)

### الأسلوب والتنسيق
- **التسمية:** `PascalCase` للمكونات (`CourseSurveyForm.tsx`)، `camelCase` للدوال والمتغيرات، و `kebab-case` لأسماء ملفات المحتوى والـ slugs (`content/go/agents.mdx`).
- **مسارات الاستيراد:** استخدم الاختصار `@/` للملفات داخل `src/`.
- **اللغة والاتجاه (RTL):**
  - الموقع عربي بالأساس (`lang="ar" dir="rtl"`). استخدم خصائص Tailwind المنطقية (`ps-*`, `pe-*`, `ms-*`, `me-*`, `border-s-*`, `text-start`) بدل `pl-*`/`pr-*`/`ml-*`/`mr-*`.
  - كتل الأكواد والأوامر الإنجليزية والوسوم (`#tag`) تكون داخل `dir="ltr"`.
  - البرومبتات العربية داخل `<CopyBox>` تستخدم `dir="rtl"`.
- **توافق `next-mdx-remote` v6 (`blockJS: true`):**
  - لا تمرّر تعبيرات JS داخل خصائص مكونات MDX مثل `` code={`...`} `` أو `number={1}`؛ مرّر النصوص الطويلة كـ children داخل `<CopyBox>` ومرّر الأرقام كنص (`number="1"`).
- **التواريخ وتفادي أخطاء Hydration:** نسّق التواريخ على السيرفر فقط عبر `formatArabicDate()` في `src/lib/content.ts` (`timeZone: "UTC"`) ولا تنسّقها داخل Client Components.
- **التصميم والهوية:** اعتمد متغيرات CSS في `src/app/globals.css` (`--bg`, `--surface`, `--brand`, `--accent`, إلخ) لدعم الوضع الداكن والفاتح تلقائياً، وتجنب الإيموجي في عناصر الواجهة.

### الممنوعات (Don'ts)
- **لا تعدّل ملفات خارج نطاق الطلب** ولا تغيّر هيكلة مجلدات أو تصميم صفحات لم يُطلب تعديلها.
- **لا تثبّت أي مكتبات جديدة** في `package.json` بدون إذن صريح من صاحب المشروع.
- **لا تكتب إلى نظام الملفات (`fs.writeFileSync`) في بيئة الإنتاج** (`NODE_ENV === "production"`) لأن Vercel يعمل بنظام ملفات للقراءة فقط (`EROFS`).
- **لا تضع أي أسرار أو مفاتيح API في الكود أو Git** (`.env.local` و `data/` ومجلدات الهوية الخام مستبعدة في `.gitignore`).
- **لا تضف `/course` إلى القائمة العلوية (`siteConfig.nav`)** أو `sitemap.ts` إلا عند الإطلاق الرسمي للدورة.

---

## 4. أوامر التشغيل والبناء والاختبار

| الأمر | الوظيفة |
| --- | --- |
| `npm run dev` | تشغيل خادم التطوير المحلي عبر `next dev --turbopack` |
| `npm run typecheck` | فحص أنواع TypeScript الصارم عبر `tsc --noEmit` |
| `npm run lint` | فحص الكود عبر `next lint` |
| `npm run build` | بناء نسخة الإنتاج عبر `next build --turbopack` (مطلوب `--turbopack` على ويندوز مع المسارات العربية) |
| `npm run start` | تشغيل نسخة الإنتاج بعد البناء |

> **ملاحظة بيئة التطوير:** لا تشغّل `npm run build` أثناء عمل `npm run dev` في نفس الوقت لتجنب تضارب مجلد `.next`.

### متغيرات البيئة المطلوبة (راجع `.env.example`)
- `COURSE_WEBHOOK_URL`: رابط استقبال استبيان الدورة في لوحة التحكم (يُشتق منه أيضاً عنوان الداشبورد لمزامنة الإظهار والإخفاء).
- `COURSE_WEBHOOK_API_KEY`: مفتاح المصادقة المرسل عبر ترويسة `x-api-key`.
