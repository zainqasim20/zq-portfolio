// Shared helpers: hide cookie banners, chat bubbles and pop-ups before capturing a site.
export const HIDE_OVERLAYS = `
  [id*="cookie" i],[class*="cookie" i],[id*="consent" i],[class*="consent" i],[class*="gdpr" i],
  [id*="popup" i]:not(body):not(html),[class*="popup" i]:not(body):not(html),[class*="newsletter-modal" i],
  [role="dialog"],[class*="modal" i][class*="show" i],[class*="smartbanner" i],[class*="app-banner" i],
  [class*="whatsapp" i][class*="float" i],[class*="wa-chat" i],[id*="chat-widget" i],
  iframe[src*="tawk"],iframe[title*="chat" i],[class*="intercom" i],#hubspot-messages-iframe-container,
  .modal-backdrop,[aria-modal="true"]{display:none !important;visibility:hidden !important}
  html{overflow:hidden auto !important} body{overflow:clip visible !important}
  *{scroll-behavior:auto !important}`;

// Hide floating widgets (chat bubbles, back-to-top) and centred modals that
// the CSS list misses. Fixed headers/nav bars at the top are kept.
export async function hideFloaters(page) {
  await page.evaluate(() => {
    const vw = innerWidth, vh = innerHeight;
    for (const el of document.querySelectorAll("body *")) {
      const cs = getComputedStyle(el);
      if (cs.position !== "fixed" && cs.position !== "sticky") continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      const isHeader = r.top <= 4 && r.height < vh * 0.25;
      if (isHeader) continue;
      const small = r.width < 160 && r.height < 160;
      const label = String(el.className) + " " + el.id;
      const modal =
        r.width > vw * 0.5 && r.height > vh * 0.3 &&
        cs.position === "fixed" && // a big sticky block is a scroll section of the page, not a pop-up
        (r.top > 0 || (/modal|popup|overlay|dialog|app-bar|deeplink|download|newsletter|subscribe|promo/i.test(label)));
      const bottomBar = r.bottom >= vh - 2 && r.height < vh * 0.2 && cs.position === "fixed";
      if (small || modal || (bottomBar && /cookie|consent|app|download|banner/i.test(el.className + el.id + el.textContent.slice(0, 200)))) {
        el.style.setProperty("display", "none", "important");
      }
    }
  }).catch(() => {});
}

