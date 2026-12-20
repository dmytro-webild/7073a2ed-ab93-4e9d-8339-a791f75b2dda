import { useState } from "react";
import BlurReveal from "@/components/kit/BlurReveal";
import Media from "@/components/kit/Media";

interface ProjectCard {
  id: string;
  title: string;
  dateOrScope: string;
  category: string;
  frameworkLens: string;
  description: string;
  status?: string;
  imageSrc: string;
  imageAlt: string;
}

const PROJECTS: ProjectCard[] = [
  {
    id: "db-expo",
    title: "Dainik Bhaskar Virtual Expo",
    dateOrScope: "14-16 June 2024",
    category: "Virtual Expo & Metaverse",
    frameworkLens: "AIDA + Fogg Behavior Model",
    description: "Designed a 360° virtual exhibition platform connecting print media readers directly to interactive brand booths via missed call SMS triggers.",
    imageSrc: "https://img.b2bpic.net/free-photo/view-futuristic-vr-glasses-metaverse-concept_23-2151624023.jpg",
    imageAlt: "Virtual reality exhibition booth concept",
  },
  {
    id: "moira-sariya",
    title: "Moira Sariya 3D and AI Experience",
    dateOrScope: "Interactive Trade Campaign",
    category: "Industrial & Experiential",
    frameworkLens: "Experiential Engagement",
    description: "Built an interactive 3D and AI structural showcase allowing architects and contractors to test steel strength simulations in real time.",
    imageSrc: "https://img.b2bpic.net/free-photo/construction-site-silhouettes_1122-870.jpg",
    imageAlt: "Industrial steel structure and construction site",
  },
  {
    id: "metro-greens",
    title: "Aditya Developers Metro Greens Walkthrough",
    dateOrScope: "Real Estate Interactive Tour",
    category: "PropTech Walkthrough",
    frameworkLens: "Immersive Decision Funnel",
    description: "Created photorealistic 3D virtual walkthroughs of residential township layouts, accelerating pre-booking decisions for buyers.",
    imageSrc: "https://img.b2bpic.net/free-photo/modern-luxury-house-architectural-design_23-2150965355.jpg",
    imageAlt: "Modern luxury township architectural design",
  },
  {
    id: "phoenix-citadel",
    title: "Phoenix Citadel Giant Shopping Bags",
    dateOrScope: "Retail Trade Activation",
    category: "Guerrilla & Trade Marketing",
    frameworkLens: "Purple Cow (Seth Godin)",
    description: "Designed and deployed oversized 3D retail bag installations inside Central India's largest shopping mall to disrupt footfall and drive viral sharing.",
    imageSrc: "https://img.b2bpic.net/free-photo/interior-modern-shopping-mall-with-escalator_23-2148130388.jpg",
    imageAlt: "Interior of modern shopping mall atrium",
  },
  {
    id: "v-guard",
    title: "V-Guard POS Retail Displays",
    dateOrScope: "Regional Market Activation",
    category: "Retail Point-of-Sale",
    frameworkLens: "Mere Exposure Effect",
    description: "Standardized point-of-sale display structures across electrical retail outlets, ensuring high visual frequency and brand recall.",
    imageSrc: "https://img.b2bpic.net/free-photo/hardware-store-shelves-stocked-tools-appliances_23-2149362876.jpg",
    imageAlt: "Hardware store shelves stocked with retail appliances",
  },
  {
    id: "kirloskar",
    title: "Kirloskar 3-Year National Contract",
    dateOrScope: "3-Year National Contract",
    category: "Enterprise Brand System",
    frameworkLens: "Systemic Consistency & Multi-touch Trust",
    description: "Secured and executed a 3-year national contract for corporate trade collateral, exhibition booth design, and merchandise distribution.",
    imageSrc: "https://img.b2bpic.net/free-photo/warehouse-logistics-distribution-center_23-2149156321.jpg",
    imageAlt: "Industrial manufacturing and logistics distribution center",
  },
  {
    id: "bob",
    title: "Bank of Baroda T-Shirts & Apparel",
    dateOrScope: "Nationwide Campaign Merchandise",
    category: "Touchpoint Branding",
    frameworkLens: "Physical Touchpoint Branding",
    description: "Produced high-quality branded event merchandise for staff and customer touchpoints across regional branches during nationwide campaigns.",
    imageSrc: "https://img.b2bpic.net/free-photo/smiling-young-volunteers-wearing-matching-uniform-t-shirts_23-2149178945.jpg",
    imageAlt: "Matching branded corporate campaign t-shirts",
  },
  {
    id: "cavora",
    title: "Cavora D2C Brand System",
    dateOrScope: "Full Launch & E-Commerce",
    category: "Full Funnel Brand Launch",
    frameworkLens: "The 7Ps Marketing Mix",
    description: "Orchestrated end-to-end strategy, Shopify e-commerce build, performance ad creatives, and tactile packaging unboxing experience.",
    imageSrc: "https://img.b2bpic.net/free-photo/elegant-skincare-product-packaging-display_23-2149453289.jpg",
    imageAlt: "Elegant skincare product packaging display",
  },
];

export default function WorkStallCards3D() {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  return (
    <section className="relative py-[var(--section-space)] text-foreground">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        {/* Site Header Pattern */}
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            09 · Case Studies & Portfolio
          </BlurReveal>
          <BlurReveal as="h2" words="Where the ideas became real." delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
          <BlurReveal as="p" delay={0.15} className="max-w-[24rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
            Every project is grounded in a specific strategic framework to deliver measurable business impact.
          </BlurReveal>
        </div>

        {/* Interactive 3D Card Stack Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Main Focused Card Display */}
          <div className="lg:col-span-7 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-6 backdrop-blur-[14px] flex flex-col justify-between relative overflow-hidden group">
            <div className="relative h-64 md:h-80 w-full overflow-hidden mb-6 border border-border bg-background">
              <Media
                src={PROJECTS[selectedIdx].imageSrc}
                alt={PROJECTS[selectedIdx].imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="text-[length:var(--text-label)] font-mono px-3 py-1 bg-[#7A1F2E] text-[#F4A63A] border border-[#7A1F2E] uppercase tracking-[var(--label-tracking)]">
                  {PROJECTS[selectedIdx].category}
                </span>
                {PROJECTS[selectedIdx].status && (
                  <span className="text-[length:var(--text-label)] font-mono px-3 py-1 bg-muted text-muted-foreground border border-border uppercase tracking-[var(--label-tracking)]">
                    {PROJECTS[selectedIdx].status}
                  </span>
                )}
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                <span className="text-[length:var(--text-label)] font-mono text-[#F4A63A] bg-[color-mix(in_srgb,var(--background)_90%,transparent)] px-3 py-1 border border-border backdrop-blur-md uppercase tracking-[var(--label-tracking)]">
                  {PROJECTS[selectedIdx].dateOrScope}
                </span>
              </div>
            </div>

            <div>
              <h3 className="text-[length:var(--text-h2)] font-light text-foreground mb-3">
                {PROJECTS[selectedIdx].title}
              </h3>
              <p className="text-[length:var(--text-body)] text-muted-foreground leading-[1.45] mb-6">
                {PROJECTS[selectedIdx].description}
              </p>

              {/* Explicit Framework Lens Line */}
              <div className="p-4 bg-background border border-[#F4A63A]/40 flex items-center justify-between">
                <div>
                  <span className="text-[length:var(--text-label)] font-mono text-[#F4A63A] uppercase tracking-[var(--label-tracking)] block mb-0.5">
                    Strategic Lens Applied
                  </span>
                  <span className="text-[length:var(--text-body)] font-sans font-medium text-foreground">
                    Framework lens: {PROJECTS[selectedIdx].frameworkLens}
                  </span>
                </div>
                <span className="w-2.5 h-2.5 bg-[#F4A63A]" />
              </div>
            </div>
          </div>

          {/* Navigable Project Cards List */}
          <div className="lg:col-span-5 flex flex-col gap-2.5 max-h-[580px] overflow-y-auto pr-1">
            {PROJECTS.map((proj, idx) => {
              const isActive = selectedIdx === idx;
              return (
                <div
                  key={proj.id}
                  onClick={() => setSelectedIdx(idx)}
                  className={`cursor-pointer p-4 border transition-all duration-300 ${
                    isActive
                      ? "bg-[color-mix(in_srgb,var(--background)_95%,transparent)] border-[#F4A63A] shadow-md shadow-[#F4A63A]/10 scale-[1.01]"
                      : "bg-[color-mix(in_srgb,var(--background)_85%,transparent)] border-border hover:border-border/80"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[length:var(--text-label)] font-mono text-[#F4A63A] uppercase tracking-[var(--label-tracking)]">
                      0{idx + 1} · {proj.category}
                    </span>
                    <span className="text-[length:var(--text-label)] font-mono text-muted-foreground px-2 py-0.5 bg-muted border border-border">
                      {proj.dateOrScope}
                    </span>
                  </div>
                  <h4 className="text-[length:var(--text-body)] font-medium font-sans text-foreground mb-1">
                    {proj.title}
                  </h4>
                  <div className="text-[length:var(--text-small)] font-mono text-muted-foreground line-clamp-1">
                    Framework lens: {proj.frameworkLens}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
