import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { LINKS, families, offices, rawMaterials } from "../data";
import { useSite } from "../context";
import { Link } from "../router";
import { cn } from "../utils/cn";
import { PageHero } from "../components/PageHero";
import { CtaBand, KeyApplications } from "../components/Sections";
import { ExtLink, Kicker, useReveal } from "../components/ui";

gsap.registerPlugin(ScrollTrigger);

const toc = [
  ["about", "About"],
  ["offer", "What we offer"],
  ["team", "Skilled team"],
  ["materials", "Raw material"],
  ["facilities", "Facilities"],
  ["certs", "Certifications"],
  ["clients", "Clientele"],
] as const;

export default function Profile() {
  const ref = useRef<HTMLDivElement>(null);
  const { jump } = useSite();
  const [active, setActive] = useState<string>(toc[0][0]);
  useReveal(ref);

  useGSAP(
    () => {
      const ts = toc.map(([id]) =>
        ScrollTrigger.create({
          trigger: `#${id}`,
          start: "top 45%",
          end: "bottom 45%",
          onToggle: (s) => s.isActive && setActive(id),
        }),
      );
      return () => ts.forEach((t) => t.kill());
    },
    { scope: ref },
  );

  return (
    <>
      <PageHero
        kicker="Profile"
        title="A PTFE works with thirty years behind it."
        intro="PTFE Electronics (P) Ltd. is a leading manufacturer and exporter of premium quality PTFE (Teflon*) insulated electrical wires, hook-up and equipment wires, multicore cables, high-temperature cables, sleeves and tapes."
        crumbs={[{ label: "Profile" }]}
      />
      <div ref={ref} className="bg-[#060911] text-white">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 md:grid-cols-[200px_1fr] md:px-8">
          <aside className="hidden md:block">
            <ul className="sticky top-28 space-y-1 border-l border-white/10">
              {toc.map(([id, label]) => (
                <li key={id}>
                  <button
                    onClick={() => jump(`#${id}`)}
                    className={cn(
                      "-ml-px block border-l py-2 pl-4 text-left text-[13px] transition",
                      active === id ? "border-[#3b8ee0] text-white" : "border-transparent text-white/45 hover:text-white",
                    )}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <div className="max-w-3xl space-y-24">
            <section id="about">
              <Kicker>About us</Kicker>
              <h2 data-reveal className="mt-4 font-display text-4xl font-semibold leading-none md:text-5xl">
                Superior quality, proved on every reel.
              </h2>
              <p data-reveal className="mt-6 text-[16px] leading-relaxed text-white/75">
                Our consistent approach towards delivering superior quality has enabled us to manufacture products that
                meet the requisite Indian standard JSS-51034 and international standards like MIL-W-16878 and BS3G210.
                With experience gained over the years, we understand the technical requirements of industry and are
                involved in the development of various new products that are more cost effective and efficient than the
                products that are popular in the market.
              </p>
              <p data-reveal className="mt-4 text-[16px] leading-relaxed text-white/75">
                To be a preferred supplier, 100% of production is tested in a laboratory specially designed for the
                purpose and a test report is prepared and kept for records. The salient features of our wire products
                include heat resistance, chemical inertness, fire resistance, flame retardance, higher shelf life in
                controlled atmospheric conditions (−200°C to +260°C), and halogen-free insulation and sheath.
              </p>
            </section>

            <section id="offer">
              <Kicker>What we offer</Kicker>
              <p data-reveal className="mt-4 text-[16px] leading-relaxed text-white/75">
                A wide range of PTFE insulated hook-up and equipment wires, multicore cables, coaxial cables, high
                temperature cables (up to 1500°C), sheathed cables, RTD cables, sleeves (tubes) and tapes.
              </p>
              <ul className="mt-6 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
                {families.map((f) => (
                  <li key={f.id} className="bg-[#060911]">
                    <Link to={`/products/${f.id}`} className="flex items-center justify-between gap-3 p-4 text-[14px] transition hover:bg-white/[0.04]">
                      <span>{f.name}</span>
                      <span className="text-[#3b8ee0]">›</span>
                    </Link>
                  </li>
                ))}
                <li className="bg-[#060911]">
                  <Link to="/specify" className="flex items-center justify-between gap-3 p-4 text-[14px] transition hover:bg-white/[0.04]">
                    <span>PTFE (Teflon*) Tapes</span>
                    <span className="text-[#3b8ee0]">›</span>
                  </Link>
                </li>
              </ul>
              <p data-reveal className="mt-6 text-[16px] leading-relaxed text-white/75">
                Besides these popular categories, an experienced production team of engineers and technicians, supported
                by R&amp;D labs, custom designs electrical wires and cables to the specific requirements of clients across
                the globe.
              </p>
            </section>

            <section id="team">
              <Kicker>Our skilled team</Kicker>
              <p data-reveal className="mt-4 text-[16px] leading-relaxed text-white/75">
                The promoters are highly qualified and experienced technocrats and employ well experienced, trained and
                qualified personnel for all operations. They carry more than 30 years of rich experience in designing and
                manufacturing PTFE wires and cables, developing customized high-temperature cables for marine
                applications, defence, aerospace, power supply systems, railway signalling, UPS systems, excavators and
                many more.
              </p>
              <blockquote data-reveal className="mt-6 border-l border-[#3b8ee0] pl-5 font-display text-2xl leading-snug text-white/90">
                It is only the integration of the best people with modern technology that results in quality products.
              </blockquote>
            </section>

            <section id="materials">
              <Kicker>Raw material</Kicker>
              <p data-reveal className="mt-4 text-[16px] leading-relaxed text-white/75">
                With a thrust on quality, only superior grade raw materials are used, procured from reliable sources and
                renowned brands.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {rawMaterials.map((m) => (
                  <div key={m.name} data-reveal className="border border-white/10 p-5">
                    <div className="font-display text-3xl text-[#3b8ee0]">{m.name}</div>
                    <p className="mt-2 text-sm text-white/60">{m.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="facilities">
              <Kicker>Facilities</Kicker>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {offices.map((o) => (
                  <div key={o.id} data-reveal className="border border-white/10 p-5">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">{o.sub}</p>
                    <h3 className="mt-1 font-display text-2xl">{o.label}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/65">
                      {o.lines.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </p>
                    <a
                      className="mt-4 inline-block text-[13px] text-[#3b8ee0]"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.query)}`}
                    >
                      Open in Maps ↗
                    </a>
                  </div>
                ))}
              </div>
            </section>

            <section id="certs">
              <Kicker>Certifications & registrations</Kicker>
              <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
                {[
                  ["ISO 9001", "Stated on the company’s quality page as an ISO 9001 certified company."],
                  ["LCSO · Ministry of Defence", "Production facility certified by LCSO, Ministry of Defence, India."],
                  ["JSS · MIL · BS", "JSS 51034, 54802, 51038 and 6145-24, equivalent to MIL-W-16878 and BS 3G 210."],
                  ["GST & IEC", "GST registered since 1 July 2017, and holder of an Import Export Code."],
                ].map(([k, v]) => (
                  <li key={k} data-reveal className="grid gap-1 py-4 sm:grid-cols-[220px_1fr]">
                    <span className="font-display text-xl text-[#3b8ee0]">{k}</span>
                    <span className="text-sm text-white/70">{v}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <ExtLink href={LINKS.certificate} variant="ghost">
                  View the certificate ↗
                </ExtLink>
              </div>
            </section>

            <section id="clients">
              <Kicker>Clientele & business development</Kicker>
              <p data-reveal className="mt-4 text-[16px] leading-relaxed text-white/75">
                A wide network of clients spreads across India. Satisfied domestic clients include NTPC, Jindal, power
                plants, steel plants and many other public and private sector organizations.
              </p>
              <p data-reveal className="mt-4 text-[16px] leading-relaxed text-white/75">
                As a policy, products are marketed directly against specific purchase orders, so that the most cost
                effective and suitable product is offered after understanding your application and use.
              </p>
            </section>
          </div>
        </div>
      </div>
      <KeyApplications />
      <CtaBand />
    </>
  );
}
