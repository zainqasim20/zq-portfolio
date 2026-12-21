import Image from "next/image";
import Link from "next/link";
import Magnetic from "@/components/motion/Magnetic";
import SplitLines from "@/components/motion/SplitLines";
import type { Profile } from "@/lib/content";

export default function ContactCTA({ p }: { p: Profile }) {
  return (
    <section className="relative overflow-hidden py-20 md:py-32" aria-labelledby="cta-title">
      <div aria-hidden className="aurora pointer-events-none absolute inset-0">
        <span className="a1" />
      </div>
      <div className="wrap grid-12 relative items-center">
        <div className="col-span-12 md:col-span-8 lg:col-span-7">
          <p className="t-label mb-4 flex items-center gap-3 text-fg-3" data-reveal>
            <span className="text-lime">04</span>
            <span className="h-1.5 w-1.5 rounded-full bg-lime" aria-hidden />
            Contact
          </p>
          <SplitLines as="h2" lines={[<span key="a" id="cta-title">Have a project</span>, <span key="b" className="serif">in mind?</span>]} className="t-display" />
          <p className="t-lead mt-6 max-w-[34ch] text-fg-2" data-reveal>
            Let&apos;s build something worth experiencing.
          </p>
          <div className="mt-8 flex flex-wrap gap-3" data-reveal style={{ ["--d" as string]: 150 }}>
            <Magnetic>
              <Link href="/contact" className="btn btn-primary">
                Start a project <span aria-hidden>→</span>
              </Link>
            </Magnetic>
            <Magnetic>
              <a href={p.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                WhatsApp
              </a>
            </Magnetic>
            <Magnetic>
              <a href={`mailto:${p.email}`} className="btn btn-ghost">
                Email
              </a>
            </Magnetic>
          </div>
        </div>
        {p.portrait && (
          <div className="col-span-12 mt-12 md:col-span-4 md:col-start-9 md:mt-0" data-reveal style={{ ["--d" as string]: 200 }}>
            <div className="relative mx-auto aspect-[4/5] max-w-[340px] overflow-hidden rounded-[24px] border border-line">
              <Image quality={90} src={p.portrait} alt="Zain Qasim" fill sizes="(min-width:768px) 28vw, 80vw" className="object-cover object-[50%_20%]" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-[family-name:var(--ff-display)] text-lg font-semibold">Zain Qasim</p>
                <p className="mt-1 flex items-center gap-2 text-sm text-fg-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-lime [animation:pulse-dot_2.4s_ease-in-out_infinite]" aria-hidden />
                  {p.availability}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
