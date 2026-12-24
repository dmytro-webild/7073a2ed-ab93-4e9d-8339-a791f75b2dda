import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type StatementStarPassageProps = {
  label?: string;
  title?: string;
  ariaLabel?: string;
  className?: string;
};

const StatementStarPassage = ({
  label = "Full-Funnel System",
  title = "Transforming consumer insights into scalable brand performance.",
  ariaLabel,
  className,
}: StatementStarPassageProps) => (
  <section data-drift="none" aria-label={ariaLabel ?? title} className={cn("relative flex items-center py-[var(--section-space)] bg-background text-foreground", className)}>
    <div className="mx-auto flex w-[var(--container)] flex-col gap-4 rounded-2xl border border-border bg-card p-6 md:p-10 shadow-sm lg:flex-row lg:items-center lg:justify-between">
      {label && <span className="font-sans text-xs font-semibold text-[#7A1F2E]">{label}</span>}
      <BlurReveal as="h2" delay={0.1} className="max-w-[24ch] text-balance text-[length:var(--text-h2)] font-heading font-medium text-foreground lg:text-right">
        {title}
      </BlurReveal>
    </div>
  </section>
);

export default StatementStarPassage;
