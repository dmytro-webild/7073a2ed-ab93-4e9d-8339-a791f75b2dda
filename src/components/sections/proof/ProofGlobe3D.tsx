import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { Link } from "react-router-dom";
import * as THREE from "three";
import BlurReveal from "@/components/kit/BlurReveal";

const AKSHAY_PHOTO =
  "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1797781686095-ng4dnorv.jpg";

interface ClientLogo {
  name: string;
  logoSrc?: string;
}

const CLIENT_LOGOS: ClientLogo[] = [
  {
    name: "Bank of India",
    logoSrc:
      "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1797781686096-pbxplals.jpg",
  },
  {
    name: "Bank of Baroda",
    logoSrc:
      "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1797781686096-r3k4kebh.png",
  },
  {
    name: "Dainik Bhaskar",
    logoSrc:
      "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1797781686096-bweafat0.png",
  },
  {
    name: "Client Partner",
    logoSrc:
      "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1797781686097-w11bx52r.jpg",
  },
  { name: "Kirloskar" },
  { name: "V-Guard" },
  { name: "Moira Sariya" },
  { name: "Cavora" },
  { name: "Phoenix Citadel" },
];

function OrbitingSphere() {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.25;
    }
    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.15;
      coreRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <group>
      {/* Central Akshay Jain Photo Badge */}
      <Html center position={[0, 0, 0]}>
        <div className="relative group flex flex-col items-center">
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 bg-white border border-[#E5E2DD] shadow-md transition-transform duration-300 group-hover:scale-105">
            <img
              src={AKSHAY_PHOTO}
              alt="Akshay Jain"
              className="w-full h-full object-cover rounded-full border border-[#E5E2DD]"
            />
          </div>
          <div className="mt-1.5 whitespace-nowrap rounded-full border border-[#E5E2DD] bg-white px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[var(--label-tracking)] text-[#0A0A0A] shadow-md font-semibold">
            Akshay Jain · 360°
          </div>
        </div>
      </Html>

      {/* Wireframe Orbiting Core Sphere */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[1.5, 24, 24]} />
        <meshStandardMaterial
          color="#7A1F2E"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Orbiting Client Logos & Badges */}
      <group ref={groupRef}>
        {CLIENT_LOGOS.map((client, i) => {
          const angle = (i / CLIENT_LOGOS.length) * Math.PI * 2;
          const radius = 2.7;
          const x = Math.sin(angle) * radius;
          const z = Math.cos(angle) * radius;
          const y = Math.sin(i * 1.7) * 0.6;

          return (
            <group key={i} position={[x, y, z]}>
              <mesh>
                <sphereGeometry args={[0.07, 12, 12]} />
                <meshStandardMaterial color="#7A1F2E" />
              </mesh>
              <Html center distanceFactor={7.5}>
                <div className="flex items-center gap-1.5 rounded-md border border-[#E5E2DD] bg-white px-2.5 py-1 text-xs shadow-md transition-all duration-300 hover:border-[#7A1F2E] whitespace-nowrap">
                  {client.logoSrc ? (
                    <img
                      src={client.logoSrc}
                      alt={client.name}
                      className="h-4 w-4 rounded bg-white object-contain p-0.5 border border-[#E5E2DD]"
                    />
                  ) : (
                    <span className="h-2 w-2 rounded-full bg-[#7A1F2E]" />
                  )}
                  <span className="font-mono text-[11px] font-medium text-[#0A0A0A]">
                    {client.name}
                  </span>
                </div>
              </Html>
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
        <div className="flex flex-col gap-4 border border-[#E5E2DD] bg-white/70 p-[1.375rem] backdrop-blur-[12px] shadow-sm lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              10 · Verified Impact Metrics
            </BlurReveal>
            <Link
              to="/brands"
              className="inline-flex items-center gap-2 border border-[#7A1F2E] bg-[#7A1F2E] px-4 py-2 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-white transition-all hover:bg-[#611824] shadow-sm"
            >
              Brands I've worked with ➔
            </Link>
          </div>
          <BlurReveal as="h2" words="Proof of performance." delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light text-[#0A0A0A]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 3D Orbiting Logos Canvas */}
          <div className="lg:col-span-5 h-[380px] md:h-[440px] border border-[#E5E2DD] bg-white/70 p-6 backdrop-blur-[12px] shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div className="absolute inset-0 pointer-events-none">
              <Canvas camera={{ position: [0, 0, 5.2], fov: 45 }}>
                <ambientLight intensity={0.9} />
                <directionalLight position={[5, 5, 5]} intensity={1.2} color="#FFFFFF" />
                <directionalLight position={[-5, 5, -5]} intensity={0.8} color="#0A0A0A" />
                <OrbitingSphere />
              </Canvas>
            </div>

            <div className="relative z-10 flex justify-between items-center pointer-events-none">
              <span className="text-[length:var(--text-label)] font-mono text-white bg-[#7A1F2E] px-3 py-1 border border-[#7A1F2E] uppercase tracking-[var(--label-tracking)]">
                3D Brand Ecosystem Sphere
              </span>
            </div>

            <div className="relative z-10 bg-white/90 p-4 border border-[#E5E2DD] backdrop-blur-md shadow-sm flex justify-between items-center">
              <span className="text-[length:var(--text-label)] font-mono text-muted-foreground uppercase">
                Enterprise & Trade Partners
              </span>
              <Link to="/brands" className="text-[length:var(--text-label)] font-mono text-[#7A1F2E] underline uppercase tracking-[var(--label-tracking)] font-semibold">
                View All Logos
              </Link>
            </div>
          </div>

          {/* Metric Stats Cards */}
          <div className="lg:col-span-7 flex flex-col gap-4 justify-between">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {stats.map((st, i) => (
                <div key={i} className="kit-card p-6 border border-[#E5E2DD] bg-white/70 backdrop-blur-[12px] shadow-sm flex flex-col justify-between">
                  <div className="font-mono text-3xl font-bold text-[#7A1F2E] mb-2">
                    {st.value}
                  </div>
                  <div className="text-[length:var(--text-body)] font-sans text-muted-foreground">
                    {st.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Brands Page Link Callout */}
            <div className="sm:col-span-2 p-6 border border-[#E5E2DD] bg-white/80 backdrop-blur-[12px] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-[length:var(--text-h3)] font-light text-[#0A0A0A] mb-1">
                  Explore full brand portfolio & client testimonials
                </h3>
                <p className="text-[length:var(--text-small)] font-sans text-muted-foreground">
                  View complete breakdown of brand strategy cases across retail, industrial and digital.
                </p>
              </div>
              <Link
                to="/brands"
                className="whitespace-nowrap px-4 py-2 border border-[#7A1F2E] bg-[#7A1F2E] text-white font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-colors hover:bg-[#611824] shadow-sm"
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