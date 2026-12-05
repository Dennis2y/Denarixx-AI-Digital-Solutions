import { FadeIn } from "@/components/layout/FadeIn";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { useLanguage } from "@/hooks/use-language";

export default function Insights() {
  const { t } = useLanguage();

  const posts = [
    {
      titleKey: "blog.card1.title",
      descKey: "blog.card1.desc",
      tagKey: "blog.card1.tag",
      bodyKey: "blog.card1.body",
      href: "/#about",
      linkKey: "nav.about",
    },
    {
      titleKey: "blog.card2.title",
      descKey: "blog.card2.desc",
      tagKey: "blog.card2.tag",
      bodyKey: "blog.card2.body",
      href: "/future#use-cases",
      linkKey: "usecases.badge",
    },
    {
      titleKey: "blog.card3.title",
      descKey: "blog.card3.desc",
      tagKey: "blog.card3.tag",
      bodyKey: "blog.card3.body",
      href: "/future#process",
      linkKey: "process.badge",
    },
  ];

  return (
    <SiteLayout title="nav.insights">
      <section id="blog" className="pt-32 sm:pt-40 pb-14 md:pb-32 relative">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 md:mb-16">
            <FadeIn>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-5 text-gradient-cyan break-words">
                {t("nav.insights")}
              </h1>
              <p className="text-base sm:text-lg text-white">
                {t("blog.subtitle")}
              </p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {posts.map((post, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <article className="h-full p-6 sm:p-8 rounded-2xl bg-card border border-border/50 min-w-0">
                  <div className="inline-block text-xs font-semibold tracking-normal px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary mb-4">
                    {t(post.tagKey)}
                  </div>
                  <h2 className="text-xl font-semibold mb-3 text-white break-words">{t(post.titleKey)}</h2>
                  <p className="text-white leading-relaxed break-words mb-4">{t(post.descKey)}</p>
                  <p className="text-white leading-relaxed break-words mb-5">{t(post.bodyKey)}</p>
                  <a href={post.href} className="text-primary underline underline-offset-4">{t(post.linkKey)}</a>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
