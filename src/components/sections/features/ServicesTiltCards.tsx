import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import DepthTiltCard from "@/components/library/effects/DepthTiltCard";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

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
  tag = "Capabilities",
  title = "One person. Every angle.",
  description,
  items = [],
  linkText = "Learn more",
  ariaLabel,
  className,
}: ServicesTiltCardsProps) => {
  const withImages = items.some((item) => item.imageSrc);

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground bg-background", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col gap-6">
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
          {tag && (
            <span className="font-sans text-xs font-semibold text-[#7A1F2E]">
              {tag}
            </span>
          )}
          <BlurReveal as="h2" words={title} delay={0.05} className="text-[length:var(--text-h2)] font-heading font-medium text-foreground" />
          {description && (
            <p className="text-[length:var(--text-body)] text-muted-foreground max-w-xl">
              {description}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <DepthTiltCard key={index} maxTilt={6} className="h-full">
              <BlurReveal as="article" delay={(index % 4) * 0.1} className="p-6 rounded-2xl border border-border bg-card shadow-sm flex h-full flex-col justify-between hover:border-[#7A1F2E]/40 transition-all">
                  <span className="font-sans text-xs font-semibold text-[#7A1F2E]">{`0${index + 1}`}</span>
                  {withImages && item.imageSrc && (
                    <div className="relative my-4 aspect-[4/3] w-full overflow-hidden rounded-xl border border-border">
                      <Media
                        src={item.imageSrc}
                        alt={item.imageAlt ?? ""}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 size-full object-cover"
                      />
                    </div>
                  )}
                  <div className="mt-auto flex flex-col gap-2">
                    <h3 className="text-[length:var(--text-h3)] font-heading font-medium text-foreground">{item.title}</h3>
                    {item.description && (
                      <p className="text-xs font-sans text-muted-foreground leading-relaxed">{item.description}</p>
                    )}
                  </div>
                  {item.href && (
                    <a href={item.href} className="inline-flex items-center gap-1 self-start pt-4 text-xs font-sans font-medium text-[#7A1F2E] hover:underline">
                      {item.linkText ?? linkText} ➔
                    </a>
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
