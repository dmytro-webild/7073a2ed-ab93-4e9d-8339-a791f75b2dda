import { useState } from "react";
import HeroDrift from "@/components/sections/hero/HeroDrift";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import StatementStarPassage from "@/components/sections/statement/StatementStarPassage";
import Funnel3D from "@/components/sections/funnel/Funnel3D";
import PurpleCow3D from "@/components/sections/purplecow/PurpleCow3D";
import SevenPs3D from "@/components/sections/sevenps/SevenPs3D";
import AidaFogg3D from "@/components/sections/aidafogg/AidaFogg3D";
import MereExposure3D from "@/components/sections/mereexposure/MereExposure3D";
import WorkStallCards3D from "@/components/sections/work/WorkStallCards3D";
import ProofGlobe3D from "@/components/sections/proof/ProofGlobe3D";
import BriefContact3D from "@/components/sections/contact/BriefContact3D";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import IntroSplash from "@/components/loaders/IntroSplash";

export default function HomePage() {
  const [hasSeenSplash, setHasSeenSplash] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      return !!sessionStorage.getItem("akshay_intro_splash_seen");
    } catch {
      return false;
    }
  });

  return (
    <>
      <ParticleDriftStage variant="drift" />

      <IntroSplash onComplete={() => setHasSeenSplash(true)} />

      {/* 1. HERO */}
      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home" className="bg-[#FFFFFF]">
        <HeroDrift
          title="The 360° marketer."
          description="Strategy, creative and execution across the whole funnel, from first glance to final sale."
          tags={[
            "360° Strategy",
            "Full Funnel System",
            "Indore, India"
          ]}
          primaryButton={{
            text: "See the system",
            href: "#funnel"
          }}
          introDelay={hasSeenSplash ? 0 : 1.8}
        />
      </div>

      {/* 2. THE 360° WHEEL */}
      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services" className="bg-[#F7F5F2]">
        <ServicesTiltCards
          tag="Capabilities"
          title="One person. Every angle."
          items={[
            {
              title: "Strategy",
              description: "Defining the roadmap and business objectives.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-people-collaborating-meeting_23-2148826947.jpg",
              imageAlt: "Young people collaborating at meeting",
              href: "#funnel"
            },
            {
              title: "Brand",
              description: "Building long-term equity and identity.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-boards-mdf-material_23-2149418522.jpg",
              imageAlt: "Top view on boards of mdf material",
              href: "#purple-cow"
            },
            {
              title: "Creative",
              description: "Crafting high-impact visual stories.",
              imageSrc: "https://img.b2bpic.net/free-photo/explosive-art-creation-tablet_23-2152014658.jpg",
              imageAlt: "Explosive art creation on tablet",
              href: "#work"
            },
            {
              title: "Execution",
              description: "Delivering end-to-end full-funnel marketing campaigns.",
              imageSrc: "https://img.b2bpic.net/free-photo/research-analysis-ideas-strategy-information-concept_53876-123886.jpg",
              imageAlt: "Research Analysis Ideas Strategy Information Concept",
              href: "#work"
            }
          ]}
          linkText="See frameworks"
        />
      </div>

      {/* 3. STATEMENT */}
      <div id="stars" data-webild-section="StatementStarPassage" data-webild-section-id="StatementStarPassage-1" data-section="stars" className="bg-[#FFFFFF]">
        <StatementStarPassage
          label="Full-Funnel System"
          title="Transforming consumer insights into scalable brand performance."
        />
      </div>

      {/* 4. THE FUNNEL */}
      <div id="funnel" data-webild-section="Funnel3D" data-webild-section-id="Funnel3D-1" data-section="funnel" className="bg-[#F7F5F2]">
        <Funnel3D />
      </div>

      {/* 5. PURPLE COW */}
      <div id="purple-cow" data-webild-section="PurpleCow3D" data-webild-section-id="PurpleCow3D-1" data-section="purple-cow" className="bg-[#FFFFFF]">
        <PurpleCow3D />
      </div>

      {/* 6. THE 7Ps */}
      <div id="seven-ps" data-webild-section="SevenPs3D" data-webild-section-id="SevenPs3D-1" data-section="seven-ps" className="bg-[#F7F5F2]">
        <SevenPs3D />
      </div>

      {/* 7. AIDA + FOGG */}
      <div id="aida-fogg" data-webild-section="AidaFogg3D" data-webild-section-id="AidaFogg3D-1" data-section="aida-fogg" className="bg-[#FFFFFF]">
        <AidaFogg3D />
      </div>

      {/* 8. MERE EXPOSURE */}
      <div id="mere-exposure" data-webild-section="MereExposure3D" data-webild-section-id="MereExposure3D-1" data-section="mere-exposure" className="bg-[#F7F5F2]">
        <MereExposure3D />
      </div>

      {/* 9. WORK */}
      <div id="work" data-webild-section="WorkStallCards3D" data-webild-section-id="WorkStallCards3D-1" data-section="work" className="bg-[#FFFFFF]">
        <WorkStallCards3D />
      </div>

      {/* 10. PROOF */}
      <div id="proof" data-webild-section="ProofGlobe3D" data-webild-section-id="ProofGlobe3D-1" data-section="proof" className="bg-[#F7F5F2]">
        <ProofGlobe3D />
      </div>

      {/* 11. CONTACT */}
      <div id="contact" data-webild-section="BriefContact3D" data-webild-section-id="BriefContact3D-1" data-section="contact" className="bg-[#FFFFFF]">
        <BriefContact3D />
      </div>
    </>
  );
}
