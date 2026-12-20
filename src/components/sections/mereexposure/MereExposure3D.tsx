import { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import BlurReveal from "@/components/kit/BlurReveal";

const BILLBOARDS = [
  { id: 1, brand: "Bank of India Signage", location: "Regional Highway & City Nodes", intensity: "Initial Touchpoint" },
  { id: 2, brand: "V-Guard POS Displays", location: "Retail Counter Placement", intensity: "Secondary Exposure" },
  { id: 3, brand: "Kirloskar Merchandising", location: "National Trade Outlets", intensity: "High-Frequency Memory" },
];

function RoadScene({ activeIdx }: { activeIdx: number }) {
  const roadRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (roadRef.current) {
      roadRef.current.position.z += delta * 0.5;
      if (roadRef.current.position.z > 2.5) {
        roadRef.current.position.z = 0;
      }
    }
  });

  return (
    <group ref={roadRef}>
      {/* Road Base */}
      <mesh position={[0, -0.6, -10]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4, 30]} />
        <meshStandardMaterial color="#E5E2DD" roughness={0.8} />
      </mesh>
      {/* Center Line */}
      <mesh position={[0, -0.58, -10]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.1, 30]} />
        <meshBasicMaterial color="#7A1F2E" />
      </mesh>

      {/* Billboards along the road */}
      {[0, 1, 2, 3, 4].map((i) => {
        const z = -i * 5;
        const isHighlight = i % 3 === activeIdx;
        const color = isHighlight ? "#7A1F2E" : "#1C1B1A";

        return (
          <group key={i} position={[2, 0.4, z]}>
            {/* Pole */}
            <mesh position={[0, -0.4, 0]}>
              <cylinderGeometry args={[0.06, 0.06, 1.6, 16]} />
              <meshStandardMaterial color="#0A0A0A" roughness={0.6} />
            </mesh>
            {/* Billboard Board */}
            <mesh position={[0, 0.6, 0]}>
              <boxGeometry args={[1.8, 1.1, 0.1]} />
              <meshStandardMaterial
                color={color}
                roughness={0.6}
                metalness={0.0}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export default function MereExposure3D() {
  const [activeBoard, setActiveBoard] = useState<number>(0);

  return (
    <section className="relative py-[var(--section-space)] text-foreground">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        {/* Site Header Pattern */}
        <div className="flex flex-col gap-4 border border-[#E5E2DD] bg-white/70 p-[1.375rem] backdrop-blur-[12px] shadow-sm lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              08 · Cognitive Trust Building
            </BlurReveal>
            <span className="bg-[#7A1F2E] border border-[#7A1F2E] px-3 py-1 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-white">
              Framework lens: Mere Exposure Effect
            </span>
          </div>
          <BlurReveal as="h2" words="Seen again, remembered." delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light text-[#0A0A0A]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 3D Road Scene */}
          <div className="lg:col-span-6 h-[400px] md:h-[480px] border border-[#E5E2DD] bg-white/70 p-6 backdrop-blur-[12px] shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div className="absolute inset-0 pointer-events-none">
              <Canvas camera={{ position: [0, 1.2, 3], fov: 50 }}>
                <ambientLight intensity={0.9} />
                <directionalLight position={[0, 5, 2]} intensity={1.2} color="#FFFFFF" />
                <directionalLight position={[-3, 5, -5]} intensity={0.8} color="#0A0A0A" />
                <RoadScene activeIdx={activeBoard} />
              </Canvas>
            </div>

            <div className="relative z-10 flex justify-between items-center">
              <span className="text-[length:var(--text-label)] font-mono text-white bg-[#7A1F2E] px-3 py-1 border border-[#7A1F2E] uppercase tracking-[var(--label-tracking)]">
                Continuous Perspective Road
              </span>
              <button
                onClick={() => setActiveBoard((prev) => (prev + 1) % 3)}
                className="text-[length:var(--text-label)] font-mono bg-white hover:bg-[#F7F5F2] text-[#0A0A0A] px-3 py-1.5 border border-[#0A0A0A] transition-colors uppercase tracking-[var(--label-tracking)] cursor-pointer shadow-sm"
              >
                Next Billboard ➔
              </button>
            </div>

            <div className="relative z-10 bg-white/90 p-4 border border-[#E5E2DD] backdrop-blur-md shadow-sm">
              <div className="text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)] text-[#7A1F2E] mb-1">
                Touchpoint {activeBoard + 1}: {BILLBOARDS[activeBoard].brand}
              </div>
              <div className="text-[length:var(--text-body)] font-sans font-medium text-[#0A0A0A]">
                {BILLBOARDS[activeBoard].location}
              </div>
            </div>
          </div>

          {/* Touchpoint breakdown */}
          <div className="lg:col-span-6 flex flex-col gap-4 justify-between">
            <div className="kit-card p-6 border border-[#E5E2DD] bg-white/70 backdrop-blur-[12px] shadow-sm">
              <h3 className="text-[length:var(--text-h3)] font-light text-[#0A0A0A] mb-2">
                Frequency Creates Familiarity
              </h3>
              <p className="text-[length:var(--text-body)] text-muted-foreground leading-[1.45] mb-4">
                The Mere Exposure Effect dictates that repeated exposure to a brand visual enhances consumer preference and trust without active persuasion. By aligning outdoor signage, retail counter units, and trade merchandise, brand recall surges naturally.
              </p>
              <div className="text-[length:var(--text-label)] font-mono text-[#7A1F2E] uppercase tracking-[var(--label-tracking)]">
                Key Touchpoint Cases:
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {BILLBOARDS.map((item, idx) => {
                const isActive = activeBoard === idx;
                return (
                  <div
                    key={item.id}
                    onClick={() => setActiveBoard(idx)}
                    className={`cursor-pointer p-4 border transition-all duration-300 flex items-center justify-between ${
                      isActive
                        ? "bg-white border-[#7A1F2E] shadow-sm"
                        : "bg-white/70 border-[#E5E2DD] hover:border-[#7A1F2E]/50"
                    }`}
                  >
                    <div>
                      <div className="text-[length:var(--text-label)] font-mono text-[#7A1F2E] uppercase tracking-[var(--label-tracking)] mb-0.5">
                        {item.intensity}
                      </div>
                      <div className="text-[length:var(--text-body)] font-sans font-medium text-[#0A0A0A]">
                        {item.brand}
                      </div>
                      <div className="text-[length:var(--text-small)] font-sans text-muted-foreground">
                        {item.location}
                      </div>
                    </div>
                    <span className={`text-[length:var(--text-label)] font-mono px-2.5 py-1 uppercase tracking-[var(--label-tracking)] ${isActive ? "bg-[#7A1F2E] text-white" : "text-muted-foreground"}`}>
                      {isActive ? "Active" : "Inspect"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}