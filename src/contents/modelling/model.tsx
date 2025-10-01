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
    id: "overview",
    title: "Overview",
    icon: <></>,
    content: (
      <div>
        Alongside wet lab experimentations, various aspects of the project were
        modelled. This includes modelling the problem space, the designed
        solution, and potential strategies for future optimization and
        iterations.
        <br />
        Starting with the problem space of catheter-associated urinary tract
        infections (CAUTIs), a model was developed to understand the growth rate
        of the bacterial biofilm and influencing environmental factors. This was
        done by analyzing the biological process in three phases: attachment,
        spread, and detachment. Each phase was modelLed differently, with a
        Langmuir adsorption model for conditioning film attachment, an FKPP
        model for biofilm spread, and an ODE model for biofilm detachment.
        <br />
        Then, two models investigated the two main technical components of the
        solution.
        <br />
        The release of bacteriophages from cross-linked gelMA-based hydrogel was
        simulated and the rate of hydrogel degradation was modelled with respect
        to varying concentrations of gelE. This was computed with a PDE approach
        using Python. <br />
        The bacteria-phage interaction was modelled to better understand the
        efficiency of the phages adopting a model using the Monod equation to
        predict the relationship between temperature and Michaelis Constant (Km)
        for <i>E. faecalis</i>.<br />
        Finally, in addition to traditional math-based models, protein modelling
        was done to optimize the design. The optimal synthetic protein, derived
        from collagen-like peptides, was designed for the base of the hydrogel
        system, catered to the specific environmental conditions of the CAUTI
        application.
        <br />
        Integrating all models together with wet lab experimentation, we prove
        our solution is effectively diffusing out of the hydrogel and
        penetrating the biofilm, and are able to maintain confidence in the
        success of our solution for long-term applications and answer questions
        that cannot be explained solely by literature reviews and laboratory
        results.
      </div>
    ),
  },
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
