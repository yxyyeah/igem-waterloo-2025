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
      {/* <CounterAnimation max={4354352} durationSeconds={5} intervalMs={10} />
      <div className="bg-primary p-3 rounded w-75 text-wrap">
        <Typewriter
          text={`Clearly Define Your Project: Explain your project's goals, methodology, and expected outcomes in a clear and concise manner.
Show Your Progress: Regularly update your wiki with your team's progress, experiments, and results.
Engage Your Audience: Consider your global audience and use language that is accessible to everyone.
Human Practices & Safety: Thoroughly document your team's human practices activities and safety considerations.
Collaborate & Share: Highlight collaborations with other teams and institutions.
Have Fun and Learn! iGEM is a unique opportunity to learn, grow, and contribute to synthetic biology.`}
          speed={10}
          className="text-light fw-bold"
        />
      </div>

      <div className="w-25 bg-dark p-3 rounded mt-3">
        <InteractiveUrinary />
      </div>

      <FloatingTrail
        icon={<img src={bacteriophage} alt="bacteriophage" />}
        count={60}
        speed={100}
        size={50}
        gap={15}
      /> */}
    </>
  );
}
