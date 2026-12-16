import { useRef } from "react";
import { extraLinks, families, mainNav, policy } from "../data";
import { Link } from "../router";
import { PageHero } from "../components/PageHero";
import { LinkButton, useReveal } from "../components/ui";

export function Policy() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  return (
    <>
      <PageHero
        kicker="Policy"
        title="How the works operates."
        intro="Quality, customer and business policy, compiled from the company’s published statements."
        crumbs={[{ label: "Policy" }]}
      />
      <section ref={ref} className="bg-[#07080a] text-white">
        <div className="mx-auto max-w-4xl px-5 py-20 md:px-8">
          {policy.map((p, i) => (
            <div key={p.title} data-reveal className="grid gap-4 border-t border-white/10 py-8 md:grid-cols-[80px_1fr_2fr]">
              <span className="text-[12px] tracking-[0.2em] text-[#d4894a]">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="font-display text-3xl font-semibold leading-none">{p.title}</h2>
              <p className="text-[16px] leading-relaxed text-white/70">{p.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export function Sitemap() {
  const pages = [
    ...mainNav.filter((n) => n.to !== "/products").map((n) => ({ ...n, text: "" })),
    ...extraLinks.map((n) => ({ ...n, text: "" })),
  ];
  const blurbs: Record<string, string> = {
    "/": "The works, the commitment, the range and the questions.",
    "/profile": "Company profile, team, materials, facilities and certifications.",
    "/quality": "Testing, standards, PTFE advantages and packing.",
    "/gallery": "Constructions and applications.",
    "/contact": "Offices, phones, emails and the enquiry form.",
    "/specify": "Build a cable line and add it to your enquiry.",
    "/directors-message": "A note to customers.",
    "/policy": "Quality, customer and business policy.",
    "/sitemap": "This page.",
  };
  return (
    <>
      <PageHero kicker="Site map" title="Every page, listed." crumbs={[{ label: "Site map" }]} />
      <section className="bg-[#07080a] text-white">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 md:grid-cols-2 md:px-8">
          <div>
            <h2 className="font-display text-3xl font-semibold">Pages</h2>
            <ul className="mt-5 border-t border-white/10">
              <li className="border-b border-white/10">
                <Link to="/products" className="group block py-4">
                  <span className="font-display text-2xl transition group-hover:text-[#d4894a]">Products</span>
                  <span className="mt-1 block text-sm text-white/50">The full range, comparison and search.</span>
                </Link>
              </li>
              {pages.map((p) => (
                <li key={p.to} className="border-b border-white/10">
                  <Link to={p.to} className="group block py-4">
                    <span className="font-display text-2xl transition group-hover:text-[#d4894a]">{p.label}</span>
                    <span className="mt-1 block text-sm text-white/50">{blurbs[p.to]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold">Products</h2>
            <ul className="mt-5 border-t border-white/10">
              {families.map((f) => (
                <li key={f.id} className="border-b border-white/10">
                  <Link to={`/products/${f.id}`} className="group flex items-baseline justify-between gap-4 py-4">
                    <span className="font-display text-2xl transition group-hover:text-[#d4894a]">{f.name}</span>
                    <span className="text-[12px] text-white/40">{f.group}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

export function NotFound() {
  return (
    <>
      <PageHero kicker="404" title="No such page." intro="The page you asked for is not part of this site." />
      <section className="bg-[#07080a] px-5 pb-24 pt-10 text-white md:px-8">
        <div className="mx-auto flex max-w-[1400px] flex-wrap gap-3">
          <LinkButton to="/">Go home</LinkButton>
          <LinkButton to="/products" variant="ghost">
            Browse products
          </LinkButton>
          <LinkButton to="/sitemap" variant="ghost">
            Site map
          </LinkButton>
        </div>
      </section>
    </>
  );
}
