import { useNavigate } from "react-router-dom";
import WaterDropGrey from "../../assets/waterdrop-grey.svg?react";
import WaterDrop from "../../assets/waterdrop.svg?react";
import { ScrollableSection } from "../../components/ScrollableSection";
import { lenisRef } from "../../utils/lenisInstance";

const sections = [
  {
    id: "reactor-prep",
    title: "Drip Flow Reactor Preparation",
    icon: <WaterDropGrey className="w-6 h-6" />,
    content: (
      <p>This is where you describe the steps for preparing the reactor...</p>
    ),
  },
  {
    id: "assemb",
    title: "Reactor Building",
    icon: <WaterDropGrey className="w-6 h-6" />,
    content: <p>Assembly instructions and notes go here...</p>,
  },
  {
    id: "assembly",
    title: "Reactor Building & Assembly",
    icon: <WaterDropGrey className="w-6 h-6" />,
    content: (
      <p>
        Assembly instructions and notes go here...Assembly instructions and
        notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...Assembly instructions and notes go here...Assembly
        instructions and notes go here...Assembly instructions and notes go
        here...Assembly instructions and notes go here...Assembly instructions
        and notes go here...
      </p>
    ),
  },
];

export function Hydrogel() {
  const navigate = useNavigate();
  lenisRef.current?.lenis?.scrollTo(0, { immediate: true });
  return (
    <>
      <div className="relative flex flex-col items-center justify-center">
        <button
          onClick={() => navigate("/lab-notebook")}
          className="absolute top-4 left-4 text-xs px-3 py-1 rounded bg-gray-700 text-white hover:bg-gray-600 opacity-50"
          aria-label="Back to Lab Notebook"
        >
          &lt; Back
        </button>
        <div className="flex items-center justify-center text-sm md:text-2xl lg:text-4xl font-bold gap-4">
          <WaterDrop className="w-15 h-15" />
          <span>Hydrogel Construction</span>
        </div>
      </div>
      <ScrollableSection sections={sections} />
    </>
  );
}
