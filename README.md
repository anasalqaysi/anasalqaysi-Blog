# Anas Alqaysi — Technical Blog & Quick Guides (`>_`)

A fast, Arabic-first (RTL) technical blog and quick-guides hub built with **Next.js 15 (App Router)**, **TypeScript**, **MDX**, and **Tailwind CSS v4**.

Designed to bridge long-form technical writing (`/blog`) with focused, mobile-first quick guides (`/go`) for social media traffic (Instagram, TikTok, X) — featuring one-click copyable commands, prompt templates, and standalone-CSS visual mind maps.

---

## Architecture & Engineering Highlights

- **Static-First Content Engine (`SSG` + `MDX`)**: Articles (`content/blog/*.mdx`) and Quick Guides (`content/go/*.mdx`) are statically pre-rendered at build time via `generateStaticParams` with zero database overhead.
- **Native Arabic RTL Engineering**:
  - Logical CSS properties (`ps-*`, `pe-*`, `ms-*`, `me-*`, `border-s-*`) throughout.
  - Strict bidirectional isolation (`dir="ltr"`) for code blocks, terminal commands, and tags inside RTL Arabic prose.
  - Server-side UTC date formatting (`Intl.DateTimeFormat("ar-SA", { timeZone: "UTC" })`) to guarantee zero SSR/CSR hydration drift across timezones.
- **Standalone CSS Support for Mind Maps**: Quick guides can declare `layout: "wide"` and `customCss: "<file>.css"` in frontmatter (validated against a strict filename allowlist to prevent path traversal) to load isolated stylesheets from `public/custom-css/`.
- **Server-Side Webhook Proxy (`/api/course-waitlist`)**:
  - Validates and caps all user inputs server-side.
  - Uses `crypto.randomInt` for personalized referral code generation.
  - Forwards submissions to an external dashboard webhook using `x-api-key` and `AbortSignal.timeout(10_000)`.
  - Never attempts filesystem writes in production (`NODE_ENV === "production"`).
- **SEO & Security Baseline**:
  - Dynamic `sitemap.xml` and `robots.txt` via Next.js Metadata Routes.
  - Hardened response headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) and `poweredByHeader: false`.
  - Zero-flash dark/light theme persistence aligned with the brand SVG tokens.

---

## Tech Stack

- **Framework**: Next.js 15 (App Router, Turbopack)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS v4 + CSS Custom Properties
- **Content**: `next-mdx-remote/rsc`, `gray-matter`, `remark-gfm`, `rehype-slug`
- **Typography**: `IBM Plex Sans Arabic` & `JetBrains Mono` via `next/font/google`
- **Icons**: `lucide-react` + custom brand SVGs

---

## Project Structure

```text
├── content/
│   ├── blog/                 # Long-form technical articles (.mdx)
│   └── go/                   # Quick guides, code snippets, prompts, mind maps (.mdx)
├── public/
│   ├── brand/                # Dark/light SVG marks, avatar, OpenGraph banner
│   └── custom-css/           # Standalone CSS files for custom visual mind maps
├── src/
│   ├── app/
│   │   ├── api/course-waitlist/route.ts  # Hardened webhook proxy endpoint
│   │   ├── blog/             # /blog index & /blog/[slug] SSG article pages
│   │   ├── go/               # /go index & /go/[slug] SSG quick-guide pages
│   │   ├── course/           # Unlisted early-access course survey page
│   │   ├── about/            # Author & brand overview
│   │   ├── sitemap.ts        # Dynamic sitemap.xml
│   │   └── robots.ts         # Dynamic robots.txt
│   ├── components/
│   │   ├── mdx/              # Custom MDX components (CopyBox, Callout, StepList, CodeBlock)
│   │   └── ...               # Header, Footer, ThemeProvider, Browsers, Forms
│   ├── config/site.ts        # Single source of truth for brand, nav, and social links
│   └── lib/content.ts        # Typed MDX loader, TOC extractor, reading-time estimator
└── CONTENT-GUIDE.md          # Arabic guide for authoring new articles & quick guides
```

---

## Local Development

```bash
# 1. Install dependencies
npm install --legacy-peer-deps

# 2. Configure environment variables (optional for local dev)
cp .env.example .env.local

# 3. Start development server
npm run dev
```

### Verification Commands

```bash
npm run typecheck   # Strict TypeScript check
npm run build       # Production static + server build
```

---

## Environment Variables

See [`.env.example`](.env.example):

| Variable | Description |
| --- | --- |
| `COURSE_WEBHOOK_URL` | Destination webhook URL for `/course` survey submissions |
| `COURSE_WEBHOOK_API_KEY` | Secret API key sent via `x-api-key` header |

---

## License

MIT © [Anas Alqaysi](https://anasalqaysi.tech)
