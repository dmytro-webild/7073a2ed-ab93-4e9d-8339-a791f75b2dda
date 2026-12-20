import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import BlurReveal from "@/components/kit/BlurReveal";
import { useSiteForm } from "@/components/kit/submitForm";

const PROFILE_IMAGE_URL = "https://storage.googleapis.com/webild/users/user_3NdPxEtZ2hEMUp9VxodqhAtbwvo/uploaded-1797794800422-49mkk4g6.jpg";

function DoorwayProfilePicture() {
  const texture = useTexture(PROFILE_IMAGE_URL);
  return (
    <mesh position={[0, 0, -0.05]}>
      <planeGeometry args={[2.5, 3.5]} />
      <meshBasicMaterial map={texture} />
    </mesh>
  );
}

function Doorway3D() {
  const leftDoor = useRef<THREE.Mesh>(null);
  const rightDoor = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (leftDoor.current && rightDoor.current) {
      leftDoor.current.rotation.y = THREE.MathUtils.lerp(leftDoor.current.rotation.y, -Math.PI * 0.45, delta * 2);
      rightDoor.current.rotation.y = THREE.MathUtils.lerp(rightDoor.current.rotation.y, Math.PI * 0.45, delta * 2);
    }
  });

  return (
    <group position={[0, -0.2, 0]}>
      {/* Outer Door Frame */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3.2, 4.2, 0.2]} />
        <meshStandardMaterial color="#7A1F2E" roughness={0.3} metalness={0.4} />
      </mesh>

      {/* Inner Frame Accent / Border */}
      <mesh position={[0, 0, -0.08]}>
        <planeGeometry args={[2.65, 3.65]} />
        <meshBasicMaterial color="#F4A63A" />
      </mesh>

      {/* Inner Portal Light / Profile Picture */}
      <Suspense
        fallback={
          <mesh position={[0, 0, -0.05]}>
            <planeGeometry args={[2.5, 3.5]} />
            <meshBasicMaterial color="#F4A63A" />
          </mesh>
        }
      >
        <DoorwayProfilePicture />
      </Suspense>

      {/* Left Door Leaf */}
      <mesh ref={leftDoor} position={[-1.4, 0, 0.1]}>
        <boxGeometry args={[1.4, 3.8, 0.08]} />
        <meshStandardMaterial color="#1C1B1A" roughness={0.5} metalness={0.8} />
      </mesh>
      {/* Right Door Leaf */}
      <mesh ref={rightDoor} position={[1.4, 0, 0.1]}>
        <boxGeometry args={[1.4, 3.8, 0.08]} />
        <meshStandardMaterial color="#1C1B1A" roughness={0.5} metalness={0.8} />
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
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
            11 · Direct Brief Submission
          </BlurReveal>
          <BlurReveal as="h2" words="Got a brief?" delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
          <BlurReveal as="p" delay={0.15} className="max-w-[28rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
            Fill in the parameters of what you're building, and I will prepare a customized framework proposal and execution timeline for your brand.
          </BlurReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 3D Opening Doorway Portal */}
          <div className="lg:col-span-5 hidden lg:flex border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-6 backdrop-blur-[14px] relative overflow-hidden flex-col justify-between min-h-[540px]">
            <div className="absolute inset-0 pointer-events-none">
              <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={0.8} />
                <pointLight position={[0, 4, 3]} intensity={2.0} color="#F4A63A" />
                <Doorway3D />
              </Canvas>
            </div>

            <div className="relative z-10">
              <span className="text-[length:var(--text-label)] font-mono text-[#F4A63A] bg-[#7A1F2E]/40 px-3 py-1 border border-[#7A1F2E] uppercase tracking-[var(--label-tracking)]">
                3D Portal Entrance
              </span>
            </div>

            <div className="relative z-10 bg-[color-mix(in_srgb,var(--background)_90%,transparent)] p-4 border border-border backdrop-blur-md">
              <div className="text-[length:var(--text-label)] font-mono text-[#F4A63A] uppercase tracking-[var(--label-tracking)] mb-1">
                Direct Contact · Indore, India
              </div>
              <div className="text-[length:var(--text-body)] font-sans font-medium text-foreground mb-2">
                Akshay Jain · 360° Marketer
              </div>
              <div className="flex flex-col gap-1.5 text-[length:var(--text-small)] font-mono text-muted-foreground">
                <a href="mailto:jain112akshay@gmail.com" className="hover:text-[#F4A63A] transition-colors flex items-center gap-2">
                  <span>✉</span> jain112akshay@gmail.com
                </a>
                <a href="tel:+916232111243" className="hover:text-[#F4A63A] transition-colors flex items-center gap-2">
                  <span>📞</span> +91-6232111243
                </a>
                <a href="https://www.linkedin.com/in/akshayjain360/" target="_blank" rel="noopener noreferrer" className="hover:text-[#F4A63A] transition-colors flex items-center gap-2">
                  <span>in</span> LinkedIn Profile ↗
                </a>
              </div>
            </div>
          </div>

          {/* Structured Brief Form inside the Doorway Portal container */}
          <div className="lg:col-span-7 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-6 sm:p-8 backdrop-blur-[14px]">
            {form.sent ? (
              <div className="p-8 border border-[#F4A63A] bg-[#7A1F2E]/20 text-center my-auto">
                <div className="w-12 h-12 bg-[#F4A63A] text-background flex items-center justify-center font-bold text-xl mx-auto mb-4">
                  ✓
                </div>
                <h3 className="text-[length:var(--text-h3)] font-light text-foreground mb-2">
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
                      className="w-full bg-background border border-border px-3.5 py-2.5 text-[length:var(--text-body)] text-foreground focus:outline-none focus:border-[#F4A63A] font-sans"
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
                      className="w-full bg-background border border-border px-3.5 py-2.5 text-[length:var(--text-body)] text-foreground focus:outline-none focus:border-[#F4A63A] font-sans"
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
                      className="w-full bg-background border border-border px-3.5 py-2.5 text-[length:var(--text-body)] text-foreground focus:outline-none focus:border-[#F4A63A] font-sans"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)] mb-1.5">
                      4. Campaign Format
                    </label>
                    <select
                      name="format"
                      required
                      className="w-full bg-background border border-border px-3.5 py-2.5 text-[length:var(--text-body)] text-foreground focus:outline-none focus:border-[#F4A63A] font-sans"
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
                    className="w-full bg-background border border-border px-3.5 py-2.5 text-[length:var(--text-body)] text-foreground focus:outline-none focus:border-[#F4A63A] font-sans"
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
                      className="w-full bg-background border border-border px-3.5 py-2.5 text-[length:var(--text-body)] text-foreground focus:outline-none focus:border-[#F4A63A] font-sans"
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
                      className="w-full bg-background border border-border px-3.5 py-2.5 text-[length:var(--text-body)] text-foreground focus:outline-none focus:border-[#F4A63A] font-sans"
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
                  className="mt-2 w-full min-h-[3rem] border border-[#F4A63A] bg-[#F4A63A] hover:bg-[#e0952d] text-background font-mono text-[length:var(--text-label)] font-bold uppercase tracking-[var(--label-tracking)] transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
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
