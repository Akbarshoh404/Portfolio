// Shared in-page navigation: smooth-scrolls with Lenis when it's running,
// falls back to native scrolling otherwise, and keeps the URL hash in sync.
export const NAV_OFFSET = -80;

export function scrollToHash(hash) {
  const lenis = window.lenis;

  if (!hash || hash === "#top" || hash === "#profile") {
    if (lenis) lenis.scrollTo(0, { duration: 1.1 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.replaceState(null, "", window.location.pathname);
    return;
  }

  const el = document.querySelector(hash);
  if (!el) return;

  if (lenis) lenis.scrollTo(el, { offset: NAV_OFFSET, duration: 1.1 });
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", hash);
}

// onClick handler factory for <a href="#section"> links
export const handleAnchorClick = (hash, after) => (e) => {
  // Let modified clicks (new tab, etc.) behave normally
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
  e.preventDefault();
  scrollToHash(hash);
  if (after) after();
};
