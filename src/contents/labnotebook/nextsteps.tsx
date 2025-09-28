function gap(x?: string) {
  return <div style={{ marginTop: x ?? "40px" }} />;
}

export function NextSteps() {
  return (
    <>
      <style>{`
        .nextsteps-container h1 {
          font-weight: bold;
          text-decoration: underline;
        }
      `}</style>
      <div className="text-white nextsteps-container">
        {gap("80px")}
        <h1>Next Steps</h1>
        <p>Biofilm Growth with E. faecalis strain OG1RF</p>
        {gap()}
        {initiation}
        {gap()}
        {table1}
        <References />
      </div>
    </>
  );
}

const table1 = (
  <>
    <h4>Table 1: Example Dilution Values for a Stock Culture of OD = 2.5</h4>
    <p>
      Note: the final volume in scenario is 1 mL, as OD values will be measured
      in a cuvette
    </p>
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
        Growth of an E. faecalis biofilm on a polystyrene 96-well microtiter
        plate with the use of nutrient rich medium can result in mature biofilms
        after 72 h. Assays for biofilms can follow the initial attachment stage
        of biofilm formation.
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
          for pathogenic bacteria. Frontiers in cellular and infection
          microbiology, 12, 1032052.{" "}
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
