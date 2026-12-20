import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import BlurReveal from "@/components/kit/BlurReveal";
import { useSiteForm } from "@/components/kit/submitForm";

function Doorway3D() {
  const leftDoor = useRef<THREE.Mesh>(null);
  const rightDoor = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (leftDoor.current && rightDoor.current) {
      leftDoor.current.rotation.y = THREE.MathUtils.lerp(leftDoor.current.rotation.y, -Math.PI * 0.4, delta * 2);
      rightDoor.current.rotation.y = THREE.MathUtils.lerp(rightDoor.current.rotation.y, Math.PI * 0.4, delta * 2);
    }
  });

  return (
    <group position={[0, -0.2, 0]}>
      {/* Outer Door Frame */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3.2, 4.2, 0.2]} />
        <meshStandardMaterial color="#7A1F2E" roughness={0.6} metalness={0.0} />
      </mesh>
      {/* Inner Portal Light */}
      <mesh position={[0, 0, -0.1]}>
        <planeGeometry args={[2.8, 3.8]} />
        <meshBasicMaterial color="#F7F5F2" />
      </mesh>

      {/* Left Door Leaf */}
      <mesh ref={leftDoor} position={[-1.4, 0, 0.1]}>
        <boxGeometry args={[1.4, 3.8, 0.08]} />
        <meshStandardMaterial color="#0A0A0A" roughness={0.6} metalness={0.0} />
      </mesh>
      {/* Right Door Leaf */}
      <mesh ref={rightDoor} position={[1.4, 0, 0.1]}>
        <boxGeometry args={[1.4, 3.8, 0.08]} />
        <meshStandardMaterial color="#0A0A0A" roughness={0.6} metalness={0.0} />
      </mesh>
    </group>
  );
}

export default function BriefContact3D() {
  const form = useSiteForm();

  return (
    <section className="relative py-[var(--section-space)] text-foreground" id="contact">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        {/* Site Header Pattern */}
        <div className="flex flex-col gap-4 border border-[#E5E2DD] bg-white/70 p-[1.375rem] backdrop-blur-[12px] shadow-sm lg:p-8">
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            11 · Direct Brief Submission
          </BlurReveal>
          <BlurReveal as="h2" words="Got a brief?" delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light text-[#0A0A0A]" />
          <BlurReveal as="p" delay={0.15} className="max-w-[28rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
            Fill in the parameters of what you're building, and I will prepare a customized framework proposal and execution timeline for your brand.
          </BlurReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 3D Opening Doorway Portal */}
          <div className="lg:col-span-5 hidden lg:flex border border-[#E5E2DD] bg-white/70 p-6 backdrop-blur-[12px] shadow-sm relative overflow-hidden flex-col justify-between min-h-[540px]">
            <div className="absolute inset-0 pointer-events-none">
              <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={0.9} />
                <directionalLight position={[0, 4, 3]} intensity={1.2} color="#FFFFFF" />
                <directionalLight position={[-3, 5, -5]} intensity={0.8} color="#0A0A0A" />
                <Doorway3D />
              </Canvas>
            </div>

            <div className="relative z-10">
              <span className="text-[length:var(--text-label)] font-mono text-white bg-[#7A1F2E] px-3 py-1 border border-[#7A1F2E] uppercase tracking-[var(--label-tracking)]">
                3D Portal Entrance
              </span>
            </div>

            <div className="relative z-10 bg-white/90 p-4 border border-[#E5E2DD] backdrop-blur-md shadow-sm">
              <div className="text-[length:var(--text-label)] font-mono text-[#7A1F2E] uppercase tracking-[var(--label-tracking)] mb-1 font-semibold">
                Direct Contact · Indore, India
              </div>
              <div className="text-[length:var(--text-body)] font-sans font-medium text-[#0A0A0A] mb-2">
                Akshay Jain · 360° Marketer
              </div>
              <div className="flex flex-col gap-1.5 text-[length:var(--text-small)] font-mono text-muted-foreground">
                <a href="mailto:jain112akshay@gmail.com" className="hover:text-[#7A1F2E] transition-colors flex items-center gap-2">
                  <span>✉</span> jain112akshay@gmail.com
                </a>
                <a href="tel:+916232111243" className="hover:text-[#7A1F2E] transition-colors flex items-center gap-2">
                  <span>📞</span> +91-6232111243
                </a>
                <a href="https://www.linkedin.com/in/akshayjain360/" target="_blank" rel="noopener noreferrer" className="hover:text-[#7A1F2E] transition-colors flex items-center gap-2">
                  <span>in</span> LinkedIn Profile ↗
                </a>
              </div>
            </div>
          </div>

          {/* Structured Brief Form */}
          <div className="lg:col-span-7 border border-[#E5E2DD] bg-white/70 p-6 sm:p-8 backdrop-blur-[12px] shadow-sm">
            {form.sent ? (
              <div className="p-8 border border-[#7A1F2E] bg-white text-center my-auto shadow-sm">
                <div className="w-12 h-12 bg-[#7A1F2E] text-white flex items-center justify-center font-bold text-xl mx-auto mb-4 rounded-full">
                  ✓
                </div>
                <h3 className="text-[length:var(--text-h3)] font-light text-[#0A0A0A] mb-2">
                  Brief Submitted Successfully
                </h3>
                <p className="text-[length:var(--text-body)] text-muted-foreground leading-[1.45]">
                  Thank you for sharing your project details. I will review your brief and reply to your email shortly with strategic next steps.
                </p>
              </div>
            ) : (
              <form onSubmit={form.onSubmit} className="flex flex-col gap-4">
                {form.honeypot}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)] mb-1.5">
                      1. What you're building
                    </label>
                    <input
                      type="text"
                      name="building"
                      required
                      placeholder="e.g. Consumer brand, D2C store, virtual expo..."
                      className="w-full bg-white border border-[#D9D5CE] px-3.5 py-2.5 text-[length:var(--text-body)] text-[#0A0A0A] focus:outline-none focus:border-[#7A1F2E] focus:ring-1 focus:ring-[#7A1F2E] font-sans"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)] mb-1.5">
                      2. Primary Goal
                    </label>
                    <input
                      type="text"
                      name="goal"
                      required
                      placeholder="e.g. Scale footfall, 360° launch, lead generation..."
                      className="w-full bg-white border border-[#D9D5CE] px-3.5 py-2.5 text-[length:var(--text-body)] text-[#0A0A0A] focus:outline-none focus:border-[#7A1F2E] focus:ring-1 focus:ring-[#7A1F2E] font-sans"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)] mb-1.5">
                      3. Target Audience
                    </label>
                    <input
                      type="text"
                      name="audience"
                      required
                      placeholder="e.g. B2B contractors, Gen-Z consumers, retail shoppers..."
                      className="w-full bg-white border border-[#D9D5CE] px-3.5 py-2.5 text-[length:var(--text-body)] text-[#0A0A0A] focus:outline-none focus:border-[#7A1F2E] focus:ring-1 focus:ring-[#7A1F2E] font-sans"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)] mb-1.5">
                      4. Campaign Format
                    </label>
                    <select
                      name="format"
                      required
                      className="w-full bg-white border border-[#D9D5CE] px-3.5 py-2.5 text-[length:var(--text-body)] text-[#0A0A0A] focus:outline-none focus:border-[#7A1F2E] focus:ring-1 focus:ring-[#7A1F2E] font-sans"
                    >
                      <option value="Virtual Expo & Metaverse">Virtual Expo & Metaverse</option>
                      <option value="360° Full Funnel System">360° Full Funnel System</option>
                      <option value="Retail & Trade Marketing">Retail & Trade Marketing</option>
                      <option value="Guerrilla & Disruption">Guerrilla & Disruption</option>
                      <option value="Brand Positioning Audit">Brand Positioning Audit</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)] mb-1.5">
                    5. Timeline and Budget
                  </label>
                  <input
                    type="text"
                    name="timeline_budget"
                    required
                    placeholder="e.g. 4 weeks, flexible retainer budget..."
                    className="w-full bg-white border border-[#D9D5CE] px-3.5 py-2.5 text-[length:var(--text-body)] text-[#0A0A0A] focus:outline-none focus:border-[#7A1F2E] focus:ring-1 focus:ring-[#7A1F2E] font-sans"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)] mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Akshay Jain"
                      className="w-full bg-white border border-[#D9D5CE] px-3.5 py-2.5 text-[length:var(--text-body)] text-[#0A0A0A] focus:outline-none focus:border-[#7A1F2E] focus:ring-1 focus:ring-[#7A1F2E] font-sans"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)] mb-1.5">
                      Your Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder=""
                      className="w-full bg-white border border-[#D9D5CE] px-3.5 py-2.5 text-[length:var(--text-body)] text-[#0A0A0A] focus:outline-none focus:border-[#7A1F2E] focus:ring-1 focus:ring-[#7A1F2E] font-sans"
                    />
                  </div>
                </div>

                {form.failed && (
                  <div className="text-[length:var(--text-small)] font-mono text-[#ff6b6b] bg-[#ff6b6b]/10 p-3 border border-[#ff6b6b]/30">
                    {form.error || "Could not submit brief. Please try again."}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={form.sending}
                  className="mt-2 w-full min-h-[3rem] border border-[#7A1F2E] bg-[#7A1F2E] hover:bg-[#611824] text-white font-mono text-[length:var(--text-label)] font-bold uppercase tracking-[var(--label-tracking)] transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-sm"
                >
                  {form.sending ? "Submitting Brief..." : "Send my brief"} ➔
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}