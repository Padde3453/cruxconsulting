import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, Building2, Radar, SlidersHorizontal, TrendingUp, UserCheck, Mail, Search, Sparkles } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingElements from "@/components/FloatingElements";
import SEO from "@/components/SEO";
import ServiceName from "@/components/ServiceName";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { BLOG_PATHS, ROUTE_PATHS } from "@/data/localizedRoutes";
import { X_DEFAULT_LANG, normalizeLang, type Lang } from "@/data/site";
import { buildServicePageGraph } from "@/lib/structuredData";

const reveal = (visible: boolean) =>
  `transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`;

/** Counts up to the target once scrolled into view. Final value is rendered without JS. */
const CountUp = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const [value, setValue] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setValue(0);
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 1600);
          setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);
  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
};

const TenderSearchAssistant = ({ lang }: { lang?: Lang }) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const currentLang: Lang = lang ?? normalizeLang(i18n.language);
  const pagePath = ROUTE_PATHS.tenderSearch[currentLang];
  const seoTitle = t("tenderSearch.seo.title");
  const seoDescription = t("tenderSearch.seo.description");
  const name = t("tenderSearch.title");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const hero = useScrollAnimation();
  const answer = useScrollAnimation();
  const paths = useScrollAnimation();
  const strengths = useScrollAnimation();
  const steps = useScrollAnimation();
  const refs = useScrollAnimation();
  const faq = useScrollAnimation();
  const cta = useScrollAnimation();

  const handleBooking = () => {
    navigate("/");
    setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const strengthItems = [
    { icon: UserCheck, key: "1" },
    { icon: SlidersHorizontal, key: "2" },
    { icon: TrendingUp, key: "3" },
  ];
  const stepItems = [
    { icon: Building2, key: "1" },
    { icon: Radar, key: "2" },
    { icon: Sparkles, key: "3" },
    { icon: Mail, key: "4" },
  ];
  const references = [
    { key: "sources", value: 15, suffix: "" },
    { key: "cost", value: 72, suffix: "%" },
    { key: "time", value: 95, suffix: "%" },
  ];
  const faqItems = ["1", "2", "3", "4", "5"].map((k) => ({
    question: t(`tenderSearch.faq.${k}.q`),
    answer: t(`tenderSearch.faq.${k}.a`),
  }));
  const relatedLinks = [
    { path: ROUTE_PATHS.tenderAssistant[currentLang], label: t("tenderSearch.related.fill"), description: t("tenderSearch.related.fillText") },
    { path: ROUTE_PATHS.tenderAnalysis[currentLang], label: t("tenderSearch.related.analysis"), description: t("tenderSearch.related.analysisText") },
    { path: BLOG_PATHS.tendersTheoryVsReality(currentLang), label: t("tenderSearch.related.blog"), description: t("tenderSearch.related.blogText") },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-x-hidden relative">
      <SEO
        title={seoTitle}
        description={seoDescription}
        canonicalPath={pagePath}
        lang={currentLang}
        alternates={[
          { hrefLang: "de", path: ROUTE_PATHS.tenderSearch.de },
          { hrefLang: "en", path: ROUTE_PATHS.tenderSearch.en },
          { hrefLang: "x-default", path: ROUTE_PATHS.tenderSearch[X_DEFAULT_LANG] },
        ]}
        jsonLd={[
          buildServicePageGraph({
            lang: currentLang,
            path: pagePath,
            title: seoTitle,
            description: seoDescription,
            serviceName: name,
            serviceDescription: t("tenderSearch.answer.text"),
            breadcrumbs: [
              { name: t("tenderAssistant.breadcrumbHome"), path: "/" },
              { name: t("tenderAssistant.breadcrumbServices"), path: "/services" },
              { name, path: pagePath },
            ],
          }),
        ]}
      />
      <FloatingElements />
      <Header onBooking={handleBooking} />

      <style>{`
        @keyframes tsa-scan { 0% { top: 0%; opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { top: 100%; opacity: 0; } }
        @keyframes tsa-ping { 0% { transform: scale(0.8); opacity: 0.7; } 100% { transform: scale(2.2); opacity: 0; } }
        .tsa-scan { animation: tsa-scan 3.2s ease-in-out infinite; }
        .tsa-ping { animation: tsa-ping 2.4s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) { .tsa-scan, .tsa-ping { animation: none; } }
      `}</style>

      {/* Hero */}
      <section className="pt-32 pb-8 relative">
        <div ref={hero.elementRef} className={`relative z-10 w-full px-6 ${reveal(hero.isVisible)}`}>
          <div className="text-center mb-12 max-w-4xl mx-auto">
            <div className="relative w-20 h-20 mx-auto mb-8" aria-hidden="true">
              <span className="tsa-ping absolute inset-0 rounded-full border-2 border-brand-blue/60" />
              <span className="tsa-ping absolute inset-0 rounded-full border-2 border-brand-blue/40" style={{ animationDelay: "1.2s" }} />
              <span className="relative w-20 h-20 rounded-full bg-brand-blue/15 border border-brand-blue/50 flex items-center justify-center">
                <Search className="w-9 h-9 text-brand-blue" />
              </span>
            </div>
            <h1 lang={currentLang} className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 break-words hyphens-auto bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              <ServiceName name={name} highlight={t("tenderSearch.titleHighlight")} tone="blue" />
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">{t("tenderSearch.subtitle")}</p>
            <p className="text-base md:text-lg text-gray-300 leading-relaxed max-w-3xl mx-auto mb-8">{t("tenderSearch.intro")}</p>
            <Button onClick={handleBooking} size="lg" variant="gradient" enableMouseGradient className="rounded-full px-8 py-4 text-lg inline-flex items-center gap-2">
              <span>{t("tenderSearch.cta.buttonText")}</span>
              <ArrowRight size={20} />
            </Button>
          </div>
        </div>
      </section>

      {/* Short answer (GEO) */}
      <section className="py-10 relative">
        <div ref={answer.elementRef} className={`max-w-4xl mx-auto px-6 ${reveal(answer.isVisible)}`}>
          <div className="relative overflow-hidden rounded-2xl border border-brand-blue/30 bg-gradient-to-r from-brand-blue/10 to-brand-green/5 p-8">
            <span aria-hidden="true" className="tsa-scan absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-blue to-transparent" />
            <h2 className="text-sm font-semibold uppercase tracking-widest text-brand-blue mb-3">{t("tenderSearch.answer.title")}</h2>
            <p className="text-lg md:text-xl text-gray-200 leading-relaxed">{t("tenderSearch.answer.text")}</p>
          </div>
        </div>
      </section>

      {/* Two paths */}
      <section className="py-16 relative">
        <div ref={paths.elementRef} className="max-w-7xl mx-auto px-6">
          <h2 className={`text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent ${reveal(paths.isVisible)}`}>
            {t("tenderSearch.paths.title")}
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              { k: "option1", border: "border-l-brand-blue", text: "text-brand-blue", from: "-translate-x-10" },
              { k: "option2", border: "border-l-brand-green", text: "text-brand-green", from: "translate-x-10" },
            ].map((o, i) => (
              <Card
                key={o.k}
                className={`bg-gray-800/40 border-gray-700 border-l-4 ${o.border} p-8 hover:bg-gray-800/60 transition-all duration-700 ${
                  paths.isVisible ? "opacity-100 translate-x-0" : `opacity-0 ${o.from}`
                }`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <p className={`text-sm md:text-base font-semibold uppercase tracking-wide mb-4 ${o.text}`}>{t(`tenderSearch.paths.${o.k}.label`)}</p>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{t(`tenderSearch.paths.${o.k}.title`)}</h3>
                <p className="text-gray-300 text-lg leading-relaxed">{t(`tenderSearch.paths.${o.k}.text`)}</p>
              </Card>
            ))}
          </div>
          <p className={`mt-10 text-xl md:text-2xl font-semibold text-white leading-snug ${reveal(paths.isVisible)}`} style={{ transitionDelay: "300ms" }}>
            {t("tenderSearch.paths.both")}
          </p>
          <p className="mt-4 text-sm text-gray-400">{t("tenderSearch.paths.footnote")}</p>
        </div>
      </section>

      {/* Strengths */}
      <section className="py-16 relative">
        <div ref={strengths.elementRef} className="max-w-7xl mx-auto px-6">
          <h2 className={`text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-brand-blue to-brand-green bg-clip-text text-transparent pb-2 ${reveal(strengths.isVisible)}`}>
            {t("tenderSearch.strengths.title")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {strengthItems.map(({ icon: Icon, key }, i) => (
              <Card
                key={key}
                className={`bg-gray-800/30 border-gray-700 p-8 hover:bg-gray-800/50 hover:border-brand-blue/50 ${reveal(strengths.isVisible)}`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="w-12 h-12 mb-6 rounded-xl bg-gradient-to-r from-brand-blue to-blue-600 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{t(`tenderSearch.strengths.${key}.title`)}</h3>
                <p className="text-gray-300 leading-relaxed">{t(`tenderSearch.strengths.${key}.text`)}</p>
              </Card>
            ))}
          </div>
          <p className={`mt-10 text-center text-2xl font-bold bg-gradient-to-r from-brand-blue to-brand-green bg-clip-text text-transparent ${reveal(strengths.isVisible)}`} style={{ transitionDelay: "450ms" }}>
            {t("tenderSearch.strengths.learns")}
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 relative">
        <div ref={steps.elementRef} className="max-w-6xl mx-auto px-6">
          <h2 className={`text-3xl md:text-4xl font-bold mb-12 text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent ${reveal(steps.isVisible)}`}>
            {t("tenderSearch.steps.title")}
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stepItems.map(({ icon: Icon, key }, i) => (
              <li
                key={key}
                className={`relative rounded-xl border border-gray-700 bg-gray-800/30 p-6 ${reveal(steps.isVisible)}`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-9 h-9 rounded-full bg-brand-blue/20 border border-brand-blue/50 text-brand-blue font-bold flex items-center justify-center">{key}</span>
                  <Icon className="w-6 h-6 text-brand-green" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{t(`tenderSearch.steps.${key}.title`)}</h3>
                <p className="text-gray-300 leading-relaxed">{t(`tenderSearch.steps.${key}.text`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* References */}
      <section className="py-16 relative">
        <div ref={refs.elementRef} className="max-w-7xl mx-auto px-6">
          <h2 className={`text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent ${reveal(refs.isVisible)}`}>
            {t("tenderSearch.references.title")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {references.map((r, i) => (
              <Card
                key={r.key}
                className={`dark bg-secondary text-card-foreground bg-gradient-to-br from-brand-blue/10 to-brand-green/5 border-brand-blue/30 p-8 ${reveal(refs.isVisible)}`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <p className="text-6xl font-bold bg-gradient-to-r from-brand-blue to-brand-green bg-clip-text text-transparent mb-2">
                  <CountUp target={r.value} suffix={r.suffix} />
                </p>
                <p className="text-lg font-semibold text-card-foreground mb-4">{t(`tenderSearch.references.${r.key}.label`)}</p>
                <p className="text-muted-foreground leading-relaxed">{t(`tenderSearch.references.${r.key}.text`)}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 relative">
        <div ref={faq.elementRef} className={`max-w-3xl mx-auto px-6 ${reveal(faq.isVisible)}`}>
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            {t("tenderSearch.faq.title")}
          </h2>
          <Accordion type="single" collapsible className="space-y-4">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`faq-${index}`} className="bg-gray-800/30 border border-gray-700 rounded-lg px-6 overflow-hidden">
                <AccordionTrigger className="text-left text-lg font-semibold text-white hover:no-underline py-5">{item.question}</AccordionTrigger>
                <AccordionContent className="text-gray-300 leading-relaxed text-base">{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Related */}
      <section className="py-16 relative">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            {t("tenderSearch.related.title")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedLinks.map((link) => (
              <Link key={link.path} to={link.path} className="group block bg-gray-800/30 border border-gray-700 rounded-lg p-6 hover:bg-gray-800/50 hover:border-brand-blue/50 transition-all">
                <span lang={currentLang} className="block text-lg font-semibold text-white mb-2 group-hover:text-brand-blue transition-colors hyphens-auto break-words">{link.label}</span>
                <span className="block text-sm text-gray-300 leading-relaxed">{link.description}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 relative">
        <div ref={cta.elementRef} className={`max-w-4xl mx-auto ${reveal(cta.isVisible)}`}>
          <div className="text-center bg-gradient-to-r from-gray-800/40 to-gray-700/30 backdrop-blur-sm rounded-xl border border-gray-600/30 p-8">
            <h2 className="text-2xl font-bold text-white mb-4">{t("tenderSearch.cta.title")}</h2>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">{t("tenderSearch.cta.description")}</p>
            <Button onClick={handleBooking} size="lg" variant="gradient" enableMouseGradient className="rounded-full px-8 py-4 text-lg flex items-center space-x-2 mx-auto">
              <span>{t("tenderSearch.cta.buttonText")}</span>
              <ArrowRight size={20} />
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TenderSearchAssistant;
