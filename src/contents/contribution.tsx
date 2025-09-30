import { useEffect } from "react";
import WaterDropGrey from "../assets/waterdrop-grey.svg?react";
import PageTitle from "../components/PageTitle";
import { ScrollableSection } from "../components/ScrollableSection";
import { lenisRef } from "../utils/lenisInstance";
import { useBackgroundColor } from "../context/BackgroundColorContext";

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
    content: <p>Assembly instructions and notes go here...</p>,
  },
];

export function Contribution() {
  const { setColor } = useBackgroundColor();
  useEffect(() => {
    setColor("#112031");
  }, [setColor]);
  lenisRef.current?.lenis?.scrollTo(0, { immediate: true });
  return (
    <div className="text-gray-200">
      <PageTitle title="Contribution" />
      <ScrollableSection sections={sections} />
    </div>
  );
}
