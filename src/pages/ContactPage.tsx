import { contactInfo, offices } from "../data";
import { ContactForm } from "../components/Contact";
import { PageHero } from "../components/PageHero";
import { Kicker } from "../components/ui";

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact us"
        title="Write to the works."
        intro={`Contact person: ${contactInfo.person}. Describe what the cable must survive and attach the lines you have specified.`}
        crumbs={[{ label: "Contact" }]}
      />
      <section className="bg-[#07080a] text-white">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 md:grid-cols-2 md:px-8">
          <div className="border border-white/10 p-6 md:p-8">
            <Kicker>Enquiry</Kicker>
            <h2 className="mb-6 mt-3 font-display text-4xl font-semibold leading-none">Compose an enquiry.</h2>
            <ContactForm />
          </div>
          <div className="space-y-8">
            <div>
              <Kicker>Offices</Kicker>
              <div className="mt-4 grid gap-3">
                {offices.map((o) => (
                  <div key={o.id} className="border border-white/10 p-5">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">{o.sub}</p>
                    <h3 className="mt-1 font-display text-2xl">{o.label}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">
                      {o.lines.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </p>
                    <a
                      className="mt-4 inline-block text-[13px] text-[#d4894a]"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.query)}`}
                    >
                      Open in Maps ↗
                    </a>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <Kicker>Direct</Kicker>
              <dl className="mt-4 divide-y divide-white/10 border-y border-white/10 text-sm">
                <div className="grid gap-1 py-3 sm:grid-cols-[110px_1fr]">
                  <dt className="text-white/40">Contact</dt>
                  <dd>{contactInfo.person}</dd>
                </div>
                <div className="grid gap-1 py-3 sm:grid-cols-[110px_1fr]">
                  <dt className="text-white/40">Mobile</dt>
                  <dd>
                    {contactInfo.mobiles.map((m) => (
                      <a key={m} className="mr-4 hover:text-[#d4894a]" href={`tel:${m.replace(/\s/g, "")}`}>
                        {m}
                      </a>
                    ))}
                  </dd>
                </div>
                <div className="grid gap-1 py-3 sm:grid-cols-[110px_1fr]">
                  <dt className="text-white/40">Phone</dt>
                  <dd>
                    <a className="hover:text-[#d4894a]" href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}>
                      {contactInfo.phone}
                    </a>
                  </dd>
                </div>
                <div className="grid gap-1 py-3 sm:grid-cols-[110px_1fr]">
                  <dt className="text-white/40">Email</dt>
                  <dd className="space-y-1">
                    {contactInfo.emails.map((m) => (
                      <a key={m} className="block hover:text-[#d4894a]" href={`mailto:${m}`}>
                        {m}
                      </a>
                    ))}
                  </dd>
                </div>
              </dl>
              <p className="mt-4 text-[13px] leading-relaxed text-white/50">
                Products are marketed directly against specific purchase orders, so the works confirms the specification
                with you before quoting.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
