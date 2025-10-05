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
    experimentalSteps?: JSX.Element | string;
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
        {experimentalSteps && (
          <>
            {gap()}
            <h5>Experimental steps:</h5>
            {experimentalSteps}
          </>
        )}
        {outcomes && <p>Outcomes: {outcomes}</p>}
      </>
    );
  }
  

// Phage Preparation Content Pages (3 Total)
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

// Sequencing of Plasmids Content Pages (4 Total)

const plasmidSeqContent1 = (
  <>
{notebookEntry({
           researchers: "Rhyan McLean",
           objective: "The goal is to perform Nanopore sequencing of the two plasmids, pATEXP4 and pATEXP2, to confirm the plasmid map is as expected. These plasmids were obtained by Aranksha Thakor and Jasper Che, a student advisor of our project, and previous co-op.  ",
           protocol: "https://www.qiagen.com/pk/resources/download.aspx?id=331740ca-077f-4ddd-9e5a-2083f98eebd5&lang=en",
           protocolNotes: "Also used: https://nanoporetech.com/document/genomic-dna-by-ligation-sqk-lsk114",
         })}
          <strong>
            Plasmid Maps
          </strong>
          <div className="flex flex-row items-center justify-center gap-4">
            <div className="flex flex-col items-center">
              <img
                src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/plasmidseq1.webp"
                alt="Photo 1"
                className="w-100 h-auto rounded-lg shadow-md"
              />
            </div>
            <div className="flex flex-col items-center">
              <img
                src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/plasmidseq2.webp"
                alt="Photo 2"
                className="w-100 h-auto rounded-lg shadow-md"
              />
            </div>
          </div>
          {gap()}
          <h5>Experimental Steps:</h5>
          <strong>
            Growing Samples
          </strong>
          {list([
            "On Tetracycline 20 agar plates, the streak method was used to streak out pATEXP2 and pATEXP4 in duplicate. One plate will be saved for PCR and Gibson (see PCR amplification of pATEXP plasmids) and the other is for sequencing prep."
          ])}
  </>
);

const plasmidSeqContent2 = (
  <>
    {list([
      "Two overnight cultures were made with 5mL sterile LB and 5µL of Tet in test tubes",
      "These were each inoculates with a few colonies of each plasmids",
      "Cultured were put in the 37°C shaking incubator overnight.",
      "These were taken out July 11th and stored in the fridge in 15µL Falcon tubes for future miniprep"
    ])}
  </>
);

const plasmidSeqContent3 = (
  <>
    {list([
      "The QIAGEN miniprep protocol was followed for this preparation",
      "Samples were pelleted by centrifuging for 3mins at 8000rpm",
      "The supernatant was discarded and the pellets were resuspended in 250µL buffer P1",
      "The resuspended pellet was then transferred to a microfuge tube",
      "250µL of buffer P2 was added and the tubes were inverted 5 times",
      "350µL of neutralization solution was then added to the tubes, and they were again inverted 5 times",
      "The samples were then centrifuged for 10 minutes at 13,000rpm",
      "The supernatant was carefully pipetted into spin columns, and spun for 1 minute at 13,000rpm. The supernatant was discarded",
      "750µL of buffer PE was added to the column, and centrifuged again. The supernatant was discarded and it was re centrifuged to remove additional wash buffer",
      "The column was then put in a fresh microfuge tube, and 30µL buffer EB was added to the center of the column",
      "Samples were put in the 55°C oven for 5 minutes before centrifuging to increase DNA yield",
      "Samples were then stored at -20°C for future sequencing preparation"
    ])}
  </>
);

const plasmidSeqContent4 = (
  <>
    {list([
      "The concentrations of the plasmids were found using nanodrop prior to sequencing. pATEXP2 was 0.328ng/µL, and pATEXP4 was 0.268ng/µL",
      "DNA and 1µL of rapid barcodes were added into a PCR tube",
      "They were pipetted well to mix and spun down",
      "The tubes were incubated in the thermal cycler at 30°C for 2 minutes, and then 80°C for 2 minutes",
      "The samples were then cooled on ice and briefly spun",
      "All the samples were combined in a singular tube",
      "The amount of AXP beads were calculated based on volume (11µL per sample, so 22µL)",
      "Samples were inverted by hand at room temperature for 5 minutes",
      "Fresh 80% ethanol was prepared with molecular water",
      "Samples were spun down and placed on a magnetic rack",
      "When the beads had settled, the supernatant was pipetted off",
      "Pellet was washed twice with 80% ethanol and removed with a pipette tip",
      "Tubes were placed on the magnetic rack and let dry for a minute",
      "The pellet was resuspended in 15µL elution buffer",
      "Samples were incubated for 10 minutes at room temperature",
      "Samples were placed back on the magnetic rack to pellet the solution",
      "15µL of eluate was pipetted out and into a clean 1.5mL microfuge tube",
      "In another microfuge tube, the diluted rapid adapter solution was prepared",
      "1.5µL of rapid adapter and 3.5µL of adapter buffer were mixed to make 5µL of diluted solution",
      "0.5µL of the diluted solution was added to the barcoded DNA (eluate)",
      "At the computer, the flongle flow cell and software were set up",
      "117µL of flow cell flush solution and 3µL of flow cell tether solution were combined",
      "This solution was slowly pipetted into the flow cell, ensuring there was no air pushed into it, to prepare it",
      "The final sequencing sample was prepared, 15µL of sequencing buffer, 10µL of library beads, and 5µL of the DNA library",
      "This sample was loaded onto the flow cell and ran"
    ])}
    {gap("10px")}
    <strong>
      Outcomes: 
    </strong>
    <p>
       Unfortunately, the computer that was running the sequencing had an error midway through the run and could not accommodate the space for the run, so it failed and we were not able to obtain the sequencing results. 
    </p>
  </>
);

// Amplification of Plasmids and Fragments Content Pages (Total 15)

const plasmidAmpContent1 = (
  <>
    {notebookEntry({
      researchers: "Rhyan McLean, Aadila Zakir Hussain, Sharujan Satheeswaran, Moby Hall, Hannah Tao, Alexandra D'Souza",
      objective: "The goal of this lab session is to resuspend the Gibson primers ordered from IDT, as well as PCR amplification of the pATEXP2 and pATEXP4 plasmids.",
      protocol: "https://www.notion.so/Resuspension-of-Primers-PCR-Amplification-of-pATEXP-plasmids-June-26-23da162d02968048b54ef070f78300ea?source=copy_link#23da162d029680a9841ceac0a36f3ce4",
        experimentalSteps: (
          <>
            <p><strong>Resuspension of Primers</strong></p>
            {list([
              "Each primer was rehydrated with molecular water according to it's IDT sheet, pipetting to resuspend",
              "Dilute primer stocks were made in microfuge tubes",
              "These included 10µL of resuspended primer to each tube, and 90µL of molecular water for a 1:10 dilution",
              "Primers were stored at -20°C for further use"
            ])}
            {gap("10px")}
            <p><strong>PCR Amplification of Plasmids</strong></p>
            {list([
              "Colony water was made for each of the pATEXP plasmids by mixing 2-3 small colonies from the Tet20 plates into 15µL of molecular water",
              "Recipe for 25µL PCR reaction"
            ])}
            {gap("10px")}
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Reagent</th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Volume (µL)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Q5 Mastermix</td>
                    <td className="border border-gray-300 px-4 py-2">12.5</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Colony Water</td>
                    <td className="border border-gray-300 px-4 py-2">2.5</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Molecular Water</td>
                    <td className="border border-gray-300 px-4 py-2">5</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">FWD Primer</td>
                    <td className="border border-gray-300 px-4 py-2">2.5</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">REV Primer</td>
                    <td className="border border-gray-300 px-4 py-2">2.5</td>
                  </tr>
                </tbody>
              </table>
            </div>
            {gap("10px")}
            <p>PCR Conditions (30 cycles)</p>
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Step</th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Time</th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Temperature</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Initial Denaturation</td>
                    <td className="border border-gray-300 px-4 py-2">5 minutes</td>
                    <td className="border border-gray-300 px-4 py-2">94°C</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Denaturation</td>
                    <td className="border border-gray-300 px-4 py-2">1 minute</td>
                    <td className="border border-gray-300 px-4 py-2">94°C</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Annealing</td>
                    <td className="border border-gray-300 px-4 py-2">3 minutes</td>
                    <td className="border border-gray-300 px-4 py-2">57°C</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Extension</td>
                    <td className="border border-gray-300 px-4 py-2">30 seconds</td>
                    <td className="border border-gray-300 px-4 py-2">72°C</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Final Extension</td>
                    <td className="border border-gray-300 px-4 py-2">2 minutes</td>
                    <td className="border border-gray-300 px-4 py-2">72°C</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Final Hold</td>
                    <td className="border border-gray-300 px-4 py-2">infinity</td>
                    <td className="border border-gray-300 px-4 py-2">4°C</td>
                  </tr>
                </tbody>
              </table>
            </div>
            {gap("10px")}
          </>
        ),
        outcomes: "The PCR was completed for both pATEXP plasmids and the primers were resuspended. These need to be validated on a gel, and gel extracted."
    })}
  </>
);

const plasmidAmpContent2 = (
  <>
    {notebookEntry({
      researchers: "Rhyan McLean, Timea Siket, Aadila Zakir Hussain",
      objective: "The goal is to confirm the amplification of the PCR from yesterday so that it can be gel extracted.",
      experimentalSteps: (
        <>
          <p><strong>Preparing the Gel</strong></p>
          {list([
            "1g of agarose was weighed and added to a 250mL flask",
            "100mL of 1X TBE buffer was added and the solution was microwaved for 2 minutes, stirring periodically, until the agarose was dissolved",
            "5µL of Redsafe gel stain was added to the 1% gel and gel was poured and left to solidify"
          ])}
          {gap("10px")}
          <p><strong>Loading the Gel</strong></p>
          {list([
            "Once the gel was solidified, it was placed in the rig with 1X TBE",
            "Using the PCR products, 5µL of 6X loading dye was added (PCR products were 25µL in volume), for a total of 30µL",
            "Since the wells were shallow, the PCR reactions were split in half. 15µL was loaded into two wells for the two samples (pATEXP2 and pATEXP4)",
            "The 1kb plus ladder from NEB was used",
            "The gel was run at 130V for approximately 45 minutes"
          ])}
        </>
      ),
      outcomes: "The PCR needs to be redone. Nothing showed on the gel (including the ladder). One conclusion is that the extension and annealing steps from the previous lab session were reversed. The next is that something is wrong with the lab buffer, as it was hot when electrophoresis was conducted, as well at the voltage box was varying in voltage."
    })}
  </>
);

const plasmidAmpContent3 = (
  <>
    {notebookEntry({
      researchers: "Aadila Zakir Hussain, Timea Siket",
      objective: "The objective is to re run the colony PCR of pATEXP plasmids to get it to amplify, using different conditions.",
      protocol: "https://www.neb.com/en-ca/protocols/2012/09/13/protocol-for-taq-2x-master-mix-m0270",
      experimentalSteps: (
        <>
          {list([
            "Colony water for each of the plasmids was created by mixing 2 small colonies into 50µL of molecular water",
            "The PCR reaction was set up according to the table below:"
          ])}
          {gap("10px")}
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Reagent</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Volume for 25µL Reaction</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Volume for 50µL Reaction</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">FWD Primer</td>
                  <td className="border border-gray-300 px-4 py-2">0.5 µL</td>
                  <td className="border border-gray-300 px-4 py-2">1 µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">REV Primer</td>
                  <td className="border border-gray-300 px-4 py-2">0.5 µL</td>
                  <td className="border border-gray-300 px-4 py-2">1 µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Colony Water</td>
                  <td className="border border-gray-300 px-4 py-2">1.67 µL</td>
                  <td className="border border-gray-300 px-4 py-2">3.34 µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">OneTaq 2X MasterMix with Standard Buffer</td>
                  <td className="border border-gray-300 px-4 py-2">12.5 µL</td>
                  <td className="border border-gray-300 px-4 py-2">25 µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Molecular Water</td>
                  <td className="border border-gray-300 px-4 py-2">9.83 µL</td>
                  <td className="border border-gray-300 px-4 py-2">19.66 µL</td>
                </tr>
              </tbody>
            </table>
          </div>
          {gap("10px")}
          {list([
            "A 50 µL reaction was made for pATEXP2 and pATEXP4, these were halved to make 2 25µL replicate PCR reactions",
            "There was also a no template control made using the pAT-4 primers, master mix, and the colony water volume replaced with molecular water",
            "The PCR reaction conditions were as follows (30 cycles):"
          ])}
          {gap("10px")}
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Step</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Time</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Temperature</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Initial Denaturation</td>
                  <td className="border border-gray-300 px-4 py-2">5 minutes</td>
                  <td className="border border-gray-300 px-4 py-2">95°C</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Denaturation</td>
                  <td className="border border-gray-300 px-4 py-2">30 seconds</td>
                  <td className="border border-gray-300 px-4 py-2">95°C</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Annealing</td>
                  <td className="border border-gray-300 px-4 py-2">45 seconds</td>
                  <td className="border border-gray-300 px-4 py-2">57°C</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Extension</td>
                  <td className="border border-gray-300 px-4 py-2">6.42 minutes</td>
                  <td className="border border-gray-300 px-4 py-2">68°C</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Final Extension</td>
                  <td className="border border-gray-300 px-4 py-2">5 minutes</td>
                  <td className="border border-gray-300 px-4 py-2">68°C</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Hold</td>
                  <td className="border border-gray-300 px-4 py-2">infinity</td>
                  <td className="border border-gray-300 px-4 py-2">4°C</td>
                </tr>
              </tbody>
            </table>
          </div>
          {gap("10px")}
          <p>Extension time was calculated according to 1 minute per kb</p>
        </>
      ),
      outcomes: "Need to validate these PCR results on a gel"
    })}
  </>
);

const plasmidAmpContent4 = (
  <>
    {notebookEntry({
      researchers: "Rhyan McLean, Moby Hall, Timea Siket, Aadila Zakir Hussain, Douglas Moulton, Olivera Gojsevic, Mahnoor Butt, Izzy D'Costa",
      objective: "To remake the buffers used for electrophoresis that were previously thought to cause issues, and to run a gel of the PCR samples that were prepared yesterday after nanodropping",
      experimentalSteps: (
        <>
          <p><strong>Nanodrop of Samples</strong></p>
          {list([
            "Molecular water was used as a blank for the nanodrop",
            "Nanodrop values were as follows:",
            "pATEXP4-1 599.4 ng/µL",
            "pATEXP4-2 491.7 ng/µL", 
            "pATEXP2-1 428.6 ng/µL",
            "pATEXP2-2 374.9 ng/µL",
            "Negative control -150"
          ])}
          {gap("10px")}
          <p><strong>Buffer Preparation</strong></p>
          {list([
            "TBE buffer was also remade, due to old buffer not working very well",
            "The recipe was: 54g Tris base, 27.5g boric acid, 20 mL 0.5M EDTA (pH 8.0)",
            "Tris base was dissolved in 800mL of DI water",
            "Then, boric acid and EDTA were added",
            "The solution was topped up with DI water to 1L",
            "The EDTA solution was autoclaved after making, and pHed",
            "a 5X TBE stock was made and a 1X stock, and the 1X stock was PHed to a value of 8.3"
          ])}
          {gap("10px")}
          <p><strong>Gel Electrophoresis</strong></p>
          {list([
            "A smaller rig was used this time",
            "The 1X gel was made with 0.5g agarose, 50mL of 1X TBE buffer",
            "Solution was microwaved until the agarose was dissolved, and then 2.5µL of redsafe dye was added"
          ])}
          {gap("10px")}
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-4">
            <p className="text-yellow-800">
              <strong>Note:</strong> 50ng is the recommended amount for visualization, so 1:10 dilutions were prepared for each sample to make concentrations of 59.9, 49.2, 42.9, and 37.5, to avoid adding extremely small volumes.
            </p>
          </div>
          <p>Samples were prepared according to the table below</p>
          {gap("10px")}
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Sample</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">DNA Concentration</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Dilution Concentration</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Volume to add (µL)</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Volume of dye (µL)</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Volume of Water (µL)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">pATEXP2-1</td>
                  <td className="border border-gray-300 px-4 py-2">374.9</td>
                  <td className="border border-gray-300 px-4 py-2">37.5</td>
                  <td className="border border-gray-300 px-4 py-2">1.33</td>
                  <td className="border border-gray-300 px-4 py-2">1.67</td>
                  <td className="border border-gray-300 px-4 py-2">7.00</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">pATEXP2-2</td>
                  <td className="border border-gray-300 px-4 py-2">428.6</td>
                  <td className="border border-gray-300 px-4 py-2">42.9</td>
                  <td className="border border-gray-300 px-4 py-2">1.17</td>
                  <td className="border border-gray-300 px-4 py-2">1.67</td>
                  <td className="border border-gray-300 px-4 py-2">7.16</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">pATEXP4-1</td>
                  <td className="border border-gray-300 px-4 py-2">591.7</td>
                  <td className="border border-gray-300 px-4 py-2">49.2</td>
                  <td className="border border-gray-300 px-4 py-2">1.02</td>
                  <td className="border border-gray-300 px-4 py-2">1.67</td>
                  <td className="border border-gray-300 px-4 py-2">7.31</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">pATEXP4-2</td>
                  <td className="border border-gray-300 px-4 py-2">599.4</td>
                  <td className="border border-gray-300 px-4 py-2">59.9</td>
                  <td className="border border-gray-300 px-4 py-2">0.83</td>
                  <td className="border border-gray-300 px-4 py-2">1.67</td>
                  <td className="border border-gray-300 px-4 py-2">7.50</td>
                </tr>
              </tbody>
            </table>
          </div>
          {gap("10px")}
          <p>The gel was run at 110V for approximately 45 minutes</p>
        </>
      ),
      outcomes: "The gel was made successfully, but nothing showed on the gel, only the ladder slightly when the UV was turned up high"
    })}
  </>
);

const plasmidAmpContent5 = (
  <>
    {notebookEntry({
      researchers: "Rhyan McLean",
      objective: "The purpose was to re-analyze the gel using different reagents and a higher concentration of DNA from the June 29th PCR reactions.",
      protocol: "",
      experimentalSteps: (
        <>
          {list([
            "A 50mL gel was prepared with 1X TBE buffer",
            "Gelgreen dye was added instead of redsafe",
            "The gel was run at 105V",
            "To prepare the samples, 1.67µL of 6X loading dye was added, as well as 100ng of DNA and 8uL of the ladder",
            "Preparation of samples is as follows:",
          ])}
          {gap("10px")}
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Sample Name</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Concentration (ng/µL)</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Diluted Concentration (ng/µL)</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">DNA Added (µL)</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Water Added (µL)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">pATEXP4-1</td>
                  <td className="border border-gray-300 px-4 py-2">599.4</td>
                  <td className="border border-gray-300 px-4 py-2">59.9</td>
                  <td className="border border-gray-300 px-4 py-2">1.67</td>
                  <td className="border border-gray-300 px-4 py-2">6.66</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">pATEXP4-2</td>
                  <td className="border border-gray-300 px-4 py-2">491.7</td>
                  <td className="border border-gray-300 px-4 py-2">49.2</td>
                  <td className="border border-gray-300 px-4 py-2">2.03</td>
                  <td className="border border-gray-300 px-4 py-2">6.30</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">pATEXP2-1</td>
                  <td className="border border-gray-300 px-4 py-2">428.6</td>
                  <td className="border border-gray-300 px-4 py-2">42.9</td>
                  <td className="border border-gray-300 px-4 py-2">2.33</td>
                  <td className="border border-gray-300 px-4 py-2">6.00</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">pATEXP2-2</td>
                  <td className="border border-gray-300 px-4 py-2">374.9</td>
                  <td className="border border-gray-300 px-4 py-2">37.5</td>
                  <td className="border border-gray-300 px-4 py-2">2.67</td>
                  <td className="border border-gray-300 px-4 py-2">5.66</td>
                </tr>
              </tbody>
            </table>
          </div>
          {gap()}
          <div className="flex flex-row items-center justify-center gap-4">
            <div className="flex flex-col items-center">
              <img
                src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/plasmidamp1.webp"
                alt="Photo 1"
                className="w-50 h-auto rounded-lg shadow-md"
              />
            </div>
          </div>
          {gap("10px")}
        </>
      ),
      outcomes: "The samples were still not able to be visualized, need to consider changing the buffer or the rig"
    })}
  </>
);

const plasmidAmpContent6 = (
  <>
    {notebookEntry({
      researchers: "Aadila Zakir Hussain, Moby Hall, Sharujan Satheeswaran",
      objective: "PUC19 plasmid and the gelE fragment arrived from IDT, TE buffer needs to be made to resuspend the fragments in.",
      protocol: "https://www.protocols.io/view/TE-Buffer-5qpvon2bl4o1/v1",
      experimentalSteps: (
        <>
          {list([
            "250mL of 1M Tris solution was prepared in DI water",
            "To pH the solution, approximately 25mL of 6M HCl was used to bring it to a pH of 8",
            "To a flask, 1mL of Tris and 250μL of 0.5M EDTA were added to a flask",
            "The solution was topped up to 100mL with DI water",
            "The solution was sterilized using the autoclave",
          ])}
          {gap("10px")}
        </>
      ),
      outcomes: "The solution is ready to be used to resuspend the gblocks."
    })}
  </>
);

const plasmidAmpContent7 = (
  <>
    {notebookEntry({
      researchers: "Aadila Zakir Hussain",
      objective: "To resuspend the gelE fragment and PCR amplify it with the primers for each of the three plasmids.",
      protocol: "https://www.neb.com/en-ca/protocols/2012/09/13/protocol-for-taq-2x-master-mix-m0270",
      protocolNotes: "also used: https://www.idtdna.com/page/support-and-education/decoded-plus/tips-for-working-with-gblocks-gene-fragments/",
      experimentalSteps: (
        <>
          <strong>
          Resuspension of Fragments
          </strong>
          {list([
            "Resuspension was conducted for both the gelE fragment and the PUC19 vector",
            "The tubes were spun down for 3-5 seconds before opening",
            "TE buffer was added to make the concentration 10ng/uL",
            "Tubes were vortexed breifly, and incubated at 50C for 15 minutes",
            "Tubes were briefly centrifuged once more before use"
          ])}
          {gap("10px")}
          <strong>
            PCR Reaction
          </strong>
          {list([
            "50µL reactions were formed for each sample. This included GelE with the pATEXP2 primers, pATEXP4 primers, and PUC19 primers (referred to as Gele2, Gele4, Gele19)",
            "These were halved to make 25µL reactions",
            "No template controls were also made with the Gele4 primers",
            "PCR reactions were set up as follows:"
          ])}
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Reagent</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Volume for 25µL Reaction</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">FWD Primer</td>
                  <td className="border border-gray-300 px-4 py-2">0.5µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">REV Primer</td>
                  <td className="border border-gray-300 px-4 py-2">0.5µL</td>

                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">GelE Fragment</td>
                  <td className="border border-gray-300 px-4 py-2">1µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">OneTaq 2x Mastermix</td>
                  <td className="border border-gray-300 px-4 py-2">12.5µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Molecular Water</td>
                  <td className="border border-gray-300 px-4 py-2">10.5µL</td>
                </tr>
              </tbody>
            </table>
          </div>
          {gap("10px")}
          <strong>
            PCR Reaction Conditions
          </strong>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Step</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Temperature (C)</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Time</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Initial Denaturation</td>
                  <td className="border border-gray-300 px-4 py-2">95</td>
                  <td className="border border-gray-300 px-4 py-2">5 minutes</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Denaturation</td>
                  <td className="border border-gray-300 px-4 py-2">95</td>
                  <td className="border border-gray-300 px-4 py-2">30 seconds</td>
                </tr>                <tr>
                  <td className="border border-gray-300 px-4 py-2">Annealing</td>
                  <td className="border border-gray-300 px-4 py-2">58</td>
                  <td className="border border-gray-300 px-4 py-2">45 seconds</td>
                </tr>                <tr>
                  <td className="border border-gray-300 px-4 py-2">Extension</td>
                  <td className="border border-gray-300 px-4 py-2">68</td>
                  <td className="border border-gray-300 px-4 py-2">1.53 minutes</td>
                </tr>                <tr>
                  <td className="border border-gray-300 px-4 py-2">Final Extension</td>
                  <td className="border border-gray-300 px-4 py-2">68</td>
                  <td className="border border-gray-300 px-4 py-2">5 minutes</td>
                </tr>                <tr>
                  <td className="border border-gray-300 px-4 py-2">Hold</td>
                  <td className="border border-gray-300 px-4 py-2">4</td>
                  <td className="border border-gray-300 px-4 py-2">Infinity</td>
                </tr>            
              </tbody>
            </table>
          </div>
          {gap("10px")}
          {list([
            "The PCR was ran for 25 cycles",
            "The extension time was based on the recommendation of 1 minute per kb"
          ])}
          <div className="flex flex-row items-center justify-center gap-4">
            <div className="flex flex-col items-center">
              <img
                src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/plasmidamp2.webp"
                alt="Photo 2"
                className="w-100 h-auto rounded-lg shadow-md"
              />
            </div>
          </div>
          {gap("10px")}        
        </>
      ),
      outcomes: "PCR reactions are completed and ready to be visualized and quantified"
    })}
  </>
);

const plasmidAmpContent8 = (
  <>
    {notebookEntry({
      researchers: "Rhyan McLean",
      objective: "To visualize the fragments on a gel, this time with different buffer and in a different gel rig, to be able to see and quantify the fragments ",
      experimentalSteps: (
        <>
        <strong>Nanodrop</strong>
        {list([
          "Nanodrop was ran of the PCR products, using molecular H2O as a blank",
          "Concentrations were as follows:"
        ])}
        <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 rounded-lg">
          <thead className="bg-gray-50">
            <tr>
              <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Sample</th>
              <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Concentration (ng/µL)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-300 px-4 py-2">GelE19-1</td>
              <td className="border border-gray-300 px-4 py-2">487.2</td>
            </tr>
            <tr>
              <td className="border border-gray-300 px-4 py-2">GelE19-2</td>
              <td className="border border-gray-300 px-4 py-2">466.2</td>
            </tr>           
             <tr>
              <td className="border border-gray-300 px-4 py-2">GelE2-1</td>
              <td className="border border-gray-300 px-4 py-2">515.4</td>
            </tr>            
            <tr>
              <td className="border border-gray-300 px-4 py-2">GelE2-2</td>
              <td className="border border-gray-300 px-4 py-2">564.9</td>
            </tr>            <tr>
              <td className="border border-gray-300 px-4 py-2">GelE-1</td>
              <td className="border border-gray-300 px-4 py-2">482.8</td>
            </tr>            <tr>
              <td className="border border-gray-300 px-4 py-2">GelE-2</td>
              <td className="border border-gray-300 px-4 py-2">500.8</td>
            </tr>            <tr>
              <td className="border border-gray-300 px-4 py-2">Control 1</td>
              <td className="border border-gray-300 px-4 py-2">-120</td>
            </tr>            <tr>
              <td className="border border-gray-300 px-4 py-2">Control 2</td>
              <td className="border border-gray-300 px-4 py-2">-133</td>
            </tr>        
          </tbody>
        </table>
      </div>
      {gap("10px")}
      <p>Gel Electrophoresis</p>
      {list([
        "A 1% gel was made using 1X TAE buffer and Redsafe dye",
        "1µL of DNA, 4µL of water, and 1µL of loading dye were added to make the samples",
        "The gel was run at 100V",
      ])}
      <div className="flex flex-row items-center justify-center gap-4">
        <div className="flex flex-col items-center">
          <img
            src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/plasmidamp3.webp"
            alt="Photo 3"
            className="w-50 h-auto rounded-lg shadow-md"
          />
        </div>
      </div> 
      {gap("10px")}      
        </>
      ),
      outcomes: "The ladder was able to be visualized this time, however only primer dimers were able to be visualized on the gel, and no bands were where they are expected to be. Our student advisor, Nicole, recommended to change our PCR master mix to Phusion, as Taq is not as good for cloning fragments"
    })}
  </>
);

const plasmidAmpContent9 = (
  <>
    {notebookEntry({
      researchers: "Rhyan McLean",
      objective: "The objective is to rerun the PCR reactions for the plasmids and gelE fragments but with a different master mix to obtain a successful amplification. Phusion master mix is used instead. ",
      protocol: "https://documents.thermofisher.com/TFS-Assets/LSG/manuals/MAN0012771_Phusion_HiFi_PCR_MasterMix_100rxn_UG.pdf",
      protocolNotes: "Also used: https://www.thermofisher.com/ca/en/home/brands/thermo-scientific/molecular-biology/molecular-biology-learning-center/molecular-biology-resource-library/thermo-scientific-web-tools/tm-calculator.html?CID=fl-we120377",
      experimentalSteps: (
        <>
          <strong>
            PCR of Plasmids
          </strong>
          {list([
            "25µL reactions were made for each sample, in duplicate",
            "DNA was resuspended to 10ng/µL for gelE and PUC19, so 1µL (10ng) were added to the reactions",
            "2X master mix should be added to a concentration of 1X, so 12.5µL was added",
            "The 10µM primers should be added to a conc of 0.5µM, so 1.25µL each",
            "Colony water was prepared by resuspending a couple colonies of each plasmid in 15µL aliquots of molecular water",
          ])}
          {gap("10px")}
          <p>Reaction Recipe for pATEXP4 and pATEXP2</p>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Reagent</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Volume for 25µL Reaction</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">FWD Primer</td>
                  <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">REV Primer</td>
                  <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Colony Water</td>
                  <td className="border border-gray-300 px-4 py-2">2.5µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Phusion 2X Master mix</td>
                  <td className="border border-gray-300 px-4 py-2">12.5µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Molecular Water</td>
                  <td className="border border-gray-300 px-4 py-2">7.5µL</td>
                </tr>
              </tbody>
            </table>
          </div>
          {gap("10px")}
          {list([
            "The annealing temp for the pATEXP2 plasmid primers is 71.1",
            "The annealing temp for the pATEXP4 primers is 70.4",
            "Using the lower temperature out of the two",
            "According to the master mix guidelines, a one step combined annealing and extension is appropriate for higher annealing temps",
            "This was repeated for 30 cycles",
          ])}
          {gap("10px")}
          <p>PCR Conditions for pATEXP4 and pATEXP2</p>
          <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Step</th>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Temperature (°C)</th>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Time</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Initial Denaturation</td>
                <td className="border border-gray-300 px-4 py-2">98</td>
                <td className="border border-gray-300 px-4 py-2">1 minute</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Denaturation</td>
                <td className="border border-gray-300 px-4 py-2">98</td>
                <td className="border border-gray-300 px-4 py-2">10 seconds</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Extension/Annealing</td>
                <td className="border border-gray-300 px-4 py-2">70.4</td>
                <td className="border border-gray-300 px-4 py-2">3 minutes 30 seconds</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Final Extension</td>
                <td className="border border-gray-300 px-4 py-2">72</td>
                <td className="border border-gray-300 px-4 py-2">10 minutes</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Hold</td>
                <td className="border border-gray-300 px-4 py-2">4</td>
                <td className="border border-gray-300 px-4 py-2">Infinity</td>
              </tr>
            </tbody>
          </table>
        </div>
        {gap("10px")}
        <strong>PCR of gelE Fragments</strong>
        {list([
          "Samples were made in duplicate 25- µL reactions and were prepared similar to the plasmids"
        ])}
        <p>Reaction Recipe for gelE Fragments</p>
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Reagent</th>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Volume for 25µL Reaction</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">FWD Primer</td>
                <td className="border border-gray-300 px-4 py-2">1.25µL</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">REV Primer</td>
                <td className="border border-gray-300 px-4 py-2">1.25µL</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">gelE Fragment</td>
                <td className="border border-gray-300 px-4 py-2">1µL</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Phusion 2X Master mix</td>
                <td className="border border-gray-300 px-4 py-2">12.5µL</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Molecular Water</td>
                <td className="border border-gray-300 px-4 py-2">9µL</td>
              </tr>
            </tbody>
          </table>
        </div>
        {gap("10px")}
        <p>PCR Conditions for gelE Fragments</p>
        {list([
          "The annealing temp for the gelE2 fragments is 71°C",
          "The annealing temp for gelE19 is 72°C",
          "The annealing temp for gelE4 is 71.8°C",
          "gelE19 and gelE4 will be run together at 71.8°C, and gelE2 will be run separate at 71°C for a minute",
          "Trying a combined extension and annealing again",
          "30 cycles were ran for the PCR reactions",
        ])}
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Step</th>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Temperature (°C)</th>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Time</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Initial Denaturation</td>
                <td className="border border-gray-300 px-4 py-2">98</td>
                <td className="border border-gray-300 px-4 py-2">45 seconds</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Denaturation</td>
                <td className="border border-gray-300 px-4 py-2">98</td>
                <td className="border border-gray-300 px-4 py-2">10 seconds</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Annealing/Extension</td>
                <td className="border border-gray-300 px-4 py-2">71.8/71 (see above)</td>
                <td className="border border-gray-300 px-4 py-2">30 seconds</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Final Extension</td>
                <td className="border border-gray-300 px-4 py-2">72</td>
                <td className="border border-gray-300 px-4 py-2">10 minutes</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Hold</td>
                <td className="border border-gray-300 px-4 py-2">4</td>
                <td className="border border-gray-300 px-4 py-2">Infinity</td>
              </tr>
            </tbody>
          </table>
        </div>
        {gap("10px")}
        <strong>Nanodrop Concentrations</strong>
        {list([
          "The nanodrop was blanked with molecular water",
          "1µL of samples were loaded onto the nanodrop"
        ])}
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Sample</th>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Concentration (ng/µL)</th>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">A260/280</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">gelE19-1</td>
                <td className="border border-gray-300 px-4 py-2">363.2</td>
                <td className="border border-gray-300 px-4 py-2">1.85</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">gelE19-2</td>
                <td className="border border-gray-300 px-4 py-2">713.7</td>
                <td className="border border-gray-300 px-4 py-2">1.77</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">gelE4-1</td>
                <td className="border border-gray-300 px-4 py-2">484.3</td>
                <td className="border border-gray-300 px-4 py-2">1.88</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">gelE4-2</td>
                <td className="border border-gray-300 px-4 py-2">554.5</td>
                <td className="border border-gray-300 px-4 py-2">1.87</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Control</td>
                <td className="border border-gray-300 px-4 py-2">-109</td>
                <td className="border border-gray-300 px-4 py-2">n/a</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">gelE2-1</td>
                <td className="border border-gray-300 px-4 py-2">562.0</td>
                <td className="border border-gray-300 px-4 py-2">1.94</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">gelE2-2</td>
                <td className="border border-gray-300 px-4 py-2">542.9</td>
                <td className="border border-gray-300 px-4 py-2">1.92</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">pATEXP2-1</td>
                <td className="border border-gray-300 px-4 py-2">653.1</td>
                <td className="border border-gray-300 px-4 py-2">1.63</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">pATEXP2-2</td>
                <td className="border border-gray-300 px-4 py-2">534.2</td>
                <td className="border border-gray-300 px-4 py-2">1.81</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">pATEXP4-1</td>
                <td className="border border-gray-300 px-4 py-2">672.9</td>
                <td className="border border-gray-300 px-4 py-2">1.80</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">pATEXP4-2</td>
                <td className="border border-gray-300 px-4 py-2">1003.3</td>
                <td className="border border-gray-300 px-4 py-2">1.65</td>
              </tr>
            </tbody>
          </table>
        </div>
        {gap("10px")}
        <strong>Gel Electrophoresis</strong>
        {formatList([
              makeListObject("A 1% Redsafe gel with 1X TAE was prepared"),
              makeListObject("Samples to load on the gel were prepared with 2µL DNA, 8µL of molecular water, and 2µL of 6X loading dye"),
              makeListObject("The gel was run at 110V"),
              makeListObject("The order of samples loaded were as follows (left-right)", [
                makeListObject("pATEXP2-1"),
                makeListObject("pATEXP2-2"),
                makeListObject("pATEXP4-1"),
                makeListObject("pATEXP4-2"),
                makeListObject("Ladder"),
                makeListObject("gelE2-1"),
                makeListObject("gelE2-2"),
                makeListObject("gelE4-1"),
                makeListObject("gelE4-2"),
                makeListObject("gelE19-1"),
                makeListObject("gelE19-2")
              ])
            ])}
          <div className="flex flex-row items-center justify-center gap-4">
            <div className="flex flex-col items-center">
              <img
                src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/plasmidamp4.webp"
                alt="Photo 4"
                className="w-50 h-auto rounded-lg shadow-md"
              />
            </div>
          </div>
        </>
      ),
      outcomes: "Samples gelE2-1 and gelE2-2 showed some amplification, however with intense primer-dimers. The other samples still showed primer-dimers, but without amplification. Therefore, the combined extension/annealing step seems to be appropriate, but further optimization needs to occur."
    })}
  </>
);

const plasmidAmpContent10 = (
  <>
    {notebookEntry({
      researchers: "Rhyan McLean",
      objective: "To rerun the PCR of the gelE fragment to optimize the conditions, as well as to run the PUC19 plasmid PCR. ",
      protocol: "https://assets.thermofisher.com/TFS-Assets/LSG/manuals/MAN0012771_Phusion_HiFi_PCR_MasterMix_100rxn_UG.pdf",
      experimentalSteps: (
        <>
          <strong>PCR of gelE Fragments</strong>
          {list([
            "Combining extension and annealing for all reactions again",
            "All the reactions were created in duplicate, and a negative control was made out of master mix with primers and molecular water",
            "All three gelE primer sets were run in one PCR reaction this time with an annealing/extension temperature of 71°C",
          ])}
          <p>Recommendations from our student advisor, Nicole, included:</p>
          {list([
            "Running 34 cycles for better amplification",
            "Going to try setting up all of the PCR reactions on ice to maintain the stability of the enzymes",
            "Preheating the PCR machine",
            "Increasing the extension/annealing time (especially for the plasmids)",
          ])}
          <p>Reaction Recipe for gelE Fragments</p>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Reagent</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Volume for 25µL Reaction</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">FWD Primer</td>
                  <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">REV Primer</td>
                  <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">gelE Fragment</td>
                  <td className="border border-gray-300 px-4 py-2">1µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Phusion 2X Mastermix</td>
                  <td className="border border-gray-300 px-4 py-2">12.5µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Molecular Water</td>
                  <td className="border border-gray-300 px-4 py-2">9µL</td>
                </tr>
              </tbody>
            </table>
          </div>
          {gap("10px")}
          <p>PCR Conditions for gelE Fragments</p>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Step</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Temperature (°C)</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Time</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Initial Denaturation</td>
                  <td className="border border-gray-300 px-4 py-2">98</td>
                  <td className="border border-gray-300 px-4 py-2">45 seconds</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Denaturation</td>
                  <td className="border border-gray-300 px-4 py-2">98</td>
                  <td className="border border-gray-300 px-4 py-2">10 seconds</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Annealing/Extension</td>
                  <td className="border border-gray-300 px-4 py-2">71</td>
                  <td className="border border-gray-300 px-4 py-2">1 minute 30 seconds</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Final Extension</td>
                  <td className="border border-gray-300 px-4 py-2">72</td>
                  <td className="border border-gray-300 px-4 py-2">10 minutes</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Hold</td>
                  <td className="border border-gray-300 px-4 py-2">4</td>
                  <td className="border border-gray-300 px-4 py-2">Infinity</td>
                </tr>
              </tbody>
            </table>
          </div>
          {gap("10px")}
          <strong>Nanodrop Concentrations of gelE Samples</strong>
          {list([
            "The nanodrop was blanked with molecular water",
            "1µL of samples were loaded on the PCR machine"
          ])}
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Sample</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Concentration (ng/µL)</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">A260/280</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">gelE19-1</td>
                  <td className="border border-gray-300 px-4 py-2">224.9</td>
                  <td className="border border-gray-300 px-4 py-2">1.73</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">gelE19-2</td>
                  <td className="border border-gray-300 px-4 py-2">322.9</td>
                  <td className="border border-gray-300 px-4 py-2">1.86</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">gelE2-1</td>
                  <td className="border border-gray-300 px-4 py-2">537.8</td>
                  <td className="border border-gray-300 px-4 py-2">1.95</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">gelE2-2</td>
                  <td className="border border-gray-300 px-4 py-2">576.2</td>
                  <td className="border border-gray-300 px-4 py-2">1.88</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">gelE4-1</td>
                  <td className="border border-gray-300 px-4 py-2">535.9</td>
                  <td className="border border-gray-300 px-4 py-2">1.87</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">gelE4-2</td>
                  <td className="border border-gray-300 px-4 py-2">424.8</td>
                  <td className="border border-gray-300 px-4 py-2">1.88</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Control</td>
                  <td className="border border-gray-300 px-4 py-2">Negative</td>
                  <td className="border border-gray-300 px-4 py-2">n/a</td>
                </tr>
              </tbody>
            </table>
          </div>
          {gap("10px")}
          <p>Gel Electrophoresis of gelE Samples</p>
          {formatList([
              makeListObject("Samples were prepared with 2µL DNA, 8µL molecular water, and 2µL 6X loading dye"),
              makeListObject("5µL of 1kb ladder was loaded"),
              makeListObject("A 1% Redsafe gel was made using 50mL 1X TAE and 0.5g agarose"),
              makeListObject("The gel was run at 110V"),
              makeListObject("The order of samples loaded were as follows (left-right)", [
                makeListObject("Ladder"),
                makeListObject("gelE19-1"),
                makeListObject("gelE19-2"),
                makeListObject("gelE2-1"),
                makeListObject("gelE2-2"),
                makeListObject("gelE4-1"),
                makeListObject("gelE4-2"),
              ])
            ])}
          <div className="flex flex-row items-center justify-center gap-4">
            <div className="flex flex-col items-center">
              <img
                src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/plasmidamp5.webp"
                alt="Photo 5"
                className="w-50 h-auto rounded-lg shadow-md"
              />
            </div>
          </div>
          <strong>PCR of PUC19</strong>
          {list([
            "The advice for setting up PCR reactions given by our student advisor were also applied to this setup",
            "The annealing/extension temperature used for this reaction was 70.7°C",
            "PUC19 is 2688bp, which was also taken into consideration when setting up the conditions",
            "PUC19 was resuspended to a concentration of 10ng/µL, so 1µL was added to the reaction",
          ])}
          <p>Reaction Recipe for PUC19</p>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Reagent</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Volume for 25µL Reaction</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">FWD Primer</td>
                  <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">REV Primer</td>
                  <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">PUC19 Template</td>
                  <td className="border border-gray-300 px-4 py-2">1µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Molecular Water</td>
                  <td className="border border-gray-300 px-4 py-2">9µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Phusion 2X Mastermix</td>
                  <td className="border border-gray-300 px-4 py-2">12.5µL</td>
                </tr>
              </tbody>
            </table>
          </div>
          {gap("10px")}
          <p>PCR Reaction Conditions for PUC19</p>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Step</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Temperature (°C)</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Time</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Initial Denaturation</td>
                  <td className="border border-gray-300 px-4 py-2">98</td>
                  <td className="border border-gray-300 px-4 py-2">1 minute</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Denaturation</td>
                  <td className="border border-gray-300 px-4 py-2">98</td>
                  <td className="border border-gray-300 px-4 py-2">10 seconds</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Annealing/Extension</td>
                  <td className="border border-gray-300 px-4 py-2">70.7</td>
                  <td className="border border-gray-300 px-4 py-2">1 minute 30 seconds</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Final Extension</td>
                  <td className="border border-gray-300 px-4 py-2">72</td>
                  <td className="border border-gray-300 px-4 py-2">10 minutes</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Hold</td>
                  <td className="border border-gray-300 px-4 py-2">4</td>
                  <td className="border border-gray-300 px-4 py-2">Infinity</td>
                </tr>
              </tbody>
            </table>
          </div>
          {gap("10px")}
        </>
      ),
      outcomes: "gelE19 fragments were amplified and gelE2 fragments were slightly amplified as well. These are ready to be gel extracted."
    })}
  </>
);

const plasmidAmpContent11 = (
  <>
    {notebookEntry({
      researchers: "Rhyan McLean",
      objective: "To optimize the PCR conditions for the pATEXP plasmids. Additionally, to visualize the PCR products from yesterday and gel extract them. ",
      protocol: "https://www.neb.com/en-ca/protocols/2015/11/23/monarch-dna-gel-extraction-kit-protocol-t1020",
      experimentalSteps: (
        <>
          <strong>Gel Electrophoresis</strong>
          {formatList([
              makeListObject("A 1% Redsafe gel was made with 1X TAE buffer"),
              makeListObject("For the two PUC19 samples, the full 25µL PCR reactions were loaded, mixed with 5µL of 6X loading dye"),
              makeListObject("For all of the gelE fragments, (gelE4, gelE19, gelE2), 20µL of the PCR reactions were loaded for each and 4µL of 6X loading dye was added"),
              makeListObject("The gel was run at 110V for 35 minutes"),
              makeListObject("Samples were loaded as follows (left-right):", [
                makeListObject("Quickload 1KBLadder"),
                makeListObject("PUC19-1"),
                makeListObject("PUC19-2"),
                makeListObject("gelE19-1"),
                makeListObject("gelE19-2"),
                makeListObject("gelE2-1"),
                makeListObject("gelE2-2"),
                makeListObject("gelE4-1"),
                makeListObject("gelE4-2"),
              ])
            ])}
          <div className="flex flex-row items-center justify-center gap-4">
            <div className="flex flex-col items-center">
              <img
                src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/plasmidamp6.webp"
                alt="Photo 6"
                className="w-50 h-auto rounded-lg shadow-md"
              />
            </div>
          </div>
          <strong>Gel Extraction</strong>
          {list([
            "Weighed a set of microfuge tubes for each sample",
            "Added 4 volumes of gel dissolving buffer for every 1 volume gel slice",
            "Incubated at 55°C for 10 mins, inverting periodically",
            "Added 1 volume of isopropanol per volume of gel slice",
            "Loaded 750µL of sample onto the spin column at a time, and spun at 13,000 RPM for a minute",
            "This was repeated until all the sample passed through the column",
            "Added 750µL of wash buffer to each sample, waited 3 minutes, and centrifuged again at the same parameters",
            "Discarded the supernatant and centrifuged once more to remove extra wash buffer",
            "Added the spin column to a fresh microfuge tube and used 30µL of elution buffer to elute the sample",
            "Placed in the 55°C oven for 5 minutes before centrifuging for optimal DNA yield",
          ])}
          {gap("10px")}
          <strong>Nanodrop</strong>
          {list([
            "The nanodrop was blanked with 1µL of elution buffer",
            "1µL of the samples were loaded on the nanodrop"
          ])}
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Sample</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Concentration</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">PUC19-1</td>
                  <td className="border border-gray-300 px-4 py-2">-1.2</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">gelE19-1</td>
                  <td className="border border-gray-300 px-4 py-2">1.8</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">gelE19-2</td>
                  <td className="border border-gray-300 px-4 py-2">0.2</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">gelE2-1</td>
                  <td className="border border-gray-300 px-4 py-2">-2.1</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">gelE2-2</td>
                  <td className="border border-gray-300 px-4 py-2">-5.1</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">gelE4-2</td>
                  <td className="border border-gray-300 px-4 py-2">-2.2</td>
                </tr>
              </tbody>
            </table>
          </div>
          {gap("10px")}
          <strong>PCR of pATEXP Plasmids</strong>
          {list([
            "25µL reactions were made in duplicate for pATEXP4 and pATEXP2",
            "Cycles were upped to 34X",
            "Combined extension/annealing time was increased because both plasmids are over 5kb",
            "Colony water was prepared by resuspending colonies of each plasmid into 15µL of molecular water until slightly cloudy",
          ])}
          <p>Recipe for PCR Reactions</p>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Reagent</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Volume for 25µL Reaction</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">FWD Primer</td>
                  <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">REV Primer</td>
                  <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Colony Water</td>
                  <td className="border border-gray-300 px-4 py-2">2.5µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Phusion Mastermix</td>
                  <td className="border border-gray-300 px-4 py-2">12.5µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Molecular Water</td>
                  <td className="border border-gray-300 px-4 py-2">7.5µL</td>
                </tr>
              </tbody>
            </table>
          </div>
          {gap("10px")}
          <p>PCR Reaction Conditions</p>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Step</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Temperature (°C)</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Time</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Initial Denaturation</td>
                  <td className="border border-gray-300 px-4 py-2">98</td>
                  <td className="border border-gray-300 px-4 py-2">1 minute 30 seconds</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Denaturation</td>
                  <td className="border border-gray-300 px-4 py-2">98</td>
                  <td className="border border-gray-300 px-4 py-2">10 seconds</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Extension/Annealing</td>
                  <td className="border border-gray-300 px-4 py-2">70.4</td>
                  <td className="border border-gray-300 px-4 py-2">4 minutes 30 seconds</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Final Extension</td>
                  <td className="border border-gray-300 px-4 py-2">72</td>
                  <td className="border border-gray-300 px-4 py-2">10 minutes</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Hold</td>
                  <td className="border border-gray-300 px-4 py-2">4</td>
                  <td className="border border-gray-300 px-4 py-2">Infinity</td>
                </tr>
              </tbody>
            </table>
          </div>
          {gap("10px")}
        </>
      ),
      outcomes: "Several bands were visible, but DNA extractions were low. There seems to be an issue with the DNA extraction kit, maybe it is expired. Additionally, the gel was viewed under UV light before gel extracting. This could potentially damage the DNA, leading to low concentrations."
    })}
  </>
);

const plasmidAmpContent12 = (
  <>
    {notebookEntry({
      researchers: "Rhyan McLean",
      objective: "To re-amplify the gelE fragments and PUC19 after having a low DNA yield previously in extraction.   ",
      experimentalSteps: (
        <>
          {list([
            "Reactions for gelE19 and gelE2 were run in duplicate, but just one gelE4 reaction was made (due to amount of mastermix available)",
            "Reaction for PUC19 was made in duplicate",
            "25µL reactions were made for all of them",
            "34 PCR cycles were ran for both",
          ])}
          <p>PCR Recipe for PUC19 and gelE Fragments</p>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Reagent</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Volume for 25µL Reaction</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">FWD Primer</td>
                  <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">REV Primer</td>
                  <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">DNA Fragment</td>
                  <td className="border border-gray-300 px-4 py-2">1µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Phusion Mastermix</td>
                  <td className="border border-gray-300 px-4 py-2">12.5µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Molecular Water</td>
                  <td className="border border-gray-300 px-4 py-2">9µL</td>
                </tr>
              </tbody>
            </table>
          </div>
          {gap("10px")}
          <p>PCR Reaction Conditions</p>
          <p>PUC19</p>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Step</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Temperature (°C)</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Time</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Initial Denaturation</td>
                  <td className="border border-gray-300 px-4 py-2">98</td>
                  <td className="border border-gray-300 px-4 py-2">45 seconds</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Denaturation</td>
                  <td className="border border-gray-300 px-4 py-2">98</td>
                  <td className="border border-gray-300 px-4 py-2">10 seconds</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Annealing/Extension</td>
                  <td className="border border-gray-300 px-4 py-2">71</td>
                  <td className="border border-gray-300 px-4 py-2">1 minute 30 seconds</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Final Extension</td>
                  <td className="border border-gray-300 px-4 py-2">72</td>
                  <td className="border border-gray-300 px-4 py-2">10 minutes</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Hold</td>
                  <td className="border border-gray-300 px-4 py-2">4</td>
                  <td className="border border-gray-300 px-4 py-2">Infinity</td>
                </tr>
              </tbody>
            </table>
          </div>
          {gap("10px")}
          <p>gelE (gelE19, gelE2, gelE4)</p>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Step</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Temperature (°C)</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Time</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Initial Denaturation</td>
                  <td className="border border-gray-300 px-4 py-2">98</td>
                  <td className="border border-gray-300 px-4 py-2">1 minute</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Denaturation</td>
                  <td className="border border-gray-300 px-4 py-2">98</td>
                  <td className="border border-gray-300 px-4 py-2">10 seconds</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Annealing/Extension</td>
                  <td className="border border-gray-300 px-4 py-2">70.7</td>
                  <td className="border border-gray-300 px-4 py-2">1 minute 30 seconds</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Final Extension</td>
                  <td className="border border-gray-300 px-4 py-2">72</td>
                  <td className="border border-gray-300 px-4 py-2">10 minutes</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Hold</td>
                  <td className="border border-gray-300 px-4 py-2">4</td>
                  <td className="border border-gray-300 px-4 py-2">Infinity</td>
                </tr>
              </tbody>
            </table>
          </div>
          {gap("10px")}
        </>
      ),
      outcomes: "PCR reactions were completed and stored in the -20C freezer for future gel extraction."
    })}
  </>
);

const plasmidAmpContent13 = (
  <>
    {notebookEntry({
      researchers: "Rhyan McLean, Aadila Zakir Hussain, Moby Hall ",
      objective: "Rerun the PCR of the pATEXP plasmids to prepare it for gel extraction on Monday.",
      protocol: "https://www.neb.com/en/-/media/nebus/files/manuals/manuale0555.pdf?rev=627d55764b62404e9bf1a0526034f173&hash=DFACB338D5D2B1F1799FABE40FFECBB5#:~:text=The%20Q5%20High-Fidelity%202X%20Master%20Mix%20offers%20robust%2C,template%20for%20robust%20amplification%2C%20regardless%20of%20GC%20content.",
      experimentalSteps: (
        <>
          <p>Making of Colony Water</p>
          {list([
            "Added 15µL of PCR water to a PCR tube",
            "Scooped up a few colonies using a pipette tip, and mixed in the water until cloudy"
          ])}
          <strong>PCR of Plasmids</strong>
          <p>Recipe for PCR</p>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Reagent</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Volume for 25µL Reaction</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">FWD Primer</td>
                  <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">REV Primer</td>
                  <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Molecular Water</td>
                  <td className="border border-gray-300 px-4 py-2">7.5µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Q5 Mastermix</td>
                  <td className="border border-gray-300 px-4 py-2">12.5µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Colony Water</td>
                  <td className="border border-gray-300 px-4 py-2">2.5µL</td>
                </tr>
              </tbody>
            </table>
          </div>
          {list([
            "Today we are using Q5 Mastermix (ran out of Phusion)",
            "pATEXP4 and pATEXP2 primers annealing temps are 72°C",
            "pATEXP2 is 5978 bp and pATEXP4 is 5652 bp",
            "34 cycles were run on the PCR",
          ])}
          {gap("10px")}
          <p>PCR Conditions</p>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Step</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Temperature (°C)</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Time</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Initial Denaturation</td>
                  <td className="border border-gray-300 px-4 py-2">98</td>
                  <td className="border border-gray-300 px-4 py-2">45 seconds</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Denaturation</td>
                  <td className="border border-gray-300 px-4 py-2">98</td>
                  <td className="border border-gray-300 px-4 py-2">10 seconds</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Annealing/Extension</td>
                  <td className="border border-gray-300 px-4 py-2">72</td>
                  <td className="border border-gray-300 px-4 py-2">4.5 minutes</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Final Extension</td>
                  <td className="border border-gray-300 px-4 py-2">72</td>
                  <td className="border border-gray-300 px-4 py-2">2 minutes</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Hold</td>
                  <td className="border border-gray-300 px-4 py-2">4</td>
                  <td className="border border-gray-300 px-4 py-2">Infinity</td>
                </tr>
              </tbody>
            </table>
          </div>
          {gap("10px")}
        </>
      ),
      outcomes: "PCR reactions were made and stored at -20C for gel extraction Monday."
    })}
  </>
);

const plasmidAmpContent14 = (
  <>
    {notebookEntry({
      researchers: "Rhyan McLean",
      objective: "To visualize the PCR reactions on a gel, and to gel extract them.",
      protocol: "https://www.qiagen.com/us/resources/resourcedetail?id=a72e2c07-7816-436f-b920-98a0ede5159a&lang=en",
      experimentalSteps: (
        <>
          <strong>Preparation of the Gel</strong>
          {list([
            "Made 1% gel with 1g of agarose and 100mL of 1X TAE buffer",
            "Added 5µL of Redsafe dye",
            "Ran samples on a gel at 110V",
            "Order of samples (left-right):"
          ])}
          <p>Top Row:</p>
          {list([
            "1KB Quickload ladder",
            "Not ours",
            "Not ours",
            "Not ours",
            "Not ours",
            "gelE19",
            "gelE19",
            "gelE2",
            "gelE2",
            "gelE4"
          ])}
          <p>Bottom Row:</p>
          {list([
            "1KB Quickload ladder",
            "PUC19",
            "PUC19",
            "pATEXP2",
            "pATEXP2",
            "pATEXP4",
            "pATEXP4"
          ])}
          <div className="flex flex-row items-center justify-center gap-4">
            <div className="flex flex-col items-center">
              <img
                src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/plasmidamp7.webp"
                alt="Photo 7"
                className="w-50 h-auto rounded-lg shadow-md"
              />
            </div>
          </div>
          {gap("10px")}
          <strong>Gel Extraction</strong>
          {list([
            "gelE19, gelE2, and PUC19 all had amplification and were extracted",
            "Since samples were done in duplicate, they were combined for gel extraction",
            "1mL of QG buffer was added to each sample",
            "These samples were incubated at 55°C for 10 minutes, until the gel slices dissolved",
            "Each sample had 300µL of isopropanol added to it, and was mixed by inversion",
            "800µL of each sample was loaded onto a spin column and spun at 13,000 rpm for 1 minute",
            "Flow through was discarded, the rest of the sample was loaded onto the spin column and centrifuged again",
            "Next, 750µL buffer PE was added to each sample, this was let stand for 2 minutes before being centrifuged",
            "Flow through was discarded, and an additional centrifuge was done to get rid of additional wash buffer",
            "After this, the column was placed in a microfuge tube, and 30µL of elution buffer was added. These samples were placed in the 55°C oven for 5 minutes (to increase DNA yield)",
            "After this incubation period, the samples were centrifuged one final time to elute the DNA from the column"
          ])}
          <strong>Nanodrop</strong>
          {list([
            "1µL of samples were loaded on the nanodrop",
            "Buffer EB was used as a blank"
          ])}
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Sample</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Concentration (ng/µL)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">gelE19</td>
                  <td className="border border-gray-300 px-4 py-2">18.1</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">gelE2</td>
                  <td className="border border-gray-300 px-4 py-2">14.7</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">PUC19</td>
                  <td className="border border-gray-300 px-4 py-2">11.7</td>
                </tr>
              </tbody>
            </table>
          </div>
          {gap("10px")}
        </>
      ),
      outcomes: "Two strong bands where expected were seen for gelE19, and one for gelE2. PUC19 has weak bands too. These were successfully gel extracted. Gibson assembly can be performed for our PUC19 plasmid."
    })}
  </>
);

const plasmidAmpContent15 = (
  <>
    {notebookEntry({
      researchers: "Olivera Gojsevic and Rhyan McLean ",
      objective: "To try to amplify the fragments that were not able to be amplified previously for use in Gibson last month (gelE4 fragment and gelE2 fragment). ",
      protocol: "https://www.neb.com/en-ca/protocols/2012/12/07/protocol-for-q5-high-fidelity-2x-master-mix-m0492",
      experimentalSteps: (
        <>
        {list([
          "Going to increase the primer concentration this time, and add 2.5µL of each primer instead of 1.25µL to see if a higher amount of amplification will be seen",
          "Created reactions in duplicate for gelE2 primers and gelE4 primers with the gelE fragments",
        ])}
        <p>Recipe for PCR Reactions</p>
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Reagent</th>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Volume for 25µL Reaction</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Q5 2X Mastermix</td>
                <td className="border border-gray-300 px-4 py-2">12.5µL</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">FWD Primer</td>
                <td className="border border-gray-300 px-4 py-2">2.5µL</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">REV Primer</td>
                <td className="border border-gray-300 px-4 py-2">2.5µL</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Molecular Water</td>
                <td className="border border-gray-300 px-4 py-2">6.5µL</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">DNA Template</td>
                <td className="border border-gray-300 px-4 py-2">1µL</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>Conditions for PCR Reactions</p>
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 rounded-lg">
            <thead className="bg-gray-50">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Step</th>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Temperature (°C)</th>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Time</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Initial Denaturation</td>
                <td className="border border-gray-300 px-4 py-2">98</td>
                <td className="border border-gray-300 px-4 py-2">30 seconds</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Denaturation</td>
                <td className="border border-gray-300 px-4 py-2">98</td>
                <td className="border border-gray-300 px-4 py-2">10 seconds</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Annealing/Extension</td>
                <td className="border border-gray-300 px-4 py-2">72</td>
                <td className="border border-gray-300 px-4 py-2">40 seconds</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Final Extension</td>
                <td className="border border-gray-300 px-4 py-2">72</td>
                <td className="border border-gray-300 px-4 py-2">2 minutes</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-4 py-2">Hold</td>
                <td className="border border-gray-300 px-4 py-2">4</td>
                <td className="border border-gray-300 px-4 py-2">Infinity</td>
              </tr>
            </tbody>
          </table>
        </div>
        {list([
          "Did a combined annealing and extension times because the Tm of the primers are 72 for both of them",
          "Did 34 cycles"
        ])}
        <strong>Making a Gel</strong>
        {list([
          "made a 1% SYBR safe gel with 1X TAE buffer, to load the PCR products on",
          "Stored in the fridge overnight for later use"
        ])}
        {gap("10px")}
        </>
      ),
      outcomes: "PCR run was successful, the products were stored to run on a gel later."
    })}
  </>
);

const plasmidAmpContent16 = (
  <>
    {notebookEntry({
      researchers: "Olivera Gojsevic, Emily Leung, Rhyan McLean",
      objective: "To troubleshoot the PCR amplification of the pATEXP plasmids, as well as visualize these reactions and the previous gelE PCR reactions on an agarose gel.",
      protocol: "https://www.qiagen.com/us/resources/resourcedetail?id=a72e2c07-7816-436f-b920-98a0ede5159a&lang=en",
      experimentalSteps: (
        <>
          <p>August 14, 2025</p>
          <strong>PCR Reactions</strong>
          <p>Recipe for PCR</p>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300 rounded-lg">
              <thead className="bg-gray-50">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Reagent</th>
                  <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Volume for 25µL PCR Reaction</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Colony Water</td>
                  <td className="border border-gray-300 px-4 py-2">2.5µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">FWD Primer</td>
                  <td className="border border-gray-300 px-4 py-2">2.5µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">REV Primer</td>
                  <td className="border border-gray-300 px-4 py-2">2.5µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Q5 Mastermix</td>
                  <td className="border border-gray-300 px-4 py-2">12.5µL</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">Molecular Water</td>
                  <td className="border border-gray-300 px-4 py-2">5µL</td>
                </tr>
              </tbody>
            </table>
          </div>
          {list([
            "Reactions were prepared in duplicate",
            "Colony water was prepared by adding 10µL of molecular water to PCR tubes and adding a few colonies of each plasmid until slightly cloudy",
            "34 cycles were run on the thermalcycler",
            "Increased primer amount was a technique used for this experiment as well"
          ])}
          {gap("10px")}
          <strong>Gel Electrophoresis</strong>
          {list([
            "Ran the gel created on Tuesday for 35 minutes at 110V for the gelE PCR products",
            "5µL 6X loading dye was added to each sample, and the whole 30µL reaction was loaded",
            "The gelE4 fragments were successfully visualized"
          ])}
          {gap()}
          <p>August 16, 2025</p>
          <strong>Gel of pATEXP2 and pATEXP4</strong>
          <p>A 1% redsafe gel was ran at 110V.</p>
          <p>Samples (left-right)</p>
          {list([
            "1kb ladder",
            "pATEXP2",
            "pATEXP2",
            "pATEXP4",
            "pATEXP4"
          ])}
          <div className="flex flex-row items-center justify-center gap-4">
            <div className="flex flex-col items-center">
              <img
                src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/plasmidamp8.webp"
                alt="Photo 8"
                className="w-50 h-auto rounded-lg shadow-md"
              />
            </div>
          </div>
          <p>The nanodrop concentrations were as follows:</p>
          <p>gelE4 fragment → 8.2ngµL</p>
          <p>pATEXP2 → 42.2ng/µL</p>
          <p>pATEXP4 → 3.1ng/µL</p>
          {gap("10px")}
          <strong>Gel Extraction</strong>
          {list([
            "Since samples were done in duplicate, both pieces were combined for gel extraction",
            "1 mL of QG buffer was added to each sample",
            "These samples were incubated at 50°C for 10 minutes, until the gel slices dissolved",
            "Each sample had 300µL of isopropanol added to it, and was mixed by inversion",
            "800µL of each sample was loaded onto a spin column and spun at 13,000 rpm for 1 minute",
            "Flow through was discarded, the rest of the sample was loaded onto the spin column and centrifuged again",
            "Next, 750µL buffer PE was added to each sample, this was let stand for 2 minutes before being centrifuged",
            "Flow through was discarded, and an additional centrifuge was done to get rid of additional wash buffer",
            "After this, the column was placed in a microfuge tube, and 30µL of elution buffer was added. These samples were placed in the 50°C oven for 5 minutes (to increase DNA yield)",
            "After this incubation period, the samples were centrifuged one final time to elute the DNA from the column"
          ])}
          {gap("10px")}
        </>
      ),
      outcomes: "pATEXP2 and pATEXP4 were successfully amplified, as well as the gelE4 fragment. These samples were saved in the -20 freezer for further use. Increased primer concentration worked well for amplifying fragments that could previously not be visualized."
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
          title: "Sequencing of pATEXP Plasmids",
          date: "June 24, 2025",
          content: plasmidSeqContent1,
        },
        {
          title: "Continued Culturing",
          date: "July 10, 2025",
          content: plasmidSeqContent2,
        },
        {
          title: "Miniprep of Plasmids",
          date: "July 14, 2025",
          content: plasmidSeqContent3,
        },
        {
          title: "Sequencing Preparation",
          date: "August 6, 2025",
          content: plasmidSeqContent4,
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
          title: "Resuspension of Primers & PCR Amplification of pATEXP plasmids",
          date: "June 26, 2025",
          content: plasmidAmpContent1,
        },
        {
          title: "Gel Confirmation of pATEXP Plasmids",
          date: "June 27, 2025",
          content: plasmidAmpContent2,
        },
        {
          title: "Redo PCR Amplification of pATEXP Plasmids",
          date: "June 28, 2025",
          content: plasmidAmpContent3,
        },
        {
          title: "Nanodrop of PCR and Gel",
          date: "June 29, 2025",
          content: plasmidAmpContent4,
        },
        {
          title: "Re-run of the pAT plasmid gel",
          date: "July 2, 2025",
          content: plasmidAmpContent5,
        },
        {
          title: "Preparation of TE Buffer",
          date: "July 3, 2025",
          content: plasmidAmpContent6,
        },
        {
          title: "PCR Amplification of GelE Fragment",
          date: "July 3, 2025",
          content: plasmidAmpContent7,
        },
        {
          title: "Gel Visualization of GelE Fragments and Plasmids",
          date: "July 4, 2025",
          content: plasmidAmpContent8,
        },
        {
          title: "Re-run of all PCRs and Gels",
          date: "July 6, 2025",
          content: plasmidAmpContent9,
        },
        {
          title: "Optimization of GelE Fragments PCR and PUC19",
          date: "July 7, 2025",
          content: plasmidAmpContent10,
        },
        {
          title: "Optimization of PCR for Plasmids",
          date: "July 8, 2025",
          content: plasmidAmpContent11,
        },
        {
          title: "PCR Amplification of GelE Fragments and PUC19",
          date: "July 10, 2025",
          content: plasmidAmpContent12,
        },
        {
          title: "Re-run of pATEXP PCR Samples",
          date: "July 12, 2025",
          content: plasmidAmpContent13,
        },
        {
          title: "Gel Extraction of Samples",
          date: "July 14, 2025",
          content: plasmidAmpContent14,
        },
        {
          title: "PCR Amplification of GelE Fragments Continued",
          date: "August 12, 2025",
          content: plasmidAmpContent15,
        },
        {
          title: "Amplification of pATEXP Plasmids Optimization",
          date: "August 14-16, 2025",
          content: plasmidAmpContent16,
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
