import WaterDrop from "../../assets/waterdrop.svg?react";
import { ScrollableSection } from "../../components/ScrollableSection";
import { lenisRef } from "../../utils/lenisInstance";
import BackButton from "../../components/BackButton";
import { useEffect } from "react";
import { useBackgroundColor } from "../../context/BackgroundColorContext";
import { formatList, gap, makeListObject } from "./tools";

interface NotebookEntryProps {
  researchers: string;
  objective: string;
  protocol?: string;
  experimentalSteps: JSX.Element;
  conclusions: JSX.Element;
}

function notebookEntry({
  researchers,
  objective,
  protocol,
  experimentalSteps,
  conclusions,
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
      <p>Conclusions: {conclusions}</p>
      {gap("60px")}
    </>
  );
}

const may31ExperimentalSteps = (
  <>
    <div className="grid grid-cols-2 gap-0 w-full">
      <strong>Cutting Plastic Containers:</strong>
      <p className="text-right">May 31, 2025</p>
    </div>
    {formatList([
      makeListObject(
        "An exacto knife and scissors were used to cut plastic trays however the tools were not effective in cutting the plastic.",
      ),
      makeListObject(
        "Borrowed a saw from Engineer Design Teams and this worked more effectively however it might have not been the best option.",
      ),
      makeListObject(
        "Used the Bunsen burner to heat up the exacto knife and then cut the plastic.",
      ),
      makeListObject(
        "A plate spreader was heated then used to sear lines and melt the plastic. The melted plastic was then cut using an exacto knife. ",
        [
          makeListObject(
            "This proved to be more effective and various tools were heated up to first melt the plastic before cutting it with the exacto knife.",
          ),
        ],
      ),
    ])}
    <strong>Measuring out Dimensions:</strong>
    {formatList([
      makeListObject(
        "Plastic slides were determined to be 2cm (2 squares) in width and 6cm long.",
      ),
      makeListObject(
        "The container itself is 15.24 cm (6 in) long which will allow for room for the waste to drip out. ",
      ),
    ])}
    <strong>Testing Aquarium Pump: </strong>
    {formatList([
      makeListObject("Used a water bath and placed an aquarium pump inside. "),
      makeListObject("Covered pump with a jar and tested different speeds."),
      makeListObject(
        "Concluded that the aquarium pump was too powerful for the Drip Flow Reactor.",
      ),
    ])}
    <strong>Burette Preparation:</strong>
    {formatList([
      makeListObject("Created desired cut markings using an exacto knife."),
      makeListObject(
        "The burettes were then heated up using the Bunsen burner and submerged in cold water to snap the glass. ",
      ),
      makeListObject("Worked well but sharper knives will be needed."),
    ])}

    <div className="grid grid-cols-2 gap-0 w-full">
      <strong>Cutting the Burettes:</strong>
      <p className="text-right">June 12, 2025</p>
    </div>
    {formatList([
      makeListObject("Score the burettes with the exacto knife."),
      makeListObject(
        "Run the burettes back and forth under the Bunsen burner flame.",
      ),
      makeListObject(
        "Immediately run the heated burrettes under cold water to break. ",
      ),
    ])}
    <strong>Creating Dividers: </strong>
    {formatList([
      makeListObject("Cut the plastic containers in half."),
      makeListObject(
        "Heated the exacto knife with the Bunsen burner and used it to slice the divider.",
      ),
    ])}
    <strong>Attempt to Autoclave: </strong>
    {formatList([
      makeListObject(
        "A test plastic container was autoclaved for 20 minutes however it deformed, curling into a ball and completely melting.",
      ),
    ])}
    <div className="grid grid-cols-2 gap-2 w-full">
      <div className="relative w-full aspect-[11/12]">
        <img
          alt="Photo 1"
          src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookreactor/reactor-setup-1.webp"
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>
      <div className="relative w-full aspect-[11/12]">
        <img
          alt="Photo 2"
          src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookreactor/reactor-setup-2.webp"
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>
    </div>
    {gap("20px")}
    <div className="grid grid-cols-3 gap-2 w-full">
      <div className="relative w-full aspect-[11/12]">
        <img
          alt="Photo 3"
          src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookreactor/reactor-setup-3.webp"
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>
      <div className="relative w-full aspect-[11/12]">
        <img
          alt="Photo 4"
          src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookreactor/reactor-setup-4.webp"
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>
      <div className="relative w-full aspect-[11/12]">
        <img
          alt="Photo 5"
          src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookreactor/reactor-setup-5.webp"
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>
    </div>
  </>
);
const may31 = (
  <>
    <p>
      <strong>Researchers: </strong>
      Rhyan McLean, Moby Hall, Lauren Robinson, Alexandra, Aadila Zakir Hussain,
      Alexandra D`Souza
      <br />
      <strong>Objective: </strong>
      To assess the materials for the drip flow reactor, research methods and
      materials, make measurements, and start cutting plastic to begin
      construction of the reactor.
      <br />
      <strong>
        <a
          href="https://www.hypertextbookshop.com/biofilmbook/v005/r001/Contents/02_Lab_Exercises/01_Construction_Projects/02_Student_Version/04_Drip_Flow_Reactor.html"
          target="_blank"
          style={{ color: "inherit", fontWeight: "bold" }}
        >
          Protocol
        </a>
      </strong>
    </p>
    {gap()}
    <h5>Experimental steps:</h5>
    {may31ExperimentalSteps}
    {gap()}
    <p>Conclusions:</p>
    {formatList([
      makeListObject(
        "Measurements were made, plastic pieces all collected, burettes started to be cut, the aquarium pump was tested and not suitable for this design.",
      ),
      makeListObject("Dividers were created and burettes were cut."),
    ])}
    {gap("60px")}
  </>
);

const prep = (
  <>
    <div className="flex justify-between">
      <h5 className="text-base font-semibold">Setup for Drip Flow Reactor</h5>
      <h5 className="text-base font-semibold">May 31 - June 12, 2025</h5>
    </div>
    {may31}
  </>
);

const aug10ExperimentalSteps = (
  <>
    {formatList([
      makeListObject(
        "Given the success of the single tube with flow, a second attempt was made to establish flow in the tubes. An adjustment to the burette caused it to pop off and the tube began leaking ultimately breaking the drip flow reactor setup. ",
      ),
    ])}
  </>
);

const aug10 = (
  <>
    {notebookEntry({
      researchers:
        "Rhyan McLean, Moby Hall, Lauren Robinson, Alexandra, Aadila Zakir Hussain, Alexandra D`Souza",
      objective:
        "To reattempt using the drip flow reactor after adjustments using LB media.",
      protocol: undefined,
      experimentalSteps: aug10ExperimentalSteps,
      conclusions: (
        <>
          <p>
            The superglue setup was not secure enough to sustain the level of
            flow rate within the tubes causing it to break.
            <br />
            The drip-flow reactor likely failed due to the following reasons:
          </p>
          {formatList([
            makeListObject(
              "Filters selected were too strong and too many were used to permit any flow at the low flow rate used ",
            ),
            makeListObject(
              "Tubing was attached incorrectly resulting in leaks",
            ),
            makeListObject(
              "Cracks present in the burettes added additional complications which were amplified by trying to superglue them",
            ),
          ])}
        </>
      ),
    })}
  </>
);

const july30ExperimentalSteps = (
  <>
    {formatList([
      makeListObject(
        "When water was first added to the reactor, no flow occurred. Additional water was added to the carboy to increase the hydrostatic pressure but this resulted in leaking from the carboy holes and no flow through the tubing",
      ),
      makeListObject(
        "The filters attached to the carboy were removed, and the tubing was directly attached to the carboy. This however resulted in the tubes rapidly overflowing. A burette stopper was added to the end of the tubing in an effort to troubleshoot the flow out. Some of the burettes however were cracked and leaked",
      ),
      makeListObject(
        "The stoppers were also removed from the container and the tubes were stuck directly into the container",
      ),
      makeListObject(
        "A peristaltic pump was recommend to aid in controlling the flow of the liquid",
      ),
      makeListObject(
        "The burette cracks were sealed with super glue, but this resulted in the stopcock getting glued and was no longer able to turn",
      ),
      makeListObject(
        "One of the burettes that wasn’t cracked was used to continue troubleshooting. During the following trial run, the burette blew off of the tubing when the stopcock was opened due to the pressure build up",
      ),
      makeListObject(
        "The setup was disassembled, carefully re-super glued and dried. This attempt was successful and a controlled flow of water was established",
      ),
    ])}
    <img
      src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookreactor/july30.webp"
      className="max-w-[80%] mx-auto"
      alt="Photo 1"
    />
  </>
);

const july30 = (
  <>
    {notebookEntry({
      researchers:
        "Rhyan McLean, Moby Hall, Lauren Robinson, Aadila Zakir Hussain, Alexandra D`Souza",
      objective:
        "Trial run the drip flow reactor with water to test flow rates.",
      protocol: undefined,
      experimentalSteps: july30ExperimentalSteps,
      conclusions: (
        <p>
          The filters attached to the carboy had to be removed and the tubing
          must be directly attached to the carboy. The burettes must be
          carefully sealed with super-glue ensuring no glue gets into the
          stopcock, or else flow will not occur.{" "}
        </p>
      ),
    })}
  </>
);

const july10ExperimentalSteps = (
  <>
    {formatList([
      makeListObject(
        "The dividers and slides were properly spaced out in the container and their positions were marked. Using superglue, the slides and dividers were attached to the container. ",
      ),
      makeListObject("The glue was left to set overnight. "),
      makeListObject(
        "Super Glue was used to attempt to glue the plastic tubing to the tops of filters. The tubing wasn’t sitting properly, so tape was used to secure the tubing and it was left to set overnight. This method was unsuccessful, and instead, hot glue was used. ",
      ),
      makeListObject(
        "The tubing was hot glued to the tops of the filter and held securely in placed. ",
      ),
    ])}
    <img
      src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookreactor/july10-1.webp"
      className="max-w-[80%] mx-auto"
      alt="Photo 1"
    />
    {gap("20px")}
    <img
      src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookreactor/july10-2.webp"
      className="max-w-[80%] mx-auto"
      alt="Photo 2"
    />
  </>
);

const july10 = (
  <>
    {notebookEntry({
      researchers:
        "Rhyan McLean, Moby Hall, Lauren Robinson, Alexandra, Aadila Zakir Hussain, Alexandra D`Souza",
      objective:
        "Glue down the slides and dividers in the plastic container and attach tubing.",
      protocol: undefined,
      experimentalSteps: july10ExperimentalSteps,
      conclusions: (
        <p>
          The super glue worked well for securing larger items that were able to
          support themselves while they dried. Hot glue is better suited for
          smaller items.
        </p>
      ),
    })}
  </>
);

const june15ExperimentalSteps = (
  <>
    {formatList([
      makeListObject(
        "Visited the engineering machine shop technicians and asked for advice on how to properly cut the lid.",
      ),
      makeListObject(
        "First, a drill bit was used on the plastic lid, but the container was too fragile and it cracked. The technician advised used a cutting press. ",
      ),
      makeListObject(
        "Using the cutting press, 4 1” diameter holes were created along the top of the container lid for the tubing. One 2” diameter hole was created in the center of the the container for the bacterial vent. ",
      ),
    ])}
    <div className="grid grid-cols-3 gap-1 w-full">
      <div className="relative w-full aspect-[11/12]">
        <img
          alt="Photo 3"
          src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookreactor/june15-1.webp"
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>
      <div className="relative w-full aspect-[11/12]">
        <img
          alt="Photo 4"
          src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookreactor/june15-2.webp"
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>
      <div className="relative w-full aspect-[11/12]">
        <img
          alt="Photo 5"
          src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookreactor/june15-3.webp"
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>
    </div>
    {gap("20px")}
    {formatList([
      makeListObject(
        "Using the heated spreader technique previously established, 4, 1/4” holes were created in the bottom of the carboy. Each hole was spaced approximately 3” from each other. The bottom of a spreader was heated and repeatedly inserted into the bottom of the carboy until the plastic was melted and a clean, smooth hole was created. ",
      ),
    ])}
    <img
      src="https://static.igem.wiki/teams/5572/public/wikiassets/labnotebookreactor/june15-4.webp"
      className="max-w-[80%] mx-auto"
    />
  </>
);

const june15 = (
  <>
    {notebookEntry({
      researchers:
        "Rhyan McLean, Moby Hall, Lauren Robinson, Alexandra, Aadila Zakir Hussain, Alexandra D`Souza",
      objective:
        "Create appropriately sized holes in the carboy and drip flow reactor lid.",
      protocol: undefined,
      experimentalSteps: june15ExperimentalSteps,
      conclusions: (
        <p>
          Appropriately sized holes were created in the carboy and container lid
          for the plastic tubing and bacterial vent. Determined container
          plastic was far too fragile to drill with a standard drill bit.
        </p>
      ),
    })}
  </>
);

const may31AssemblyExperimentalSteps = (
  <>
    {formatList([
      makeListObject(
        "Attempted cutting plastic slides with scissors. Plastic was too brittle to cut smoothly and would fracture unpredictably with scissors.",
      ),
      makeListObject(
        "Tried using an exacto knife to score the plastic and then snapping it into pieces. Again, plastic was too brittle to cut uniformly. ",
      ),
      makeListObject(
        "A metal spreader was heated using a bunsen burner. Using the long edge of the heated spreader, it was placed along the edges of the plastic container in an effort to soften the plastic. This allowed the exacto knife to easily cut through the container and resulted in smooth edges. ",
        [
          makeListObject(
            "This technique was further refined, and the exact itself was heated prior to cutting through the plastic. Both of the aforementioned techniques were used to cut the plastic into the desired shapes. ",
          ),
        ],
      ),
      makeListObject(
        "A piece of test plastic was placed in the autoclave for ten minutes. Upon removal, the plastic was completely deformed.  ",
      ),
    ])}
  </>
);

const may31assembly = (
  <>
    {notebookEntry({
      researchers:
        "Rhyan McLean, Moby Hall, Lauren Robinson, Alexandra, Aadila Zakir Hussain, Alexandra D`Souza",
      objective:
        "To understand how to cut and prepare the available plastic slides in the lab in an effort to create the bacterial growth slides and dividers for the drip flow reactor. Aiming to create 4 uniform plastic slides at a 10 degree angle, and three plastic dividers for each plastic slide. Also, autoclaving a piece of test plastic to develop a sterilization method.",
      protocol: undefined,
      experimentalSteps: may31AssemblyExperimentalSteps,
      conclusions: formatList([
        makeListObject(
          "Heating the exacto knife / a metal spreader resulted in the smoothest edges when cutting the plastic.",
        ),
        makeListObject("The plastic slides and dividers were able to be cut. "),
        makeListObject(
          "The plastic cannot be autoclaved and a solution of acetone and water will need to be used to sterilize the final drip flow reactor. ",
        ),
      ]),
    })}
  </>
);

const assembly = (
  <>
    <div className="flex justify-between">
      <h5 className="text-base font-semibold">
        Troubleshooting Material Cutting
      </h5>
      <h5 className="text-base font-semibold">May 31 - June 15, 2025</h5>
    </div>
    {may31assembly}
    <div className="flex justify-between">
      <h5 className="text-base font-semibold">Machine Shop Cutting</h5>
      <h5 className="text-base font-semibold">June 15 - July 10, 2025</h5>
    </div>
    {june15}
    <div className="flex justify-between">
      <h5 className="text-base font-semibold">Drip Flow Reactor Assembly</h5>
      <h5 className="text-base font-semibold">July 10 - 30, 2025</h5>
    </div>
    {july10}
    <div className="flex justify-between">
      <h5 className="text-base font-semibold">Drip Flow Reactor Testing</h5>
      <h5 className="text-base font-semibold">July 30 - Aug 10, 2025</h5>
    </div>
    {july30}
    <div className="flex justify-between">
      <h5 className="text-base font-semibold">
        Drip Flow Reactor Troubleshooting
      </h5>
      <h5 className="text-base font-semibold">Aug 10 - 15, 2025</h5>
    </div>
    {aug10}
  </>
);

const sections = [
  {
    id: "reactor-prep",
    title: "Drip Flow Reactor Preparation",
    icon: <></>,
    content: prep,
  },
  {
    id: "assembly",
    title: "Reactor Building & Assembly",
    icon: <></>,
    content: assembly,
  },
];

export function Reactor() {
  const { setColor } = useBackgroundColor();
  useEffect(() => {
    setColor("#F0F0F0");
  }, [setColor]);
  lenisRef.current?.lenis?.scrollTo(0, { immediate: true });
  return (
    <div className="text-[#24567E]">
      <BackButton path="/lab-notebook" />
      <div className="relative flex flex-col items-center justify-center">
        <div className="flex items-center justify-center text-sm md:text-2xl lg:text-4xl font-bold gap-4">
          <WaterDrop className="w-15 h-15" />
          <span className="text-[#507480]">Drip Flow Reactor Design</span>
        </div>
      </div>
      <ScrollableSection sections={sections} />
    </div>
  );
}
