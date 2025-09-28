import { Canvas } from "@react-three/fiber";
import { MarsRover } from "../components/MarsRover";
import {
  AccumulativeShadows,
  RandomizedLight,
  Environment,
  CameraControls,
} from "@react-three/drei";

export function Playground() {
  return (
    <>
      <div
        className="bg-white/20 rounded-xl shadow-lg p-6"
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
        style={{ height: "100vh" }}
      >
        <Canvas shadows camera={{ position: [5, 0, 5], fov: 35 }}>
          <ambientLight intensity={Math.PI} />
          <MarsRover />
          <AccumulativeShadows
            position={[0, -0.5, 0]}
            temporal
            frames={100}
            alphaTest={0.75}
            opacity={0.9}
          >
            <RandomizedLight radius={6} position={[5, 5, -10]} bias={0.001} />
          </AccumulativeShadows>
          <CameraControls />
          <Environment preset="city" />
        </Canvas>
      </div>
    </>
  );
}
