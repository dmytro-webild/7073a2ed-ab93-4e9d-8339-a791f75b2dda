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
    imageSrc: "https://img.b2bpic.net/free-photo/female-architect-using-virtual-reality-goggles-empty-apartment-real-estate-agent-talking-with-client-background_482257-29447.jpg",
    imageAlt: "Female architect using virtual reality goggles in empty apartment and real estate agent talking with client in the background",
  },
  {
    id: "moira-sariya",
    title: "Moira Sariya 3D and AI Experience",
    dateOrScope: "Interactive Trade Campaign",
    category: "Industrial & Experiential",
    frameworkLens: "Experiential Engagement",
    description: "Built an interactive 3D and AI structural showcase allowing architects and contractors to test steel strength simulations in real time.",
    imageSrc: "https://img.b2bpic.net/free-photo/low-angle-view-building-ceiling_1359-966.jpg",
    imageAlt: "Low angle view of building ceiling",
  },
  {
    id: "metro-greens",
    title: "Aditya Developers Metro Greens Walkthrough",
    dateOrScope: "Real Estate Interactive Tour",
    category: "PropTech Walkthrough",
    frameworkLens: "Immersive Decision Funnel",
    description: "Created photorealistic 3D virtual walkthroughs of residential township layouts, accelerating pre-booking decisions for buyers.",
    imageSrc: "https://img.b2bpic.net/free-photo/neo-brutalism-inspired-building_23-2151004648.jpg",
    imageAlt: "Neo-brutalism inspired building",
  },
  {
    id: "phoenix-citadel",
    title: "Phoenix Citadel Giant Shopping Bags",
    dateOrScope: "Retail Trade Activation",
    category: "Guerrilla & Trade Marketing",
    frameworkLens: "Purple Cow (Seth Godin)",
    description: "Designed and deployed oversized 3D retail bag installations inside Central India's largest shopping mall to disrupt footfall and drive viral sharing.",
    imageSrc: "https://img.b2bpic.net/free-photo/cinematic-style-mall_23-2151551294.jpg",
    imageAlt: "Cinematic style mall",
  },
  {
    id: "v-guard",
    title: "V-Guard POS Retail Displays",
    dateOrScope: "Regional Market Activation",
    category: "Retail Point-of-Sale",
    frameworkLens: "Mere Exposure Effect",
    description: "Standardized point-of-sale display structures across electrical retail outlets, ensuring high visual frequency and brand recall.",
    imageSrc: "https://img.b2bpic.net/free-photo/shelves-with-food-unfocused_1203-845.jpg",
    imageAlt: "Shelves with food unfocused",
  },
  {
    id: "kirloskar",
    title: "Kirloskar 3-Year National Contract",
    dateOrScope: "3-Year National Contract",
    category: "Enterprise Brand System",
    frameworkLens: "Systemic Consistency & Multi-touch Trust",
    description: "Secured and executed a 3-year national contract for corporate trade collateral, exhibition booth design, and merchandise distribution.",
    imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-woman-working_23-2148902524.jpg",
    imageAlt: "Medium shot woman working",
  },
];

export default function WorkStallCards3D() {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="relative py-[var(--section-space)] text-foreground bg-background">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-6">
        {/* Headline & Line */}
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
          <span className="font-sans text-xs font-semibold text-[#7A1F2E]">
            The work
          </span>
          <BlurReveal as="h2" words="Where the ideas became real." delay={0.05} className="text-[length:var(--text-h2)] font-heading font-medium text-foreground" />
          <p className="text-[length:var(--text-body)] text-muted-foreground max-w-xl">
            Every project is grounded in a specific strategic framework to deliver measurable business impact.
          </p>
        </div>

        {/* Visual: Main Showcase Card */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm flex flex-col justify-between">
          <div className="relative h-64 md:h-80 w-full overflow-hidden rounded-xl border border-border mb-6">
            <Media
              src={PROJECTS[selectedIdx].imageSrc}
              alt={PROJECTS[selectedIdx].imageAlt}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4">
              <span className="text-xs font-sans font-semibold px-3 py-1 rounded-full bg-[#7A1F2E] text-white">
                {PROJECTS[selectedIdx].category}
              </span>
            </div>
            <div className="absolute bottom-4 right-4">
              <span className="text-xs font-sans px-3 py-1 rounded-full bg-card/90 border border-border text-foreground font-medium backdrop-blur-md">
                {PROJECTS[selectedIdx].dateOrScope}
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-[length:var(--text-h2)] font-heading font-medium text-foreground mb-2">
              {PROJECTS[selectedIdx].title}
            </h3>
            <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed mb-4">
              {PROJECTS[selectedIdx].description}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border">
              <span className="font-sans text-xs font-semibold text-[#7A1F2E]">
                Where I used it: {PROJECTS[selectedIdx].frameworkLens}
              </span>
              <button
                onClick={() => setShowMore(!showMore)}
                className="btn-secondary text-xs px-4 py-1.5"
              >
                {showMore ? "Less" : "More"}
              </button>
            </div>
          </div>
        </div>

        {/* Extra Detail behind More button */}
        {showMore && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fadeIn">
            {PROJECTS.map((proj, idx) => {
              const isSelected = selectedIdx === idx;
              return (
                <div
                  key={proj.id}
                  onClick={() => setSelectedIdx(idx)}
                  className={`cursor-pointer p-5 rounded-xl border transition-all duration-300 flex flex-col justify-between ${
                    isSelected
                      ? "bg-card border-[#7A1F2E] shadow-md"
                      : "bg-card/60 border-border hover:border-border/80"
                  }`}
                >
                  <div>
                    <span className="font-sans text-[11px] font-semibold text-[#7A1F2E] block mb-1">
                      {proj.category}
                    </span>
                    <h4 className="font-heading text-base font-medium text-foreground mb-2">
                      {proj.title}
                    </h4>
                    <p className="font-sans text-xs text-muted-foreground line-clamp-3 mb-4">
                      {proj.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-border flex justify-between items-center text-xs">
                    <span className="font-sans text-muted-foreground text-[11px]">
                      Where I used it: <strong className="text-foreground">{proj.frameworkLens}</strong>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
