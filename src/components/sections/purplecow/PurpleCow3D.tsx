import { useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import BlurReveal from "@/components/kit/BlurReveal";

function CubeGrid({ highlightedIndex }: { highlightedIndex: number }) {
  const groupRef = useRef<THREE.Group>(null);

  // Generate positions for 30 cubes in a 6x5 grid
  const cubes = useMemo(() => {
    const list = [];
    const cols = 6;
    const rows = 5;
    const spacing = 1.1;
    const startX = -((cols - 1) * spacing) / 2;
    const startZ = -((rows - 1) * spacing) / 2;

    let index = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        list.push({
          id: index,
          basePos: [startX + c * spacing, 0, startZ + r * spacing] as [number, number, number],
        });
        index++;
      }
    }
    return list;
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.4, 0, 0]}>
      {cubes.map((cube) => {
        const isSelected = cube.id === highlightedIndex;
        const targetY = isSelected ? 1.2 : 0;
        const targetScale = isSelected ? 1.4 : 0.85;

        return (
          <SingleCube
            key={cube.id}
            id={cube.id}
            basePos={cube.basePos}
            isSelected={isSelected}
            targetY={targetY}
            targetScale={targetScale}
          />
        );
      })}
    </group>
  );
}

function SingleCube({
  basePos,
  isSelected,
  targetY,
  targetScale,
}: {
  id: number;
  basePos: [number, number, number];
  isSelected: boolean;
  targetY: number;
  targetScale: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const currentY = useRef(0);
  const currentScale = useRef(0.85);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    currentY.current = THREE.MathUtils.lerp(currentY.current, targetY, delta * 4);
    currentScale.current = THREE.MathUtils.lerp(currentScale.current, targetScale, delta * 4);

    meshRef.current.position.set(basePos[0], basePos[1] + currentY.current, basePos[2]);
    meshRef.current.scale.setScalar(currentScale.current);
    if (isSelected) {
      meshRef.current.rotation.y += delta * 1.5;
    }
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[0.8, 0.8, 0.8]} />
      <meshStandardMaterial
        color={isSelected ? "#9333EA" : "#2A2928"}
        metalness={isSelected ? 0.3 : 0.8}
        roughness={isSelected ? 0.2 : 0.6}
        emissive={isSelected ? "#A855F7" : "#000000"}
        emissiveIntensity={isSelected ? 0.8 : 0}
      />
    </mesh>
  );
}

export default function PurpleCow3D() {
  const [highlightedCube, setHighlightedCube] = useState<number>(14);

  return (
    <section className="relative py-[var(--section-space)] text-foreground">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(1.5rem,3vw,3rem)]">
        {/* Site Header Pattern */}
        <div className="flex flex-col gap-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <BlurReveal as="p" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              05 · Seth Godin's Positioning Framework
            </BlurReveal>
            <span className="bg-[#7A1F2E]/40 border border-[#7A1F2E] px-3 py-1 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#F4A63A]">
              Framework lens: Purple Cow (Seth Godin)
            </span>
          </div>
          <BlurReveal as="h2" words="Be the one they can't ignore." delay={0.05} className="max-w-[20ch] text-balance text-[length:var(--text-h1)] font-light" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 3D Field of Cubes */}
          <div className="lg:col-span-7 h-[400px] md:h-[480px] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-6 backdrop-blur-[14px] relative overflow-hidden flex flex-col justify-between">
            <div className="absolute inset-0 pointer-events-none">
              <Canvas camera={{ position: [0, 5, 7], fov: 45 }}>
                <ambientLight intensity={0.6} />
                <pointLight position={[5, 10, 5]} intensity={1.8} color="#A855F7" />
                <directionalLight position={[-5, 5, -5]} intensity={1.0} color="#F4A63A" />
                <CubeGrid highlightedIndex={highlightedCube} />
              </Canvas>
            </div>

            <div className="relative z-10 flex justify-between items-center">
              <span className="text-[length:var(--text-label)] font-mono text-[#A855F7] bg-[#9333EA]/20 px-3 py-1 border border-[#9333EA]/40 uppercase tracking-[var(--label-tracking)]">
                30 Cubes Field · Disruption Matrix
              </span>
              <button
                onClick={() => setHighlightedCube((prev) => (prev + 1) % 30)}
                className="text-[length:var(--text-label)] font-mono bg-muted hover:bg-muted/80 text-foreground px-3 py-1.5 border border-border transition-colors uppercase tracking-[var(--label-tracking)] cursor-pointer"
              >
                Trigger Disruption ↺
              </button>
            </div>

            <div className="relative z-10 bg-[color-mix(in_srgb,var(--background)_90%,transparent)] p-4 border border-border backdrop-blur-md flex items-center justify-between">
              <div>
                <span className="text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)] text-[#A855F7] block">
                  Case Highlight
                </span>
                <span className="text-[length:var(--text-body)] font-sans font-medium text-foreground">
                  Phoenix Citadel Giant Shopping Bags Installation
                </span>
              </div>
              <span className="text-[length:var(--text-label)] font-mono text-[#F4A63A] border border-[#F4A63A]/40 px-2.5 py-1 uppercase tracking-[var(--label-tracking)]">
                Retail Disruption
              </span>
            </div>
          </div>

          {/* Description & Strategy breakdown */}
          <div className="lg:col-span-5 flex flex-col gap-4 justify-between">
            <div className="kit-card p-6 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] backdrop-blur-[14px]">
              <h3 className="text-[length:var(--text-h3)] font-light text-foreground mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#9333EA]" />
                Remarkable vs. Invisible
              </h3>
              <p className="text-[length:var(--text-body)] text-muted-foreground leading-[1.45] mb-4">
                In a crowded marketplace filled with 29 identical offerings, standard marketing becomes invisible noise. The Purple Cow strategy creates an undeniable visual anomaly that demands consumer attention.
              </p>
              <div className="p-4 bg-background border border-border">
                <div className="text-[length:var(--text-label)] font-mono text-[#F4A63A] uppercase tracking-[var(--label-tracking)] mb-1">
                  Execution Spotlight
                </div>
                <div className="text-[length:var(--text-body)] font-sans text-foreground font-medium mb-1">
                  Phoenix Citadel Giant Bags
                </div>
                <p className="text-[length:var(--text-small)] font-sans text-muted-foreground leading-[1.45]">
                  Transformed high-footfall mall corridors into immersive photo moments by scaling ordinary retail shopping bags to giant 3D installations, driving organic social sharing and high recall.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] backdrop-blur-[14px]">
                <div className="font-mono text-xl font-bold text-[#F4A63A] mb-1">
                  100%
                </div>
                <div className="text-[length:var(--text-label)] font-sans text-muted-foreground">
                  Visual contrast in retail space
                </div>
              </div>
              <div className="p-4 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] backdrop-blur-[14px]">
                <div className="font-mono text-xl font-bold text-[#A855F7] mb-1">
                  High Footfall
                </div>
                <div className="text-[length:var(--text-label)] font-sans text-muted-foreground">
                  Organic mall visitor engagement
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
