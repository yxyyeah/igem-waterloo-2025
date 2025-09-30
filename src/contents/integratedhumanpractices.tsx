import { useEffect } from "react";
import { lenisRef } from "../utils/lenisInstance";
import { useBackgroundColor } from "../context/BackgroundColorContext";
import { ScrollableSection } from "../components/ScrollableSection";
import PageTitle from "../components/PageTitle";
import WaterDrop from "../assets/waterdrop.svg?react";

const sections = [
  {
    id: "reactor-prep",
    title: "Drip Flow Reactor Preparation",
    icon: <WaterDrop className="w-6 h-6" />,
    content: (
      <p>This is where you describe the steps for preparing the reactor...</p>
    ),
  },
  {
    id: "assemb",
    title: "Reactor Building",
    icon: <WaterDrop className="w-6 h-6" />,
    content: <p>Assembly instructions and notes go here...</p>,
  },
  {
    id: "assembly",
    title: "Reactor Building & Assembly",
    icon: <WaterDrop className="w-6 h-6" />,
    content: <p>Assembly instructions and notes go here...</p>,
  },
];

export function IntegratedHumanPractices() {
  const { setColor } = useBackgroundColor();
  useEffect(() => {
    setColor("#f0fdf4");
  }, [setColor]);
  lenisRef.current?.lenis?.scrollTo(0, { immediate: true });

  return (
    <div className="text-gray-800">
      <PageTitle title="Integrated Human Practices" />
      <ScrollableSection sections={sections} />
    </div>
  );
}
