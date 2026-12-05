import { motion } from "framer-motion";
import { ArrowRight, BarChart3, BrainCircuit, Building2, Code2, Crown, Lightbulb, MonitorSmartphone, Palette, Rocket, Search, Server, Shield, Sparkles, Target, User } from "lucide-react";
import { PremiumLink } from "@/components/ui/premium-button";
import { FadeIn } from "@/components/layout/FadeIn";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { useLanguage } from "@/hooks/use-language";

function WhoWeWorkWithSection() {
  const { t } = useLanguage();
  const audiences = [
    { icon: Rocket, titleKey: "clients.startups", descKey: "clients.startups.desc", accent: true },
    { icon: Building2, titleKey: "clients.smb", descKey: "clients.smb.desc", accent: false },
    { icon: Crown, titleKey: "clients.premium", descKey: "clients.premium.desc", accent: true },
    { icon: User, titleKey: "clients.founders", descKey: "clients.founders.desc", accent: false },
    { icon: MonitorSmartphone, titleKey: "clients.digital", descKey: "clients.digital.desc", accent: true },
  ];

  return (
    <section id="who-we-work-with" className="py-10 sm:py-16 md:py-36 bg-secondary/20 border-y border-border/30 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 md:mb-20">
          <FadeIn>
            <div className="inline-block px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-semibold mb-4 tracking-normal">{t("clients.badge")}</div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-5 md:mb-6 leading-[1.15] break-words">{t("clients.heading1")} <span className="text-gradient-gold">{t("clients.heading2")}</span></h2>
            <p className="text-base sm:text-lg text-white">{t("clients.subtitle")}</p>
          </FadeIn>
        </div>
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none pb-3 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
          {audiences.map((aud, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <div data-testid={`card-audience-${i}`} className={`group h-full p-5 sm:p-8 rounded-2xl bg-card border border-border/50 transition-all duration-300 hover:-translate-y-2 ${aud.accent ? "hover-glow-cyan" : "hover-glow"} min-w-[82vw] sm:min-w-[65vw] md:min-w-0 snap-center`}>
                <div className={`p-3 rounded-xl mb-6 w-fit ${aud.accent ? "bg-cyan-500/10" : "bg-amber-500/10"}`}>
                  <aud.icon size={26} className={aud.accent ? "text-cyan-400" : "text-amber-400"} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3 break-words">{t(aud.titleKey)}</h3>
                <p className="text-sm text-white leading-relaxed break-words">{t(aud.descKey)}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUsSection() {
  const { t } = useLanguage();
  const highlights = [
    { icon: BrainCircuit, textKey: "whyus.h1", color: "text-cyan-400" },
    { icon: Palette, textKey: "whyus.h2", color: "text-amber-400" },
    { icon: Server, textKey: "whyus.h3", color: "text-cyan-400" },
    { icon: Target, textKey: "whyus.h4", color: "text-amber-400" },
    { icon: Code2, textKey: "whyus.h5", color: "text-cyan-400" },
    { icon: Shield, textKey: "whyus.h6", color: "text-amber-400" },
  ];

  return (
    <section id="why-us" className="py-16 sm:py-20 md:py-36 relative">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
          <FadeIn>
            <div className="space-y-5 sm:space-y-6 md:space-y-8 min-w-0">
              <div>
                <div className="inline-block px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-semibold mb-4 tracking-normal">{t("whyus.badge")}</div>
                <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-5 md:mb-6 leading-[1.15] break-words">{t("whyus.heading1")} <span className="text-gradient-gold">{t("whyus.heading2")}</span></h2>
              </div>
              <p className="text-base sm:text-lg text-white leading-relaxed break-words">{t("whyus.desc")}</p>
              <div className="space-y-4">
                {highlights.map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: i * 0.08 }} viewport={{ once: true }} className="flex items-start gap-4 min-w-0">
                    <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${item.color === "text-cyan-400" ? "bg-cyan-500/10 border border-cyan-500/20" : "bg-amber-500/10 border border-amber-500/20"}`}>
                      <item.icon size={20} className={`${item.color} flex-shrink-0`} />
                    </div>
                    <p className="text-white font-medium break-words">{t(item.textKey)}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/15 to-cyan-500/10 rounded-3xl blur-2xl transition-all duration-500 group-hover:blur-3xl" />
              <div className="relative p-8 sm:p-10 rounded-3xl bg-card border border-border/50 space-y-8 min-w-0">
                <div className="space-y-2 min-w-0">
                  <h3 className="text-xl sm:text-2xl font-semibold text-white break-words">{t("whyus.card.heading")}</h3>
                  <p className="text-sm text-white break-words">{t("whyus.card.subtitle")}</p>
                </div>
                <div className="grid grid-cols-1 gap-6">
                  {[
                    { labelKey: "whyus.card.t1", descKey: "whyus.card.t1.desc", icon: Target },
                    { labelKey: "whyus.card.t2", descKey: "whyus.card.t2.desc", icon: Code2 },
                    { labelKey: "whyus.card.t3", descKey: "whyus.card.t3.desc", icon: Shield },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4 items-start min-w-0">
                      <div className="p-2.5 rounded-lg bg-primary/10 border border-primary/20 flex-shrink-0">
                        <item.icon size={18} className="text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-white text-sm">{t(item.labelKey)}</p>
                        <p className="text-xs text-white mt-0.5">{t(item.descKey)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const { t } = useLanguage();
  const steps = [
    { number: "01", icon: Search, titleKey: "process.discover", descKey: "process.discover.desc", color: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/20" },
    { number: "02", icon: Lightbulb, titleKey: "process.design", descKey: "process.design.desc", color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" },
    { number: "03", icon: Code2, titleKey: "process.build", descKey: "process.build.desc", color: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/20" },
    { number: "04", icon: Rocket, titleKey: "process.launch", descKey: "process.launch.desc", color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" },
    { number: "05", icon: BarChart3, titleKey: "process.scale", descKey: "process.scale.desc", color: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/20" },
  ];

  return (
    <section id="process" className="py-10 sm:py-16 md:py-36 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 md:mb-20">
          <FadeIn>
            <div className="inline-block px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 text-xs font-semibold mb-4 tracking-normal">{t("process.badge")}</div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-5 md:mb-6 leading-[1.15] break-words">{t("process.heading1")} <span className="text-gradient-cyan">{t("process.heading2")}</span></h2>
            <p className="text-base sm:text-lg text-white">{t("process.subtitle")}</p>
          </FadeIn>
        </div>
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-8 relative overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none pb-3 md:pb-0">
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-cyan-500/20 via-amber-500/20 to-cyan-500/20" />
          {steps.map((step, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div data-testid={`card-process-${i}`} className="relative flex flex-col items-start group min-w-[72vw] sm:min-w-[55vw] md:min-w-0 snap-center p-5 md:p-0 rounded-2xl md:rounded-none border border-border/40 md:border-0 bg-card/40 md:bg-transparent">
                <div className={`relative z-10 w-20 h-20 rounded-2xl ${step.bg} border ${step.border} flex flex-col items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <step.icon size={28} className={step.color} />
                  <span className={`text-xs font-bold ${step.color} mt-1 opacity-60`}>{step.number}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-3 break-words">{t(step.titleKey)}</h3>
                <p className="text-sm text-white leading-relaxed break-words">{t(step.descKey)}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function UseCasesSection() {
  const { t } = useLanguage();
  const cases = [
    {
      titleKey: "usecases.card1.title",
      descKey: "usecases.card1.desc",
    },
    {
      titleKey: "usecases.card2.title",
      descKey: "usecases.card2.desc",
    },
    {
      titleKey: "usecases.card3.title",
      descKey: "usecases.card3.desc",
    },
    {
      titleKey: "usecases.card4.title",
      descKey: "usecases.card4.desc",
    },
  ];

  return (
    <section id="use-cases" className="py-14 sm:py-18 md:py-32 bg-secondary/20 border-y border-border/30 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 md:mb-16">
          <FadeIn>
            <div className="inline-block px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 text-xs font-semibold mb-4 tracking-normal">
              {t("usecases.badge")}
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-5 md:mb-6 leading-[1.15] break-words">
              {t("usecases.heading")}
            </h2>
            <p className="text-base sm:text-lg text-white">
              {t("usecases.subtitle")}
            </p>
          </FadeIn>
        </div>

        <FadeIn className="mb-6">
          <article className="p-6 sm:p-8 rounded-2xl bg-card border border-primary/30">
            <h3 className="text-xl font-semibold text-white mb-3">{t("future.website.title")}</h3>
            <p className="text-white leading-relaxed mb-4">{t("future.website.description")}</p>
            <a href="/" className="text-primary underline underline-offset-4">{t("future.website.link")}</a>
          </article>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {cases.map((item, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <div className="group h-full p-8 rounded-2xl bg-card border border-border/50 hover:-translate-y-1 transition-all duration-300 min-w-0">
                <h3 className="text-xl font-semibold mb-3 text-white break-words">{t(item.titleKey)}</h3>
                <p className="text-white leading-relaxed break-words">{t(item.descKey)}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTABannerSection() {
  const { t } = useLanguage();
  return (
    <section id="start-project" className="py-12 sm:py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-cyan-500/10" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/50" />
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute bottom-00 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
      <div className="container mx-auto px-4 max-w-4xl relative z-10 text-center">
        <FadeIn>
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs sm:text-sm font-medium mb-5 sm:mb-8">
            <Sparkles size={14} />
            <span>{t("cta.badge")}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-5 md:mb-6 leading-[1.15] break-words">{t("cta.heading1")} <span className="text-gradient-gold">{t("cta.heading2")}</span></h2>
          <p className="text-base sm:text-lg text-white mb-7 sm:mb-12 max-w-2xl mx-auto leading-relaxed">{t("cta.subtitle")}</p>
          <PremiumLink size="lg" href="/contact" data-testid="button-cta-banner">
            {t("cta.button")}
            <ArrowRight size={18} className="ml-2" />
          </PremiumLink>
        </FadeIn>
      </div>
    </section>
  );
}

export default function Future() {
  const { t } = useLanguage();

  return (
    <SiteLayout title="nav.future">
      <div className="container mx-auto max-w-4xl px-4 pt-32 sm:pt-40 pb-6 sm:pb-10 text-center">
        <FadeIn>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gradient-cyan mb-5 break-words">{t("nav.future")}</h1>
          <p className="text-base sm:text-lg text-white leading-relaxed">{t("future.intro")}</p>
        </FadeIn>
      </div>
      <nav aria-label={t("nav.future")} className="mx-auto flex max-w-4xl flex-wrap justify-center gap-2 px-4 md:hidden">
        {[
          { href: "#who-we-work-with", label: "clients.badge" },
          { href: "#why-us", label: "whyus.badge" },
          { href: "#process", label: "process.badge" },
          { href: "#use-cases", label: "usecases.badge" },
          { href: "#start-project", label: "nav.cta" },
        ].map(({ href, label }) => (
          <a key={href} href={href} className="rounded-full border border-border px-3 py-2 text-sm text-white hover:text-primary">
            {t(label)}
          </a>
        ))}
      </nav>
      <WhoWeWorkWithSection />
      <WhyUsSection />
      <ProcessSection />
      <UseCasesSection />
      <CTABannerSection />
    </SiteLayout>
  );
}
