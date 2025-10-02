import WaterDrop from "../../assets/waterdrop.svg?react";
import EcoliPetriDish from "../../assets/ecoli-petri-dish-whole.svg?react";
import "./ecoli.css";
import { MultiTabViewer } from "../../components/MultiTabViewer";
import PetriDish1 from "../../assets/ecoli_subpage/1.svg?react";
import PetriDish2 from "../../assets/ecoli_subpage/2.svg?react";
import PetriDish3 from "../../assets/ecoli_subpage/3.svg?react";
import PetriDish4 from "../../assets/ecoli_subpage/4.svg?react";
import PetriDish5 from "../../assets/ecoli_subpage/5.svg?react";
import { useEffect, useState } from "react";
import BackButton from "../../components/BackButton";
import { lenisRef } from "../../utils/lenisInstance";
import { useBackgroundColor } from "../../context/BackgroundColorContext";

function EcoliHome({ onSelectPage }: { onSelectPage: (idx: number) => void }) {
  return (
    <div className="text-[#E5E7EB]">
      <BackButton path="/lab-notebook" />
      <div className="relative flex flex-col items-center justify-center">
        <div className="flex items-center justify-center text-sm md:text-2xl lg:text-4xl font-bold gap-4">
          <WaterDrop className="w-15 h-15" />
          <span>E. coli Transformation & Cultivation</span>
        </div>
      </div>
      <div className="flex justify-center p-[10%] pt-[6%] relative">
        <EcoliPetriDish /> {/* Invisible clickable regions */}
        <div
          className="absolute top-[6.5%] left-[14.5%] w-[20%] h-[15%] opacity-50 cursor-pointer rounded-lg shadow-[0_0_20px_10px_rgba(59,130,246,0.6)] hover:shadow-[0_0_25px_15px_rgba(59,130,246,0.8)] active:shadow-[0_0_25px_15px_rgba(59,130,246,0.8)] transition-all duration-300"
          onClick={() => onSelectPage(1)}
        />
        <div
          className="absolute top-[10.5%] left-[66.5%] w-[20%] h-[15%] opacity-50 cursor-pointer rounded-lg shadow-[0_0_20px_10px_rgba(59,130,246,0.6)] hover:shadow-[0_0_25px_15px_rgba(59,130,246,0.8)] active:shadow-[0_0_25px_15px_rgba(59,130,246,0.8)] transition-all duration-300"
          onClick={() => onSelectPage(2)}
        />
        <div
          className="absolute top-[61.5%] left-[70.5%] w-[20%] h-[15%] opacity-50 cursor-pointer rounded-lg shadow-[0_0_20px_10px_rgba(59,130,246,0.6)] hover:shadow-[0_0_25px_15px_rgba(59,130,246,0.8)] active:shadow-[0_0_25px_15px_rgba(59,130,246,0.8)] transition-all duration-300"
          onClick={() => onSelectPage(3)}
        />
        <div
          className="absolute top-[69%] left-[13.5%] w-[20%] h-[15%] opacity-50 cursor-pointer rounded-lg shadow-[0_0_20px_10px_rgba(59,130,246,0.6)] hover:shadow-[0_0_25px_15px_rgba(59,130,246,0.8)] active:shadow-[0_0_25px_15px_rgba(59,130,246,0.8)] transition-all duration-300"
          onClick={() => onSelectPage(4)}
        />
        <div
          className="absolute top-[39.5%] left-[14%] w-[20%] h-[15%] opacity-50 cursor-pointer rounded-lg shadow-[0_0_20px_10px_rgba(59,130,246,0.6)] hover:shadow-[0_0_25px_15px_rgba(59,130,246,0.8)] active:shadow-[0_0_25px_15px_rgba(59,130,246,0.8)] transition-all duration-300"
          onClick={() => onSelectPage(5)}
        />
      </div>
    </div>
  );
}

interface Item {
  title: string;
  date: string;
  content: JSX.Element;
  // add more fields if needed
}


interface EcoliSubPageProps {
  title: string;
  imageSvg: React.ReactNode;
  items: Item[];
  onBack: () => void;
}

function EcoliSubPage({ title, imageSvg, items, onBack }: EcoliSubPageProps) {
  lenisRef.current?.lenis?.scrollTo(0, { immediate: true });
  return (
    <div>
      <BackButton onBack={onBack} />
      <div className="relative p-[5%]">
        <div className="flex flex-row">
          <div className="basis-7/9 place-self-center justify-center text-center">
            <div className="text-[#8F958F] text-2xl md:text-4xl lg:text-6xl font-bold underline underline-offset-[30%] leading-[130%]">
              {title}
            </div>
          </div>
          <div className="basis-2/9 place-self-center">{imageSvg}</div>
        </div>

        <MultiTabViewer tabs={items} />
      </div>
    </div>
  );
}

export function Ecoli() {
  const [pageIndex, setPageIndex] = useState(0);
  lenisRef.current?.lenis?.scrollTo(0, { immediate: true });
  const { setColor } = useBackgroundColor();
  useEffect(() => {
    setColor("#112031");
  }, [setColor]);

  interface NotebookEntryProps {
    researchers: string;
    objective: string;
    protocol?: string;
    protocolNotes?: string;
    experimentalSteps: JSX.Element | string;
    outcomes?: string;
  }
  
  function notebookEntry({
    researchers,
    objective,
    protocol,
    protocolNotes,
    experimentalSteps,
    outcomes,
  }: NotebookEntryProps) {
    return (
      <>
        <p>
          <strong>Researchers: </strong>
          {researchers}
          <br />
          <strong>Objective: </strong>
          {objective}
          <br />
          {protocol ? (
            <strong>
              <a
                href={protocol}
                target="_blank"
                style={{ color: "inherit", fontWeight: "bold" }}
              >
                Protocol
              </a>
            </strong>
          ) : (
            <>
              <strong>Protocol: </strong>N/A
            </>
          )}
          {protocolNotes && (
            <>
              <br />
              {protocolNotes}
            </>
          )}
        </p>
        <h5>Experimental steps:</h5>
        {experimentalSteps}
        {outcomes && <p>Outcomes: {outcomes}</p>}
      </>
    );
  }
  
const phagePrepMay22 = (
  <>
  {notebookEntry({
      researchers: "Mahnoor Butt",
      objective: "The objective is phage propagation and preparation. Whitelisted E.coli phages were donated to the team from the Maxwell Lab in Toronto. Propagation was done to increase concentration, as well as genomic extractions and digestions to ensure the correct phages were obtained. ",
      protocol: "https://cpt.tamu.edu/wordpress/wp-content/uploads/2018/09/Phage-DNA-Extraction-by-PhenolChloroform-Protocol.pdf",
      protocolNotes: "Steps 2&3 of this protocol were used with slight modifications.",
      experimentalSteps: "figure out formatting",
    })}
  </>
);


  // 👇 Put all 6 pages in an array
  const pages = [
    // Home page
    <EcoliHome key="home" onSelectPage={(idx: number) => setPageIndex(idx)} />,
    // Subpages
    <EcoliSubPage
      key="sub1"
      title="E. coli Phage Preparation"
      imageSvg={<PetriDish1 />}
      items={[
        {
          title: "New Phage Stocks for iGEM UTI Project",
          date: "May 22, 2025",
          content: phagePrepMay22,
        },
        {
          title: "Sample Item 3",
          date: "9.3",
          content: phagePrepMay22,
        },
        {
          title: "Sample Item 7",
          date: "9.3",
          content: phagePrepMay22,
        },
      ]}
      onBack={() => setPageIndex(0)}
    />,
    <EcoliSubPage
      key="sub2"
      title="Sequencing of Plasmids"
      imageSvg={<PetriDish2 />}
      items={[
        {
          title: "Sample Item 2",
          date: "9.2",
          content: phagePrepMay22,
        },
        {
          title: "Sample Item 3",
          date: "9.3",
          content: phagePrepMay22,
        },
        {
          title: "Sample Item 4",
          date: "9.3",
          content: phagePrepMay22,
        },
        {
          title: "Sample Item 7",
          date: "9.3",
          content: phagePrepMay22,
        },
      ]}
      onBack={() => setPageIndex(0)}
    />,
    <EcoliSubPage
      key="sub3"
      title="Amplification of Plasmids & Fragments"
      imageSvg={<PetriDish3 />}
      items={[
        {
          title: "Sample Item 2",
          date: "9.2",
          content: phagePrepMay22,
        },
        {
          title: "Sample Item 3",
          date: "9.3",
          content: phagePrepMay22,
        },
        {
          title: "Sample Item 7",
          date: "9.3",
          content: phagePrepMay22,
        },
      ]}
      onBack={() => setPageIndex(0)}
    />,
    <EcoliSubPage
      key="sub4"
      title="Gibson Assembly & Transformation"
      imageSvg={<PetriDish4 />}
      items={[
        {
          title: "Sample Item 2",
          date: "9.2",
          content: phagePrepMay22,
        },
        {
          title: "Sample Item 3",
          date: "9.3",
          content: phagePrepMay22,
        },
        {
          title: "Sample Item 4",
          date: "9.3",
          content: phagePrepMay22,
        },
      ]}
      onBack={() => setPageIndex(0)}
    />,
    <EcoliSubPage
      key="sub5"
      title="Biofilm Growth"
      imageSvg={<PetriDish5 />}
      items={[
        {
          title: "Sample Item 2",
          date: "9.2",
          content: phagePrepMay22,
        },
        {
          title: "Sample Item 3",
          date: "9.3",
          content: phagePrepMay22,
        },
        {
          title: "Sample Item 4",
          date: "9.3",
          content: phagePrepMay22,
        },
      ]}
      onBack={() => setPageIndex(0)}
    />,
  ];

  return <>{pages[pageIndex]}</>;
}
