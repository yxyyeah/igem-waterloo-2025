import { useState, ReactNode, useMemo } from "react";
import { lenisRef } from "../utils/lenisInstance";
import WaterDrop from "../assets/waterdrop.svg?react";
import WaterDropGrey from "../assets/waterdrop-grey.svg?react";
import LeftPrimary from "../assets/engineering/left-primary.svg?react";
import RightPrimary from "../assets/engineering/right-primary.svg?react";
import LeftSecondary from "../assets/engineering/left-secondary.svg?react";
import RightSecondary from "../assets/engineering/right-secondary.svg?react";
import WaterDropDesign from "../assets/engineering/waterdrop-design.svg?react";
import WaterDropBuild from "../assets/engineering/waterdrop-build.svg?react";
import WaterDropTest from "../assets/engineering/waterdrop-test.svg?react";

type Atomic = {
  title: string;
  Design: ReactNode;
  Build: ReactNode;
  Test: ReactNode;
  Learn: ReactNode;
};

type AtomicGroup = { [key: string]: Atomic[] };

type Props = {
  data: AtomicGroup[];
};

const phases = ["Design", "Build", "Test", "Learn"] as const;

function AtomicNavigator({ data }: Props) {
  // Flatten data for global navigation
  const flatAtomics = useMemo(() => {
    return data.flatMap((group) => {
      const [groupName, atomics] = Object.entries(group)[0];
      return atomics.map((atomic, idx) => ({
        groupName,
        iteration: idx + 1,
        atomic,
      }));
    });
  }, [data]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);

  const current = flatAtomics[currentIndex];
  const currentPhase = phases[currentPhaseIndex];

  const handlePrevAtomic = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + flatAtomics.length) % flatAtomics.length,
    );
    setCurrentPhaseIndex(0);
  };

  const handleNextAtomic = () => {
    setCurrentIndex((prev) => (prev + 1) % flatAtomics.length);
    setCurrentPhaseIndex(0);
  };

  const handlePrevPhase = () => {
    setCurrentPhaseIndex((prev) => (prev - 1 + phases.length) % phases.length);
  };

  const handleNextPhase = () => {
    setCurrentPhaseIndex((prev) => (prev + 1) % phases.length);
  };

  return (
    <div className="flex flex-col items-center space-y-8 pt-[3%]">
      {/* Top droplets grouped by AtomicGroup */}
      <div className="flex flex-wrap justify-center gap-12">
        {data.map((group) => {
          const [groupName, atomics] = Object.entries(group)[0];
          return (
            <div
              key={groupName}
              className="flex flex-col items-center space-y-2"
            >
              {/* Droplets in this group */}
              <div className="flex space-x-3">
                {atomics.map((_atomic, i) => {
                  // Figure out index in the flattened list
                  const flatIndex = flatAtomics.findIndex(
                    (f) => f.groupName === groupName && f.iteration === i + 1,
                  );
                  const isCurrent = flatIndex === currentIndex;

                  return (
                    <div
                      key={`${groupName}-${i}`}
                      className="cursor-pointer transition-all duration-200 hover:scale-110 hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.7)]"
                      onClick={() => {
                        setCurrentIndex(flatIndex);
                        setCurrentPhaseIndex(0);
                      }}
                    >
                      {isCurrent ? (
                        <WaterDrop className="w-8 h-8" />
                      ) : (
                        <WaterDropGrey className="w-8 h-8" />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Group name */}
              <div className="text-sm md:text-lg font-semibold text-gray-600">
                {groupName}
              </div>
            </div>
          );
        })}
      </div>

      {/* Primary navigation */}
      <div className="flex items-center justify-between w-full px-[5%]">
        <div onClick={handlePrevAtomic}>
          <LeftPrimary className="w-16 h-auto cursor-pointer text-[#5B859E] hover:scale-110 hover:text-[#34629A] active:text-[#1A3A5A] transition-all duration-200" />
        </div>
        <div>
          <div className="text-center text-2xl pt-[2%] font-bold">
            Iteration #{current.iteration}: {current.atomic.title}
          </div>
        </div>
        <div onClick={handleNextAtomic}>
          <RightPrimary className="w-16 h-auto cursor-pointer text-[#5B859E] hover:scale-110 hover:text-[#34629A] active:text-[#1A3A5A] transition-all duration-200" />
        </div>
      </div>

      {/* Atomic detail */}
      <div className="flex flex-row w-full px-[5%] py-[1%]">
        {/* Left side: secondary navigation */}
        <div className="basis-3/9 place-self-center relative px-[10%]">
          <LeftSecondary
            onClick={handlePrevPhase}
            className="absolute left-[20%] top-[30%] w-[8%] h-auto cursor-pointer text-[#34629A] hover:scale-130 hover:text-[#4887D3] active:text-[#1A3A5A] transition-all duration-200"
          />
          <RightSecondary
            onClick={handleNextPhase}
            className="absolute right-[20%] top-[30%] w-[8%] h-auto cursor-pointer text-[#34629A] hover:scale-130 hover:text-[#4887D3] active:text-[#1A3A5A] transition-all duration-200"
          />
          <div className="absolute left-1/2 -top-[20%] flex flex-col items-center justify-center -translate-x-1/2 text-sm md:text-xl lg:text-2xl text-[#5B859E] font-bold">
            {currentPhase}
          </div>
          {/* Switch SVG based on phase */}
          <>
            {currentPhase === "Design" && <WaterDropDesign />}
            {currentPhase === "Build" && <WaterDropBuild />}
            {currentPhase === "Test" && <WaterDropTest />}
            {currentPhase === "Learn" && <WaterDrop />}
          </>
        </div>

        {/* Right side: render phase content */}
        <div
          className="basis-6/9 h-56 border p-6 rounded-lg overflow-auto my-scroll"
          onWheel={(e) => e.stopPropagation()}
        >
          <style>
            {`
              .my-scroll::-webkit-scrollbar {
                width: 10px; /* slightly wider for padding effect */
              }
              .my-scroll::-webkit-scrollbar-track {
                background: transparent;
                margin: 4px 0; /* top & bottom padding */
              }
              .my-scroll::-webkit-scrollbar-thumb {
                background-color: #5B859E;
                border-radius: 6px;
                border: 2px solid transparent; /* padding around thumb */
                background-clip: content-box;  /* makes the padding visible */
              }
            `}
          </style>
          {current.atomic[currentPhase]}
        </div>
      </div>
    </div>
  );
}

export function Engineering() {
  const sampleData = [
    {
      Modelling: [
        {
          title: "Diffusion Simulation",
          Design: (
            <p>
              Designed initial equations for diffusion model.Designed initial
              equations for diffusion model.Designed initial equations for
              diffusion model.Designed initial equations for diffusion
              model.Designed initial equations for diffusion model.Designed
              initial equations for diffusion model.Designed initial equations
              for diffusion model.Designed initial equations for diffusion
              model.Designed initial equations for diffusion model.Designed
              initial equations for diffusion model.Designed initial equations
              for diffusion model.Designed initial equatuations for diffusion
              model.Designed initial equations for diffusion model.Designed
              initial equations for diffusion model.Designed initial equations
              for diffusion model.Designed initial equations for diffusion
              model.Designed initial equations for diffusion model.Designed
              initial equations for diffusion model.Designed initial equations
              for diffusion model.Designed initial equations for diffusion
              model.Designed initial equations for diffusion model.Designed
              initial equations for diffusion model.
            </p>
          ),
          Build: <p>Implemented Python script using NumPy.</p>,
          Test: <p>Validated results with lab data.</p>,
          Learn: <p>Identified model drift under high variance.</p>,
        },
        {
          title: "Agent-Based Simulation",
          Design: <p>Planned agent behaviors and rules.</p>,
          Build: <p>Coded simulation in NetLogo.</p>,
          Test: <p>Ran small-scale scenarios.</p>,
          Learn: <p>Discovered bottlenecks in agent interaction.</p>,
        },
      ],
    } as AtomicGroup,
    {
      "Molecular Testing": [
        {
          title: "PCR Verification",
          Design: <p>Chose primers for amplification.</p>,
          Build: <p>Ran PCR protocol in lab.</p>,
          Test: <p>Analyzed gel electrophoresis results.</p>,
          Learn: <p>Primer mismatch detected; redesign required.</p>,
        },
        {
          title: "PCR Verification",
          Design: <p>Chose primers for amplification.</p>,
          Build: <p>Ran PCR protocol in lab.</p>,
          Test: <p>Analyzed gel electrophoresis results.</p>,
          Learn: <p>Primer mismatch detected; redesign required.</p>,
        },
        {
          title: "PCR Verification",
          Design: <p>Chose primers for amplification.</p>,
          Build: <p>Ran PCR protocol in lab.</p>,
          Test: <p>Analyzed gel electrophoresis results.</p>,
          Learn: <p>Primer mismatch detected; redesign required.</p>,
        },
        {
          title: "PCR Verification",
          Design: <p>Chose primers for amplification.</p>,
          Build: <p>Ran PCR protocol in lab.</p>,
          Test: <p>Analyzed gel electrophoresis results.</p>,
          Learn: <p>Primer mismatch detected; redesign required.</p>,
        },
      ],
    } as AtomicGroup,
    {
      "Hydrogel Building": [
        {
          title: "PCR Verification",
          Design: <p>Chose primers for amplification.</p>,
          Build: <p>Ran PCR protocol in lab.</p>,
          Test: <p>Analyzed gel electrophoresis results.</p>,
          Learn: <p>Primer mismatch detected; redesign required.</p>,
        },
        {
          title: "PCR Verification",
          Design: <p>Chose primers for amplification.</p>,
          Build: <p>Ran PCR protocol in lab.</p>,
          Test: <p>Analyzed gel electrophoresis results.</p>,
          Learn: <p>Primer mismatch detected; redesign required.</p>,
        },
        {
          title: "PCR Verification",
          Design: <p>Chose primers for amplification.</p>,
          Build: <p>Ran PCR protocol in lab.</p>,
          Test: <p>Analyzed gel electrophoresis results.</p>,
          Learn: <p>Primer mismatch detected; redesign required.</p>,
        },
        {
          title: "PCR Verification",
          Design: <p>Chose primers for amplification.</p>,
          Build: <p>Ran PCR protocol in lab.</p>,
          Test: <p>Analyzed gel electrophoresis results.</p>,
          Learn: <p>Primer mismatch detected; redesign required.</p>,
        },
      ],
    } as AtomicGroup,
    {
      "Biofilm Production": [
        {
          title: "PCR Verification",
          Design: <p>Chose primers for amplification.</p>,
          Build: <p>Ran PCR protocol in lab.</p>,
          Test: <p>Analyzed gel electrophoresis results.</p>,
          Learn: <p>Primer mismatch detected; redesign required.</p>,
        },
        {
          title: "PCR Verification",
          Design: <p>Chose primers for amplification.</p>,
          Build: <p>Ran PCR protocol in lab.</p>,
          Test: <p>Analyzed gel electrophoresis results.</p>,
          Learn: <p>Primer mismatch detected; redesign required.</p>,
        },
        {
          title: "PCR Verification",
          Design: <p>Chose primers for amplification.</p>,
          Build: <p>Ran PCR protocol in lab.</p>,
          Test: <p>Analyzed gel electrophoresis results.</p>,
          Learn: <p>Primer mismatch detected; redesign required.</p>,
        },
      ],
    } as AtomicGroup,
    {
      "Human Practices": [
        {
          title: "Diffusion Simulation",
          Design: (
            <p>
              Designed initial equations for diffusion model.Designed initial
              equations for diffusion model.Designed initial equations for
              diffusion model.Designed initial equations for diffusion
              model.Designed initial equations for diffusion model.Designed
              initial equations for diffusion model.Designed initial equations
              for diffusion model.Designed initial equations for diffusion
              model.Designed initial equations for diffusion model.Designed
              initial equations for diffusion model.Designed initial equations
              for diffusion model.Designed initial equatuations for diffusion
              model.Designed initial equations for diffusion model.Designed
              initial equations for diffusion model.Designed initial equations
              for diffusion model.Designed initial equations for diffusion
              model.Designed initial equations for diffusion model.Designed
              initial equations for diffusion model.Designed initial equations
              for diffusion model.Designed initial equations for diffusion
              model.Designed initial equations for diffusion model.Designed
              initial equations for diffusion model.
            </p>
          ),
          Build: <p>Implemented Python script using NumPy.</p>,
          Test: <p>Validated results with lab data.</p>,
          Learn: <p>Identified model drift under high variance.</p>,
        },
        {
          title: "Agent-Based Simulation",
          Design: <p>Planned agent behaviors and rules.</p>,
          Build: <p>Coded simulation in NetLogo.</p>,
          Test: <p>Ran small-scale scenarios.</p>,
          Learn: <p>Discovered bottlenecks in agent interaction.</p>,
        },
      ],
    } as AtomicGroup,
  ];

  lenisRef.current?.lenis?.scrollTo(0, { immediate: true });

  return (
    <div className="text-white">
      <div className="relative flex flex-col items-center justify-center">
        <div className="flex items-center justify-center text-sm md:text-2xl lg:text-4xl font-bold gap-4">
          <WaterDrop className="w-15 h-15" />
          <span>Engineering</span>
        </div>
      </div>
      <AtomicNavigator data={sampleData} />
    </div>
  );
}
