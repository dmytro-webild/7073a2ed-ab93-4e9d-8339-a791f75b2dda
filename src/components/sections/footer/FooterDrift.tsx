type FooterDriftProps = {
  brand?: string;
  logoSrc?: string;
  note?: string;
  columns?: { title: string; links: { text: string; href: string }[] }[];
  copyright?: string;
  className?: string;
};

export default function FooterDrift({
  brand = "Akshay Jain",
  logoSrc,
  note = "360° marketing strategy, creative direction, and system execution based in Indore, India.",
  columns = [
    { title: "Navigation", links: [{ text: "Overview", href: "#home" }, { text: "The Funnel", href: "#funnel" }, { text: "Work Portfolio", href: "#work" }] },
    { title: "Frameworks", links: [{ text: "Purple Cow", href: "#purple-cow" }, { text: "The 7Ps Mix", href: "#seven-ps" }] },
    { title: "Connect", links: [{ text: "LinkedIn", href: "https://www.linkedin.com/in/akshayjain360/" }, { text: "jain112akshay@gmail.com", href: "mailto:jain112akshay@gmail.com" }, { text: "+91-6232111243", href: "tel:+916232111243" }] },
  ],
  copyright = "© 2026 Akshay Jain. All rights reserved.",
  className,
}: FooterDriftProps) {
  return (
    <footer aria-label="Footer" className={`relative pb-[var(--gutter)] ${className ?? ""}`}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-2 gap-8 border border-[#E5E2DD] bg-white/70 p-[1.375rem] backdrop-blur-[12px] shadow-sm lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:p-8">
        <div className="col-span-2 grid content-start gap-[1.125rem] lg:col-span-1">
          <a href="#home" className="flex items-center gap-2.5 text-[length:var(--text-body)]">
            {logoSrc ? (
              <img src={logoSrc} alt={brand} loading="lazy" decoding="async" className="h-[2rem] w-auto max-w-[14rem] object-contain" />
            ) : (
              <div className="flex items-center gap-2">
                <span className="flex size-[26px] items-center justify-center rounded bg-[#7A1F2E] font-mono text-xs font-bold text-white shadow-sm">
                  AJ
                </span>
                <p className="font-bold text-[#0A0A0A] text-lg">{brand}</p>
              </div>
            )}
          </a>
          {note && <p className="max-w-[18.75rem] text-balance text-[length:var(--text-label)] uppercase leading-[1.35] tracking-[0.02em] text-muted-foreground">{note}</p>}
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="mb-[1.125rem] font-sans text-[length:var(--text-label)] font-semibold uppercase leading-[1.35] tracking-[0.04em] text-[#0A0A0A]">{col.title}</h3>
            <ul className="grid gap-2.5 text-[length:var(--text-small)] text-muted-foreground">
              {col.links.map((link) => (
                <li key={link.text}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="transition-colors duration-300 hover:text-[#7A1F2E] hover:underline"
                  >
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {copyright && <p className="col-span-2 border-t border-[#E5E2DD] pt-6 font-mono text-[length:var(--text-label)] text-muted-foreground lg:col-span-4">{copyright}</p>}
      </div>
    </footer>
  );
}