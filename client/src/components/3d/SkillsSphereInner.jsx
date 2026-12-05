import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Billboard, OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';

const CATEGORY_COLORS = {
  Languages: '#a78bfa',
  Frontend: '#22d3ee',
  Backend: '#34d399',
  Databases: '#f472b6',
  Tools: '#fbbf24',
};

function SphereCloud({ skills, radius = 2.45 }) {
  const groupRef = useRef();

  const techSkills = useMemo(
    () =>
      skills.filter((s) =>
        ['Languages', 'Frontend', 'Backend', 'Databases', 'Tools'].includes(s.category)
      ),
    [skills]
  );

  const positioned = useMemo(() => {
    const count = techSkills.length || 1;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return techSkills.map((skill, idx) => {
      const y = 1 - (idx / Math.max(count - 1, 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * idx;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      return {
        ...skill,
        position: new THREE.Vector3(x * radius, y * radius, z * radius),
        color: CATEGORY_COLORS[skill.category] || '#a78bfa',
      };
    });
  }, [techSkills, radius]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.18;
      groupRef.current.rotation.x += delta * 0.04;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Wireframe inner guide sphere */}
      <mesh>
        <icosahedronGeometry args={[radius * 0.72, 1]} />
        <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.14} />
      </mesh>

      {positioned.map((item) => (
        <Billboard key={item._id || item.name} position={item.position}>
          <Text
            fontSize={0.23}
            color={item.color}
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.015}
            outlineColor="#07080d"
          >
            {item.name}
          </Text>
        </Billboard>
      ))}
    </group>
  );
}

export default function SkillsSphereInner({ skills, isMobile }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, isMobile ? 6.2 : 5.4], fov: 46 }}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    >
      <ambientLight intensity={0.8} />
      <SphereCloud skills={skills} radius={isMobile ? 2.1 : 2.45} />
      <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.6} />
    </Canvas>
  );
}
