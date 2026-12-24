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
    <footer aria-label="Footer" className={`relative pb-[var(--gutter)] bg-background text-foreground ${className ?? ""}`}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-2 gap-8 rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="col-span-2 grid content-start gap-3 lg:col-span-1">
          <a href="#home" className="flex items-center gap-2.5 font-heading text-lg font-bold text-foreground">
            {logoSrc ? (
              <img src={logoSrc} alt={brand} loading="lazy" decoding="async" className="h-8 w-auto max-w-[14rem] object-contain" />
            ) : (
              <span>{brand}</span>
            )}
          </a>
          {note && <p className="max-w-[18.75rem] text-xs font-sans text-muted-foreground leading-relaxed">{note}</p>}
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="mb-3 font-sans text-xs font-semibold text-[#7A1F2E]">{col.title}</h3>
            <ul className="grid gap-2 text-xs font-sans text-muted-foreground">
              {col.links.map((link) => (
                <li key={link.text}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="transition-colors duration-300 hover:text-foreground hover:underline"
                  >
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {copyright && <p className="col-span-2 border-t border-border pt-6 font-sans text-xs text-muted-foreground lg:col-span-4">{copyright}</p>}
      </div>
    </footer>
  );
}
