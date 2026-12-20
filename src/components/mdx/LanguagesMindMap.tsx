"use client";

import { useRef, useState } from "react";
import {
  Brain,
  CheckCircle2,
  Compass,
  Cpu,
  Gamepad2,
  Globe,
  Layers,
  Smartphone,
  Sparkles,
  AlertCircle,
  Clock,
  Wrench,
  ChevronDown,
} from "lucide-react";

type TrackId = "web" | "mobile" | "ai" | "systems" | "games";
type GoalId = TrackId | "unsure";

interface LanguageNode {
  id: string;
  name: string;
  role: string;
  track: TrackId;
  level: "مبتدئ" | "متوسط" | "متقدم";
  levelScore: 1 | 2 | 3;
  whyExists: string;
  realWorld: string[];
  ecosystem: string[];
  chooseWhen: string;
  skipWhen: string;
  starterBadge?: string;
}

interface TrackInfo {
  id: TrackId;
  title: string;
  subtitle: string;
  icon: typeof Globe;
  recommendedStart: string;
  timeToFirstProject: string;
  firstProject: string;
  trapToAvoid: string;
  nextTools: string[];
  languages: LanguageNode[];
}

const TRACKS: TrackInfo[] = [
  {
    id: "web",
    title: "تطوير الويب والمواقع",
    subtitle: "كل ما يعمل داخل المتصفح والخوادم المرتبطة به",
    icon: Globe,
    recommendedStart: "HTML + CSS ثم JavaScript (وبعدها TypeScript)",
    timeToFirstProject: "3 إلى 6 أسابيع لأول موقع تفاعلي منشور",
    firstProject: "صفحة شخصية أو تطبيق مهام بسيط منشور على Vercel",
    trapToAvoid:
      "لا تقفز إلى React أو Next.js قبل أن تفهم أساسيات JavaScript (المصفوفات، الدوال، fetch، وDOM).",
    nextTools: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Node.js"],
    languages: [
      {
        id: "html-css",
        name: "HTML & CSS",
        role: "الهيكل والتصميم في المتصفح",
        track: "web",
        level: "مبتدئ",
        levelScore: 1,
        starterBadge: "نقطة البداية",
        whyExists:
          "ليستا لغتي برمجة بالمعنى المنطقي، بل لغة بناء الهيكل (HTML) ولغة التنسيق والشكل (CSS) التي يفهمها كل متصفح في العالم.",
        realWorld: ["كل موقع وتطبيق ويب على الإنترنت", "واجهات البريد الإلكتروني والمدونات"],
        ecosystem: ["Tailwind CSS", "Flexbox & Grid", "Responsive Design"],
        chooseWhen: "تريد الدخول لعالم الويب من الصفر وبسرعة رؤية نتائج بصرية فورية.",
        skipWhen: "هدفك الوحيد تحليل البيانات أو برمجة الأنظمة المدمجة فقط.",
      },
      {
        id: "javascript",
        name: "JavaScript",
        role: "اللغة الوحيدة الأصلية داخل المتصفح",
        track: "web",
        level: "مبتدئ",
        levelScore: 1,
        starterBadge: "الأكثر طلباً",
        whyExists:
          "صُممت لتجعل صفحات الويب تفاعلية، ثم توسعت عبر Node.js لتشغّل السيرفرات وتطبيقات الجوال وسطح المكتب بنفس اللغة.",
        realWorld: ["واجهات كل المواقع الحديثة", "تطبيقات Full-Stack عبر Next.js وNode.js"],
        ecosystem: ["React", "Next.js", "Node.js", "Express"],
        chooseWhen: "تريد لغة واحدة تفتح لك الواجهة الأمامية (Frontend) والخلفية (Backend) معاً.",
        skipWhen: "هدفك الأساسي تدريب نماذج الذكاء الاصطناعي أو محركات الألعاب الثقيلة.",
      },
      {
        id: "typescript",
        name: "TypeScript",
        role: "JavaScript بنظام أنواع يمنع الأخطاء مبكراً",
        track: "web",
        level: "متوسط",
        levelScore: 2,
        whyExists:
          "في المشاريع الكبيرة، مرونة JavaScript تسبب أخطاء صامتة وقت التشغيل؛ TypeScript تضيف الأنواع (Types) لتكشف الأخطاء أثناء الكتابة قبل النشر.",
        realWorld: ["مشاريع الشركات والفرق البرمجية", "Next.js وVS Code وAngular"],
        ecosystem: ["Next.js", "tRPC", "Prisma / Drizzle", "Zod"],
        chooseWhen: "أنهيت أساسيات JavaScript وتريد بناء مشاريع حقيقية جاهزة لسوق العمل.",
        skipWhen: "ما زلت في أول أسبوعين لك في البرمجة (ابدأ بـ JS أولاً ثم انتقل لها فوراً).",
      },
    ],
  },
  {
    id: "mobile",
    title: "تطبيقات الجوال",
    subtitle: "تطبيقات iOS وAndroid بأداء أصلي أو بكود واحد",
    icon: Smartphone,
    recommendedStart: "Dart + Flutter (للمستقلين) أو Swift / Kotlin (للشركات)",
    timeToFirstProject: "6 إلى 8 أسابيع لأول تطبيق عملي على جوالك",
    firstProject: "تطبيق تتبع مصاريف أو أذكار بواجهات نظيفة وتخزين محلي",
    trapToAvoid:
      "لا تضيع وقتك في مقارنة Flutter ضد React Native لشهور — اختر Flutter إن بدأت من الصفر، أو React Native إن كنت تتقن JavaScript أصلاً.",
    nextTools: ["Firebase / Supabase", "REST APIs", "State Management", "App Store & Play Store"],
    languages: [
      {
        id: "dart-flutter",
        name: "Dart + Flutter",
        role: "كود واحد يبني تطبيق iOS وAndroid معاً",
        track: "mobile",
        level: "مبتدئ",
        levelScore: 1,
        starterBadge: "الأسرع للمستقلين",
        whyExists:
          "بدلاً من كتابة تطبيقك مرتين (مرة لآيفون ومرة لأندرويد)، Flutter يرسم الواجهة بمحركه الخاص ويعطيك تطبيقين من مشروع واحد.",
        realWorld: ["التطبيقات الناشئة والمتاجر", "تطبيقات الشركات السريعة الإطلاق (MVP)"],
        ecosystem: ["Flutter", "Riverpod / Bloc", "Firebase", "Supabase"],
        chooseWhen: "تريد إطلاق تطبيقك على iOS وAndroid بسرعة وبمفردك أو بفريق صغير.",
        skipWhen: "تستهدف وظيفة متخصصة في تطبيقات iOS الأصلية فقط أو تعتمد بكثافة على عتاد النظام.",
      },
      {
        id: "swift",
        name: "Swift",
        role: "اللغة الرسمية لأجهزة Apple (iOS / macOS)",
        track: "mobile",
        level: "متوسط",
        levelScore: 2,
        whyExists:
          "ابتكرتها Apple لتكون سريعة وآمنة وحديثة وتستفيد من كل ميزة في نظام iOS وساعة Apple والماك بدون أي طبقة وسيطة.",
        realWorld: ["تطبيقات البنوك الكبرى على iOS", "تطبيقات iPhone وiPad وmacOS الأصلية"],
        ecosystem: ["SwiftUI", "UIKit", "Xcode", "CoreData"],
        chooseWhen: "تملك جهاز Mac وتريد التخصص في سوق تطبيقات iOS عالي الأجر.",
        skipWhen: "لا تملك جهاز Mac (مطلوب لبناء ونشر تطبيقات Swift) أو تريد Android معاً.",
      },
      {
        id: "kotlin",
        name: "Kotlin",
        role: "اللغة الرسمية لتطبيقات Android الحديثة",
        track: "mobile",
        level: "متوسط",
        levelScore: 2,
        whyExists:
          "جاءت كبديل أنظف وأكثر أماناً من Java، واعتمدتها Google رسمياً لبناء تطبيقات Android الحديثة بأخطاء أقل وكود أقصر.",
        realWorld: ["تطبيقات Android الأصلية", "أنظمة Backend عبر Ktor وSpring"],
        ecosystem: ["Jetpack Compose", "Android Studio", "Kotlin Multiplatform"],
        chooseWhen: "تريد التخصص في تطوير تطبيقات Android الأصلية أو العمل في فرق الجوال الكبيرة.",
        skipWhen: "تريد إطلاق تطبيق لنظامي iOS وAndroid معاً بأقل وقت ممكن.",
      },
    ],
  },
  {
    id: "ai",
    title: "الذكاء الاصطناعي والبيانات",
    subtitle: "الأتمتة، تحليل البيانات، وتطبيقات الـ AI",
    icon: Brain,
    recommendedStart: "Python ثم SQL (وبعدها مكتبات البيانات أو AI APIs)",
    timeToFirstProject: "2 إلى 4 أسابيع لأول أداة أتمتة أو بوت ذكي",
    firstProject: "أداة تلخيص ملفات أو تحليل جدول بيانات حقيقي وتصدير تقرير",
    trapToAvoid:
      "لا تخلط بين «بناء تطبيقات تعتمد على AI APIs» وبين «البحث العلمي في تدريب النماذج» — الأول يحتاج Python + APIs فقط، والثاني يحتاج رياضيات عميقة.",
    nextTools: ["SQL", "Pandas", "FastAPI", "OpenAI / Gemini APIs", "PyTorch"],
    languages: [
      {
        id: "python",
        name: "Python",
        role: "لغة الذكاء الاصطناعي والبيانات والأتمتة الأولى",
        track: "ai",
        level: "مبتدئ",
        levelScore: 1,
        starterBadge: "أسهل بداية",
        whyExists:
          "صُممت لتكون قريبة جداً من اللغة الإنجليزية المقروءة، فاختارها العلماء ومهندسو الذكاء الاصطناعي لتصبح الواجهة الرسمية لأقوى مكتبات الـ AI.",
        realWorld: ["الذكاء الاصطناعي وتعلم الآلة", "تحليل البيانات والأتمتة والسكربتات", "خوادم الويب عبر FastAPI وDjango"],
        ecosystem: ["PyTorch", "Pandas", "FastAPI", "Scikit-learn", "LangChain"],
        chooseWhen: "تريد أسهل مدخل للبرمجة، أو تهتم بالذكاء الاصطناعي والبيانات وأتمتة المهام.",
        skipWhen: "هدفك بناء واجهات تفاعلية داخل المتصفح أو تطبيقات جوال أصلية.",
      },
    ],
  },
  {
    id: "systems",
    title: "الأنظمة والخوادم وقواعد البيانات",
    subtitle: "السرعة العالية، السحابة، وإدارة ملايين البيانات",
    icon: Cpu,
    recommendedStart: "SQL (أساس لكل مبرمج) + Go للخوادم أو Rust للأنظمة",
    timeToFirstProject: "4 إلى 6 أسابيع لأول API سريع متصل بقاعدة بيانات",
    firstProject: "خدمة API لاختصار الروابط أو إدارة المهام بقاعدة PostgreSQL",
    trapToAvoid:
      "لا تبدأ رحلتك البرمجية بـ Rust كأول لغة في حياتك — ستصعب عليك المفاهيم بدون داعٍ؛ تعلم لغة أسهل أولاً ثم عد لها.",
    nextTools: ["PostgreSQL", "Docker", "Linux", "Redis", "REST & gRPC"],
    languages: [
      {
        id: "sql",
        name: "SQL",
        role: "اللغة المشتركة للتخاطب مع قواعد البيانات",
        track: "systems",
        level: "مبتدئ",
        levelScore: 1,
        starterBadge: "مطلوبة في كل مسار",
        whyExists:
          "أي تطبيق حقيقي (ويب، جوال، AI) يحتاج حفظ البيانات والبحث فيها بسرعة ودقة — SQL هي المعيار الموحد لقواعد البيانات العلائقية منذ عقود.",
        realWorld: ["البنوك والمتاجر الإلكترونية", "تحليل البيانات ولوحات التقارير"],
        ecosystem: ["PostgreSQL", "MySQL", "SQLite", "Supabase"],
        chooseWhen: "دائماً! بغض النظر عن مسارك، تعلم أساسيات SQL يضاعف قيمتك كمبرمج.",
        skipWhen: "لا تتجاوزها — حتى أساسيات SELECT وJOIN وWHERE تكفي لتصنع فرقاً ضخماً.",
      },
      {
        id: "go",
        name: "Go (Golang)",
        role: "خوادم سريعة وبنية تحتية سحابية بسيطة",
        track: "systems",
        level: "متوسط",
        levelScore: 2,
        whyExists:
          "صممتها Google لتجمع بين بساطة الكتابة وسرعة التنفيذ العالية ومعالجة آلاف الطلبات المتزامنة (Concurrency) باستهلاك ذاكرة منخفض.",
        realWorld: ["Docker وKubernetes", "خدمات الـ Backend عالية الضغط والـ Microservices"],
        ecosystem: ["Gin / Fiber", "gRPC", "Docker", "Cloud Native"],
        chooseWhen: "تريد التخصص في Backend والأنظمة السحابية بأداء عالٍ وكود نظيف وبسيط.",
        skipWhen: "تبحث عن تطوير واجهات مستخدم أو تطبيقات جوال.",
      },
      {
        id: "rust",
        name: "Rust",
        role: "أداء قريب من C++ مع أمان ذاكرة صارم",
        track: "systems",
        level: "متقدم",
        levelScore: 3,
        whyExists:
          "تحل أكبر مشكلة تاريخية في لغات الأنظمة (أخطاء الذاكرة والثغرات الأمنية) أثناء الترجمة (Compile-time) دون التضحية بالسرعة.",
        realWorld: ["محركات المتصفحات وأنظمة التشغيل", "أدوات المطورين السريعة (SWC, Turbopack, Ruff)"],
        ecosystem: ["Cargo", "Tokio", "Actix / Axum", "WebAssembly"],
        chooseWhen: "لديك خبرة برمجية سابقة وتريد بناء أنظمة فائقة السرعة أو أدوات مطورين.",
        skipWhen: "أنت مبتدئ تماماً أو هدفك إطلاق منتجات ويب سريعة بأقل تعقيد.",
      },
    ],
  },
  {
    id: "games",
    title: "تطوير الألعاب",
    subtitle: "محركات ثلاثية الأبعاد، فيزياء، ورسوميات عالية",
    icon: Gamepad2,
    recommendedStart: "C# مع Unity (أسهل وأسرع) أو C++ مع Unreal للألعاب الضخمة",
    timeToFirstProject: "4 إلى 8 أسابيع لأول لعبة 2D أو 3D مصغّرة قابلة للعب",
    firstProject: "لعبة منصات 2D بسيطة بـ 3 مراحل ونظام نقاط",
    trapToAvoid:
      "لا تحاول بناء لعبة عالم مفتوح كأول مشروع — ابدأ بلعبة صغيرة جداً تُنهيها في أسبوعين وتنشرها ليجربها الناس.",
    nextTools: ["Unity", "Unreal Engine", "Godot", "Game Physics & Shaders"],
    languages: [
      {
        id: "csharp",
        name: "C#",
        role: "لغة Unity للألعاب + أنظمة الشركات (ASP.NET)",
        track: "games",
        level: "متوسط",
        levelScore: 2,
        starterBadge: "الأنسب لبداية الألعاب",
        whyExists:
          "توازن ممتاز بين القوة وسهولة التعلم، وهي اللغة الأساسية لمحرك Unity (أشهر محرك للألعاب المستقلة وألعاب الجوال) وكذلك لبناء أنظمة الشركات في الخليج.",
        realWorld: ["أغلب ألعاب الجوال والألعاب المستقلة على Unity", "أنظمة الجهات الحكومية والبنوك (.NET)"],
        ecosystem: ["Unity", ".NET / ASP.NET Core", "Azure"],
        chooseWhen: "تريد دخول تطوير الألعاب بسلاسة، أو تريد لغة قوية في سوق وظائف الشركات والبنوك.",
        skipWhen: "هدفك الوحيد الذكاء الاصطناعي أو تطوير واجهات الويب الحديثة فقط.",
      },
      {
        id: "cpp",
        name: "C++",
        role: "القوة القصوى لمحركات الألعاب الضخمة (AAA) والعتاد",
        track: "games",
        level: "متقدم",
        levelScore: 3,
        whyExists:
          "تعطيك تحكماً مباشراً جداً في المعالج والذاكرة لدرجة المللي ثانية، لذلك تُبنى بها محركات الألعاب الضخمة وأنظمة الرسوميات والروبوتات.",
        realWorld: ["Unreal Engine وألعاب AAA الضخمة", "أنظمة الطيران والروبوتات ومحركات قواعد البيانات"],
        ecosystem: ["Unreal Engine", "CMake", "OpenGL / Vulkan"],
        chooseWhen: "تستهدف استوديوهات الألعاب الضخمة (Unreal) أو هندسة الأنظمة منخفضة المستوى.",
        skipWhen: "تريد بناء تطبيقات ويب أو ألعاب مستقلة بسرعة بدون الغوص في إدارة الذاكرة.",
      },
    ],
  },
];

const ALL_LANGUAGES: LanguageNode[] = TRACKS.flatMap((t) => t.languages);

const UNSURE_DECISION = {
  title: "لست متأكداً من المسار بعد؟",
  recommendedStart: "ابدأ بـ Python أو JavaScript",
  timeToFirstProject: "أسبوعان إلى 4 أسابيع لفهم أساسيات البرمجة",
  firstProject:
    "إن اخترت Python: أداة أتمتة صغيرة. وإن اخترت JavaScript: صفحة ويب تفاعلية.",
  trapToAvoid:
    "المبتدئون يتأخرون شهوراً في «البحث عن أفضل لغة» بينما الأساسيات البرمجية (المتغيرات، الشروط، الحلقات، الدوال) متشابهة بنسبة 80% بين كل اللغات.",
  nextTools: ["Git & GitHub", "SQL", "حل المشكلات البرمجية"],
};

const GOALS: { id: GoalId; label: string; icon: typeof Globe }[] = [
  { id: "web", label: "مواقع وتطبيقات ويب", icon: Globe },
  { id: "mobile", label: "تطبيقات جوال", icon: Smartphone },
  { id: "ai", label: "ذكاء اصطناعي وبيانات", icon: Brain },
  { id: "systems", label: "خوادم وأنظمة وبيانات", icon: Cpu },
  { id: "games", label: "تطوير ألعاب", icon: Gamepad2 },
  { id: "unsure", label: "ما أعرف — أسهل بداية", icon: Compass },
];

function LevelBars({ score, label }: { score: 1 | 2 | 3; label: string }) {
  return (
    <div className="inline-flex items-center gap-2">
      <div className="flex items-center gap-1" aria-hidden="true">
        {[1, 2, 3].map((step) => (
          <span
            key={step}
            className={`h-1.5 w-4 rounded-full ${
              step <= score ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]"
            }`}
          />
        ))}
      </div>
      <span className="text-xs font-medium text-[var(--text-secondary)]">
        {label}
      </span>
    </div>
  );
}

function LanguageDetailsBody({ lang }: { lang: LanguageNode }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div className="space-y-3.5">
        <div>
          <h4 className="mb-1 text-xs font-bold text-[var(--accent)]">
            لماذا وُجدت هذه اللغة أصلاً؟
          </h4>
          <p className="text-xs leading-6 text-[var(--text-secondary)] sm:text-sm sm:leading-7">
            {lang.whyExists}
          </p>
        </div>

        <div>
          <h4 className="mb-1 text-xs font-bold text-[var(--accent)]">
            أين تُستخدم في الواقع؟
          </h4>
          <ul className="space-y-1.5 text-xs text-[var(--text-secondary)] sm:text-sm">
            {lang.realWorld.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--success)]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-1.5 text-xs font-bold text-[var(--accent)]">
            أهم الأطر والأدوات حولها
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {lang.ecosystem.map((item) => (
              <span
                key={item}
                dir="ltr"
                className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)] sm:px-2.5 sm:py-1 sm:text-xs"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5">
          <p className="mb-1 text-xs font-bold text-[var(--success)]">
            متى تختارها؟
          </p>
          <p className="text-xs leading-6 text-[var(--text-secondary)] sm:text-sm sm:leading-7">
            {lang.chooseWhen}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5">
          <p className="mb-1 text-xs font-bold text-[var(--warning)]">
            متى تتجاوزها؟
          </p>
          <p className="text-xs leading-6 text-[var(--text-secondary)] sm:text-sm sm:leading-7">
            {lang.skipWhen}
          </p>
        </div>
      </div>
    </div>
  );
}

export function LanguagesMindMap() {
  const [selectedGoal, setSelectedGoal] = useState<GoalId>("web");
  const [selectedLangId, setSelectedLangId] = useState<string>("javascript");
  const [mobileOpenTrack, setMobileOpenTrack] = useState<TrackId>("web");
  const inspectorRef = useRef<HTMLElement | null>(null);

  const activeTrack =
    selectedGoal === "unsure"
      ? null
      : TRACKS.find((t) => t.id === selectedGoal) ?? TRACKS[0];

  const selectedLang =
    ALL_LANGUAGES.find((l) => l.id === selectedLangId) ?? ALL_LANGUAGES[0];

  const handleSelectGoal = (goal: GoalId) => {
    setSelectedGoal(goal);
    if (goal !== "unsure") {
      setMobileOpenTrack(goal);
      const track = TRACKS.find((t) => t.id === goal);
      if (track && track.languages.length > 0) {
        const preferred =
          track.languages.find((l) => l.starterBadge) ?? track.languages[0];
        setSelectedLangId(preferred.id);
      }
    } else {
      setMobileOpenTrack("ai");
      setSelectedLangId("python");
    }
  };

  const handleSelectLanguage = (lang: LanguageNode, scrollToDesktopInspector = false) => {
    setSelectedLangId(lang.id);
    setSelectedGoal(lang.track);
    setMobileOpenTrack(lang.track);
    if (scrollToDesktopInspector && inspectorRef.current) {
      inspectorRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  const decision = activeTrack ?? UNSURE_DECISION;

  return (
    <div className="not-prose my-6 space-y-8 sm:space-y-10">
      {/* 1. Interactive Path Finder */}
      <section
        aria-label="أداة اختيار المسار"
        className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[var(--accent)]">
              الخطوة 1 — حدّد هدفك
            </p>
            <h2 className="mt-1 text-base font-bold text-[var(--text-primary)] sm:text-xl">
              وش الشيء اللي تبغى تبنيه؟
            </h2>
          </div>
          <span className="hidden rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-xs text-[var(--text-muted)] sm:inline-block">
            اضغط على هدفك لتحديث الخارطة
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5">
          {GOALS.map((goal) => {
            const Icon = goal.icon;
            const isSelected = selectedGoal === goal.id;
            return (
              <button
                key={goal.id}
                type="button"
                onClick={() => handleSelectGoal(goal.id)}
                className={`flex min-h-[48px] items-center gap-2 rounded-xl border px-3 py-2.5 text-right text-xs font-semibold transition-all duration-150 sm:gap-2.5 sm:px-3.5 sm:py-3 sm:text-sm ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)] shadow-sm"
                    : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isSelected ? "text-[var(--accent)]" : "text-[var(--text-muted)]"
                  }`}
                  aria-hidden="true"
                />
                <span className="leading-snug">{goal.label}</span>
              </button>
            );
          })}
        </div>

        {/* Decision Summary Card */}
        <div className="mt-4 rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] p-3.5 sm:mt-5 sm:p-5">
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3 md:gap-4">
            <div className="space-y-3 md:col-span-2">
              <div className="flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--brand)] px-2.5 py-1 text-xs font-semibold text-[var(--brand-ink)]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>التوصية المباشرة</span>
                </span>
                <span className="text-sm font-bold leading-snug text-[var(--text-primary)] sm:text-base">
                  {decision.recommendedStart}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2 sm:text-sm">
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3">
                  <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)]">
                    <Clock className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>الوقت لأول مشروع</span>
                  </p>
                  <p className="font-medium leading-relaxed text-[var(--text-primary)]">
                    {decision.timeToFirstProject}
                  </p>
                </div>

                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3">
                  <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)]">
                    <Wrench className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>أول مشروع تطبّقه</span>
                  </p>
                  <p className="font-medium leading-relaxed text-[var(--text-primary)]">
                    {decision.firstProject}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5">
              <div>
                <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--warning)]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>تجنّب هذا الفخ</span>
                </p>
                <p className="text-xs leading-6 text-[var(--text-secondary)]">
                  {decision.trapToAvoid}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-2.5">
                {decision.nextTools.map((tool) => (
                  <span
                    key={tool}
                    dir="ltr"
                    className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. True Visual Tree Mind Map */}
      <section aria-label="الخارطة الشجرية للغات البرمجة">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[var(--accent)]">
              الخطوة 2 — استكشف الخارطة الكاملة
            </p>
            <h2 className="mt-1 text-base font-bold text-[var(--text-primary)] sm:text-xl">
              خارطة لغات البرمجة حسب المجال
            </h2>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            اضغط على أي مجال أو لغة لعرض التفاصيل فوراً
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/70 p-3.5 sm:p-6">
          {/* Root Node */}
          <div className="flex flex-col items-center">
            <div className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border-2 border-[var(--brand)] bg-[var(--brand)] px-4 py-3 text-center text-[var(--brand-ink)] shadow-sm sm:w-auto sm:px-5">
              <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold sm:text-base">
                  لغات البرمجة — كل لغة أداة لمهمة
                </p>
                <p className="text-[11px] opacity-85">
                  اختر المجال أولاً، وستتضح اللغة المناسبة تلقائياً
                </p>
              </div>
            </div>

            {/* Vertical Stem */}
            <div className="h-5 w-px bg-[var(--border-strong)] sm:h-6" aria-hidden="true" />
            {/* Horizontal Distribution Bar (Desktop) */}
            <div
              className="hidden h-px w-[82%] bg-[var(--border-strong)] lg:block"
              aria-hidden="true"
            />
          </div>

          {/* MOBILE & TABLET: Clean Collapsible Tree Branches + Inline Language Details */}
          <div className="space-y-2.5 lg:hidden">
            {TRACKS.map((track) => {
              const Icon = track.icon;
              const isOpen = mobileOpenTrack === track.id;
              const isTrackActive = selectedGoal === track.id;

              return (
                <div
                  key={track.id}
                  className={`overflow-hidden rounded-xl border transition-colors duration-150 ${
                    isTrackActive || isOpen
                      ? "border-[var(--accent)] bg-[var(--bg)]"
                      : "border-[var(--border)] bg-[var(--bg)]/70"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpenTrack(track.id);
                      setSelectedGoal(track.id);
                      const hasCurrent = track.languages.some(
                        (l) => l.id === selectedLangId
                      );
                      if (!hasCurrent && track.languages[0]) {
                        const preferred =
                          track.languages.find((l) => l.starterBadge) ??
                          track.languages[0];
                        setSelectedLangId(preferred.id);
                      }
                    }}
                    className="flex w-full items-center justify-between gap-3 p-3.5 text-right"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                          isOpen
                            ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-bold text-[var(--text-primary)]">
                            {track.title}
                          </h3>
                          <span className="rounded bg-[var(--surface-2)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                            {track.languages.length}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-[11px] text-[var(--text-muted)]">
                          {track.languages.map((l) => l.name).join(" · ")}
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-150 ${
                        isOpen ? "rotate-180 text-[var(--accent)]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen ? (
                    <div className="border-t border-[var(--border)] px-3.5 pb-4 pt-3">
                      {/* Language Nodes inside branch */}
                      <div className="relative space-y-2 border-s-2 border-[var(--border-strong)] ps-3">
                        {track.languages.map((lang) => {
                          const isLangSelected = selectedLangId === lang.id;
                          return (
                            <div key={lang.id} className="relative">
                              <span
                                className="absolute -start-3 top-5 h-0.5 w-3 bg-[var(--border-strong)]"
                                aria-hidden="true"
                              />
                              <button
                                type="button"
                                onClick={() => handleSelectLanguage(lang)}
                                className={`block w-full rounded-xl border p-3 text-right transition-all duration-150 ${
                                  isLangSelected
                                    ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                                    : "border-[var(--border)] bg-[var(--surface)]"
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <span
                                      dir="ltr"
                                      className="font-mono text-sm font-bold text-[var(--text-primary)]"
                                    >
                                      {lang.name}
                                    </span>
                                    {lang.starterBadge ? (
                                      <span className="rounded bg-[var(--bg)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--accent)]">
                                        {lang.starterBadge}
                                      </span>
                                    ) : null}
                                  </div>
                                  <span className="text-[11px] font-medium text-[var(--text-muted)]">
                                    {lang.level}
                                  </span>
                                </div>
                                <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
                                  {lang.role}
                                </p>
                              </button>

                              {/* Inline Inspector right below the tapped language on mobile */}
                              {isLangSelected ? (
                                <div className="mt-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-3.5">
                                  <div className="mb-3 flex items-center justify-between border-b border-[var(--border)] pb-2.5">
                                    <span className="text-xs font-bold text-[var(--text-primary)]">
                                      تفاصيل اللغة
                                    </span>
                                    <LevelBars
                                      score={lang.levelScore}
                                      label={lang.level}
                                    />
                                  </div>
                                  <LanguageDetailsBody lang={lang} />
                                </div>
                              ) : null}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* DESKTOP: Full 5-Column Visual Tree */}
          <div className="hidden lg:grid lg:grid-cols-5 lg:gap-3">
            {TRACKS.map((track) => {
              const Icon = track.icon;
              const isTrackActive = selectedGoal === track.id;

              return (
                <div key={track.id} className="flex flex-col">
                  {/* Connector drop from horizontal bar */}
                  <div
                    className="mx-auto h-5 w-px bg-[var(--border-strong)]"
                    aria-hidden="true"
                  />

                  <div
                    className={`flex h-full flex-col rounded-xl border p-3.5 transition-colors duration-150 ${
                      isTrackActive
                        ? "border-[var(--accent)] bg-[var(--bg)] shadow-sm"
                        : "border-[var(--border)] bg-[var(--bg)]/70"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectGoal(track.id)}
                      className="mb-3 flex items-start gap-2.5 text-right"
                    >
                      <span
                        className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                          isTrackActive
                            ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold leading-snug text-[var(--text-primary)]">
                          {track.title}
                        </h3>
                        <p className="mt-0.5 text-[11px] leading-5 text-[var(--text-muted)]">
                          {track.subtitle}
                        </p>
                      </div>
                    </button>

                    <div className="relative space-y-2 border-s-2 border-[var(--border-strong)] ps-3">
                      {track.languages.map((lang) => {
                        const isLangSelected = selectedLangId === lang.id;
                        return (
                          <button
                            key={lang.id}
                            type="button"
                            onClick={() => handleSelectLanguage(lang)}
                            className={`group relative block w-full rounded-lg border p-2.5 text-right transition-all duration-150 ${
                              isLangSelected
                                ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                                : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
                            }`}
                          >
                            <span
                              className="absolute -start-3 top-1/2 h-0.5 w-3 -translate-y-1/2 bg-[var(--border-strong)]"
                              aria-hidden="true"
                            />

                            <div className="flex items-center justify-between gap-1.5">
                              <span
                                dir="ltr"
                                className="font-mono text-xs font-bold text-[var(--text-primary)]"
                              >
                                {lang.name}
                              </span>
                              <span
                                className={`text-[10px] font-medium ${
                                  isLangSelected
                                    ? "text-[var(--accent)]"
                                    : "text-[var(--text-muted)]"
                                }`}
                              >
                                {lang.level}
                              </span>
                            </div>

                            <p className="mt-1 text-[11px] leading-5 text-[var(--text-secondary)]">
                              {lang.role}
                            </p>

                            {lang.starterBadge ? (
                              <span className="mt-1.5 inline-block rounded bg-[var(--bg)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--accent)]">
                                {lang.starterBadge}
                              </span>
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Universal Foundation Footer Bar */}
          <div className="mt-4 flex flex-col items-center">
            <div className="h-4 w-px bg-[var(--border-strong)]" aria-hidden="true" />
            <div className="flex w-full flex-wrap items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-3 text-center text-xs text-[var(--text-secondary)]">
              <span className="w-full font-semibold text-[var(--text-primary)] sm:w-auto">
                مهارات مشتركة لكل المسارات الخمسة:
              </span>
              <span
                dir="ltr"
                className="rounded bg-[var(--surface-2)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
              >
                Git &amp; GitHub
              </span>
              <span
                dir="ltr"
                className="rounded bg-[var(--surface-2)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
              >
                SQL
              </span>
              <span
                dir="ltr"
                className="rounded bg-[var(--surface-2)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
              >
                APIs / JSON
              </span>
              <span
                dir="ltr"
                className="rounded bg-[var(--surface-2)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
              >
                Terminal
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Desktop Selected Language Deep-Dive Inspector (inline on mobile) */}
      <section
        ref={inspectorRef}
        aria-label="تفاصيل اللغة المختارة"
        className="hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 lg:block"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
          <div className="flex flex-wrap items-center gap-3">
            <span
              dir="ltr"
              className="rounded-lg bg-[var(--brand)] px-3 py-1 font-mono text-base font-bold text-[var(--brand-ink)]"
            >
              {selectedLang.name}
            </span>
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                {selectedLang.role}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                بطاقة تفصيلية — اضغط على أي لغة في الخارطة أعلاه لتبديلها
              </p>
            </div>
          </div>
          <LevelBars
            score={selectedLang.levelScore}
            label={`المستوى: ${selectedLang.level}`}
          />
        </div>

        <LanguageDetailsBody lang={selectedLang} />
      </section>

      {/* 4. Quick Comparison (Mobile Cards + Desktop Table — Zero Horizontal Scroll) */}
      <details
        open
        className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)]/50"
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-sm font-bold text-[var(--text-primary)] sm:px-5 sm:py-4 sm:text-base">
          <span>ملخص المقارنة السريع لكل اللغات (للحفظ والمراجعة)</span>
          <ChevronDown
            className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-150 group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>

        {/* Mobile Stacked Cards */}
        <div className="divide-y divide-[var(--border)] border-t border-[var(--border)] md:hidden">
          {ALL_LANGUAGES.map((lang) => {
            const track = TRACKS.find((t) => t.id === lang.track);
            return (
              <button
                key={lang.id}
                type="button"
                onClick={() => handleSelectLanguage(lang)}
                className={`block w-full px-4 py-3 text-right transition-colors ${
                  selectedLangId === lang.id ? "bg-[var(--accent-soft)]/50" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    dir="ltr"
                    className="font-mono text-sm font-bold text-[var(--text-primary)]"
                  >
                    {lang.name}
                  </span>
                  <span className="rounded bg-[var(--surface-2)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                    {lang.level}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {track?.title}
                </p>
                <p
                  dir="ltr"
                  className="mt-1 text-right font-mono text-[11px] text-[var(--text-muted)]"
                >
                  {lang.ecosystem.slice(0, 3).join(" · ")}
                </p>
              </button>
            );
          })}
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto border-t border-[var(--border)] md:block">
          <table className="w-full border-collapse text-right text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]">
                <th className="px-4 py-3 font-semibold">اللغة</th>
                <th className="px-4 py-3 font-semibold">المجال الأساسي</th>
                <th className="px-4 py-3 font-semibold">المستوى</th>
                <th className="px-4 py-3 font-semibold">أبرز إطار / أداة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] text-[var(--text-secondary)]">
              {ALL_LANGUAGES.map((lang) => {
                const track = TRACKS.find((t) => t.id === lang.track);
                return (
                  <tr
                    key={lang.id}
                    onClick={() => handleSelectLanguage(lang, true)}
                    className={`cursor-pointer transition-colors duration-100 hover:bg-[var(--surface-hover)]/60 ${
                      selectedLangId === lang.id ? "bg-[var(--accent-soft)]/50" : ""
                    }`}
                  >
                    <td
                      dir="ltr"
                      className="px-4 py-3 text-right font-mono font-bold text-[var(--text-primary)]"
                    >
                      {lang.name}
                    </td>
                    <td className="px-4 py-3">{track?.title}</td>
                    <td className="px-4 py-3">{lang.level}</td>
                    <td dir="ltr" className="px-4 py-3 text-right font-mono text-xs">
                      {lang.ecosystem.slice(0, 2).join(" · ")}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
