import { useEffect } from "react";
import WaterDrop from "../assets/waterdrop.svg?react";
import PageTitle from "../components/PageTitle";
import { ScrollableSection } from "../components/ScrollableSection";
import { lenisRef } from "../utils/lenisInstance";
import { useBackgroundColor } from "../context/BackgroundColorContext";

const sections = [
  {
    id: "hydrogel-development-protocol",
    title: "Hydrogel Development Protocol",
    icon: <WaterDrop className="w-6 h-6" />,
    content: (
      <div className="text-gray-200">
        <p className="mb-4 text-gray-200">
          <strong>Summary:</strong> This protocol was developed as a way to
          produce GelMA hydrogels. This procedure produces a basic GelMA
          hydrogel that can be modified to add additional ingredients or used as
          a base to perform other functions (such as adding phages in our case).
          There are options for both large scale and small scale GelMA
          production. It is recommended to prepare a large batch of GelMA
          solution at once to use to make individual hydrogels.
        </p>

        <div className="mb-4 p-4 bg-yellow-100 border border-yellow-400 rounded overflow-hidden">
          <p className="text-yellow-900">
            <strong>Important Safety Note:</strong> It is very important to work
            in a well ventilated area with proper PPE when preparing solution
            with methacrylic anhydride. Gloves, lab coats, and eye protection
            should be used to avoid risk of eye and skin irritation.
          </p>
        </div>

        <h3 className="text-lg font-semibold mb-3">Key Materials</h3>
        <p className="mb-4">
          Reagents that must be purchased and may not be commonly found in most
          labs include gelatin, methacrylic anhydride, and Irgacure (or other
          photoinitiator).
        </p>

        <h3 className="text-lg font-semibold mb-3">Protocol Overview</h3>
        <div className="mb-4">
          <h4 className="font-semibold mb-2">Preparation of Stock Items</h4>
          <ol className="list-decimal pl-6 space-y-2 mb-4">
            <li>
              <strong>5X PBS Stock:</strong> Contains potassium chloride, sodium
              phosphate heptahydrate, potassium phosphate, sodium hydroxide (for
              pH adjustment to 7.4), and sodium chloride
            </li>
            <li>
              <strong>Irgacure (Photoinitiator) Stock:</strong> 2.5% stock
              solution that can be diluted to 0.5% when needed. Must be stored
              wrapped in aluminum foil due to light sensitivity
            </li>
          </ol>
        </div>

        <h4 className="font-semibold mb-2">GelMA Solution Preparation</h4>
        <div className="mb-4">
          <p className="mb-2">
            <strong>Small Scale:</strong>
          </p>
          <ol className="list-decimal pl-6 space-y-1 mb-4">
            <li>5.00g gelatin powder in 50mL 1X PBS at 50°C</li>
            <li>Add 4.00mL methacrylic anhydride dropwise</li>
            <li>Stir for one hour, then quench with 50mL 1X PBS</li>
          </ol>

          <p className="mb-2">
            <strong>Large Scale:</strong>
          </p>
          <ol className="list-decimal pl-6 space-y-1 mb-4">
            <li>50.00g gelatin powder in 500mL 1X PBS at 50°C</li>
            <li>Add 40.00mL methacrylic anhydride dropwise</li>
            <li>Stir for one hour, then add 250mL 1X PBS</li>
          </ol>
        </div>

        <h4 className="font-semibold mb-2">Hydrogel Formation</h4>
        <div className="mb-4">
          <table className="w-full border-collapse border border-blue-600 mb-4">
            <thead>
              <tr className="bg-blue-100">
                <th className="border border-blue-600 p-3 text-blue-900 font-semibold">
                  Desired % w/v (in 20mL)
                </th>
                <th className="border border-blue-600 p-3 text-blue-900 font-semibold">
                  Mass of GelMA Required (g)
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-blue-600 p-3 text-gray-200">5%</td>
                <td className="border border-blue-600 p-3 text-gray-200">1g</td>
              </tr>
              <tr>
                <td className="border border-blue-600 p-3 text-gray-200">
                  10%
                </td>
                <td className="border border-blue-600 p-3 text-gray-200">2g</td>
              </tr>
              <tr>
                <td className="border border-blue-600 p-3 text-gray-200">
                  15%
                </td>
                <td className="border border-blue-600 p-3 text-gray-200">3g</td>
              </tr>
              <tr>
                <td className="border border-blue-600 p-3 text-gray-200">
                  20%
                </td>
                <td className="border border-blue-600 p-3 text-gray-200">4g</td>
              </tr>
            </tbody>
          </table>

          <p className="mb-2">
            We found 15% to be optimal stiffness for our purposes. Higher
            percentages offer more rigid hydrogels, while lower percentages
            create more flexible gel-like solutions.
          </p>

          <ol className="list-decimal pl-6 space-y-1">
            <li>
              Dissolve freeze-dried GelMA in 1X PBS at 40°C for 30 minutes
            </li>
            <li>Add 4mL photoinitiator stock (0.5% final concentration)</li>
            <li>
              Pour into shallow glass container and cure under 254nm UV lamp for
              25 minutes
            </li>
            <li>
              Store wrapped in aluminum foil at room temperature for several
              days
            </li>
          </ol>
        </div>
      </div>
    ),
  },
  {
    id: "biofilm-development-protocol",
    title: "Biofilm Development Protocol",
    icon: <WaterDrop className="w-6 h-6" />,
    content: (
      <div>
        <p className="mb-4">
          <strong>Summary:</strong> This protocol was developed as an easy
          method for cultivation of biofilms. This protocol is ideal for teams
          that need to accumulate small batches of biofilm, with little
          equipment access or budget for building larger scale systems
          incorporating expensive equipment. This protocol should be easily
          compatible with other types of bacteria.
        </p>

        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">
            Day 0: Preparation (When Needed)
          </h3>
          <ol className="list-decimal pl-6 space-y-2">
            <li>
              Take a fresh Ampicillin LB plate and grab the freezer stock of
              BL21
            </li>
            <li>Use the streak plate method to obtain isolated colonies</li>
            <li>Incubate the plate overnight at 37°C</li>
          </ol>
          <p className="text-sm text-gray-400 mt-2">
            <em>
              Note: Antibiotic plates vary depending on bacteria, as well as
              incubation temperature
            </em>
          </p>
        </div>
        <br />

        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">
            Day 1: Inoculation of Culture
          </h3>
          <ol className="list-decimal pl-6 space-y-2">
            <li>In a sterile test tube with lid, add 5mL LB and 5μL Amp100</li>
            <li>Use an inoculation loop to add a few colonies to the tube</li>
            <li>Incubate overnight with shaking (at least 200rpm) at 37°C</li>
          </ol>
          <p className="text-sm text-gray-400 mt-2">
            <em>
              Note: Antibiotic and incubation temperature will vary with
              bacteria
            </em>
          </p>
        </div>
        <br />

        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">
            Day 2: Subculturing and Setup of Growth
          </h3>
          <ol className="list-decimal pl-6 space-y-2">
            <li>In a sterile baffled 250mL flask, add 100mL of LB media</li>
            <li>Add 2mL of overnight culture to the flask</li>
            <li>Shake at 37°C at least 200rpm</li>
            <li>
              After 2 hours, measure OD using spectrophotometer (LB as blank)
            </li>
            <li>
              Continue measuring OD every 20-30 minutes until reaching OD 0.6
            </li>
            <li>
              Calculate inoculum volume needed for starting OD of 0.1:
              <div className="ml-4 mt-2 p-3 bg-blue-50 border border-blue-200 rounded overflow-hidden">
                <p className="text-blue-900">
                  <strong>Formula:</strong> Volume Inoculum = ((End
                  Volume)(Intended starting OD))/(Current OD)
                  <br />
                  <em>Should be approximately 4mL for each slide</em>
                </p>
              </div>
            </li>
            <li>Spin down aliquots at 8000rpm for 3 minutes</li>
            <li>Wash cells twice with 0.85% saline/NaCl solution</li>
            <li>Resuspend pellet in 1.5mL saline for slides</li>
            <li>Place microscope slides in shallow plastic container</li>
            <li>
              Pipet 1.5mL resuspended inoculum onto slide, let sit at 37°C for 2
              hours
            </li>
            <li>
              After slides dry, add 25mL LB to container and incubate at 37°C,
              100rpm
            </li>
          </ol>
          <p className="text-sm text-gray-400 mt-2">
            <em>
              Note: The 20-30 minute reading intervals are based on E. coli's
              20-minute doubling time. This may vary for other bacterial
              species.
            </em>
          </p>
        </div>
        <br />

        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">Day 3-4: Media Changes</h3>
          <ol className="list-decimal pl-6 space-y-2">
            <li>
              <strong>Day 3 (24 hours):</strong> Gently pipet out 5-10mL of old
              LB media and replace with fresh LB
            </li>
            <li>
              <strong>Day 4 (48 hours):</strong> Repeat media change process
            </li>
          </ol>
        </div>

        <div className="p-4 bg-blue-100 border border-blue-400 rounded overflow-hidden">
          <p className="text-blue-900">
            <strong>Protocol Benefits:</strong> This method incorporates
            shearing conditions as part of biofilm formation by using gentle
            shaking, mimicking natural biofilm environments while remaining
            accessible to labs with basic equipment.
          </p>
        </div>
        <br></br>
      </div>
    ),
  },
];

export function Contribution() {
  const { setColor } = useBackgroundColor();
  useEffect(() => {
    setColor("#112031");
  }, [setColor]);
  lenisRef.current?.lenis?.scrollTo(0, { immediate: true });
  return (
    <div className="text-gray-200">
      <PageTitle title="Contribution" />
      <ScrollableSection sections={sections} />
    </div>
  );
}
