import { useRef } from "react";
import { letter } from "../data";
import { PageHero } from "../components/PageHero";
import { CtaBand } from "../components/Sections";
import { useReveal } from "../components/ui";

export default function Letter() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  const [salutation, ...rest] = letter;
  const closing = rest[rest.length - 1];
  const body = rest.slice(0, -1);
  return (
    <>
      <PageHero
        kicker="Director’s message"
        title="To our customers."
        intro="A note of thanks, and a statement of what the works promises in return."
        crumbs={[{ label: "Director’s message" }]}
      />
      <article ref={ref} className="bg-[#07080a] text-white">
        <div className="mx-auto max-w-3xl px-5 py-20 md:px-8">
          <p data-reveal className="font-display text-3xl">
            {salutation}
          </p>
          {body.map((p, i) => (
            <p
              key={p.slice(0, 24)}
              data-reveal
              className={
                i === 0
                  ? "mt-6 text-[18px] leading-[1.75] text-white/80 first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-[#d4894a]"
                  : "mt-6 text-[18px] leading-[1.75] text-white/80"
              }
            >
              {p}
            </p>
          ))}
          <p data-reveal className="mt-8 border-l border-[#d4894a] pl-5 font-display text-3xl leading-snug">
            {closing}
          </p>
          <div data-reveal className="mt-14 border-t border-white/10 pt-6">
            <p className="font-display text-3xl">CA Pankaj Agarwal</p>
            <p className="mt-1 text-[12px] uppercase tracking-[0.2em] text-white/45">PTFE Electronics (P) Ltd.</p>
          </div>
        </div>
      </article>
      <CtaBand />
    </>
  );
}
