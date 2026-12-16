import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Link } from "../router";

gsap.registerPlugin(ScrollTrigger);

export function PageHero({
  kicker,
  title,
  intro,
  crumbs = [],
  aside,
}: {
  kicker: string;
  title: string;
  intro?: string;
  crumbs?: { label: string; to?: string }[];
  aside?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".ph-word", { yPercent: 115, duration: 1, stagger: 0.07, delay: 0.45, ease: "power4.out" });
      gsap.from(".ph-fade", { y: 16, opacity: 0, duration: 0.8, stagger: 0.08, delay: 0.7, ease: "power3.out" });
      gsap.to(".ph-glow", {
        yPercent: 35,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative overflow-hidden border-b border-white/10 bg-[#07080a] pt-28 text-white md:pt-36">
      <div className="grid-bg absolute inset-0 opacity-50" />
      <div className="ph-glow pointer-events-none absolute -right-32 top-0 h-[520px] w-[520px] rounded-full bg-[#d4894a]/20 blur-[120px]" />
      <div className="relative mx-auto grid max-w-[1400px] items-end gap-10 px-5 pb-16 md:px-8 lg:grid-cols-[1.4fr_0.6fr]">
        <div>
          <nav aria-label="Breadcrumb" className="ph-fade flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.18em] text-white/45">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex gap-2">
                <span>/</span>
                {c.to ? (
                  <Link to={c.to} className="hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-white/75">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
          <p className="ph-fade mt-6 text-[11px] uppercase tracking-[0.28em] text-[#d4894a]">{kicker}</p>
          <h1 className="mt-3 font-display text-[clamp(2.6rem,6.4vw,5.6rem)] font-semibold leading-[0.94] tracking-[-0.03em]">
            {title.split(" ").map((w, i) => (
              <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                <span className="ph-word inline-block">{w}&nbsp;</span>
              </span>
            ))}
          </h1>
          {intro && <p className="ph-fade mt-5 max-w-2xl text-[16px] leading-relaxed text-white/65">{intro}</p>}
        </div>
        {aside && <div className="ph-fade hidden lg:block">{aside}</div>}
      </div>
    </section>
  );
}
