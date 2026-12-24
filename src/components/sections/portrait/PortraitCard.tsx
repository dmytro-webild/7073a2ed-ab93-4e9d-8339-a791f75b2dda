import BlurReveal from "@/components/kit/BlurReveal";

const PORTRAIT_PHOTO =
  "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1798094388031-1p06uyyh.jpg";

export default function PortraitCard() {
  return (
    <section className="relative py-[calc(var(--section-space)*0.75)] bg-background text-foreground">
      <div className="mx-auto w-[var(--container)]">
        <div className="rounded-3xl border border-border bg-card p-6 md:p-10 shadow-lg shadow-black/5 flex flex-col md:flex-row items-center gap-8 md:gap-12">
          {/* Rounded Portrait Image */}
          <div className="relative shrink-0 w-48 h-48 sm:w-60 sm:h-60 rounded-2xl overflow-hidden border border-border shadow-md">
            <img
              src={PORTRAIT_PHOTO}
              alt="Akshay Jain, Brand Strategist and Marketer"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          </div>

          {/* Heading & Bios */}
          <div className="flex flex-col gap-4 text-center md:text-left">
            <span className="inline-self-center md:self-start px-3 py-1 bg-[#7A1F2E]/10 border border-[#7A1F2E]/30 text-[#7A1F2E] font-sans text-xs font-semibold rounded-full">
              Brand Leader & Strategist
            </span>

            <BlurReveal
              as="h2"
              words="Akshay Jain, Brand Strategist and Marketer"
              className="text-[length:var(--text-h2)] font-heading text-foreground font-medium leading-tight"
            />

            <p className="text-[length:var(--text-body)] text-muted-foreground max-w-2xl leading-relaxed">
              360° marketing strategy, creative direction, and system execution based in Indore, India. Specializing in transforming complex consumer insights into scalable brand performance across physical, digital, and experiential touchpoints.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              <a href="#contact" className="btn-primary text-xs px-5 py-2">
                Get in touch
              </a>
              <a href="https://www.linkedin.com/in/akshayjain360/" target="_blank" rel="noopener noreferrer" className="btn-secondary text-xs px-5 py-2">
                LinkedIn Profile ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
