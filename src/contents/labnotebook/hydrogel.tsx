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
        "Centrifuged 15 mL of the GelMA solution made on July 12 in a MWCO 10 kDa Ultra Centrifugal Filter (”centricon”) at a speed of 4000rpm for 15 minutes to remove unreacted methacrylic anhydride and excess PBS salts",
        [
          makeListObject(
            "Clear, thick jelly-like substance was recovered and moved to storage in the freezer (-80 degrees Celsius)"
          ),
          makeListObject("There was a lot of flow-through"),
        ]
      ),
      makeListObject(
        "Added another 15 mL of the GelMA solution to the centricon and spun at 4000rpm for 25 minutes",
        [
          makeListObject(
            "Very little flow-through was seen and no gel could be recovered"
          ),
          makeListObject(
            "Suspected the centrifugal filter was clogged with the gel"
          ),
        ]
      ),
    ])}
    <div className="grid grid-cols-2 gap-4">
      <img
        src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookhydrogel/july12filtergel1.webp"
        alt="Photo 1"
        className="max-w-full h-auto"
      />
      <img
        src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookhydrogel/july12filtergel2.webp"
        alt="Photo 2"
        className="max-w-full h-auto"
      />
    </div>
  </>
);

const july12 = (
  <>
    {notebookEntry({
      researchers: "Aadila Zakir Hussain, Moby Hall, and Rhyan McLean",
      objective:
        "Do a small-scale test of hydrogel reagents to ensure a gel will form. ",
      protocol: undefined,
      experimentalSteps: july12ExperimentalSteps,
      outcomes:
        "Very little gel was recovered. For next time, try using dialysis tubing to filter large volumes of sample more economically and avoid damaging the centricon further. ",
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

const july25ExperimentalSteps = (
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

const july25 = (
  <>
    {notebookEntry({
      researchers: "Aadila Zakir Hussain",
      objective: "Remake GelMA solution and dialyze using dialysis tubing.",
      protocol:
        "https://cect.umd.edu/sites/cect.umd.edu/files/Gelatin%20Methacrylate%20Synthesis.pdf",
      experimentalSteps: july25ExperimentalSteps,
      outcomes:
        "Preparation seems successful, dialyze the rest of the GelMA solution using this technique.",
    })}
  </>
);

const july29ExperimentalSteps = (
  <>
    <strong>GelMA solution</strong>
    {formatList([
      makeListObject(
        "50.04 g of gelatin was dissolved in 500 mL of 1x PBS solution at 50 degrees Celsius while stirring"
      ),
      makeListObject(
        "After dissolution, 40.00 mL of methacrylic anhydride was added to the gelatin solution dropwise "
      ),
      makeListObject(
        "Solution continued to be stirred at 50 degrees Celsius for 1 hour to ensure proper reaction conditions can occur "
      ),
    ])}
    <div className="grid grid-cols-2 gap-0 w-full">
      <div className="relative w-full aspect-[4/5]">
        <img
          src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookhydrogel/july29-1.webp"
          alt="Photo 1"
          className="absolute inset-0 h-full w-full object-contain rotate-90 [transform-origin:center]"
        />
      </div>
      <div className="relative w-full aspect-[4/5]">
        <img
          src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookhydrogel/july29-2.webp"
          alt="Photo 2"
          className="absolute inset-0 h-full w-full object-contain rotate-90 [transform-origin:center]"
        />
      </div>
    </div>
    {formatList([
      makeListObject(
        "After 1 hour, reaction was quenched with 250 mL of 1x PBS and immediately cooled to room temperature in a water bath "
      ),
      makeListObject(
        "Cooled solution was centrifuged at 1000 xg for 2 minutes to pellet out excess methacrylic anhydride  "
      ),
      makeListObject("The supernatant was collected"),
    ])}
    <img
      src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookhydrogel/july29-3.webp"
      alt="Photo 3"
      className="max-w-[80%] mx-auto"
    />
    {gap()}
    <strong>Dialysis</strong>
    {formatList([
      makeListObject("Soaked dialysis tubing in deionized water for 30minutes"),
      makeListObject(
        "Poured GelMA supernatant into dialysis tubing (which will be used to buffer exchange the PBS salts out) "
      ),
      makeListObject(
        "Tubing was placed in deionized water and gently stirred at 40 degrees Celsius "
      ),
      makeListObject(
        "40 degree deionized water was replaced every 24 hours for 72 hours",
        [makeListObject("The tubing was dialyzed for a total of 3 days")]
      ),
    ])}
    <div className="grid grid-cols-2 gap-0 w-full">
      <div className="relative w-full aspect-[4/5]">
        <img
          src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookhydrogel/july29-4.webp"
          alt="Photo 4"
          className="absolute inset-0 h-full w-full object-contain rotate-90 [transform-origin:center]"
        />
      </div>
      <div className="relative w-full aspect-[4/5]">
        <img
          src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookhydrogel/july29-5.webp"
          alt="Photo 5"
          className="absolute inset-0 h-full w-full object-contain rotate-90 [transform-origin:center]"
        />
      </div>
    </div>
    <strong>Lyophilization (freeze dry preparation)</strong>
    {formatList([
      makeListObject(
        "After 3 days in dialysis, samples were aliquoted into 50 mL falcon tubes to freeze in the -80 degree Celsius freezer overnight"
      ),
      makeListObject(
        "The next morning, samples were taken out of the freezer, the falcon tube caps were removed, and Parafilm was placed over the tubes"
      ),
      makeListObject("A pipette tip was used to poke holes in the Parafilm"),
      makeListObject(
        "Samples were placed in a lyophilizer for 6 days to ensure proper freeze drying"
      ),
    ])}
  </>
);

const july29 = (
  <>
    {notebookEntry({
      researchers: "Aadila Zakir Hussain and Rhyan McLean",
      objective:
        "Do a large-scale preparation of GelMA using finalized dialysis protocol and lyophilize to get the GelMA into a fine powder. Objective is to make a large stock that is aliquoted, so it can be taken to polymerize when needed",
      protocol:
        "https://cect.umd.edu/sites/cect.umd.edu/files/Gelatin%20Methacrylate%20Synthesis.pdf",
      experimentalSteps: july29ExperimentalSteps,
      outcomes:
        "Dialysis worked successfully to prepare the samples. Was able to detect excess reagent leaving the sample due to changes in scent of the dialysis water decreasing in strength over time. Use lyophilized GelMA to test varying concentrations of % w/v GelMA solution for hydrogel curing.",
    })}
  </>
);

const gelMAPrepContent = (
  <>
    <div className="flex justify-between">
      <h5 className="text-base font-semibold">Preparing GelMA and Dialysis</h5>
      <h5 className="text-base font-semibold">July 25-27, 2025</h5>
    </div>
    {july25}

    <div className="flex justify-between">
      <h5 className="text-base font-semibold">
        Large-scale Preparation of GelMA, Dialysis, and Lyophilization
      </h5>
      <h5 className="text-base font-semibold">July 29 - August 1, 2025</h5>
    </div>
    {july29}
  </>
);

const aug15 = (
  <>
    <p></p>
  </>
);
const aug25 = (
  <>
    <p></p>
  </>
);
const sep13 = (
  <>
    <p></p>
  </>
);
const sep28 = (
  <>
    <p></p>
  </>
);

const hydrogelCuringContent = (
  <>
    <div className="flex justify-between">
      <h5 className="text-base font-semibold">
        Testing Varying Hydrogel Concentrations
      </h5>
      <h5 className="text-base font-semibold">August 15, 2025</h5>
    </div>
    {aug15}

    <div className="flex justify-between">
      <h5 className="text-base font-semibold">Hydrogel Curing (UV)</h5>
      <h5 className="text-base font-semibold">August 25, 2025</h5>
    </div>
    {aug25}

    <div className="flex justify-between">
      <h5 className="text-base font-semibold">
        Preparation of a Fresh Hydrogel
      </h5>
      <h5 className="text-base font-semibold">September 13, 2025</h5>
    </div>
    {sep13}

    <div className="flex justify-between">
      <h5 className="text-base font-semibold">
        Preparation of Another Hydrogel
      </h5>
      <h5 className="text-base font-semibold">September 28, 2025</h5>
    </div>
    {sep28}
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
