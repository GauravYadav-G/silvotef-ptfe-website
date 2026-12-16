import { useId, type ReactNode } from "react";
import { cn } from "../utils/cn";

const CU = "#d4894a";
const CU2 = "#f0b27a";
const PT = "#f1ede4";
const DARK = "#171a20";
const STEEL = "#c9d3dc";

function polar(i: number, total: number, radius: number, offset = -90): [number, number] {
  const a = ((i * (360 / total) + offset) * Math.PI) / 180;
  return [100 + Math.cos(a) * radius, 100 + Math.sin(a) * radius];
}

function Strand({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const s = r / 3;
  const pts: [number, number][] = [[0, 0]];
  for (let i = 0; i < 6; i++) {
    const a = (i * 60 * Math.PI) / 180;
    pts.push([Math.cos(a) * s * 2, Math.sin(a) * s * 2]);
  }
  return (
    <g>
      {pts.map(([x, y], i) => (
        <circle key={i} cx={cx + x} cy={cy + y} r={s * 0.96} fill={CU} stroke={CU2} strokeWidth={0.4} />
      ))}
    </g>
  );
}

function Core({ cx, cy, R, fill, cu }: { cx: number; cy: number; R: number; fill: string; cu: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={R} fill={fill} stroke="rgba(255,255,255,0.35)" strokeWidth={0.8} />
      <circle cx={cx} cy={cy} r={R - 2.5} fill="none" stroke="rgba(0,0,0,0.14)" strokeWidth={0.6} />
      <Strand cx={cx} cy={cy} r={cu} />
    </g>
  );
}

function Ring({ r, dash, stroke, w = 1, spin }: { r: number; dash?: string; stroke: string; w?: number; spin?: boolean }) {
  return (
    <circle
      cx="100"
      cy="100"
      r={r}
      fill="none"
      stroke={stroke}
      strokeWidth={w}
      strokeDasharray={dash}
      className={spin ? "art-spin" : undefined}
    />
  );
}

function draw(kind: string): ReactNode {
  switch (kind) {
    case "hookup":
      return (
        <g>
          <Ring r={78} dash="1 5" stroke="rgba(232,238,243,0.5)" spin />
          <Core cx={100} cy={100} R={60} fill={PT} cu={22} />
        </g>
      );
    case "multicore": {
      const cols = [PT, "#c0392b", "#2f5f9e", "#2f7d4a", "#e2c044", "#8d9398"];
      return (
        <g>
          <circle cx="100" cy="100" r="82" fill={DARK} stroke="rgba(255,255,255,0.28)" />
          <Core cx={100} cy={100} R={19} fill={PT} cu={7} />
          {cols.map((c, i) => {
            const [x, y] = polar(i, 6, 43);
            return <Core key={i} cx={x} cy={y} R={19} fill={c} cu={7} />;
          })}
        </g>
      );
    }
    case "sheathed": {
      const cols = ["#c0392b", PT, "#2f5f9e"];
      return (
        <g>
          <circle cx="100" cy="100" r="86" fill={DARK} stroke="rgba(255,255,255,0.28)" />
          <Ring r={72} dash="3 3" stroke={STEEL} w={3} spin />
          <circle cx="100" cy="100" r="62" fill="#0f1216" />
          {cols.map((c, i) => {
            const [x, y] = polar(i, 3, 27);
            return <Core key={i} cx={x} cy={y} R={22} fill={c} cu={8} />;
          })}
        </g>
      );
    }
    case "sleeves":
      return (
        <g>
          <circle cx="100" cy="100" r="80" fill={PT} />
          {Array.from({ length: 28 }).map((_, i) => {
            const [x1, y1] = polar(i, 28, 50, 0);
            const [x2, y2] = polar(i, 28, 80, 0);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(0,0,0,0.14)" strokeWidth="0.8" />;
          })}
          <circle cx="100" cy="100" r="80" fill="none" stroke="rgba(0,0,0,0.25)" />
          <circle cx="100" cy="100" r="50" fill="#07080a" stroke="rgba(255,255,255,0.45)" />
          <Ring r={36} dash="1 4" stroke="rgba(255,255,255,0.2)" spin />
        </g>
      );
    case "hightemp":
      return (
        <g>
          <Ring r={88} dash="2 4" stroke={CU} spin />
          <circle cx="100" cy="100" r="74" fill="#2a1b12" stroke={CU} />
          <Ring r={74} dash="7 3" stroke="#e8eef3" w={2} spin />
          <Ring r={62} dash="2 2" stroke="rgba(232,238,243,0.5)" w={3} />
          <Core cx={100} cy={100} R={44} fill={PT} cu={18} />
        </g>
      );
    case "thermo":
      return (
        <g>
          <rect x="14" y="54" width="172" height="92" rx="46" fill={DARK} stroke="rgba(255,255,255,0.28)" />
          <rect x="24" y="64" width="152" height="72" rx="36" fill="none" stroke={STEEL} strokeDasharray="3 3" />
          <Core cx={65} cy={100} R={29} fill="#2f7d4a" cu={11} />
          <Core cx={135} cy={100} R={29} fill={PT} cu={11} />
        </g>
      );
    case "rtd": {
      const pts: [number, number, string][] = [
        [100, 72, "#c0392b"],
        [76, 114, "#c0392b"],
        [124, 114, PT],
      ];
      return (
        <g>
          <circle cx="100" cy="100" r="84" fill={DARK} stroke="rgba(255,255,255,0.28)" />
          <Ring r={72} dash="3 3" stroke={STEEL} w={2} spin />
          {pts.map(([x, y, c], i) => (
            <Core key={i} cx={x} cy={y} R={22} fill={c} cu={8} />
          ))}
        </g>
      );
    }
    case "hv":
      return (
        <g>
          {Array.from({ length: 36 }).map((_, i) => {
            const [x1, y1] = polar(i, 36, 60, 0);
            const [x2, y2] = polar(i, 36, 72 + (i % 3) * 8, 0);
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={CU}
                strokeWidth="1.4"
                strokeLinecap="round"
                className="art-pulse"
                style={{ animationDelay: `${i * 0.07}s` }}
              />
            );
          })}
          <Core cx={100} cy={100} R={52} fill={PT} cu={17} />
        </g>
      );
    case "coax":
      return (
        <g>
          <circle cx="100" cy="100" r="86" fill={DARK} stroke="rgba(255,255,255,0.28)" />
          <Ring r={72} dash="2 2" stroke={STEEL} w={5} spin />
          <circle cx="100" cy="100" r="58" fill={PT} stroke="rgba(0,0,0,0.2)" />
          <Strand cx={100} cy={100} r={15} />
        </g>
      );
    default:
      return <Core cx={100} cy={100} R={60} fill={PT} cu={22} />;
  }
}

export function CableArt({ kind, className }: { kind: string; className?: string }) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 200 200" className={cn("cable-art", className)} role="img" aria-label={`${kind} construction`}>
      <defs>
        <radialGradient id={`glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={CU} stopOpacity="0.32" />
          <stop offset="100%" stopColor={CU} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="98" fill={`url(#glow-${uid})`} />
      <circle cx="100" cy="100" r="94" fill="none" stroke="rgba(255,255,255,0.07)" />
      {draw(kind)}
    </svg>
  );
}
