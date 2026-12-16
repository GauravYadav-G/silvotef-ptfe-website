import { useState } from "react";
import { contactInfo, isEmail, mainNav, families } from "../data";
import { useSite } from "../context";
import { Link } from "../router";
import { Button, Field, OfficialLogo, fieldClass } from "./ui";

export function ContactForm() {
  const { lines, notify, go } = useSite();
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [refCode, setRefCode] = useState("");

  const brief = () => {
    const items = lines
      .map(
        (l, i) =>
          `${i + 1}. ${l.family} | ${l.voltage} | ${l.conductor} | ${l.construction} | ${l.colour} | ${l.length}${l.note ? ` | ${l.note}` : ""}`,
      )
      .join("\n");
    return `Silvotef enquiry ${refCode}\n${name}${company ? `, ${company}` : ""}\n${email} ${phone}\n\n${message}\n\nLines:\n${items || "(none yet)"}`;
  };

  if (refCode) {
    return (
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#3b8ee0]">Enquiry composed</p>
        <h3 className="mt-3 font-display text-4xl">{refCode}</h3>
        <p className="mt-3 text-sm leading-relaxed text-white/65">
          This brief lives in your browser. Open your mail client to send it to the works — it is not transmitted until
          you do.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            className="inline-block bg-[#2878c0] px-5 py-2.5 text-[13px] text-white hover:bg-[#3b8ee0]"
            href={`mailto:${contactInfo.emails[0]}?subject=${encodeURIComponent(`Silvotef enquiry ${refCode}`)}&body=${encodeURIComponent(brief())}`}
          >
            Email this enquiry
          </a>
          <button onClick={() => setRefCode("")} className="text-[13px] text-white/55">
            Edit
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (name.trim().length < 2) return setError("A name, please.");
        if (!isEmail(email)) return setError("That email does not look complete.");
        setError("");
        const code = `SV-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
        setRefCode(code);
        notify(`Enquiry ${code} ready to send.`);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name">
          <input className={fieldClass} value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
        <Field label="Company">
          <input className={fieldClass} value={company} onChange={(e) => setCompany(e.target.value)} />
        </Field>
        <Field label="Email">
          <input className={fieldClass} value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <Field label="Phone">
          <input className={fieldClass} value={phone} onChange={(e) => setPhone(e.target.value)} />
        </Field>
      </div>
      <Field label="What the cable must survive">
        <textarea
          className={`${fieldClass} min-h-24 resize-none`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </Field>
      <button type="button" onClick={() => go("/specify")} className="text-[13px] text-[#3b8ee0]">
        {lines.length
          ? `${lines.length} line${lines.length > 1 ? "s" : ""} will be attached ›`
          : "No lines attached — specify one first ›"}
      </button>
      {error && <p className="text-sm text-[#e08a8a]">{error}</p>}
      <div>
        <Button type="submit" variant="copper">
          Compose enquiry
        </Button>
      </div>
    </form>
  );
}

export function Footer() {
  const { open } = useSite();
  return (
    <footer className="border-t border-white/10 bg-black text-white">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 md:grid-cols-12 md:px-8">
        <div className="md:col-span-4">
          <OfficialLogo imgClassName="h-8" />
          <div className="mt-3 font-display text-[13px] tracking-[0.34em]">SILVOTEF</div>
          <div className="mt-1 text-[9px] tracking-[0.28em] text-white/45">PTFE ELECTRONICS (P) LTD.</div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">
            Manufacturer and exporter of high voltage, high temperature and high frequency specialty PTFE wires,
            cables and sleeves. Ghaziabad, Uttar Pradesh, India.
          </p>
        </div>
        <div className="md:col-span-2">
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/40">Pages</p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {mainNav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/specify" className="hover:text-white">
                Specify a cable
              </Link>
            </li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/40">Products</p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {families.map((f) => (
              <li key={f.id}>
                <Link to={`/products/${f.id}`} className="hover:text-white">
                  {f.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/40">Contact</p>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            {contactInfo.person}
            <br />
            <a href={`tel:${contactInfo.mobiles[0].replace(/\s/g, "")}`}>{contactInfo.mobiles[0]}</a>
            <br />
            <a href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}>{contactInfo.phone}</a>
            <br />
            <a className="underline decoration-white/25" href={`mailto:${contactInfo.emails[0]}`}>
              {contactInfo.emails[0]}
            </a>
          </p>
          <button onClick={() => open({ type: "enquiry" })} className="mt-5 text-[12px] text-[#3b8ee0]">
            Open your enquiry ›
          </button>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-4 text-[11px] text-white/40 md:px-8">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3">
          <span className="flex flex-wrap gap-x-3">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span>|</span>
            <Link to="/profile" className="hover:text-white">
              About
            </Link>
            <span>|</span>
            <Link to="/contact" className="hover:text-white">
              Contact Us
            </Link>
            <span>|</span>
            <Link to="/policy" className="hover:text-white">
              Policy
            </Link>
            <span>|</span>
            <Link to="/sitemap" className="hover:text-white">
              Site Map
            </Link>
          </span>
          <span>© {new Date().getFullYear()} PTFE Electronics (P) Ltd. · *Teflon is a registered trademark of Chemours</span>
        </div>
      </div>
    </footer>
  );
}
