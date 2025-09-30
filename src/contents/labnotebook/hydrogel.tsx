import WaterDropGrey from "../../assets/waterdrop-grey.svg?react";
import WaterDrop from "../../assets/waterdrop.svg?react";
import { ScrollableSection } from "../../components/ScrollableSection";
import { lenisRef } from "../../utils/lenisInstance";
import BackButton from "../../components/BackButton";
import { useEffect } from "react";
import { useBackgroundColor } from "../../context/BackgroundColorContext";

function gap(x?: string) {
  return <div style={{ marginTop: x ?? "40px" }} />;
}

function list(points: string[]) {
  return (
    <ul className="list-disc space-y-4" style={{ paddingLeft: "40px" }}>
      {points.map((x) => (
        <li>{x}</li>
      ))}
    </ul>
  );
}

class List {
  text: string;
  children: List[];

  constructor(text: string, children: List[]) {
    this.text = text;
    this.children = children;
  }
}

function makeListObject(text: string, children?: List[]) {
  return new List(text, children ?? []);
}

function formatList(list: List[], level: number = 0): JSX.Element {
  return (
    <ul className={`list-disc space-y-2 ${level > 0 ? `pl-${level * 5}` : ""}`}>
      {list.map((item, index) => (
        <li key={index}>
          {item.text}
          {item.children.length > 0 && (
            <div className="mt-2">{formatList(item.children, level + 1)}</div>
          )}
        </li>
      ))}
    </ul>
  );
}

interface NotebookEntryProps {
  researchers: string;
  objective: string;
  protocol?: string;
  experimentalSteps: JSX.Element;
  outcomes: string;
}

function notebookEntry({
  researchers,
  objective,
  protocol,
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
              href="https://www.sigmaaldrich.com/US/en/support/calculators-and-apps/10x-phosphate-buffered-saline?srsltid=AfmBOoripq1JGKImb7Uo-Smz72wXIO1J6Sx2hb7HTVBFOM3rvlenl_Lz"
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
      </p>
      {gap()}
      <h5>Experimental steps:</h5>
      {experimentalSteps}
      {gap()}
      <p>Outcomes: {outcomes}</p>
      {gap("60px")}
    </>
  );
}

const solutionPrepContent = (
  <>
    <p>
      <strong>Researchers:</strong> Aadila Zakir Hussain and Moby Hall <br />
      <strong>Objective:</strong> The objective is to prepare PBS buffer and
      GelMA solution to begin dialysis <br />
      <strong>
        <a
          href="https://www.sigmaaldrich.com/US/en/support/calculators-and-apps/10x-phosphate-buffered-saline?srsltid=AfmBOoripq1JGKImb7Uo-Smz72wXIO1J6Sx2hb7HTVBFOM3rvlenl_Lz"
          target="_blank"
          style={{ color: "inherit", fontWeight: "bold" }}
        >
          Protocol
        </a>
      </strong>
    </p>
    {gap()}
    <h5>Experimental steps:</h5>
    <p>Preparation of 1L 5X PBS stock</p>
    <table
      style={{
        width: "min(600px, 100%)",
        border: "1px solid #ccc",
      }}
    >
      <thead>
        <tr>
          <th
            style={{
              textAlign: "left",
              padding: "0 10px",
              border: "1px solid #ccc",
            }}
          >
            Reagent
          </th>
          <th
            style={{
              textAlign: "left",
              padding: "0 10px",
              border: "1px solid #ccc",
            }}
          >
            Mass
          </th>
        </tr>
      </thead>
      <tbody>
        {[
          ["Potassium Chloride", "1.0 g"],
          ["Sodium Phosphate Heptahydrate", "7.2 g"],
          ["Potassium Phosphate", "1.2 g"],
          ["Sodium Hydroxide", "used to bring pH to 7.4"],
          ["Deionized Water", "filled to 1L mark on volumetric flask"],
          ["Sodium Chloride", "40 g"],
        ].map(([reagent, mass]) => (
          <tr key={reagent}>
            <td
              style={{
                padding: "5px 10px",
                border: "1px solid #ccc",
              }}
            >
              {reagent}
            </td>
            <td
              style={{
                padding: "5px 10px",
                border: "1px solid #ccc",
              }}
            >
              {mass}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    {gap("20px")}
    {list([
      "The 5x buffer, was adjusted to pH 7.4 with 1M NaOH",
      "Then, was filled to the 1L mark, and autoclaved for sterilization",
    ])}
    {gap()}
    <p>Preparation of GelMA Solution</p>
    {list([
      "5.00 g of gelatin was dissolved in 50 mL of 1X PBS solution at 50 degrees Celsius while stirring",
      "After dissolution, 4.00 mL of methacrylic anhydride was added to the gelatin solution dropwise",
      "Solution continued to be stirred at 50 degrees Celsius for 1 hour to ensure proper reaction conditions can occur",
      "After 1 hour, reaction was quenched with 50 mL of 1X PBS",
      "Finished reaction was covered with aluminum foil and stored at 4 degrees Celsius to prevent degradation",
    ])}
    {gap()}
    <p>
      Outcomes: The solution was prepared, it is ready to continue to dialysis
      to filter excess methacrylic anhydride and PBS salts.
    </p>
  </>
);

const july12ExperimentalSteps = (
  <>
    {formatList([
      makeListObject(
        "Remade double the amount of GelMA solution following the protocol from July 12",
        [
          makeListObject(
            "Temperatures were strictly adhered to (only the amount of GelMA was doubled)"
          ),
        ]
      ),
      makeListObject(
        "Soaked a 25 cm strip of dialysis tubing (33 mm x 22 mm) in deionized water for 40 minutes"
      ),
      makeListObject(
        "Poured ~50 mL of GelMA solution into dialysis tubing (which will be used to buffer exchange the PBS salts out)"
      ),
      makeListObject(
        "Tubing was placed in deionized water and gently stirred at 40 degrees Celsius"
      ),
      makeListObject(
        "40 degree deionized water was replaced every 24 hours for 48 hours",
        [makeListObject("The tubing was dialyzed for a total of 2 days")]
      ),
    ])}
    <div className="mx-auto py-6">
      <img
        src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookhydrogel/hydrogel1.webp"
        className="block mx-auto h-[80vh] w-auto object-contain rotate-90 [transform-origin:center]"
      />
    </div>
    {formatList([
      makeListObject(
        "After 2 days in dialysis, the concentration of GelMA solution was measured at 280 nm using a UV-Vis Spectrophotometer with the application Simple Reads",
        [makeListObject("Absorbance = 0.2527")]
      ),
    ])}
    <img
      src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookhydrogel/hydrogel2.webp"
      className="max-w-[80%] mx-auto"
    />
  </>
);

const july12 = (
  <>
    {notebookEntry({
      researchers: "Aadila Zakir Hussain",
      objective: "Remake GelMA solution and dialyze using dialysis tubing.",
      protocol:
        "https://cect.umd.edu/sites/cect.umd.edu/files/Gelatin%20Methacrylate%20Synthesis.pdf",
      experimentalSteps: july12ExperimentalSteps,
      outcomes:
        "Preparation seems successful, dialyze the rest of the GelMA solution using this technique.",
    })}
  </>
);

const july17ExperimentalSteps = (
  <>
    {formatList([
      makeListObject(
        "Crushed the hydrogel in the -80 degrees Celsius freezer with a spatula",
        [
          makeListObject(
            "It had a more slush-like texture than expected (more liquid) which lead to its inability to be weighed"
          ),
        ]
      ),
      makeListObject(
        "Added majority of crushed hydrogel to 100 mL of 1X PBS at 40 degrees Celsius to dissolve it "
      ),
      makeListObject(
        "After dissolution, added 0.24 g of Irgacure (a photoinitiator)"
      ),
      makeListObject(
        "Thinly coated the bottom of a recrystallization dish with the solution"
      ),
      makeListObject(
        "Put the recrystallization dish in an Airclean PCR Workstation 600 and turned on the UV setting to cure the gel for a minute",
        [
          makeListObject(
            "Gel did not cure and was deemed unusable due to the wavelength of light not being compatible"
          ),
        ]
      ),
    ])}
    <img
      src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookhydrogel/hydrogel3.webp"
      className="max-w-[80%] mx-auto"
    />
  </>
);

const july17 = (
  <>
    {notebookEntry({
      researchers: "Aadila Zakir Hussain, Emily Leung, and Olivera Gojsevic",
      objective:
        "To cure the jelly-like substance recovered from July 12 using UV radiation.",
      protocol:
        "https://cect.umd.edu/sites/cect.umd.edu/files/Gelatin%20Methacrylate%20Synthesis.pdf",
      experimentalSteps: july17ExperimentalSteps,
      outcomes:
        "The polymerization of the gel was not successful. Get access to a UV lamp to cure the hydrogel at exactly 365 nm.",
    })}
  </>
);
const troubleshootingContent = (
  <>
    <div className="flex justify-between">
      <h5 className="text-base font-semibold">
        Dialysis of Hydrogel Using Ultra Centrifugal Filter
      </h5>
      <h5 className="text-base font-semibold">July 12, 2025</h5>
    </div>
    {july12}
    <div className="flex justify-between">
      <h5 className="text-base font-semibold">
        Curing Filtered Gel Using UV Radiation
      </h5>
      <h5 className="text-base font-semibold">July 17, 2025</h5>
    </div>
    {july17}
  </>
);
const gelMAPrepContent = (
  <>
    <p>asdkjfhs</p>
  </>
);
const hydrogelCuringContent = (
  <>
    <p>asdkjfhs</p>
  </>
);

const sections = [
  {
    id: "solution-prep",
    title: "Preparation of 5x PBS stock and GelMA solution",
    icon: <h4>July 12, 2025</h4>,
    content: solutionPrepContent,
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting of Hydrogel Preparation Steps",
    icon: <></>,
    content: troubleshootingContent,
  },
  {
    id: "gelMA-prep",
    title: "Finalized GelMA Preparation",
    icon: <></>,
    content: gelMAPrepContent,
  },
  {
    id: "hydrogel-curing",
    title: "Hydrogel Curing",
    icon: <></>,
    content: hydrogelCuringContent,
  },
];

export function Hydrogel() {
  const { setColor } = useBackgroundColor();
  useEffect(() => {
    setColor("#2b3b2bff");
  }, [setColor]);
  lenisRef.current?.lenis?.scrollTo(0, { immediate: true });
  return (
    <>
      <style>{`
        .hydrogel-container p {
          lineHeight: 2;
          fontWeight: 500;
        }
      `}</style>
      <div className="text-[#D9D9D9] hydrogel-container">
        <BackButton path="/lab-notebook" />
        <div className="relative flex flex-col items-center justify-center">
          <div className="flex items-center justify-center text-sm md:text-2xl lg:text-4xl font-bold gap-4">
            <WaterDrop className="w-15 h-15" />
            <span>Hydrogel Construction</span>
          </div>
        </div>
        <ScrollableSection sections={sections} />
      </div>
    </>
  );
}
