import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/hooks/use-theme";
import { useEffect } from "react";
import { applySiteMetadata } from "./lib/site-metadata";
import { LanguageProvider, useLanguage } from "@/hooks/use-language";
import { translations } from "@/lib/translations";
import { Route, Switch, useLocation } from "wouter";
import Home, { SectionPage, sectionPagePaths } from "./pages/Home";
import Future from "./pages/Future";
import Insights from "./pages/Insights";
import NotFound from "./pages/not-found";
import { PrivacyPolicy, TermsConditions, ImpressumPage, CookiePolicy } from "./pages/Legal";

function PageMetadata() {
  const [path] = useLocation();
  const { language } = useLanguage();

  useEffect(() => {
    applySiteMetadata(path, language);
  }, [path, language]);

  return null;
}

function ScrollToTopOnMount() {
  useEffect(() => window.scrollTo(0, 0), []);
  return null;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <LanguageProvider translations={translations}>
          <TooltipProvider>
            <PageMetadata />
            <Toaster />
            <Switch>
              <Route path="/" component={Home} />
              {sectionPagePaths.map(path => (
                <Route key={path} path={path}><SectionPage path={path} /></Route>
              ))}
              <Route path="/future" component={Future} />
              <Route path="/insights" component={Insights} />
              <Route path="/privacy">{() => (<><ScrollToTopOnMount /><PrivacyPolicy /></>)}</Route>
              <Route path="/terms">{() => (<><ScrollToTopOnMount /><TermsConditions /></>)}</Route>
              <Route path="/impressum">{() => (<><ScrollToTopOnMount /><ImpressumPage /></>)}</Route>
              <Route path="/cookies">{() => (<><ScrollToTopOnMount /><CookiePolicy /></>)}</Route>
              <Route component={NotFound} />
            </Switch>
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
