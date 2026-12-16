import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { families } from "../data";
import { Link } from "../router";
import { Kicker, LinkButton } from "./ui";

gsap.registerPlugin(ScrollTrigger);

export function Range() {
  const pin = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      const trackEl = track.current;
      const pinEl = pin.current;
      if (!trackEl || !pinEl) return;
      gsap.to(trackEl, {
        x: () => -Math.max(0, trackEl.scrollWidth - pinEl.offsetWidth),
        ease: "none",
        scrollTrigger: {
          trigger: pinEl,
          start: "top top",
          end: () => `+=${Math.max(0, trackEl.scrollWidth - pinEl.offsetWidth)}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
        },
      });
    });
    return () => mm.revert();
  });

  return (
    <section id="range" className="bg-[#0b0d10] text-white">
      <div className="mx-auto max-w-[1400px] px-5 pt-20 md:px-8">
        <Kicker>Product range</Kicker>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-xl font-display text-[clamp(2.4rem,5vw,4.4rem)] font-semibold leading-[0.95]">
            Nine families. One plant.
          </h2>
          <LinkButton to="/products" variant="ghost">
            All products ›
          </LinkButton>
        </div>
      </div>

      <section ref={pin} className="relative mt-8 overflow-x-auto min-[900px]:h-screen min-[900px]:overflow-hidden">
        <div ref={track} className="flex w-max gap-4 px-5 pb-16 md:h-full md:items-center md:px-8 md:pb-0">
          <article className="flex w-[78vw] shrink-0 flex-col justify-center pr-6 md:w-[28vw]">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#d4894a]">Scroll the reel</p>
            <h3 className="mt-3 font-display text-4xl font-semibold leading-none">
              From a single core to a shielded loom.
            </h3>
            <p className="mt-4 text-sm text-white/55">Select a family to open its page.</p>
          </article>
          {families.map((family, i) => (
            <Link key={family.id} to={`/products/${family.id}`} className="group w-[78vw] shrink-0 md:w-[340px]">
              <div className="relative aspect-[3/4] overflow-hidden border border-white/10 bg-gradient-to-b from-[#14171c] to-[#0a0c0f]">
                <img
                  src={family.img}
                  alt={family.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                />
                <div className="absolute left-4 top-4 text-[11px] tracking-[0.18em] text-white/55">0{i + 1}</div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent p-5 pt-16">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#d4894a]">{family.group}</p>
                  <h3 className="mt-1 font-display text-3xl font-semibold leading-none">{family.short}</h3>
                  <p className="mt-2 text-[12px] text-white/60">{family.temp}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-5 pb-20 md:px-8">
        <p className="text-[11px] uppercase tracking-[0.22em] text-white/40">Product range</p>
        <ul className="mt-4 grid gap-x-10 border-t border-white/10 md:grid-cols-3">
          {families.map((f, i) => (
            <li key={f.id} className="border-b border-white/10">
              <Link to={`/products/${f.id}`} className="flex items-center gap-3 py-3 text-[14px] text-white/75 transition hover:text-[#d4894a]">
                <span className="text-[11px] text-white/35">0{i + 1}</span>
                {f.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
