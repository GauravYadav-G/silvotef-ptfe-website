import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SiteProvider, useSite } from "./context";
import { usePath } from "./router";
import { families, pageTitles } from "./data";
import { Cursor, FixedNav, Grain, Loader, Progress, ToastStack } from "./components/Chrome";
import { Footer } from "./components/Contact";
import { Overlays } from "./components/Overlays";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import { ProductDetail, ProductsIndex } from "./pages/Products";
import QualityPage from "./pages/QualityPage";
import Gallery from "./pages/Gallery";
import ContactPage from "./pages/ContactPage";
import SpecifyPage from "./pages/SpecifyPage";
import Letter from "./pages/Letter";
import { NotFound, Policy, Sitemap } from "./pages/Info";

function titleFor(path: string) {
  if (pageTitles[path]) return pageTitles[path];
  if (path.startsWith("/products/")) {
    const family = families.find((f) => f.id === path.slice("/products/".length));
    if (family) return `${family.name} — Silvotef`;
  }
  return "Not found — Silvotef";
}

function resolve(path: string): ReactNode {
  switch (path) {
    case "/":
      return <Home />;
    case "/profile":
      return <Profile />;
    case "/products":
      return <ProductsIndex />;
    case "/quality":
      return <QualityPage />;
    case "/gallery":
      return <Gallery />;
    case "/contact":
      return <ContactPage />;
    case "/specify":
      return <SpecifyPage />;
    case "/directors-message":
      return <Letter />;
    case "/policy":
      return <Policy />;
    case "/sitemap":
      return <Sitemap />;
    default:
      if (path.startsWith("/products/")) return <ProductDetail id={path.slice("/products/".length)} />;
      return <NotFound />;
  }
}

/** Renders the current route behind a sliding curtain so page changes feel intentional. */
function Pages() {
  const path = usePath();
  const { afterNavigate } = useSite();
  const [shown, setShown] = useState(path);
  const [phase, setPhase] = useState<"idle" | "in" | "out">("idle");

  useEffect(() => {
    document.title = titleFor(path);
    if (path === shown) {
      setPhase("idle");
      return;
    }
    setPhase("in");
    const t1 = window.setTimeout(() => {
      setShown(path);
      setPhase("out");
      window.setTimeout(afterNavigate, 60);
    }, 520);
    const t2 = window.setTimeout(() => setPhase("idle"), 1120);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [path, afterNavigate]);

  return (
    <>
      <main key={shown}>{resolve(shown)}</main>
      <Footer />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[85] grid place-items-center bg-[#0b0d10]"
        initial={false}
        animate={{ y: phase === "in" ? "0%" : phase === "out" ? "100%" : "-100%" }}
        transition={{ duration: phase === "idle" ? 0 : 0.52, ease: [0.76, 0, 0.24, 1] }}
      >
        <span className="font-display text-sm tracking-[0.5em] text-white/70">SILVOTEF</span>
      </motion.div>
    </>
  );
}

function Shell() {
  const { introDone, setIntroDone } = useSite();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setIntroDone(true);
  }, [setIntroDone]);

  useEffect(() => {
    if (!introDone) return;
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => window.clearTimeout(t);
  }, [introDone]);

  return (
    <>
      <Grain />
      <Cursor />
      <Progress />
      {!introDone && <Loader onDone={() => setIntroDone(true)} />}
      <FixedNav />
      <Pages />
      <Overlays />
      <ToastStack />
    </>
  );
}

export default function App() {
  return (
    <SiteProvider>
      <Shell />
    </SiteProvider>
  );
}
