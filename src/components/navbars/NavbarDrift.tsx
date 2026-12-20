"use client";

import { useRef, useState } from "react";
import useMenuDialog from "@/components/kit/useMenuDialog";

type NavbarDriftProps = {
  brand?: string;
  logoSrc?: string;
  navItems?: { name: string; href: string }[];
  primaryButton?: { text: string; href: string };
  className?: string;
};

export default function NavbarDrift({
  brand = "Akshay Jain",
  logoSrc,
  navItems = [
    { name: "Home", href: "#home" },
    { name: "Work", href: "#work" },
    { name: "About", href: "/brands" },
  ],
  primaryButton = { text: "Contact", href: "#contact" },
  className,
}: NavbarDriftProps) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  useMenuDialog(open, panelRef, () => setOpen(false));

  return (
    <header className={`fixed left-1/2 top-3.5 z-50 w-[min(41.25rem,100%-2*var(--gutter))] -translate-x-1/2 ${className ?? ""}`}>
      <div ref={panelRef} className="relative border border-[#E5E2DD] bg-white/80 text-[#0A0A0A] backdrop-blur-[12px] shadow-sm">
        <div className="flex h-[2.875rem] items-center justify-between gap-4 py-[7px] pl-4 pr-[7px]">
          <a href="#home" className="flex items-center gap-2.5 text-[length:var(--text-body)] font-medium">
            {logoSrc ? (
              <img src={logoSrc} alt={brand} loading="eager" decoding="async" className="h-[1.5rem] w-auto max-w-[9rem] object-contain" />
            ) : (
              <div className="flex items-center gap-2">
                <span className="flex size-[22px] items-center justify-center rounded bg-[#7A1F2E] font-mono text-[10px] font-bold text-white shadow-sm">
                  AJ
                </span>
                <p className="whitespace-nowrap font-medium text-[#0A0A0A]">{brand}</p>
              </div>
            )}
          </a>
          <nav aria-label="Main" className="hidden items-center gap-[1.625rem] min-[94.5rem]:flex">
            {navItems.map((item) => (
              <a key={item.href + item.name} href={item.href} className="whitespace-nowrap text-[length:var(--text-small)] text-muted-foreground transition-colors duration-300 hover:text-[#7A1F2E] focus-visible:text-[#7A1F2E] focus-visible:outline-none font-medium">
                {item.name}
              </a>
            ))}
          </nav>
          <div className="flex h-full items-center gap-1.5">
            <a href={primaryButton.href} className="btn-primary hidden h-full min-h-0 gap-2 px-3.5 text-[length:var(--text-small)] lg:flex">
              <p>{primaryButton.text}</p>
              <p aria-hidden="true">·</p>
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="relative flex aspect-square h-full items-center justify-center border border-[#0A0A0A] text-[#0A0A0A] min-[94.5rem]:hidden"
            >
              <div aria-hidden="true" className={`absolute h-px w-3.5 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
              <div aria-hidden="true" className={`absolute h-px w-3.5 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
            </button>
          </div>
        </div>
        <div className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out)] lg:absolute lg:right-[-1px] lg:top-full lg:mt-[7px] lg:w-[22rem] lg:bg-white min-[94.5rem]:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`} inert={!open}>
          <div className="overflow-hidden bg-white/95 backdrop-blur-md border border-[#E5E2DD] shadow-lg">
            <nav aria-label="Mobile" className="flex flex-col border-t border-[#E5E2DD] px-4 pb-4 pt-2 lg:border">
              {navItems.map((item) => (
                <a key={item.href + item.name} href={item.href} onClick={() => setOpen(false)} className="border-b border-[#E5E2DD] py-3.5 text-[length:var(--text-h3)] font-light tracking-[-0.03em] text-[#0A0A0A] hover:text-[#7A1F2E]">
                  {item.name}
                </a>
              ))}
              <a href={primaryButton.href} onClick={() => setOpen(false)} className="btn-primary mt-4 w-full lg:hidden">
                <p className="btn-label">{primaryButton.text}</p>
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}