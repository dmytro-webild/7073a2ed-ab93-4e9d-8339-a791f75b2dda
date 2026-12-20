import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Link } from "react-router-dom";
import * as THREE from "three";
import BlurReveal from "@/components/kit/BlurReveal";

function OrbitingSphere() {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3;
    }
    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.2;
    }
  });

  const logos = [
    "Bank of India",
    "Kirloskar",
    "V-Guard",
    "Dainik Bhaskar",
    "Moira Sariya",
    "Aditya Dev",
    "Phoenix Citadel",
    "Bank of Baroda",
    "Cavora",
  ];

  return (
    <group>
      {/* Central Glowing Core */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshPhysicalMaterial
          color="#7A1F2E"
          emissive="#F4A63A"
          emissiveIntensity={0.6}
          roughness={0.1}
          metalness={0.2}
          wireframe={false}
        />
      </mesh>

      {/* Orbiting Logo Rings */}
      <group ref={groupRef}>
        {logos.map((_, i) => {
          const angle = (i / logos.length) * Math.PI * 2;
          const radius = 2.4;
          const x = Math.sin(angle) * radius;
          const z = Math.cos(angle) * radius;
          const y = Math.sin(i * 1.5) * 0.4;

          return (
            <group key={i} position={[x, y, z]}>
              <mesh>
                <boxGeometry args={[0.3, 0.3, 0.3]} />
                <meshStandardMaterial
                  color="#F4A63A"
                  emissive="#F4A63A"
                  emissiveIntensity={0.7}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}

export default function ProofGlobe3D() {
  const stats = [
    { label: "Annual Recurring Billing (3 accounts)", value: "₹50 lakh+" },
    { label: "Active Brand Clients", value: "10+" },
    { label: "National Corporate Contract", value: "3-year" },
    { label: "Interns Led & Mentored", value: "9" },
  ];

  return (
    <section className="relative py-[var(--section-space)] text-foreground">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        {/* Site Header Pattern */}
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              10 · Verified Impact Metrics
            </BlurReveal>
            <Link
              to="/brands"
              className="inline-flex items-center gap-2 border border-[#F4A63A]/40 bg-[#7A1F2E] px-4 py-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-foreground transition-all hover:bg-[#912638]"
            >
              Brands I've worked with ➔
            </Link>
          </div>
          <BlurReveal as="h2" words="Proof of performance." delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 3D Orbiting Logos Canvas */}
          <div className="lg:col-span-5 h-[380px] md:h-[440px] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-6 backdrop-blur-[14px] relative overflow-hidden flex flex-col justify-between">
            <div className="absolute inset-0 pointer-events-none">
              <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={0.8} />
                <pointLight position={[5, 5, 5]} intensity={1.8} color="#F4A63A" />
                <pointLight position={[-5, -5, -5]} intensity={1.0} color="#7A1F2E" />
                <OrbitingSphere />
              </Canvas>
            </div>

            <div className="relative z-10 flex justify-between items-center">
              <span className="text-[length:var(--text-label)] font-mono text-[#F4A63A] bg-[#7A1F2E]/40 px-3 py-1 border border-[#7A1F2E] uppercase tracking-[var(--label-tracking)]">
                3D Brand Ecosystem Sphere
              </span>
            </div>

            <div className="relative z-10 bg-[color-mix(in_srgb,var(--background)_90%,transparent)] p-4 border border-border backdrop-blur-md flex justify-between items-center">
              <span className="text-[length:var(--text-label)] font-mono text-muted-foreground uppercase">
                Enterprise & Trade Partners
              </span>
              <Link to="/brands" className="text-[length:var(--text-label)] font-mono text-[#F4A63A] underline uppercase tracking-[var(--label-tracking)]">
                View All Logos
              </Link>
            </div>
          </div>

          {/* Metric Counters Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="kit-card p-6 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] backdrop-blur-[14px] flex flex-col justify-between hover:border-[#F4A63A]/50 transition-colors"
              >
                <div className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#F4A63A] mb-3">
                  Metric 0{i + 1}
                </div>
                <div className="text-3xl md:text-4xl font-light font-heading text-foreground mb-2">
                  {stat.value}
                </div>
                <div className="text-[length:var(--text-body)] font-sans text-muted-foreground leading-[1.45]">
                  {stat.label}
                </div>
              </div>
            ))}

            {/* Direct CTA box */}
            <div className="sm:col-span-2 p-6 border border-[#F4A63A]/40 bg-[color-mix(in_srgb,var(--background)_90%,transparent)] backdrop-blur-[14px] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <div className="text-[length:var(--text-body)] font-medium font-sans text-foreground mb-1">
                  Explore full brand portfolio & client testimonials
                </div>
                <div className="text-[length:var(--text-small)] font-sans text-muted-foreground">
                  View complete breakdown of brand strategy cases across retail, industrial and digital.
                </div>
              </div>
              <Link
                to="/brands"
                className="whitespace-nowrap px-4 py-2 border border-[#F4A63A] bg-[#F4A63A] text-background font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-colors hover:bg-[#e0952d]"
              >
                Brand Directory ➔
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
