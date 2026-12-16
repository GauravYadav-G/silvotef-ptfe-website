import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getPath, navigate, usePath } from "./router";

gsap.registerPlugin(ScrollTrigger);

export type EnquiryLine = {
  id: string;
  family: string;
  voltage: string;
  conductor: string;
  construction: string;
  colour: string;
  length: string;
  note: string;
};

export type Overlay = { type: "enquiry" } | { type: "nav" } | { type: "standard"; id: string };

type Toast = { id: number; message: string };

type SiteValue = {
  introDone: boolean;
  setIntroDone: (v: boolean) => void;
  lines: EnquiryLine[];
  addLine: (line: Omit<EnquiryLine, "id">) => void;
  removeLine: (id: string) => void;
  clearLines: () => void;
  overlay: Overlay | null;
  open: (o: Overlay) => void;
  close: () => void;
  toasts: Toast[];
  notify: (message: string) => void;
  /** Scroll to a section of the home page, navigating there first if needed. */
  scrollTo: (target: string) => void;
  /** Scroll within the current page. */
  jump: (target: string) => void;
  /** Navigate to a route. */
  go: (to: string) => void;
  afterNavigate: () => void;
  setLocked: (v: boolean) => void;
};

const SiteContext = createContext<SiteValue | null>(null);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [introDone, setIntroDone] = useState(false);
  const [lines, setLines] = useState<EnquiryLine[]>([]);
  const [overlay, setOverlay] = useState<Overlay | null>(null);
  const [locked, setLocked] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const lenisRef = useRef<Lenis | null>(null);
  const pendingRef = useRef<string | null>(null);
  const hydrated = useRef(false);
  const path = usePath();

  useEffect(() => {
    try {
      const raw = localStorage.getItem("silvotef-enquiry");
      if (raw) {
        const parsed = JSON.parse(raw) as EnquiryLine[];
        if (Array.isArray(parsed)) setLines(parsed);
      }
    } catch {
      /* ignore broken storage */
    }
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    localStorage.setItem("silvotef-enquiry", JSON.stringify(lines));
  }, [lines]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({ duration: reduce ? 0.6 : 1.12, smoothWheel: !reduce });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const same = () => lenis.scrollTo(0, { duration: 1.1 });
    window.addEventListener("sv-samepage", same);
    return () => {
      window.removeEventListener("sv-samepage", same);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (overlay || locked) lenis.stop();
    else lenis.start();
  }, [overlay, locked]);

  useEffect(() => {
    setOverlay(null);
  }, [path]);

  const notify = useCallback((message: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  const addLine = useCallback(
    (line: Omit<EnquiryLine, "id">) => {
      setLines((prev) => [...prev, { ...line, id: `${Date.now()}-${prev.length}` }]);
      notify(`${line.family} added to the enquiry`);
    },
    [notify],
  );

  const removeLine = useCallback((id: string) => setLines((prev) => prev.filter((l) => l.id !== id)), []);
  const clearLines = useCallback(() => setLines([]), []);
  const open = useCallback((o: Overlay) => setOverlay(o), []);
  const close = useCallback(() => setOverlay(null), []);

  const jump = useCallback((target: string) => {
    setOverlay(null);
    const lenis = lenisRef.current;
    if (lenis) lenis.scrollTo(target, { offset: -84, duration: 1.2 });
    else document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const scrollTo = useCallback(
    (target: string) => {
      setOverlay(null);
      if (getPath() !== "/") {
        pendingRef.current = target;
        navigate("/");
        return;
      }
      jump(target);
    },
    [jump],
  );

  const go = useCallback((to: string) => {
    setOverlay(null);
    const [p] = to.split("?");
    if (getPath() === p && !to.includes("?")) {
      lenisRef.current?.scrollTo(0, { duration: 1.1 });
      return;
    }
    navigate(to);
  }, []);

  const afterNavigate = useCallback(() => {
    const lenis = lenisRef.current;
    const target = pendingRef.current;
    pendingRef.current = null;
    lenis?.resize();
    ScrollTrigger.refresh();
    if (target && target !== "#top") {
      window.setTimeout(() => lenisRef.current?.scrollTo(target, { offset: -84, duration: 1.2 }), 250);
    } else {
      lenis?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
    }
  }, []);

  const value = useMemo(
    () => ({
      introDone,
      setIntroDone,
      lines,
      addLine,
      removeLine,
      clearLines,
      overlay,
      open,
      close,
      toasts,
      notify,
      scrollTo,
      jump,
      go,
      afterNavigate,
      setLocked,
    }),
    [introDone, lines, addLine, removeLine, clearLines, overlay, open, close, toasts, notify, scrollTo, jump, go, afterNavigate],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite outside provider");
  return ctx;
}
