import WaterDropGrey from "../assets/waterdrop-grey.svg?react";
import WaterDrop from "../assets/waterdrop.svg?react";
import { ScrollableSection } from "../components/ScrollableSection";
import { lenisRef } from "../utils/lenisInstance";

const Line = () => (
  <div
    style={{
      width: "50%",
      height: "2px",
      backgroundColor: "currentColor",
      margin: "8px 0",
      marginBottom: "10px",
    }}
  />
);

const CharlesLab =
  "https://static.igem.wiki/teams/5572/public/wikiassets/safetysubpage/charles-lab.svg";
const MaxwellLab1 =
  "https://static.igem.wiki/teams/5572/public/wikiassets/safetysubpage/maxwell-lab-1.svg";
const MaxwellLab2 =
  "https://static.igem.wiki/teams/5572/public/wikiassets/safetysubpage/maxwell-lab-2.svg";
const VelocityLab =
  "https://static.igem.wiki/teams/5572/public/wikiassets/safetysubpage/velocity-lab.svg";

const sections = [
  {
    id: "safety-importance",
    title: "The Importance of Safety",
    icon: <WaterDropGrey className="w-6 h-6" />,
    content: (
      <p>
        Our team views safety as a top priority when it comes to executing our
        iGEM project. Safety was considered while creating all experimental
        protocols and executing all experiments. University of Waterloo
        regulations and policies were considered before any experimentation.
      </p>
    ),
  },
  {
    id: "safety-considerations",
    title: "Project Safety Considerations",
    icon: <WaterDropGrey className="w-6 h-6" />,
    content: (
      <>
        <h5>Working with Phages</h5>
        <Line />
        <p>
          <li>
            All phages chosen for this experiment were whitelisted *E.coli*
            phages.
          </li>
          <li>
            Phages were stored in a primary and secondary container when places
            in our 4dC fridge for storage.
          </li>
          <li>
            Consulted experienced researchers, Dr. Karen Maxwell and Dr. Landon
            Getz from University of Toronto, for advice with working with
            phages.
          </li>
        </p>
        <h5>Working with Bacteria</h5>
        <Line />
        <p>
          <li>
            We chose commonly used, BSL-1, whitelisted, non-pathogenic organisms
            E. coli BL21 and DH5α to work within our lab space.
          </li>
          <li>
            As the solution is based on the pathogenic E. faecalis, gelE was
            expressed as a proof of concept in E. coli first.
          </li>
          <li>
            BSL-2 spaces were identified and plans were made in case work with
            E. faecalis was executed.
          </li>
        </p>
        <h5>Working with Chemical Solutions</h5>
        <Line />
        <p>
          <li>
            SDS sheets for each of the solutions required for hydrogel
            preparation were reviewed prior to building the hydrogel.
          </li>
          <li>
            When working with methacrylic anhydride, it was required that team
            members wear lab coats. gloves, and safety glasses. The lab was well
            ventilated and the fumehood was used when working with this
            solution. Anything containing this chemical were assigned their own
            waste containers separate from other biological and chemical waste.
          </li>
        </p>
        <h5>Building the Reactor</h5>
        <Line />
        <p>
          <li>
            The drip flow reactor was specifically built in the Engineering
            Machine Shop at the university. This is a space for design teams to
            build items safely.
          </li>
          <li>
            Students who entered the shop were required to enrol in WHMIS and a
            Safety Orientation course before use of the facility.
          </li>
          <li>
            The reactor was built under the advice and supervisor of Les, the
            Engineering Machine Shop technician.
          </li>
        </p>
      </>
    ),
  },
  {
    id: "about-lab",
    title: "About Our Lab",
    icon: <WaterDropGrey className="w-6 h-6" />,
    content: (
      <>
        <p>
          <li>
            Our main iGEM laboratory is a shared space in the Velocity incubator
            in the chemistry building at the University of Waterloo. This is a
            BSL-1 laboratory that includes a fume hood, an AirClean600 PCR
            Workstation, and bunsen burners. We have our own lab bench in this
            space.
          </li>
          <li>
            Alternate lab work was also conducted this year in the Charles Lab
            at University of Waterloo, and the Maxwell Lab at the University of
            Toronto. Both the Charles and Maxwell labs are BSL-2.
          </li>
        </p>
        <div style={{ marginBottom: "40px" }} />
        <h5>Velocity Lab, University of Waterloo</h5>
        <h5>Earth Sciences & Chemistry 1, Room 232</h5>
        <Line />
        <img
          className="w-full h-auto"
          style={{ marginBottom: "40px" }}
          src={VelocityLab}
        />
        <h5>Maxwell Lab, University of Toronto</h5>
        <h5>661 University Avenue, Room 1636</h5>
        <Line />
        <div
          className="grid grid-cols-2 gap-4"
          style={{ marginBottom: "40px" }}
        >
          <img src={MaxwellLab1} className="w-full h-auto" />
          <img src={MaxwellLab2} className="w-full h-auto" />
        </div>
        <h5>Charles Lab, University of Waterloo</h5>
        <h5>Biology 1, Room 377C</h5>
        <Line />
        <img
          src={CharlesLab}
          className="w-full h-auto"
          style={{ marginBottom: "40px" }}
        />
      </>
    ),
  },
  {
    id: "team-guidelines",
    title: "Team Guidelines",
    icon: <WaterDropGrey className="w-6 h-6" />,
    content: (
      <p>
        <li>
          Our Lab & Design subteam members were required to complete several
          training modules prior to beginning laboratory work. These included:
          <ul>
            <li>SO2017 WHMIS</li>
            <li>SO1010 Lab Safety</li>
            <li>SO2070 Waste Segregation</li>
            <li>SO2032 Safe Chemical Handling</li>
          </ul>
        </li>
        <li>
          Additionally, orientation by the Velocity lab technician, Anthony Ng,
          was given to each member prior to beginning in lab. This included a
          tour of all of the equipment in the lab, and safety training such as
          emergency procedures, who to contact, where appropriate waste disposal
          can be found.
        </li>
        <li>
          Access to the laboratory keys were given to the lab leads. Subteam
          members were also instructed to always have another person when
          working in the lab.
        </li>
        <li>
          Core Facility training was given to several members of the team by
          Akash Jairaj, the Core Facility Coordinator, in order to use the
          shared faculty of biology equipment.
        </li>
        <li>
          When conducting experiments, members were required to wear lab coats,
          gloves, closed toed shoes, and tie hair back.
        </li>
      </p>
    ),
  },
];

export function Safety() {
  lenisRef.current?.lenis?.scrollTo(0, { immediate: true });
  return (
    <>
      <div className="relative flex flex-col items-center justify-center">
        <div className="flex items-center justify-center text-sm md:text-2xl lg:text-4xl font-bold gap-4 text-white">
          <WaterDrop className="w-15 h-15" />
          <span>Safety</span>
        </div>
      </div>
      <ScrollableSection sections={sections} />
      <div className="text-gray-200">
        <h2>References</h2>
        <p>
          Laboratory Safety: Safety office. Safety Office | University of
          Waterloo. (2025, March 1st).{" "}
          <a
            href="https://uwaterloo.ca/safety-office/laboratory-safety"
            target="_blank"
            style={{ color: "inherit" }}
          >
            https://uwaterloo.ca/safety-office/laboratory-safety
          </a>
        </p>
        <p>
          Engineering Machine Shop: Engineering Student Shops | University of
          Waterloo.{" "}
          <a
            href="https://uwaterloo.ca/engineering-student-shops/getting-started"
            target="_blank"
            style={{ color: "inherit" }}
          >
            https://uwaterloo.ca/engineering-student-shops/getting-started
          </a>
        </p>
      </div>
    </>
  );
}
