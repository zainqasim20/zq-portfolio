import Link from "next/link";
import Monogram from "@/components/brand/Monogram";

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[100svh] flex-col justify-center pt-[var(--header-h)]">
      <Monogram size={64} className="text-fg-3" title="" />
      <p className="t-label mt-10 text-fg-3">Error 404</p>
      <h1 className="t-display mt-4 max-w-[12ch]">
        This page took a different route<span className="text-blue">.</span>
      </h1>
      <p className="t-lead mt-6 max-w-[40ch] text-fg-2">The link may be old, or the page may have moved. Everything else is right where you left it.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Back home
        </Link>
        <Link href="/work" className="btn btn-ghost">
          See the work
        </Link>
      </div>
    </section>
  );
}
