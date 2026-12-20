import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import DepthTiltCard from "@/components/library/effects/DepthTiltCard";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const pad = (n: number) => String(n).padStart(2, "0");

type Service = { title: string; description?: string; imageSrc?: string; imageAlt?: string; href?: string; linkText?: string };

type ServicesTiltCardsProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: Service[];
  linkText?: string;
  ariaLabel?: string;
  className?: string;
};

const ServicesTiltCards = ({
  tag = "Services",
  title = "What we build",
  description,
  items = [
    { title: "Forecasting", description: "Demand and revenue models that update as new data lands.", href: "#" },
    { title: "Search over your data", description: "Ask questions in plain words and get answers with their sources.", href: "#" },
    { title: "Data pipelines", description: "Clean, tested feeds from every system you already run.", href: "#" },
  ],
  linkText = "Learn more",
  ariaLabel,
  className,
}: ServicesTiltCardsProps) => {
  const withImages = items.some((item) => item.imageSrc);

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        <div className="flex flex-col gap-4 border border-[#E5E2DD] bg-white/70 p-[1.375rem] backdrop-blur-[12px] shadow-sm lg:p-8">
          {tag && (
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {tag}
            </BlurReveal>
          )}
          <BlurReveal as="h2" words={title} delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light text-[#0A0A0A]" />
          {description && (
            <BlurReveal as="p" delay={0.15} className="max-w-[22.5rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
              {description}
            </BlurReveal>
          )}
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <DepthTiltCard key={index} maxTilt={6} className="h-full">
              <BlurReveal as="article" delay={(index % 4) * 0.1} className="kit-card border border-[#E5E2DD] bg-white/70 backdrop-blur-[12px] shadow-sm flex h-full flex-col gap-6 p-[1.375rem] lg:p-6 hover:border-[#7A1F2E]/50 transition-colors">
                  <p aria-hidden="true" className="whitespace-nowrap font-mono text-[length:var(--text-label)] text-[#7A1F2E] font-semibold">{`[ ${pad(index + 1)} ]`}</p>
                  {withImages && (
                    <div className="relative isolate aspect-[4/3] w-full overflow-hidden bg-[#F7F5F2] border border-[#E5E2DD]">
                      {item.imageSrc && (
                        <Media
                          src={item.imageSrc}
                          alt={item.imageAlt ?? ""}
                          loading="lazy"
                          decoding="async"
                          className="absolute inset-0 size-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                      )}
                    </div>
                  )}
                  <div className="mt-auto flex flex-col gap-2">
                    <h3 className="text-balance text-[length:var(--text-h3)] font-light text-[#0A0A0A] [overflow-wrap:anywhere]">{item.title}</h3>
                    {item.description && (
                      <p className="text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">{item.description}</p>
                    )}
                  </div>
                  {item.href && (
                    <a href={item.href} className="btn-link self-start border-t border-[#E5E2DD] pt-3 text-[length:var(--text-small)] text-[#7A1F2E]">
                      {item.linkText ?? linkText}</a>
                  )}
              </BlurReveal>
            </DepthTiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesTiltCards;