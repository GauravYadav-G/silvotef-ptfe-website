import { useSyncExternalStore, type AnchorHTMLAttributes } from "react";

function readFull(): string {
  const h = window.location.hash;
  if (!h.startsWith("#/")) return "/";
  return h.slice(1) || "/";
}

function readPath(): string {
  let p = readFull().split("?")[0];
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  return p || "/";
}

function subscribe(cb: () => void) {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
}

export function usePath() {
  return useSyncExternalStore(subscribe, readPath, () => "/");
}

export function useFullHash() {
  return useSyncExternalStore(subscribe, readFull, () => "/");
}

export function useQueryParam(name: string) {
  const full = useFullHash();
  const q = full.split("?")[1] ?? "";
  return new URLSearchParams(q).get(name);
}

export function getPath() {
  return readPath();
}

export function navigate(to: string) {
  window.location.hash = to === "/" ? "#/" : `#${to}`;
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { to: string };

export function Link({ to, children, onClick, ...rest }: LinkProps) {
  return (
    <a
      href={to === "/" ? "#/" : `#${to}`}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (readFull() === to) {
          e.preventDefault();
          window.dispatchEvent(new Event("sv-samepage"));
        }
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
