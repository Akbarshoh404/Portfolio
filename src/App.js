import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import Lenis from "lenis";
import { scrollToHash } from "./utils/scrollTo";

function App() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let lenis = null;
    let rafId;

    if (!prefersReducedMotion) {
      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        // Native touch scrolling feels better (and is cheaper) on phones
        syncTouch: false,
      });
      window.lenis = lenis;

      const raf = (time) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    // Deep links like /#projects: wait for layout, then jump there
    if (window.location.hash) {
      const hash = window.location.hash;
      setTimeout(() => scrollToHash(hash), 300);
    }

    return () => {
      cancelAnimationFrame(rafId);
      lenis?.destroy();
      window.lenis = null;
    };
  }, []);

  return (
    <Routes>
      <Route path="*" element={<Home />} />
    </Routes>
  );
}

export default App;
