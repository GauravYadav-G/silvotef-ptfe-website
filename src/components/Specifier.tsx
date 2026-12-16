import { useState } from "react";
import { motion } from "framer-motion";
import { colours, families, platings, voltages } from "../data";
import { useSite } from "../context";
import { cn } from "../utils/cn";
import { Button } from "./ui";

type VoltageId = (typeof voltages)[number]["id"];

export function Specifier({ initialFamily }: { initialFamily?: string }) {
  const { addLine, open } = useSite();
  const start = families.some((f) => f.id === initialFamily) ? (initialFamily as string) : families[0].id;
  const [family, setFamily] = useState(start);
  const [voltage, setVoltage] = useState<VoltageId>("E");
  const [conductor, setConductor] = useState(platings[2]);
  const [construction, setConstruction] = useState("Stranded");
  const [colour, setColour] = useState("White");
  const [length, setLength] = useState("500");
  const [note, setNote] = useState("");
  const chosen = families.find((f) => f.id === family) ?? families[0];
  const volt = voltages.find((v) => v.id === voltage) ?? voltages[2];

  return (
    <section className="bg-[#e8eef3] text-[#14181c]">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-20 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#8a5a32]">Build the line</p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4vw,3.6rem)] font-semibold leading-[0.95]">
              Describe it once. We price what you describe.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#3c4450]">
              Choose the family, the wall, the plating and a colour. Add it to the enquiry. When the list is complete,
              email it to the works — nothing is ordered until PTFE Electronics confirms.
            </p>
            <CrossSection plating={conductor} colour={colour} wall={volt.id} />
            <p className="mt-4 text-[12px] text-[#5c6570]">
              {volt.name} · {volt.volts} · spark {volt.spark} · dielectric {volt.dielectric}
            </p>
          </div>
        </div>
        <form
          className="md:col-span-6 md:col-start-7"
          onSubmit={(e) => {
            e.preventDefault();
            addLine({
              family: chosen.name,
              voltage: `${volt.name} · ${volt.volts}`,
              conductor,
              construction,
              colour,
              length: `${length || "0"} m`,
              note,
            });
            open({ type: "enquiry" });
          }}
        >
          <label className="block text-[11px] uppercase tracking-[0.18em] text-[#6b6258]">Family</label>
          <div className="mt-2 flex flex-wrap gap-2">
            {families.map((f) => (
              <button
                type="button"
                key={f.id}
                onClick={() => setFamily(f.id)}
                className={cn(
                  "border px-3 py-1.5 text-[12px]",
                  family === f.id ? "border-[#14181c] bg-[#14181c] text-[#e8eef3]" : "border-black/15",
                )}
              >
                {f.short}
              </button>
            ))}
          </div>
          <label className="mt-6 block text-[11px] uppercase tracking-[0.18em] text-[#6b6258]">Wall / voltage</label>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {voltages.map((v) => (
              <button
                type="button"
                key={v.id}
                onClick={() => setVoltage(v.id)}
                className={cn(
                  "border px-2 py-3 text-left",
                  voltage === v.id ? "border-[#d4894a] bg-white" : "border-black/10",
                )}
              >
                <div className="font-display text-lg">{v.id}</div>
                <div className="text-[11px] text-[#5c6570]">{v.volts}</div>
              </button>
            ))}
          </div>
          <label className="mt-6 block text-[11px] uppercase tracking-[0.18em] text-[#6b6258]">Conductor</label>
          <select
            value={conductor}
            onChange={(e) => setConductor(e.target.value)}
            className="mt-2 w-full border-b border-black/20 bg-transparent py-2 outline-none"
          >
            {platings.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
          <div className="mt-6 flex gap-2">
            {["Solid", "Stranded"].map((c) => (
              <button
                type="button"
                key={c}
                onClick={() => setConstruction(c)}
                className={cn(
                  "border px-3 py-1.5 text-[12px]",
                  construction === c ? "border-[#14181c] bg-[#14181c] text-white" : "border-black/15",
                )}
              >
                {c}
              </button>
            ))}
          </div>
          <label className="mt-6 block text-[11px] uppercase tracking-[0.18em] text-[#6b6258]">Colour</label>
          <div className="mt-2 flex flex-wrap gap-2">
            {colours.map((c) => (
              <button
                type="button"
                key={c.name}
                title={c.name}
                onClick={() => setColour(c.name)}
                className={cn(
                  "h-7 w-7 border",
                  colour === c.name ? "border-[#d4894a] ring-2 ring-[#d4894a]" : "border-black/20",
                )}
                style={{ background: c.hex }}
                aria-label={c.name}
              />
            ))}
          </div>
          <label className="mt-6 block text-[11px] uppercase tracking-[0.18em] text-[#6b6258]">Length, metres</label>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {["100", "500", "1000", "5000"].map((n) => (
              <button
                type="button"
                key={n}
                onClick={() => setLength(n)}
                className={cn(
                  "border px-3 py-1.5 text-[12px]",
                  length === n ? "border-[#d4894a] text-[#8a5a32]" : "border-black/15",
                )}
              >
                {n}
              </button>
            ))}
            <input
              value={length}
              onChange={(e) => setLength(e.target.value.replace(/[^\d]/g, ""))}
              className="w-24 border-b border-black/20 bg-transparent py-1 outline-none"
              aria-label="Custom length in metres"
            />
          </div>
          <label className="mt-6 block text-[11px] uppercase tracking-[0.18em] text-[#6b6258]">Note on the drawing</label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="mt-2 min-h-20 w-full border-b border-black/20 bg-transparent py-2 outline-none"
            placeholder="Cores, AWG, shield, jacket, application"
          />
          <Button type="submit" variant="copper" className="mt-6">
            Add to enquiry
          </Button>
        </form>
      </div>
    </section>
  );
}

function CrossSection({ plating, colour, wall }: { plating: string; colour: string; wall: string }) {
  const swatch = colours.find((c) => c.name === colour)?.hex ?? "#f4f1ea";
  const radius = wall === "EE" ? 46 : wall === "E" ? 38 : wall === "ET+" ? 32 : 26;
  const copper = plating.includes("Nickel")
    ? "#c0c6cc"
    : plating.includes("Tin")
      ? "#d9dde0"
      : plating.includes("Silver")
        ? "#e8eef3"
        : "#c9864a";
  return (
    <div className="mt-8 flex items-center gap-6">
      <svg viewBox="0 0 160 160" className="h-36 w-36">
        <circle cx="80" cy="80" r="70" fill="none" stroke="#14181c" strokeOpacity="0.15" />
        <motion.circle
          cx="80"
          cy="80"
          animate={{ r: radius + 18 }}
          transition={{ type: "spring", stiffness: 140, damping: 18 }}
          fill={swatch}
          stroke="#14181c"
          strokeOpacity="0.35"
        />
        <circle cx="80" cy="80" r="16" fill={copper} />
      </svg>
      <div className="text-sm text-[#3c4450]">
        <div className="font-display text-2xl text-[#14181c]">Section</div>
        <div>{plating}</div>
        <div>
          {colour} PTFE wall · {wall}
        </div>
      </div>
    </div>
  );
}
