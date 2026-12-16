import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  LINKS,
  advantages,
  alsoSpecifiedFor,
  commitmentList,
  contactInfo,
  faqs,
  keyApplications,
  photos,
  rawMaterials,
  stats,
  steps,
} from "../data";
import { useSite } from "../context";
import { cn } from "../utils/cn";
import { WORLD_LAND_PATHS } from "../assets/worldLandPaths";
import { ExtLink, Kicker, LinkButton, useReveal } from "./ui";

gsap.registerPlugin(ScrollTrigger);

const ribbon = [
  "MIL-W-16878",
  "BS 3G 210",
  "JSS 51034",
  "JSS 54802",
  "LCSO · Ministry of Defence",
  "ISO 9001",
  "−65°C to +260°C",
  "100% tested",
  "Ghaziabad",
];

export function Ribbon() {
  const row = [...ribbon, ...ribbon];
  return (
    <div className="marquee-mask overflow-hidden border-y border-white/10 bg-black py-3">
      <div className="sv-ribbon flex w-max gap-8">
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="text-[11px] uppercase tracking-[0.22em] text-white/45">
            {item} <span className="text-[#d4894a]">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* 01 — the original homepage introduction */
export function Intro() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  useGSAP(
    () => {
      gsap.to(".intro-img", {
        yPercent: -9,
        ease: "none",
        scrollTrigger: { trigger: ".intro-frame", start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: ref },
  );
  const chips = ["Marine", "Defence", "Aerospace", "Power supply systems", "Railway & radar signalling", "Excavators"];
  return (
    <section id="works" ref={ref} className="bg-[#07080a] text-white">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 md:grid-cols-12 md:px-8 md:py-28">
        <div className="md:col-span-5">
          <Kicker data-reveal>PTFE wires & cables</Kicker>
          <h2 data-reveal className="mt-4 font-display text-[clamp(2.4rem,5vw,4.4rem)] font-semibold leading-[0.95]">
            Know what PTFE Electronics does.
          </h2>
          <p data-reveal className="mt-5 text-[15px] leading-relaxed text-white/70">
            We introduce ourselves as one of the leading manufacturer and exporter of{" "}
            <strong className="font-medium text-white">High Voltage, High Temperature &amp; High Frequency Specialty</strong>{" "}
            PTFE insulated Equipment Wires, Multicore Cables and Sleeves that meet international as well as Indian
            quality standards like MIL-W-16878, BS3G210 and JSS-51034.
          </p>
          <p data-reveal className="mt-4 text-[15px] leading-relaxed text-white/70">
            Over the years we manufactured wires and cables that are being used in marine applications, defence
            applications, aerospace applications, power supply systems, various lighting and signalling applications of
            railways &amp; radars, excavators and other precision applications.
          </p>
          <div data-reveal className="mt-6 flex flex-wrap gap-2">
            {chips.map((c) => (
              <span key={c} className="border border-white/15 px-3 py-1.5 text-[12px] text-white/70">
                {c}
              </span>
            ))}
          </div>
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            <LinkButton to="/profile">Read the profile</LinkButton>
            <LinkButton to="/quality" variant="ghost">
              How it is tested
            </LinkButton>
          </div>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <div className="intro-frame relative aspect-[4/5] overflow-hidden md:aspect-[5/6]">
            <img
              src={photos.harness}
              alt="Loomed PTFE insulated equipment wires"
              className="intro-img absolute inset-x-0 -top-[5%] h-[112%] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.18em]">
              {["MIL-W-16878", "BS3G210", "JSS-51034"].map((s) => (
                <span key={s} className="border border-white/30 bg-black/50 px-2 py-1 backdrop-blur">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-white/35">Illustrative render · equipment loom</p>
        </div>
      </div>
    </section>
  );
}

/* 02 — our commitment, certificate, enquiry, catalogue */
export function Commitment() {
  const ref = useRef<HTMLElement>(null);
  const { go } = useSite();
  useReveal(ref);
  const tiles = [
    {
      key: "cert",
      kicker: "Certificate",
      title: "ISO 9001",
      text: "Certified quality management, as stated on the company’s quality page.",
      action: "View certificate ↗",
      href: LINKS.certificate,
    },
    {
      key: "enquiry",
      kicker: "Enquiry",
      title: "Send an enquiry",
      text: "Build a line, attach it to a brief and send it to the works.",
      action: "Specify a cable ›",
      onClick: () => go("/specify"),
    },
    {
      key: "cat",
      kicker: "Catalogue",
      title: "PTFE catalogue",
      text: "Product catalogue with colour codes and technical details, as a PDF.",
      action: "Open the PDF ↗",
      href: LINKS.catalogue,
    },
  ];
  return (
    <section ref={ref} className="border-y border-white/10 bg-[#0b0d10] text-white">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 md:grid-cols-2 md:px-8">
        <div>
          <Kicker>Our commitment</Kicker>
          <h2 data-reveal className="mt-4 font-display text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[0.95]">
            Total customer satisfaction.
          </h2>
          <ul className="mt-8">
            {commitmentList.map((t) => (
              <li key={t} data-reveal className="flex gap-4 border-t border-white/10 py-5">
                <svg viewBox="0 0 24 24" className="mt-1 h-5 w-5 shrink-0 text-[#d4894a]" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M3 12h15M12 5l7 7-7 7" />
                </svg>
                <span className="text-[17px] leading-snug text-white/85">{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid content-center gap-3 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
          {tiles.map((t) => {
            const inner = (
              <>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#d4894a]">{t.kicker}</span>
                <span className="mt-3 block font-display text-3xl font-semibold leading-none">{t.title}</span>
                <span className="mt-3 block text-[13px] leading-relaxed text-white/60">{t.text}</span>
                <span className="mt-6 block text-[12px] text-white/85">{t.action}</span>
              </>
            );
            const cls =
              "group relative flex h-full flex-col border border-white/12 bg-gradient-to-b from-white/[0.04] to-transparent p-5 text-left transition hover:border-[#d4894a]/70";
            return t.href ? (
              <motion.a
                key={t.key}
                href={t.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -6 }}
                className={cls}
              >
                {inner}
              </motion.a>
            ) : (
              <motion.button key={t.key} type="button" onClick={t.onClick} whileHover={{ y: -6 }} className={cls}>
                {inner}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function StatsBand() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".stat-num").forEach((el) => {
        const end = Number(el.dataset.end);
        const o = { n: 0 };
        ScrollTrigger.create({
          trigger: el,
          start: "top 92%",
          once: true,
          onEnter: () =>
            gsap.to(o, {
              n: end,
              duration: 1.8,
              ease: "power2.out",
              onUpdate: () => {
                el.textContent = String(Math.round(o.n));
              },
            }),
        });
      });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} className="bg-[#07080a] text-white">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-px bg-white/10 px-5 md:grid-cols-3 md:px-8 lg:grid-cols-6">
        {stats.map((s) => (
          <div key={s.label} className="bg-[#07080a] px-3 py-10">
            <div className="font-display text-5xl font-semibold text-[#d4894a]">
              <span className="stat-num" data-end={s.end}>
                0
              </span>
              {s.suffix}
            </div>
            <div className="mt-2 text-[12px] leading-snug text-white/55">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function PtfeAdvantages() {
  const [tab, setTab] = useState(advantages[0].id);
  const current = advantages.find((a) => a.id === tab) ?? advantages[0];
  return (
    <section className="bg-[#07080a] text-white">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-8">
        <Kicker>Why PTFE</Kicker>
        <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[0.95]">
          The advantages of PTFE as insulation on wires and cables.
        </h2>
        <div className="mt-10 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <div className="flex flex-wrap gap-2">
              {advantages.map((a) => (
                <button
                  key={a.id}
                  onClick={() => setTab(a.id)}
                  className={cn(
                    "border px-4 py-2 text-[13px] transition",
                    tab === a.id ? "border-[#d4894a] text-[#d4894a]" : "border-white/15 text-white/55 hover:text-white",
                  )}
                >
                  {a.label}
                </button>
              ))}
            </div>
            <div className="relative mt-8 grid aspect-square max-w-[360px] place-items-center">
              <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full -rotate-90">
                <circle cx="100" cy="100" r="86" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <motion.circle
                  key={current.id}
                  cx="100"
                  cy="100"
                  r="86"
                  fill="none"
                  stroke="#d4894a"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                />
                <circle cx="100" cy="100" r="70" fill="none" stroke="rgba(255,255,255,0.06)" strokeDasharray="2 5" />
              </svg>
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.3 }}
                  className="text-center"
                >
                  <div className="font-display text-6xl font-semibold text-white md:text-7xl">{current.big}</div>
                  <div className="mt-2 text-[12px] uppercase tracking-[0.18em] text-white/50">{current.note}</div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <AnimatePresence mode="wait">
            <motion.ul
              key={current.id}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0 }}
              variants={{ show: { transition: { staggerChildren: 0.08 } } }}
              className="self-center"
            >
              {current.points.map((p) => (
                <motion.li
                  key={p}
                  variants={{ hidden: { opacity: 0, x: 24 }, show: { opacity: 1, x: 0 } }}
                  className="flex gap-4 border-t border-white/10 py-5"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#d4894a]" />
                  <span className="text-[17px] leading-snug text-white/80">{p}</span>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export function KeyApplications() {
  const [on, setOn] = useState(keyApplications[0].id);
  return (
    <section className="border-t border-white/10 bg-[#0b0d10] text-white">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-8">
        <Kicker>Key applications</Kicker>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-2xl font-display text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[0.95]">
            Where the wire has to survive.
          </h2>
          <p className="max-w-sm text-sm text-white/55">Wires, cables and sleeves used across these industries.</p>
        </div>
        <div className="mt-10 flex flex-col gap-2 lg:h-[520px] lg:flex-row">
          {keyApplications.map((t) => (
            <button
              key={t.id}
              onClick={() => setOn(t.id)}
              onMouseEnter={() => setOn(t.id)}
              className={cn(
                "group relative min-h-[220px] overflow-hidden text-left transition-[flex-grow] duration-700 ease-out lg:min-h-0 lg:flex-1 lg:basis-0",
                on === t.id && "lg:flex-[3.2]",
              )}
            >
              <img
                src={t.img}
                alt=""
                loading="lazy"
                className={cn(
                  "absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105",
                  on === t.id ? "opacity-85" : "opacity-45",
                )}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-display text-2xl font-semibold leading-none">{t.title}</h3>
                <AnimatePresence>
                  {on === t.id && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden pt-2 text-sm text-white/75"
                    >
                      {t.text}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </button>
          ))}
        </div>
        <div className="mt-8">
          <p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-white/40">
            Additional industrial applications
          </p>
          <div className="flex flex-wrap gap-2">
            {alsoSpecifiedFor.map((item) => (
              <span key={item} className="border border-white/12 px-3 py-1.5 text-[12px] text-white/60">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Process() {
  const ref = useRef<HTMLElement>(null);
  const list = useRef<HTMLOListElement>(null);
  useGSAP(
    () => {
      gsap.to(".proc-line", {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: list.current, start: "top 70%", end: "bottom 60%", scrub: true },
      });
      gsap.utils.toArray<HTMLElement>(".proc-step").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0.25, x: 18 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 78%", toggleActions: "play none none reverse" },
          },
        );
      });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} className="bg-[#07080a] text-white">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 md:grid-cols-[0.8fr_1.2fr] md:px-8">
        <div className="md:sticky md:top-28 md:self-start">
          <Kicker>How a reel is made</Kicker>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,4.6vw,4rem)] font-semibold leading-[0.95]">
            From copper to a proved reel.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/60">
            Only superior grade raw materials are used. They come from reliable sources and renowned brands.
          </p>
          <ul className="mt-6 space-y-3">
            {rawMaterials.map((m) => (
              <li key={m.name} className="flex gap-4 border-t border-white/10 pt-3">
                <span className="w-24 shrink-0 font-display text-xl text-[#d4894a]">{m.name}</span>
                <span className="text-sm text-white/60">{m.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <ol ref={list} className="relative">
          <span className="absolute bottom-0 left-[19px] top-0 w-px bg-white/10" />
          <span className="proc-line absolute bottom-0 left-[19px] top-0 w-px origin-top scale-y-0 bg-[#d4894a]" />
          {steps.map((s) => (
            <li key={s.n} className="proc-step relative grid grid-cols-[40px_1fr] gap-5 pb-12">
              <span className="relative z-10 grid h-10 w-10 place-items-center border border-[#d4894a]/70 bg-[#07080a] text-[12px] tracking-[0.14em] text-[#d4894a]">
                {s.n}
              </span>
              <div className="pt-1">
                <h3 className="font-display text-3xl font-semibold leading-none">{s.title}</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-white/60">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

type ExportRoute = {
  name: string;
  code: string;
  region: string;
  lon: number;
  lat: number;
  distance: string;
};

const EXPORT_ROUTES: ExportRoute[] = [
  { name: "United States", code: "US", region: "North America", lon: -88, lat: 39, distance: "12,100 km" },
  { name: "Finland", code: "FI", region: "Northern Europe", lon: 25.5, lat: 61.5, distance: "5,300 km" },
  { name: "France", code: "FR", region: "Western Europe", lon: 2.3, lat: 47.5, distance: "6,600 km" },
  { name: "Spain", code: "ES", region: "Southern Europe", lon: -3.7, lat: 40.4, distance: "7,300 km" },
  { name: "Saudi Arabia", code: "SA", region: "Middle East", lon: 45, lat: 24, distance: "3,200 km" },
  { name: "UAE", code: "AE", region: "Middle East", lon: 55.3, lat: 25.2, distance: "2,200 km" },
  { name: "Nepal", code: "NP", region: "South Asia", lon: 85.3, lat: 27.7, distance: "800 km" },
  { name: "Bangladesh", code: "BD", region: "South Asia", lon: 90.4, lat: 23.8, distance: "1,400 km" },
  { name: "Sri Lanka", code: "LK", region: "South Asia", lon: 80.2, lat: 7.5, distance: "2,400 km" },
  { name: "Malaysia", code: "MY", region: "Southeast Asia", lon: 102, lat: 3.5, distance: "3,700 km" },
];

const HUB = { name: "Ghaziabad", lon: 77.45, lat: 28.67 };

/** Projects geographic (lon, lat) into the 840x420 SVG viewport matching Natural Earth bounds. */
function projectCoord(lon: number, lat: number): [number, number] {
  const minLon = -128;
  const maxLon = 138;
  const minLat = -12;
  const maxLat = 72;
  const x = ((lon - minLon) / (maxLon - minLon)) * 840;
  const y = ((maxLat - lat) / (maxLat - minLat)) * 420;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

export function ExportLanes() {
  const ref = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<string>(EXPORT_ROUTES[0].name);
  const activeRoute = EXPORT_ROUTES.find((r) => r.name === selected) ?? EXPORT_ROUTES[0];
  const [hx, hy] = projectCoord(HUB.lon, HUB.lat);

  const routes = EXPORT_ROUTES.map((r) => {
    const [tx, ty] = projectCoord(r.lon, r.lat);
    const dx = tx - hx;
    const dy = ty - hy;
    const dist = Math.hypot(dx, dy);
    const cx = (hx + tx) / 2;
    const cy = Math.min(hy, ty) - Math.min(85, Math.max(24, dist * 0.22));
    return { ...r, tx, ty, path: `M ${hx} ${hy} Q ${cx} ${cy} ${tx} ${ty}` };
  });

  useGSAP(
    () => {
      const lanes = gsap.utils.toArray<SVGGeometryElement>(".lane");
      lanes.forEach((l) => {
        const len = l.getTotalLength();
        gsap.set(l, { strokeDasharray: len, strokeDashoffset: len });
      });
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".lane-svg", start: "top 75%", once: true } });
      tl.to(".lane", { strokeDashoffset: 0, duration: 1.2, stagger: 0.06, ease: "power2.out" })
        .from(".lane-node", { scale: 0, opacity: 0, duration: 0.45, stagger: 0.05, ease: "back.out(2)" }, 0.3);
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="border-t border-white/10 bg-[#0b0d10] text-white">
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 py-24 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12 md:px-8">
        <div>
          <Kicker>Export</Kicker>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,4.6vw,4rem)] font-semibold leading-[0.95]">
            From Ghaziabad to ten countries and counting.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/65">
            PTFE insulated wires are exported to Finland, UAE, Malaysia, Sri Lanka, Bangladesh, the United States,
            Spain and France, with supply to Nepal and Saudi Arabia as well. Domestic customers are spread across India
            and include public and private sector power plants and steel plants.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-2">
            {EXPORT_ROUTES.map((r) => {
              const isSelected = r.name === selected;
              return (
                <button
                  key={r.name}
                  type="button"
                  onMouseEnter={() => setSelected(r.name)}
                  onClick={() => setSelected(r.name)}
                  className={cn(
                    "group flex items-center justify-between border px-3.5 py-2.5 text-left transition",
                    isSelected
                      ? "border-[#d4894a] bg-[#d4894a]/10 text-white"
                      : "border-white/10 bg-white/[0.015] text-white/65 hover:border-white/25 hover:text-white",
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        "font-display text-[11px] tracking-[0.14em]",
                        isSelected ? "text-[#d4894a]" : "text-white/35 group-hover:text-white/60",
                      )}
                    >
                      {r.code}
                    </span>
                    <span className="text-[13px]">{r.name}</span>
                  </span>
                  <span className={cn("text-[11px]", isSelected ? "text-[#d4894a]" : "text-white/25")}>›</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-3 gap-px border border-white/10 bg-white/10">
            {[
              ["10", "Export markets"],
              ["IEC", "Import-export code"],
              ["100%", "Tested dispatch"],
            ].map(([val, lbl]) => (
              <div key={lbl} className="bg-[#0b0d10] px-3 py-3">
                <div className="font-display text-xl text-[#d4894a]">{val}</div>
                <div className="mt-0.5 text-[11px] text-white/45">{lbl}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-white/10 bg-[#07080a] p-4 md:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 text-[10px] uppercase tracking-[0.2em] text-white/45">
            <span>Origin · Ghaziabad Works (28.67° N, 77.45° E)</span>
            <span className="flex items-center gap-2 text-[#d4894a]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d4894a] animate-pulse" />
              Global Export Corridors
            </span>
          </div>

          <div className="relative overflow-hidden bg-[#060709]">
            <svg
              viewBox="0 0 840 420"
              className="lane-svg w-full select-none"
              role="img"
              aria-label="Global export corridors from Ghaziabad, India"
            >
              {/* Graticule grid */}
              {[70, 140, 210, 280, 350].map((y) => (
                <line key={`h-${y}`} x1="0" y1={y} x2="840" y2={y} stroke="rgba(255,255,255,0.035)" strokeWidth="1" />
              ))}
              {[120, 240, 360, 480, 600, 720].map((x) => (
                <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="420" stroke="rgba(255,255,255,0.035)" strokeWidth="1" />
              ))}

              {/* Natural Earth landmasses */}
              {WORLD_LAND_PATHS.map((d, i) => (
                <path
                  key={i}
                  d={d}
                  fill="#12161e"
                  stroke="rgba(232,238,243,0.12)"
                  strokeWidth="0.7"
                  strokeLinejoin="round"
                />
              ))}

              {/* Export route arcs */}
              {routes.map((r) => {
                const isSelected = r.name === selected;
                return (
                  <g key={r.name}>
                    <path
                      d={r.path}
                      fill="none"
                      stroke={isSelected ? "rgba(212,137,74,0.85)" : "rgba(212,137,74,0.22)"}
                      strokeWidth={isSelected ? 1.8 : 1}
                      className="lane transition-all duration-300"
                    />
                    {isSelected && (
                      <path
                        d={r.path}
                        fill="none"
                        stroke="#f6c79a"
                        strokeWidth="2"
                        strokeDasharray="4 14"
                        className="lane-flow"
                      />
                    )}
                  </g>
                );
              })}

              {/* Destination nodes */}
              {routes.map((r) => {
                const isSelected = r.name === selected;
                return (
                  <g
                    key={`${r.name}-node`}
                    className="cursor-pointer"
                    onMouseEnter={() => setSelected(r.name)}
                    onClick={() => setSelected(r.name)}
                  >
                    <circle cx={r.tx} cy={r.ty} r={14} fill="transparent" />
                    {isSelected && (
                      <circle
                        cx={r.tx}
                        cy={r.ty}
                        r={10}
                        fill="rgba(212,137,74,0.16)"
                        stroke="rgba(212,137,74,0.65)"
                        strokeWidth="1"
                      />
                    )}
                    <circle
                      className="lane-node"
                      cx={r.tx}
                      cy={r.ty}
                      r={isSelected ? 4.5 : 3.2}
                      fill={isSelected ? "#d4894a" : "#07080a"}
                      stroke="#d4894a"
                      strokeWidth={isSelected ? 1.8 : 1.3}
                    />
                  </g>
                );
              })}

              {/* Active route callout badge */}
              {(() => {
                const r = routes.find((item) => item.name === selected) ?? routes[0];
                const pillW = 128;
                const placeLeft = r.tx > 650 || (r.tx > hx && r.ty < hy + 30 && r.ty > hy - 30);
                const rawX = placeLeft ? r.tx - pillW - 12 : r.tx + 12;
                const boxX = Math.max(10, Math.min(840 - pillW - 10, rawX));
                const boxY = Math.max(18, Math.min(386, r.ty - 12));
                return (
                  <g pointerEvents="none">
                    <rect
                      x={boxX}
                      y={boxY}
                      width={pillW}
                      height="24"
                      rx="2"
                      fill="rgba(7,8,10,0.94)"
                      stroke="rgba(212,137,74,0.65)"
                      strokeWidth="1"
                    />
                    <text
                      x={boxX + pillW / 2}
                      y={boxY + 15.5}
                      textAnchor="middle"
                      fill="#e8eef3"
                      fontSize="11"
                      fontFamily="Outfit, sans-serif"
                      letterSpacing="0.06em"
                    >
                      {r.code} · {r.name}
                    </text>
                  </g>
                );
              })()}

              {/* Ghaziabad Origin Hub */}
              <circle className="lane-node" cx={hx} cy={hy} r="14" fill="#d4894a" fillOpacity="0.16" stroke="rgba(212,137,74,0.55)" strokeWidth="1" />
              <circle className="lane-node" cx={hx} cy={hy} r="4.5" fill="#d4894a" />
              <g pointerEvents="none">
                <rect
                  x={hx - 88}
                  y={hy - 30}
                  width="76"
                  height="18"
                  rx="2"
                  fill="rgba(7,8,10,0.88)"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="0.8"
                />
                <text
                  x={hx - 50}
                  y={hy - 17.5}
                  textAnchor="middle"
                  fill="#e8eef3"
                  fontSize="9"
                  fontFamily="Syne, sans-serif"
                  letterSpacing="1.6"
                >
                  GHAZIABAD
                </text>
              </g>
            </svg>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">Selected Corridor</div>
              <div className="mt-0.5 font-display text-lg text-white">
                Ghaziabad (IN) <span className="text-[#d4894a]">→</span> {activeRoute.name} ({activeRoute.code})
              </div>
            </div>
            <div className="flex items-center gap-6 text-[12px] text-white/65">
              <div>
                <span className="block text-[10px] uppercase tracking-[0.18em] text-white/40">Region</span>
                <span>{activeRoute.region}</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-[0.18em] text-white/40">Approx. Span</span>
                <span className="text-[#d4894a]">{activeRoute.distance}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DirectorTeaser() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-black text-white">
      <img src={photos.spool} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/40" />
      <div className="relative mx-auto max-w-[1100px] px-5 py-28 md:px-8">
        <span className="font-display text-8xl leading-none text-[#d4894a]/60">“</span>
        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="-mt-8 font-display text-[clamp(2rem,4.6vw,3.8rem)] font-medium leading-[1.05] tracking-[-0.02em]"
        >
          Our business processes begin and end with the customers.
        </motion.blockquote>
        <p className="mt-8 text-[11px] uppercase tracking-[0.24em] text-white/50">CA Pankaj Agarwal · Director’s message</p>
        <div className="mt-8">
          <LinkButton to="/directors-message" variant="ghost">
            Read the full message ›
          </LinkButton>
        </div>
      </div>
    </section>
  );
}

export function FAQ({ limit }: { limit?: number }) {
  const [open, setOpen] = useState<number | null>(0);
  const list = limit ? faqs.slice(0, limit) : faqs;
  return (
    <section className="bg-[#07080a] text-white">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 md:grid-cols-[0.7fr_1.3fr] md:px-8">
        <div>
          <Kicker>Questions</Kicker>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,4.6vw,4rem)] font-semibold leading-[0.95]">
            Asked before every first order.
          </h2>
        </div>
        <div>
          {list.map((f, i) => (
            <div key={f.q} className="border-b border-white/10">
              <button
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
              >
                <span className="font-display text-xl md:text-2xl">{f.q}</span>
                <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="text-2xl leading-none text-[#d4894a]">
                  +
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-2xl pb-5 text-[15px] leading-relaxed text-white/65">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="bg-[#07080a] px-5 pb-24 text-white md:px-8">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden border border-[#d4894a]/40 bg-gradient-to-br from-[#2a1a0e] via-[#14110d] to-[#07080a] p-8 md:p-14">
        <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#d4894a]/25 blur-[90px]" />
        <div className="relative grid items-end gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <Kicker>Ready when you are</Kicker>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,5vw,4.4rem)] font-semibold leading-[0.95]">
              Specify the cable. We’ll price the reel.
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton to="/specify" variant="copper">
                Build an enquiry
              </LinkButton>
              <ExtLink href={LINKS.catalogue} variant="ghost">
                Download catalogue ↗
              </ExtLink>
              <LinkButton to="/contact" variant="ghost">
                Contact the works
              </LinkButton>
            </div>
          </div>
          <div className="text-sm leading-relaxed text-white/65">
            <p className="text-[11px] uppercase tracking-[0.2em] text-white/40">Direct line</p>
            <p className="mt-2 text-white/85">{contactInfo.person}</p>
            <a className="block hover:text-white" href={`tel:${contactInfo.mobiles[0].replace(/\s/g, "")}`}>
              {contactInfo.mobiles[0]}
            </a>
            <a className="block hover:text-white" href={`mailto:${contactInfo.emails[0]}`}>
              {contactInfo.emails[0]}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
