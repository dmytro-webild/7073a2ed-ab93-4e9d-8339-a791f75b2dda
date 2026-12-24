import { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import BlurReveal from "@/components/kit/BlurReveal";
import Lazy3DCanvas from "@/components/ui/Lazy3DCanvas";

const STEPS = [
  {
    stage: "Attention",
    dbTouchpoint: "Missed Call Campaign",
    behaviorLens: "Clear Prompt",
    desc: "Single tap missed call prompt printed across print ads and outdoor billboards to instantly initiate user entry.",
  },
  {
    stage: "Interest",
    dbTouchpoint: "Automated SMS Text Link",
    behaviorLens: "Low Effort",
    desc: "Instant SMS response containing a zero-friction web link to open the virtual portal with zero app installs.",
  },
  {
    stage: "Desire",
    dbTouchpoint: "Custom Avatar & 360° Walk-through",
    behaviorLens: "Strong Motivation",
    desc: "Personalized avatar navigation allowing visitors to explore immersive 360° virtual expo halls and interactive booths.",
  },
  {
    stage: "Action",
    dbTouchpoint: "Ask at Stalls & Lead Capture",
    behaviorLens: "Direct Conversion",
    desc: "Direct inquiry buttons at every virtual stall, connecting visitors with brand representatives in real time.",
  },
];

function StaircaseMesh({ activeStep }: { activeStep: number }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[0, -1.5, 0]}>
      {STEPS.map((_, i) => {
        const isActive = activeStep === i;
        const width = 2.4 - i * 0.4;
        const height = 0.5;
        const depth = 0.8;
        const yPos = i * 0.7;
        const zPos = -i * 0.6;

        return (
          <mesh key={i} position={[0, yPos, zPos]}>
            <boxGeometry args={[width, height, depth]} />
            <meshStandardMaterial
              color={isActive ? "#F4A63A" : "#7A1F2E"}
              roughness={0.3}
              metalness={0.2}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function StaircaseFallback() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
      <div className="flex items-end gap-2 mb-3">
        {STEPS.map((step, i) => (
          <div
            key={i}
            className={`w-10 rounded-t-lg bg-[#7A1F2E] flex items-center justify-center text-white text-xs font-bold`}
            style={{ height: `${(i + 1) * 24}px` }}
          >
            S{i + 1}
          </div>
        ))}
      </div>
      <p className="text-xs font-sans text-muted-foreground">AIDA + Fogg Behavior Model Staircase</p>
    </div>
  );
}

export default function AidaFogg3D() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="relative py-[var(--section-space)] text-foreground bg-background">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-6">
        {/* Headline & Line */}
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-sans text-xs font-semibold text-[#7A1F2E]">
              Behavior & Conversion Design
            </span>
            <span className="bg-[#7A1F2E]/10 border border-[#7A1F2E]/30 px-3 py-1 font-sans text-xs font-semibold text-[#7A1F2E] rounded-full">
              Where I used it: AIDA + Fogg Behavior Model
            </span>
          </div>
          <BlurReveal as="h2" words="Designing the next step." delay={0.05} className="text-[length:var(--text-h2)] font-heading font-medium text-foreground" />
          <p className="text-[length:var(--text-body)] text-muted-foreground max-w-xl">
            Architecting friction-free user journeys by aligning high motivation with effortless behavioral prompts.
          </p>
        </div>

        {/* Visual: 3D Staircase */}
        <div className="rounded-2xl border border-border bg-card p-4 md:p-6 shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[380px]">
          <div className="w-full h-[300px] md:h-[360px] relative">
            <Lazy3DCanvas fallback={<StaircaseFallback />}>
              <Canvas camera={{ position: [4, 3, 5], fov: 45 }}>
                <ambientLight intensity={0.9} />
                <directionalLight position={[5, 10, 5]} intensity={1.5} color="#F4A63A" />
                <directionalLight position={[-5, 2, -2]} intensity={0.8} color="#7A1F2E" />
                <StaircaseMesh activeStep={activeStep} />
              </Canvas>
            </Lazy3DCanvas>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border">
            <span className="font-sans text-xs font-semibold text-[#7A1F2E]">
              Staircase Step {activeStep + 1}: {STEPS[activeStep].stage}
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
            {STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`cursor-pointer p-4 rounded-xl border flex flex-col justify-between transition-all duration-300 ${
                    isActive
                      ? "bg-card border-[#7A1F2E] shadow-sm"
                      : "bg-card/60 border-border hover:border-border/80"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-sans text-xs font-semibold text-[#7A1F2E]">
                        Step 0{idx + 1} · {step.stage}
                      </span>
                      <span className="text-[11px] font-sans px-2 py-0.5 rounded bg-[#7A1F2E]/10 text-[#7A1F2E]">
                        {step.behaviorLens}
                      </span>
                    </div>
                    <h3 className="font-heading text-sm font-medium text-foreground mb-1">
                      {step.dbTouchpoint}
                    </h3>
                    <p className="font-sans text-xs text-muted-foreground leading-relaxed">
                      {step.desc}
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
