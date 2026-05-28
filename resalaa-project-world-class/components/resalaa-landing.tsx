"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import {
  ArrowUpLeft,
  BookOpenCheck,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Facebook,
  Globe2,
  HeartHandshake,
  MessageCircle,
  Moon,
  Sparkles,
  Sun,
  UsersRound,
  type LucideIcon
} from "lucide-react";
import { cn } from "@/lib/utils";

const FORM_LINK =
  "https://docs.google.com/forms/d/e/1FAIpQLScfJ22oah9RIVzKE4KVuNnpC-5qYJodRvrcqXUUWLCLkdmuHQ/viewform?usp=dialog";
const WHATSAPP_LINK = "https://wa.me/201064538334";
const FACEBOOK_LINK = "https://www.facebook.com/profile.php?id=100093589384827";
const LOGO_SRC = "/assets/resalaa-new-logo.jpg";
const HERO_IMAGE_SRC = "/generated/resalaa-hero-fast.avif";
const TEAMWORK_IMAGE_SRC = "/generated/resalaa-teamwork-fast.avif";
const ACTIVITY_IMAGE_SRC = "/generated/resalaa-activity-fast.avif";

type Locale = "ar" | "en";
type Theme = "light" | "dark";

type Copy = {
  dir: "rtl" | "ltr";
  brand: string;
  subBrand: string;
  nav: Array<{ label: string; href: string }>;
  languageLabel: string;
  themeLabel: string;
  join: string;
  contact: string;
  heroKicker: string;
  heroTitle: string;
  heroText: string;
  heroNote: string;
  storyEyebrow: string;
  storyTitle: string;
  storyText: string;
  impactEyebrow: string;
  impactTitle: string;
  impactText: string;
  committeesEyebrow: string;
  committeesTitle: string;
  committeesText: string;
  galleryEyebrow: string;
  galleryTitle: string;
  galleryText: string;
  finalEyebrow: string;
  finalTitle: string;
  finalText: string;
  footerText: string;
};

type Feature = {
  icon: LucideIcon;
  title: string;
  text: string;
};

type Committee = {
  icon: LucideIcon;
  title: string;
  eyebrow: string;
  text: string;
  points: string[];
  className: string;
};

type GalleryItem = {
  title: string;
  text: string;
  image: string;
  position: string;
};

const copy: Record<Locale, Copy> = {
  ar: {
    dir: "rtl",
    brand: "دروس تقوية مصر الجديدة",
    subBrand: "جمعية رسالة للأعمال الخيرية",
    nav: [
      { label: "الرئيسية", href: "#home" },
      { label: "القصة", href: "#story" },
      { label: "الأثر", href: "#impact" },
      { label: "اللجان", href: "#committees" },
      { label: "الصور", href: "#gallery" }
    ],
    languageLabel: "تغيير اللغة",
    themeLabel: "تغيير الثيم",
    join: "انضم الآن",
    contact: "تواصل مباشر",
    heroKicker: "Resala Heliopolis Impact Experience",
    heroTitle: "تجربة تطوعية بتتحرك بقلب ونظام",
    heroText:
      "وسط فريق رسالة، هتتعلم وتساعد وتشارك في تجربة تعليمية منظمة فيها مسؤولية، ناس قريبة، وأثر حقيقي في حياة الطلاب.",
    heroNote: "كل مجهود هنا بيقرب طالب من فرصة أفضل ودعم أهدأ.",
    storyEyebrow: "الفكرة",
    storyTitle: "مشروع تعليمي بروح إنسانية وتنظيم واضح",
    storyText:
      "هدفنا إن كل متطوع يعيش تجربة مفيدة، يتعلم منها، ويشارك في أثر حقيقي من غير تعقيد أو عشوائية. كل تفصيلة معمولة علشان الطالب يحس بالدعم والمتطوع يحس بقيمة دوره.",
    impactEyebrow: "الأثر",
    impactTitle: "أرقام هادئة، وراها مجهود كبير",
    impactText:
      "الأثر الحقيقي مش في الرقم بس؛ هو في حصة اتشرحت، طالب اتشجع، وفريق اختار يكمّل اليوم بإحساس ومسؤولية.",
    committeesEyebrow: "اللجان",
    committeesTitle: "كل لجنة لها دور واضح في تجربة واحدة متكاملة",
    committeesText:
      "النظام هنا مش شكلي. كل لجنة بتشتغل في اتجاه محدد، وكل اتجاه بيخدم تجربة تعليمية محترمة ومريحة للطلاب والمتطوعين.",
    galleryEyebrow: "روح المكان",
    galleryTitle: "صور دافئة، واقعية، ومترتبة بنفس الهوية",
    galleryText:
      "المعرض معمول ليحافظ على روح التجربة: تعليم، تنظيم، تعاون، ولحظات بسيطة فيها صدق وحركة.",
    finalEyebrow: "ابدأ بخطوة",
    finalTitle: "لو عايز تشارك في حاجة لها أثر، الباب مفتوح.",
    finalText:
      "التطوع هنا مش مجرد مهمة. هو تجربة فيها تعلم، مسؤولية، وناس بتكمل بعض علشان كل طالب يلاقي فرصة ودعم.",
    footerText: "نشاط دروس تقوية مصر الجديدة التابع لجمعية رسالة للأعمال الخيرية."
  },
  en: {
    dir: "ltr",
    brand: "Resala Heliopolis Classes",
    subBrand: "Resala Charity Organization",
    nav: [
      { label: "Home", href: "#home" },
      { label: "Story", href: "#story" },
      { label: "Impact", href: "#impact" },
      { label: "Committees", href: "#committees" },
      { label: "Gallery", href: "#gallery" }
    ],
    languageLabel: "Change language",
    themeLabel: "Change theme",
    join: "Join Now",
    contact: "Direct Contact",
    heroKicker: "Resala Heliopolis Impact Experience",
    heroTitle: "A volunteer experience led by heart and structure",
    heroText:
      "With Resala, you learn, support, and join an organized educational experience built around responsibility, warm teamwork, and real student impact.",
    heroNote: "Every effort here brings a student closer to better support and a calmer chance.",
    storyEyebrow: "The Idea",
    storyTitle: "A human educational project with a clear system",
    storyText:
      "We want every volunteer to live a useful experience, learn from it, and take part in real impact without confusion or randomness.",
    impactEyebrow: "Impact",
    impactTitle: "Quiet numbers backed by serious effort",
    impactText:
      "Impact is not only a number. It is a delivered lesson, a supported student, and a team that chooses to show up with care and responsibility.",
    committeesEyebrow: "Committees",
    committeesTitle: "Every committee has a clear role in one complete experience",
    committeesText:
      "The structure is intentional. Each committee moves in a clear direction, and every direction serves a respectful educational experience.",
    galleryEyebrow: "Atmosphere",
    galleryTitle: "Warm, realistic visuals with one cohesive identity",
    galleryText:
      "The gallery keeps the soul of the experience: learning, organization, teamwork, and simple moments that feel honest.",
    finalEyebrow: "Start Here",
    finalTitle: "If you want to take part in meaningful impact, the door is open.",
    finalText:
      "Volunteering here is not just a task. It is learning, responsibility, and a team that completes each other so students find support.",
    footerText: "Heliopolis educational classes activity by Resala Charity Organization."
  }
};

const features: Record<Locale, Feature[]> = {
  ar: [
    {
      icon: HeartHandshake,
      title: "روح قريبة",
      text: "تجربة فيها ناس بتسمع، تساعد، وتتعامل مع الطالب والمتطوع باحترام وهدوء."
    },
    {
      icon: BookOpenCheck,
      title: "تعليم مؤثر",
      text: "مش بس شرح؛ إحنا بنحاول نخلي الطالب يحس إن فيه حد واقف جنبه وبيشجعه."
    },
    {
      icon: ClipboardCheck,
      title: "نظام واضح",
      text: "كل يوم له ترتيب، وكل لجنة لها دور، علشان التجربة تفضل مريحة وسهلة."
    }
  ],
  en: [
    {
      icon: HeartHandshake,
      title: "Human warmth",
      text: "A place where people listen, support, and treat students and volunteers with respect."
    },
    {
      icon: BookOpenCheck,
      title: "Meaningful learning",
      text: "Not only teaching; we help students feel that someone is standing beside them."
    },
    {
      icon: ClipboardCheck,
      title: "Clear structure",
      text: "Every day has a flow, and every committee has a role, keeping the experience smooth."
    }
  ]
};

const stats: Record<Locale, Array<{ value: string; label: string }>> = {
  ar: [
    { value: "+5000", label: "طالب استفاد" },
    { value: "+120", label: "متطوع مشارك" },
    { value: "+15", label: "جامعة ومدرسة" },
    { value: "+10", label: "سنوات عطاء" }
  ],
  en: [
    { value: "+5000", label: "Supported students" },
    { value: "+120", label: "Active volunteers" },
    { value: "+15", label: "Schools and universities" },
    { value: "+10", label: "Years of giving" }
  ]
};

const committees: Record<Locale, Committee[]> = {
  ar: [
    {
      icon: Camera,
      title: "لجنة السوشيال ميديا",
      eyebrow: "الذاكرة والهوية",
      text: "نوثق اللحظات الحقيقية ونصنع محتوى يليق بروح كل فعالية.",
      points: ["تصوير ومونتاج للحظات المؤثرة.", "تصميم وكتابة تعبر عن هوية الحدث."],
      className: "lg:col-span-7"
    },
    {
      icon: ClipboardCheck,
      title: "لجنة التنظيم",
      eyebrow: "هدوء التفاصيل",
      text: "تجهيز القاعات، استقبال الطلاب والمدرسين، ومتابعة الحضور لضمان يوم سلس.",
      points: ["فريق ميداني لإدارة المكان.", "فريق متابعة للتنسيق والرد."],
      className: "lg:col-span-5"
    },
    {
      icon: Sparkles,
      title: "اللجنة الترفيهية والسلوكية",
      eyebrow: "طاقة وراحة",
      text: "نخلق مساحة آمنة ونضيف أنشطة خفيفة تساعد الطلاب والمتطوعين يكملوا بحماس.",
      points: ["دعم سلوكي ونفسي محترم.", "مسابقات وفعاليات وتجديد طاقة."],
      className: "lg:col-span-5"
    },
    {
      icon: UsersRound,
      title: "لجنة الموارد البشرية HR",
      eyebrow: "فريق أقوى",
      text: "اختيار المتطوعين بعناية، توضيح الأدوار، ودعم احتياجات الفعاليات.",
      points: ["توجيه واضح لكل متطوع.", "دعم لوجستي وأنشطة للفريق."],
      className: "lg:col-span-7"
    }
  ],
  en: [
    {
      icon: Camera,
      title: "Social Media Committee",
      eyebrow: "Memory and identity",
      text: "We document real moments and create content that respects the spirit of every event.",
      points: ["Photo and video for meaningful moments.", "Design and writing for event identity."],
      className: "lg:col-span-7"
    },
    {
      icon: ClipboardCheck,
      title: "Organization Committee",
      eyebrow: "Calm details",
      text: "Room setup, student and teacher reception, attendance follow-up, and a smooth day flow.",
      points: ["Field team for space management.", "Online team for coordination."],
      className: "lg:col-span-5"
    },
    {
      icon: Sparkles,
      title: "Behavioral and Activities Committee",
      eyebrow: "Energy and comfort",
      text: "We create a safe space and light activities that help students and volunteers continue.",
      points: ["Respectful behavioral support.", "Events, contests, and renewed energy."],
      className: "lg:col-span-5"
    },
    {
      icon: UsersRound,
      title: "Human Resources Committee",
      eyebrow: "Stronger teams",
      text: "We select volunteers carefully, clarify roles, and support event needs.",
      points: ["Clear guidance for each volunteer.", "Logistics and team activities."],
      className: "lg:col-span-7"
    }
  ]
};

const gallery: Record<Locale, GalleryItem[]> = {
  ar: [
    { title: "شرح قريب", text: "لحظة تعليم هادئة بتدي الطالب ثقة.", image: HERO_IMAGE_SRC, position: "40% center" },
    { title: "فريق واحد", text: "ناس بتكمل بعض علشان اليوم يطلع مضبوط.", image: TEAMWORK_IMAGE_SRC, position: "52% center" },
    { title: "تنظيم وراحة", text: "تفاصيل بسيطة بتخلي المكان أهدأ.", image: ACTIVITY_IMAGE_SRC, position: "54% center" },
    { title: "أثر واضح", text: "كل مجهود صغير بيجمع صورة أكبر.", image: HERO_IMAGE_SRC, position: "24% center" },
    { title: "روح طيبة", text: "تجربة فيها تعليم ومسؤولية وانتماء.", image: TEAMWORK_IMAGE_SRC, position: "68% center" }
  ],
  en: [
    { title: "Close teaching", text: "A calm learning moment that builds confidence.", image: HERO_IMAGE_SRC, position: "40% center" },
    { title: "One team", text: "People completing each other for a smoother day.", image: TEAMWORK_IMAGE_SRC, position: "52% center" },
    { title: "Organized comfort", text: "Simple details that make the space calmer.", image: ACTIVITY_IMAGE_SRC, position: "54% center" },
    { title: "Visible impact", text: "Small efforts building a bigger picture.", image: HERO_IMAGE_SRC, position: "24% center" },
    { title: "Good spirit", text: "Learning, responsibility, and belonging.", image: TEAMWORK_IMAGE_SRC, position: "68% center" }
  ]
};

export function ResalaaLanding() {
  const [locale, setLocale] = useState<Locale>("ar");
  const [theme, setTheme] = useState<Theme>("light");
  const t = copy[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = t.dir;
    document.documentElement.dataset.theme = theme;
  }, [locale, t.dir, theme]);

  return (
    <LazyMotion features={domAnimation}>
      <main className="site-shell min-h-screen overflow-x-clip" dir={t.dir}>
        <Navbar t={t} locale={locale} theme={theme} setLocale={setLocale} setTheme={setTheme} />
        <Hero t={t} locale={locale} />
        <Story t={t} locale={locale} />
        <Impact t={t} locale={locale} />
        <Committees t={t} locale={locale} />
        <Gallery t={t} locale={locale} />
        <FinalCTA t={t} />
        <Footer t={t} locale={locale} />
        <MobileDock t={t} />
      </main>
    </LazyMotion>
  );
}

function Navbar({
  t,
  locale,
  theme,
  setLocale,
  setTheme
}: {
  t: Copy;
  locale: Locale;
  theme: Theme;
  setLocale: (locale: Locale) => void;
  setTheme: (theme: Theme) => void;
}) {
  return (
    <header className="site-nav">
      <nav className="nav-shell" aria-label="Primary navigation">
        <a href="#home" className="brand-link focus-ring">
          <BrandLogo priority className="h-12 w-12" />
          <span className="brand-copy">
            <strong>{t.brand}</strong>
            <span>{t.subBrand}</span>
          </span>
        </a>

        <div className="desktop-links">
          {t.nav.map((item) => (
            <a key={item.href} href={item.href} className="nav-link focus-ring">
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="round-control focus-ring"
            aria-label={t.languageLabel}
            onClick={() => setLocale(locale === "ar" ? "en" : "ar")}
          >
            <Globe2 className="h-4 w-4" />
            <span>{locale === "ar" ? "EN" : "AR"}</span>
          </button>
          <button
            type="button"
            className="round-control icon-only focus-ring"
            aria-label={t.themeLabel}
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          <JoinButton className="desktop-join" label={t.join} />
        </div>
      </nav>
    </header>
  );
}

function Hero({ t, locale }: { t: Copy; locale: Locale }) {
  return (
    <section id="home" className="hero-section">
      <div className="hero-grid">
        <Reveal className="hero-copy">
          <span className="eyebrow-pill">
            <Sparkles className="h-4 w-4" />
            {t.heroKicker}
          </span>
          <h1 className="hero-title">{t.heroTitle}</h1>
          <p className="hero-lead">{t.heroText}</p>
          <div className="hero-actions">
            <JoinButton label={t.join} />
            <SoftButton href={WHATSAPP_LINK} label={t.contact} icon={MessageCircle} />
          </div>
          <div className="hero-note">
            <span>RESALA</span>
            <p>{t.heroNote}</p>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="hero-visual">
          <div className="image-orbit main-image-card">
            <Image
              src={HERO_IMAGE_SRC}
              alt={locale === "ar" ? "متطوعون يساعدون الطلاب في دروس التقوية" : "Volunteers supporting students"}
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 768px) 92vw, 44vw"
              className="tone-image object-cover"
            />
            <ImageOverlay />
          </div>
          <div className="mini-image-card mini-one">
            <Image
              src={TEAMWORK_IMAGE_SRC}
              alt={locale === "ar" ? "فريق متعاون داخل نشاط رسالة" : "Team collaboration inside Resala"}
              fill
              sizes="(max-width: 768px) 42vw, 18vw"
              className="tone-image object-cover"
            />
            <ImageOverlay />
          </div>
          <div className="mini-image-card mini-two">
            <Image
              src={ACTIVITY_IMAGE_SRC}
              alt={locale === "ar" ? "أنشطة وتنظيم داخل دروس التقوية" : "Activities and organization"}
              fill
              sizes="(max-width: 768px) 38vw, 16vw"
              className="tone-image object-cover"
            />
            <ImageOverlay />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Story({ t, locale }: { t: Copy; locale: Locale }) {
  return (
    <section id="story" className="section-pad">
      <div className="section-grid">
        <SectionHeading eyebrow={t.storyEyebrow} title={t.storyTitle} text={t.storyText} />
        <div className="feature-grid">
          {features[locale].map((feature, index) => (
            <Reveal key={feature.title} delay={index * 0.06}>
              <article className="premium-card">
                <IconTile icon={feature.icon} />
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Impact({ t, locale }: { t: Copy; locale: Locale }) {
  return (
    <section id="impact" className="section-pad impact-section">
      <div className="impact-grid">
        <SectionHeading eyebrow={t.impactEyebrow} title={t.impactTitle} text={t.impactText} />
        <div className="stats-grid">
          {stats[locale].map((item, index) => (
            <Reveal key={item.label} delay={index * 0.05}>
              <article className="stat-card">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Committees({ t, locale }: { t: Copy; locale: Locale }) {
  return (
    <section id="committees" className="section-pad">
      <div className="section-grid">
        <SectionHeading eyebrow={t.committeesEyebrow} title={t.committeesTitle} text={t.committeesText} />
        <div className="bento-grid">
          {committees[locale].map((committee, index) => (
            <Reveal key={committee.title} delay={index * 0.06} className={committee.className}>
              <article className="committee-card">
                <div>
                  <IconTile icon={committee.icon} />
                  <span className="card-eyebrow">{committee.eyebrow}</span>
                  <h3>{committee.title}</h3>
                  <p>{committee.text}</p>
                </div>
                <ul>
                  {committee.points.map((point) => (
                    <li key={point}>
                      <CheckCircle2 className="h-4 w-4" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery({ t, locale }: { t: Copy; locale: Locale }) {
  const items = [...gallery[locale], ...gallery[locale]];

  return (
    <section id="gallery" className="section-pad gallery-section">
      <div className="section-grid">
        <SectionHeading eyebrow={t.galleryEyebrow} title={t.galleryTitle} text={t.galleryText} />
      </div>
      <div className="marquee" aria-label={t.galleryTitle}>
        <div className="marquee-track">
          {items.map((item, index) => (
            <article key={`${item.title}-${index}`} className="gallery-card" aria-hidden={index >= gallery[locale].length}>
              <Image
                src={item.image}
                alt={item.title}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 78vw, 360px"
                className="tone-image object-cover"
                style={{ objectPosition: item.position }}
              />
              <ImageOverlay />
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA({ t }: { t: Copy }) {
  return (
    <section id="contact" className="section-pad final-section">
      <Reveal>
        <div className="final-panel">
          <span className="section-eyebrow">{t.finalEyebrow}</span>
          <h2>{t.finalTitle}</h2>
          <p>{t.finalText}</p>
          <div className="final-actions">
            <JoinButton label={t.join} />
            <SoftButton href={WHATSAPP_LINK} label={t.contact} icon={MessageCircle} />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Footer({ t, locale }: { t: Copy; locale: Locale }) {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <BrandLogo className="h-14 w-14" />
        <div>
          <strong>{t.brand}</strong>
          <p>{t.footerText}</p>
        </div>
      </div>
      <div className="footer-social">
        <a href={FACEBOOK_LINK} target="_blank" rel="noreferrer" aria-label="Facebook" className="round-control icon-only focus-ring">
          <Facebook className="h-4 w-4" />
        </a>
        <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" aria-label={t.contact} className="round-control icon-only focus-ring">
          <MessageCircle className="h-4 w-4" />
        </a>
      </div>
      <p className="footer-rights">
        {locale === "ar"
          ? "© 2026 جميع الحقوق محفوظة لنشاط دروس تقوية مصر الجديدة"
          : "© 2026 All rights reserved for Resala Heliopolis Classes"}
      </p>
    </footer>
  );
}

function MobileDock({ t }: { t: Copy }) {
  return (
    <div className="mobile-dock" aria-label="Quick actions">
      <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="dock-link focus-ring">
        <MessageCircle className="h-4 w-4" />
        {t.contact}
      </a>
      <JoinButton label={t.join} className="dock-join" />
    </div>
  );
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <Reveal className="section-heading">
      <span className="section-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{text}</p>
    </Reveal>
  );
}

function Reveal({
  children,
  className,
  delay = 0
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <m.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}

function JoinButton({ label, className }: { label: string; className?: string }) {
  return (
    <a href={FORM_LINK} target="_blank" rel="noreferrer" className={cn("premium-join focus-ring", className)}>
      <span className="join-orb">
        <ArrowUpLeft className="h-4 w-4" />
      </span>
      <span className="join-text">{label}</span>
      <span className="join-spark" aria-hidden="true" />
    </a>
  );
}

function SoftButton({ href, label, icon: Icon }: { href: string; label: string; icon: LucideIcon }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="soft-button focus-ring">
      <Icon className="h-5 w-5" />
      <span>{label}</span>
    </a>
  );
}

function IconTile({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="icon-tile">
      <Icon className="h-5 w-5" />
    </span>
  );
}

function BrandLogo({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <span className={cn("brand-logo", className)}>
      <Image
        src={LOGO_SRC}
        alt="شعار نشاط دروس التقوية - جمعية رسالة للأعمال الخيرية فرع مصر الجديدة"
        fill
        priority={priority}
        sizes="72px"
        className="object-contain p-1"
      />
    </span>
  );
}

function ImageOverlay() {
  return <span className="image-overlay" aria-hidden="true" />;
}
