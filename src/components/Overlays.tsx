import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { extraLinks, families, mainNav, standards } from "../data";
import { useSite } from "../context";
import { Link } from "../router";
import { Button, OfficialLogo } from "./ui";

const ease = [0.76, 0, 0.24, 1] as const;

export function Overlays() {
  const { overlay, close } = useSite();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  return (
    <AnimatePresence>
      {overlay && (
        <motion.div
          key={overlay.type + ("id" in overlay ? overlay.id : "")}
          className="fixed inset-0 z-[80]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button aria-label="Close" className="absolute inset-0 bg-black/70" onClick={close} />
          {overlay.type === "nav" ? (
            <NavPanel />
          ) : (
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.7, ease }}
              className="absolute right-0 top-0 flex h-full w-full flex-col bg-[#0c0e12] text-white md:w-[min(560px,100%)]"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 md:px-8">
                <span className="text-[11px] uppercase tracking-[0.2em] text-white/45">
                  {overlay.type === "enquiry" ? "Enquiry" : "Standard"}
                </span>
                <button onClick={close}>Close</button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-6 md:px-8">
                {overlay.type === "enquiry" && <EnquiryPanel />}
                {overlay.type === "standard" && <StandardPanel id={overlay.id} />}
              </div>
            </motion.aside>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function NavPanel() {
  const { close, open } = useSite();
  return (
    <motion.div
      initial={{ y: "-100%" }}
      animate={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.65, ease }}
      className="absolute inset-0 overflow-y-auto bg-[#060911] px-6 py-6 text-white"
    >
      <div className="flex items-center justify-between">
        <OfficialLogo imgClassName="h-7" />
        <button onClick={close}>Close</button>
      </div>
      <nav className="mt-8">
        {mainNav.map((item, i) => (
          <motion.div
            key={item.to}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i }}
            className="border-b border-white/10"
          >
            <Link to={item.to} onClick={close} className="block py-3 font-display text-4xl">
              {item.label}
            </Link>
          </motion.div>
        ))}
        <p className="mt-8 text-[11px] uppercase tracking-[0.2em] text-white/40">Products</p>
        <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-white/70">
          {families.map((f) => (
            <Link key={f.id} to={`/products/${f.id}`} onClick={close}>
              {f.short}
            </Link>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/60">
          {extraLinks.map((l) => (
            <Link key={l.to} to={l.to} onClick={close}>
              {l.label}
            </Link>
          ))}
        </div>
        <button onClick={() => open({ type: "enquiry" })} className="mt-8 text-sm text-[#3b8ee0]">
          Open enquiry
        </button>
      </nav>
    </motion.div>
  );
}

function EnquiryPanel() {
  const { lines, removeLine, clearLines, go } = useSite();
  if (lines.length === 0) {
    return (
      <div>
        <h3 className="font-display text-4xl font-semibold">The enquiry is empty.</h3>
        <p className="mt-3 text-sm text-white/60">
          Specify a family, a wall and a length. The works prices what you describe, not a guess.
        </p>
        <Button className="mt-6" onClick={() => go("/specify")}>
          Open the specifier
        </Button>
      </div>
    );
  }
  return (
    <div>
      <ul className="divide-y divide-white/10">
        {lines.map((line) => (
          <li key={line.id} className="py-4">
            <div className="flex justify-between gap-3">
              <h4 className="text-[15px]">{line.family}</h4>
              <button onClick={() => removeLine(line.id)} className="text-[12px] text-white/40">
                Remove
              </button>
            </div>
            <p className="mt-1 text-[13px] text-white/60">
              {line.voltage} · {line.conductor} · {line.construction} · {line.colour} · {line.length}
            </p>
            {line.note && <p className="mt-1 text-[13px] text-white/45">{line.note}</p>}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button variant="copper" onClick={() => go("/contact")}>
          Send with contact
        </Button>
        <Button variant="ghost" onClick={() => go("/specify")}>
          Add another line
        </Button>
        <button onClick={clearLines} className="text-[12px] text-white/45">
          Clear
        </button>
      </div>
    </div>
  );
}

function StandardPanel({ id }: { id: string }) {
  const standard = standards.find((s) => s.id === id);
  if (!standard) return null;
  return (
    <div>
      <p className="font-display text-4xl text-[#3b8ee0]">{standard.code}</p>
      <h3 className="mt-2 font-display text-3xl">{standard.title}</h3>
      <p className="mt-4 text-sm leading-relaxed text-white/70">{standard.text}</p>
    </div>
  );
}
