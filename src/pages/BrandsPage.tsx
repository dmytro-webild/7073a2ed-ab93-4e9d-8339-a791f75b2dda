import { Link } from "react-router-dom";
import BlurReveal from "@/components/kit/BlurReveal";

interface BrandItem {
  id: string;
  name: string;
  shortCode: string;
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
    shortCode: "KIR",
    industry: "Industrial Engineering & Equipment",
    framework: "Systemic Consistency & Multi-touch Trust",
    scope: "3-Year National Corporate Contract",
    description: "Managed multi-year trade collateral, nationwide exhibition displays, and corporate merchandise deployment.",
    logoSrc: "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1797781686097-w11bx52r.jpg",
  },
  {
    id: "db",
    name: "Dainik Bhaskar",
    shortCode: "DB",
    industry: "Media & Publishing Group",
    framework: "AIDA + Fogg Behavior Model",
    scope: "Virtual Expo & SMS Journey (14-16 June 2024)",
    description: "Architected print-to-metaverse conversion journey using missed call SMS prompts and custom 360° virtual booths.",
    logoSrc: "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1797781686096-bweafat0.png",
  },
  {
    id: "phoenix",
    name: "Phoenix Citadel",
    shortCode: "PHX",
    industry: "Retail & Commercial Real Estate",
    framework: "Purple Cow (Seth Godin)",
    scope: "Giant 3D Shopping Bag Installations",
    description: "Deploys giant 3D retail bag installations in Central India’s largest mall atrium to disrupt footfall traffic.",
  },
  {
    id: "vguard",
    name: "V-Guard",
    shortCode: "VG",
    industry: "Electricals & Appliances",
    framework: "Mere Exposure Effect",
    scope: "Point-of-Sale Trade Displays",
    description: "High-frequency POS branding across regional retail hardware & electrical outlets.",
  },
  {
    id: "boi",
    name: "Bank of India",
    shortCode: "BOI",
    industry: "Banking & Financial Services",
    framework: "Mere Exposure Effect",
    scope: "Outdoor & Regional Signage Network",
    description: "Consistent high-visibility outdoor signage across key regional traffic corridors.",
    logoSrc: "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1797781686096-pbxplals.jpg",
  },
  {
    id: "moira",
    name: "Moira Sariya",
    shortCode: "MS",
    industry: "Industrial Steel & Construction",
    framework: "Experiential Engagement",
    scope: "3D and AI Structural Experience",
    description: "Interactive digital simulation allowing contractors and engineers to visualize steel strength performance.",
  },
  {
    id: "aditya",
    name: "Aditya Developers",
    shortCode: "ADI",
    industry: "Real Estate & Infrastructure",
    framework: "Immersive Decision Funnel",
    scope: "Metro Greens 3D Township Walkthrough",
    description: "Photorealistic 3D virtual walkthroughs for prospective buyers exploring residential township layouts.",
  },
  {
    id: "cavora",
    name: "Cavora",
    shortCode: "CVR",
    industry: "D2C Skincare & Consumer Goods",
    framework: "The 7Ps Marketing Mix",
    scope: "Full 360° Brand System & Shopify Launch",
    description: "Complete brand development spanning product range pricing, Shopify build, performance marketing, and packaging.",
  },
  {
    id: "bob",
    name: "Bank of Baroda",
    shortCode: "BOB",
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
      <div className="mx-auto flex w-[var(--container)] flex-col gap-6">
        {/* Back Link */}
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-sans text-xs font-semibold text-[#7A1F2E] hover:underline"
          >
            ← Back to Portfolio Home
          </Link>
        </div>

        {/* Site Header Pattern */}
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
          <BlurReveal as="p" className="font-sans text-xs font-semibold text-[#7A1F2E]">
            Brand Directory · Enterprise & Retainer Partners
          </BlurReveal>
          <BlurReveal as="h1" words="Brands I've worked with." delay={0.05} className="text-[length:var(--text-h1)] font-heading font-medium text-foreground" />
          <BlurReveal as="p" delay={0.15} className="max-w-xl text-[length:var(--text-body)] text-muted-foreground">
            Strategic partnerships, trade marketing activations, and full 360° marketing systems executed for industry-leading brands.
          </BlurReveal>
        </div>

        {/* Brands Grid with Logo Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BRANDS.map((brand) => (
            <div
              key={brand.id}
              className="p-6 rounded-2xl border border-border bg-card shadow-sm flex flex-col justify-between hover:border-[#7A1F2E]/40 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  {/* Logo Tile */}
                  <div className="flex items-center gap-2.5 p-2 rounded-xl border border-border bg-[#F7EDE0] shadow-inner">
                    {brand.logoSrc ? (
                      <img
                        src={brand.logoSrc}
                        alt={`${brand.name} logo`}
                        className="h-8 w-8 object-contain rounded bg-white p-0.5 border border-gray-200"
                      />
                    ) : (
                      <span className="flex h-8 w-8 items-center justify-center rounded bg-[#7A1F2E] font-sans text-xs font-bold text-white">
                        {brand.shortCode}
                      </span>
                    )}
                    <span className="font-sans text-xs font-semibold text-[#7A1F2E]">{brand.name}</span>
                  </div>

                  <span className="text-[11px] font-sans text-muted-foreground px-2.5 py-1 bg-muted rounded-full">
                    {brand.industry}
                  </span>
                </div>

                <h2 className="text-[length:var(--text-h3)] font-heading font-medium text-foreground mb-2">
                  {brand.name}
                </h2>
                <div className="text-xs font-sans text-[#7A1F2E] font-medium mb-3">
                  {brand.scope}
                </div>
                <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed mb-6">
                  {brand.description}
                </p>
              </div>

              <div className="pt-4 border-t border-border font-sans text-xs">
                <span className="text-muted-foreground block text-xs font-medium mb-0.5">Where I used it</span>
                <span className="font-semibold text-foreground">{brand.framework}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="p-8 rounded-2xl border border-border bg-card shadow-sm text-center max-w-xl mx-auto flex flex-col items-center gap-4">
          <h3 className="text-[length:var(--text-h3)] font-heading font-medium text-foreground">
            Ready to build a complete 360° marketing system?
          </h3>
          <p className="text-[length:var(--text-body)] text-muted-foreground">
            Get in touch to discuss your campaign objectives and strategy.
          </p>
          <a
            href="/#contact"
            className="btn-primary"
          >
            Submit a Brief ➔
          </a>
        </div>
      </div>
    </div>
  );
}
