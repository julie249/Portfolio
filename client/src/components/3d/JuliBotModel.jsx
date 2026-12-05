import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Stylized low-poly 3D Robot Mascot ("Juli-Bot") built from Three.js primitives.
 * Supports lerped poses per section, cursor head/eye tracking, blinking,
 * Konami dance, double-click 360 spin, and card-hover look-at.
 */
export function JuliBotModel({
  pose = 'hero',
  accentColor = '#8b5cf6',
  secondaryColor = '#22d3ee',
  dancing = false,
  spinTrigger = 0,
  lookTarget = null,
  scale = 1,
}) {
  const rootRef = useRef();
  const headRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const propGroupRef = useRef();
  const spinRemaining = useRef(0);
  const lastSpinTrigger = useRef(spinTrigger);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (spinTrigger !== lastSpinTrigger.current) {
      lastSpinTrigger.current = spinTrigger;
      spinRemaining.current = Math.PI * 2;
    }

    // Root dance / spin / hover
    if (rootRef.current) {
      if (spinRemaining.current > 0.01) {
        const step = Math.min(spinRemaining.current, delta * 9);
        rootRef.current.rotation.y += step;
        spinRemaining.current -= step;
      } else if (dancing) {
        rootRef.current.rotation.y = Math.sin(t * 7) * 0.55;
        rootRef.current.position.y = Math.abs(Math.sin(t * 8)) * 0.22;
      } else {
        rootRef.current.rotation.y = THREE.MathUtils.lerp(
          rootRef.current.rotation.y,
          pose === 'about' ? -0.35 : 0,
          delta * 4
        );
        rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, 0, delta * 4);
      }
    }

    // Head cursor tracking & nod
    if (headRef.current) {
      const targetYaw = lookTarget
        ? lookTarget.x * 0.5
        : state.pointer.x * 0.42;
      const targetPitch =
        pose === 'contact'
          ? Math.sin(t * 4) * 0.14
          : lookTarget
            ? -lookTarget.y * 0.3
            : -state.pointer.y * 0.25;

      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetYaw, delta * 6);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetPitch, delta * 6);
    }

    // Eye blink every ~3.5s
    const blinkCycle = t % 3.6;
    const eyeScaleY = blinkCycle > 3.45 ? 0.12 : 1;
    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(leftEyeRef.current.scale.y, eyeScaleY, delta * 24);
      rightEyeRef.current.scale.y = THREE.MathUtils.lerp(rightEyeRef.current.scale.y, eyeScaleY, delta * 24);
    }

    // Arms pose transitions
    let leftArmTargetZ = 0.25;
    let rightArmTargetZ = -0.25;
    let leftArmTargetX = 0;
    let rightArmTargetX = 0;

    if (dancing) {
      leftArmTargetZ = 2.2 + Math.sin(t * 10) * 0.5;
      rightArmTargetZ = -2.2 - Math.cos(t * 10) * 0.5;
    } else if (pose === 'hero') {
      // Friendly wave on right arm
      rightArmTargetZ = -2.35 + Math.sin(t * 6) * 0.35;
      leftArmTargetZ = 0.28;
    } else if (pose === 'about') {
      // Points left toward profile photo
      leftArmTargetZ = 1.35;
      leftArmTargetX = -0.2;
    } else if (pose === 'achievements') {
      // Celebration! Both arms raised
      leftArmTargetZ = 2.4 + Math.sin(t * 7) * 0.18;
      rightArmTargetZ = -2.4 - Math.sin(t * 7) * 0.18;
    } else if (pose === 'projects' || pose === 'contact') {
      leftArmTargetX = -0.75;
      rightArmTargetX = -0.75;
      leftArmTargetZ = 0.35;
      rightArmTargetZ = -0.35;
    } else if (pose === 'skills') {
      leftArmTargetZ = 0.8 + Math.sin(t * 4) * 0.25;
      rightArmTargetZ = -0.8 - Math.cos(t * 4) * 0.25;
    }

    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, leftArmTargetZ, delta * 6);
      leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, leftArmTargetX, delta * 6);
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, rightArmTargetZ, delta * 6);
      rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, rightArmTargetX, delta * 6);
    }

    // Orbiting skill orbs animation
    if (propGroupRef.current) {
      propGroupRef.current.rotation.y += delta * 1.8;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.12} floatIntensity={0.35}>
      <group ref={rootRef} scale={scale}>
        {/* Head */}
        <group ref={headRef} position={[0, 0.92, 0]}>
          <RoundedBox args={[1.05, 0.78, 0.86]} radius={0.2} smoothness={4}>
            <meshStandardMaterial color="#1e2438" metalness={0.65} roughness={0.25} />
          </RoundedBox>

          {/* Dark Visor */}
          <RoundedBox args={[0.84, 0.44, 0.12]} radius={0.1} smoothness={3} position={[0, 0.02, 0.4]}>
            <meshStandardMaterial color="#070a14" metalness={0.9} roughness={0.15} />
          </RoundedBox>

          {/* Glowing Eyes */}
          <mesh ref={leftEyeRef} position={[-0.2, 0.03, 0.47]}>
            <capsuleGeometry args={[0.06, 0.08, 4, 8]} />
            <meshBasicMaterial color={secondaryColor} />
          </mesh>
          <mesh ref={rightEyeRef} position={[0.2, 0.03, 0.47]}>
            <capsuleGeometry args={[0.06, 0.08, 4, 8]} />
            <meshBasicMaterial color={secondaryColor} />
          </mesh>

          {/* Antenna */}
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.025, 0.035, 0.25, 8]} />
            <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.65, 0]}>
            <sphereGeometry args={[0.08, 12, 12]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={1.4}
            />
          </mesh>

          {/* Ear Pods */}
          <mesh position={[-0.56, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.14, 0.14, 0.08, 12]} />
            <meshStandardMaterial color={accentColor} metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0.56, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.14, 0.14, 0.08, 12]} />
            <meshStandardMaterial color={accentColor} metalness={0.6} roughness={0.3} />
          </mesh>
        </group>

        {/* Torso */}
        <RoundedBox args={[0.92, 0.92, 0.66]} radius={0.2} smoothness={4} position={[0, 0, 0]}>
          <meshStandardMaterial color="#161b2e" metalness={0.6} roughness={0.3} />
        </RoundedBox>

        {/* Chest Core */}
        <mesh position={[0, 0.08, 0.34]}>
          <octahedronGeometry args={[0.14, 0]} />
          <meshStandardMaterial
            color={secondaryColor}
            emissive={secondaryColor}
            emissiveIntensity={1.2}
          />
        </mesh>

        {/* Left Arm */}
        <group ref={leftArmRef} position={[-0.6, 0.22, 0]}>
          <RoundedBox args={[0.2, 0.58, 0.2]} radius={0.08} position={[0, -0.22, 0]}>
            <meshStandardMaterial color="#252c44" metalness={0.55} roughness={0.3} />
          </RoundedBox>
          <mesh position={[0, -0.54, 0]}>
            <sphereGeometry args={[0.11, 10, 10]} />
            <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.5} />
          </mesh>
        </group>

        {/* Right Arm */}
        <group ref={rightArmRef} position={[0.6, 0.22, 0]}>
          <RoundedBox args={[0.2, 0.58, 0.2]} radius={0.08} position={[0, -0.22, 0]}>
            <meshStandardMaterial color="#252c44" metalness={0.55} roughness={0.3} />
          </RoundedBox>
          <mesh position={[0, -0.54, 0]}>
            <sphereGeometry args={[0.11, 10, 10]} />
            <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.5} />
          </mesh>
        </group>

        {/* Hover Thruster Base */}
        <mesh position={[0, -0.56, 0]}>
          <coneGeometry args={[0.32, 0.24, 16]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.72, 0]}>
          <torusGeometry args={[0.24, 0.035, 10, 24]} />
          <meshBasicMaterial color={secondaryColor} />
        </mesh>

        {/* Section-specific 3D Props */}
        {pose === 'projects' && (
          <RoundedBox args={[0.56, 0.36, 0.04]} radius={0.03} position={[0, -0.05, 0.55]} rotation={[-0.25, 0, 0]}>
            <meshStandardMaterial
              color="#0b1120"
              emissive={secondaryColor}
              emissiveIntensity={0.85}
            />
          </RoundedBox>
        )}

        {pose === 'contact' && (
          <group position={[0, -0.08, 0.56]} rotation={[-0.2, 0, 0]}>
            <RoundedBox args={[0.48, 0.32, 0.05]} radius={0.02}>
              <meshStandardMaterial color="#f8fafc" emissive={accentColor} emissiveIntensity={0.25} />
            </RoundedBox>
          </group>
        )}

        {(pose === 'skills' || pose === 'achievements') && (
          <group ref={propGroupRef}>
            {[0, 1, 2].map((i) => {
              const angle = (i * Math.PI * 2) / 3;
              return (
                <mesh
                  key={i}
                  position={[Math.cos(angle) * 0.95, 0.45 + (i % 2) * 0.2, Math.sin(angle) * 0.95]}
                >
                  <icosahedronGeometry args={[0.09, 0]} />
                  <meshStandardMaterial
                    color={i % 2 === 0 ? accentColor : secondaryColor}
                    emissive={i % 2 === 0 ? accentColor : secondaryColor}
                    emissiveIntensity={1}
                  />
                </mesh>
              );
            })}
          </group>
        )}
      </group>
    </Float>
  );
}
