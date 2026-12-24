import { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import BlurReveal from "@/components/kit/BlurReveal";
import Lazy3DCanvas from "@/components/ui/Lazy3DCanvas";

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
      <mesh position={[0, -0.6, -10]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4, 30]} />
        <meshStandardMaterial color="#2B2825" roughness={0.8} />
      </mesh>
      <mesh position={[0, -0.58, -10]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.1, 30]} />
        <meshBasicMaterial color="#F4A63A" />
      </mesh>

      {[0, 1, 2, 3, 4].map((i) => {
        const z = -i * 5;
        const isHighlight = i % 3 === activeIdx;
        const color = isHighlight ? "#F4A63A" : "#7A1F2E";

        return (
          <group key={i} position={[2, 0.4, z]}>
            <mesh position={[0, -0.4, 0]}>
              <cylinderGeometry args={[0.06, 0.06, 1.6, 16]} />
              <meshStandardMaterial color="#555" />
            </mesh>
            <mesh position={[0, 0.6, 0]}>
              <boxGeometry args={[1.8, 1.1, 0.1]} />
              <meshStandardMaterial color={color} roughness={0.3} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function RoadFallback() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
      <div className="w-full max-w-xs h-24 bg-[#2B2825] rounded-xl flex items-center justify-around p-3 border border-border mb-3">
        <div className="w-12 h-12 rounded-lg bg-[#7A1F2E] flex items-center justify-center text-white font-bold text-xs">Sign</div>
        <div className="w-12 h-12 rounded-lg bg-[#F4A63A] flex items-center justify-center text-foreground font-bold text-xs">POS</div>
        <div className="w-12 h-12 rounded-lg bg-[#7A1F2E] flex items-center justify-center text-white font-bold text-xs">Trade</div>
      </div>
      <p className="text-xs font-sans text-muted-foreground">High-frequency touchpoint network</p>
    </div>
  );
}

export default function MereExposure3D() {
  const [activeBoard, setActiveBoard] = useState<number>(0);
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="relative py-[var(--section-space)] text-foreground bg-background">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-6">
        {/* Headline & Line */}
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-sans text-xs font-semibold text-[#7A1F2E]">
              See it in action
            </span>
            <span className="bg-[#7A1F2E]/10 border border-[#7A1F2E]/30 px-3 py-1 font-sans text-xs font-semibold text-[#7A1F2E] rounded-full">
              Where I used it: Mere Exposure Effect
            </span>
          </div>
          <BlurReveal as="h2" words="Seen again, remembered." delay={0.05} className="text-[length:var(--text-h2)] font-heading font-medium text-foreground" />
          <p className="text-[length:var(--text-body)] text-muted-foreground max-w-xl">
            Repeated high-frequency brand exposure naturally builds cognitive trust and preference across physical and retail touchpoints.
          </p>
        </div>

        {/* Visual: 3D Road */}
        <div className="rounded-2xl border border-border bg-card p-4 md:p-6 shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[380px]">
          <div className="w-full h-[300px] md:h-[350px] relative">
            <Lazy3DCanvas fallback={<RoadFallback />}>
              <Canvas camera={{ position: [0, 1.2, 3], fov: 50 }}>
                <ambientLight intensity={0.9} />
                <directionalLight position={[0, 5, 2]} intensity={1.5} color="#F4A63A" />
                <RoadScene activeIdx={activeBoard} />
              </Canvas>
            </Lazy3DCanvas>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border">
            <span className="font-sans text-xs font-semibold text-[#7A1F2E]">
              Touchpoint {activeBoard + 1}: {BILLBOARDS[activeBoard].brand}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveBoard((prev) => (prev + 1) % 3)}
                className="btn-primary text-xs px-4 py-1.5 cursor-pointer"
              >
                Next Billboard ➔
              </button>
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
          <div className="flex flex-col gap-3 animate-fadeIn">
            {BILLBOARDS.map((item, idx) => {
              const isActive = activeBoard === idx;
              return (
                <div
                  key={item.id}
                  onClick={() => setActiveBoard(idx)}
                  className={`cursor-pointer p-4 rounded-xl border flex items-center justify-between transition-all duration-300 ${
                    isActive
                      ? "bg-card border-[#7A1F2E] shadow-sm"
                      : "bg-card/60 border-border hover:border-border/80"
                  }`}
                >
                  <div>
                    <span className="font-sans text-xs font-semibold text-[#7A1F2E] block mb-0.5">
                      {item.intensity}
                    </span>
                    <h3 className="font-heading text-sm font-medium text-foreground">
                      {item.brand}
                    </h3>
                    <p className="font-sans text-xs text-muted-foreground">
                      {item.location}
                    </p>
                  </div>
                  <span className="text-xs font-sans px-3 py-1 rounded-full bg-muted text-muted-foreground">
                    {isActive ? "Viewing" : "Select"}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
