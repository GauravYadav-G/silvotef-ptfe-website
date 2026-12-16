import {
  useRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
  type RefObject,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "../utils/cn";
import { Link } from "../router";
import officialLogo from "../assets/silvotef-logo.png";

gsap.registerPlugin(ScrollTrigger);

/** Fades up every [data-reveal] element inside the scope as it enters the viewport. */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
    },
    { scope },
  );
}

export function Magnetic({
  children,
  className,
  strength = 0.28,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  return (
    <span
      ref={ref}
      className={cn("inline-block", className)}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        gsap.to(el, {
          x: (e.clientX - (r.left + r.width / 2)) * strength,
          y: (e.clientY - (r.top + r.height / 2)) * strength,
          duration: 0.35,
          ease: "power3.out",
        });
      }}
      onMouseLeave={() => gsap.to(ref.current, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" })}
    >
      {children}
    </span>
  );
}

export type Variant = "solid" | "ghost" | "copper" | "line";

export function btnClass(variant: Variant = "solid", className?: string) {
  const styles: Record<Variant, string> = {
    solid: "bg-[#e8eef3] text-[#121418] hover:bg-white",
    ghost: "border border-white/25 text-white hover:border-white bg-transparent",
    copper: "bg-[#d4894a] text-[#1a1008] hover:bg-[#e4a56a]",
    line: "bg-transparent border-b border-current/40 rounded-none px-0 py-1 hover:border-[#d4894a]",
  };
  return cn(
    "inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[13px] tracking-wide transition-colors duration-300 disabled:opacity-40",
    styles[variant],
    className,
  );
}

export function Button({
  variant = "solid",
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button className={btnClass(variant, className)} {...props}>
      {children}
    </button>
  );
}

export function LinkButton({
  to,
  variant = "solid",
  className,
  children,
}: {
  to: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link to={to} className={btnClass(variant, className)}>
      {children}
    </Link>
  );
}

export function ExtLink({
  variant = "ghost",
  className,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant }) {
  return (
    <a target="_blank" rel="noopener noreferrer" className={btnClass(variant, className)} {...props}>
      {children}
    </a>
  );
}

export function Kicker({
  children,
  className,
  ...rest
}: { children: ReactNode; className?: string } & HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn("text-[11px] uppercase tracking-[0.28em] text-[#d4894a]", className)} {...rest}>
      {children}
    </p>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] uppercase tracking-[0.22em] text-white/45">{label}</span>
      {children}
    </label>
  );
}

export const fieldClass =
  "w-full bg-transparent border-0 border-b border-white/20 py-2.5 text-[15px] text-white outline-none placeholder:text-white/30 focus:border-[#d4894a]";

export function WireMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={cn("wire-mark text-white/80", className)} aria-hidden>
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <circle cx="100" cy="100" r="78" strokeWidth="0.7" />
        <circle cx="100" cy="100" r="54" strokeWidth="0.45" />
        <circle cx="100" cy="100" r="22" stroke="#d4894a" strokeWidth="1.2" />
        <path strokeWidth="0.6" d="M100 8c28 18 46 48 46 92s-18 74-46 92" />
        <path strokeWidth="0.6" d="M100 8C72 26 54 56 54 100s18 74 46 92" />
        <path strokeWidth="0.45" d="M22 100h156M100 22v156" opacity="0.45" />
      </g>
    </svg>
  );
}

/** Official PTFE Electronics (P) Ltd. / Silvotef logo framed for high legibility on dark surfaces. */
export function OfficialLogo({ className, imgClassName }: { className?: string; imgClassName?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[2px] bg-[#f4f5f7] px-2.5 py-1 ring-1 ring-white/15 shadow-sm",
        className,
      )}
    >
      <img
        src={officialLogo}
        alt="PTFE Electronics (P) Ltd. — Silvotef"
        className={cn("h-7 w-auto object-contain", imgClassName)}
      />
    </span>
  );
}
