import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import BlurReveal from "@/components/kit/BlurReveal";
import { useSiteForm } from "@/components/kit/submitForm";
import Lazy3DCanvas from "@/components/ui/Lazy3DCanvas";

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
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3.2, 4.2, 0.2]} />
        <meshStandardMaterial color="#7A1F2E" roughness={0.3} metalness={0.4} />
      </mesh>

      <mesh position={[0, 0, -0.08]}>
        <planeGeometry args={[2.65, 3.65]} />
        <meshBasicMaterial color="#F4A63A" />
      </mesh>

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

      <mesh ref={leftDoor} position={[-1.4, 0, 0.1]}>
        <boxGeometry args={[1.4, 3.8, 0.08]} />
        <meshStandardMaterial color="#2B2825" roughness={0.5} metalness={0.8} />
      </mesh>
      <mesh ref={rightDoor} position={[1.4, 0, 0.1]}>
        <boxGeometry args={[1.4, 3.8, 0.08]} />
        <meshStandardMaterial color="#2B2825" roughness={0.5} metalness={0.8} />
      </mesh>
    </group>
  );
}

function DoorwayFallback() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
      <div className="relative w-28 h-36 rounded-2xl overflow-hidden border-2 border-[#7A1F2E] mb-3 shadow-md">
        <img src={PROFILE_IMAGE_URL} alt="Akshay Jain" className="w-full h-full object-cover" />
      </div>
      <p className="text-xs font-sans text-muted-foreground">Akshay Jain · 360° Marketer</p>
    </div>
  );
}

export default function BriefContact3D() {
  const form = useSiteForm();

  return (
    <section className="relative py-[var(--section-space)] text-foreground bg-background" id="contact">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-6">
        {/* Site Header Pattern */}
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
          <span className="font-sans text-xs font-semibold text-[#7A1F2E]">
            Direct Brief Submission
          </span>
          <BlurReveal as="h2" words="Got a brief?" delay={0.05} className="text-[length:var(--text-h2)] font-heading font-medium text-foreground" />
          <p className="text-[length:var(--text-body)] text-muted-foreground max-w-xl">
            Fill in the parameters of what you're building, and I will prepare a customized framework proposal and execution timeline for your brand.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 3D Opening Doorway Portal */}
          <div className="lg:col-span-5 hidden lg:flex rounded-2xl border border-border bg-card p-6 shadow-sm relative overflow-hidden flex-col justify-between min-h-[500px]">
            <div className="w-full h-[360px] relative">
              <Lazy3DCanvas fallback={<DoorwayFallback />}>
                <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                  <ambientLight intensity={0.9} />
                  <directionalLight position={[0, 4, 3]} intensity={1.8} color="#F4A63A" />
                  <Doorway3D />
                </Canvas>
              </Lazy3DCanvas>
            </div>

            <div className="p-4 rounded-xl border border-border bg-[#F7EDE0] mt-4">
              <span className="font-sans text-xs font-semibold text-[#7A1F2E] block mb-1">
                Direct Contact · Indore, India
              </span>
              <div className="text-sm font-heading font-medium text-foreground mb-2">
                Akshay Jain · 360° Marketer
              </div>
              <div className="flex flex-col gap-1.5 text-xs font-sans text-muted-foreground">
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

          {/* Form */}
          <div className="lg:col-span-7 rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
            {form.sent ? (
              <div className="p-8 rounded-xl border border-[#7A1F2E] bg-[#7A1F2E]/10 text-center my-auto">
                <div className="w-12 h-12 bg-[#7A1F2E] text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4">
                  ✓
                </div>
                <h3 className="text-[length:var(--text-h3)] font-heading font-medium text-foreground mb-2">
                  Brief Submitted Successfully
                </h3>
                <p className="text-[length:var(--text-body)] text-muted-foreground">
                  Thank you for sharing your project details. I will review your brief and reply to your email shortly with strategic next steps.
                </p>
              </div>
            ) : (
              <form onSubmit={form.onSubmit} className="flex flex-col gap-4">
                {form.honeypot}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-xs font-medium text-foreground mb-1.5">
                      1. What you're building
                    </label>
                    <input
                      type="text"
                      name="building"
                      required
                      placeholder="Product, brand launch, or campaign"
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:border-[#7A1F2E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-xs font-medium text-foreground mb-1.5">
                      2. Primary goal
                    </label>
                    <input
                      type="text"
                      name="goal"
                      required
                      placeholder="Brand awareness, retail footfall, conversions"
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:border-[#7A1F2E] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-xs font-medium text-foreground mb-1.5">
                      3. Target market / Region
                    </label>
                    <input
                      type="text"
                      name="market"
                      required
                      placeholder="Indore, Central India, National, D2C"
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:border-[#7A1F2E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-xs font-medium text-foreground mb-1.5">
                      4. Timeline / Launch target
                    </label>
                    <input
                      type="text"
                      name="timeline"
                      placeholder="Q3 2026, Immediate, 3 months"
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:border-[#7A1F2E] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-sans text-xs font-medium text-foreground mb-1.5">
                    5. Key Brand & Project Context
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Share any existing positioning, current challenges, or specific frameworks you'd like to leverage..."
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:border-[#7A1F2E] focus:outline-none resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-sans text-xs font-medium text-foreground mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Akshay Jain"
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:border-[#7A1F2E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-xs font-medium text-foreground mb-1.5">
                      Your Email / Phone
                    </label>
                    <input
                      type="text"
                      name="email"
                      required
                      placeholder="jain112akshay@gmail.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:border-[#7A1F2E] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={form.sending}
                  className="btn-primary mt-2 w-full justify-center"
                >
                  {form.sending ? "Sending Brief..." : "Submit Brief ➔"}
                </button>

                {form.failed && (
                  <p className="text-xs text-red-600 text-center mt-2">
                    Failed to send. Please try again.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
