import { AnimatePresence, domAnimation, LazyMotion, MotionConfig } from "motion/react";
import { BrowserRouter, useLocation } from "react-router-dom";

import { UniversalLoader } from "./components/common/UniversalLoader";
import { CustomCursor, FloatingActions, Grain, PageCurtain } from "./components/site/chrome";
import { ScrollProgress } from "./components/site/motion";
import { CtaBand, SiteFooter } from "./components/site/SiteFooter";
import { SiteHeader } from "./components/site/SiteHeader";
import { scrollToY } from "./lib/scroll";
import { WebsiteRoutes } from "./routes/WebsiteRoutes";

function SiteLayout() {
  const location = useLocation();
  const showCta = !["/contact", "/404"].includes(location.pathname);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#main"
        className="sr-only z-[70] rounded bg-white px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <SiteHeader />

      <main id="main" className="flex-1">
        <AnimatePresence mode="wait" onExitComplete={() => scrollToY(0, true)}>
          <PageCurtain key={location.pathname} />
        </AnimatePresence>
        <WebsiteRoutes location={location} />
      </main>

      {showCta && <CtaBand />}
      <SiteFooter />
      <FloatingActions />
      <UniversalLoader />
      <CustomCursor />
      <Grain />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <BrowserRouter>
          <SiteLayout />
        </BrowserRouter>
      </LazyMotion>
    </MotionConfig>
  );
}
