import { useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { LINKS, commitments, mainNav, photos } from "../data";
import { Link } from "../router";
import { useSite } from "../context";
import { LinkButton, OfficialLogo, btnClass } from "./ui";

export function Hero() {
  const { scrollTo, open, introDone } = useSite();

  useEffect(() => {
    if (!introDone) return;
    const marks = document.querySelectorAll<SVGGeometryElement>(".hero-mark path, .hero-mark circle");
    marks.forEach((p) => {
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    });
    gsap.to(marks, { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut", stagger: 0.02 });
    gsap.from(".hero-line", { yPercent: 110, duration: 1, stagger: 0.08, ease: "power4.out" });
    gsap.from(".hero-fade", { y: 18, opacity: 0, duration: 0.9, delay: 0.35, stagger: 0.08, ease: "power3.out" });
  }, [introDone]);

  useGSAP(() => {
    gsap.to(".hero-photo", {
      yPercent: 12,
      ease: "none",
      scrollTrigger: { trigger: "#top", start: "top top", end: "bottom top", scrub: true },
    });
  });

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden bg-[#060911] text-white">
      <img src={photos.spool} alt="" className="hero-photo absolute inset-0 h-[115%] w-full object-cover opacity-45" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#060911] via-[#060911]/80 to-[#060911]/35" />
      <div className="grid-bg absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1400px] flex-col px-5 pb-10 pt-8 md:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3.5">
            <OfficialLogo imgClassName="h-9 md:h-10" />
            <span className="hidden sm:block">
              <span className="block font-display text-[13px] tracking-[0.34em]">SILVOTEF</span>
              <span className="block text-[9px] tracking-[0.26em] text-white/55">EST. 30+ YEARS · INDIA</span>
            </span>
          </Link>
          <button onClick={() => open({ type: "enquiry" })} className="border border-white/25 px-3 py-1.5 text-[12px]">
            Enquiry
          </button>
        </div>

        <nav className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          {mainNav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-[12px] tracking-[0.14em] text-white/70 transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto grid items-end gap-10 pb-6 pt-16 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <p className="hero-fade text-[11px] uppercase tracking-[0.28em] text-[#3b8ee0]">
              PTFE wires & cables · know what PTFE Electronics does
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.8rem,7vw,6.4rem)] font-semibold leading-[0.9] tracking-[-0.03em]">
              <span className="line-mask">
                <span className="hero-line block">High voltage.</span>
              </span>
              <span className="line-mask">
                <span className="hero-line block">High temperature.</span>
              </span>
              <span className="line-mask">
                <span className="hero-line block">High frequency.</span>
              </span>
            </h1>
            <p className="hero-fade mt-6 max-w-xl text-[15px] leading-relaxed text-white/70">
              PTFE Electronics (P) Ltd. is a leading manufacturer and exporter of specialty PTFE insulated equipment
              wires, multicore cables and sleeves that meet MIL-W-16878, BS 3G 210 and JSS 51034.
            </p>
            <div className="hero-fade mt-8 flex flex-wrap gap-3">
              <LinkButton to="/specify">Specify a cable</LinkButton>
              <LinkButton to="/products" variant="ghost">
                View the range
              </LinkButton>
              <a href={LINKS.catalogue} target="_blank" rel="noopener noreferrer" className={btnClass("line", "text-white/70")}>
                Catalogue (PDF) ↗
              </a>
            </div>
          </div>

          <aside className="hero-fade border border-white/15 bg-black/45 p-5 backdrop-blur-md">
            <p className="text-[11px] uppercase tracking-[0.22em] text-white/45">Our commitment</p>
            <p className="mt-1 font-display text-2xl">Total customer satisfaction.</p>
            <ul className="mt-4 space-y-3">
              {commitments.map((item) => (
                <li key={item.title} className="border-t border-white/10 pt-3">
                  <div className="text-[13px] text-[#3b8ee0]">{item.title}</div>
                  <div className="text-[13px] text-white/65">{item.text}</div>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <button
          onClick={() => scrollTo("#works")}
          className="mx-auto mt-2 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/45"
          aria-label="Scroll to content"
        >
          Scroll
          <span className="block h-8 w-px bg-gradient-to-b from-white/60 to-transparent" />
        </button>
      </div>
    </section>
  );
}
