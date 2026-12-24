import { useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import BlurReveal from "@/components/kit/BlurReveal";
import Lazy3DCanvas from "@/components/ui/Lazy3DCanvas";

function CubeGrid({ highlightedIndex }: { highlightedIndex: number }) {
  const groupRef = useRef<THREE.Group>(null);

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
        color={isSelected ? "#7A1F2E" : "#D1C7B8"}
        metalness={0.2}
        roughness={0.4}
      />
    </mesh>
  );
}

function PurpleCowFallback() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
      <div className="w-24 h-24 rounded-2xl bg-[#7A1F2E] flex items-center justify-center text-white text-3xl font-heading font-bold mb-3 shadow-md">
        30:1
      </div>
      <p className="text-xs font-sans text-muted-foreground">Remarkable visual anomaly matrix</p>
    </div>
  );
}

export default function PurpleCow3D() {
  const [highlightedCube, setHighlightedCube] = useState<number>(14);
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="relative py-[var(--section-space)] text-foreground bg-background">
      <div className="mx-auto flex w-[var(--container)] flex-col gap-6">
        {/* Headline & Subline */}
        <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-sans text-xs font-semibold text-[#7A1F2E]">
              Positioning Strategy
            </span>
            <span className="bg-[#7A1F2E]/10 border border-[#7A1F2E]/30 px-3 py-1 font-sans text-xs font-semibold text-[#7A1F2E] rounded-full">
              Where I used it: Purple Cow (Seth Godin)
            </span>
          </div>
          <BlurReveal as="h2" words="Be the one they can't ignore." delay={0.05} className="text-[length:var(--text-h2)] font-heading font-medium text-foreground" />
          <p className="text-[length:var(--text-body)] text-muted-foreground max-w-xl">
            In a crowded marketplace filled with identical offerings, the Purple Cow strategy creates an undeniable visual anomaly.
          </p>
        </div>

        {/* Visual: 3D Grid */}
        <div className="rounded-2xl border border-border bg-card p-4 md:p-6 shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[380px]">
          <div className="w-full h-[300px] md:h-[350px] relative">
            <Lazy3DCanvas fallback={<PurpleCowFallback />}>
              <Canvas camera={{ position: [0, 5, 7], fov: 45 }}>
                <ambientLight intensity={0.9} />
                <directionalLight position={[5, 10, 5]} intensity={1.5} color="#F4A63A" />
                <directionalLight position={[-5, 5, -5]} intensity={0.8} color="#7A1F2E" />
                <CubeGrid highlightedIndex={highlightedCube} />
              </Canvas>
            </Lazy3DCanvas>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border">
            <button
              onClick={() => setHighlightedCube((prev) => (prev + 1) % 30)}
              className="btn-primary text-xs px-4 py-1.5 cursor-pointer"
            >
              See it in action ↺
            </button>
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
          <div className="p-6 rounded-2xl border border-border bg-card shadow-sm flex flex-col gap-4 animate-fadeIn">
            <div className="border-b border-border pb-4">
              <span className="font-sans text-xs font-semibold text-[#7A1F2E] block mb-1">
                The work
              </span>
              <h3 className="text-[length:var(--text-h3)] font-heading font-medium text-foreground mb-2">
                Phoenix Citadel Giant Shopping Bags Installation
              </h3>
              <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                Transformed high-footfall mall corridors into immersive photo moments by scaling ordinary retail shopping bags to giant 3D installations, driving organic social sharing and high recall.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-border bg-[#F7EDE0]">
                <div className="font-heading text-xl font-bold text-[#7A1F2E] mb-1">
                  100%
                </div>
                <div className="text-xs font-sans text-muted-foreground">
                  Visual contrast in retail space
                </div>
              </div>
              <div className="p-4 rounded-xl border border-border bg-[#F7EDE0]">
                <div className="font-heading text-xl font-bold text-[#7A1F2E] mb-1">
                  High Footfall
                </div>
                <div className="text-xs font-sans text-muted-foreground">
                  Organic mall visitor engagement
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
