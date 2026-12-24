import BlurReveal from "@/components/kit/BlurReveal";
import StarButton from "@/components/kit/StarButton";

type HeroDriftProps = {
  title?: string;
  description?: string;
  tags?: string[];
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  introDelay?: number;
  className?: string;
};

export default function HeroDrift({
  title = "The 360° marketer.",
  description = "Strategy, creative and execution across the whole funnel, from first glance to final sale.",
  tags = ["360° Strategy", "Full Funnel System", "Indore, India"],
  primaryButton = { text: "See the system", href: "#funnel" },
  secondaryButton,
  introDelay = 0,
  className,
}: HeroDriftProps) {
  return (
    <section aria-label="Introduction" data-drift="hero" className={`relative h-svh min-h-[40rem] overflow-x-clip ${className ?? ""}`}>
      <div className="mx-auto flex h-full w-[var(--container)] flex-col pb-7 pt-24 lg:pb-[1.625rem] lg:pt-[15svh]">
        <BlurReveal as="h1" words={title} delay={introDelay} className="max-w-[12ch] text-balance text-[length:var(--text-display)] font-heading font-medium text-foreground" />
        <div className="flex-1" />
        <div className="relative">
          <div aria-hidden="true" className="absolute -left-[50vw] -right-[50vw] top-0 h-px bg-border lg:bg-[linear-gradient(90deg,var(--border)_0_33%,transparent_33%_67%,var(--border)_67%)]" />
          <div className="flex flex-col gap-6 pt-6 lg:gap-8 lg:pt-7">
            {description && (
              <BlurReveal as="p" delay={introDelay + 0.15} className="max-w-[24rem] text-balance text-[length:var(--text-body)] font-sans text-muted-foreground leading-relaxed">
                {description}
              </BlurReveal>
            )}
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              {tags.length > 0 && (
                <BlurReveal delay={introDelay + 0.3} className="flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-xs font-semibold text-[#7A1F2E]">
                  {tags.map((tag, i) => (
                    <div key={tag} className="flex items-center gap-3">
                      {i > 0 && <div aria-hidden="true" className="hidden size-1 rounded-full bg-[#7A1F2E] lg:block" />}
                      <span className="whitespace-nowrap rounded-full bg-[#7A1F2E]/10 px-3 py-1 border border-[#7A1F2E]/20">{tag}</span>
                    </div>
                  ))}
                </BlurReveal>
              )}
              <BlurReveal delay={introDelay + 0.45} className="flex w-full flex-col gap-1.5 lg:w-auto lg:flex-row">
                {secondaryButton && (
                  <a href={secondaryButton.href} className="btn-secondary">
                    <p className="btn-label">{secondaryButton.text}</p>
                  </a>
                )}
                <StarButton text={primaryButton.text} href={primaryButton.href} className="w-full lg:w-auto" />
              </BlurReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
