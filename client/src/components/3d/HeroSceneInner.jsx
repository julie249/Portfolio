import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Html, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { JuliBotModel } from './JuliBotModel';

function InstancedParticles({ count = 120, color = '#a78bfa' }) {
  const meshRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 11,
        y: (Math.random() - 0.5) * 6,
        z: (Math.random() - 0.5) * 6 - 1.5,
        speed: 0.2 + Math.random() * 0.4,
        scale: 0.015 + Math.random() * 0.025,
      })),
    [count]
  );

  useEffect(() => {
    if (!meshRef.current) return;
    particles.forEach((p, i) => {
      dummy.position.set(p.x, p.y, p.z);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [particles, dummy]);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.03;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <octahedronGeometry args={[1, 0]} />
      <meshBasicMaterial color={color} transparent opacity={0.55} />
    </instancedMesh>
  );
}

function TechRoomScene({ isMobile, scrollProgress, accentColor, secondaryColor }) {
  const rigRef = useRef();

  useFrame((state, delta) => {
    if (!rigRef.current) return;
    const targetRotY = state.pointer.x * 0.22;
    const targetRotX = state.pointer.y * 0.1 - scrollProgress * 0.45;
    rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetRotY, delta * 3);
    rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetRotX, delta * 3);
    // Scroll camera dolly
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      5.2 + scrollProgress * 2.2,
      delta * 3
    );
  });

  return (
    <group ref={rigRef} scale={isMobile ? 0.8 : 1}>
      {/* Grid Floor */}
      <gridHelper args={[14, 24, accentColor, '#1e293b']} position={[0, -1.35, 0]} />

      {/* Juli-Bot Centerpiece */}
      <group position={[0, -0.15, 0.2]}>
        <JuliBotModel
          pose="hero"
          accentColor={accentColor}
          secondaryColor={secondaryColor}
          scale={1.08}
        />
      </group>

      {/* Floating Holographic Code Panels */}
      {!isMobile && (
        <>
          <group position={[-2.1, 0.7, -0.5]} rotation={[0, 0.35, 0]}>
            <RoundedBox args={[1.3, 0.72, 0.04]} radius={0.04}>
              <meshStandardMaterial color="#0b1020" transparent opacity={0.78} />
            </RoundedBox>
            <Html transform distanceFactor={3.5} position={[0, 0, 0.03]} pointerEvents="none">
              <div className="w-36 rounded-lg border border-violet-500/40 bg-[#0b1020]/90 p-2 font-mono text-[9px] text-violet-300 shadow-lg">
                <p className="text-cyan-300">const stack = [</p>
                <p className="pl-2">&apos;MongoDB&apos;, &apos;Express&apos;,</p>
                <p className="pl-2">&apos;React&apos;, &apos;Node.js&apos;</p>
                <p className="text-cyan-300">];</p>
              </div>
            </Html>
          </group>

          <group position={[2.1, 0.45, -0.4]} rotation={[0, -0.35, 0]}>
            <RoundedBox args={[1.3, 0.68, 0.04]} radius={0.04}>
              <meshStandardMaterial color="#0b1020" transparent opacity={0.78} />
            </RoundedBox>
            <Html transform distanceFactor={3.5} position={[0, 0, 0.03]} pointerEvents="none">
              <div className="w-36 rounded-lg border border-cyan-500/40 bg-[#0b1020]/90 p-2 font-mono text-[9px] text-cyan-300 shadow-lg">
                <p className="text-violet-300">// Real-time &amp; AI</p>
                <p>Socket.IO • JWT</p>
                <p>Grok • Gemini API</p>
              </div>
            </Html>
          </group>
        </>
      )}

      {/* Orbit Rings */}
      <mesh rotation={[1.2, 0.2, 0]}>
        <torusGeometry args={[2.3, 0.012, 12, 90]} />
        <meshBasicMaterial color={accentColor} transparent opacity={0.3} />
      </mesh>
      <mesh rotation={[-1.1, -0.3, 0.2]}>
        <torusGeometry args={[2.65, 0.01, 12, 90]} />
        <meshBasicMaterial color={secondaryColor} transparent opacity={0.25} />
      </mesh>

      <InstancedParticles count={isMobile ? 45 : 110} color={secondaryColor} />
      <ContactShadows position={[0, -1.34, 0]} opacity={0.45} scale={6} blur={2} />
    </group>
  );
}

export default function HeroSceneInner({
  isMobile,
  scrollProgress,
  accentColor = '#8b5cf6',
  secondaryColor = '#22d3ee',
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.5, 5.2], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 4]} intensity={1.4} color="#ffffff" />
      <pointLight position={[-3, 2, 3]} intensity={1.8} color={accentColor} />
      <pointLight position={[3, -1, 2]} intensity={1.3} color={secondaryColor} />
      <TechRoomScene
        isMobile={isMobile}
        scrollProgress={scrollProgress}
        accentColor={accentColor}
        secondaryColor={secondaryColor}
      />
    </Canvas>
  );
}
