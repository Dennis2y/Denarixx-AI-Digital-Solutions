import { useLanguage } from "@/hooks/use-language";

/** Official NVIDIA Inception membership artwork, displayed unchanged. */
const INCEPTION_URL = "https://www.nvidia.com/en-us/startups/";
const BADGE_SRC = "/assets/nvidia-inception-program-badge-rgb-for-screen.svg";

/** Independent membership statement; not a claim of endorsement or sponsorship. */
export function TechnologyEcosystem() {
  const { t } = useLanguage();
  return (
    <section id="technology-ecosystem" aria-labelledby="technology-ecosystem-title" className="relative isolate overflow-hidden border-y border-border/30 bg-secondary/20 py-14 sm:py-20 lg:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-8 rounded-3xl border border-primary/20 bg-card/60 p-6 sm:p-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16 lg:p-14">
          <div className="min-w-0">
            <p className="mb-4 text-xs font-semibold tracking-[0.16em] text-primary uppercase">{t("nvidia.eyebrow")}</p>
            <h2 id="technology-ecosystem-title" className="mb-5 max-w-2xl text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
              {t("nvidia.title")}
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              {t("nvidia.description")}
            </p>
          </div>
          <a
            href={INCEPTION_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("nvidia.learn")}
            className="mx-auto block w-full max-w-[360px] rounded-xl bg-white p-3 sm:p-5 outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <img src={BADGE_SRC} alt={t("nvidia.badgeAlt")} width="500" height="216" loading="lazy" decoding="async" className="block h-auto w-full object-contain" />
          </a>
        </div>
      </div>
    </section>
  );
}

/** The badge is deliberately separate from DENARIXX's logo and has its own clear space. */
export function InceptionFooterMembership() {
  const { t } = useLanguage();
  return (
    <div className="mb-7 flex flex-col gap-3 border-b border-border/30 pb-7 sm:flex-row sm:items-center sm:gap-8">
      <p className="text-xs font-medium text-white/75">{t("nvidia.footer")}</p>
      <a
        href={INCEPTION_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("nvidia.footerLink")}
        className="block w-[200px] max-w-full rounded-lg bg-white p-2 outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <img src={BADGE_SRC} alt={t("nvidia.badgeAlt")} width="500" height="216" loading="lazy" decoding="async" className="block h-auto w-full object-contain" />
      </a>
    </div>
  );
}
