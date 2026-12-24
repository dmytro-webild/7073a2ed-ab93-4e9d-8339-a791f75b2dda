import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { Link } from "react-router-dom";
import * as THREE from "three";
import BlurReveal from "@/components/kit/BlurReveal";
import Lazy3DCanvas from "@/components/ui/Lazy3DCanvas";

const AKSHAY_PHOTO =
  "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1797781686095-ng4dnorv.jpg";

interface ClientLogo {
  name: string;
  logoSrc?: string;
  shortCode: string;
}

const CLIENT_LOGOS: ClientLogo[] = [
  {
    name: "Bank of India",
    shortCode: "BOI",
    logoSrc:
      "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1797781686096-pbxplals.jpg",
  },
  {
    name: "Bank of Baroda",
    shortCode: "BOB",
    logoSrc:
      "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1797781686096-r3k4kebh.png",
  },
  {
    name: "Dainik Bhaskar",
    shortCode: "DB",
    logoSrc:
      "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1797781686096-bweafat0.png",
  },
  {
    name: "Kirloskar",
    shortCode: "KIR",
    logoSrc:
      "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1797781686097-w11bx52r.jpg",
  },
  { name: "V-Guard", shortCode: "VG" },
  { name: "Moira Sariya", shortCode: "MS" },
  { name: "Cavora", shortCode: "CVR" },
  { name: "Phoenix Citadel", shortCode: "PHX" },
];

function OrbitingSphere() {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.2;
    }
    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.1;
      coreRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group>
      {/* Central Akshay Jain Photo Badge */}
      <Html center position={[0, 0, 0]}>
        <div className="relative group flex flex-col items-center pointer-events-none select-none">
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full p-1 bg-gradient-to-tr from-[#7A1F2E] via-[#F4A63A] to-[#7A1F2E] shadow-md">
            <img
              src={AKSHAY_PHOTO}
              alt="Akshay Jain"
              className="w-full h-full object-cover rounded-full border border-white"
            />
          </div>
          <div className="mt-1 whitespace-nowrap rounded-full border border-[#7A1F2E]/30 bg-card px-2.5 py-0.5 font-sans text-[10px] font-semibold text-[#7A1F2E] shadow-sm">
            Akshay Jain · 360°
          </div>
        </div>
      </Html>

      {/* Core Sphere */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[1.3, 20, 20]} />
        <meshStandardMaterial
          color="#7A1F2E"
          wireframe
          transparent
          opacity={0.2}
        />
      </mesh>

      {/* Orbiting Logo Tiles */}
      <group ref={groupRef}>
        {CLIENT_LOGOS.map((client, i) => {
          const angle = (i / CLIENT_LOGOS.length) * Math.PI * 2;
          const radius = 2.1;
          const x = Math.sin(angle) * radius;
          const z = Math.cos(angle) * radius;
          const y = Math.sin(i * 1.5) * 0.45;

          return (
            <group key={i} position={[x, y, z]}>
              <mesh>
                <sphereGeometry args={[0.04, 10, 10]} />
                <meshStandardMaterial color="#F4A63A" />
              </mesh>
              <Html center distanceFactor={8.5}>
                <div className="flex flex-col items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-xl border border-border bg-white p-2 shadow-md hover:scale-105 transition-transform">
                  {client.logoSrc ? (
                    <img
                      src={client.logoSrc}
                      alt={client.name}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center w-full h-full rounded-lg bg-[#7A1F2E] text-white p-1 text-center">
                      <span className="font-sans text-xs font-bold leading-none">{client.shortCode}</span>
                      <span className="font-sans text-[8px] font-medium truncate max-w-full leading-tight mt-0.5 opacity-90">{client.name}</span>
                    </div>
                  )}
                </div>
              </Html>
            </group>
          );
        })}
      </group>
    </group>
  );
}

function LogoGridFallback() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
      <span className="text-xs font-semibold text-[#7A1F2E] uppercase tracking-wide mb-3">
        Brand Ecosystem & Partners
      </span>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-md">
        {CLIENT_LOGOS.map((client, i) => (
          <div key={i} className="flex flex-col items-center justify-center p-3 rounded-xl border border-border bg-white shadow-sm h-16">
            {client.logoSrc ? (
              <img src={client.logoSrc} alt={client.name} className="h-8 w-8 object-contain" />
            ) : (
              <div className="flex flex-col items-center justify-center w-full h-full rounded-lg bg-[#7A1F2E] text-white p-1 text-center">
                <span className="font-sans text-xs font-bold">{client.shortCode}</span>
                <span className="font-sans text-[8px] font-medium truncate max-w-full">{client.name}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProofGlobe3D() {
  const [showMore, setShowMore] = useState(false);

  const stats = [
    { label: "Annual Recurring Billing (3 accounts)", value: "₹50 lakh+" },
    { label: "Active Brand Clients", value: "10+" },
    { label: "National Corporate Contract", value: "3-year" },
    { label: "Interns Led & Mentored", value: "9" },
  ];

  return (
    <section className="relative py-[var(--section-space)] text-foreground bg-background">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-6">
        {/* Headline & Subline */}
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-sans text-xs font-semibold text-[#7A1F2E]">
              Verified Impact Metrics
            </span>
            <Link
              to="/brands"
              className="inline-flex items-center gap-2 border border-[#7A1F2E] bg-[#7A1F2E] px-4 py-1.5 rounded-full font-sans text-xs font-medium text-white hover:bg-[#621824] transition-colors"
            >
              Brands I've worked with ➔
            </Link>
          </div>
          <BlurReveal as="h2" words="Proof of performance." delay={0.05} className="text-[length:var(--text-h2)] font-heading font-medium text-foreground" />
          <p className="text-[length:var(--text-body)] text-muted-foreground">
            Measurable results across national corporate contracts and enterprise accounts.
          </p>
        </div>

        {/* Visual: Orbiting Brand Sphere with overflow-visible to prevent clipping */}
        <div className="rounded-2xl border border-border bg-card p-4 md:p-6 shadow-sm relative overflow-visible min-h-[400px] md:min-h-[460px] flex flex-col justify-between">
          <div className="w-full h-[340px] md:h-[400px] relative overflow-visible">
            <Lazy3DCanvas fallback={<LogoGridFallback />}>
              <Canvas camera={{ position: [0, 0, 7.8], fov: 45 }}>
                <ambientLight intensity={0.9} />
                <directionalLight position={[5, 5, 5]} intensity={1.5} color="#F4A63A" />
                <directionalLight position={[-5, -5, -5]} intensity={0.8} color="#7A1F2E" />
                <OrbitingSphere />
              </Canvas>
            </Lazy3DCanvas>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border">
            <span className="font-sans text-xs font-medium text-[#7A1F2E]">
              3D Brand Ecosystem Sphere
            </span>
            <button
              onClick={() => setShowMore(!showMore)}
              className="btn-secondary text-xs px-4 py-1.5"
            >
              {showMore ? "Less" : "More"}
            </button>
          </div>
        </div>

        {/* Extra Detail behind More Button */}
        {showMore && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadeIn">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="p-6 rounded-xl border border-border bg-card shadow-sm flex flex-col justify-between"
              >
                <div className="font-sans text-xs font-semibold text-[#7A1F2E] mb-2">
                  Metric 0{i + 1}
                </div>
                <div className="text-3xl font-heading text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-sm font-sans text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
