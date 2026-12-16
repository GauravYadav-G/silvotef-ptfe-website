import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { alsoSupplied, families, familyGroups, standards } from "../data";
import { useSite } from "../context";
import { Link } from "../router";
import { cn } from "../utils/cn";
import { CableArt } from "../components/CableArt";
import { PageHero } from "../components/PageHero";
import { VoltageGauge } from "../components/Quality";
import { CtaBand, FAQ } from "../components/Sections";
import { Kicker, LinkButton } from "../components/ui";
import { NotFound } from "./Info";

export function ProductsIndex() {
  const [group, setGroup] = useState<(typeof familyGroups)[number]>("All");
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return families.filter((f) => {
      if (group !== "All" && f.group !== group) return false;
      if (!needle) return true;
      return `${f.name} ${f.summary} ${f.uses} ${f.standards.join(" ")}`.toLowerCase().includes(needle);
    });
  }, [group, q]);

  return (
    <>
      <PageHero
        kicker="Products"
        title="The PTFE range."
        intro="Hook-up wires to coaxial cable, all insulated in PTFE and built to MIL-W-16878, BS 3G 210 and JSS 51034. Choose a family to see its construction, specification and standards."
        crumbs={[{ label: "Products" }]}
      />
      <section className="bg-[#0b0d10] text-white">
        <div className="mx-auto max-w-[1400px] px-5 py-14 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {familyGroups.map((g) => (
                <button
                  key={g}
                  onClick={() => setGroup(g)}
                  className={cn(
                    "border px-3 py-1.5 text-[12px]",
                    group === g ? "border-[#d4894a] text-[#d4894a]" : "border-white/15 text-white/55 hover:text-white",
                  )}
                >
                  {g}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-3 border-b border-white/20 pb-1">
              <span className="text-[11px] uppercase tracking-[0.18em] text-white/40">Search</span>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="thermocouple, JSS, shield…"
                className="w-56 bg-transparent py-1 text-sm outline-none placeholder:text-white/30"
                aria-label="Search products"
              />
            </label>
          </div>

          <motion.div layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((f) => (
                <motion.div
                  layout
                  key={f.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                >
                  <Link
                    to={`/products/${f.id}`}
                    className="group flex h-full flex-col border border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent transition hover:border-[#d4894a]/60"
                  >
                    <div className="relative aspect-[5/4] overflow-hidden bg-[#0a0c0f]">
                      <img
                        src={f.img}
                        alt={f.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#d4894a]">{f.group}</p>
                      <h3 className="mt-2 font-display text-2xl font-semibold leading-tight">{f.name}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-white/60">{f.summary}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {f.standards.slice(0, 3).map((s) => (
                          <span key={s} className="border border-white/12 px-2 py-1 text-[11px] text-white/55">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          {list.length === 0 && (
            <p className="mt-10 text-white/60">
              Nothing matches “{q}”. Try a standard such as JSS, or a family such as coaxial. Custom constructions are
              designed to order — <Link to="/contact" className="text-[#d4894a]">write to the works</Link>.
            </p>
          )}

          <div className="mt-16">
            <Kicker>Compare</Kicker>
            <div className="mt-4 overflow-x-auto border border-white/10">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="text-[11px] uppercase tracking-[0.16em] text-white/40">
                  <tr>
                    <th className="px-4 py-3 font-normal">Family</th>
                    <th className="px-4 py-3 font-normal">Temperature</th>
                    <th className="px-4 py-3 font-normal">Voltage</th>
                    <th className="px-4 py-3 font-normal">Standards</th>
                  </tr>
                </thead>
                <tbody>
                  {families.map((f) => (
                    <tr key={f.id} className="border-t border-white/10 transition hover:bg-white/[0.03]">
                      <td className="px-4 py-3">
                        <Link to={`/products/${f.id}`} className="text-white hover:text-[#d4894a]">
                          {f.name}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-white/65">{f.temp}</td>
                      <td className="px-4 py-3 text-white/65">{f.voltage}</td>
                      <td className="px-4 py-3 text-white/65">{f.standards.join(" · ")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-14">
            <Kicker>Also supplied</Kicker>
            <div className="mt-4 flex flex-wrap gap-2">
              {alsoSupplied.map((a) => (
                <span key={a} className="border border-white/12 px-3 py-1.5 text-[13px] text-white/65">
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

export function ProductDetail({ id }: { id: string }) {
  const { open } = useSite();
  const [viewMode, setViewMode] = useState<"photo" | "section">("photo");
  const idx = families.findIndex((f) => f.id === id);
  if (idx < 0) return <NotFound />;
  const f = families[idx];
  const prev = families[(idx - 1 + families.length) % families.length];
  const next = families[(idx + 1) % families.length];
  const related = families.filter((x) => x.id !== f.id && x.group === f.group).concat(families.filter((x) => x.group !== f.group)).slice(0, 3);
  const tested = ["hookup", "multicore", "sheathed", "hv"].includes(f.id);
  const matched = standards.filter((s) => f.standards.some((fs) => fs.replace(/\s/g, "").toLowerCase() === s.code.replace(/\s/g, "").toLowerCase()));

  return (
    <>
      <PageHero
        kicker={f.group}
        title={f.name}
        intro={f.summary}
        crumbs={[{ label: "Products", to: "/products" }, { label: f.short }]}
        aside={
          <div className="mx-auto w-full max-w-[360px]">
            <div className="overflow-hidden border border-white/10 bg-[#0a0c0f]">
              {viewMode === "photo" ? (
                <img src={f.img} alt={f.name} className="aspect-[5/4] w-full object-cover" />
              ) : (
                <div className="grid aspect-[5/4] place-items-center p-6">
                  <CableArt kind={f.id} className="w-full max-w-[240px]" />
                </div>
              )}
            </div>
            <div className="mt-2.5 flex justify-end gap-1.5">
              {(
                [
                  ["photo", "Product view"],
                  ["section", "Cross-section"],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setViewMode(mode)}
                  className={cn(
                    "border px-2.5 py-1 text-[11px] tracking-[0.08em] transition",
                    viewMode === mode
                      ? "border-[#d4894a] text-[#d4894a]"
                      : "border-white/15 text-white/50 hover:text-white",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        }
      />
      <section className="bg-[#0b0d10] text-white">
        <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-8">
          <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-3">
            {[
              ["Temperature", f.temp],
              ["Voltage", f.voltage],
              ["Standards", f.standards.join(" · ")],
            ].map(([k, v]) => (
              <div key={k} className="bg-[#0b0d10] p-6">
                <div className="text-[11px] uppercase tracking-[0.18em] text-white/40">{k}</div>
                <div className="mt-2 font-display text-2xl leading-tight text-[#d4894a]">{v}</div>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Kicker>Specification</Kicker>
              <dl className="mt-4 border-t border-white/10">
                {f.specs.map(([k, v]) => (
                  <div key={k} className="grid gap-1 border-b border-white/10 py-4 sm:grid-cols-[180px_1fr]">
                    <dt className="text-[12px] uppercase tracking-[0.14em] text-white/40">{k}</dt>
                    <dd className="text-[15px] text-white/80">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                <LinkButton to={`/specify?family=${f.id}`} variant="copper">
                  Specify this family
                </LinkButton>
                <LinkButton to="/contact" variant="ghost">
                  Ask the works
                </LinkButton>
              </div>
            </div>
            <div>
              <Kicker>Construction</Kicker>
              <ul className="mt-4 space-y-3">
                {f.build.map((b) => (
                  <li key={b} className="flex gap-3 text-[15px] text-white/75">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#d4894a]" />
                    {b}
                  </li>
                ))}
              </ul>
              <Kicker className="mt-10">Typical use</Kicker>
              <p className="mt-3 text-[15px] leading-relaxed text-white/70">{f.uses}</p>
              {matched.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-2">
                  {matched.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => open({ type: "standard", id: s.id })}
                      className="border border-white/15 px-3 py-1.5 text-[12px] text-white/70 transition hover:border-[#d4894a] hover:text-[#d4894a]"
                    >
                      About {s.code} ›
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {tested && (
            <div className="mt-16 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <Kicker>Tested before dispatch</Kicker>
                <h2 className="mt-3 font-display text-4xl font-semibold leading-none">Spark & dielectric.</h2>
                <p className="mt-4 text-sm leading-relaxed text-white/60">
                  ET, E and EE constructions are proved at the published spark and dielectric voltages. 100% of
                  production is tested and the report is kept.
                </p>
              </div>
              <VoltageGauge />
            </div>
          )}

          <div className="mt-20">
            <Kicker>Related families</Kicker>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.id}
                  to={`/products/${r.id}`}
                  className="group flex items-center gap-5 border border-white/10 p-4 transition hover:border-[#d4894a]/60"
                >
                  <CableArt kind={r.id} className="h-20 w-20 shrink-0 transition group-hover:scale-110" />
                  <span>
                    <span className="block text-[11px] uppercase tracking-[0.16em] text-[#d4894a]">{r.group}</span>
                    <span className="mt-1 block font-display text-xl leading-tight">{r.name}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-6 text-sm">
            <Link to={`/products/${prev.id}`} className="text-white/60 transition hover:text-white">
              ‹ {prev.short}
            </Link>
            <Link to="/products" className="text-white/40 hover:text-white">
              All products
            </Link>
            <Link to={`/products/${next.id}`} className="text-white/60 transition hover:text-white">
              {next.short} ›
            </Link>
          </div>
        </div>
      </section>
      <FAQ limit={4} />
      <CtaBand />
    </>
  );
}
