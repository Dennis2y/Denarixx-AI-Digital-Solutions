import { motion } from "framer-motion";
import { useState, useEffect, type ReactNode } from "react";
import { ArrowUp, ChevronRight, Download, Github, Instagram, Linkedin, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Chatbot } from "@/components/ui/chatbot";
import { useLanguage } from "@/hooks/use-language";
import logoUrl from "@assets/Denarixx_1772975867904.png";

function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      initial={false}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 20, pointerEvents: visible ? "auto" : "none" }}
      transition={{ duration: 0.3 }}
      data-testid="button-scroll-to-top"
      aria-label="Scroll to top"
      className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full bg-primary/90 text-primary-foreground flex items-center justify-center shadow-[0_0_20px_rgba(191,149,63,0.4)] hover:bg-primary hover:shadow-[0_0_30px_rgba(191,149,63,0.6)] transition-all duration-300 hover:-translate-y-1"
    >
      <ArrowUp size={20} />
    </motion.button>
  );
}

function FooterInstallButton() {
  const { t } = useLanguage();
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [showIosHint, setShowIosHint] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(display-mode: standalone)").matches || (window.navigator as any).standalone) {
      setIsInstalled(true);
      return;
    }

    const ua = window.navigator.userAgent;
    const iosDevice = /iPad|iPhone|iPod/.test(ua) && !(window as any).MSStream;
    setIsIos(iosDevice);

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (isIos) {
      setShowIosHint(!showIosHint);
      return;
    }
    if (!deferredPrompt) {
      setShowIosHint(!showIosHint);
      return;
    }
    deferredPrompt.prompt();
    const result = await deferredPrompt.userChoice;
    if (result.outcome === "accepted") {
      setIsInstalled(true);
    }
    setDeferredPrompt(null);
  };

  if (isInstalled) return null;

  return (
    <div className="space-y-2 min-w-0">
      <button
        onClick={handleInstall}
        className="group flex items-center gap-2.5 px-4 py-2.5 w-full rounded-xl bg-gradient-to-r from-primary/15 to-primary/5 border border-primary/30 hover:border-primary/60 hover:from-primary/25 hover:to-primary/10 transition-all duration-300"
        data-testid="button-footer-install"
      >
        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-colors">
          <Download size={15} className="text-primary" />
        </div>
        <div className="text-left">
          <p className="text-sm font-semibold text-white leading-tight">{t("pwa.install")}</p>
          <p className="text-[11px] text-white leading-tight mt-0.5">{t("pwa.install.desc")}</p>
        </div>
      </button>
      {showIosHint && (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="text-xs text-primary/80 bg-primary/5 border border-primary/20 rounded-lg px-3 py-2 leading-relaxed"
          data-testid="text-ios-hint"
        >
          {t("pwa.ios.hint")}
        </motion.p>
      )}
    </div>
  );
}

function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const { t } = useLanguage();

  const navLinks = [
    { labelKey: "nav.about", href: "/#about" },
    { labelKey: "nav.solutions", href: "/#services" },
    { labelKey: "nav.roadmap", href: "/#vision" },
    { labelKey: "footer.innovationlab", href: "/#innovation-lab" },
    { labelKey: "nav.future", href: "/future" },
    { labelKey: "nav.insights", href: "/insights" },
    { labelKey: "nav.contact", href: "/#contact" },
  ];

  const services = [
    "services.ai", "services.web", "services.automation", "services.branding", "services.strategy",
  ];

  return (
    <footer className="bg-background pt-12 sm:pt-16 md:pt-20 pb-8 md:pb-10 border-t border-border/30 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-border/60 to-transparent" />
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-10 md:mb-16 pb-10 md:pb-16 border-b border-border/30">
          <div className="lg:col-span-1">
            <img src={logoUrl} alt="DENARIXX Technology" className="h-9 mb-6 opacity-90 hover:opacity-100 transition-opacity cursor-pointer" onClick={scrollToTop} />
            <p className="text-sm text-white leading-relaxed mb-6">{t("footer.desc")}</p>
            <p className="text-xs text-primary/70 font-medium mb-6">{t("footer.innovation")}</p>
            <div className="flex gap-3">
              {[
                { Icon: Linkedin, href: "#", label: "LinkedIn" },
                { Icon: MessageCircle, href: "#", label: "X (Twitter)" },
                { Icon: Instagram, href: "#", label: "Instagram" },
                { Icon: Github, href: "#", label: "GitHub" },
              ].map(({ Icon, href, label }) => (
                <a key={label} href={href} aria-label={label} data-testid={`link-social-${label.toLowerCase().replace(/[^a-z]/g, "")}`} className="w-9 h-9 rounded-lg bg-card border border-border flex items-center justify-center text-white hover:text-primary hover:border-primary/40 transition-all duration-300 hover:-translate-y-0.5">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-6 text-sm tracking-normal">{t("footer.nav")}</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.labelKey}>
                  <a href={link.href} className="text-sm text-white hover:text-primary transition-colors flex items-center gap-1.5 group">
                    <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity -ml-4 group-hover:ml-0 duration-200" />
                    {t(link.labelKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-6 text-sm tracking-normal">{t("footer.services")}</h4>
            <ul className="space-y-3">
              {services.map((key) => (
                <li key={key}>
                  <a href="/#services" className="text-sm text-white hover:text-primary transition-colors flex items-center gap-1.5 group text-left">
                    <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity -ml-4 group-hover:ml-0 duration-200 flex-shrink-0" />
                    {t(key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-6 text-sm tracking-normal">{t("footer.legal")}</h4>
            <ul className="space-y-3 mb-8">
              <li><a href="/privacy" data-testid="link-privacy-policy" className="text-sm text-white hover:text-primary transition-colors">{t("footer.privacy")}</a></li>
              <li><a href="/terms" data-testid="link-terms" className="text-sm text-white hover:text-primary transition-colors">{t("footer.terms")}</a></li>
              <li><a href="/impressum" data-testid="link-impressum" className="text-sm text-white hover:text-primary transition-colors">{t("footer.impressum")}</a></li>
              <li><a href="/cookies" data-testid="link-cookie-policy" className="text-sm text-white hover:text-primary transition-colors">{t("footer.cookies")}</a></li>
            </ul>
            <FooterInstallButton />
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white">&copy; {new Date().getFullYear()} {t("footer.copyright")}</p>
          <div className="flex items-center gap-6">
            <button onClick={scrollToTop} className="flex items-center gap-2 text-xs text-white hover:text-primary transition-colors group" data-testid="button-back-to-top">
              {t("footer.backtotop")}
              <ArrowUp size={12} className="group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function SiteLayout({ children, title }: { children: ReactNode; title?: string }) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!title) return;
    const previousTitle = document.title;
    document.title = `${t(title)} | DENARIXX Technology`;
    return () => { document.title = previousTitle; };
  }, [title, t]);

  useEffect(() => {
    // Direct links to homepage sections arrive before React renders the targets.
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <ScrollToTop />
      <Navbar />
      <main className="[&_[id]]:scroll-mt-24">{children}</main>
      <Footer />
      <Chatbot />
    </div>
  );
}
