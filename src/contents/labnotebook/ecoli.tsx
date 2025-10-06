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

function EcoliSubPage({
  title,
  dateRange,
  imageSvg,
  items,
  onBack,
}: EcoliSubPageProps) {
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
        objective:
          "The objective is phage propagation and preparation. Whitelisted E.coli phages were donated to the team from the Maxwell Lab in Toronto. Propagation was done to increase concentration, as well as genomic extractions and digestions to ensure the correct phages were obtained. ",
        protocol:
          "https://cpt.tamu.edu/wordpress/wp-content/uploads/2018/09/Phage-DNA-Extraction-by-PhenolChloroform-Protocol.pdf",
        protocolNotes:
          "Steps 2&3 of this protocol were used with slight modifications.",
        experimentalSteps: (
          <>
            <p>
              Setup λpir O/N to propagate the new phages that Landon gave today.
              100uL of the following <em>E. coli</em> (DH5α λpir) phages were
              aliquoted:
            </p>
            {gap("10px")}
            {list(["T2, T4, T7, P1 (2 versions of it), ΦX174, λ"])}
            {gap("10px")}
            <p>To then propagate, in 7 separate tubes:</p>
            {gap("10px")}
            {list([
              "5mL of LB",
              "200uL of λpir O/N",
              "5uL of the 100uL phage stock",
            ])}
            {gap("10px")}
            <p>
              For a control, in another tube 5mL of LB and 200uL of the λpir O/N
              were added. This control will help in determining if the
              propagation was successful and that there's no phage contamination
              (i.e. pipette errors), once the phage spotting assay is conducted
              tomorrow.
            </p>
            {gap("10px")}
            <p>
              Labelled the tubes with the phage that it consists of, and the
              control. Put it in the 37°C shaker.
            </p>
            {gap("20px")}
            <p>
              Yesterday various <em>E. coli</em> + Phage O/N's were setup of…
            </p>
            {gap("10px")}
            {list(["T2, T4, T7, P1 (2 versions of it), ΦX174, λ"])}
            {gap("10px")}
            <p>
              The cultures looked darker and there were some wispy string of
              cells/dead cells at the bottom of the tube.
            </p>
            {gap("10px")}
            <p>
              To remove any remaining bacterial contamination, transferred the
              5mL culture into 5mL Eppendorf tubes, for each of the 8 tubes.
              Cells were pelleted by centrifuging them at max RCF for 3mins.
              After the centrifugation, the supernatant was filter sterilized of
              the spun down <em>E. coli</em> + Phage, through a 5mL syringe and
              25mm PES filter.
            </p>
            {gap("10px")}
            <p>
              In a 96-well plate, prepared 1:10 serial dilutions of the phages.
            </p>
            {gap("20px")}
            <div className="flex flex-col items-center gap-4">
              <div className="flex flex-col items-center">
                <img
                  src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/phageprep1.webp"
                  alt="Photo 1"
                  className="w-64 h-auto rounded-lg shadow-md"
                />
                <p className="text-sm text-gray-600 mt-2 text-center">
                  In row A is 100uL of the concentrated phage stock, and the
                  rows following are serial 1:10 dilutions, 90uL LB and 10uL of
                  the well before it.
                </p>
              </div>
              <div className="flex flex-col items-center">
                <img
                  src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/phageprep2.webp"
                  alt="Photo 2"
                  className="w-64 h-auto rounded-lg shadow-md"
                />
                <p className="text-sm text-gray-600 mt-2 text-center">
                  The 1.5mL is the original phage stock from Landon. The big 5mL
                  Eppendorf tubes are my propagated phages.
                </p>
              </div>
            </div>
            {gap("20px")}
            <p>
              <strong>DH5α λpir - Double overlay + Phage spotting assay</strong>
            </p>
            {gap("10px")}
            <p>Conducted the double overlay technique for 2 plates…</p>
            {gap("10px")}
            {list([
              "Poured 3mL LB + 150uL O/N in a red capped tube (kept at 55°C) onto a LB thick plate, swirled plate around to form a lawn",
              "let the lawns dry for ~5mins",
              "Phage spotting assay:",
              "Spotted 2uL of the 8 propagated phages (diluted in 96-well plates)",
              "Put in 37°C incubator",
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
        protocol:
          "https://cpt.tamu.edu/wordpress/wp-content/uploads/2018/09/Phage-DNA-Extraction-by-PhenolChloroform-Protocol.pdf",
        protocolNotes:
          "Steps 2&3 of this protocol were used with slight modifications.",
        experimentalSteps: (
          <>
            {list(["Titred phages: T2, T4, T7, P1, λvir, ΦX174"])}
            <div className="flex flex-col items-center">
              <img
                src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/phageprep3.webp"
                alt="Photo 1"
                className="w-64 h-auto rounded-lg shadow-md"
              />
            </div>
            {formatList([
              makeListObject("Followed STEP 2-3 from protocol above", [
                makeListObject(
                  "Tripled the volumes, to ensure there's enough sample volume for possible sequencing and digestions",
                ),
                makeListObject(
                  "Eluted final volume to 20uL with dH2O + nanodropped samples",
                ),
              ]),
              makeListObject(
                "Ran a 1% agarose gel (Load L→R), loaded 2uL of samples:",
                [
                  makeListObject("1Kb DNA Ladder"),
                  makeListObject("λvir"),
                  makeListObject("P1"),
                  makeListObject("ΦX174"),
                  makeListObject("T2"),
                  makeListObject("T4"),
                  makeListObject("T7"),
                ],
              ),
            ])}
            <p>
              λvir and ΦX174 seem to have a very low concentration, due to its
              faint band. The highly concentrated portions at the bottom, seem
              to look like DNAse contamination or even degradation. Landon
              suggested to leave the samples @ RT overnight, possibly all of the
              plasmid didn't resuspend (?) or dH2O might've been contaminated.
            </p>
            {list([
              "The bright banded genomes: P1, T2, T4, & T7 → only use 4uL for the digestion",
              "The faint banded genomes: λvir, ΦX174 → use 8uL for the digestion",
            ])}
            <div className="flex flex-col items-center">
              <img
                src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/phageprep4.webp"
                alt="Photo 2"
                className="w-64 h-auto rounded-lg shadow-md"
              />
            </div>
            <p>
              <strong>Phage Genome Digestions</strong>
            </p>
            {gap("10px")}
            {list([
              "Inserted genome FASTA sequences into SnapGene to simulate 1% agarose (1 Kb DNA Ladder - Froggabio) gel RE digestions:",
            ])}
            {gap("10px")}
            <p>
              T4 & T2 have methylated sites; meaning that GC-rich enzymes will
              not cut properly. So Landon suggested to look into Amy's genome
              extractions/enzymes to find AT-rich enzymes…
            </p>
            <div className="flex flex-col items-center">
              <iframe
                src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/phageprep5.pdf"
                className="w-full h-96 rounded-lg shadow-md border-0"
                title="Phage Preparation PDF"
              />
            </div>
          </>
        ),
      })}
    </>
  );

  const phagePrepContent3 = (
    <>
      {notebookEntry({
        researchers: "Mahnoor Butt",
        objective:
          "Continuation from previous day to verify with genome digestions.",
        protocol:
          "https://cpt.tamu.edu/wordpress/wp-content/uploads/2018/09/Phage-DNA-Extraction-by-PhenolChloroform-Protocol.pdf",
        protocolNotes:
          "Steps 2&3 of this protocol were used with slight modifications.",
        experimentalSteps: (
          <>
            <p>
              From yesterday, chose different RE sites to cut the extracted
              genomes with to observe different banding patterns, which
              essentially would prove if the phages are correct
            </p>
            {gap("10px")}
            <p>Setup RE digestions in 1.5mL microfuge tubes:</p>
            {gap("10px")}
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Phage
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      RE to cut with
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Phage vol. to add (uL)
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      RE vol. (uL)
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      rCutSmart (uL)
                    </th>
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
              "P1",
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
                <p className="text-sm text-gray-600 mt-2 text-center">
                  Lanes 1: λvir, 2: P1, 3: ΦX174, 4: T2, 5: T4, 6: T7
                </p>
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
                <p className="text-sm text-gray-600 mt-2 text-center">
                  Cut 3rd lane of the gel
                </p>
              </div>
              <div className="flex flex-col items-center">
                <img
                  src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/phageprep9.webp"
                  alt="Photo 4"
                  className="w-64 h-auto rounded-lg shadow-md"
                />
                <p className="text-sm text-gray-600 mt-2 text-center">
                  Cut the bottom bright part, to increase the brightness of the
                  image
                </p>
              </div>
            </div>
            {gap("10px")}
            <p>
              Conclusions: T7, T4, T2, and P1 are successful in their
              digestions, and the banding pattern is observed.
            </p>
            {gap("10px")}
            <p>
              Retrying ΦX174 and λvir was still unsuccessful, even after trying
              new reagents. Supervisor confirmed that the morphology for λvir
              from the phage spotting is fine, so that phage is fine to take.
              ΦX174 however would need to be PEG precipitated to increase its
              concentration then genome extracted to prove that its ΦX174. Will
              probably sequence after. For now λvir, PI, T2, T4, and T7 can go
              to the iGEM lab!
            </p>
          </>
        ),
        outcomes:
          "Six out of seven tested phages are good to use for the phage cocktail, ΦX174 still has concentration issues. Phages were transported in 6 1.5mL microfuge tubes (for a concentration of 1mL/phage), inside of a 50mL falcon tube, and stored in a bag for safety in the 4C fridge. Future steps are to incorporate the phages into the hydrogel.",
      })}
    </>
  );

  // Sequencing of Plasmids Content Pages (4 Total)

  const plasmidSeqContent1 = (
    <>
      {notebookEntry({
        researchers: "Rhyan McLean",
        objective:
          "The goal is to perform Nanopore sequencing of the two plasmids, pATEXP4 and pATEXP2, to confirm the plasmid map is as expected. These plasmids were obtained by Aranksha Thakor and Jasper Che, a student advisor of our project, and previous co-op.  ",
        protocol:
          "https://www.qiagen.com/pk/resources/download.aspx?id=331740ca-077f-4ddd-9e5a-2083f98eebd5&lang=en",
        protocolNotes:
          "Also used: https://nanoporetech.com/document/genomic-dna-by-ligation-sqk-lsk114",
      })}
      <strong>Plasmid Maps</strong>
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
      <strong>Growing Samples</strong>
      {list([
        "On Tetracycline 20 agar plates, the streak method was used to streak out pATEXP2 and pATEXP4 in duplicate. One plate will be saved for PCR and Gibson (see PCR amplification of pATEXP plasmids) and the other is for sequencing prep.",
      ])}
    </>
  );

  const plasmidSeqContent2 = (
    <>
      {list([
        "Two overnight cultures were made with 5mL sterile LB and 5µL of Tet in test tubes",
        "These were each inoculates with a few colonies of each plasmids",
        "Cultured were put in the 37°C shaking incubator overnight.",
        "These were taken out July 11th and stored in the fridge in 15µL Falcon tubes for future miniprep",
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
        "Samples were then stored at -20°C for future sequencing preparation",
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
        "This sample was loaded onto the flow cell and ran",
      ])}
      {gap("10px")}
      <strong>Outcomes:</strong>
      <p>
        Unfortunately, the computer that was running the sequencing had an error
        midway through the run and could not accommodate the space for the run,
        so it failed and we were not able to obtain the sequencing results.
      </p>
    </>
  );

  // Amplification of Plasmids and Fragments Content Pages (16 Total)

  const plasmidAmpContent1 = (
    <>
      {notebookEntry({
        researchers:
          "Rhyan McLean, Aadila Zakir Hussain, Sharujan Satheeswaran, Moby Hall, Hannah Tao, Alexandra D'Souza",
        objective:
          "The goal of this lab session is to resuspend the Gibson primers ordered from IDT, as well as PCR amplification of the pATEXP2 and pATEXP4 plasmids.",
        protocol:
          "https://www.notion.so/Resuspension-of-Primers-PCR-Amplification-of-pATEXP-plasmids-June-26-23da162d02968048b54ef070f78300ea?source=copy_link#23da162d029680a9841ceac0a36f3ce4",
        experimentalSteps: (
          <>
            <p>
              <strong>Resuspension of Primers</strong>
            </p>
            {list([
              "Each primer was rehydrated with molecular water according to it's IDT sheet, pipetting to resuspend",
              "Dilute primer stocks were made in microfuge tubes",
              "These included 10µL of resuspended primer to each tube, and 90µL of molecular water for a 1:10 dilution",
              "Primers were stored at -20°C for further use",
            ])}
            {gap("10px")}
            <p>
              <strong>PCR Amplification of Plasmids</strong>
            </p>
            {list([
              "Colony water was made for each of the pATEXP plasmids by mixing 2-3 small colonies from the Tet20 plates into 15µL of molecular water",
              "Recipe for 25µL PCR reaction",
            ])}
            {gap("10px")}
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Reagent
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Volume (µL)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Q5 Mastermix
                    </td>
                    <td className="border border-gray-300 px-4 py-2">12.5</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Colony Water
                    </td>
                    <td className="border border-gray-300 px-4 py-2">2.5</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Molecular Water
                    </td>
                    <td className="border border-gray-300 px-4 py-2">5</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      FWD Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">2.5</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      REV Primer
                    </td>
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
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Step
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Time
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Temperature
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Initial Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      5 minutes
                    </td>
                    <td className="border border-gray-300 px-4 py-2">94°C</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      1 minute
                    </td>
                    <td className="border border-gray-300 px-4 py-2">94°C</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Annealing
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      3 minutes
                    </td>
                    <td className="border border-gray-300 px-4 py-2">57°C</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      30 seconds
                    </td>
                    <td className="border border-gray-300 px-4 py-2">72°C</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Final Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      2 minutes
                    </td>
                    <td className="border border-gray-300 px-4 py-2">72°C</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Final Hold
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      infinity
                    </td>
                    <td className="border border-gray-300 px-4 py-2">4°C</td>
                  </tr>
                </tbody>
              </table>
            </div>
            {gap("10px")}
          </>
        ),
        outcomes:
          "The PCR was completed for both pATEXP plasmids and the primers were resuspended. These need to be validated on a gel, and gel extracted.",
      })}
    </>
  );

  const plasmidAmpContent2 = (
    <>
      {notebookEntry({
        researchers: "Rhyan McLean, Timea Siket, Aadila Zakir Hussain",
        objective:
          "The goal is to confirm the amplification of the PCR from yesterday so that it can be gel extracted.",
        experimentalSteps: (
          <>
            <p>
              <strong>Preparing the Gel</strong>
            </p>
            {list([
              "1g of agarose was weighed and added to a 250mL flask",
              "100mL of 1X TBE buffer was added and the solution was microwaved for 2 minutes, stirring periodically, until the agarose was dissolved",
              "5µL of Redsafe gel stain was added to the 1% gel and gel was poured and left to solidify",
            ])}
            {gap("10px")}
            <p>
              <strong>Loading the Gel</strong>
            </p>
            {list([
              "Once the gel was solidified, it was placed in the rig with 1X TBE",
              "Using the PCR products, 5µL of 6X loading dye was added (PCR products were 25µL in volume), for a total of 30µL",
              "Since the wells were shallow, the PCR reactions were split in half. 15µL was loaded into two wells for the two samples (pATEXP2 and pATEXP4)",
              "The 1kb plus ladder from NEB was used",
              "The gel was run at 130V for approximately 45 minutes",
            ])}
          </>
        ),
        outcomes:
          "The PCR needs to be redone. Nothing showed on the gel (including the ladder). One conclusion is that the extension and annealing steps from the previous lab session were reversed. The next is that something is wrong with the lab buffer, as it was hot when electrophoresis was conducted, as well at the voltage box was varying in voltage.",
      })}
    </>
  );

  const plasmidAmpContent3 = (
    <>
      {notebookEntry({
        researchers: "Aadila Zakir Hussain, Timea Siket",
        objective:
          "The objective is to re run the colony PCR of pATEXP plasmids to get it to amplify, using different conditions.",
        protocol:
          "https://www.neb.com/en-ca/protocols/2012/09/13/protocol-for-taq-2x-master-mix-m0270",
        experimentalSteps: (
          <>
            {list([
              "Colony water for each of the plasmids was created by mixing 2 small colonies into 50µL of molecular water",
              "The PCR reaction was set up according to the table below:",
            ])}
            {gap("10px")}
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Reagent
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Volume for 25µL Reaction
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Volume for 50µL Reaction
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      FWD Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">0.5 µL</td>
                    <td className="border border-gray-300 px-4 py-2">1 µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      REV Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">0.5 µL</td>
                    <td className="border border-gray-300 px-4 py-2">1 µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Colony Water
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      1.67 µL
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      3.34 µL
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      OneTaq 2X MasterMix with Standard Buffer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      12.5 µL
                    </td>
                    <td className="border border-gray-300 px-4 py-2">25 µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Molecular Water
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      9.83 µL
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      19.66 µL
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {gap("10px")}
            {list([
              "A 50 µL reaction was made for pATEXP2 and pATEXP4, these were halved to make 2 25µL replicate PCR reactions",
              "There was also a no template control made using the pAT-4 primers, master mix, and the colony water volume replaced with molecular water",
              "The PCR reaction conditions were as follows (30 cycles):",
            ])}
            {gap("10px")}
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Step
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Time
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Temperature
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Initial Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      5 minutes
                    </td>
                    <td className="border border-gray-300 px-4 py-2">95°C</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      30 seconds
                    </td>
                    <td className="border border-gray-300 px-4 py-2">95°C</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Annealing
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      45 seconds
                    </td>
                    <td className="border border-gray-300 px-4 py-2">57°C</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      6.42 minutes
                    </td>
                    <td className="border border-gray-300 px-4 py-2">68°C</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Final Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      5 minutes
                    </td>
                    <td className="border border-gray-300 px-4 py-2">68°C</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Hold</td>
                    <td className="border border-gray-300 px-4 py-2">
                      infinity
                    </td>
                    <td className="border border-gray-300 px-4 py-2">4°C</td>
                  </tr>
                </tbody>
              </table>
            </div>
            {gap("10px")}
            <p>Extension time was calculated according to 1 minute per kb</p>
          </>
        ),
        outcomes: "Need to validate these PCR results on a gel",
      })}
    </>
  );

  const plasmidAmpContent4 = (
    <>
      {notebookEntry({
        researchers:
          "Rhyan McLean, Moby Hall, Timea Siket, Aadila Zakir Hussain, Douglas Moulton, Olivera Gojsevic, Mahnoor Butt, Izzy D'Costa",
        objective:
          "To remake the buffers used for electrophoresis that were previously thought to cause issues, and to run a gel of the PCR samples that were prepared yesterday after nanodropping",
        experimentalSteps: (
          <>
            <p>
              <strong>Nanodrop of Samples</strong>
            </p>
            {list([
              "Molecular water was used as a blank for the nanodrop",
              "Nanodrop values were as follows:",
              "pATEXP4-1 599.4 ng/µL",
              "pATEXP4-2 491.7 ng/µL",
              "pATEXP2-1 428.6 ng/µL",
              "pATEXP2-2 374.9 ng/µL",
              "Negative control -150",
            ])}
            {gap("10px")}
            <p>
              <strong>Buffer Preparation</strong>
            </p>
            {list([
              "TBE buffer was also remade, due to old buffer not working very well",
              "The recipe was: 54g Tris base, 27.5g boric acid, 20 mL 0.5M EDTA (pH 8.0)",
              "Tris base was dissolved in 800mL of DI water",
              "Then, boric acid and EDTA were added",
              "The solution was topped up with DI water to 1L",
              "The EDTA solution was autoclaved after making, and pHed",
              "a 5X TBE stock was made and a 1X stock, and the 1X stock was PHed to a value of 8.3",
            ])}
            {gap("10px")}
            <p>
              <strong>Gel Electrophoresis</strong>
            </p>
            {list([
              "A smaller rig was used this time",
              "The 1X gel was made with 0.5g agarose, 50mL of 1X TBE buffer",
              "Solution was microwaved until the agarose was dissolved, and then 2.5µL of redsafe dye was added",
            ])}
            {gap("10px")}
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-4">
              <p className="text-yellow-800">
                <strong>Note:</strong> 50ng is the recommended amount for
                visualization, so 1:10 dilutions were prepared for each sample
                to make concentrations of 59.9, 49.2, 42.9, and 37.5, to avoid
                adding extremely small volumes.
              </p>
            </div>
            <p>Samples were prepared according to the table below</p>
            {gap("10px")}
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Sample
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      DNA Concentration
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Dilution Concentration
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Volume to add (µL)
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Volume of dye (µL)
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Volume of Water (µL)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      pATEXP2-1
                    </td>
                    <td className="border border-gray-300 px-4 py-2">374.9</td>
                    <td className="border border-gray-300 px-4 py-2">37.5</td>
                    <td className="border border-gray-300 px-4 py-2">1.33</td>
                    <td className="border border-gray-300 px-4 py-2">1.67</td>
                    <td className="border border-gray-300 px-4 py-2">7.00</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      pATEXP2-2
                    </td>
                    <td className="border border-gray-300 px-4 py-2">428.6</td>
                    <td className="border border-gray-300 px-4 py-2">42.9</td>
                    <td className="border border-gray-300 px-4 py-2">1.17</td>
                    <td className="border border-gray-300 px-4 py-2">1.67</td>
                    <td className="border border-gray-300 px-4 py-2">7.16</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      pATEXP4-1
                    </td>
                    <td className="border border-gray-300 px-4 py-2">591.7</td>
                    <td className="border border-gray-300 px-4 py-2">49.2</td>
                    <td className="border border-gray-300 px-4 py-2">1.02</td>
                    <td className="border border-gray-300 px-4 py-2">1.67</td>
                    <td className="border border-gray-300 px-4 py-2">7.31</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      pATEXP4-2
                    </td>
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
        outcomes:
          "The gel was made successfully, but nothing showed on the gel, only the ladder slightly when the UV was turned up high",
      })}
    </>
  );

  const plasmidAmpContent5 = (
    <>
      {notebookEntry({
        researchers: "Rhyan McLean",
        objective:
          "The purpose was to re-analyze the gel using different reagents and a higher concentration of DNA from the June 29th PCR reactions.",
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
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Sample Name
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Concentration (ng/µL)
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Diluted Concentration (ng/µL)
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      DNA Added (µL)
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Water Added (µL)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      pATEXP4-1
                    </td>
                    <td className="border border-gray-300 px-4 py-2">599.4</td>
                    <td className="border border-gray-300 px-4 py-2">59.9</td>
                    <td className="border border-gray-300 px-4 py-2">1.67</td>
                    <td className="border border-gray-300 px-4 py-2">6.66</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      pATEXP4-2
                    </td>
                    <td className="border border-gray-300 px-4 py-2">491.7</td>
                    <td className="border border-gray-300 px-4 py-2">49.2</td>
                    <td className="border border-gray-300 px-4 py-2">2.03</td>
                    <td className="border border-gray-300 px-4 py-2">6.30</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      pATEXP2-1
                    </td>
                    <td className="border border-gray-300 px-4 py-2">428.6</td>
                    <td className="border border-gray-300 px-4 py-2">42.9</td>
                    <td className="border border-gray-300 px-4 py-2">2.33</td>
                    <td className="border border-gray-300 px-4 py-2">6.00</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      pATEXP2-2
                    </td>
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
        outcomes:
          "The samples were still not able to be visualized, need to consider changing the buffer or the rig",
      })}
    </>
  );

  const plasmidAmpContent6 = (
    <>
      {notebookEntry({
        researchers: "Aadila Zakir Hussain, Moby Hall, Sharujan Satheeswaran",
        objective:
          "PUC19 plasmid and the gelE fragment arrived from IDT, TE buffer needs to be made to resuspend the fragments in.",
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
        outcomes: "The solution is ready to be used to resuspend the gblocks.",
      })}
    </>
  );

  const plasmidAmpContent7 = (
    <>
      {notebookEntry({
        researchers: "Aadila Zakir Hussain",
        objective:
          "To resuspend the gelE fragment and PCR amplify it with the primers for each of the three plasmids.",
        protocol:
          "https://www.neb.com/en-ca/protocols/2012/09/13/protocol-for-taq-2x-master-mix-m0270",
        protocolNotes:
          "also used: https://www.idtdna.com/page/support-and-education/decoded-plus/tips-for-working-with-gblocks-gene-fragments/",
        experimentalSteps: (
          <>
            <strong>Resuspension of Fragments</strong>
            {list([
              "Resuspension was conducted for both the gelE fragment and the PUC19 vector",
              "The tubes were spun down for 3-5 seconds before opening",
              "TE buffer was added to make the concentration 10ng/uL",
              "Tubes were vortexed breifly, and incubated at 50C for 15 minutes",
              "Tubes were briefly centrifuged once more before use",
            ])}
            {gap("10px")}
            <strong>PCR Reaction</strong>
            {list([
              "50µL reactions were formed for each sample. This included GelE with the pATEXP2 primers, pATEXP4 primers, and PUC19 primers (referred to as Gele2, Gele4, Gele19)",
              "These were halved to make 25µL reactions",
              "No template controls were also made with the Gele4 primers",
              "PCR reactions were set up as follows:",
            ])}
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Reagent
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Volume for 25µL Reaction
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      FWD Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">0.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      REV Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">0.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      GelE Fragment
                    </td>
                    <td className="border border-gray-300 px-4 py-2">1µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      OneTaq 2x Mastermix
                    </td>
                    <td className="border border-gray-300 px-4 py-2">12.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Molecular Water
                    </td>
                    <td className="border border-gray-300 px-4 py-2">10.5µL</td>
                  </tr>
                </tbody>
              </table>
            </div>
            {gap("10px")}
            <strong>PCR Reaction Conditions</strong>
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Step
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Temperature (C)
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Time
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Initial Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">95</td>
                    <td className="border border-gray-300 px-4 py-2">
                      5 minutes
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">95</td>
                    <td className="border border-gray-300 px-4 py-2">
                      30 seconds
                    </td>
                  </tr>{" "}
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Annealing
                    </td>
                    <td className="border border-gray-300 px-4 py-2">58</td>
                    <td className="border border-gray-300 px-4 py-2">
                      45 seconds
                    </td>
                  </tr>{" "}
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">68</td>
                    <td className="border border-gray-300 px-4 py-2">
                      1.53 minutes
                    </td>
                  </tr>{" "}
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Final Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">68</td>
                    <td className="border border-gray-300 px-4 py-2">
                      5 minutes
                    </td>
                  </tr>{" "}
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Hold</td>
                    <td className="border border-gray-300 px-4 py-2">4</td>
                    <td className="border border-gray-300 px-4 py-2">
                      Infinity
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {gap("10px")}
            {list([
              "The PCR was ran for 25 cycles",
              "The extension time was based on the recommendation of 1 minute per kb",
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
        outcomes:
          "PCR reactions are completed and ready to be visualized and quantified",
      })}
    </>
  );

  const plasmidAmpContent8 = (
    <>
      {notebookEntry({
        researchers: "Rhyan McLean",
        objective:
          "To visualize the fragments on a gel, this time with different buffer and in a different gel rig, to be able to see and quantify the fragments ",
        experimentalSteps: (
          <>
            <strong>Nanodrop</strong>
            {list([
              "Nanodrop was ran of the PCR products, using molecular H2O as a blank",
              "Concentrations were as follows:",
            ])}
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Sample
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Concentration (ng/µL)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      GelE19-1
                    </td>
                    <td className="border border-gray-300 px-4 py-2">487.2</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      GelE19-2
                    </td>
                    <td className="border border-gray-300 px-4 py-2">466.2</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      GelE2-1
                    </td>
                    <td className="border border-gray-300 px-4 py-2">515.4</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      GelE2-2
                    </td>
                    <td className="border border-gray-300 px-4 py-2">564.9</td>
                  </tr>{" "}
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">GelE-1</td>
                    <td className="border border-gray-300 px-4 py-2">482.8</td>
                  </tr>{" "}
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">GelE-2</td>
                    <td className="border border-gray-300 px-4 py-2">500.8</td>
                  </tr>{" "}
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Control 1
                    </td>
                    <td className="border border-gray-300 px-4 py-2">-120</td>
                  </tr>{" "}
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Control 2
                    </td>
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
        outcomes:
          "The ladder was able to be visualized this time, however only primer dimers were able to be visualized on the gel, and no bands were where they are expected to be. Our student advisor, Nicole, recommended to change our PCR master mix to Phusion, as Taq is not as good for cloning fragments",
      })}
    </>
  );

  const plasmidAmpContent9 = (
    <>
      {notebookEntry({
        researchers: "Rhyan McLean",
        objective:
          "The objective is to rerun the PCR reactions for the plasmids and gelE fragments but with a different master mix to obtain a successful amplification. Phusion master mix is used instead. ",
        protocol:
          "https://documents.thermofisher.com/TFS-Assets/LSG/manuals/MAN0012771_Phusion_HiFi_PCR_MasterMix_100rxn_UG.pdf",
        protocolNotes:
          "Also used: https://www.thermofisher.com/ca/en/home/brands/thermo-scientific/molecular-biology/molecular-biology-learning-center/molecular-biology-resource-library/thermo-scientific-web-tools/tm-calculator.html?CID=fl-we120377",
        experimentalSteps: (
          <>
            <strong>PCR of Plasmids</strong>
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
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Reagent
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Volume for 25µL Reaction
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      FWD Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      REV Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Colony Water
                    </td>
                    <td className="border border-gray-300 px-4 py-2">2.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Phusion 2X Master mix
                    </td>
                    <td className="border border-gray-300 px-4 py-2">12.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Molecular Water
                    </td>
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
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Step
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Temperature (°C)
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Time
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Initial Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">98</td>
                    <td className="border border-gray-300 px-4 py-2">
                      1 minute
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">98</td>
                    <td className="border border-gray-300 px-4 py-2">
                      10 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Extension/Annealing
                    </td>
                    <td className="border border-gray-300 px-4 py-2">70.4</td>
                    <td className="border border-gray-300 px-4 py-2">
                      3 minutes 30 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Final Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">72</td>
                    <td className="border border-gray-300 px-4 py-2">
                      10 minutes
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Hold</td>
                    <td className="border border-gray-300 px-4 py-2">4</td>
                    <td className="border border-gray-300 px-4 py-2">
                      Infinity
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {gap("10px")}
            <strong>PCR of gelE Fragments</strong>
            {list([
              "Samples were made in duplicate 25- µL reactions and were prepared similar to the plasmids",
            ])}
            <p>Reaction Recipe for gelE Fragments</p>
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Reagent
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Volume for 25µL Reaction
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      FWD Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      REV Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      gelE Fragment
                    </td>
                    <td className="border border-gray-300 px-4 py-2">1µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Phusion 2X Master mix
                    </td>
                    <td className="border border-gray-300 px-4 py-2">12.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Molecular Water
                    </td>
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
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Step
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Temperature (°C)
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Time
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Initial Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">98</td>
                    <td className="border border-gray-300 px-4 py-2">
                      45 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">98</td>
                    <td className="border border-gray-300 px-4 py-2">
                      10 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Annealing/Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      71.8/71 (see above)
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      30 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Final Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">72</td>
                    <td className="border border-gray-300 px-4 py-2">
                      10 minutes
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Hold</td>
                    <td className="border border-gray-300 px-4 py-2">4</td>
                    <td className="border border-gray-300 px-4 py-2">
                      Infinity
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {gap("10px")}
            <strong>Nanodrop Concentrations</strong>
            {list([
              "The nanodrop was blanked with molecular water",
              "1µL of samples were loaded onto the nanodrop",
            ])}
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Sample
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Concentration (ng/µL)
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      A260/280
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      gelE19-1
                    </td>
                    <td className="border border-gray-300 px-4 py-2">363.2</td>
                    <td className="border border-gray-300 px-4 py-2">1.85</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      gelE19-2
                    </td>
                    <td className="border border-gray-300 px-4 py-2">713.7</td>
                    <td className="border border-gray-300 px-4 py-2">1.77</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      gelE4-1
                    </td>
                    <td className="border border-gray-300 px-4 py-2">484.3</td>
                    <td className="border border-gray-300 px-4 py-2">1.88</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      gelE4-2
                    </td>
                    <td className="border border-gray-300 px-4 py-2">554.5</td>
                    <td className="border border-gray-300 px-4 py-2">1.87</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Control
                    </td>
                    <td className="border border-gray-300 px-4 py-2">-109</td>
                    <td className="border border-gray-300 px-4 py-2">n/a</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      gelE2-1
                    </td>
                    <td className="border border-gray-300 px-4 py-2">562.0</td>
                    <td className="border border-gray-300 px-4 py-2">1.94</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      gelE2-2
                    </td>
                    <td className="border border-gray-300 px-4 py-2">542.9</td>
                    <td className="border border-gray-300 px-4 py-2">1.92</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      pATEXP2-1
                    </td>
                    <td className="border border-gray-300 px-4 py-2">653.1</td>
                    <td className="border border-gray-300 px-4 py-2">1.63</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      pATEXP2-2
                    </td>
                    <td className="border border-gray-300 px-4 py-2">534.2</td>
                    <td className="border border-gray-300 px-4 py-2">1.81</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      pATEXP4-1
                    </td>
                    <td className="border border-gray-300 px-4 py-2">672.9</td>
                    <td className="border border-gray-300 px-4 py-2">1.80</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      pATEXP4-2
                    </td>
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
              makeListObject(
                "Samples to load on the gel were prepared with 2µL DNA, 8µL of molecular water, and 2µL of 6X loading dye",
              ),
              makeListObject("The gel was run at 110V"),
              makeListObject(
                "The order of samples loaded were as follows (left-right)",
                [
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
                  makeListObject("gelE19-2"),
                ],
              ),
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
        outcomes:
          "Samples gelE2-1 and gelE2-2 showed some amplification, however with intense primer-dimers. The other samples still showed primer-dimers, but without amplification. Therefore, the combined extension/annealing step seems to be appropriate, but further optimization needs to occur.",
      })}
    </>
  );

  const plasmidAmpContent10 = (
    <>
      {notebookEntry({
        researchers: "Rhyan McLean",
        objective:
          "To rerun the PCR of the gelE fragment to optimize the conditions, as well as to run the PUC19 plasmid PCR. ",
        protocol:
          "https://assets.thermofisher.com/TFS-Assets/LSG/manuals/MAN0012771_Phusion_HiFi_PCR_MasterMix_100rxn_UG.pdf",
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
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Reagent
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Volume for 25µL Reaction
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      FWD Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      REV Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      gelE Fragment
                    </td>
                    <td className="border border-gray-300 px-4 py-2">1µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Phusion 2X Mastermix
                    </td>
                    <td className="border border-gray-300 px-4 py-2">12.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Molecular Water
                    </td>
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
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Step
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Temperature (°C)
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Time
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Initial Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">98</td>
                    <td className="border border-gray-300 px-4 py-2">
                      45 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">98</td>
                    <td className="border border-gray-300 px-4 py-2">
                      10 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Annealing/Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">71</td>
                    <td className="border border-gray-300 px-4 py-2">
                      1 minute 30 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Final Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">72</td>
                    <td className="border border-gray-300 px-4 py-2">
                      10 minutes
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Hold</td>
                    <td className="border border-gray-300 px-4 py-2">4</td>
                    <td className="border border-gray-300 px-4 py-2">
                      Infinity
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {gap("10px")}
            <strong>Nanodrop Concentrations of gelE Samples</strong>
            {list([
              "The nanodrop was blanked with molecular water",
              "1µL of samples were loaded on the PCR machine",
            ])}
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Sample
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Concentration (ng/µL)
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      A260/280
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      gelE19-1
                    </td>
                    <td className="border border-gray-300 px-4 py-2">224.9</td>
                    <td className="border border-gray-300 px-4 py-2">1.73</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      gelE19-2
                    </td>
                    <td className="border border-gray-300 px-4 py-2">322.9</td>
                    <td className="border border-gray-300 px-4 py-2">1.86</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      gelE2-1
                    </td>
                    <td className="border border-gray-300 px-4 py-2">537.8</td>
                    <td className="border border-gray-300 px-4 py-2">1.95</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      gelE2-2
                    </td>
                    <td className="border border-gray-300 px-4 py-2">576.2</td>
                    <td className="border border-gray-300 px-4 py-2">1.88</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      gelE4-1
                    </td>
                    <td className="border border-gray-300 px-4 py-2">535.9</td>
                    <td className="border border-gray-300 px-4 py-2">1.87</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      gelE4-2
                    </td>
                    <td className="border border-gray-300 px-4 py-2">424.8</td>
                    <td className="border border-gray-300 px-4 py-2">1.88</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Control
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      Negative
                    </td>
                    <td className="border border-gray-300 px-4 py-2">n/a</td>
                  </tr>
                </tbody>
              </table>
            </div>
            {gap("10px")}
            <p>Gel Electrophoresis of gelE Samples</p>
            {formatList([
              makeListObject(
                "Samples were prepared with 2µL DNA, 8µL molecular water, and 2µL 6X loading dye",
              ),
              makeListObject("5µL of 1kb ladder was loaded"),
              makeListObject(
                "A 1% Redsafe gel was made using 50mL 1X TAE and 0.5g agarose",
              ),
              makeListObject("The gel was run at 110V"),
              makeListObject(
                "The order of samples loaded were as follows (left-right)",
                [
                  makeListObject("Ladder"),
                  makeListObject("gelE19-1"),
                  makeListObject("gelE19-2"),
                  makeListObject("gelE2-1"),
                  makeListObject("gelE2-2"),
                  makeListObject("gelE4-1"),
                  makeListObject("gelE4-2"),
                ],
              ),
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
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Reagent
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Volume for 25µL Reaction
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      FWD Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      REV Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      PUC19 Template
                    </td>
                    <td className="border border-gray-300 px-4 py-2">1µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Molecular Water
                    </td>
                    <td className="border border-gray-300 px-4 py-2">9µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Phusion 2X Mastermix
                    </td>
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
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Step
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Temperature (°C)
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Time
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Initial Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">98</td>
                    <td className="border border-gray-300 px-4 py-2">
                      1 minute
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">98</td>
                    <td className="border border-gray-300 px-4 py-2">
                      10 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Annealing/Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">70.7</td>
                    <td className="border border-gray-300 px-4 py-2">
                      1 minute 30 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Final Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">72</td>
                    <td className="border border-gray-300 px-4 py-2">
                      10 minutes
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Hold</td>
                    <td className="border border-gray-300 px-4 py-2">4</td>
                    <td className="border border-gray-300 px-4 py-2">
                      Infinity
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {gap("10px")}
          </>
        ),
        outcomes:
          "gelE19 fragments were amplified and gelE2 fragments were slightly amplified as well. These are ready to be gel extracted.",
      })}
    </>
  );

  const plasmidAmpContent11 = (
    <>
      {notebookEntry({
        researchers: "Rhyan McLean",
        objective:
          "To optimize the PCR conditions for the pATEXP plasmids. Additionally, to visualize the PCR products from yesterday and gel extract them. ",
        protocol:
          "https://www.neb.com/en-ca/protocols/2015/11/23/monarch-dna-gel-extraction-kit-protocol-t1020",
        experimentalSteps: (
          <>
            <strong>Gel Electrophoresis</strong>
            {formatList([
              makeListObject("A 1% Redsafe gel was made with 1X TAE buffer"),
              makeListObject(
                "For the two PUC19 samples, the full 25µL PCR reactions were loaded, mixed with 5µL of 6X loading dye",
              ),
              makeListObject(
                "For all of the gelE fragments, (gelE4, gelE19, gelE2), 20µL of the PCR reactions were loaded for each and 4µL of 6X loading dye was added",
              ),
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
              ]),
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
              "1µL of the samples were loaded on the nanodrop",
            ])}
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Sample
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Concentration
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      PUC19-1
                    </td>
                    <td className="border border-gray-300 px-4 py-2">-1.2</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      gelE19-1
                    </td>
                    <td className="border border-gray-300 px-4 py-2">1.8</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      gelE19-2
                    </td>
                    <td className="border border-gray-300 px-4 py-2">0.2</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      gelE2-1
                    </td>
                    <td className="border border-gray-300 px-4 py-2">-2.1</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      gelE2-2
                    </td>
                    <td className="border border-gray-300 px-4 py-2">-5.1</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      gelE4-2
                    </td>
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
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Reagent
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Volume for 25µL Reaction
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      FWD Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      REV Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Colony Water
                    </td>
                    <td className="border border-gray-300 px-4 py-2">2.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Phusion Mastermix
                    </td>
                    <td className="border border-gray-300 px-4 py-2">12.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Molecular Water
                    </td>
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
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Step
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Temperature (°C)
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Time
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Initial Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">98</td>
                    <td className="border border-gray-300 px-4 py-2">
                      1 minute 30 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">98</td>
                    <td className="border border-gray-300 px-4 py-2">
                      10 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Extension/Annealing
                    </td>
                    <td className="border border-gray-300 px-4 py-2">70.4</td>
                    <td className="border border-gray-300 px-4 py-2">
                      4 minutes 30 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Final Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">72</td>
                    <td className="border border-gray-300 px-4 py-2">
                      10 minutes
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Hold</td>
                    <td className="border border-gray-300 px-4 py-2">4</td>
                    <td className="border border-gray-300 px-4 py-2">
                      Infinity
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {gap("10px")}
          </>
        ),
        outcomes:
          "Several bands were visible, but DNA extractions were low. There seems to be an issue with the DNA extraction kit, maybe it is expired. Additionally, the gel was viewed under UV light before gel extracting. This could potentially damage the DNA, leading to low concentrations.",
      })}
    </>
  );

  const plasmidAmpContent12 = (
    <>
      {notebookEntry({
        researchers: "Rhyan McLean",
        objective:
          "To re-amplify the gelE fragments and PUC19 after having a low DNA yield previously in extraction.   ",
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
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Reagent
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Volume for 25µL Reaction
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      FWD Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      REV Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      DNA Fragment
                    </td>
                    <td className="border border-gray-300 px-4 py-2">1µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Phusion Mastermix
                    </td>
                    <td className="border border-gray-300 px-4 py-2">12.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Molecular Water
                    </td>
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
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Step
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Temperature (°C)
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Time
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Initial Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">98</td>
                    <td className="border border-gray-300 px-4 py-2">
                      45 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">98</td>
                    <td className="border border-gray-300 px-4 py-2">
                      10 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Annealing/Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">71</td>
                    <td className="border border-gray-300 px-4 py-2">
                      1 minute 30 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Final Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">72</td>
                    <td className="border border-gray-300 px-4 py-2">
                      10 minutes
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Hold</td>
                    <td className="border border-gray-300 px-4 py-2">4</td>
                    <td className="border border-gray-300 px-4 py-2">
                      Infinity
                    </td>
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
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Step
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Temperature (°C)
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Time
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Initial Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">98</td>
                    <td className="border border-gray-300 px-4 py-2">
                      1 minute
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">98</td>
                    <td className="border border-gray-300 px-4 py-2">
                      10 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Annealing/Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">70.7</td>
                    <td className="border border-gray-300 px-4 py-2">
                      1 minute 30 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Final Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">72</td>
                    <td className="border border-gray-300 px-4 py-2">
                      10 minutes
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Hold</td>
                    <td className="border border-gray-300 px-4 py-2">4</td>
                    <td className="border border-gray-300 px-4 py-2">
                      Infinity
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {gap("10px")}
          </>
        ),
        outcomes:
          "PCR reactions were completed and stored in the -20C freezer for future gel extraction.",
      })}
    </>
  );

  const plasmidAmpContent13 = (
    <>
      {notebookEntry({
        researchers: "Rhyan McLean, Aadila Zakir Hussain, Moby Hall ",
        objective:
          "Rerun the PCR of the pATEXP plasmids to prepare it for gel extraction on Monday.",
        protocol:
          "https://www.neb.com/en/-/media/nebus/files/manuals/manuale0555.pdf?rev=627d55764b62404e9bf1a0526034f173&hash=DFACB338D5D2B1F1799FABE40FFECBB5#:~:text=The%20Q5%20High-Fidelity%202X%20Master%20Mix%20offers%20robust%2C,template%20for%20robust%20amplification%2C%20regardless%20of%20GC%20content.",
        experimentalSteps: (
          <>
            <p>Making of Colony Water</p>
            {list([
              "Added 15µL of PCR water to a PCR tube",
              "Scooped up a few colonies using a pipette tip, and mixed in the water until cloudy",
            ])}
            <strong>PCR of Plasmids</strong>
            <p>Recipe for PCR</p>
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Reagent
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Volume for 25µL Reaction
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      FWD Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      REV Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">1.25µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Molecular Water
                    </td>
                    <td className="border border-gray-300 px-4 py-2">7.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Q5 Mastermix
                    </td>
                    <td className="border border-gray-300 px-4 py-2">12.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Colony Water
                    </td>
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
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Step
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Temperature (°C)
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Time
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Initial Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">98</td>
                    <td className="border border-gray-300 px-4 py-2">
                      45 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">98</td>
                    <td className="border border-gray-300 px-4 py-2">
                      10 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Annealing/Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">72</td>
                    <td className="border border-gray-300 px-4 py-2">
                      4.5 minutes
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Final Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">72</td>
                    <td className="border border-gray-300 px-4 py-2">
                      2 minutes
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Hold</td>
                    <td className="border border-gray-300 px-4 py-2">4</td>
                    <td className="border border-gray-300 px-4 py-2">
                      Infinity
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {gap("10px")}
          </>
        ),
        outcomes:
          "PCR reactions were made and stored at -20C for gel extraction Monday.",
      })}
    </>
  );

  const plasmidAmpContent14 = (
    <>
      {notebookEntry({
        researchers: "Rhyan McLean",
        objective:
          "To visualize the PCR reactions on a gel, and to gel extract them.",
        protocol:
          "https://www.qiagen.com/us/resources/resourcedetail?id=a72e2c07-7816-436f-b920-98a0ede5159a&lang=en",
        experimentalSteps: (
          <>
            <strong>Preparation of the Gel</strong>
            {list([
              "Made 1% gel with 1g of agarose and 100mL of 1X TAE buffer",
              "Added 5µL of Redsafe dye",
              "Ran samples on a gel at 110V",
              "Order of samples (left-right):",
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
              "gelE4",
            ])}
            <p>Bottom Row:</p>
            {list([
              "1KB Quickload ladder",
              "PUC19",
              "PUC19",
              "pATEXP2",
              "pATEXP2",
              "pATEXP4",
              "pATEXP4",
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
              "After this incubation period, the samples were centrifuged one final time to elute the DNA from the column",
            ])}
            <strong>Nanodrop</strong>
            {list([
              "1µL of samples were loaded on the nanodrop",
              "Buffer EB was used as a blank",
            ])}
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Sample
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Concentration (ng/µL)
                    </th>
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
        outcomes:
          "Two strong bands where expected were seen for gelE19, and one for gelE2. PUC19 has weak bands too. These were successfully gel extracted. Gibson assembly can be performed for our PUC19 plasmid.",
      })}
    </>
  );

  const plasmidAmpContent15 = (
    <>
      {notebookEntry({
        researchers: "Olivera Gojsevic and Rhyan McLean ",
        objective:
          "To try to amplify the fragments that were not able to be amplified previously for use in Gibson last month (gelE4 fragment and gelE2 fragment). ",
        protocol:
          "https://www.neb.com/en-ca/protocols/2012/12/07/protocol-for-q5-high-fidelity-2x-master-mix-m0492",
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
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Reagent
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Volume for 25µL Reaction
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Q5 2X Mastermix
                    </td>
                    <td className="border border-gray-300 px-4 py-2">12.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      FWD Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">2.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      REV Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">2.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Molecular Water
                    </td>
                    <td className="border border-gray-300 px-4 py-2">6.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      DNA Template
                    </td>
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
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Step
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Temperature (°C)
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Time
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Initial Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">98</td>
                    <td className="border border-gray-300 px-4 py-2">
                      30 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">98</td>
                    <td className="border border-gray-300 px-4 py-2">
                      10 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Annealing/Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">72</td>
                    <td className="border border-gray-300 px-4 py-2">
                      40 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Final Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">72</td>
                    <td className="border border-gray-300 px-4 py-2">
                      2 minutes
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Hold</td>
                    <td className="border border-gray-300 px-4 py-2">4</td>
                    <td className="border border-gray-300 px-4 py-2">
                      Infinity
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {list([
              "Did a combined annealing and extension times because the Tm of the primers are 72 for both of them",
              "Did 34 cycles",
            ])}
            <strong>Making a Gel</strong>
            {list([
              "made a 1% SYBR safe gel with 1X TAE buffer, to load the PCR products on",
              "Stored in the fridge overnight for later use",
            ])}
            {gap("10px")}
          </>
        ),
        outcomes:
          "PCR run was successful, the products were stored to run on a gel later.",
      })}
    </>
  );

  const plasmidAmpContent16 = (
    <>
      {notebookEntry({
        researchers: "Olivera Gojsevic, Emily Leung, Rhyan McLean",
        objective:
          "To troubleshoot the PCR amplification of the pATEXP plasmids, as well as visualize these reactions and the previous gelE PCR reactions on an agarose gel.",
        protocol:
          "https://www.qiagen.com/us/resources/resourcedetail?id=a72e2c07-7816-436f-b920-98a0ede5159a&lang=en",
        experimentalSteps: (
          <>
            <p>August 14, 2025</p>
            <strong>PCR Reactions</strong>
            <p>Recipe for PCR</p>
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Reagent
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Volume for 25µL PCR Reaction
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Colony Water
                    </td>
                    <td className="border border-gray-300 px-4 py-2">2.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      FWD Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">2.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      REV Primer
                    </td>
                    <td className="border border-gray-300 px-4 py-2">2.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Q5 Mastermix
                    </td>
                    <td className="border border-gray-300 px-4 py-2">12.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Molecular Water
                    </td>
                    <td className="border border-gray-300 px-4 py-2">5µL</td>
                  </tr>
                </tbody>
              </table>
            </div>
            {list([
              "Reactions were prepared in duplicate",
              "Colony water was prepared by adding 10µL of molecular water to PCR tubes and adding a few colonies of each plasmid until slightly cloudy",
              "34 cycles were run on the thermalcycler",
              "Increased primer amount was a technique used for this experiment as well",
            ])}
            {gap("10px")}
            <strong>Gel Electrophoresis</strong>
            {list([
              "Ran the gel created on Tuesday for 35 minutes at 110V for the gelE PCR products",
              "5µL 6X loading dye was added to each sample, and the whole 30µL reaction was loaded",
              "The gelE4 fragments were successfully visualized",
            ])}
            {gap()}
            <p>August 16, 2025</p>
            <strong>Gel of pATEXP2 and pATEXP4</strong>
            <p>A 1% redsafe gel was ran at 110V.</p>
            <p>Samples (left-right)</p>
            {list(["1kb ladder", "pATEXP2", "pATEXP2", "pATEXP4", "pATEXP4"])}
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
              "After this incubation period, the samples were centrifuged one final time to elute the DNA from the column",
            ])}
            {gap("10px")}
          </>
        ),
        outcomes:
          "pATEXP2 and pATEXP4 were successfully amplified, as well as the gelE4 fragment. These samples were saved in the -20 freezer for further use. Increased primer concentration worked well for amplifying fragments that could previously not be visualized.",
      })}
    </>
  );

  // Gibson Assembly and Transformation Content Pages (3 Total)

  const gibsonContent1 = (
    <>
      {notebookEntry({
        researchers: "Rhyan McLean",
        objective:
          "The goal is to Gibson assemble the gelE19 and PUC19 fragments together, and transform into DH5alpha competent cells.",
        protocol:
          "https://docs.google.com/document/d/1daID35UGlVhUhiWIw7ITea5cwyxQ6E1Qh_A3S7M_rFo/edit?tab=t.0",
        experimentalSteps: (
          <>
            <strong>Setting up the Gibson Reaction</strong>
            {list([
              "Samples were made in 10µL reactions",
              "Fragment and plasmids were added to the equivalent of 25ng each",
              "1.38µL of fragment and 2.14µL of PUC19 were added, as well as 1.48µL of molecular H2O, to make a total of 5µL",
              "5µL of Hifi Gibson mastermix was then added to the reaction, and gently flicked to mix. Samples were set up on ice",
              "Sample was put in the thermocycler for 1 hour at 50°C",
            ])}
            <strong>Heat Shock Transformation</strong>
            {list([
              "Pre-experiment, the heat bath was set to 42°C, and the DH5α competent cells were pulled out and thawed on ice for 10 minutes",
              "50µL competent cells were aliquoted into microfuge tubes",
              "A negative control was made (just competent cells) and a positive (3µL of PUC19 on competent cells)",
              "For the Gibson sample, 5µL was pipetted onto the competent cells, and left on ice for 25 minutes",
              "Samples were heat shocked for 35 seconds in the 42°C water bath. Samples were then put on ice for 2 minutes",
              "After, 250µL of LB was added sterilly, and tubes were put in the 37°C incubator for 2 hours (taped down to the incubator while shaking)",
              "After this time was up, samples were plated with the spread plate method on Amp100Xgal40 plates (50µL and 250µL plates, total of 2 plates for each reaction)",
              "Plates were stored in the 37°C incubator overnight",
            ])}
            {gap("10px")}
          </>
        ),
        outcomes:
          "The next day, the plates were checked on. Blue and white colonies were seen on the experimental plates. Nothing was seen on the negative control plates, but also nothing was seen on the positive control plates. Next step is to perform a PCR on the transformation colonies to ensure the transformation was successful.",
      })}
    </>
  );

  const gibsonContent2 = (
    <>
      {notebookEntry({
        researchers: "Rhyan McLean",
        objective:
          "The objective is to confirm if the transformation worked and if gelE has successfully been inserted into PUC19.",
        protocol:
          "https://www.neb.com/en-ca/protocols/2012/12/07/protocol-for-q5-high-fidelity-2x-master-mix-m0492",
        experimentalSteps: (
          <>
            <strong>PCR</strong>
            <p>
              Our student advisor, Nicole, gave us her primers NL265 and NL108:
            </p>
            <p>NL108 - CCTCTTCGCTATTACGCCAGC</p>
            <p>NL265 - GCTCGTATGTTGTGTGGAATTGTG</p>
            {gap("10px")}
            {list([
              "These primers have an annealing temp of 54°C and should result in a 1712bp fragment if the transformation was successful",
              "Running a reaction on both a blue and white colony to confirm if it was successful",
              "Colony water was prepared for both of these using molecular water (10µL)",
              "34 cycles were run for the PCR",
            ])}
            <p>Reaction Recipe for PCR</p>
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Reagent
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Volume for 25µL Reaction
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Colony Water
                    </td>
                    <td className="border border-gray-300 px-4 py-2">2.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Primer 1
                    </td>
                    <td className="border border-gray-300 px-4 py-2">2.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Primer 2
                    </td>
                    <td className="border border-gray-300 px-4 py-2">2.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Q5 Mastermix
                    </td>
                    <td className="border border-gray-300 px-4 py-2">12.5µL</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Molecular Water
                    </td>
                    <td className="border border-gray-300 px-4 py-2">5µL</td>
                  </tr>
                </tbody>
              </table>
            </div>
            {gap("10px")}
            <p>PCR Conditions</p>
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Step
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Temperature (°C)
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Time
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Initial Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">98</td>
                    <td className="border border-gray-300 px-4 py-2">
                      30 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Denaturation
                    </td>
                    <td className="border border-gray-300 px-4 py-2">98</td>
                    <td className="border border-gray-300 px-4 py-2">
                      10 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Annealing
                    </td>
                    <td className="border border-gray-300 px-4 py-2">54</td>
                    <td className="border border-gray-300 px-4 py-2">
                      30 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">72</td>
                    <td className="border border-gray-300 px-4 py-2">
                      1 minute 30 seconds
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      Final Extension
                    </td>
                    <td className="border border-gray-300 px-4 py-2">72</td>
                    <td className="border border-gray-300 px-4 py-2">
                      2 minutes
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">Hold</td>
                    <td className="border border-gray-300 px-4 py-2">4</td>
                    <td className="border border-gray-300 px-4 py-2">
                      Infinity
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {gap("10px")}
            <strong>Gel Electrophoresis</strong>
            {formatList([
              makeListObject(
                "Made a 1% gel with 0.5g of agarose, 50mL 1X TAE and 5µL SYBR safe",
              ),
              makeListObject(
                "Mixed PCR samples with 5µL 6X loading dye and loaded 10µL of the sample on the gel. The gel was run for ~30 minutes at 110V",
              ),
              makeListObject("Samples were loaded as follows:", [
                makeListObject("1Kb Quickload ladder"),
                makeListObject("White colony (with insert)"),
                makeListObject("Blue colony (no insert control)"),
              ]),
            ])}
            <div className="flex flex-row items-center justify-center gap-4">
              <div className="flex flex-col items-center">
                <img
                  src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/gibson1compressed.webp"
                  alt="Photo 1"
                  className="w-50 h-auto rounded-lg shadow-md"
                />
              </div>
            </div>
            {list([
              "The rest of the colony water (7.5µL) was plated on a Amp100Xgal40 plate to recover the cells, and incubated at 37C overnight",
            ])}
            {gap("10px")}
          </>
        ),
        outcomes:
          "A band was seen where expected! Gibson assembly and transformation was successful for the PUC19. The recovery plate was checked the next day, and the recovery was excellent, many blue colonies.",
      })}
    </>
  );

  const gibsonContent3 = (
    <>
      {notebookEntry({
        researchers: "Rhyan McLean",
        objective:
          "The gelE in PUC19 construct has been transformed into DH5α, but it needs to be transformed into BL21 for better protein expression.",
        protocol:
          "https://www.qiagen.com/us/resources/resourcedetail?id=c1276626-d0b2-4e95-b2c3-dc81803a198c&lang=en",
        experimentalSteps: (
          <>
            <p>July 25, 2025</p>
            <strong>Making Overnights</strong>
            {list([
              "Pipetted 5 mL LB into test tubes, and added 5µL of Amp100",
              "Streaked a colony from the previous transformation recovery plate and added it to the broth",
              "Performed in duplicate, one for freezer stock and one for miniprep",
              "Grew overnight with shaking at 37°C",
            ])}
            {gap()}
            <p>July 26, 2025</p>
            <strong>Making Freezer Stock</strong>
            {list([
              "Kept a freezer stock of the PUC19 construct in DH5α for future use just in case",
              "A 14% DMSO in LB solution was used",
              "700µL of overnight culture and 700µL of the DMSO solution were pipetted into a cryotube to make a final DMSO concentration of 7%",
              "The cryotube was stored at -80°C",
            ])}
            {gap("10px")}
            <strong>Miniprep</strong>
            {list([
              "Pelleted the 5 mL overnight culture by centrifuging at 8000 rpm for 2 minutes",
              "Discarded the supernatant and resuspended the pellet in 250µL P1 solution",
              "Transferred this solution into a microfuge tube, added 250µL P2 solution, and inverted 5 times to mix",
              "Added 350µL N3 solution and inverted 5 times to mix",
              "Centrifuged at 13,000 rpm for 10 minutes",
              "Added the supernatant to a spin column and spun at 13,000 rpm for 1 minute",
              "Added 750µL of buffer PE, and centrifuged",
              "Discarded the supernatant, and centrifuged again to remove excess wash buffer",
              "Added the column to a microfuge tube, pipetted 30µL buffer EB to the center of the column, and incubated in a 55°C oven for 7 minutes to increase yield",
              "Centrifuged at 13,000 rpm for 1 minute to elute",
              "Nano dropped using buffer EB as a blank, concentration was 92.5 ng/µL",
            ])}
            {gap("10px")}
            <strong>Transformation</strong>
            {list([
              "Thawed the BL21 competent cells on ice for 15 minutes prior to starting the transformation",
              "Microfuge tubes were pre-chilled on ice",
              "Sterilely, 50µL of competent cells were aliquoted to the microfuge tubes",
              "0.54µL of the miniprepped plasmid was added to the sample tube, and the tubes were incubated on ice for 25 minutes",
              "Cells were heat shocked by being added to a 42°C water bath for 35 seconds, then put on ice for 2 minutes",
              "250µL of sterile LB was added to the tubes, and they were put in the 37°C shaker for 1 hour",
              "While this was shaking, Amp100Xgal40 plates were made by adding 200µL of Amp100 and Xgal40 to a 200 mL bottle of LB Agar, and aliquoting ~20 mL to each plate (to make 10 plates)",
              "After 1 hour, 50µL of each sample was spread onto one plate and 250µL onto another",
              "Plates were dried and inverted, then put into a bag in the 37°C incubator overnight",
            ])}
            {gap()}
            <p>July 27, 2025</p>
            {list([
              "The plates were followed up on",
              "The negative control did not grow",
              "The transformation plates grew well, however they were blue instead of white like expected. Unsure if this is due to the plate containing Xgal, or because the plasmid was lost during transformation",
              "Decided to conduct an extra test to verify this by plating untransformed BL21 with no plasmid on LB Xgal40 plates",
              "Additionally, the ampicillin from the lab is old, so Amp100 plates were made with the old ampicillin, and untransformed BL21 was plated",
            ])}
            <div className="flex flex-row items-center justify-center gap-4">
              <div className="flex flex-col items-center">
                <img
                  src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/gibson2.webp"
                  alt="Photo 2"
                  className="w-50 h-auto rounded-lg shadow-md"
                />
              </div>
            </div>
            {gap()}
            <p>July 28, 2025</p>
            {list([
              "The untransformed BL21 on the Xgal plates were blue",
              "Made an overnight culture with 5 mL of LB and 5µL of Amp100, and inoculated a colony of the transformed BL21",
            ])}
            {gap()}
            <p>July 29, 2025</p>
            {list([
              "In a cryotube, 700µL of 14% DMSO in LB was added with 700µL of freezer stock to make a final concentration of 7% DMSO in LB",
              "This was stored in the -80°C freezer for future use",
            ])}
            {gap("10px")}
          </>
        ),
        outcomes:
          "The untransformed BL21 on the Xgal plates was blue, so we can conclude that that is how the strain behaves on Xgal, so the transformation into BL21 was successful and contained the insert. Additionally, the untransformed BL21 on the Amp100 plates did not grow, so the old ampicillin is still useable. The final product was a freezer stock of the PUC19 construct in BL21. This will be used for biofilm growth and formation.",
      })}
    </>
  );

  // Biofilm Growth Content Pages (14 Total)

  const biofilmContent1 = (
    <>
      {notebookEntry({
        researchers: "Sharujan Satheeswaran",
        objective:
          "The objective is to test various growth conditions and media types to determine which is optimal for biofilm formation.",
        protocol:
          "https://pmc.ncbi.nlm.nih.gov/articles/PMC3774191/#:~:text=Pellicle%20biofilm%20and%20YESCA%20agar,h%20before%20analyses%20were%20performed",
        protocolNotes:
          "Also used: https://www.frontiersin.org/journals/microbiology/articles/10.3389/fmicb.2022.841516/full and https://www.researchgate.net/figure/Types-of-biofilms-formed-by-S-Typhimurium-SV5015-grown-in-different-culture-media-A_fig1_320913143",
        experimentalSteps: (
          <>
            {list([
              "Tests were completed in various test tubes using different types of broth",
              "The broths tested were LB+0.1% glucose, TSB (yeast extract, hemen, and vitamin K), Pg broth (TSB with yeast extract and hemen/vitamin K (1%)), BHI, YESCA+0.1% glucose, M9, and LB media",
              "Media was prepared as follows:",
            ])}
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Types of Broth
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Temperature
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Additions to Broth
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Mass of Additions
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Check list
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {/* LB */}
                  <tr>
                    <td
                      rowSpan={3}
                      className="border border-gray-300 px-4 py-2"
                    >
                      LB
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      25 - 26 ℃
                    </td>
                    <td className="border border-gray-300 px-4 py-2">N/A</td>
                    <td className="border border-gray-300 px-4 py-2"></td>
                    <td className="border border-gray-300 px-4 py-2">made</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">30 ℃</td>
                    <td className="border border-gray-300 px-4 py-2">N/A</td>
                    <td className="border border-gray-300 px-4 py-2"></td>
                    <td className="border border-gray-300 px-4 py-2">made</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">37 ℃</td>
                    <td className="border border-gray-300 px-4 py-2">N/A</td>
                    <td className="border border-gray-300 px-4 py-2"></td>
                    <td className="border border-gray-300 px-4 py-2">made</td>
                  </tr>

                  {/* TSB – Pg Broth */}
                  <tr>
                    <td
                      rowSpan={3}
                      className="border border-gray-300 px-4 py-2"
                    >
                      TSB – Pg Broth
                      <br />
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      25 - 26 ℃
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      Yeast extract, Hemen and vitamin K *Don’t have these other
                      than yeast extract, will continue with just TSB
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      5g, 1%, 1%
                    </td>
                    <td className="border border-gray-300 px-4 py-2">made</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">30 ℃</td>
                    <td className="border border-gray-300 px-4 py-2">
                      Yeast extract, Hemen and vitamin K *Don’t have these other
                      than yeast extract, will continue with just TSB
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      5g, 1%, 1%
                    </td>
                    <td className="border border-gray-300 px-4 py-2">made</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">37 ℃</td>
                    <td className="border border-gray-300 px-4 py-2">
                      Yeast extract, Hemen and vitamin K *Don’t have these other
                      than yeast extract, will continue with just TSB
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      5g, 1%, 1%
                    </td>
                    <td className="border border-gray-300 px-4 py-2">made</td>
                  </tr>

                  {/* BHI */}
                  <tr>
                    <td
                      rowSpan={3}
                      className="border border-gray-300 px-4 py-2"
                    >
                      BHI
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      25 - 26 ℃
                    </td>
                    <td className="border border-gray-300 px-4 py-2">N/A</td>
                    <td className="border border-gray-300 px-4 py-2"></td>
                    <td className="border border-gray-300 px-4 py-2">made</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">30 ℃</td>
                    <td className="border border-gray-300 px-4 py-2">N/A</td>
                    <td className="border border-gray-300 px-4 py-2"></td>
                    <td className="border border-gray-300 px-4 py-2">made</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">37 ℃</td>
                    <td className="border border-gray-300 px-4 py-2">N/A</td>
                    <td className="border border-gray-300 px-4 py-2"></td>
                    <td className="border border-gray-300 px-4 py-2">made</td>
                  </tr>

                  {/* YESCA */}
                  <tr>
                    <td
                      rowSpan={3}
                      className="border border-gray-300 px-4 py-2"
                    >
                      YESCA
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      25 - 26 ℃
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      0.1% glucose
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      0.2 g of glucose
                    </td>
                    <td className="border border-gray-300 px-4 py-2">made</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">30 ℃</td>
                    <td className="border border-gray-300 px-4 py-2">
                      0.1% glucose
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      0.2 g of glucose
                    </td>
                    <td className="border border-gray-300 px-4 py-2">made</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">37 ℃</td>
                    <td className="border border-gray-300 px-4 py-2">
                      0.1% glucose
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      0.2 g of glucose
                    </td>
                    <td className="border border-gray-300 px-4 py-2">made</td>
                  </tr>
                </tbody>
              </table>
            </div>
            {list([
              "All media was prepared at pH 7",
              "Samples were made as 18 tubes in total (6 broths × 3 temperatures), with 5 mL of media in each test tube",
            ])}
            <p>Tubes for 37°C</p>
            {list([
              "Put in at 1:45 pm Saturday July 5th",
              "Check in Sunday July 6th, Monday July 7th, and Tuesday July 8th (should be the final day if needed, wait max 8 days) —> Films were not able to stay due to constant shaking (maybe lower rpm)",
            ])}
            <p>Will do Tubes for 25°C and 30°C on Sunday or Monday</p>
            {formatList([
              makeListObject(
                "Decided not to continue with 25℃ because 37℃ grew well after 1 day - no biofilm formation yet",
              ),
              makeListObject(
                "Completed test set up for 30℃ in Charles lab 3:45pm - will need to check Wednesday for biofilm formation - check in will be on Monday and Tuesday",
                [
                  makeListObject(
                    "Biofilms started forming earlier only on LB and LB + 0.1% Glucose",
                  ),
                  makeListObject(
                    "This suggests that 30 degrees is the best temperature to grow E.coli biofilm.",
                  ),
                ],
              ),
            ])}
            {gap("10px")}
          </>
        ),
        outcomes:
          "It was found that the optimal broth for E.coli growth is regular LB, and that 37C is optimal for growth.",
      })}
    </>
  );

  const biofilmContent2 = (
    <>
      {notebookEntry({
        researchers: "Rhyan McLean",
        objective:
          "The objective is to test the growth of E.coli at room temperature, in case the biofilm needs to grow at that temperature based on the drip flow reactor setup. ",
        experimentalSteps: (
          <>
            <p>July 20, 2025</p>
            <strong>Making LB Broth</strong>
            {list([
              "Using the premixed LB broth from Lennox, 10g was weighed out",
              "This was dissolved in 500mL DI water on the stir plate",
              "Mixture was aliquoted into 200mL bottles and autoclaved with a sterilization time of 30 mins",
            ])}
            <strong>Biofilm Experiment</strong>
            {list([
              "Sterilely aliquoted 5mL of LB into two test tubes, one with lid one without",
              "Inoculated each with a colony of BL21",
              "Set into the incubator at 25C with a shaking speed of 120rpm",
            ])}
            {gap()}
            <p>July 21, 2025</p>
            <p>A film is starting to form on the top of both test tubes.</p>
            {gap("10px")}
          </>
        ),
        outcomes:
          "This experiment was ultimately aborted because the new alternative biofilm setup was able to be setup at 37C. ",
      })}
    </>
  );

  const biofilmContent3 = (
    <>
      {notebookEntry({
        researchers: "Rhyan McLean and Jeremy Siu",
        objective:
          "The plan for this session is to inoculate the drip flow reactor with our strain and begin growing the biofilm. ",
        protocol:
          "https://www.hypertextbookshop.com/biofilmbook/v005/r001/Contents/02_Lab_Exercises/01_Construction_Projects/02_Student_Version/04_Drip_Flow_Reactor.html",
        protocolNotes:
          "Also used: https://biofilms.biz/wp-content/uploads/2025/07/DFR-110-Operators-Manual-Dec2022.pdf",
        experimentalSteps: (
          <>
            <p>August 2, 2025</p>
            <strong>Preparation</strong>
            {list([
              "Prior to this lab session, on an Amp100 plate, the freezer stock of transformed BL21 was streaked out and grown overnight at 37C",
              "5L of LB media were prepared using premade LB broth mix and DI water for inoculation of the reactor",
              "20g of the premade mix was dissolved for every 1L of DI water",
              "All solutions were autoclaved on a liquid cycle with 30 minute sterilization",
            ])}
            <strong>Inoculation</strong>
            {list([
              "From the Amp100 plate, several colonies were collected with a sterile inoculation loop and inoculated into a sterile 250mL flask containing 100mL of LB media",
              "This was left in the shaking incubator overnight at 180rpm",
            ])}
            {gap()}
            <p>August 3, 2025</p>
            <strong>Culturing</strong>
            {list([
              "Aliquoted 1mL of the overnight culture into 100mL of fresh sterile LB in a 250mL flask",
              "This was put into the shaking incubator at 180RPM and 37C",
              "The OD was measured after 1 hour 50 mins. and it was 0.01. The culture was put back in and the speed was upped to 220RPM",
              "The OD was continually measured, however it did not grow much",
            ])}
            <strong>Drip Flow Setup</strong>
            {list([
              "A mixed bleach solution was made by diluting bleach with water in a glass container. This was pipetted onto the basin portion of the reactor, the part that contains the slides. This solution sat in the container for approximately 10 minutes, then was drained",
              "After this, MilliQ water was also gently pipetted onto the surfaces of the container, let soak, and then was drained off",
              "The container was set aside to air dry",
              "LB media was poured into the carboy to observe the flow",
              "The media did not flow through the reactor",
              "Either the filters or something else with the design is preventing flow in the reactor",
            ])}
            {gap("10px")}
          </>
        ),
        outcomes:
          "Future troubleshooting will need to be done to fix the drip flow reactor in order to flow and grow biofilm.",
      })}
    </>
  );

  const biofilmContent4 = (
    <>
      {notebookEntry({
        researchers: "Alexandra D’Souza and Rhyan McLean",
        objective:
          "Re-attempt the inoculation of the drip flow reactor has been tweaked to improve the flow of LB through the system.",
        experimentalSteps: (
          <>
            <p>August 9, 2025</p>
            {list([
              "Added 5mL of sterile LB and 5µL of Amp100 to a sterile test tube",
              "Swabbed a few colonies from the grown plate with gelE in BL21 and inoculated using a sterile inoculation loop",
              "Put the test tube in the 37C shaker and set it to 200RPM overnight",
            ])}
            {gap()}
            <p>August 10, 2025</p>
            {list([
              "Pipetted 100mL of sterile LB into a 250mL sterilized baffled flask",
              "Pipetted 1mL of the overnight culture from yesterday into the flask",
              "Set on the shaker at 37C and 220rpm",
              "After 1 hour 30 mins, the OD readings began. The first reading was 0.064. After 2 hours, it was 0.162. After another 20 minutes, it was 0.472. As this was getting close to the desired value, a timer was set for 10 minutes. After 7 of those minutes the OD was 0.528 and after the full 10 it was 0.628",
              "Using sterile serological pipettes, 2-3mLs of the inoculum were slowly pipetted onto the slides and placed in the 37C for 1 hour 30 mins in order to affix the bacteria onto the slides",
              "The container was brought to the lab and the reactor was set up",
              "The burettes were fully closed and 3L of LB media was added to the carboy. Stopcocks were slowly opened and adjusted to a rate of approximately 20 drops per minute",
              "The flow seemed to be okay and the container was put on another container to angle it downwards for a sloped drip. This was left overnight to drip",
            ])}
            {gap()}
            <p>August 11, 2025</p>
            {list([
              "Significant leaking media was seen in the container put underneath the carboy",
              "Some media looked to have drained properly out of the container into the waste carboy",
              "2L of LB was poured into the carboy and left to drip",
              "Went again in the evening to check on the reactor",
              "Significant leakage was seen again, however there was more effluent still",
              "The holes were hot glued more and left to set before more LB was added to the reactor",
              "However, when this happened, one of the burettes burst off, leading the system to completely leak",
              "Took a scraper and attempted to scrape the slides to see if any biofilm was formed after approximately 19 hours, however there were none",
            ])}
            {gap("10px")}
          </>
        ),
        outcomes:
          "A new system needs to be setup for the time prior in order to be able to obtain dynamic biofilm results for testing, the drip flow reactor will not work unless it is rebuilt or has a redesign.",
      })}
    </>
  );

  const biofilmContent5 = (
    <>
      {notebookEntry({
        researchers: "Olivera Gojsevic and Rhyan McLean",
        objective:
          "To grow the gelE E.coli to grow an alternative biofilm method.",
        experimentalSteps: (
          <>
            <p>August 13, 2025</p>
            {list([
              "Inoculated a few colonies of gelE in BL21 from the previously grown plate into 5mL LB with 5µL Amp100",
              "Put in the 37C shaker overnight",
            ])}
            {gap()}
            <p>August 14, 2025</p>
            {list([
              "Came into the lab and the shaker had been stopped",
              "Not sure for how long it was stopped for, but shook the test tube and inoculated 1mL into 100mL of fresh LB",
              "Put in the 37C shaker",
              "After 2 hours, the OD was only 0.027",
              "Did not continue, as we believe it did not grow due to having the original culture stopped in the shaker",
            ])}
            {gap("10px")}
          </>
        ),
        outcomes:
          "Need to grow it again on another day in a more consistent shaker.",
      })}
    </>
  );

  const biofilmContent6 = (
    <>
      {notebookEntry({
        researchers: "Rhyan McLean and Sharujan Satheeswaran",
        objective:
          "Trying an alternative dynamic biofilm growth method to use in place of the drip flow reactor in order to produce a dynamic biofilm to gain results.",
        protocol: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4912112/",
        protocolNotes:
          "Also used: https://link.springer.com/protocol/10.1007/978-1-4939-0467-9_1",
        experimentalSteps: (
          <>
            <p>August 15, 2025</p>
            {list([
              "Inoculated a few colonies of gelE in BL21 into 5mL of LB with 5µL of Amp100",
              "Put in the 37C shaker overnight",
            ])}
            {gap()}
            <p>August 16, 2025</p>
            {list([
              "Pipetted 1mL of overnight culture into 100mL of fresh LB in a 250mL flask",
              "Put back onto the 37C shaker",
              "The first OD reading was measured after 1 hour 30 minutes, and then OD was measured at various time intervals as follows:",
            ])}
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Reading
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Time Elapsed
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">0.061</td>
                    <td className="border border-gray-300 px-4 py-2">
                      1 hour 30 minutes
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">0.099</td>
                    <td className="border border-gray-300 px-4 py-2">
                      2 hours
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">0.268</td>
                    <td className="border border-gray-300 px-4 py-2">
                      2 hours 40 minutes
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">0.404</td>
                    <td className="border border-gray-300 px-4 py-2">
                      3 hours
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">0.502</td>
                    <td className="border border-gray-300 px-4 py-2">
                      3 hours 10 minutes
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">0.574</td>
                    <td className="border border-gray-300 px-4 py-2">
                      3 hours 15 minutes
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">0.623</td>
                    <td className="border border-gray-300 px-4 py-2">
                      3 hours 18 minutes
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {gap("10px")}
            {formatList([
              makeListObject(
                "Calculated inoculation volumes using the formula: (volume × intended starting OD) / (current OD) = volume of cells to add",
              ),
              makeListObject(
                "Prepared a 250 mL sterilized baffled flask: half-filled with sterilized glass beads, then added 100 mL sterile LB",
              ),
              makeListObject(
                "Calculated volumes of cells were aliquoted into three Falcon tubes, centrifuged at 8000 rpm for 3 minutes",
              ),
              makeListObject(
                "Supernatant was discarded, pellets resuspended in 3 mL 0.85% saline",
              ),
              makeListObject("Centrifuged again, supernatant discarded"),
              makeListObject(
                "For the glass beads flask, pellet resuspended in 3 mL saline and added to the flask",
              ),
              makeListObject(
                "For the slides, pellets resuspended in 2 mL saline",
              ),
              makeListObject(
                "Glass slides placed in a tray and brought to 37°C incubator; 2 mL of inoculum gently pipetted onto each slide and left to sit for 2 hours",
              ),
              makeListObject(
                "Glass beads flask placed in 37°C incubator and shaken at 100 rpm",
              ),
              makeListObject(
                "After slides dried, 25 mL LB added to the container and set to shake at 37°C, 100 rpm",
              ),
              makeListObject(
                "Biofilm grown for 72 hours, replacing old LB with fresh media every ~24 hours",
              ),
              makeListObject(
                "Biofilm harvested from slides by scraping into microfuge tubes using a sterile plastic scraper",
              ),
              makeListObject(
                "Biofilm from glass beads harvested by pipetting off most media, adding beads with PBS into a Falcon tube, inverting to wash, and pipetting a sample into a microfuge tube",
              ),
            ])}
          </>
        ),
      })}
    </>
  );

  const biofilmContent7 = (
    <>
      {notebookEntry({
        researchers: "Rhyan McLean",
        objective:
          "Test some of the properties of the grown glass slide  biofilms to obtain results for math and modelling ",
        experimentalSteps: (
          <>
            {list([
              "One of the biofilm slide samples was saved and put in the 37°C oven overnight to dry out",
              "The dried biofilm was similar to the fresh biofilm, with a similar consistency, but could be scraped off and turned more orange instead of yellow",
              "The biofilm was scraped off with a plastic scraper and added to a pre-weighed microfuge tube; the weight of the biofilm was 2.6 mg",
              "The biofilm covered the length and width of the slide; the slide dimensions are 4.5 cm × 2 cm",
              "The slide is 1 mm thick, so the biofilm can be estimated to be about 1/4 mm thick",
            ])}
          </>
        ),
        outcomes:
          "These parameters are a good starting point, however more biofilms must be grown for CFU count and hydrogel tests. ",
      })}
    </>
  );

  const biofilmContent8 = (
    <>
      {notebookEntry({
        researchers: "Sharujan Satheeswaran",
        objective: "Creating biofilm to test the first hydrogel product on.",
        protocol: "",
        experimentalSteps: (
          <>
            <p>August 28, 2025</p>
            {list([
              "In a sterile test tube, inoculated 5 mL of LB media with 5 µL Amp100",
              "Inoculated with a few colonies from the July plate of BL21 with gelE",
              "This was put in the 37°C shaker overnight",
            ])}
            {gap()}
            <p>August 29, 2025</p>
            {list([
              "1 mL of overnight culture was added to a sterile 250 mL flask with 100 mL of LB",
              "This was set to shake at 220 rpm and 37°C",
              "The OD readings were as follows:",
            ])}
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Time Elapsed
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      OD
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      1 hour 30 minutes
                    </td>
                    <td className="border border-gray-300 px-4 py-2">0.055</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      2 hours 30 minutes
                    </td>
                    <td className="border border-gray-300 px-4 py-2">0.12</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      3 hours 30 minutes
                    </td>
                    <td className="border border-gray-300 px-4 py-2">0.363</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      4 hours
                    </td>
                    <td className="border border-gray-300 px-4 py-2">0.627</td>
                  </tr>
                </tbody>
              </table>
            </div>
            {list([
              "Approximately 4mL of washed and spun down inoculum was transferred onto 4 slides in 1 square container",
              "The slides were left to sit at 37C for 2 hours to fix the bacteria onto the slides",
              "25mL of LB media was added to the container, and the container was put in the 37C incubator shaking at 100rpm overnight",
            ])}
            {gap()}
            <p>August 30, 2025</p>
            {list([
              "After approximately 24 hours, 10mL of media was pipetted out and 10mL of fresh LB was added in.",
            ])}
            {gap()}
            <p>September 1, 2025</p>
            {list([
              "After approximately 48 hours, 10mL of media was pipetted out and 10mL of fresh LB was added in.",
            ])}
            {gap()}
            <p>September 2, 2025</p>
            {list([
              "After approximately 72 hours, the slides were harvested and used to test the hydrogel product on.",
            ])}
            {gap("10px")}
          </>
        ),
        outcomes:
          "This method is effective for cultivating biofilm for testing the solution.",
      })}
    </>
  );

  const biofilmContent9 = (
    <>
      {notebookEntry({
        researchers:
          "Douglas Moulton, Moby Hall, Rhyan McLean, and Mahnoor Butt",
        objective:
          "The purpose of this experiment is to harvest the grown biofilm, and test the phage-injected hydrogel on it. Plating will be done before and after phage exposure to determine if the phages inhibit biofilm growth.",
        protocol:
          "https://bio.libretexts.org/Bookshelves/Microbiology/Microbiology_Laboratory_Manual_(Hartline)/01%3A_Labs/1.15%3A_Determination_of_Bacterial_Numbers",
        experimentalSteps: (
          <>
            <p>September 4, 2025</p>
            <strong>Harvesting the Biofilm</strong>
            {list([
              "Stopped the shaker and extracted the container with the biofilm filled slides",
              "Two slides were removed to harvest to get an initial (pre phage) CFU count",
              "Two slides were removed for testing the hydrogel on",
            ])}
            {gap("10px")}
            <strong>Testing the Hydrogel</strong>
            {list([
              "On the hydrogel container, two sites were marked with a sharpie as phage injection sites",
              "A syringe had been pre sterilized with diluted bleach, DI water, and autoclaving",
              "The syringe was used to inject 100µL aliquots of T7 phage into each of the injection sites",
              "These phages had been previously aliquoted from the 1mL stocks in the 4C fridge using a P1000 pipette and sterile tips",
              "Using sterilized tweezers, one slide was taken out and placed directly onto the injection sites. Slides were flipped upside down so that the side containing the biofilm faced the hydrogel",
              "This was placed in the 4C fridge overnight as phages should react right away and 4C should preserve the phages",
              "We also attempted to visualize the slides under a microscope, but our microscope does not have the power to visualize it. So instead, only initial and final CFU counts will be performed, one on fresh biofilm and one after a day of exposure",
            ])}
            {gap("10px")}
            <strong>CFU Assay</strong>
            {list([
              "8 LB Amp100 plates were prepared",
              "4 dilutions were prepared of the initial bacterial biofilm: 10⁻², 10⁻⁴, 10⁻⁶, and 10⁻⁸",
              "Dilution of 10⁻² was made by aliquoting 10µL of the original biofilm and adding 990µL of molecular water",
              "Subsequent dilutions were made by taking 10µL of the previous dilution and adding 990µL of water",
              "100µL of each dilution was plated on a plate and the spread plate method was used",
              "Once plates were dry, they were inverted and incubated at 37C",
              "The other 4 plates were saved for tomorrow",
            ])}
            <div className="flex flex-row items-center justify-center gap-4">
              <div className="flex flex-col items-center">
                <img
                  src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/biofilm1.webp"
                  alt="Photo 1"
                  className="w-50 h-auto rounded-lg shadow-md"
                />
              </div>
            </div>
            {gap()}
            <p>September 5, 2025</p>
            <p>
              For the after phage exposure CFU assay, the same protocol was
              followed, taking sample from the bacterial culture surrounding the
              hydrogel
            </p>
            <p>
              The same dilutions were prepared and plated onto 100mg/mL
              Ampicillin LB Agar plates, and incubated at 37C
            </p>
            <p>Pre Phage Exposure Plates After 24 Hours:</p>
            <div className="flex flex-row items-center justify-center gap-4">
              <div className="flex flex-col items-center">
                <img
                  src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/biofilm2compressed.webp"
                  alt="Photo 2"
                  className="w-50 h-auto rounded-lg shadow-md"
                />
              </div>
            </div>
            <p>Pre Phage Exposure Plates After Approximately 44 Hours:</p>
            <div className="flex flex-row items-center justify-center gap-4">
              <div className="flex flex-col items-center">
                <img
                  src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/biofilm3.webp"
                  alt="Photo 3"
                  className="w-50 h-auto rounded-lg shadow-md"
                />
              </div>
            </div>
            <strong>
              Post Phage Exposure Plates After Approximately 44 Hours:
            </strong>
            <div className="flex flex-row items-center justify-center gap-4">
              <div className="flex flex-col items-center">
                <img
                  src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/biofilm4.webp"
                  alt="Photo 4"
                  className="w-50 h-auto rounded-lg shadow-md"
                />
              </div>
            </div>
            {gap("10px")}
          </>
        ),
        outcomes:
          "Pre phage exposure biofilm growth showed great numbers of bacteria, they were too numerous to obtain a count. However, the plates post phage exposure did not show much inhibition, only one plate appeared to have a decreased bacteria count. This experiment should be repeated with different phages and phage mixtures.",
      })}
    </>
  );

  const biofilmContent10 = (
    <>
      {notebookEntry({
        researchers: "Rhyan McLean",
        objective:
          "To produce more biofilm to be able to test more hydrogel systems.",
        experimentalSteps: (
          <>
            <p>September 6, 2025</p>
            <strong>Making LB</strong>
            {list([
              "Dissolved 20g of LB broth mix in 1L of DI water",
              "Aliquoted 200mL into 5 200mL bottles",
              "Autoclaved with 30 minutes sterilization",
            ])}
            <strong>Inoculation</strong>
            {list([
              "Pipetted 5mL of fresh sterile LB into an autoclaved test tube",
              "Pipetted 5µL of Amp100 into the test tube",
              "Using a plastic inoculating stick, swabbed several colonies of gelE19 BL21 from the July 31st plate and inoculated in the broth",
              "Set in the shaking incubator overnight at 37C and 230rpm",
            ])}
            {gap()}
            <p>September 7, 2025</p>
            {list([
              "Pipetted 100mL LB media into a sterile flask",
              "Added 1mL of overnight culture",
              "Added to the incubator at 37C and 220rpm",
              "Grew for approximately 4 hours, measuring OD periodically",
            ])}
            <p>
              The bacteria did not grow, even after adding an additional 1mL of
              starting culture to the flask. The OD values were extremely low
              and unchanging even after several hours.
            </p>
            {gap("10px")}
          </>
        ),
        outcomes:
          "There have been a few instances lately where overnight inoculations have had to be redone, so perhaps the plate of BL21 is becoming old and needs to be restreaked from the freezer stock. ",
      })}
    </>
  );

  const biofilmContent11 = (
    <>
      {notebookEntry({
        researchers: "Rhyan McLean, Lauren Bryant, Moby Hall, and Jeremy Siu",
        objective:
          "To make a fresh plate of E.coli to create new biofilm with as the last plate was not growing anymore.",
        experimentalSteps: (
          <>
            <strong>Preparation of Plates</strong>
            <p>September 9, 2025</p>
            {list([
              "Melted a 200mL bottle of premade LB Agar in the autoclave for 13 minutes",
              "When it was cooled, 200µL of Amp100 was added to the bottle",
              "The bottle was inverted to mix, and 8 plates were made (two were messed up), but about 20mL was aliquoted to each plate",
              "When these were dried and solidified, they were inverted and put in the 4C fridge",
            ])}
            <strong>Streaking Out Bacteria</strong>
            {list([
              "Using one of the fresh Amp100 LB plates, the BL21 with gelE19 freezer stock was streaked out using the streak method",
              "The plate was incubated in the 37C overnight",
            ])}
            {gap()}
            <p>September 11, 2025</p>
            {list([
              "In a sterile test tube, 5mL of the LB and 5µL of Amp100 were pipetted",
              "A few colonies of the fresh BL21 plate were added to the tube and was set in the 37C incubator shaking overnight at 200rpm",
            ])}
            {gap()}
            <p>September 12, 2025</p>
            <strong>Growth of Secondary Culture</strong>
            {list([
              "1mL of the overnight culture was added to 100mL LB in a sterile flask",
              "This was grown in the shaking incubator for 2 hours",
              "After 2 hours, the OD was only 0.01. After this, 2 more mL of overnight culture was added and was put in the incubator for 40 mins",
              "After this, the OD was only 0.029. After another 52 minutes, the OD was 0.059. This growth was scrapped",
            ])}
            <strong>Inoculating a New Culture</strong>
            {list([
              "In a fresh tube, 5mL of LB, 5µL of Amp100, and a few colonies off the fresh plate were added and put in the 37C overnight at 200 rpm.",
            ])}
            {gap()}
            <p>September 13, 2025</p>
            <strong>Growth of Culture</strong>
            {list([
              "In a fresh sterile flask, 100mL of LB was added along with 2mls of overnight culture, and put in the shaking incubator at 220rpm and 37C.",
              "The OD readings were recorded as follows:",
            ])}
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 rounded-lg">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      Time Elapsed
                    </th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">
                      OD
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      1 hour 30 minutes
                    </td>
                    <td className="border border-gray-300 px-4 py-2">0.064</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      2 hours
                    </td>
                    <td className="border border-gray-300 px-4 py-2">0.134</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      2 hours 20 minutes
                    </td>
                    <td className="border border-gray-300 px-4 py-2">0.221</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      2 hours 40 minutes
                    </td>
                    <td className="border border-gray-300 px-4 py-2">0.580</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2">
                      3 hours
                    </td>
                    <td className="border border-gray-300 px-4 py-2">0.639</td>
                  </tr>
                </tbody>
              </table>
            </div>
            {gap("10px")}
            <strong>Making Plates</strong>
            {list([
              "200mL of premade LB agar was melted in the instapot for 14 minutes",
              "200µL of Amp100 stock was added and the bottle was inverted",
              "Plates were poured, approximately 20mL per plate",
              "8 plates were made, 2 were messed up",
            ])}
            <strong>Fixing Bacteria to the Slides</strong>
            {list([
              "After the intended OD was reached, the math was calculated for inoculation of each slide. Formula is (volume)(intended starting OD)/(current OD)=volume of cells to add",
              "(25mL)(0.1)/(0.639)=3.91mL per slide",
              "These volumes were added to three falcon tubes, and spun down at 8000rpm for 3 minutes",
              "Supernatant was discarded. The pellet was resuspended in 3mL 0.85% saline. This was spun down again, and supernatant was discarded",
              "The tubes for the slides were resuspended in 2mL saline",
              "The glass slides were put in a tray and brought to the 37C incubator. The 2mL of inoculum were gently pipetted onto the slides, and left to sit for 2 hours to fix the bacteria onto the slides",
              "Once the bacteria had fixed to the slides, they were ready to be setup",
              "2 slides were put into two containers for a total of 4 slides",
              "20mLs LB media were added to each container and it was added to the 37C incubator to shake at 100rpm",
            ])}
            {gap()}
            <p>September 14, 2025</p>
            {list([
              "After 24 hours, approximately 10mLs of media were taken out of each container, and 10 mL of fresh LB was added.",
            ])}
            {gap()}
            <p>September 15, 2025</p>
            {list([
              "After 48 hours, approximately 5mL of media were taken out of each container, and 10mL of fresh LB was added.",
            ])}
            {gap()}
            <p>September 16, 2025</p>
            {list([
              "After apprixmately 72 hours, the slides were harvested and used to test on the biofilm.",
            ])}
            {gap("10px")}
          </>
        ),
        outcomes:
          "One of the containers of slides turned out yellow, and the media was opaque due to E.coli density. This was what the biofilm was expected to look like. The other container of slides had media that appeared orange. This is likely contaminated, and this container of slides was discarded.",
      })}
    </>
  );

  const biofilmContent12 = (
    <>
      {notebookEntry({
        researchers:
          "Olivera Gojsevic, Emily Leung, Moby Hall, Alex D’Souza, Rhyan McLean",
        objective:
          "To test the hydrogel solution with different types of phages to see if it is more effective at combatting the biofilm formed. This time, we will test one type of phage on one half (lambdavir), and a mixture of three phages, T7, T4, and lambdavir on the other half.",
        protocol:
          "https://bio.libretexts.org/Bookshelves/Microbiology/Microbiology_Laboratory_Manual_(Hartline)/01%3A_Labs/1.14%3A_Acid-Fast_Stain",
        experimentalSteps: (
          <>
            <p>September 16, 2025</p>
            <strong>Preparing the Phages for Injection</strong>
            {list([
              "Using a P1000 pipette, 100µL of lambdavir phage was aliquoted into a microfuge tube",
              "Using a P1000 pipette, 100µL of T4, T7, and lambdavir phages were aliquoted into a microfuge tube",
              "These were placed back at 4C until use",
            ])}
            <strong>Harvesting the Biofilm</strong>
            {list([
              "Stopped the shaker and extracted the container with the biofilm filled slides",
              "One slide was removed to harvest to get an initial (pre phage) CFU count",
              "Two slides were removed for testing the hydrogel on",
              "Sterilized tweezers were used to handle biofilm slides",
            ])}
            <strong>Testing the Hydrogel</strong>
            {list([
              "On the hydrogel container, two sites were marked with a sharpie as phage injection sites",
              "A syringe had been pre sterilized with diluted bleach, DI water, and autoclaving",
              "The syringe was first used to inject 100µL of the lambdavir phage into the hydrogel",
              "Next, the syringe was used to inject 100µL out of the 300µL phage mixture",
              "These phages had been previously aliquoted from the 1mL stocks in the 4C fridge using a P1000 pipette and sterile tips",
              "Using sterilized tweezers, one slide was taken out and placed directly onto the injection sites. Slides were flipped upside down so that the side containing the biofilm faced the hydrogel",
              "This was placed in the 4C fridge overnight as phages should react right away and 4C should preserve the phages",
            ])}
            <strong>CFU Assay</strong>
            {list([
              "Assay was done using previously prepared Amp100 LB plates",
              "4 dilutions were prepared of the initial bacterial biofilm: 10^-2, 10^-4, 10^-6, and 10^-8",
              "Dilution of 10^-2 was made by aliquoting 10µL of the original biofilm and adding 990µL of molecular water",
              "Subsequent dilutions were made by taking 10µL of the previous dilution and adding 990µL of water",
              "100µL of each dilution was plated on a plate and the spread plate method was used",
              "Once plates were dry, they were inverted and put in the 37C incubator",
            ])}
            {gap()}
            <p>September 17, 2025</p>
            {list([
              "The same protocol was followed, making two sets of dilutions: one for lambdavir and one for the lambdavir mixture",
              "The same dilutions were prepared and plated onto 100µg/mL Amp100 LB plates, and incubated at 37C overnight",
            ])}
            {gap("10px")}
          </>
        ),
        outcomes:
          "No bacteria grew on the CFU plates that were post phage exposure, however nothing grew on the original plates prior to phage exposure either. This is most likely an error in plate preparation, or perhaps the metal spreader was too hot when plating the bacterial biofilm dilutions. This test should be repeated.",
      })}
    </>
  );

  const biofilmContent13 = (
    <>
      {notebookEntry({
        researchers:
          "Aadila Zakir Hussain, Moby Hall, Alex D’Souza, Rhyan McLean",
        objective:
          "To create another biofilm for additional testing of the hydrogel product, to replicate the previous experiment.",
        experimentalSteps: (
          <>
            <p>September 26, 2025</p>
            {list([
              "In a sterile test tube, 5mL of the LB and 5µL of Amp100 were pipetted",
              "A few colonies of the September BL21 plate were added to the tube and set in the 37C incubator shaking overnight at 200rpm",
            ])}
            {gap()}
            <p>September 27, 2025</p>
            <strong>Growth of Secondary Culture</strong>
            {list([
              "2mL of the overnight culture was added to 100mL LB in a sterile flask",
              "This was grown in the shaking incubator for 2 hours",
              "The OD was continually monitored until it reached a final OD of 0.597",
            ])}
            <strong>Preparing a New Biofilm</strong>
            {list([
              "After the OD was reached, cells were aliquoted to reach a final starting OD of 0.1",
              "Cells were centrifuged and washed and resuspended in 0.9% saline solution",
              "Cells were pipetted onto the glass slides and fixed onto the slides by an hour of incubation at 37, and then by holding the tray far above an open flame until fixed",
              "After the cells were fixed, 25mL of LB was pipetted into a plastic container and the slides were placed inside",
              "The container was incubated at 37C and 100rpm",
            ])}
            {gap()}
            <p>September 28, 2025</p>
            {list([
              "After 24 hours, approximately 5mL of LB was removed and 10mL of fresh LB was added to the container.",
            ])}
            {gap()}
            <p>September 29, 2025</p>
            {list([
              "After 48 hours, approximately 5mL of LB was removed and 10mL of fresh LB was added.",
            ])}
            {gap()}
            <p>September 30, 2025</p>
            {list([
              "After 72 hours of biofilm growth, the slides were harvested and used for testing.",
            ])}
            {gap("10px")}
          </>
        ),
        outcomes:
          "Yellow opaque biofilms were created on the slides, looking similar to previous trails.",
      })}
    </>
  );

  const biofilmContent14 = (
    <>
      {notebookEntry({
        researchers: "Rhyan McLean and Alex D'Souza",
        objective:
          "To replicate the previous phage test on the hydrogel to observe degradation of the biofilm.",
        protocol:
          "https://bio.libretexts.org/Bookshelves/Microbiology/Microbiology_Laboratory_Manual_(Hartline)/01%3A_Labs/1.15%3A_Determination_of_Bacterial_Numbers",
        experimentalSteps: (
          <>
            <p>September 30, 2025</p>
            <strong>
              Preparation of Phages for Injection and Preparation of Syringe
            </strong>
            {list([
              "Prior to use the syringe was sterilized in 0.1% bleach solution for 20 minutes, then rinsed with DI water",
              "After that it was autoclaved with 30 minute sterilization",
              "Using a P1000 pipette, 100µL of lambdavir phage was aliquoted into a microfuge tube",
              "Using a P1000 pipette, 100µL of each T4, T7, and lambdavir phages were aliquoted into a microfuge tube (for a total of 300µL)",
              "These were stored at 4C until use",
            ])}
            <strong>Harvest of the Biofilm</strong>
            {list([
              "Stopped the shaker and extracted the container with the biofilm filled slides",
              "A sample was taken to get initial (pre phage) CFU count",
              "Two slides were removed for testing the hydrogel on",
              "Sterilized tweezers were used to handle biofilm slides",
            ])}
            <strong>Testing of the Hydrogel System</strong>
            {list([
              "On the hydrogel container, two sites were marked with a sharpie as phage injection sites",
              "The syringe was first used to inject 100µL of the lambdavir phage into the hydrogel. Then, 100µL of the phage mixture was injected into the other site",
              "Phages are slowly injected beneath the surface of the hydrogel to disperse throughout the hydrogel",
              "Using sterilized tweezers, one slide was taken out and placed directly onto the injection sites. Slides were flipped upside down so that the side containing the biofilm faced the hydrogel",
              "This was placed in the 4C fridge overnight as phages should react right away and 4C should preserve the phages",
            ])}
            <strong>CFU Assay</strong>
            {list([
              "Assay was done using freshly prepared Amp100 plates",
              "4 dilutions were prepared of the initial bacterial biofilm, 10-2, 10-4, 10-6, and 10-8",
              "Dilution of 10-2 was taken by aliquoting 10µL of the original biofilm and adding 990µL of DI water",
              "Subsequent dilutions were made by taking 10µL of the previous dilution and adding 990µL of water",
              "100µL of each dilution was plated on a plate and the spread plate method was used",
              "Once plates were dry they were inverted and put to incubate in the 37C incubator",
            ])}
            {gap()}
            <p>October 1, 2025</p>
            {list([
              "The same protocol was followed to do a CFU assay post phage exposure, making two sets of dilutions, one for lambdavir and one for the lambdavir mixture",
              "The same dilutions were prepared and plated onto 100mg/mL Amp100 LB plates, and incubated at 37C overnight",
              "Small holes were seen in the hydrogel around the phage injection site",
              "The phage liquid had disappeared in the injection site",
              "The biofilm on the slide that had been in contact with the phage was gone, the only biofilm left was on top of the slide at the end of the slide (the end that had not been exposed to phages)",
            ])}
            <p>
              Here is an image of the degraded biofilm, towards the top of the
              image shows some leftover biofilm in the left corner, while the
              bottom the biofilm near the phage injection site shows no biofilm.
            </p>
            <div className="flex flex-row items-center justify-center gap-4">
              <div className="flex flex-col items-center">
                <img
                  src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/biofilm5compressed.webp"
                  alt="Photo 5"
                  className="w-50 h-auto rounded-lg shadow-md"
                />
              </div>
            </div>
            <p>
              This image shows the small holes that are present in the hydrogel
              after exposure to phages. Holes look like tiny pinpricks.
            </p>
            <div className="flex flex-row items-center justify-center gap-4">
              <div className="flex flex-col items-center">
                <img
                  src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/biofilm6compressed.webp"
                  alt="Photo 6"
                  className="w-50 h-auto rounded-lg shadow-md"
                />
              </div>
            </div>
            {gap()}
            <p>October 2, 2025</p>
            <p>
              The plates were followed up on, however no growth was seen on any
              of the sets of plates.
            </p>
            {gap()}
            <p>October 3, 2025</p>
            <p>
              The plates were checked in on again, and some growth was seen on
              the lambdavir plates, but no growth was seen on the phage mixture
              plates.{" "}
            </p>
            <div className="flex flex-row items-center justify-center gap-4">
              <div className="flex flex-col items-center">
                <img
                  src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/biofilm7compressed.webp"
                  alt="Photo 7"
                  className="w-50 h-auto rounded-lg shadow-md"
                />
              </div>
            </div>
            <div className="flex flex-row items-center justify-center gap-4">
              <div className="flex flex-col items-center">
                <img
                  src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookecoli/biofilm8compressed.webp"
                  alt="Photo 8"
                  className="w-50 h-auto rounded-lg shadow-md"
                />
              </div>
            </div>
            {gap("10px")}
          </>
        ),
        outcomes:
          "Evidence of degradation is present (holes in hydrogel, reduced biofilm amount, phage mixture gone even when inspecting the phage site with a needle tip. However, it is unsure why colonies of E.coli are not appearing on the original plates pre exposure to biofilm. The plates used for the pre phage CFU assay were from last assay, so the plate preparation may have been incorrect. The plates used for the post phage exposure were fresh. This assay suggests that phages are working to degrade biofilms, and that a phage cocktail is more effective than a singular type of phage. Additionally, the gelE in biofilms appears to degrade the gelatin in the hydrogel to some extent (tiny holes).",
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
          title:
            "Resuspension of Primers & PCR Amplification of pATEXP plasmids",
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
          title: "Gibson Assembly and Transformation",
          date: "July 16-17, 2025",
          content: gibsonContent1,
        },
        {
          title: "Confirmation PCR of Transformation",
          date: "July 23, 2025",
          content: gibsonContent2,
        },
        {
          title: "Transformation into BL21",
          date: "July 25-29, 2025",
          content: gibsonContent3,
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
          title: "TEsting of Growth Conditions for E.coli Biofilm",
          date: "July 2, 2025",
          content: biofilmContent1,
        },
        {
          title: "Testing Growth Conditions Room Temp",
          date: "July 20, 2025",
          content: biofilmContent2,
        },
        {
          title: "Inoculation of the Drip Flow Reactor - Attempt 1",
          date: "August 2-3, 2025",
          content: biofilmContent3,
        },
        {
          title: "Inoculation of the Drip Flow Reactor - Attempt 2",
          date: "August 9-11, 2025",
          content: biofilmContent4,
        },
        {
          title: "Inoculation of gelE E.coli",
          date: "August 13-14, 2025",
          content: biofilmContent5,
        },
        {
          title: "Alternative Growth of Biofilm",
          date: "August 15-19, 2025",
          content: biofilmContent6,
        },
        {
          title: "Assessing Biofilm",
          date: "August 19, 2025",
          content: biofilmContent7,
        },
        {
          title: "Continued Growth of Biofilm",
          date: "August 28-September 2, 2025",
          content: biofilmContent8,
        },
        {
          title: "Quantification of Biofilm Cells",
          date: "September 4-6, 2025",
          content: biofilmContent9,
        },
        {
          title: "More Biofilm Growth",
          date: "September 6-10, 2025",
          content: biofilmContent10,
        },
        {
          title: "Preparation of Fresh E.coli",
          date: "September 9-16, 2025",
          content: biofilmContent11,
        },
        {
          title: "Testing of the Biofilm",
          date: "September 16-19, 2025",
          content: biofilmContent12,
        },
        {
          title: "Continued Growth of Biofilm",
          date: "September 26-30, 2025",
          content: biofilmContent13,
        },
        {
          title: "Testing of Biofilm",
          date: "September 30-October 3, 2025",
          content: biofilmContent14,
        },
      ]}
      onBack={() => setPageIndex(0)}
    />,
  ];

  return <>{pages[pageIndex]}</>;
}
