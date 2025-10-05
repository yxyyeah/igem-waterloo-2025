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
import { formatList, gap, list, makeListObject } from "./tools";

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
  dateRange: string;
  imageSvg: React.ReactNode;
  items: Item[];
  onBack: () => void;
}

function EcoliSubPage({ title, dateRange, imageSvg, items, onBack }: EcoliSubPageProps) {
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
            <div className="text-[#8F958F] text-lg md:text-xl lg:text-2xl mt-2">
              {dateRange}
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
          {gap("5px")}
          <strong>Researchers: </strong>
          {researchers}
          {gap("5px")}
          <strong>Objective: </strong>
          {objective}
          {gap("5px")}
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
        {gap()}
        <h5>Experimental steps:</h5>
        {experimentalSteps}
        {outcomes && <p>Outcomes: {outcomes}</p>}
      </>
    );
  }
  

  
const phagePrepContent1 = (
  <>
  {notebookEntry({
      researchers: "Mahnoor Butt",
      objective: "The objective is phage propagation and preparation. Whitelisted E.coli phages were donated to the team from the Maxwell Lab in Toronto. Propagation was done to increase concentration, as well as genomic extractions and digestions to ensure the correct phages were obtained. ",
      protocol: "https://cpt.tamu.edu/wordpress/wp-content/uploads/2018/09/Phage-DNA-Extraction-by-PhenolChloroform-Protocol.pdf",
      protocolNotes: "Steps 2&3 of this protocol were used with slight modifications.",
      experimentalSteps: (
        <>
          <p>Setup λpir O/N to propagate the new phages that Landon gave today. 100uL of the following <em>E. coli</em> (DH5α λpir) phages were aliquoted:</p>
          {gap("10px")}
          {list([
            "T2, T4, T7, P1 (2 versions of it), ΦX174, λ"
          ])}
          {gap("10px")}
          <p>To then propagate, in 7 separate tubes:</p>
          {gap("10px")}
          {list([
            "5mL of LB",
            "200uL of λpir O/N", 
            "5uL of the 100uL phage stock"
          ])}
          {gap("10px")}
          <p>For a control, in another tube 5mL of LB and 200uL of the λpir O/N were added. This control will help in determining if the propagation was successful and that there's no phage contamination (i.e. pipette errors), once the phage spotting assay is conducted tomorrow.</p>
          {gap("10px")}
          <p>Labelled the tubes with the phage that it consists of, and the control. Put it in the 37°C shaker.</p>
          {gap("20px")}
          <p>Yesterday various <em>E. coli</em> + Phage O/N's were setup of…</p>
          {gap("10px")}
          {list([
            "T2, T4, T7, P1 (2 versions of it), ΦX174, λ"
          ])}
          {gap("10px")}
          <p>The cultures looked darker and there were some wispy string of cells/dead cells at the bottom of the tube.</p>
          {gap("10px")}
          <p>To remove any remaining bacterial contamination, transferred the 5mL culture into 5mL Eppendorf tubes, for each of the 8 tubes. Cells were pelleted by centrifuging them at max RCF for 3mins. After the centrifugation, the supernatant was filter sterilized of the spun down <em>E. coli</em> + Phage, through a 5mL syringe and 25mm PES filter.</p>
          {gap("10px")}
          <p>In a 96-well plate, prepared 1:10 serial dilutions of the phages.</p>
          {gap("20px")}
          <div className="flex flex-col items-center gap-4">
            <div className="flex flex-col items-center">
              <img
                src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/phageprep1.webp"
                alt="Photo 1"
                className="w-64 h-auto rounded-lg shadow-md"
              />
              <p className="text-sm text-gray-600 mt-2 text-center">In row A is 100uL of the concentrated phage stock, and the rows following are serial 1:10 dilutions, 90uL LB and 10uL of the well before it.</p>
            </div>
            <div className="flex flex-col items-center">
              <img
                src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/phageprep2.webp"
                alt="Photo 2"
                className="w-64 h-auto rounded-lg shadow-md"
              />
              <p className="text-sm text-gray-600 mt-2 text-center">The 1.5mL is the original phage stock from Landon. The big 5mL Eppendorf tubes are my propagated phages.</p>
            </div>
          </div>
          {gap("20px")}
          <p><strong>DH5α λpir - Double overlay + Phage spotting assay</strong></p>
          {gap("10px")}
          <p>Conducted the double overlay technique for 2 plates…</p>
          {gap("10px")}
          {list([
            "Poured 3mL LB + 150uL O/N in a red capped tube (kept at 55°C) onto a LB thick plate, swirled plate around to form a lawn",
            "let the lawns dry for ~5mins",
            "Phage spotting assay:",
            "Spotted 2uL of the 8 propagated phages (diluted in 96-well plates)",
            "Put in 37°C incubator"
          ])}
          </>
        ),
    })}
  </>
  );

  const phagePrepContent2 = (
    <>
      {notebookEntry({
        researchers: "Mahnoor Butt",
        objective: "Genome extractions of 7 E. coli phages.",
        protocol: "https://cpt.tamu.edu/wordpress/wp-content/uploads/2018/09/Phage-DNA-Extraction-by-PhenolChloroform-Protocol.pdf",
        protocolNotes: "Steps 2&3 of this protocol were used with slight modifications.",
        experimentalSteps: (
          <>
            {list([
              "Titred phages: T2, T4, T7, P1, λvir, ΦX174"
            ])}
            <div className="flex flex-col items-center">
              <img
                src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/phageprep3.webp"
                alt="Photo 1"
                className="w-64 h-auto rounded-lg shadow-md"
              />
            </div>
            {formatList([
              makeListObject("Followed STEP 2-3 from protocol above", [
                makeListObject("Tripled the volumes, to ensure there's enough sample volume for possible sequencing and digestions"),
                makeListObject("Eluted final volume to 20uL with dH2O + nanodropped samples")
              ]),
              makeListObject("Ran a 1% agarose gel (Load L→R), loaded 2uL of samples:", [
                makeListObject("1Kb DNA Ladder"),
                makeListObject("λvir"),
                makeListObject("P1"),
                makeListObject("ΦX174"),
                makeListObject("T2"),
                makeListObject("T4"),
                makeListObject("T7")
              ])
            ])}
            <p>
            λvir and ΦX174 seem to have a very low concentration, due to its faint band. The highly concentrated portions at the bottom, seem to look like DNAse contamination or even degradation. Landon suggested to leave the samples @ RT overnight, possibly all of the plasmid didn't resuspend (?) or dH2O might've been contaminated.
            </p>
            {list([
              "The bright banded genomes: P1, T2, T4, & T7 → only use 4uL for the digestion",
              "The faint banded genomes: λvir, ΦX174 → use 8uL for the digestion"
            ])}
            <div className="flex flex-col items-center">
              <img
                src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/phageprep4.webp"
                alt="Photo 2"
                className="w-64 h-auto rounded-lg shadow-md"
              />
            </div>
            <p><strong>Phage Genome Digestions</strong></p>
            {gap("10px")}
            {list([
              "Inserted genome FASTA sequences into SnapGene to simulate 1% agarose (1 Kb DNA Ladder - Froggabio) gel RE digestions:"
            ])}
            {gap("10px")}
            <p>
            T4 & T2 have methylated sites; meaning that GC-rich enzymes will not cut properly. So Landon suggested to look into Amy's genome extractions/enzymes to find AT-rich enzymes…
            </p>
            <div className="flex flex-col items-center">
              <iframe
                src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/phageprep5.pdf"
                className="w-full h-96 rounded-lg shadow-md border-0"
                title="Phage Preparation PDF"
              />
            </div>
          </>
        )
      })}
    </>
    );

     const phagePrepContent3 = (
       <>
         {notebookEntry({
           researchers: "Mahnoor Butt",
           objective: "Continuation from previous day to verify with genome digestions.",
           protocol: "https://cpt.tamu.edu/wordpress/wp-content/uploads/2018/09/Phage-DNA-Extraction-by-PhenolChloroform-Protocol.pdf",
           protocolNotes: "Steps 2&3 of this protocol were used with slight modifications.",
           experimentalSteps: (
             <>
               <p>From yesterday, chose different RE sites to cut the extracted genomes with to observe different banding patterns, which essentially would prove if the phages are correct</p>
               {gap("10px")}
               <p>Setup RE digestions in 1.5mL microfuge tubes:</p>
               {gap("10px")}
               <div className="overflow-x-auto">
                 <table className="min-w-full border border-gray-300 rounded-lg">
                   <thead className="bg-gray-50">
                     <tr>
                       <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Phage</th>
                       <th className="border border-gray-300 px-4 py-2 text-left font-semibold">RE to cut with</th>
                       <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Phage vol. to add (uL)</th>
                       <th className="border border-gray-300 px-4 py-2 text-left font-semibold">RE vol. (uL)</th>
                       <th className="border border-gray-300 px-4 py-2 text-left font-semibold">rCutSmart (uL)</th>
                     </tr>
                   </thead>
                   <tbody>
                     <tr>
                       <td className="border border-gray-300 px-4 py-2">λvir</td>
                       <td className="border border-gray-300 px-4 py-2">EcoRI</td>
                       <td className="border border-gray-300 px-4 py-2">8</td>
                       <td className="border border-gray-300 px-4 py-2">1</td>
                       <td className="border border-gray-300 px-4 py-2">1</td>
                     </tr>
                     <tr>
                       <td className="border border-gray-300 px-4 py-2">P1</td>
                       <td className="border border-gray-300 px-4 py-2">SphI</td>
                       <td className="border border-gray-300 px-4 py-2">4</td>
                       <td className="border border-gray-300 px-4 py-2">1</td>
                       <td className="border border-gray-300 px-4 py-2">1</td>
                     </tr>
                     <tr>
                       <td className="border border-gray-300 px-4 py-2">ΦX174</td>
                       <td className="border border-gray-300 px-4 py-2">BsmI</td>
                       <td className="border border-gray-300 px-4 py-2">8</td>
                       <td className="border border-gray-300 px-4 py-2">1</td>
                       <td className="border border-gray-300 px-4 py-2">1</td>
                     </tr>
                     <tr>
                       <td className="border border-gray-300 px-4 py-2">T2</td>
                       <td className="border border-gray-300 px-4 py-2">SspI</td>
                       <td className="border border-gray-300 px-4 py-2">4</td>
                       <td className="border border-gray-300 px-4 py-2">1</td>
                       <td className="border border-gray-300 px-4 py-2">1</td>
                     </tr>
                     <tr>
                       <td className="border border-gray-300 px-4 py-2">T4</td>
                       <td className="border border-gray-300 px-4 py-2">PacI</td>
                       <td className="border border-gray-300 px-4 py-2">4</td>
                       <td className="border border-gray-300 px-4 py-2">1</td>
                       <td className="border border-gray-300 px-4 py-2">1</td>
                     </tr>
                     <tr>
                       <td className="border border-gray-300 px-4 py-2">T7</td>
                       <td className="border border-gray-300 px-4 py-2">BsmI</td>
                       <td className="border border-gray-300 px-4 py-2">4</td>
                       <td className="border border-gray-300 px-4 py-2">1</td>
                       <td className="border border-gray-300 px-4 py-2">1</td>
                     </tr>
                   </tbody>
                 </table>
               </div>
               {gap("10px")}
               <p>Ran a 1% agarose gel @ 30V (load L→R): loaded 2uL</p>
               {list([
                 "1Kb DNA Ladder",
                 "λvir",
                 "ΦX174",
                 "1Kb DNA Ladder",
                 "T7",
                 "T4",
                 "T2",
                 "P1"
               ])}
               {gap("10px")}
               <p>A comparison between the digests and the simulated gel:</p>
               <div className="flex flex-col items-center gap-4">
                 <div className="flex flex-col items-center">
                   <img
                     src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/phageprep6.webp"
                     alt="Photo 1"
                     className="w-64 h-auto rounded-lg shadow-md"
                   />
                 </div>
                 <div className="flex flex-col items-center">
                   <img
                     src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/phageprep7.webp"
                     alt="Photo 2"
                     className="w-64 h-auto rounded-lg shadow-md"
                   />
                   <p className="text-sm text-gray-600 mt-2 text-center">Lanes 1: λvir, 2: P1, 3: ΦX174, 4: T2, 5: T4, 6: T7</p>
                 </div>
               </div>
               {gap("10px")}
               <p>Cut the gel to look at λvir and ΦX174 more closely:</p>
               <div className="flex flex-col items-center gap-4">
                 <div className="flex flex-col items-center">
                   <img
                     src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/phageprep8.webp"
                     alt="Photo 3"
                     className="w-64 h-auto rounded-lg shadow-md"
                   />
                   <p className="text-sm text-gray-600 mt-2 text-center">Cut 3rd lane of the gel</p>
                 </div>
                 <div className="flex flex-col items-center">
                   <img
                     src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/phageprep9.webp"
                     alt="Photo 4"
                     className="w-64 h-auto rounded-lg shadow-md"
                   />
                   <p className="text-sm text-gray-600 mt-2 text-center">Cut the bottom bright part, to increase the brightness of the image</p>
                 </div>
               </div>
               {gap("10px")}
               <p>Conclusions: T7, T4, T2, and P1 are successful in their digestions, and the banding pattern is observed.</p>
               {gap("10px")}
               <p>Retrying ΦX174 and λvir was still unsuccessful, even after trying new reagents. Supervisor confirmed that the morphology for λvir from the phage spotting is fine, so that phage is fine to take. ΦX174 however would need to be PEG precipitated to increase its concentration then genome extracted to prove that its ΦX174. Will probably sequence after. For now λvir, PI, T2, T4, and T7 can go to the iGEM lab!</p>
             </>
           ),
           outcomes: "Six out of seven tested phages are good to use for the phage cocktail, ΦX174 still has concentration issues. Phages were transported in 6 1.5mL microfuge tubes (for a concentration of 1mL/phage), inside of a 50mL falcon tube, and stored in a bag for safety in the 4C fridge. Future steps are to incorporate the phages into the hydrogel."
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
      dateRange="May 22-27, 2025"
      imageSvg={<PetriDish1 />}
      items={[
        {
          title: "New Phage Stocks",
          date: "May 22-23, 2025",
          content: phagePrepContent1,
        },
        {
          title: "Genome Extractions of 7 E. coli Phages",
          date: "May 26, 2025",
          content: phagePrepContent2,
        },
        {
          title: "Extracted Genome Digestions of 7 E. coli Phages",
          date: "May 27, 2025",
          content: phagePrepContent3,
        },
      ]}
      onBack={() => setPageIndex(0)}
    />,
    <EcoliSubPage
      key="sub2"
      title="Sequencing of Plasmids"
      dateRange="June 24-August 6, 2025"
      imageSvg={<PetriDish2 />}
      items={[
        {
          title: "Sample Item 2",
          date: "9.2",
          content: phagePrepContent1,
        },
        {
          title: "Sample Item 3",
          date: "9.3",
          content: phagePrepContent1,
        },
        {
          title: "Sample Item 4",
          date: "9.3",
          content: phagePrepContent1,
        },
        {
          title: "Sample Item 7",
          date: "9.3",
          content: phagePrepContent1,
        },
      ]}
      onBack={() => setPageIndex(0)}
    />,
    <EcoliSubPage
      key="sub3"
      title="Amplification of Plasmids & Fragments"
      dateRange="June 26-August 16, 2025"
      imageSvg={<PetriDish3 />}
      items={[
        {
          title: "Sample Item 2",
          date: "9.2",
          content: phagePrepContent1,
        },
        {
          title: "Sample Item 3",
          date: "9.3",
          content: phagePrepContent1,
        },
        {
          title: "Sample Item 7",
          date: "9.3",
          content: phagePrepContent1,
        },
      ]}
      onBack={() => setPageIndex(0)}
    />,
    <EcoliSubPage
      key="sub4"
      title="Gibson Assembly & Transformation"
      dateRange="July 16-29, 2025"
      imageSvg={<PetriDish4 />}
      items={[
        {
          title: "Sample Item 2",
          date: "9.2",
          content: phagePrepContent1,
        },
        {
          title: "Sample Item 3",
          date: "9.3",
          content: phagePrepContent1,
        },
        {
          title: "Sample Item 4",
          date: "9.3",
          content: phagePrepContent1,
        },
      ]}
      onBack={() => setPageIndex(0)}
    />,
    <EcoliSubPage
      key="sub5"
      title="Biofilm Growth"
      dateRange="July 2-October 2, 2025"
      imageSvg={<PetriDish5 />}
      items={[
        {
          title: "Sample Item 2",
          date: "9.2",
          content: phagePrepContent1,
        },
        {
          title: "Sample Item 3",
          date: "9.3",
          content: phagePrepContent1,
        },
        {
          title: "Sample Item 4",
          date: "9.3",
          content: phagePrepContent1,
        },
      ]}
      onBack={() => setPageIndex(0)}
    />,
  ];

  return <>{pages[pageIndex]}</>;
}
