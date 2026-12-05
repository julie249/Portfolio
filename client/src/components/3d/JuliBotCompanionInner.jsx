import { Canvas } from '@react-three/fiber';
import { JuliBotModel } from './JuliBotModel';

export default function JuliBotCompanionInner({
  pose,
  accentColor,
  secondaryColor,
  dancing,
  spinTrigger,
  lookTarget,
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.25, 3.1], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[2, 4, 3]} intensity={1.4} />
      <pointLight position={[-2, 1, 2]} intensity={1.2} color={accentColor} />
      <JuliBotModel
        pose={pose}
        accentColor={accentColor}
        secondaryColor={secondaryColor}
        dancing={dancing}
        spinTrigger={spinTrigger}
        lookTarget={lookTarget}
        scale={0.82}
      />
    </Canvas>
  );
}
