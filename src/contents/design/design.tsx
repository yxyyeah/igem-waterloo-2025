import { useEffect } from "react";
import PageTitle from "../../components/PageTitle";
import { ScrollableSection } from "../../components/ScrollableSection";
import { lenisRef } from "../../utils/lenisInstance";
import { useBackgroundColor } from "../../context/BackgroundColorContext";
import { a, b, c, d, e } from "./designWiki";

const sections = [
  {
    id: "reactor-prep",
    title: "Our Novel Solution",
    icon: <></>,
    content: a,
  },
  {
    id: "assemb",
    title: "Part 1: Gelatinase Production",
    icon: <></>,
    content: b,
  },
  {
    id: "as",
    title: "Part 2: The Structure of GelMA",
    icon: <></>,
    content: c,
  },
  {
    id: "asse",
    title: "Part 3: Releasing the Phages",
    icon: <></>,
    content: d,
  },
];

export function Design() {
  const { setColor } = useBackgroundColor();
  useEffect(() => {
    setColor("#F0F0F0");
  }, [setColor]);
  lenisRef.current?.lenis?.scrollTo(0, { immediate: true });
  return (
    <div className="text-[#24567E]">
      <PageTitle title="Design" />
      <ScrollableSection sections={sections} />
      {e}
    </div>
  );
}
