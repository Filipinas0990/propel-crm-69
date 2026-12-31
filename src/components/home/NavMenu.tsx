import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { NavItem } from "./content";

const itemCls = (on: boolean) =>
  `relative flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[15px] font-semibold transition-colors duration-300 lg:px-7 ${
    on ? "text-white" : "text-h-soft hover:text-h-ink"
  }`;

/** Pílula escura do item ativo, com a "luz" acesa na borda de cima da barra. */
const ActivePill = ({ on }: { on: boolean }) => (
  <span aria-hidden className={`pointer-events-none absolute inset-0 transition-[opacity,transform] duration-300 ${on ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}>
    <span className="absolute inset-0 rounded-full bg-h-deep" />
    <span className="absolute -top-[9px] left-1/2 h-[5px] w-10 -translate-x-1/2 rounded-t-full bg-h-blue" />
    <span className="absolute -top-5 left-1/2 h-6 w-16 -translate-x-1/2 rounded-full bg-h-blue/35 blur-md" />
  </span>
);

/** Item da barra (desktop). Com `links`, abre um submenu por mouse, toque ou teclado. */
const NavMenu = ({ item, active }: { item: NavItem; active: boolean }) => {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const pointer = useRef("");

  if (!item.links) {
    return (
      <a href={item.href} aria-current={active ? "true" : undefined} className={itemCls(active)}>
        <ActivePill on={active} />
        <span className="relative">{item.label}</span>
      </a>
    );
  }

  return (
    <div
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        button.current?.focus();
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        onPointerDown={(e) => (pointer.current = e.pointerType)}
        onClick={(e) => {
          // No mouse o submenu já abriu ao passar por cima: o clique não pode fechá-lo.
          const byMouse = e.detail > 0 && pointer.current === "mouse";
          setOpen((v) => byMouse || !v);
        }}
        className={itemCls(active)}
      >
        <ActivePill on={active} />
        <span className="relative">{item.label}</span>
        <ChevronDown aria-hidden className={`relative h-3.5 w-3.5 opacity-60 transition-transform duration-200 ${open ? "rotate-180" : ""}`} strokeWidth={2.6} />
      </button>
      {open && (
        <div className="absolute left-1/2 top-full z-10 -translate-x-1/2 pt-3">
          <ul className="w-max min-w-[220px] rounded-2xl border border-h-line bg-white p-2 shadow-[0_24px_50px_-20px_rgba(11,26,51,0.35)]">
            {item.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-2.5 text-[14.5px] font-medium text-h-ink transition-colors hover:bg-h-paper hover:text-h-blue"
                >
                  {l.label}
                  {l.hint && <span className="mt-0.5 block text-[13px] font-normal text-h-muted">{l.hint}</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default NavMenu;
