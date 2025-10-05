function gap(x?: string) {
  return <div style={{ marginTop: x ?? "40px" }} />;
}

export function NextSteps() {
  return (
    <div>
      <style>{`
        .nextsteps-container h1 {
          font-weight: bold;
          text-decoration: underline;
        }
        .nextsteps-container {
          font-weight: 500;
          font-size: 18px;
        }
      `}</style>
      <div className="nextsteps-container">
        {gap("80px")}
        <h1>Next Steps</h1>
        <p>
          Biofilm Growth with <em>E. faecalis</em> strain OG1RF
        </p>
        {gap()}
        {initiation}
        {gap()}
        {table1}
        {gap()}
        {opticaldensity}
        {gap("60px")}
        {crystalviolet}
        {gap("60px")}
        {cfucounting}
        {gap("60px")}
        {biofilmtesting}
        {gap()}
        {table2}
        {gap("60px")}
        {phagesusceptibility}
        {gap("80px")}
        <References />
      </div>
    </div>
  );
}

const phagesusceptibility = (
  <>
    <h4 style={{ textDecoration: "underline" }}>
      Phage Susceptibility Assay using Phage-Hydrogel Compositions
    </h4>
    <p>Protocol adapted from {citeRef(5)}.</p>
    {gap()}
    <em>
      Using a susceptibility test involving the hydrogel can determine if GelMA
      effectively releases phages at a rate acceptable for therapeutic uses.
    </em>
    {gap()}
    <ul className="list-disc space-y-4" style={{ paddingLeft: "20px" }}>
      <li>
        Prepare some nascent (24-48 h) and mature (72 h) biofilms using
        Initiation of Biofilm Growth Protocol, making sure there are 3-4
        replicates per phage concentrations being tested.
      </li>
      <li>
        Prepare a 10<sup>8</sup> PFU/mL phage mixture with hydrogel by combining
        100 µL of 10<sup>9</sup> PFU/mL phage stock solution with 900 µL of
        GelMA hydrogel.
      </li>
      <li>
        Add 10 µL of phage-hydrogel mixture into the wells of the microtitre
        plate.
      </li>
      <li>
        Incubate at 37˚C for 6 hours in the anaerobic chamber. Test the OD600
        every hour afterwards until stationary phase of growth is reached.
      </li>
    </ul>
  </>
);

const table2 = (
  <>
    <h4>Table 2: Dilutions of Phages for Susceptibility Tests</h4>
    <div
      style={{
        display: "flex",
        justifyContent: "flex-start",
        width: "min(800px, 100%)",
      }}
    >
      <div style={{ flex: 2.5, padding: "0 10px", textAlign: "left" }}>
        <p>Concentration (PFU/mL)</p>
        <ul style={{ margin: 0, paddingLeft: 0 }}>
          {["8", "7", "6", "5", "4"].map((v) => (
            <li>
              10<sup>{v}</sup>
            </li>
          ))}
        </ul>
      </div>
      <div style={{ flex: 3, padding: "0 10px" }}>
        <p>Volume of Previous Dilution (µL)</p>
        <ul style={{ margin: 0, paddingLeft: 0 }}>
          {[...Array(5)].map(() => (
            <li>100</li>
          ))}
        </ul>
      </div>
      <div style={{ flex: 2, padding: "0 10px" }}>
        <p>Volume of Diluent (µL)</p>
        <ul style={{ margin: 0, paddingLeft: 0 }}>
          {[...Array(5)].map(() => (
            <li>900</li>
          ))}
        </ul>
      </div>
    </div>
    {gap()}
    <p>
      Note: this can be adjusted to accommodate more dilutions of the phage
      stock, but you must plan ahead such that enough wells with biofilm are
      prepared prior to the phage susceptibility assay.
    </p>
    <ul className="list-disc space-y-4" style={{ paddingLeft: "20px" }}>
      <li>
        After removal of planktonic cells, add 100 µL of each dilution to each
        biofilm-containing well, adding 100 µL PBS to control wells
      </li>
      <li>
        After incubation at 37˚C for 6 h, wash with PBS to remove planktonic
        cell
      </li>
      <li>
        Stain with crystal violet as per the Crystal Violet Quantitative Biofilm
        Assay
      </li>
    </ul>
  </>
);

const biofilmtesting = (
  <>
    <h4 style={{ textDecoration: "underline" }}>
      Biofilm Testing for Antibiotic/Phage Efficacy{" "}
    </h4>
    <p>
      Protocol adapted from {citeRef(3)}, {citeRef(4)}.
    </p>
    {gap()}
    <em>
      Using the Crystal Violet Quantitative Assay, comparisons between different
      concentrations of antibiotics/phages can be made.
    </em>
    {gap()}
    <ul className="list-disc space-y-4" style={{ paddingLeft: "20px" }}>
      <li>
        Prepare some nascent (24-48 h) and mature (72 h) biofilms using
        Initiation of Biofilm Growth Protocol, making sure there are 3-4
        replicates per phage concentrations being tested.
      </li>
      <li>
        Prepare a serial dilution with a bacteriophage stock solution with a
        titre of 10⁹ PFU/mL:
      </li>
    </ul>
  </>
);

const cfucounting = (
  <>
    <h4 style={{ textDecoration: "underline" }}>
      CFU counting for Growth Kinetics
    </h4>
    <p>Protocol adapted from {citeRef(1)}.</p>
    <em>
      One final method to measure growth kinetics of the biofilm: using a CFU
      count only takes living cells into consideration.
    </em>
    {gap()}
    <ul className="list-disc space-y-4" style={{ paddingLeft: "20px" }}>
      <li>Wash well once with 200 μL PBS.</li>
      <li>
        Remove biofilm and resuspend in 200 μL PBS in a 1.5 mL microcentrifuge
        tube.
      </li>
      <li>
        Create 10-fold dilutions and spread plate/pour plate onto blood agar in
        triplicates
      </li>
      <li>Incubate at 37 C in anaerobic conditions</li>
      <li>Record CFU counts</li>
    </ul>
  </>
);

const crystalviolet = (
  <>
    <h4 style={{ textDecoration: "underline" }}>
      Crystal Violet Quantitative Biofilm Assay
    </h4>
    <p>Protocol adapted from {citeRef(3)}.</p>
    <em>
      Crystal violet binds to the negatively charged cell wall in biofilms.
      After fixation, washing, and solvation, the remaining crystal violet
      should correspond to the concentration of the biofilm. This assay is more
      commonly used to compare parameters of biofilms, such comparing different
      strains, or the effects of chemicals on growth.
    </em>
    {gap()}
    <ul className="list-disc space-y-4" style={{ paddingLeft: "20px" }}>
      <li>
        Repeat the steps in Initiation of Biofilm Growth to start a separate
        experiment
      </li>
      <li>
        Carefully aspirate broth medium from each well. Wash with 200 μL PBS.
      </li>
      <li>
        Add 200 μL of fixative (1% paraformaldehyde and 1 mM CaCl_2 in PBS), fix
        for for 15 mins. Rinse with PBS
      </li>
      <li>
        Stain with 200 μL of 0.01% Crystal Violet for 15 mins. Rinse with PBS
      </li>
      <li>
        Dissolve remaining Crystal Violet with 200 μL of a mixture of 20%
        acetone in ethanol for 5 mins.
      </li>
      <li>
        Read the OD570 to calculate the OD of the solubilized Crystal Violet.
        Subtract the OD570 readings of the uninoculated medium-containing wells
        from the values of the biofilm-containing wells.
      </li>
      <li>
        The Crystal Violet assay is to be completed at time points 24 h, 48 h,
        72 h
      </li>
    </ul>
  </>
);

const opticaldensity = (
  <>
    <h4>Optical Density Measurements</h4>
    <p>
      By measuring the OD of the biofilm every day, we can evaluate its growth,
      measure growth kinetics, and determine when it has reached maturity.
    </p>
    <ul className="list-disc space-y-4" style={{ paddingLeft: "20px" }}>
      <li>
        Following adherence, aspirate TSB medium and any planktonic
        (non-adherent) cells, careful not to disturb biofilm.
      </li>
      <li>Wash with 50 μL sterile PBS</li>
      <li>
        Pipette fresh culture medium into each well and incubate for up to 7
        days at 37˚C in the anaerobic chamber, replenishing the media in the
        same fashion as above.
      </li>
      <li>
        Measure OD600 of the biofilm at time points 24 h, 48 h, 72 h. Wash with
        PBS before reading.
      </li>
    </ul>
  </>
);

const table1 = (
  <>
    <h4>Table 1: Example Dilution Values for a Stock Culture of OD = 2.5</h4>
    <p>
      Note: the final volume in scenario is 1 mL, as OD values will be measured
      in a cuvette
    </p>
    <div
      style={{
        display: "flex",
        justifyContent: "flex-start",
        width: "min(600px, 100%)",
      }}
    >
      <div style={{ flex: 1, padding: "0 10px", textAlign: "left" }}>
        <p>OD value</p>
        <ul style={{ margin: 0, paddingLeft: 0 }}>
          {["1.0", "0.8", "0.6", "0.4", "0.2", "0.1"].map((x) => (
            <li>{x}</li>
          ))}
        </ul>
      </div>
      <div style={{ flex: 3, padding: "0 10px" }}>
        <p>Volume of Culture (µL)</p>
        <ul style={{ margin: 0, paddingLeft: 0 }}>
          {["400", "320", "240", "160", "80", "40"].map((x) => (
            <li>{x}</li>
          ))}
        </ul>
      </div>
      <div style={{ flex: 3, padding: "0 10px" }}>
        <p>Volume of TSB (µL)</p>
        <ul style={{ margin: 0, paddingLeft: 0 }}>
          {["600", "680", "760", "840", "920", "960"].map((x) => (
            <li>{x}</li>
          ))}
        </ul>
      </div>
    </div>
    {gap()}
    <p style={{ fontWeight: "bold" }}>Sample Calculation</p>c<sub>1</sub>v
    <sub>1</sub> = c<sub>2</sub>v<sub>2</sub> <br />
    2.5 (v<sub>1</sub>) = (1.0) (1mL)
    <br />v<sub>1</sub> = (1.0) (1mL) / (2.5) <br />
    <p style={{ fontWeight: "bold" }}>
      v<sub>1</sub> = 0.4mL stock culture
    </p>
    {gap()}
    <ul className="list-disc space-y-4" style={{ paddingLeft: "20px" }}>
      <li>
        Add 200 μL of each dilution, as well as a negative control of only TSB,
        to a 96-well microtiter plate. Do this in triplicates.
      </li>
      <li>
        Incubate at 37˚C for 24 hours in an anaerobic chamber. (this initiates
        adhesion phase of biofilm formation)
      </li>
    </ul>
  </>
);

const initiation = (
  <>
    <h4 style={{ textDecoration: "underline" }}>
      Initiation of Biofilm Growth
    </h4>
    <p>
      Protocol adapted from {citeRef(1)}, {citeRef(2)}.
    </p>
    <br />
    <p>
      <em>
        Growth of an <em>E. faecalis</em> biofilm on a polystyrene 96-well
        microtiter plate with the use of nutrient rich medium can result in
        mature biofilms after 72 h. Assays for biofilms can follow the initial
        attachment stage of biofilm formation.
      </em>
    </p>
    <br />
    <ul className="list-disc space-y-4" style={{ paddingLeft: "20px" }}>
      <li>
        Grow anaerobic culture overnight in sterile supplemented TSB broth
      </li>
      <ul className="list-disc space-y-4" style={{ paddingLeft: "20px" }}>
        <li>Supplemented TSB broth (called ”Pg broth”):</li>
        <ul className="list-disc space-y-4" style={{ paddingLeft: "20px" }}>
          <li>
            Tryptic Soy Broth (30 g), yeast extract (5 g), distilled water (1
            L), hemin/vitamin K (1%), and glucose (2%) {citeRef(2)}
          </li>
        </ul>
      </ul>
    </ul>
    <br />
    <ul className="list-disc space-y-4" style={{ paddingLeft: "20px" }}>
      <li>
        Harvest cells by obtaining all growth, centrifuging at 6000 rpm for 15
        mins at 4˚C, discard supernatant
      </li>
      <li>
        Wash with 10-20 mL of sterile PBS, with same centrifuge conditions
      </li>
      <li>Resuspend in sterile supplemented TSB broth</li>
      <li>
        Measure OD600 to prepare a range of starting optical densities for
        biofilm growth (prepare dilutions of the harvested cell stock to achieve
        these values)
      </li>
      <ul className="list-disc space-y-4" style={{ paddingLeft: "20px" }}>
        <li>Start by diluting stock to an OD of 1.0</li>
        <ul
          className="list-disc space-y-4"
          style={{ paddingLeft: "20px", marginBottom: "20px" }}
        >
          <li>
            For <em>E. faecalis</em>, an OD of 1.0 = ~1 x 10⁹ CFU/mL
          </li>
        </ul>
        <li>
          Prepare serial dilutions from the OD 1.0 to make dilutions of OD 0.8;
          0.6; 0.4; 0.2; 0.1
        </li>
      </ul>
    </ul>
  </>
);

function citeRef(i: number) {
  const ref = "#ref" + i.toString();
  return (
    <a href={ref} style={{ color: "inherit", textDecoration: "underline" }}>
      [{i}]
    </a>
  );
}

function References() {
  return (
    <div style={{ marginTop: "40px" }} className="text-gray-200">
      <h2>References</h2>
      <ol
        className="list-decimal space-y-4"
        style={{ paddingLeft: "0", marginLeft: "20px" }}
      >
        {/* 1 */}
        <li id="ref1">
          Seneviratne, C. J., Yip, J. W. Y., Chang, J. W. W., Zhang, C. F., &
          Samaranayake, L. P. (2013). Effect of culture media and nutrients on
          biofilm growth kinetics of laboratory and clinical strains of
          enterococcus faecalis. Archives of Oral Biology, 58(10), 1327–1334.{" "}
          <a
            href="https://doi.org/10.1016/j.archoralbio.2013.06.017"
            target="_blank"
            style={{ color: "inherit" }}
          >
            https://doi.org/10.1016/j.archoralbio.2013.06.017
          </a>
        </li>
        {/* 2 */}
        <li id="ref2">
          Ding, H., Yang, Y., Li, X., Cheung, G. S.-P., Matinlinna, J. P.,
          Burrow, M., & Tsoi, J. K.-H. (2022). A simple AI-enabled method for
          quantifying bacterial adhesion on dental materials. Biomaterial
          Investigations in Dentistry, 9(1), 75–83.{" "}
          <a
            href="https://doi.org/10.1080/26415275.2022.2114479"
            target="_blank"
            style={{ color: "inherit" }}
          >
            https://doi.org/10.1080/26415275.2022.2114479
          </a>
        </li>
        {/* 3 */}
        <li id="ref3">
          Skogman, M. E., Vuorela, P. M., & Fallarero, A. (2016). A platform of
          anti-biofilm assays suited to the exploration of natural compound
          libraries. Journal of Visualized Experiments, (118).{" "}
          <a
            href="https://doi.org/10.3791/54829"
            target="_blank"
            style={{ color: "inherit" }}
          >
            https://doi.org/10.3791/54829
          </a>
        </li>
        {/* 4 */}
        <li id="ref4">
          Song, F., Sheng, J., Tan, J., Xie, H., Wang, X., & Guo, W. (2023).
          Characterization of an Enterococcus faecalis bacteriophage SFQ1 as a
          potential therapeutic agent. Frontiers in Microbiology, 14.{" "}
          <a
            href="https://doi.org/10.3389/fmicb.2023.1210319"
            target="_blank"
            style={{ color: "inherit" }}
          >
            https://doi.org/10.3389/fmicb.2023.1210319
          </a>
        </li>
        {/* 5 */}
        <li id="ref5">
          Patpatia, S., Schaedig, E., Dirks, A., Paasonen, L., Skurnik, M., &
          Kiljunen, S. (2022). Rapid hydrogel-based phage susceptibility test
          for pathogenic bacteria. Frontiers in cellular and infection
          microbiology, 12, 1032052.{" "}
          <a
            href="https://doi.org/10.3389/fcimb.2022.1032052"
            target="_blank"
            style={{ color: "inherit" }}
          >
            https://doi.org/10.3389/fcimb.2022.1032052
          </a>
        </li>
      </ol>
    </div>
  );
}
