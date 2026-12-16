import { useState } from "react";
import { motion } from "framer-motion";
import { standards, tests, voltages } from "../data";
import { useSite } from "../context";
import { cn } from "../utils/cn";
import { Kicker } from "./ui";

export function Standards() {
  const { open } = useSite();
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {standards.map((s) => (
        <button
          key={s.id}
          onClick={() => open({ type: "standard", id: s.id })}
          className="border border-white/10 p-5 text-left transition hover:border-[#d4894a]/60"
        >
          <div className="font-display text-2xl text-[#d4894a]">{s.code}</div>
          <div className="mt-2 text-[12px] uppercase tracking-[0.16em] text-white/45">{s.title}</div>
          <p className="mt-3 text-sm leading-relaxed text-white/65">{s.text}</p>
        </button>
      ))}
    </div>
  );
}

export function TestGrid() {
  const [hover, setHover] = useState<number | null>(null);
  return (
    <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
      {tests.map((t, i) => (
        <div
          key={t}
          onMouseEnter={() => setHover(i)}
          onMouseLeave={() => setHover(null)}
          className={cn(
            "relative flex items-center gap-4 bg-[#0b0d10] p-5 transition-colors",
            hover === i && "bg-[#14110d]",
          )}
        >
          <span className="text-[11px] tracking-[0.2em] text-[#d4894a]">{String(i + 1).padStart(2, "0")}</span>
          <span className="text-[14px] text-white/80">{t}</span>
          <motion.span
            className="absolute bottom-0 left-0 h-px bg-[#d4894a]"
            initial={false}
            animate={{ width: hover === i ? "100%" : "0%" }}
            transition={{ duration: 0.35 }}
          />
        </div>
      ))}
    </div>
  );
}

export function VoltageGauge() {
  const tested = voltages.filter((v) => "sparkKv" in v);
  const [id, setId] = useState<string>("E");
  const current = tested.find((v) => v.id === id) ?? tested[1];
  const max = 6;
  const spark = "sparkKv" in current ? current.sparkKv : 0;
  const diel = "dielKv" in current ? current.dielKv : 0;
  return (
    <div className="border border-white/10 p-6 md:p-8">
      <Kicker>High-voltage test</Kicker>
      <div className="mt-4 flex flex-wrap gap-2">
        {tested.map((v) => (
          <button
            key={v.id}
            onClick={() => setId(v.id)}
            className={cn(
              "border px-4 py-2 text-left",
              id === v.id ? "border-[#d4894a] text-[#d4894a]" : "border-white/15 text-white/60",
            )}
          >
            <span className="block font-display text-xl">{v.id}</span>
            <span className="block text-[11px]">{v.volts}</span>
          </button>
        ))}
      </div>
      <div className="mt-8 space-y-6">
        {[
          { label: "Spark test · one second", value: spark, text: current.spark },
          { label: "Dielectric test · one minute", value: diel, text: current.dielectric },
        ].map((row) => (
          <div key={row.label}>
            <div className="flex items-baseline justify-between">
              <span className="text-[12px] uppercase tracking-[0.16em] text-white/50">{row.label}</span>
              <span className="font-display text-3xl text-[#d4894a]">{row.text}</span>
            </div>
            <div className="mt-2 h-2 bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-[#d4894a] to-[#f0b27a]"
                initial={false}
                animate={{ width: `${(row.value / max) * 100}%` }}
                transition={{ type: "spring", stiffness: 90, damping: 18 }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-[12px] text-white/40">
        Scale 0–6 kVAC. ET+ sits between ET and E and is specified to drawing.
      </p>
    </div>
  );
}

export function TempDuty() {
  const [temp, setTemp] = useState(260);
  const min = -200;
  const maxT = 1500;
  const pos = (v: number) => ((v - min) / (maxT - min)) * 100;
  const verdict =
    temp > 260
      ? "Above the PTFE wire rating. Custom high-temperature cables are designed to the duty, up to 1500°C. Name the temperature rather than assuming PTFE alone."
      : temp >= -65
        ? "Inside the published wire and cable range of −65°C to +260°C. PTFE stays chemically inert, does not propagate flame and keeps its dielectric constant."
        : "Below the published wire range. PTFE itself remains stable to −200°C, so tell the works the coldest point on the run and the construction is specified for it.";
  return (
    <div className="border border-white/10 p-6 md:p-8">
      <Kicker>Temperature duty</Kicker>
      <div className="mt-4 font-display text-6xl text-[#d4894a]">{temp}°C</div>
      <div className="relative mt-8 h-3 bg-white/10">
        <div className="absolute inset-y-0 bg-[#d4894a]/35" style={{ left: `${pos(-65)}%`, width: `${pos(260) - pos(-65)}%` }} />
        <div className="absolute inset-y-0 bg-[#e8eef3]/10" style={{ left: `${pos(260)}%`, right: 0 }} />
        <motion.div
          className="absolute -top-1 h-5 w-[3px] bg-white"
          initial={false}
          animate={{ left: `${pos(temp)}%` }}
          transition={{ type: "spring", stiffness: 180, damping: 22 }}
        />
      </div>
      <input
        type="range"
        min={min}
        max={maxT}
        value={temp}
        onChange={(e) => setTemp(Number(e.target.value))}
        className="mt-5 w-full accent-[#d4894a]"
        aria-label="Temperature duty"
      />
      <div className="relative mt-1 h-4 text-[11px] text-white/35">
        <span className="absolute left-0">−200</span>
        <span className="absolute -translate-x-1/2" style={{ left: `${pos(260)}%` }}>
          260
        </span>
        <span className="absolute right-0">1500</span>
      </div>
      <p className={cn("mt-6 text-sm leading-relaxed", temp > 260 ? "text-[#e4a56a]" : "text-white/75")}>{verdict}</p>
    </div>
  );
}
