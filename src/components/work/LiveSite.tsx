"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SITE_URL } from "@/lib/site";

/**
 * The real website, live, inside a device mockup: always the current version.
 * Only for sites that allow being framed (`embed: true` in the project JSON).
 * It is laid out at real device width and scaled to fit, loads when it comes
 * near the screen and is removed again when far away. Not interactive, so the
 * page around it keeps scrolling and the whole tile stays one link.
 */
export default function LiveSite({ url, width, poster, alt, sizes }: { url: string; width: number; poster: string; alt: string; sizes?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const [size, setSize] = useState({ scale: 0, height: 0 });
  const own = url.startsWith(SITE_URL);

  useEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(([e]) => {
      const scale = e.contentRect.width / width;
      if (scale) setSize({ scale, height: Math.ceil(e.contentRect.height / scale) });
    });
    const io = new IntersectionObserver(
      ([e]) => {
        setNear(e.isIntersecting);
        if (!e.isIntersecting) setReady(false);
      },
      { rootMargin: "100% 0px" },
    );
    ro.observe(el);
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [width]);

  // This site's own page can be watched from here: show it as soon as it is
  // readable instead of waiting for its last video to download.
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (!own || !near || ready) return;
    const id = setInterval(() => {
      const doc = frame.current?.contentDocument;
      if (doc && doc.URL !== "about:blank" && doc.readyState !== "loading") setTimeout(() => setReady(true), 500);
    }, 200);
    return () => clearInterval(id);
  }, [own, near, ready]);

  return (
    <div ref={box} className="absolute inset-0 overflow-hidden">
      <Image quality={90} src={poster} alt={alt} fill sizes={sizes} className="object-cover object-top" />
      {near && size.scale > 0 && (
        <iframe
          ref={frame}
          src={own ? "/" : url}
          title={alt || "Live website"}
          aria-hidden
          tabIndex={-1}
          inert
          // This site's own pages are trusted; other sites may not open windows or leave the frame.
          sandbox={own ? undefined : "allow-scripts allow-same-origin"}
          onLoad={() => setReady(true)}
          className="pointer-events-none absolute left-0 top-0 max-w-none origin-top-left border-0 transition-opacity duration-500"
          style={{ width, height: size.height, transform: `scale(${size.scale})`, opacity: ready ? 1 : 0 }}
        />
      )}
    </div>
  );
}
