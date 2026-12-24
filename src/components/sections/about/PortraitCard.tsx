import BlurReveal from "@/components/kit/BlurReveal";
import Media from "@/components/kit/Media";
import StarButton from "@/components/kit/StarButton";
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";

type PortraitCardProps = {
  heading?: string;
  subheading?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
};

export default function PortraitCard({
  heading = "Akshay Jain, Brand Strategist and Marketer",
  subheading = "About Me",
  description = "Driving brand growth through 360° marketing strategy, consumer psychology, and creative execution. Transforming complex funnel dynamics into seamless customer experiences.",
  imageSrc = "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1798095741352-zkfq7top.jpg",
  imageAlt = "Akshay Jain, Brand Strategist and Marketer",
  className = "",
}: PortraitCardProps) {
  return (
    <section aria-label="Portrait & Profile" className={`py-[var(--section-space)] relative overflow-hidden ${className}`}>
      <div className="mx-auto w-[var(--container)]">
        {/* Main Rounded Card fitting site style */}
        <div className="relative overflow-hidden rounded-2xl lg:rounded-3xl border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-6 md:p-10 lg:p-12 backdrop-blur-[14px]">
          {/* Subtle background ambient glows matching site accent theme */}
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -left-24 -bottom-24 size-96 rounded-full bg-[color-mix(in_srgb,var(--accent)_8%,transparent)] blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Portrait Image Container */}
            <div className="lg:col-span-5 relative group">
              <div className="relative overflow-hidden rounded-xl lg:rounded-2xl border border-border shadow-md">
                <Media
                  src={imageSrc}
                  alt={imageAlt}
                  className="w-full h-[400px] sm:h-[480px] lg:h-[520px] object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-70 pointer-events-none" />

                {/* Badge Overlay on Image */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between backdrop-blur-md bg-background/80 border border-border rounded-lg px-4 py-3 text-foreground">
                  <div className="flex items-center gap-2.5">
                    <div className="size-2 rounded-full bg-accent animate-pulse" />
                    <span className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-muted-foreground">Available for Consulting</span>
                  </div>
                  <Sparkles className="size-4 text-accent" />
                </div>
              </div>
            </div>

            {/* Content Container */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              {subheading && (
                <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground flex items-center gap-2">
                  <span className="inline-block w-6 h-px bg-border" />
                  {subheading}
                </BlurReveal>
              )}

              <BlurReveal
                as="h2"
                words={heading}
                className="text-[length:var(--text-h2)] font-light leading-[1.12] text-foreground tracking-tight text-balance"
              />

              {description && (
                <BlurReveal
                  as="p"
                  delay={0.15}
                  className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed text-balance"
                >
                  {description}
                </BlurReveal>
              )}

              {/* Highlights / Capabilities */}
              <BlurReveal delay={0.25} className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  "360° Funnel Architecture",
                  "Brand Strategy & Identity",
                  "Consumer Psychology & Retention",
                  "Full-Funnel Campaign Execution"
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 border border-border bg-muted/40 p-3.5">
                    <CheckCircle2 className="size-4 text-accent shrink-0" />
                    <span className="text-[length:var(--text-small)] font-mono text-foreground">{item}</span>
                  </div>
                ))}
              </BlurReveal>

              {/* Action Buttons */}
              <BlurReveal delay={0.35} className="flex flex-wrap items-center gap-4 pt-4">
                <StarButton text="Get in Touch" href="#contact" />
                <a href="#services" className="btn-secondary">
                  <span>Explore Strategy</span>
                  <ArrowUpRight className="size-4" />
                </a>
              </BlurReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

