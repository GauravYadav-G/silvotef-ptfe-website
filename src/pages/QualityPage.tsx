import { LINKS, packaging, strengths } from "../data";
import { PageHero } from "../components/PageHero";
import { Standards, TempDuty, TestGrid, VoltageGauge } from "../components/Quality";
import { CtaBand, Process, PtfeAdvantages } from "../components/Sections";
import { ExtLink, Kicker } from "../components/ui";

export default function QualityPage() {
  return (
    <>
      <PageHero
        kicker="Quality"
        title="Proved before it ships."
        intro="Reliability is built into the product by comprehensive testing and analysis. 100% of production goes through quality testing before final dispatch."
        crumbs={[{ label: "Quality" }]}
        aside={
          <div className="border border-white/15 bg-black/40 p-6 backdrop-blur">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#d4894a]">Certified</p>
            <p className="mt-2 font-display text-4xl font-semibold leading-none">ISO 9001</p>
            <p className="mt-3 text-sm text-white/60">And LCSO approval norms for defence electronics.</p>
          </div>
        }
      />

      <section className="bg-[#0b0d10] text-white">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-20 md:grid-cols-2 md:px-8">
          <div>
            <Kicker>Quality system</Kicker>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[0.98] md:text-5xl">
              An ISO 9001 certified company.
            </h2>
          </div>
          <div className="space-y-4 text-[16px] leading-relaxed text-white/70">
            <p>
              The company employs adequate operational technique with the available infrastructure to maintain the
              required quality of its products. It strictly follows the quality norms and guidelines mandated for LCSO
              approval for defence electronics equipment and systems.
            </p>
            <p>
              Products fulfil the Indian standard JSS-51034 and international standards like MIL-W-16878 and BS 3G 210.
              Modernized technology, a streamlined production process and timely delivery have helped set the benchmark,
              and repeat orders from customers confirm the manufacturing processes and quality standards followed.
            </p>
            <ExtLink href={LINKS.certificate} variant="ghost">
              View the certificate ↗
            </ExtLink>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#07080a] text-white">
        <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-8">
          <Kicker>Reliability testing</Kicker>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-[0.98] md:text-5xl">
            Twelve tests on every supply.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/60">
            Our products are used in high technology equipment and systems where reliability is of paramount
            importance. A test report is prepared and kept for records.
          </p>
          <div className="mt-8">
            <TestGrid />
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <VoltageGauge />
            <TempDuty />
          </div>
        </div>
      </section>

      <PtfeAdvantages />

      <section className="border-t border-white/10 bg-[#0b0d10] text-white">
        <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-8">
          <Kicker>Standards</Kicker>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-[0.98] md:text-5xl">
            The numbers on every datasheet.
          </h2>
          <div className="mt-8">
            <Standards />
          </div>
        </div>
      </section>

      <section className="bg-[#07080a] text-white">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 md:grid-cols-2 md:px-8">
          <div>
            <Kicker>Our strengths</Kicker>
            <ul className="mt-5 border-t border-white/10">
              {strengths.map((s) => (
                <li key={s} className="flex gap-4 border-b border-white/10 py-4 text-[16px] text-white/80">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#d4894a]" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Kicker>Storage, packaging & transportation</Kicker>
            <p className="mt-5 text-[16px] leading-relaxed text-white/70">
              In a highly competitive global market, safe storage, transportation and delivery are part of quality.
            </p>
            <ul className="mt-5 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
              {packaging.map((p) => (
                <li key={p} className="bg-[#07080a] p-4 text-sm text-white/70">
                  {p}
                </li>
              ))}
            </ul>
            <Kicker className="mt-10">Customer satisfaction</Kicker>
            <p className="mt-4 text-[16px] leading-relaxed text-white/70">
              Continuous growth along with satisfied customers is the main motive: continual improvement of products
              and services through extensive research and development, with repeat orders as the proof.
            </p>
          </div>
        </div>
      </section>

      <Process />
      <CtaBand />
    </>
  );
}
