"use client";

export default function BackToTop() {
  return (
    <button
      type="button"
      className="link-u text-fg-2 hover:text-fg"
      onClick={() => {
        if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.4 });
        else window.scrollTo({ top: 0, behavior: "smooth" });
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
    >
      Back to top <span aria-hidden>↑</span>
    </button>
  );
}
