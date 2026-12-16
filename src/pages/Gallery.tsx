import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gallery, type GalleryItem } from "../data";
import { useSite } from "../context";
import { cn } from "../utils/cn";
import { CableArt } from "../components/CableArt";
import { PageHero } from "../components/PageHero";
import { CtaBand } from "../components/Sections";

const kinds = ["All", "Constructions", "Applications", "Details"] as const;
const ratioClass = { tall: "aspect-[3/4]", wide: "aspect-[16/10]", square: "aspect-square" } as const;

function Visual({ item, big = false }: { item: GalleryItem; big?: boolean }) {
  if (item.art) {
    return (
      <div className="grid h-full w-full place-items-center bg-gradient-to-b from-[#14171c] to-[#0a0c0f] p-8">
        <CableArt kind={item.art} className={cn("w-full", big ? "max-w-[420px]" : "max-w-[240px]")} />
      </div>
    );
  }
  return (
    <img
      src={item.src}
      alt={item.title}
      loading="lazy"
      className={cn("h-full w-full", big ? "object-contain" : "object-cover")}
    />
  );
}

export default function Gallery() {
  const { setLocked } = useSite();
  const [kind, setKind] = useState<(typeof kinds)[number]>("All");
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const items = useMemo(() => gallery.filter((g) => kind === "All" || g.kind === kind), [kind]);

  useEffect(() => {
    setLocked(openIdx !== null);
    return () => setLocked(false);
  }, [openIdx, setLocked]);

  useEffect(() => {
    if (openIdx === null) return;
    const on = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIdx(null);
      if (e.key === "ArrowRight") setOpenIdx((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setOpenIdx((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [openIdx, items.length]);

  const current = openIdx === null ? null : items[openIdx];

  return (
    <>
      <PageHero
        kicker="Gallery"
        title="Constructions & applications."
        intro="Cross-section drawings of every family, with the industries the wire is used in. The original gallery ran on Flash, which browsers no longer support — this replaces it."
        crumbs={[{ label: "Gallery" }]}
      />
      <section className="bg-[#0b0d10] text-white">
        <div className="mx-auto max-w-[1400px] px-5 py-14 md:px-8">
          <div className="flex flex-wrap gap-2">
            {kinds.map((k) => (
              <button
                key={k}
                onClick={() => {
                  setKind(k);
                  setOpenIdx(null);
                }}
                className={cn(
                  "border px-3 py-1.5 text-[12px]",
                  kind === k ? "border-[#d4894a] text-[#d4894a]" : "border-white/15 text-white/55 hover:text-white",
                )}
              >
                {k}
              </button>
            ))}
          </div>
          <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {items.map((item, i) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setOpenIdx(i)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="group relative mb-4 block w-full break-inside-avoid overflow-hidden border border-white/10 text-left"
              >
                <div className={cn("overflow-hidden", item.art ? "aspect-square" : ratioClass[item.ratio])}>
                  <div className="h-full w-full transition duration-700 group-hover:scale-105">
                    <Visual item={item} />
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-4 pt-12 opacity-0 transition group-hover:opacity-100 focus-visible:opacity-100">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#d4894a]">{item.kind}</p>
                  <p className="font-display text-xl">{item.title}</p>
                </div>
                <span className="sr-only">{item.title}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {current && (
          <motion.div
            key="lightbox"
            className="fixed inset-0 z-[88] flex flex-col bg-black/92 p-4 backdrop-blur-sm md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
          >
            <div className="flex items-center justify-between text-[12px] tracking-[0.16em] text-white/60">
              <span>
                {String((openIdx ?? 0) + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <button onClick={() => setOpenIdx(null)} className="text-white">
                Close
              </button>
            </div>
            <div className="relative my-4 flex min-h-0 flex-1 items-center justify-center">
              <button
                aria-label="Previous"
                onClick={() => setOpenIdx((i) => (i === null ? i : (i - 1 + items.length) % items.length))}
                className="absolute left-0 z-10 grid h-11 w-11 place-items-center border border-white/25 bg-black/50 text-xl"
              >
                ‹
              </button>
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="h-full max-h-[70vh] w-full max-w-5xl overflow-hidden"
                >
                  <Visual item={current} big />
                </motion.div>
              </AnimatePresence>
              <button
                aria-label="Next"
                onClick={() => setOpenIdx((i) => (i === null ? i : (i + 1) % items.length))}
                className="absolute right-0 z-10 grid h-11 w-11 place-items-center border border-white/25 bg-black/50 text-xl"
              >
                ›
              </button>
            </div>
            <div className="mx-auto w-full max-w-5xl">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#d4894a]">{current.kind}</p>
              <h3 className="font-display text-3xl">{current.title}</h3>
              <p className="mt-1 text-sm text-white/60">
                {current.caption}
                {current.credit ? ` · ${current.credit}` : ""}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <CtaBand />
    </>
  );
}
