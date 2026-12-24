import { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import BlurReveal from "@/components/kit/BlurReveal";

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
              roughness={0.2}
              metalness={0.3}
              emissive={isActive ? "#F4A63A" : "#3A1017"}
              emissiveIntensity={isActive ? 0.8 : 0.2}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export default function AidaFogg3D() {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section className="relative py-[var(--section-space)] text-foreground">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        {/* Site Header Pattern */}
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              07 · Behavior & Conversion Design
            </BlurReveal>
            <span className="bg-[#7A1F2E]/40 border border-[#7A1F2E] px-3 py-1 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#F4A63A]">
              Framework lens: AIDA + Fogg Behavior Model
            </span>
          </div>
          <BlurReveal as="h2" words="Designing the next step." delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 3D Staircase Visualization */}
          <div className="lg:col-span-6 h-[420px] md:h-[500px] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-6 backdrop-blur-[14px] relative overflow-hidden flex flex-col justify-between">
            <div className="absolute inset-0 pointer-events-none">
              <Canvas camera={{ position: [4, 3, 5], fov: 45 }}>
                <ambientLight intensity={0.7} />
                <pointLight position={[5, 10, 5]} intensity={1.6} color="#F4A63A" />
                <directionalLight position={[-5, 2, -2]} intensity={0.8} color="#7A1F2E" />
                <StaircaseMesh activeStep={activeStep} />
              </Canvas>
            </div>

            <div className="relative z-10 flex justify-between items-center">
              <span className="text-[length:var(--text-label)] font-mono text-[#F4A63A] bg-[#7A1F2E]/40 px-3 py-1 border border-[#7A1F2E] uppercase tracking-[var(--label-tracking)]">
                Staircase Step {activeStep + 1}: {STEPS[activeStep].stage}
              </span>
            </div>

            <div className="relative z-10 bg-[color-mix(in_srgb,var(--background)_90%,transparent)] p-4 border border-border backdrop-blur-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[length:var(--text-label)] font-mono text-[#F4A63A] uppercase tracking-[var(--label-tracking)]">
                  Dainik Bhaskar Journey Case
                </span>
                <span className="text-[length:var(--text-label)] font-mono px-2 py-0.5 bg-[#7A1F2E]/60 text-[#F4A63A] uppercase tracking-[var(--label-tracking)]">
                  {STEPS[activeStep].behaviorLens}
                </span>
              </div>
              <h3 className="text-[length:var(--text-h3)] font-light text-foreground mb-1">
                {STEPS[activeStep].dbTouchpoint}
              </h3>
              <p className="text-[length:var(--text-small)] font-sans text-muted-foreground leading-[1.45]">
                {STEPS[activeStep].desc}
              </p>
            </div>
          </div>

          {/* Dainik Bhaskar Side Panel & Behavioral Blueprint */}
          <div className="lg:col-span-6 flex flex-col gap-4 justify-between">
            <div className="p-4 bg-[#7A1F2E]/20 border border-[#7A1F2E]/60">
              <div className="text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)] text-[#F4A63A] mb-1">
                Fogg Behavior Model Principle
              </div>
              <div className="text-[length:var(--text-h3)] font-light text-foreground italic">
                "Low effort, clear prompt, strong motivation."
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {STEPS.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => setActiveStep(idx)}
                    className={`cursor-pointer p-4 border transition-all duration-300 ${
                      isActive
                        ? "bg-[color-mix(in_srgb,var(--background)_95%,transparent)] border-[#F4A63A] shadow-md shadow-[#F4A63A]/10"
                        : "bg-[color-mix(in_srgb,var(--background)_85%,transparent)] border-border hover:border-border/80"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)] ${isActive ? "text-[#F4A63A]" : "text-muted-foreground"}`}>
                        Step 0{idx + 1} · {step.stage}
                      </span>
                      <span className="text-[length:var(--text-label)] font-mono text-[#F4A63A]">
                        {step.behaviorLens}
                      </span>
                    </div>
                    <h4 className="text-[length:var(--text-body)] font-medium font-sans text-foreground mb-1">
                      {step.dbTouchpoint}
                    </h4>
                    <p className="text-[length:var(--text-small)] font-sans text-muted-foreground leading-[1.45]">
                      {step.desc}
                    </p>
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
