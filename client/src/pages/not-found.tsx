import { ArrowLeft } from "lucide-react";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PremiumLink } from "@/components/ui/premium-button";
import { useLanguage } from "@/hooks/use-language";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <SiteLayout>
      <section className="min-h-[65vh] flex items-center justify-center px-4 pt-28 pb-16">
        <div className="max-w-xl text-center">
          <p className="text-gradient-gold text-5xl sm:text-7xl font-bold mb-4">404</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">{t("error.notFound.title")}</h1>
          <p className="text-base sm:text-lg text-white mb-8">{t("error.notFound.description")}</p>
          <PremiumLink href="/" size="lg">
            <ArrowLeft className="rtl:rotate-180 mr-2" size={18} />
            {t("legal.back")}
          </PremiumLink>
        </div>
      </section>
    </SiteLayout>
  );
}
