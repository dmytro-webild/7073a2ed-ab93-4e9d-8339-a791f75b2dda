import { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import BlurReveal from "@/components/kit/BlurReveal";
import Lazy3DCanvas from "@/components/ui/Lazy3DCanvas";

function FunnelMesh({ activeZone }: { activeZone: number }) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.4;
    }
  });

  const coneColor = activeZone === 0 ? "#F4A63A" : "#7A1F2E";
  const midColor = activeZone === 1 ? "#F4A63A" : "#5A1824";
  const stemColor = activeZone === 2 ? "#F4A63A" : "#3A1017";

  return (
    <group ref={meshRef}>
      {/* Top Rim */}
      <mesh position={[0, 2.2, 0]}>
        <torusGeometry args={[1.5, 0.08, 16, 32]} />
        <meshStandardMaterial color="#F4A63A" roughness={0.3} metalness={0.2} />
      </mesh>

      {/* TOFU Wide Cone */}
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[1.5, 0.7, 1.8, 32, 1, true]} />
        <meshStandardMaterial
          color={coneColor}
          transparent
          opacity={0.7}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* MOFU Middle */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.7, 0.35, 1.2, 32, 1, true]} />
        <meshStandardMaterial
          color={midColor}
          transparent
          opacity={0.8}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* BOFU Stem */}
      <mesh position={[0, -1.2, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 1.6, 32, 1, true]} />
        <meshStandardMaterial
          color={stemColor}
          transparent
          opacity={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function FunnelFallback() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
      <div className="w-32 h-32 rounded-full border-4 border-[#7A1F2E] flex flex-col items-center justify-center bg-[#F7EDE0] shadow-inner mb-3">
        <span className="text-xs font-semibold text-[#7A1F2E]">TOFU · MOFU · BOFU</span>
        <span className="text-lg font-heading text-foreground font-bold">360° Funnel</span>
      </div>
      <p className="text-xs font-sans text-muted-foreground">Interactive conversion funnel architecture</p>
    </div>
  );
}

export default function Funnel3D() {
  const [activeZone, setActiveZone] = useState<number>(0);
  const [showMore, setShowMore] = useState(false);

  const zones = [
    {
      id: 0,
      stage: "TOFU Awareness",
      label: "Top of Funnel · Initial Reach & First Impression",
      description: "Capturing wide audience attention through high-impact physical and digital touchpoints.",
      channels: ["Signage & Billboards", "Expo Ads & Virtual Stalls", "Social Content & Brand Campaigns"],
    },
    {
      id: 1,
      stage: "MOFU Consideration",
      label: "Middle of Funnel · Engagement & Deep Evaluation",
      description: "Nurturing interest with interactive 360° walkthroughs, clear product positioning, and organic discovery.",
      channels: ["Virtual 360° Tours", "Interactive Product Displays", "Targeted SEO & Content Architecture"],
    },
    {
      id: 2,
      stage: "BOFU Decision",
      label: "Bottom of Funnel · Conversion & Retail Action",
      description: "Closing the loop at point-of-sale through compelling merchandising, offers, and direct action prompts.",
      channels: ["Dealer & Retail Merchandise", "Point-of-Sale Counters", "Time-Sensitive Offers & Prompts"],
    },
  ];

  return (
    <section className="relative py-[var(--section-space)] text-foreground bg-background">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-6">
        {/* Headline & Line */}
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
          <span className="font-sans text-xs font-semibold text-[#7A1F2E]">
            Conversion System Architecture
          </span>
          <BlurReveal as="h2" words="From stranger to customer." delay={0.05} className="text-[length:var(--text-h2)] font-heading font-medium text-foreground" />
          <p className="text-[length:var(--text-body)] text-muted-foreground max-w-xl">
            A structured 360° marketing funnel ensuring no drop-offs between initial awareness and final sale.
          </p>
        </div>

        {/* Visual: 3D Funnel */}
        <div className="rounded-2xl border border-border bg-card p-4 md:p-6 shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[400px]">
          <div className="w-full h-[320px] md:h-[380px] relative">
            <Lazy3DCanvas fallback={<FunnelFallback />}>
              <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }}>
                <ambientLight intensity={0.9} />
                <directionalLight position={[5, 8, 5]} intensity={1.5} color="#F4A63A" />
                <directionalLight position={[-5, -4, -2]} intensity={0.8} color="#7A1F2E" />
                <FunnelMesh activeZone={activeZone} />
              </Canvas>
            </Lazy3DCanvas>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border">
            <span className="font-sans text-xs font-semibold text-[#7A1F2E]">
              3D Funnel Visualization · Zone {activeZone + 1} of 3
            </span>
            <button
              onClick={() => setShowMore(!showMore)}
              className="btn-secondary text-xs px-4 py-1.5"
            >
              {showMore ? "Less" : "More"}
            </button>
          </div>
        </div>

        {/* Extra Details behind More button */}
        {showMore && (
          <div className="flex flex-col gap-3 animate-fadeIn">
            {zones.map((zone) => {
              const isActive = activeZone === zone.id;
              return (
                <div
                  key={zone.id}
                  onClick={() => setActiveZone(zone.id)}
                  className={`cursor-pointer transition-all duration-300 p-6 rounded-xl border ${
                    isActive
                      ? "bg-card border-[#7A1F2E] shadow-md"
                      : "bg-card/60 border-border hover:border-border/80"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`font-sans text-xs font-semibold ${isActive ? "text-[#7A1F2E]" : "text-muted-foreground"}`}>
                      {zone.stage}
                    </span>
                    <span className={`w-2.5 h-2.5 rounded-full ${isActive ? "bg-[#7A1F2E]" : "bg-border"}`} />
                  </div>
                  <h3 className="text-[length:var(--text-h3)] font-heading font-medium text-foreground mb-2">
                    {zone.label}
                  </h3>
                  <p className="text-[length:var(--text-body)] text-muted-foreground mb-4 leading-relaxed">
                    {zone.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {zone.channels.map((channel, i) => (
                      <span
                        key={i}
                        className="text-xs font-sans px-3 py-1 rounded-full bg-[#7A1F2E]/10 text-[#7A1F2E] border border-[#7A1F2E]/20"
                      >
                        {channel}
                      </span>
                    ))}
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
