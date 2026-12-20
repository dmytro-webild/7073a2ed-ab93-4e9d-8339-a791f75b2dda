import { useState, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Sparkles } from "@react-three/drei";
import BlurReveal from "@/components/kit/BlurReveal";

// Funnel glass geometry matching wide cone tapering to stem cylinder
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
        <meshPhysicalMaterial
          color="#F4A63A"
          roughness={0.1}
          metalness={0.2}
          transmission={0.6}
          thickness={0.5}
          emissive="#F4A63A"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* TOFU Wide Cone */}
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[1.5, 0.7, 1.8, 32, 1, true]} />
        <meshPhysicalMaterial
          color={coneColor}
          transparent
          opacity={0.6}
          roughness={0.2}
          metalness={0.1}
          transmission={0.7}
          side={THREE.DoubleSide}
          wireframe={false}
          emissive={activeZone === 0 ? "#F4A63A" : "#000000"}
          emissiveIntensity={activeZone === 0 ? 0.6 : 0.1}
        />
      </mesh>

      {/* MOFU Tapering Middle */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.7, 0.35, 1.2, 32, 1, true]} />
        <meshPhysicalMaterial
          color={midColor}
          transparent
          opacity={0.7}
          roughness={0.2}
          transmission={0.7}
          side={THREE.DoubleSide}
          emissive={activeZone === 1 ? "#F4A63A" : "#000000"}
          emissiveIntensity={activeZone === 1 ? 0.6 : 0.1}
        />
      </mesh>

      {/* BOFU Stem Cylinder */}
      <mesh position={[0, -1.2, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 1.6, 32, 1, true]} />
        <meshPhysicalMaterial
          color={stemColor}
          transparent
          opacity={0.8}
          roughness={0.15}
          transmission={0.7}
          side={THREE.DoubleSide}
          emissive={activeZone === 2 ? "#F4A63A" : "#000000"}
          emissiveIntensity={activeZone === 2 ? 0.7 : 0.1}
        />
      </mesh>
    </group>
  );
}

// Falling Particles moving inside the funnel
function FunnelParticles({ activeZone }: { activeZone: number }) {
  const count = 120;
  const particlesRef = useRef<THREE.Points>(null);

  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const pseudoR1 = (Math.sin(i * 12.9898 + 78.233) * 43758.5453) % 1;
      const pseudoR2 = (Math.sin(i * 39.3463 + 11.123) * 23421.1231) % 1;
      const radius = Math.abs(pseudoR1) * 1.3;
      const angle = Math.abs(pseudoR2) * Math.PI * 2;
      const y = Math.abs(pseudoR1) * 4 - 2;
      pos[i * 3] = Math.cos(angle) * radius * (y > 0 ? (y + 2) / 4 : 0.3);
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(angle) * radius * (y > 0 ? (y + 2) / 4 : 0.3);
      spd[i] = 0.02 + Math.abs(pseudoR2) * 0.03;
    }
    return [pos, spd];
  }, []);

  useFrame(() => {
    if (!particlesRef.current) return;
    const posAttr = particlesRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const array = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      array[i * 3 + 1] -= speeds[i];
      if (array[i * 3 + 1] < -2.2) {
        array[i * 3 + 1] = 2.2;
        const angle = Math.random() * Math.PI * 2;
        const r = Math.random() * 1.2;
        array[i * 3] = Math.cos(angle) * r;
        array[i * 3 + 2] = Math.sin(angle) * r;
      }
    }
    posAttr.needsUpdate = true;
  });

  const particleColor = activeZone === 0 ? "#F4A63A" : activeZone === 1 ? "#E08027" : "#7A1F2E";

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color={particleColor}
        transparent
        opacity={0.9}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function Funnel3D() {
  const [activeZone, setActiveZone] = useState<number>(0);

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
    <section className="relative py-[var(--section-space)] text-foreground">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        {/* Site Header Pattern */}
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            04 · Conversion System Architecture
          </BlurReveal>
          <BlurReveal as="h2" words="From stranger to customer." delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
          <BlurReveal as="p" delay={0.15} className="max-w-[24rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
            A structured 360° marketing funnel ensuring no drop-offs between initial awareness and final sale.
          </BlurReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 3D Glass Funnel Interactive View */}
          <div className="lg:col-span-6 h-[420px] md:h-[500px] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-6 backdrop-blur-[14px] relative overflow-hidden flex flex-col justify-between">
            <div className="absolute inset-0 pointer-events-none">
              <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }}>
                <ambientLight intensity={0.8} />
                <directionalLight position={[5, 8, 5]} intensity={1.5} color="#F4A63A" />
                <directionalLight position={[-5, -4, -2]} intensity={0.8} color="#7A1F2E" />
                <FunnelMesh activeZone={activeZone} />
                <FunnelParticles activeZone={activeZone} />
                <Sparkles count={40} scale={4} size={2} speed={0.4} color="#F4A63A" />
              </Canvas>
            </div>

            <div className="relative z-10 flex justify-between items-start">
              <span className="inline-block px-3 py-1 bg-[#7A1F2E]/80 border border-[#F4A63A]/40 text-[#F4A63A] font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">
                3D Funnel Visualization
              </span>
              <span className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase">
                Zone {activeZone + 1} of 3
              </span>
            </div>

            <div className="relative z-10 bg-[color-mix(in_srgb,var(--background)_90%,transparent)] p-4 border border-border backdrop-blur-md">
              <div className="text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)] text-[#F4A63A] mb-1">
                Active Layer: {zones[activeZone].stage}
              </div>
              <div className="text-[length:var(--text-body)] font-sans text-foreground">
                {zones[activeZone].description}
              </div>
            </div>
          </div>

          {/* Interactive Zone Selectors */}
          <div className="lg:col-span-6 flex flex-col gap-3">
            {zones.map((zone) => {
              const isActive = activeZone === zone.id;
              return (
                <div
                  key={zone.id}
                  onClick={() => setActiveZone(zone.id)}
                  className={`cursor-pointer transition-all duration-300 p-6 border ${
                    isActive
                      ? "bg-[color-mix(in_srgb,var(--background)_95%,transparent)] border-[#F4A63A] shadow-lg shadow-[#F4A63A]/10"
                      : "bg-[color-mix(in_srgb,var(--background)_85%,transparent)] border-border hover:border-border/80"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] ${isActive ? "text-[#F4A63A]" : "text-muted-foreground"}`}>
                      {zone.stage}
                    </span>
                    <span className={`w-2.5 h-2.5 transition-colors ${isActive ? "bg-[#F4A63A]" : "bg-border"}`} />
                  </div>
                  <h3 className="text-[length:var(--text-h3)] font-light text-foreground mb-2">
                    {zone.label}
                  </h3>
                  <p className="text-[length:var(--text-body)] text-muted-foreground mb-4 leading-[1.45]">
                    {zone.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {zone.channels.map((channel, i) => (
                      <span
                        key={i}
                        className={`text-[length:var(--text-label)] font-mono px-2.5 py-1 transition-colors ${
                          isActive
                            ? "bg-[#7A1F2E]/50 text-[#F4A63A] border border-[#7A1F2E]"
                            : "bg-muted text-muted-foreground border border-border"
                        }`}
                      >
                        {channel}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
