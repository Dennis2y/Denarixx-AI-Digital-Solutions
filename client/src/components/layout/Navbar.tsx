import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { PremiumLink } from "@/components/ui/premium-button";
import { LanguageSelector } from "@/components/ui/language-selector";
import { useLanguage } from "@/hooks/use-language";
const logoUrl = "/media/denarixx-official-emblem.webp";
import { BrandLogo } from "@/components/layout/BrandLogo";

import { SITE_NAVIGATION } from "./site-navigation";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (scrolled / total) * 100 : 0);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentPath = window.location.pathname;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        isScrolled
          ? "bg-background/80 backdrop-blur-xl border-border/50 shadow-lg py-3"
          : "bg-transparent border-transparent py-5"
      }`}
    >
      <div
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-primary via-cyan-400 to-primary transition-all duration-100 ease-linear"
        style={{ width: `${progress}%` }}
        data-testid="progress-scroll"
      />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="flex items-center justify-between">

          <div
            className="flex items-center cursor-pointer group"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            data-testid="link-logo"
          >
            <img
              src={logoUrl}
              alt="DENARIXX Technology"
              className="h-8 md:h-10 object-contain transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        <div className="flex items-center justify-between gap-2">
          
          <a
            className="flex items-center shrink-0 group"
            href="/"
            data-testid="link-logo"
          >
            <BrandLogo className="transition-transform duration-500 group-hover:scale-105" />
          </a>

          <nav className="hidden xl:flex items-center gap-5" aria-label={t("nav.menu")}>
            {SITE_NAVIGATION.slice(0, -1).map((link) => (
              <a
                key={link.key}
                href={link.href}
                aria-current={currentPath === link.href ? "page" : undefined}
                data-testid={`link-nav-${link.key.split(".")[1]}`}
                className="text-sm font-medium text-white hover:text-primary transition-colors tracking-wide relative group"
              >
                {t(link.key)}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          <div className="hidden xl:flex items-center gap-3">
            <LanguageSelector />
            <PremiumLink href="/contact" size="sm" data-testid="button-nav-cta">
              {t("nav.cta")}
            </PremiumLink>
          </div>

          <div className="flex xl:hidden items-center gap-2">
            <LanguageSelector />
            <button
              className="text-white p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
              aria-label={t("nav.menu")}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <nav id="mobile-navigation" aria-label={t("nav.menu")} className={`
        xl:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border/50
        transition-all duration-300 ease-in-out overflow-hidden
        ${mobileMenuOpen ? "visible max-h-[75dvh] !overflow-y-auto opacity-100" : "invisible max-h-0 opacity-0"}
      `}>
        <div className="flex flex-col px-4 py-6 gap-6">
          {SITE_NAVIGATION.slice(0, -1).map((link) => (
            <a
              key={link.key}
              href={link.href}
              aria-current={currentPath === link.href ? "page" : undefined}
              onClick={() => setMobileMenuOpen(false)}
              className="text-left text-lg font-medium text-white hover:text-primary transition-colors"
            >
              {t(link.key)}
            </a>
          ))}
          <PremiumLink href="/contact" onClick={() => setMobileMenuOpen(false)} className="w-full mt-2">
            {t("nav.cta")}
          </PremiumLink>
        </div>
      </nav>
    </header>
  );
}
