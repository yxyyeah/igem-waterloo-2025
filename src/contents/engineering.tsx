import { useState, ReactNode, useMemo, useEffect } from "react";
import { lenisRef } from "../utils/lenisInstance";
import WaterDrop from "../assets/waterdrop.svg?react";
import WaterDropGrey from "../assets/waterdrop-grey.svg?react";
import LeftPrimary from "../assets/engineering/left-primary.svg?react";
import RightPrimary from "../assets/engineering/right-primary.svg?react";
import LeftSecondary from "../assets/engineering/left-secondary.svg?react";
import RightSecondary from "../assets/engineering/right-secondary.svg?react";
import WaterDropDesign from "../assets/engineering/waterdrop-design.svg?react";
import WaterDropBuild from "../assets/engineering/waterdrop-build.svg?react";
import WaterDropTest from "../assets/engineering/waterdrop-test.svg?react";
import PageTitle from "../components/PageTitle";
import { useBackgroundColor } from "../context/BackgroundColorContext";

type Atomic = {
  title: string;
  Design: ReactNode;
  Build: ReactNode;
  Test: ReactNode;
  Learn: ReactNode;
};

type AtomicGroup = { [key: string]: Atomic[] };

type Props = {
  data: AtomicGroup[];
};

const phases = ["Design", "Build", "Test", "Learn"] as const;

function AtomicNavigator({ data }: Props) {
  // Flatten data for global navigation
  const flatAtomics = useMemo(() => {
    return data.flatMap((group) => {
      const [groupName, atomics] = Object.entries(group)[0];
      return atomics.map((atomic, idx) => ({
        groupName,
        iteration: idx + 1,
        atomic,
      }));
    });
  }, [data]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);

  const current = flatAtomics[currentIndex];
  const currentPhase = phases[currentPhaseIndex];

  const handlePrevAtomic = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + flatAtomics.length) % flatAtomics.length,
    );
    setCurrentPhaseIndex(0);
  };

  const handleNextAtomic = () => {
    setCurrentIndex((prev) => (prev + 1) % flatAtomics.length);
    setCurrentPhaseIndex(0);
  };

  const handlePrevPhase = () => {
    setCurrentPhaseIndex((prev) => (prev - 1 + phases.length) % phases.length);
  };

  const handleNextPhase = () => {
    setCurrentPhaseIndex((prev) => (prev + 1) % phases.length);
  };

  return (
    <div className="flex flex-col items-center space-y-8 pt-[3%]">
      {/* Top droplets grouped by AtomicGroup */}
      <div className="flex flex-wrap justify-center gap-12">
        {data.map((group) => {
          const [groupName, atomics] = Object.entries(group)[0];
          return (
            <div
              key={groupName}
              className="flex flex-col items-center space-y-2"
            >
              {/* Droplets in this group */}
              <div className="flex space-x-3">
                {atomics.map((_atomic, i) => {
                  // Figure out index in the flattened list
                  const flatIndex = flatAtomics.findIndex(
                    (f) => f.groupName === groupName && f.iteration === i + 1,
                  );
                  const isCurrent = flatIndex === currentIndex;

                  return (
                    <div
                      key={`${groupName}-${i}`}
                      className="cursor-pointer transition-all duration-200 hover:scale-110 hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.7)]"
                      onClick={() => {
                        setCurrentIndex(flatIndex);
                        setCurrentPhaseIndex(0);
                      }}
                    >
                      {isCurrent ? (
                        <WaterDrop className="w-8 h-8 drop-shadow-[0_0_12px_cyan]" />
                      ) : (
                        <WaterDropGrey className="w-8 h-8" />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Group name */}
              <div className="text-sm md:text-lg font-semibold text-gray-400">
                {groupName}
              </div>
            </div>
          );
        })}
      </div>

      {/* Primary navigation */}
      <div className="flex items-center justify-between w-full px-[5%]">
        <div onClick={handlePrevAtomic}>
          <LeftPrimary className="w-16 h-auto cursor-pointer text-[#5B859E] hover:scale-110 hover:text-[#34629A] active:text-[#1A3A5A] transition-all duration-200" />
        </div>
        <div>
          <div className="text-center text-2xl font-bold">
            Iteration #{current.iteration}: {current.atomic.title}
          </div>
        </div>
        <div onClick={handleNextAtomic}>
          <RightPrimary className="w-16 h-auto cursor-pointer text-[#5B859E] hover:scale-110 hover:text-[#34629A] active:text-[#1A3A5A] transition-all duration-200" />
        </div>
      </div>

      {/* Atomic detail */}
      <div className="flex flex-row w-full px-[5%] py-[1%]">
        {/* Left side: secondary navigation */}
        <div className="basis-3/9 place-self-center relative px-[10%]">
          <LeftSecondary
            onClick={handlePrevPhase}
            className="absolute left-[10%] top-[30%] w-[8%] h-auto cursor-pointer text-[#34629A] hover:scale-130 hover:text-[#4887D3] active:text-[#1A3A5A] transition-all duration-200 drop-shadow-[0_0_7px_gray]"
          />
          <RightSecondary
            onClick={handleNextPhase}
            className="absolute right-[10%] top-[30%] w-[8%] h-auto cursor-pointer text-[#34629A] hover:scale-130 hover:text-[#4887D3] active:text-[#1A3A5A] transition-all duration-200 drop-shadow-[0_0_7px_gray]"
          />
          <div className="absolute left-1/2 -top-[30%] flex flex-col items-center justify-center -translate-x-1/2 text-sm md:text-xl lg:text-2xl text-[#5B859E] font-bold">
            {currentPhase}
          </div>
          {/* Switch SVG based on phase */}
          <>
            {currentPhase === "Design" && <WaterDropDesign />}
            {currentPhase === "Build" && <WaterDropBuild />}
            {currentPhase === "Test" && <WaterDropTest />}
            {currentPhase === "Learn" && <WaterDrop />}
          </>
        </div>

        {/* Right side: render phase content */}
        <div
          className="basis-6/9 h-72 p-6 overflow-auto my-scroll"
          onWheel={(e) => e.stopPropagation()}
          style={{
            lineHeight: 2,
            fontWeight: 500,
            fontSize: 18,
            borderTop: "2px solid #34629A",
          }}
        >
          <style>
            {`
              .my-scroll::-webkit-scrollbar {
                width: 10px; /* slightly wider for padding effect */
              }
              .my-scroll::-webkit-scrollbar-track {
                background: transparent;
                margin: 4px 0; /* top & bottom padding */
              }
              .my-scroll::-webkit-scrollbar-thumb {
                background-color: #5B859E;
                border-radius: 6px;
                border: 2px solid transparent; /* padding around thumb */
                background-clip: content-box;  /* makes the padding visible */
              }
            `}
          </style>
          {current.atomic[currentPhase]}
        </div>
      </div>
    </div>
  );
}

export function Engineering() {
  const { setColor } = useBackgroundColor();
  useEffect(() => {
    setColor("#F0F0F0");
  }, [setColor]);
  const sampleData = [
    {
      "Molecular Testing": [
        {
          title: "Original Plasmid Design",
          Design: (
            <p>
              Initial design considerations included the use of a T7 promoter.
              pAE and pRSETa plasmids was initially considered for design. These
              plasmids had been used previously in literature for projects
              similar to ours. Our initial design involved inserting the gene
              directly into the plasmid and ordering it as a whole.
            </p>
          ),
          Build: (
            <p>
              On Vectorbee, created versions of the optimized gelE fragment in
              pAE and pRSETa. Additionally, we had pUC19 as a potential option
              as well. pAE and pRSETa had T7 promoters, while pUC19 had a lac
              promoter.
            </p>
          ),
          Test: (
            <p>
              After consulting two of the PHD students at our university. They
              suggested that pAE and pRSETa were not the best choices, but that
              pUC19 could work. An advantage to using the pUC19 plasmid was a
              lac promoter to be able to screen our experiments. Additionally,
              they recommended that we order the plasmids and the gene
              separately, and try Gibson assembling the fragments ourselves, a
              more synbio approach. Additionally our original designs had issues
              with inserting gelE and having it in frame. They also gave a
              suggestion to use two other plasmids, pATEXP4 and pATEXP2, which
              they created in their lab. This features a pTAC promoter, which
              behaves similar to lac, but is much stronger. Additionally, all of
              these plasmids would have a constitutive promoter, to allow for
              constant gelE production.
            </p>
          ),
          Learn: (
            <p>
              We need to rebuild our plasmids and primers based on the
              suggestions. We decided to launch three molecular designs of the
              gelE gene with plasmids, one with pUC19, one with pATEXP4, and one
              with pATEXP2. These will give a good estimate on how much gelE
              production is required for our system to work, as we have a weaker
              promoter plasmid and two strong promoter plasmids.{" "}
            </p>
          ),
        },
        {
          title: "Design of Molecular Fragments and PCR Testing",
          Design: (
            <p>
              We aimed to express the gelE gene in <em>E. coli</em> using three
              different plasmid systems: pUC19, pATEXP2, and pATEXP4. Our design
              includes three different plasmids because we wanted to test both
              stronger and weaker promoters for constitutive expression of gelE.
              This is important to optimize the concentration of gelE produced.
              pUC19 features a lac promoter, and the pATEXP plasmids feature a
              pTac promoter, which is a varient of the lac promoter but 10 times
              stronger.
            </p>
          ),
          Build: (
            <p>
              The gelE gene sequence was obtained on NCBI and optimized for use.
              This included ensuring proper stop/start codons were included and
              the gene would be translated correctly. Snapgene was then used to
              create the Gibson Assembly simulations, and to design the primers.
            </p>
          ),
          Test: (
            <p>
              We used PCR to amplify the three plasmids and the gelE gene with
              the various sets of primers. We used OneTaq Mastermix initially in
              the PCR and saw no amplification. Additionally, early gels
              sometimes would have no sample and only ladder, or show nothing at
              all.
            </p>
          ),
          Learn: (
            <p>
              We learned that the PCR conditions and the gel electrophoresis
              setup was not appropriate for amplification of our fragments.
              Further tweaking was important to obtain a successful product.
            </p>
          ),
        },
        {
          title: "Optimization of PCR Amplification",
          Design: (
            <p>
              After not seeing any amplification with the previous method, we
              consulted with our student advisor as well as literature sources.
              Onetaq is not well recommended for cloning, so we obtained Phusion
              MasterMix for its high fidelity and low error rate. Additionally,
              we switched to using TAE buffer and safeview for gel
              electrophoresis. Additionally, we learned that our gels should
              only be visualized with the blue light box, as previous
              visualizations under UV may have damaged our sample.
            </p>
          ),
          Build: (
            <p>
              Constructed a PCR recipe with combined annealing/extension time
              due to high annealing temperatures. Extended all of the PCR steps
              and repeated the cycles for 34 rounds to promote higher
              amplification.
            </p>
          ),
          Test: (
            <p>
              This was tested on all of the plasmids (pUC19, pATEXP2 and
              pATEXP4), and the gelE fragment with corresponding primers for
              each plasmid (these were labeled gelE19, gelE2 and gelE4). pATEXP2
              and 4 PCR samples were made from colony water, and the rest had
              DNA template ordered from IDT. The amplifications were ran on 1%
              TAE gels with safeview. Fragments that were successfully amplified
              were gel extracted and stored for Gibson Assembly.
            </p>
          ),
          Learn: (
            <p>
              We were successfully able to amplify gelE19 and gelE2 fragments as
              well as pUC19. We learned that Phusion and Q5 MasterMix works well
              for cloning purposes but Onetaq is not a good choice.
              Additionally, to be very careful around DNA samples in order to
              not damage them for visualizing. We were originally only loading a
              small amount of DNA on the gel and saving the rest for further
              extraction, but we learned it was best to load the entire sample
              and just gel extract later, in order to visualize weak bands.
              Lastly, we learned that our samples that were difficult to amplify
              worked better when PCR times were extended beyond the MasterMix
              manufacturers recommendation times.
            </p>
          ),
        },
        {
          title: "Cloning and Final PCR Optimization",
          Design: (
            <p>
              Our last iteration of the PCR pipeline was to troubleshoot the PCR
              process to amplify the fragments that previously could not be
              amplified (pATEXP2 and pATEXP4, and gelE4). We decided to increase
              the primer concentration as the method had worked for a different
              project one of the team members had completed.
            </p>
          ),
          Build: (
            <p>
              We built a PCR recipe with 34 cycles and extended sample times
              like before. However, the recipe included increased primer
              concentration (doubled). The amount added was 2.5µL instead of the
              initial 1.25µL.
            </p>
          ),
          Test: (
            <p>
              We tested these samples by running them on a gel and gel
              extracting similar to the other PCR fragments that had been
              already amplified and extracted.
            </p>
          ),
          Learn: (
            <p>
              This worked and we were able to finally amplify all of the
              fragments and plasmids for our project. Increased primer
              concentration worked for hard to amplify samples.
            </p>
          ),
        },
      ],
    } as AtomicGroup,
    {
      "Hydrogel Building": [
        {
          title: "Building of Hydrogel",
          Design: (
            <p>
              The initial hydrogel design involved dissolving gelatin in 1X PBS,
              adding methacrylic anhydride, letting the reaction run to
              completion and then quenching the reaction. However, this
              procedure results in a solution with excess salts and methacrylic
              anhydride, which must be removed prior to curing the hydrogel.
            </p>
          ),
          Build: (
            <p>
              As dialysis tubing can be a costly and time consuming solution, so
              a professor at our university suggested we could borrow an
              ultracentrifugal filter to test if it was a more efficient method.
            </p>
          ),
          Test: (
            <p>
              The hydrogel was tested by processing small volumes at a time
              through a centrifugal filter. Samples were centrifuged for 15-25
              minutes at a time. The hydrogel was separated into approximately
              20mL aliquots to fill the dialysis tubing with. The dialysis was
              performed over a period of three days, changing the water every
              day.
            </p>
          ),
          Learn: (
            <p>
              Dialysis is a much preferred method for removing excess salt and
              unreacted methacrylic anhydride. It allows for a much larger
              volume to be prepared at a time compared to the ultracentrifugal
              filters. The ultracentrifugal filter also gets clogged very easily
              and is not consistent in its gel output. Additionally, it is hard
              to extract the gel that is prepared in the centrifugal filter, and
              the texture of the gel is difficult to work with.
            </p>
          ),
        },
        {
          title: "Optimization of Methods",
          Design: (
            <p>
              The next step in the hydrogel design was to optimize the
              parameters of the hydrogel. Specifically the % of GelMA and the
              percentage of photoinitiator (Igracure) added.
            </p>
          ),
          Build: (
            <p>
              A range of w/v percentages of GelMA were tested for the hydrogel.
              These were 5%, 10, 15%, and 20%. Additionally, a 2.5% solution of
              photoinitiator was prepared, and concentrations were tested as low
              as 5%.
            </p>
          ),
          Test: (
            <p>
              Four separate hydrogels were created by dissolving the lyophilized
              GelMA solution in 1X PBS buffer, and then adding photoinitiator
              before curing with a 365nm UV lamp.
            </p>
          ),
          Learn: (
            <p>
              This led to a series of hydrogels with varying stiffness/texture,
              as well as length of curing time. A 15% hydrogel was found to be
              optimal, as it had ideal stiffness. Additionally, the ideal
              photoinitiator concentration was 0.5%, as other concentrations
              take too long to cure.
            </p>
          ),
        },
        {
          title: "Testing with Phages",
          Design: (
            <p>
              The next design system that was required to be built was a version
              of the hydrogel compatible with the phages inside of it. A solid
              hydrogel both on its own and cured around a catheter had been
              previously prepared, but without phage incorporation.
            </p>
          ),
          Build: (
            <p>
              A 1mL 18 gauge needle was purchased, and sterilized thoroughly.
              The sterilization process involved 20 minutes of soaking in very
              dilute bleach, then rinsing with DI water. Once completely dry,
              the syringe was autoclaved with 30 minutes of sterilization. This
              syringe was used to inject volumes of 100µL of phage into the
              hydrogel.
            </p>
          ),
          Test: (
            <p>
              Phage injection was performed on three different occurrences,
              injecting the phages in the middle of the hydrogel, and directly
              under the first layer of the hydrogel. This created a bubble of
              phage underneath the hydrogel,
            </p>
          ),
          Learn: (
            <p>
              This method seems to be effective for the current laboratory test.
              After 24 hours when the solution is followed up on, there appears
              to be holes in the hydrogel where it seems to be degraded.
              Additionally, the bubble of phages is completely disappeared,
              including the area around the injection site. This suggests that
              the biofilm has begun to degrade the hydrogel and release phages.
              Further engineering should include converting this test into a
              model that is cured around the catheter.{" "}
            </p>
          ),
        },
        {
          title: "Optimization of Curing",
          Design: (
            <p>
              Original designs of the hydrogel were in multiple different
              containers, as well as the UV lamp cured inconsistently, and would
              take a long time to cure. Therefore, the goal was to optimize this
              method.
            </p>
          ),
          Build: (
            <p>
              A hydrogel solution was built using the parameters discovered
              before, 15% w/v of GelMA and 0.5% photoinitiator.
            </p>
          ),
          Test: (
            <p>
              Hydrogels were built in beakers, flasks, and circular containers.
              Additionally, a 365nm UV lamp, a gene linker, and a PCR
              Workstation flowhood at 254nm were used to cure the gels.
            </p>
          ),
          Learn: (
            <p>
              The 365nm UV lamp works well but tends to take an hour to cure.
              The gene linker is not the ideal option as cycles are 15 minutes
              maximum at a time, and even at the highest setting, it takes
              around two hours to cure, and sometimes will have residual liquid
              leftover. Even though it was originally thought for it to not be
              an ideal wavelength for the photo initiator we had, 254 nm worked
              really well under the PCR flowhood, and it only took 20 minutes to
              cure. It resulted in a smooth even hydrogel with no residual
              liquid. It was found that the PCR flowhood was the best and most
              efficient way to cure the hydrogel. Out of all the containers, the
              plastic grid container resulted in the best hydrogel, as it gives
              a large surface area to test the hydrogel on. The erlenmeyer flask
              and round container resulted in a hydrogel was too thick and
              difficult to access.
            </p>
          ),
        },
      ],
    } as AtomicGroup,
    {
      "Reactor & Biofilm": [
        {
          title: "Design of the Drip Flow Reactor",
          Design: (
            <p>
              The team’s overall goal was to construct a drip flow reactor to
              allow us to model biofilm formation and support it under low shear
              conditions. Initial design considerations were the selection of
              appropriate materials, determining the dimensions of the reactor,
              and the design, research and planning of the fluid flow
              mechanisms.{" "}
            </p>
          ),
          Build: (
            <p>
              Plastic containers were cut and modified to form the main reactor
              body. A variety of methods were used for cutting the plastic and
              creating the reactor. These included using scissors, saws, and a
              combination of heated plate spreaders and an exacto knife. The act
              of heating up the plate spreader, then searing the lines to melt
              the plastic, and finally cutting the melted plastic with an exacto
              knife was proven to be the most effective as it provided the
              cleanest cuts. Measurements were taken of the dimensions of the
              plastic, and it was found that the two plastic slider squares were
              2cm in width and 6cm in length. The container itself was measured
              to be 15.24 cm (6 in). These measurements provided adequate room
              for the waste to drip out of the reactor. Using the same plastic
              containers as above, the plastic was cut using the a heated exacto
              knife to cut the plastic. These plastic slides allowed the reactor
              to be partitioned appropriately. Glass burettes were prepared by
              scoring them with an exacto knife, then heating them with a Bunsen
              burner before rapidly cooling in water to allow for a controlled
              break of the glass.
            </p>
          ),
          Test: (
            <p>
              Initial attempts were made to sterilize the plastic containers by
              autoclaving them for 20 minutes. However, this resulted in
              deformation and melting, indicating a need to identify alternative
              sterilization approaches, as the plastic chosen was not
              heat-resistant and unsuitable for the high temperatures of the
              autoclave. Also, testing was done on the aquarium pumps, which
              would be used in the fluid flow mechanics of the bioreactor. The
              aquarium pumps were placed into a waterbath, and the pumps were
              covered with a jar and tested and different speeds to view the
              intake and outflow of liquid. It was concluded that the aquarium
              pumps were far to powerful for the drip flow reactor The burette
              cutting procedure was mostly effective, but sharper knives were
              determined as an important next step.
            </p>
          ),
          Learn: (
            <p>
              Through the initial design and prototyping of the drip flow
              reactor, there were many areas that were identified for change if
              we wanted to be successful in creating an effective bioreactor.
              Heating the cutting tools was found to be an effective method,
              although sharper equipment would be helpful in slicing and
              scoring. The aquarium pumps needed to be replaced with less
              powerful equipment to match a slower flow rate. As well, there was
              valuable insight gained on the use of the materials chosen. The
              plastic was not heat-resistant, and alternative sterilization
              methods have to be considered to allow the bioreactor to function
              without the risk of contamination. Overall, the measurements,
              materials, and early fabrication steps established a solid
              understanding for the refinement of reactor design in subsequent
              iterations.
            </p>
          ),
        },
        {
          title: "Use of Drip Flow Reactor",
          Design: (
            <p>
              The goal was to use the drip flow reactor to provide biofilm
              growth for testing. Before immediately adding our biological
              samples, tests were performed to analyze the flow rates of water
              through the reactor first. The team aimed to troubleshoot issues
              with the pressure, leakage and overall flow regulation to ensure
              the reactor would be effective for future biofilm experimentation.
            </p>
          ),
          Build: (
            <p>
              The reactor was assembled with the precut material, including the
              carboy, then tubing, burettes and filters were attached. Water was
              added to help with the evaluation of the system and its ability to
              sustain flow through the tubing. Adjustments were made, including
              removing filters, directly attaching the tubing to the carboy and
              using superglue to seal cracked burettes.
            </p>
          ),
          Test: (
            <p>
              During the initial trials, water failed to flow through the
              tubing. When the amount of water was increased, it was found that
              water then began leaking from the carboy through previously
              unnoticed cracks and holes. When the filters were removed, water
              was able to flow, but it also resulted in severe overflow.
              Superglue was applied to burretes and holes helped seal some of
              the areas, but also led to stopcocks getting stuck. With the water
              added, there was also a major buildup of hydrostatic pressure,
              causing a burette to fly off. After a variety of adjustments and
              the gluing of cracks and areas of leakage, the reactor ultimately
              achieved a successful, steady, and controlled flow of water.
            </p>
          ),
          Learn: (
            <p>
              These trials highlighted several important lessons for reactor
              setup, such as the filters on the carboy impeding flow and having
              to be removed. The tubing should be attached directly to the
              carboy. Very careful sealing of the burettes was required, or the
              risk of the stopcock sticking is high. Finally, controlling the
              pressure and monitoring for overflow are key to maintaining
              consistent flow.
            </p>
          ),
        },
        {
          title: "Alternative Biofilm Growth",
          Design: (
            <p>
              The objective of this experiment was to determine an alternative
              way of growing biofilm that did not require the use of a drip flow
              reactor. The goal was to produce a robust biofilm that would be
              sustainable for downstream testing. The design was based on two
              published protocols, the Bead Assay for Biofilms: A Quick, Easy
              and Robust Method for Testing Disinfectants and the Springer
              Protocol, which focused on optimizing inoculation volumes, growth
              conditions, and a media replacement schedule that would help
              maintain and sustain biofilm growth. This design incorporated two
              approaches, one using glass slides and the other using glass
              beads, for the surface on which the biofilm would grow.
            </p>
          ),
          Build: (
            <p>
              GelE colonies were inoculated into LB with ampicillin and grown
              overnight on a shaker at 37°C. Then, 24 hours later, the cultures
              were inoculated in 100 mL LB in 250 mL flasks. Optical density
              readings were taken regularly to determine and calculate the
              amount of inoculum volumes for biofilm growth using the equation
              (intended starting OD)/(current OD)=volume of cells to add.
              Sterilized glass beads were placed in a baffled flask with fresh
              LB that was replaced daily. Glass slides were inoculated with 2mL
              of inoculum pipetted onto the slides and incubated at 37°C to
              allow for initial adhesion. The calculated volume of cells
              required for biofilm growth was centrifuged, washed and
              resuspended in saline before being added to the glass fixtures.
            </p>
          ),
          Test: (
            <p>
              Biofilm formation was monitored for both glass slides and beads
              over 72 hours. The glass slide biofilm was harvested via scraping
              and collecting the biofilm in microfuge tubes. The glassbeads
              biofilm was collected by first washing them with PBS via inversion
              in a falcon tube, and transferring the aliquots into microfuge
              tubes. Growth was seen in both setups, indicating successful
              biofilm growth.
            </p>
          ),
          Learn: (
            <p>
              It was determined that both the glass bead and slide methods
              worked successfully for biofilm formation. Key insights were that
              calculating the inoculum volumes based on the concentration gained
              from the OD measurements was key, ensuring proper adhesion time
              for both surfaces, and regular media replacement was necessary for
              successful biofilm growth. Since both methods had biofilm growth
              observed, this works for now as a temporary growth method to
              obtain a biofilm to test the solution.{" "}
            </p>
          ),
        },
      ],
    } as AtomicGroup,
    {
      Modelling: [
        {
          title: "Modelling Phage Release",
          Design: (
            <p>
              The study was designed to investigate the temperature-dependent
              stability and efficiency of <em>E. faecalis</em> phages, which
              play an important role in potential phage therapies for
              catheter-associated urinary tract infections. Guided by literature
              on bacterial growth kinetics, the Monod equation was selected as
              the foundation for modelling because it provides a quantitative
              framework to capture how substrate availability and temperature
              influence microbial growth. The design specifically targeted the
              estimation of the Michaelis constant (Km) across physiologically
              relevant temperatures, with the aim of identifying ranges where
              phage–bacteria interactions remain most effective.
            </p>
          ),
          Build: (
            <p>
              The model was constructed using parameters for{" "}
              <em>E. faecalis</em> growth derived from published optimization
              studies. The Monod growth law was adapted to include substrate
              concentration over time, maximum growth rate, and temperature as
              inputs, with Km as the key output. Temperatures of 4°C, 18°C,
              20°C, 26°C, and 30°C were tested to capture both sub-physiological
              and near-physiological conditions. Assumptions were made to
              simplify the system, such as equating growth rate with substrate
              consumption per cell and using literature values for closely
              related strains, acknowledging differences between the referenced
              strains and those employed in HydroGuard.
            </p>
          ),
          Test: (
            <p>
              The model outputs were analyzed to determine Km across the
              temperature conditions. Results showed a gradual increase in Km
              from 4°C to 18°C, indicating a steady decline in binding
              efficiency, followed by a pronounced spike at 30°C that suggested
              destabilization of the phage structure. A small dip in Km was also
              observed around 20°C, suggesting an optimal temperature range for
              phage adsorption and efficiency. Gel-like visualizations of the
              data confirmed that the phages behaved analogously to enzymes,
              maintaining activity up to a threshold before partial unfolding
              compromised binding and lytic efficiency.
            </p>
          ),
          Learn: (
            <p>
              From this cycle, it was learned that <em>E. faecalis</em> phages
              exhibit temperature-dependent efficiency, with activity peaking
              around 20°C but declining sharply as temperatures approach 30°C.
              This insight reinforces the importance of using phage cocktails
              from diverse families to ensure robustness across variable host
              and environmental conditions, especially near human body
              temperature. The findings also highlighted the limitations of
              relying on a single phage–bacterium system and highlighted the
              importance for future iterations of the model to incorporate
              multiple phages with distinct stability profiles.{" "}
            </p>
          ),
        },
        {
          title: "Modelling Hydrogel Degradation",
          Design: (
            <p>
              The model was designed to predict how bacteriophages are released
              from crosslinked GelMA hydrogels in response to gelatinase (GelE),
              an enzyme secreted by <em>E. faecalis</em> during biofilm
              formation. The framework captured both the degradation of the
              hydrogel matrix and the transition of phages from immobilized to
              mobile states, allowing simulation of cumulative release kinetics.
              This design aimed to provide a predictive tool for optimizing
              hydrogel formulations so that phage release would coincide with
              the onset of biofilm formation.
            </p>
          ),
          Build: (
            <p>
              The computational model was constructed using a diffusion–reaction
              framework. Hydrogel geometry, initial phage concentration, GelE
              concentration, and the degradation constant (μ) were incorporated
              as inputs. Phage release was represented as an exponential decay
              of immobilized phages, coupled with Fickian diffusion of mobile
              phages through the hydrated network. Parameter values, including
              the diffusion coefficient (2.0 × 10⁻⁵ cm²/hr) and degradation
              constants derived from collagenase studies, were adopted from
              literature to approximate GelE activity in the absence of direct
              experimental data.
            </p>
          ),
          Test: (
            <p>
              Simulations were performed using finite difference methods over a
              10-hour window for slab-like hydrogels. The results revealed
              biphasic release kinetics: an initial burst corresponding to the
              diffusion of mobile phages, followed by a slower sustained release
              phase governed by enzymatic degradation. At 10 hours, cumulative
              release reached approximately 10 percent of the loaded phages.
              Increasing enzyme concentrations accelerated the release rate,
              highlighting the sensitivity of hydrogel degradation and phage
              liberation to GelE activity.
            </p>
          ),
          Learn: (
            <p>
              The cycle demonstrated that GelE concentration is a key regulator
              of phage release dynamics from GelMA hydrogels. Sustained release
              ensures a persistent local multiplicity-of-infection at the
              catheter surface, aligning with the timescales of biofilm
              formation. At the same time, the reliance on literature-derived
              parameters introduced uncertainty. As such, future iterations
              require experimental determination of GelE-specific degradation
              constants and in situ diffusion coefficients, to improve the
              accuracy and reliability of the model. Nonetheless, the model
              showed that GelMA hydrogels can be optimized to balance stability
              with responsiveness, proving their potential as a medium for
              controlled phage release to combat CAUTIs.
            </p>
          ),
        },
      ],
    } as AtomicGroup,
  ];

  lenisRef.current?.lenis?.scrollTo(0, { immediate: true });

  return (
    <div className="text-[#34629A]">
      <PageTitle title="Engineering" />
      <AtomicNavigator data={sampleData} />
    </div>
  );
}
