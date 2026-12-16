import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { families, mainNav } from "../data";
import { useSite } from "../context";
import { Link, usePath } from "../router";
import { cn } from "../utils/cn";
import { CableArt } from "./CableArt";
import { OfficialLogo, WireMark } from "./ui";

gsap.registerPlugin(ScrollTrigger);

export function Grain() {
  return <div className="grain" aria-hidden />;
}

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [hot, setHot] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const xTo = gsap.quickTo(dot.current, "x", { duration: 0.14, ease: "power3.out" });
    const yTo = gsap.quickTo(dot.current, "y", { duration: 0.14, ease: "power3.out" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.42, ease: "power3.out" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.42, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      const t = e.target as HTMLElement | null;
      setHot(Boolean(t?.closest("a, button, input, select, textarea")));
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className={cn("cursor-ring", hot && "is-hot")} />
    </>
  );
}

export function Progress() {
  const bar = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.to(bar.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 0.3 },
    });
  });
  return (
    <div className="fixed left-0 top-0 z-[60] h-px w-full bg-white/5">
      <div ref={bar} className="h-full origin-left scale-x-0 bg-[#3b8ee0]" />
    </div>
  );
}

export function Loader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [exit, setExit] = useState(false);
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    setExit(true);
    window.setTimeout(onDone, 800);
  };

  useEffect(() => {
    const safety = window.setTimeout(finish, 2800);
    return () => window.clearTimeout(safety);
  }, []);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    const obj = { n: 0 };
    gsap.to(obj, {
      n: 100,
      duration: 1.25,
      ease: "power2.inOut",
      onUpdate: () => setCount(Math.round(obj.n)),
      onComplete: finish,
    });
    const marks = document.querySelectorAll<SVGGeometryElement>(".wire-mark path, .wire-mark circle");
    marks.forEach((p) => {
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    });
    gsap.to(marks, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut", stagger: 0.03 });
  });

  if (exit) {
    return (
      <>
        <motion.div
          className="fixed inset-x-0 top-0 z-[90] h-1/2 bg-[#060911]"
          initial={{ y: 0 }}
          animate={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        />
        <motion.div
          className="fixed inset-x-0 bottom-0 z-[90] h-1/2 bg-[#060911]"
          initial={{ y: 0 }}
          animate={{ y: "100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        />
      </>
    );
  }

  return (
    <div className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#060911] text-white">
      <div className="relative flex flex-col items-center">
        <WireMark className="h-28 w-28 opacity-40" />
        <OfficialLogo imgClassName="h-10" className="mt-4" />
      </div>
      <div className="mt-5 text-center">
        <div className="font-display text-[18px] tracking-[0.42em]">SILVOTEF</div>
        <div className="mt-1.5 text-[9px] tracking-[0.36em] text-white/55">PTFE ELECTRONICS</div>
      </div>
      <div className="mt-10 w-44">
        <div className="h-px bg-white/15">
          <div className="h-px bg-[#3b8ee0]" style={{ width: `${count}%` }} />
        </div>
        <div className="mt-3 flex justify-between text-[10px] tracking-[0.2em] text-white/45">
          <span>GHAZIABAD</span>
          <span>{String(count).padStart(3, "0")}</span>
        </div>
      </div>
      <button onClick={finish} className="mt-8 text-[11px] uppercase tracking-[0.22em] text-white/45 hover:text-white">
        Enter the works
      </button>
    </div>
  );
}

export function FixedNav() {
  const { lines, open, introDone } = useSite();
  const path = usePath();
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const isHome = path === "/";

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 36);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => setMega(false), [path]);

  const visible = introDone && (!isHome || scrolled);
  const isActive = (to: string) => (to === "/" ? path === "/" : path === to || path.startsWith(`${to}/`));

  const openMega = () => {
    window.clearTimeout(closeTimer.current);
    setMega(true);
  };
  const closeMega = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMega(false), 140);
  };

  return (
    <motion.header
      initial={false}
      animate={{ y: visible ? 0 : -100, opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#060911]/88 backdrop-blur-md"
      onMouseLeave={closeMega}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-5 md:px-8">
        <Link to="/" className="flex items-center gap-3 text-left leading-none">
          <OfficialLogo imgClassName="h-7" />
          <span className="hidden sm:block">
            <span className="block font-display text-[12px] tracking-[0.3em]">SILVOTEF</span>
            <span className="mt-1 block text-[8px] tracking-[0.24em] text-white/45">PTFE ELECTRONICS</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {mainNav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onMouseEnter={item.to === "/products" ? openMega : closeMega}
              className={cn(
                "relative py-1 text-[12px] tracking-[0.12em] text-white/55 transition hover:text-white",
                isActive(item.to) && "text-white",
              )}
            >
              {item.label}
              {isActive(item.to) && (
                <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-1 h-px bg-[#3b8ee0]" />
              )}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Link to="/specify" className="hidden text-[11px] tracking-[0.16em] text-white/70 hover:text-white md:inline">
            Specify
          </Link>
          <button onClick={() => open({ type: "enquiry" })} className="relative text-[11px] tracking-[0.16em]">
            Enquiry
            {lines.length > 0 && (
              <span className="absolute -right-3 -top-2 grid h-4 min-w-4 place-items-center bg-[#3b8ee0] px-1 text-[9px] text-black">
                {lines.length}
              </span>
            )}
          </button>
          <button className="text-[11px] tracking-[0.16em] lg:hidden" onClick={() => open({ type: "nav" })}>
            Menu
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mega && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            onMouseEnter={openMega}
            onMouseLeave={closeMega}
            className="absolute inset-x-0 top-full hidden border-b border-white/10 bg-[#0a101b]/97 backdrop-blur-xl lg:block"
          >
            <div className="mx-auto grid max-w-[1400px] grid-cols-[1fr_3fr] gap-8 px-8 py-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#3b8ee0]">Product range</p>
                <p className="mt-3 font-display text-3xl font-semibold leading-none">Nine families.</p>
                <p className="mt-3 text-sm text-white/55">PTFE insulated wires, cables and sleeves built to MIL, BS and JSS standards.</p>
                <Link to="/products" className="mt-5 inline-block text-[13px] text-[#3b8ee0]">
                  View all products ›
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-x-6 gap-y-2">
                {families.map((f) => (
                  <Link
                    key={f.id}
                    to={`/products/${f.id}`}
                    className="group flex items-center gap-3 border border-transparent p-2 transition hover:border-white/15 hover:bg-white/[0.03]"
                  >
                    <CableArt kind={f.id} className="h-11 w-11 shrink-0" />
                    <span>
                      <span className="block text-[13px] text-white/90">{f.short}</span>
                      <span className="block text-[11px] text-white/40">{f.temp}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export function ToastStack() {
  const { toasts } = useSite();
  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[95] flex w-[min(92vw,440px)] -translate-x-1/2 flex-col gap-2">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="border border-white/10 border-l-2 border-l-[#3b8ee0] bg-[#111]/92 px-4 py-3 text-[13px] backdrop-blur"
          >
            {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
