import { Link } from "react-router-dom";
import BlurReveal from "@/components/kit/BlurReveal";

interface BrandItem {
  id: string;
  name: string;
  industry: string;
  framework: string;
  scope: string;
  description: string;
  logoSrc?: string;
}

const BRANDS: BrandItem[] = [
  {
    id: "kirloskar",
    name: "Kirloskar",
    industry: "Industrial Engineering & Equipment",
    framework: "Systemic Consistency & Multi-touch Trust",
    scope: "3-Year National Corporate Contract",
    description: "Managed multi-year trade collateral, nationwide exhibition displays, and corporate merchandise deployment.",
    logoSrc: "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1797781686097-w11bx52r.jpg",
  },
  {
    id: "db",
    name: "Dainik Bhaskar",
    industry: "Media & Publishing Group",
    framework: "AIDA + Fogg Behavior Model",
    scope: "Virtual Expo & SMS Journey (14-16 June 2024)",
    description: "Architected print-to-metaverse conversion journey using missed call SMS prompts and custom 360° virtual booths.",
    logoSrc: "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1797781686096-bweafat0.png",
  },
  {
    id: "phoenix",
    name: "Phoenix Citadel",
    industry: "Retail & Commercial Real Estate",
    framework: "Purple Cow (Seth Godin)",
    scope: "Giant 3D Shopping Bag Installations",
    description: "Deploys giant 3D retail bag installations in Central India’s largest mall atrium to disrupt footfall traffic.",
  },
  {
    id: "vguard",
    name: "V-Guard",
    industry: "Electricals & Appliances",
    framework: "Mere Exposure Effect",
    scope: "Point-of-Sale Trade Displays",
    description: "High-frequency POS branding across regional retail hardware & electrical outlets.",
  },
  {
    id: "boi",
    name: "Bank of India",
    industry: "Banking & Financial Services",
    framework: "Mere Exposure Effect",
    scope: "Outdoor & Regional Signage Network",
    description: "Consistent high-visibility outdoor signage across key regional traffic corridors.",
    logoSrc: "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1797781686096-pbxplals.jpg",
  },
  {
    id: "moira",
    name: "Moira Sariya",
    industry: "Industrial Steel & Construction",
    framework: "Experiential Engagement",
    scope: "3D and AI Structural Experience",
    description: "Interactive digital simulation allowing contractors and engineers to visualize steel strength performance.",
  },
  {
    id: "aditya",
    name: "Aditya Developers",
    industry: "Real Estate & Infrastructure",
    framework: "Immersive Decision Funnel",
    scope: "Metro Greens 3D Township Walkthrough",
    description: "Photorealistic 3D virtual walkthroughs for prospective buyers exploring residential township layouts.",
  },
  {
    id: "cavora",
    name: "Cavora",
    industry: "D2C Skincare & Consumer Goods",
    framework: "The 7Ps Marketing Mix",
    scope: "Full 360° Brand System & Shopify Launch",
    description: "Complete brand development spanning product range pricing, Shopify build, performance marketing, and packaging.",
  },
  {
    id: "bob",
    name: "Bank of Baroda",
    industry: "Banking & Financial Services",
    framework: "Physical Touchpoint Branding",
    scope: "National Campaign Merchandise",
    description: "Custom event apparel and campaign merchandise for nationwide customer touchpoints.",
    logoSrc: "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1797781686096-r3k4kebh.png",
  },
];

export default function BrandsPage() {
  return (
    <div className="py-[var(--section-space)] bg-background text-foreground min-h-svh">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        {/* Back Link */}
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#F4A63A] hover:underline"
          >
            ← Back to Portfolio Home
          </Link>
        </div>

        {/* Site Header Pattern */}
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            Brand Directory · Enterprise & Retainer Partners
          </BlurReveal>
          <BlurReveal as="h1" words="Brands I've worked with." delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
          <BlurReveal as="p" delay={0.15} className="max-w-[28rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
            Strategic partnerships, trade marketing activations, and full 360° marketing systems executed for industry-leading brands.
          </BlurReveal>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BRANDS.map((brand) => (
            <div
              key={brand.id}
              className="kit-card p-6 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] backdrop-blur-[14px] flex flex-col justify-between hover:border-[#F4A63A]/50 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[length:var(--text-label)] font-mono text-[#F4A63A] px-2.5 py-1 bg-[#7A1F2E]/40 border border-[#7A1F2E] uppercase tracking-[var(--label-tracking)]">
                    {brand.industry}
                  </span>
                  {brand.logoSrc && (
                    <img
                      src={brand.logoSrc}
                      alt={`${brand.name} logo`}
                      className="h-6 w-auto max-w-[5rem] object-contain rounded bg-white/10 p-0.5 border border-white/20"
                    />
                  )}
                </div>
                <h2 className="text-[length:var(--text-h2)] font-light text-foreground mb-2 flex items-center gap-2">
                  {brand.name}
                </h2>
                <div className="text-[length:var(--text-label)] font-mono text-[#F4A63A] mb-3 uppercase tracking-[var(--label-tracking)]">
                  {brand.scope}
                </div>
                <p className="text-[length:var(--text-body)] text-muted-foreground leading-[1.45] mb-6">
                  {brand.description}
                </p>
              </div>

              <div className="pt-4 border-t border-border font-mono text-[length:var(--text-label)] text-foreground">
                <span className="text-muted-foreground block text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] mb-0.5">Framework Alignment</span>
                {brand.framework}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="p-8 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] backdrop-blur-[14px] text-center max-w-xl mx-auto flex flex-col items-center gap-4">
          <h3 className="text-[length:var(--text-h3)] font-light text-foreground">
            Ready to build a complete 360° marketing system?
          </h3>
          <p className="text-[length:var(--text-body)] text-muted-foreground leading-[1.45]">
            Get in touch to discuss your campaign objectives and strategy.
          </p>
          <Link
            to="/#contact"
            className="inline-block px-6 py-3 border border-[#F4A63A] bg-[#F4A63A] text-background font-mono text-[length:var(--text-label)] font-bold uppercase tracking-[var(--label-tracking)] transition-colors hover:bg-[#e0952d]"
          >
            Submit a Brief ➔
          </Link>
        </div>
      </div>
    </div>
  );
}
