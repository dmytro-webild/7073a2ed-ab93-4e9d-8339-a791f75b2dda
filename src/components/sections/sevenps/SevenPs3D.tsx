import { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import BlurReveal from "@/components/kit/BlurReveal";
import Lazy3DCanvas from "@/components/ui/Lazy3DCanvas";

interface PillarData {
  id: number;
  p: string;
  cavoraLine: string;
  detail: string;
  height: number;
}

const PILLARS: PillarData[] = [
  { id: 0, p: "Product", cavoraLine: "Skincare product range expansion & formulation standards", detail: "Developing a focused high-margin SKU portfolio tailored to consumer demand.", height: 1.8 },
  { id: 1, p: "Price", cavoraLine: "Tiered value-based pricing architecture", detail: "Establishing competitive price points for entry, bundle, and subscription tiers.", height: 2.2 },
  { id: 2, p: "Place", cavoraLine: "Shopify D2C store & key marketplace distribution", detail: "Multi-channel access spanning proprietary e-commerce and major marketplaces.", height: 2.6 },
  { id: 3, p: "Promotion", cavoraLine: "High-converting SEO & creative advertising assets", detail: "Combining organic search visibility with performance creative across digital channels.", height: 3.0 },
  { id: 4, p: "People", cavoraLine: "Dedicated customer experience & brand advocate team", detail: "Training brand reps and support specialists to deliver consistent brand voice.", height: 2.4 },
  { id: 5, p: "Process", cavoraLine: "Seamless order fulfilment & return logistics", detail: "Optimizing warehouse turnaround times and automated customer notifications.", height: 2.8 },
  { id: 6, p: "Physical Evidence", cavoraLine: "Unboxing experience & tactile premium packaging", detail: "Designing unboxing moments with custom outer boxes and unboxing details.", height: 3.4 },
];

function PillarsScene({ activePillar }: { activePillar: number }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[0, -1.2, 0]}>
      {PILLARS.map((item, index) => {
        const angle = (index / PILLARS.length) * Math.PI * 2;
        const radius = 2.4;
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * radius;
        const isActive = activePillar === index;
        const h = isActive ? item.height * 1.25 : item.height * 0.8;

        return (
          <group key={item.id} position={[x, h / 2, z]}>
            <mesh>
              <cylinderGeometry args={[0.25, 0.3, h, 24]} />
              <meshStandardMaterial
                color={isActive ? "#F4A63A" : "#7A1F2E"}
                metalness={0.2}
                roughness={0.3}
              />
            </mesh>
            <mesh position={[0, h / 2 + 0.05, 0]}>
              <cylinderGeometry args={[0.28, 0.28, 0.1, 24]} />
              <meshBasicMaterial color={isActive ? "#7A1F2E" : "#F4A63A"} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function SevenPsFallback() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
      <div className="flex gap-2 mb-3">
        {PILLARS.map((p, i) => (
          <div key={i} className="w-4 h-16 bg-[#7A1F2E] rounded-t-sm flex items-end justify-center pb-1 text-[9px] text-white font-bold">
            P{i + 1}
          </div>
        ))}
      </div>
      <p className="text-xs font-sans text-muted-foreground">The 7Ps Marketing Mix pillars</p>
    </div>
  );
}

export default function SevenPs3D() {
  const [activePillar, setActivePillar] = useState<number>(0);
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="relative py-[var(--section-space)] text-foreground bg-background">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-6">
        {/* Headline & Line */}
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-sans text-xs font-semibold text-[#7A1F2E]">
              Marketing Mix Framework
            </span>
            <span className="bg-[#7A1F2E]/10 border border-[#7A1F2E]/30 px-3 py-1 font-sans text-xs font-semibold text-[#7A1F2E] rounded-full">
              Where I used it: The 7Ps Marketing Mix (Cavora Case)
            </span>
          </div>
          <BlurReveal as="h2" words="Seven levers, one system." delay={0.05} className="text-[length:var(--text-h2)] font-heading font-medium text-foreground" />
          <p className="text-[length:var(--text-body)] text-muted-foreground max-w-xl">
            A complete 360° marketing framework aligning product, pricing, placement, promotion, people, process, and physical proof.
          </p>
        </div>

        {/* Visual: 3D Pillar Stage */}
        <div className="rounded-2xl border border-border bg-card p-4 md:p-6 shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[380px]">
          <div className="w-full h-[300px] md:h-[360px] relative">
            <Lazy3DCanvas fallback={<SevenPsFallback />}>
              <Canvas camera={{ position: [0, 2.5, 6], fov: 45 }}>
                <ambientLight intensity={0.9} />
                <directionalLight position={[5, 8, 5]} intensity={1.5} color="#F4A63A" />
                <directionalLight position={[-5, -2, -5]} intensity={0.8} color="#7A1F2E" />
                <PillarsScene activePillar={activePillar} />
              </Canvas>
            </Lazy3DCanvas>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border">
            <span className="font-sans text-xs font-semibold text-[#7A1F2E]">
              Pillar {activePillar + 1} of 7 · {PILLARS[activePillar].p}
            </span>
            <button
              onClick={() => setShowMore(!showMore)}
              className="btn-secondary text-xs px-4 py-1.5"
            >
              {showMore ? "Less" : "More"}
            </button>
          </div>
        </div>

        {/* Extra Detail behind More button */}
        {showMore && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 animate-fadeIn">
            {PILLARS.map((p, idx) => {
              const isActive = activePillar === idx;
              return (
                <div
                  key={p.id}
                  onClick={() => setActivePillar(idx)}
                  className={`cursor-pointer transition-all duration-300 p-4 rounded-xl border flex items-start gap-3 ${
                    isActive
                      ? "bg-card border-[#7A1F2E] shadow-sm"
                      : "bg-card/60 border-border hover:border-border/80"
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center font-sans text-xs font-bold shrink-0 ${
                      isActive ? "bg-[#7A1F2E] text-white" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    P{idx + 1}
                  </span>
                  <div>
                    <div className="font-heading text-sm font-medium text-foreground mb-1">
                      {p.p}
                    </div>
                    <div className="font-sans text-xs text-[#7A1F2E] font-medium mb-1">
                      {p.cavoraLine}
                    </div>
                    <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                      {p.detail}
                    </p>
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
