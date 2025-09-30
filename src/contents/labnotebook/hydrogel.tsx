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

const solutionPrepContent = (
  <>
    <h5 style={{ textAlign: "right" }}>July 12, 2025</h5>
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
        borderCollapse: "collapse",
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
const troubleshootingContent = (
  <>
    <p>asdkjfhs</p>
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
    icon: <WaterDropGrey className="w-6 h-6" />,
    content: solutionPrepContent,
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting of Hydrogel Preparation Steps",
    icon: <WaterDropGrey className="w-6 h-6" />,
    content: troubleshootingContent,
  },
  {
    id: "gelMA-prep",
    title: "Finalized GelMA Preparation",
    icon: <WaterDropGrey className="w-6 h-6" />,
    content: gelMAPrepContent,
  },
  {
    id: "hydrogel-curing",
    title: "Hydrogel Curing",
    icon: <WaterDropGrey className="w-6 h-6" />,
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
