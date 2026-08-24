import { lazy, Suspense, useEffect, useState } from 'react';
// Keep critical components immediate
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import LazySection from "./components/LazySection/LazySection";

// Lazy load everything else
const Features = lazy(() => import("./components/Features/Features"));
const HowItWorks = lazy(() => import("./components/HowItWorks/HowItworks"));
const Testimonials = lazy(() => import("./components/Testimonials/Testimonials"));
const Contact = lazy(() => import("./components/Contact/Contact"));
const Footer = lazy(() => import("./components/Footer/Footer"));

// CRITICAL: Lazy load RecipeBackground (contains Three.js)
const RecipeBackground = lazy(() => import("./components/RecipeBackground/RecipeBackground"));

/**
 * lazy() alone only gives code-splitting — the dynamic import still fires
 * the moment this renders, which happens immediately on mount. That means
 * the Three.js/R3F/drei chunk was competing with Hero/Navbar for the main
 * thread from the very first frame, which is the most likely cause of the
 * 6.4s TBT in the Lighthouse report.
 *
 * This wrapper delays *triggering* the import until the browser reports
 * idle time (falling back to a short timeout on Safari, which doesn't
 * support requestIdleCallback), so the WebGL bundle only starts loading
 * once the actual page content has had a chance to paint first.
 */
function DeferredBackground() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(() => setReady(true), { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(() => setReady(true), 1200);
    return () => clearTimeout(id);
  }, []);

  if (!ready) return null;

  return (
    <Suspense fallback={null}>
      <RecipeBackground />
    </Suspense>
  );
}

function App() {
  return (
    <>
      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden="true"
      >
        <defs>
          <filter
            id="liquid-glass"
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.015"
              numOctaves="2"
              seed="8"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="12"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Now idle-deferred instead of just lazy-loaded */}
      <DeferredBackground />

      <div className="app-content">
        <Navbar />

        <main>
          <Hero />

          {/* Lazy-loaded sections */}
          <LazySection>
            <Suspense fallback={null}>
              <Features />
            </Suspense>
          </LazySection>

          <LazySection>
            <Suspense fallback={null}>
              <HowItWorks />
            </Suspense>
          </LazySection>

          <LazySection>
            <Suspense fallback={null}>
              <Testimonials />
            </Suspense>
          </LazySection>

          <LazySection>
            <Suspense fallback={null}>
              <Contact />
            </Suspense>
          </LazySection>
        </main>

        {/* Footer sits outside <main> — it's its own landmark, not part of the main content region */}
        <LazySection rootMargin="500px 0px">
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </LazySection>
      </div>
    </>
  );
}

export default App;
