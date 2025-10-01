import { useEffect } from "react";
import PageTitle from "../../components/PageTitle";
import { ScrollableSection } from "../../components/ScrollableSection";
import { lenisRef } from "../../utils/lenisInstance";
import { useBackgroundColor } from "../../context/BackgroundColorContext";
import { a } from "./biofilmWikiWrite";
import { b } from "./hydrogelWiki";
import { c } from "./phageEfficiencyWikiWrite";
import { d } from "./proteinWiki";

const sections = [
  {
    id: "reactor-prep",
    title: "Biofilm Formation",
    icon: <></>,
    content: a,
  },
  {
    id: "assemb",
    title: "Hydrogel Structure",
    icon: <></>,
    content: b,
  },
  {
    id: "assembly",
    title: "Phage Efficiency",
    icon: <></>,
    content: c,
  },
  {
    id: "pro",
    title: "Protein Modelling",
    icon: <></>,
    content: d,
  },
];

export function Model() {
  lenisRef.current?.lenis?.scrollTo(0, { immediate: true });
  const { setColor } = useBackgroundColor();
  useEffect(() => {
    setColor("#112031");
  }, [setColor]);
  return (
    <div className="text-gray-200">
      <PageTitle title="Modelling" />
      <ScrollableSection sections={sections} />
    </div>
  );
}
