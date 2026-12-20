import { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import BlurReveal from "@/components/kit/BlurReveal";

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
                metalness={0.4}
                roughness={0.2}
                emissive={isActive ? "#F4A63A" : "#3A1017"}
                emissiveIntensity={isActive ? 0.7 : 0.2}
              />
            </mesh>
            {/* Glowing Cap */}
            <mesh position={[0, h / 2 + 0.05, 0]}>
              <cylinderGeometry args={[0.28, 0.28, 0.1, 24]} />
              <meshBasicMaterial color={isActive ? "#FFFFFF" : "#F4A63A"} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export default function SevenPs3D() {
  const [activePillar, setActivePillar] = useState<number>(0);

  return (
    <section className="relative py-[var(--section-space)] text-foreground">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        {/* Site Header Pattern */}
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              06 · Marketing Mix Framework
            </BlurReveal>
            <span className="bg-[#7A1F2E]/40 border border-[#7A1F2E] px-3 py-1 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#F4A63A]">
              Framework lens: The 7Ps Marketing Mix (Cavora Case)
            </span>
          </div>
          <BlurReveal as="h2" words="Seven levers, one system." delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 3D Pillar Stage */}
          <div className="lg:col-span-6 h-[420px] md:h-[500px] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-6 backdrop-blur-[14px] relative overflow-hidden flex flex-col justify-between">
            <div className="absolute inset-0 pointer-events-none">
              <Canvas camera={{ position: [0, 2.5, 6], fov: 45 }}>
                <ambientLight intensity={0.7} />
                <pointLight position={[5, 8, 5]} intensity={1.5} color="#F4A63A" />
                <directionalLight position={[-5, -2, -5]} intensity={0.8} color="#7A1F2E" />
                <PillarsScene activePillar={activePillar} />
              </Canvas>
            </div>

            <div className="relative z-10 flex justify-between items-center">
              <span className="text-[length:var(--text-label)] font-mono text-[#F4A63A] bg-[#7A1F2E]/40 px-3 py-1 border border-[#7A1F2E] uppercase tracking-[var(--label-tracking)]">
                Pillar {activePillar + 1} of 7 · {PILLARS[activePillar].p}
              </span>
            </div>

            <div className="relative z-10 bg-[color-mix(in_srgb,var(--background)_90%,transparent)] p-4 border border-border backdrop-blur-md">
              <div className="text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)] text-[#F4A63A] mb-1">
                Cavora Brand Story Line:
              </div>
              <div className="text-[length:var(--text-h3)] font-light text-foreground mb-1">
                "{PILLARS[activePillar].cavoraLine}"
              </div>
              <p className="text-[length:var(--text-small)] font-sans text-muted-foreground">
                {PILLARS[activePillar].detail}
              </p>
            </div>
          </div>

          {/* Interactive List of 7 Pillars */}
          <div className="lg:col-span-6 flex flex-col gap-2">
            {PILLARS.map((p, idx) => {
              const isActive = activePillar === idx;
              return (
                <div
                  key={p.id}
                  onClick={() => setActivePillar(idx)}
                  className={`cursor-pointer transition-all duration-300 p-3.5 border flex items-center justify-between ${
                    isActive
                      ? "bg-[color-mix(in_srgb,var(--background)_95%,transparent)] border-[#F4A63A] shadow-md shadow-[#F4A63A]/10 translate-x-1"
                      : "bg-[color-mix(in_srgb,var(--background)_85%,transparent)] border-border hover:border-border/80"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-7 h-7 flex items-center justify-center font-mono text-[length:var(--text-label)] font-bold ${
                        isActive ? "bg-[#F4A63A] text-background" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      P{idx + 1}
                    </span>
                    <div>
                      <div className={`text-[length:var(--text-body)] font-medium font-sans ${isActive ? "text-[#F4A63A]" : "text-foreground"}`}>
                        {p.p}
                      </div>
                      <div className="text-[length:var(--text-small)] font-sans text-muted-foreground line-clamp-1">
                        {p.cavoraLine}
                      </div>
                    </div>
                  </div>
                  <span className={`text-[length:var(--text-label)] font-mono px-2 py-1 uppercase tracking-[var(--label-tracking)] ${isActive ? "bg-[#7A1F2E] text-[#F4A63A]" : "text-muted-foreground"}`}>
                    {isActive ? "Active" : "Select"}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
