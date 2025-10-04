export const a = (
  <div className="force-style">
    <style>
      {`
      .force-style * {
        color: #e5e7eb !important;
        font-family: 'Inter', sans-serif !important;
        font-size: 18px !important;
        line-height: 2 !important;
        background: transparent !important;
        overflow-wrap: anywhere; /* allows breaks only where necessary */
        word-break: normal; 
    }
    `}
    </style>
    <div className="page-body">
      <p id="215a162d-0296-8083-9c48-fd93a98d85a7" className="">
        Despite being the most common healthcare-associated infection, the
        treatment of CAUTIs still primitively relies on antibiotics
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          1
        </sup>
        . However, antibiotics cause issues of antibiotic resistance, are
        expensive, cannot invade biofilms formed on synthetic catheters, and
        change the gut microbiota which can introduce other resistant organisms
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          1
        </sup>
        . Recently, hydrogels have shown promising resistance against bacterial
        encrustation and biofilm formation due to their high water content,
        which provides a hydration layer that prevents nonspecific binding
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          1
        </sup>
        . However, basic hydrogels only offer preventative measures, and
        antibiotics are still needed if significant colonization occurs.
      </p>
      <p id="215a162d-0296-80b6-b56b-eae323d763ba" className="">
        At first, we explored smart hydrogels with drug-containing liposomes
        that are released in response to a lower pH that is associated with the
        formation of a CAUTI. However, Dr. Kamkar advised against the use of
        liposomes in hydrogels due to limited research surrounding this method
        of drug delivery in hydrogels. Instead, phage therapy shows potential
        for combatting CAUTIs. Further, a healthy urinary pH is anywhere between
        4.0-8.0
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        . Prescence of a UTI can shift pH above 7, but can also decrease pH
        depending on the type of bacteria. This brought up the concern that
        insignificant changes in pH may not activate our hydrogel’s
        phage-release system, and that a more specific target would need to be
        used. After investigating realistic and cost-effective triggers for
        hydrogel drug delivery, we decided that a semi-synthetic hydrogel can
        release our phages if we take advantage of catabolic enzymes secreted by
        uropathogenic bacteria.
      </p>
      <p id="215a162d-0296-8045-ad31-ca3d34ff05c7" className="">
        Our novel drug-release mechanism for our gelatin-based hydrogel, gelMA,
        relies on the production of gelatinase (gelE) by <em>E. faecalis</em>, a
        common uropathogenic bacterium. In fact, <em>E. faecalis</em> is one of
        the top 3 most common organisms in CAUTIs at the species-specific level
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          3
        </sup>
        . This ensures our solution always responds to potential CAUTIs. Thus,
        our project is based around 3 main designs: the production of gelE, the
        degradation of the gelMA hydrogel, and the phage cocktail.
      </p>
    </div>
  </div>
);
export const b = (
  <div className="force-style">
    <style>
      {`
      .force-style * {
        color: #e5e7eb !important;
        font-family: 'Inter', sans-serif !important;
        font-size: 18px !important;
        line-height: 2 !important;
        background: transparent !important;
        overflow-wrap: anywhere; /* allows breaks only where necessary */
        word-break: normal; 
    }
    `}
    </style>
    <div className="page-body">
      <p id="216a162d-0296-808b-b516-e90c79ae6f4a" className="">
        GelE is a bacterial metalloproteinase that acts as a virulence factor
        for <em>E. faecalis</em> and promotes biofilm formation
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          4
        </sup>
        . It can achieve this by penetrating host tissue via the hydrolysis of
        extracellular matrix components, such as gelatin , at hydrophobic amino
        acid sites
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          5
        </sup>
        . GelE also cleaves complement components, allowing evasion of the
        immune cell recognition and introducing polymicrobial infections
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          6
        </sup>
        .
      </p>
      <p id="216a162d-0296-80a6-9b78-d8cce8496d37" className="">
        <strong>Simulating this Microbial Environment: </strong>
      </p>
      <p id="276a162d-0296-8083-bef3-cfda56d59968" className="">
        <em>E. faecalis</em> biofilm occurs in four stages: attachment,
        microcolony formation, biofilm formation, and dispersal. The attachment
        of <em>E. faecalis</em> is mediated through adhesins, proteases, and
        glycolipids. Adhesins are enterococcal surface proteins that allow for
        interaction with host cell surface receptors, membranes, or ECM
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          7
        </sup>
        .
      </p>
      <p id="216a162d-0296-80b8-8006-d6ff3bdae40d" className="">
        To mimic the dynamic microbial environment our hydrogel would have to
        disrupt, we will construct a drip flow reactor. Using this device, we
        can monitor the progress of infection, have a source for gelE
        production, and study the efficacy of our solution. The method chosen to
        grow biofilm is dynamic, as it is favored over static methods for being
        similar to in vivo environments
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          8
        </sup>
        . Two specific parameters that were monitored to mimic the bladder
        environment are shearing and continuous media replacement. When forming
        biofilms, <em>E. faecalis</em> bacteria are subjected to shearing
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          8
        </sup>
        . This was accounted for by incorporating a slow stir rate during growth
        of biofilms. Consistent flow of nutrients (LB media) is also important
        as it reflects the influx of nutrients available for bacteria as urine
        is produced. Therefore, our design features a carboy full of LB media,
        attached to filters and tubing, so media can slowly drip onto slides
        inoculated with bacteria. The slides and container are angled and
        positioned below the carboy, for a gravity fed system. The container is
        set to shake at a very low rpm (~100), to mimic shearing. Effluent
        leaves the container through a hole and tubing in the bottom side, to
        mimic continuous waste removal. This design was inspired by the
        Hypertextbook for Biofilms experiment on constructing a drip flow
        reactor
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          9
        </sup>
        .
      </p>
      <p id="216a162d-0296-8028-9fd4-c7d7d9cd1b08" className=""></p>
      <p id="216a162d-0296-801a-9c90-fe2ece5eed53" className="">
        <strong>GelE Expression Test Systems:</strong>
      </p>
      <p id="276a162d-0296-80c7-9623-dfb2e2476c0d" className="">
        GelE production is positively regulated by the FSR (filamentous
        structure regulator) quorum sensing system
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          4
        </sup>
        . Essentially, as bacterial population grows, the autoinducer peptide
        gelatinase biosynthesis-activating pheromone (GBAP) approaches a
        threshold concentration
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          4
        </sup>
        . Once reached, the FSR operon is activated and the transcription of the
        gelE gene is amplified
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          4
        </sup>
        . Therefore, during a urinary tract infection, when a buildup of{" "}
        <em>E. faecalis</em>occurs, gelE is automatically produced and released
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          1
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          0
        </sup>
        .
      </p>
      <p id="21da162d-0296-8011-a5a3-e10297f81392" className="">
        To imitate this system in our lab, we are carrying out two phases of
        gelE expression, first in engineered<em>E. coli</em>, and then in{" "}
        <em>E. faecalis.</em> As <em>E. faecalis </em>is a level two organism
        and requires special permission and facilities, we will be mimicking
        GelE expression in<em>E. coli</em> first. The<em>E. coli</em> expression
        system genetically engineers the GelE gene into BL21 to express the
        protein.
      </p>
      <p id="276a162d-0296-8086-a297-ce47171f5639" className=""></p>
      <p id="21da162d-0296-80b1-9e1e-deb5c7ae85f0" className="">
        <strong>
          <em>Escherichia coli</em> Proof of Concept:{" "}
        </strong>
      </p>
      <p id="21da162d-0296-80bb-b3cd-eba6c872a4f8" className="">
        To perform our solution at a BSL level 1 scale, the DH5α strain of E.
        coli was genetically engineered to include gelE. This is tested in three
        plasmids, pATEXP2, pATEXP4, and pUC19.
      </p>
      <p id="21da162d-0296-80a6-9232-d811789ed542" className="">
        pUC19 is a commonly used cloning vector designed for protein expression
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          1
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          1
        </sup>
        . It is a high-copy number plasmid, with a constitutive promoter system
        (lac system)
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          1
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          1
        </sup>
        . The constitutive promoter was incorporated to mimic how gelE is
        automatically released in <em>E. faecalis</em> when there is a high
        microbial population
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          1
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          0
        </sup>
        .
      </p>
      <p id="21da162d-0296-8094-b1cf-fba98339f6d2" className="">
        pATEXP2 and pATEXP4 are plasmids constructed by our student advisor,
        Aranksha Thakor, as well as previous student, Jasper Che. These plasmids
        operate under a pTAC promoter, which was ideal for our tests to include,
        in the case that the lac promoter was too weak in pUC19 and did not
        produce ideal amounts of gelE.
      </p>
      <p id="266a162d-0296-80c5-9a90-d8c5afc83985" className="">
        The constructs were designed by replacing the MCS in PUC19 and pATEXP4,
        and the GFP gene and MCS in pATEXP2.
      </p>
      <p id="266a162d-0296-802b-92b8-c21575eab472" className="">
        Primers were optimized for each of these constructs using Snapgene, the
        Oligoanalyzer tool on IDT, and the NEB Tm analyzer. After a few rounds
        of tweaking, the final primers were checked over with our student
        advisor, Nicole Leblanc. Six sets of primers were designed, one set for
        each of the plasmids, and one set for the gelE fragment, to match them
        to each plasmid. The final sequences ordered from IDT were:
      </p>
      <p id="266a162d-0296-80e1-9c9a-cd768fce3372" className="">
        Vector Primers:
      </p>
      <div className="indented">
        <p id="266a162d-0296-80a9-9bd9-eb9f8518bc9d" className="">
          PUC19:
        </p>
        <div className="indented">
          <p id="266a162d-0296-8007-a02b-e459557cf75a" className="">
            Forward: CTGGTCAACGAATAAACTGGCCGTCGTTTTAC
          </p>
          <p id="266a162d-0296-8006-acd0-e1875fa50e94" className="">
            Reverse: TTACCCTTCATGGCGTAATCATGGTCATAGC
          </p>
        </div>
        <p />
        <p id="266a162d-0296-804e-b70d-eb7d2d64fd8a" className="">
          pATEXP2:
        </p>
        <div className="indented">
          <p id="266a162d-0296-808d-bd4b-d4f4adc520fb" className="">
            Forward: GTCAACGAATAAATGACTAGTCTTGGACTCCTGTTGATAG
          </p>
          <p id="266a162d-0296-8073-825b-e9e483c9cef0" className="">
            Reverse: GTTACCCTTCATATGTTTTTCCTCCTAAACATGCGTCG
          </p>
        </div>
        <p />
        <p id="266a162d-0296-8094-b3c5-f3356992d782" className="">
          pATEXP4:
        </p>
        <div className="indented">
          <p id="266a162d-0296-80da-b532-d10fcec438d9" className="">
            Forward: AACGAATAAACTGGCCGTCGTTTTACAACG
          </p>
          <p id="266a162d-0296-80db-90d8-d0c61c3eab0d" className="">
            Reverse: TTACCCTTCATGGCGTAATCATGGTCATAGC
          </p>
        </div>
        <p />
      </div>
      <p />
      <p id="266a162d-0296-800d-9b01-c4918ed96d34" className="">
        gelE Primers:
      </p>
      <div className="indented">
        <p id="266a162d-0296-80af-bb22-f7ed03fc16cf" className="">
          gelE19:
        </p>
        <div className="indented">
          <p id="266a162d-0296-80f5-845f-eedbb0cec398" className="">
            Forward: GACCATGATTACGCCATGAAGGGTAACAAAATTCTGTAC
          </p>
          <p id="266a162d-0296-808d-b09b-fb6bdc3b1d26" className="">
            Reverse: CGACGGCCAGTTTATTCGTTGACCAGC
          </p>
        </div>
        <p />
        <p id="266a162d-0296-80fc-9fe1-c46f55839ce6" className="">
          gelE2:
        </p>
        <div className="indented">
          <p id="266a162d-0296-804a-8e59-fb5a42abde0b" className="">
            Forward: GACGCATGTTTAGGAGGAAAAACATATGAAGGGTAACAAAATTC
          </p>
          <p id="266a162d-0296-80a8-869f-d27ccb674911" className="">
            Reverse: AAGACTAGTCATTTATTCGTTGACCAGCACGC
          </p>
        </div>
        <p />
        <p id="266a162d-0296-80d5-ab6a-ce4cdd4babf7" className="">
          gelE4:
        </p>
        <div className="indented">
          <p id="266a162d-0296-80eb-882a-f683894bbb3a" className="">
            Forward: GATTACGCCATGAAGGGTAACAAAATTCTGTACATTCTGG
          </p>
          <p id="266a162d-0296-8047-a425-f61a4c062708" className="">
            Reverse: CGACGTTGTAAAACGACGGCCAGTTTATTCG
          </p>
        </div>
        <p />
      </div>
      <p />
      <p id="21da162d-0296-80e2-a69f-e9f3705a99f0" className="">
        The GelE fragment was introduced into these systems through Gibson
        Assembly, and transformed into the DH5α strain of E. coli, which is
        optimal for cloning. To ensure that protein will be expressed
        adequately, once the plasmids have been cloned they will be transformed
        into BL21. BL21 is ideal for protein expression.
      </p>
      <p id="216a162d-0296-802d-8ef6-fb631327ce3f" className=""></p>
    </div>
  </div>
);
export const c = (
  <div className="force-style">
    <style>
      {`
      .force-style * {
        color: #e5e7eb !important;
        font-family: 'Inter', sans-serif !important;
        font-size: 18px !important;
        line-height: 2 !important;
        background: transparent !important;
        overflow-wrap: anywhere; /* allows breaks only where necessary */
        word-break: normal; 
    }
    `}
    </style>
    <div className="page-body">
      <p id="216a162d-0296-80db-afbc-de34a6e752e4" className="">
        The gelMA hydrogel is created by substituting the amino acid side chains
        in gelatin with methacryloyl groups found in methacrylate anhydride (MA)
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          1
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        . This replacement allows the gelMA polymer to be photo-crosslinked,
        producing a hydrogel
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          1
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        . Despite the alteration of side groups, gelE can still theoretically
        degrade gelMA, as it prefers cleavage sites where Leu, Phe, Tyr, or Ala
        exist
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          1
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          3
        </sup>
        . Further, semi-synthetic hydrogels have many tunable properties which
        allow us to optimize the hydrogel characteristics for our applications.
      </p>
      <p id="216a162d-0296-8039-a7b8-fbbf6b318118" className="">
        <strong>Design Considerations:</strong>
      </p>
      <p id="24da162d-0296-80c2-a1ee-cae6734b7cc2" className="">
        The hydrophobic material of catheters is an optimal breeding ground for
        biofilm-causing bacteria. Thus, hydrogels for catheters typically adhere
        to the outer surface of the drainage tube, in contact with the urethra
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          1
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          4
        </sup>
        . The hydrogel for HydroGuard consists of a thin gelatin-starch layer
        impregnated with phages, with a thicker gelMA outer layer. This is done
        to increase phage stability while the catheter resides in the patient,
        prior to the controlled phage release
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          1
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          5
        </sup>
        . Gelatin, a biocompatible hydrogel base, provides a non-toxic, low
        immunogenicity, and biocompatible base for the gel
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          1
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          6
        </sup>
        . Typically, gelatin-based hydrogels are not as structurally sound in
        comparison to fully synthetic gels, owing to their swelling properties
        and reactivity to external stimuli
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          1
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          6
        </sup>
        . Physically crosslinked gelatin hydrogels rely on weak, non-covalent
        bonds for structure, which is unlikely to confer mechanical stability
        above room temperature, in the case of the indwelling urinary catheter.
        In contrast, a chemically crosslinked hydrogel forms covalent bonds
        between polymer networks and provides the gel with far more stability
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          1
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          6
        </sup>
        . However, typical chemical crosslinking agents posed toxicity concerns
        during the design process, so we opted for functionalized gelatin that,
        with the addition of a photoinitiator, could polymerize under exposure
        to 395nm UV light. This presents a way to create a stronger, physically
        linked gelatin hydrogel.
      </p>
      <p id="279a162d-0296-80fe-934b-dedb98b0c079" className=""></p>
      <p id="279a162d-0296-8004-bf92-dcc2bdcf4e9e" className="">
        The mechanical and chemical properties determined by the
        functionalization and methods used to produce the gelMA hydrogel were
        chosen to allow for a practical layer that would disperse phages into
        areas in the biofilm.
      </p>
      <div className="indented">
        <p id="279a162d-0296-805b-a661-d1c37a43f74c" className="">
          Lyophilized gelMA solution was dissolved in PBS buffer at 15% and
          cured using 0.5% Igracure photoinitiator. According to literature, the
          ideal concentration of Irgacure photoinitiator lies between 0.05% -
          0.7% w/v, depending on the concentration of polymer in solution
          <span />
          <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
            1
          </sup>
          <span />
          <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
            7
          </sup>
          . Therefore, the optimal concentration of Irgacure for GelMA synthesis
          was to be empirically determined, and found to be 0.5% w/v. The
          optimal GelMA concentration was determined in a similar fashion, with
          literature values typically ranging from 10-30%; gels on the higher
          end of this spectrum will be more rigid, and, depending on the
          starting amount of gelatin in grams, also have a smaller pore size
          <span />
          <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
            1
          </sup>
          <span />
          <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
            7
          </sup>
          .
        </p>
      </div>
      <p />
      <p id="279a162d-0296-8008-8da8-da6edc99b492" className="">
        This produced a hydrogel with mechanical strength to maintain its
        structure when subjected to shear forces during catheterization, all
        while retaining flexibility.
      </p>
    </div>
  </div>
);
export const d = (
  <div className="force-style">
    <style>
      {`
      .force-style * {
        color: #e5e7eb !important;
        font-family: 'Inter', sans-serif !important;
        font-size: 18px !important;
        line-height: 2 !important;
        background: transparent !important;
        overflow-wrap: anywhere; /* allows breaks only where necessary */
        word-break: normal; 
    }
    `}
    </style>
    <div className="page-body">
      <p id="277a162d-0296-804c-a7ea-d92f49ca13a2" className="">
        To form an effective approach, the bacteriophages used were chosen based
        on their host specificity to <em>E. faecalis </em>and other harmful
        microorganisms, targeting of biofilms, lytic cycle activity, and general
        practicality. A “cocktail” of phages with multiple phages with known
        sequences shows promise in targeting a wider range of strains, while
        minimizing the effects of phage-resistant strains
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          1
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          8
        </sup>
        . Further, by using a phage cocktail, a variety of organisms involved in
        biofilm formation can be targeted whilst not disturbing the human
        microbiome
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          1
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          9
        </sup>
        , ensuring immediate bacterial disruption and proliferation within the
        biofilm.
      </p>
      <p id="27ea162d-0296-803a-971c-dcf54ef5ad21" className="">
        ΦEf11 represents a potential candidate phage for the phage cocktail. It
        is a temperate Siphoviridae phage which has been extensively researched
        and modified for it to be able to express exogenous genes by deleting
        nonessential lysogeny genes and by inserting an inducible promoter
        upstream
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          0
        </sup>
        . φFL1C(Δ36)PnisA is an engineered derivative of ΦEf11, which contains a
        nisin-inducible cassette
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          0
        </sup>
        . It has been specifically engineered so that when integrated into the
        OG1RF strain of <em>E. faecalis </em>and external induction with nisin
        triggers transcription, the expression of the inducible cassettes allows
        both targeted gene delivery and biofilm disruption once the lytic cycle
        begins
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          0
        </sup>
        . In addition, ΦEf11-derived integrase systems have been developed into
        integration plasma vectors by Yang et al., which provide stable
        integration of expression cassettes into specific locations in the
        chromosomal DNA of OGR1F
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          1
        </sup>
        .
      </p>
      <p id="27ea162d-0296-8072-881e-f83d528b93f8" className="">
        In contrast to ΦEf11 and its engineered temperate system derivatives,
        obligate lytic phages such as EFDG1, SFQ1, and vB_Efs8_KEN04 are other
        potential phages to add to the phage cocktail. They all exhibit
        effective lethality to the OG1RF strain of <em>E. faecalis</em>. EFDG1
        is a <em>Myoviridae</em> phage
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        . It exhibits strong lytic activity against a variety of
        <em>E. faecalis</em> strains, including the vancomycin-resistant strain
        V583 and <em>E. faecalis</em> with mature biofilms over two weeks old
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        . SFQ1 is a <em>Siphobiridae</em> phage
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          3
        </sup>
        . It is characterized by its short latent period of ~ 10 minutes and a
        large burst size of ~110 PFU/cell
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          3
        </sup>
        . It has been documented that SFQ1 is able to degrade 24-hour to
        72-hour-old biofilms formed by OGR1F strain within 6 hours
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          3
        </sup>
        . These biofilms are typically difficult to target with conventional
        antibiotics, so SFQ1 is a good candidate for the phage cocktail
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          3
        </sup>
        . SFQ1’s mode of action is typically through its recognition of
        <em>E. facelis</em> specific surface receptors, including their teichoic
        acids, surface polysaccharides, and their poli and ComEA proteins
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          3
        </sup>
        . They also bind to and recognize <em>E. faecalis</em> wall-associated
        carbohydrate moieties
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          3
        </sup>
        . Once SFQ1 injects its DNA, hijacks the host cell’s replication
        machinery and produces its progeny, host cell lysis occurs, which is
        mediated by phage-encoded endolysins which can degrade the
        <em>E. faecalis</em> peptidoglycan
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          3
        </sup>
        . These lytic enzymes are also key to the degradation of the host cell’s
        biofilm
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          3
        </sup>
        . This process directly degrades both the cellular and extracellular
        biofilm components
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          3
        </sup>
        .
      </p>
      <p id="27ea162d-0296-8028-90f3-efab4a965413" className="">
        Finally, vB_Efs8_KEN04 is a <em>Herelleviridiae </em>phage
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          4
        </sup>
        . vB_Efs8_KEN04 is an incredibly versatile phage against
        <em>E. faecalis</em> and was found effective against a variety of
        multidrug-resistant <em>E. faecalis </em>and their biofilms
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          4
        </sup>
        . It is a tolerant phage that is stable from a pH of 3 to 7 and a
        temperature range of -80C to 37C. This resistance to environmental
        stresses makes it a very good candidate for the cocktail
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          4
        </sup>
        .
      </p>
      <p id="27ea162d-0296-80cb-8d9c-e20ecd3bbb44" className="">
        Despite the effectiveness of these phages, <em>E. faecalis</em> still
        has the risk of developing resistance to phages through mutations in its
        phage receptor binding sites, its capsule structure or in its surface
        polysaccharides. These risks are one of the main reasons that emphasize
        the need for a phage cocktail rather than the reliance on one of these
        phages. The combination of phages with complementary host phages and
        varying binding and stability specificities will reduce the likelihood
        of resistant mutants surviving. All of these phages, ΦEf11, EFDG1, SFQ1,
        and vB_Efs8_KEN04, offer potent and complementary bactericidal and
        biofilm-disruptive activity. A combination of these would be highly
        recommended for a theoretical phage cocktail
      </p>
      <p id="277a162d-0296-8075-8f5a-f600e90e3b1b" className="">
        For sake of practicality, a model system in <em>E. coli </em>was used to
        form the solution, as the lab doesn’t have the capability to work with
        biosafety level 2 organisms like <em>E. faecalis</em>. To this end,
        <em>E. coli</em> targeting lytic phages T7, T4, T2, P1 and λ (Lambda)
        were used. As previously mentioned, with GelE expressed in
        <em>E. coli</em>, a model system for a final solution with
        <em>E. faecalis</em> can be achieved. The T7, T4, T2, P1, and λ phages
        are all whitelisted for iGEM use, were accessible to our team, have
        sequenced genomes and known behaviour allowing for consistent
        experimentation. These phages will be tested individually as well as in
        a cocktail to determine which mixture is most effective for combatting
        biofilm formation.
      </p>
      <p id="277a162d-0296-80ad-b591-fb2b538e889e" className="">
        A consistent and safe solution would be more difficult to achieve with
        phages undergoing the lysogenic cycle and modifying the genome of
        microorganisms. For the application of specific targeting of pathogens,
        the phages chosen were ones that undergo the lytic cycle.
      </p>
      <p id="278a162d-0296-807a-9291-dfc2c6d52ea9" className="">
        The previously mentioned GelE which is present in biofilm formation and
        virulence in <em>E. faecalis </em>infections is regulated by quorum
        sensing, and it has been shown that GelE also contributes to phage
        resistance, with plaques being smaller when extracellular GelE is
        present, partially inhibiting phage-induced lysis
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          5
        </sup>
        . This could be a limitation in the effectiveness of phage therapy for
        this application, and is regulated through a system present in
        <em>E. faecalis</em> with LytSR and IrgAB
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          5
        </sup>
        . This system would likely not be present in the genetically engineered
        constitutively GelE expressing <em>E. coli</em> used in this model
        system, and is a limitation that would be valuable to address if further
        testing with <em>E. faecalis </em>is possible.
      </p>
      <p id="277a162d-0296-80c1-bb90-f5ec9713473f" className="">
        MMP-2 and MMP-9 (GelA and GelB) are enzymes secreted in the human
        bladder and serve different purposes, and can be present in urine
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          6
        </sup>
        , which would be in contact and flow through a catheter. When designing
        a GelMA hydrogel for this application in particular, properties were
        carefully tuned while considering potential degradation from these
        enzymes.
      </p>
      <p id="27ea162d-0296-807a-9556-c85cd72dda34" className="">
        In a healthy bladder wall, abundance of MMP-2 and MMP-9 are similar with
        30% less MMP-9 as compared to MMP-2, with an abundance from isolated
        tissue showing 11.665 mg/kg of MMP-2
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          6
        </sup>
        . MMP-2 and MMP-9 can diffuse into hydrophilic networks, which has been
        investigated in PEGDA hydrogels hydrogel at a rate depending on the
        crosslinking and mesh size of the hydrogel, with higher crosslinking
        producing restricted and slower diffusion
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          7
        </sup>
        . Most significantly, MMP-9 and MMP-2 have specific gelatin targets that
        they are able to degrade, with MMP-2 cleaving gelatin type I and
        collagen types IV, V, VII, and X, along with a specific collagen-like
        sequence and MMP-9 cleaving gelatin types I and V, and collagen types IV
        and V
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          8
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          9
        </sup>
        . Conversely, <em>E. faecalis</em> GelE targets gelatin, soluble
        collagens, and insoluble collagens, with less selective targeting
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          3
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          0
        </sup>
        . The selectivity of MMP-9 and MMP-2 has shown promise for another kind
        of selectively degraded hydrogel, where higher levels of MMP-2 are
        present during specific urinary cancer metastasis and trigger drug
        release, where to accommodate for the specificity of the MMP proteins,
        sensitive target peptides were added to the hydrogel to allow for
        targeting and degradations
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          3
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          1
        </sup>
        . A hydrogel with higher crosslinking then should restrict the diffusion
        of MMP-9 and MMP-2 enzymes and reduce the availability of accessible
        cleavage sites for MMP-9 and MMP-2, slowing degradation by these
        enzymes. To this end, we followed a protocol of adding 4 mL of
        methacrylic anhydride to 5 g of gelatin in 50 mL of 1X PBS to generate a
        15% (w/v) GelMA solution, which was then photopolymerized under UV light
        in the presence of Irgacure 2959
      </p>
      <p id="277a162d-0296-806b-a7c9-ce9d5ceffe00" className="">
        Some antibiotics show significant struggle when targeting and degrading
        biofilms, bacteriophage therapy has shown promise in biofilm degradation
        where antibiotics fall short. There are also scenarios where phages can
        struggle with biofilms, specifically where exopolysaccharides and debris
        form “phage sinks” which create a barrier between phages and living
        cells, reducing effectiveness
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          3
        </sup>
        <span />
        <sup style={{ transform: "scale(0.6)", display: "inline-block" }}>
          2
        </sup>
        . Therefore, we hope to use our novel solution combination of hydrogel
        and phage therapy to combat catheter-based urinary tract infections.
      </p>
      <p id="279a162d-0296-8088-b7e1-fab3f6b84965" className=""></p>
    </div>
  </div>
);
export const e = (
  <div className="force-style">
    <style>
      {`
      .force-style * {
        color: #e5e7eb !important;
        font-family: 'Inter', sans-serif !important;
        font-size: 18px !important;
        line-height: 2 !important;
        background: transparent !important;
        overflow-wrap: anywhere; /* allows breaks only where necessary */
        word-break: normal; 
    }
    `}
    </style>
    <div className="page-body">
      <h2 id="215a162d-0296-8014-acc1-cbcac366a93d" className="">
        References
      </h2>
      <ol
        type={"1"}
        id="21aa162d-0296-8056-81c8-c9b122c51f28"
        className="list-decimal list-outside ml-6"
        start={1}
      >
        <li>
          Werneburg, G. T. (2022). Catheter-Associated Urinary Tract Infections:
          Current Challenges and Future Prospects.
          <em>Research and Reports in Urology</em>, <em>14</em>, 109–133.
          <a target="_blank" href="https://doi.org/10.2147/RRU.S273663">
            https://doi.org/10.2147/RRU.S273663
          </a>
        </li>
      </ol>
      <ol
        type={"1"}
        id="27ea162d-0296-8076-9099-d4411e7c9f9e"
        className="list-decimal list-outside ml-6"
        start={2}
      >
        <li>
          Tumber, E. Medshun.
          <a
            target="_blank"
            href="https://medshun.com/article/can-uti-affect-urine-ph"
          >
            Uti Impact On Urine Ph: Understanding The Connection And Effects |
            MedShun
          </a>
          (accessed 2025-09-30).
        </li>
      </ol>
      <ol
        type={"1"}
        id="27ea162d-0296-803a-b1e1-d309ee7010e1"
        className="list-decimal list-outside ml-6"
        start={3}
      >
        <li>
          Gambrill, B., Pertusati, F., Hughes, S. F., Shergill, I., &amp;
          Prokopovich, P. (2024). Materials-based incidence of urinary catheter
          associated urinary tract infections and the causative micro-organisms:
          Systematic review and meta-analysis. <em>BMC Urology</em>, <em>24</em>
          (1), 186.
          <a target="_blank" href="https://doi.org/10.1186/s12894-024-01565-x">
            https://doi.org/10.1186/s12894-024-01565-x
          </a>
        </li>
      </ol>
      <ol
        type={"1"}
        id="27ea162d-0296-8032-99f1-e0212b8b0262"
        className="list-decimal list-outside ml-6"
        start={4}
      >
        <li>
          Ashraf, D., Shaaban, M. I., Hassan, R., &amp; El-Aziz, A. M. A.
          (2024). Polidocanol inhibits Enterococcus faecalis virulence factors
          by targeting fsr quorum sensing system. <em>BMC Microbiology</em>,
          <em>24</em>(1), 411.
          <a target="_blank" href="https://doi.org/10.1186/s12866-024-03548-2">
            https://doi.org/10.1186/s12866-024-03548-2
          </a>
        </li>
      </ol>
      <ol
        type={"1"}
        id="27ea162d-0296-8089-98ef-f09e4950ee20"
        className="list-decimal list-outside ml-6"
        start={5}
      >
        <li>
          Waters, C. M., Antiporta, M. H., Murray, B. E., &amp; Dunny, G. M.
          (2003). Role of the Enterococcus faecalis GelE Protease in
          Determination of Cellular Chain Length, Supernatant Pheromone Levels,
          and Degradation of Fibrin and Misfolded Surface Proteins.
          <em>Journal of Bacteriology</em>, <em>185</em>(12), 3613–3623.
          <a
            target="_blank"
            href="https://doi.org/10.1128/JB.185.12.3613-3623.2003"
          >
            https://doi.org/10.1128/JB.185.12.3613-3623.2003
          </a>
        </li>
      </ol>
      <ol
        type={"1"}
        id="27ea162d-0296-803b-ac4c-fa523b20db9e"
        className="list-decimal list-outside ml-6"
        start={6}
      >
        <li>
          Tien, B. Y. Q., Goh, H. M. S., Chong, K. K. L., Bhaduri-Tagore, S.,
          Holec, S., Dress, R., Ginhoux, F., Ingersoll, M. A., Williams, R. B.
          H., &amp; Kline, K. A. (2017). Enterococcus faecalis Promotes Innate
          Immune Suppression and Polymicrobial Catheter-Associated Urinary Tract
          Infection. <em>Infection and Immunity</em>, <em>85</em>(12),
          e00378-17.
          <a target="_blank" href="https://doi.org/10.1128/IAI.00378-17">
            https://doi.org/10.1128/IAI.00378-17
          </a>
        </li>
      </ol>
      <ol
        type={"1"}
        id="27ea162d-0296-80f2-97e5-f038ba8e5f8a"
        className="list-decimal list-outside ml-6"
        start={7}
      >
        <li>
          Anjum, A.C., Lerner, L.B., Elterman, D., Zorn, K.C., Bhojani, N.,
          Chughtai, B. (2023) Enterococcal Urinary Tract Infections: A Review of
          the Pathogenicity, Epidemiology, and Treatment.
          <em>Antibiotics (Basel)</em>, 12(4), 778.
          <a target="_blank" href="https://10.3390/antibiotics12040778">
            https://10.3390/antibiotics12040778
          </a>
        </li>
      </ol>
      <ol
        type={"1"}
        id="27ea162d-0296-80c4-b977-cc2cdd3a6e13"
        className="list-decimal list-outside ml-6"
        start={8}
      >
        <li>
          Hallinen, K. M., Bodine, S. P., Stone, H. A., Muir, T.M., Wingreen, N.
          S., Gitai, Z. (2025). Bacterial species with different nanocolony
          morphologies have distinct flow-dependent colonization behaviours.
          <em>Proc. Natl. Acad. Sci. U.S.A 122(7), </em>
          <a target="_blank" href="https://doi.org/10.1073/pnas.2419899122">
            https://doi.org/10.1073/pnas.241989912
          </a>
        </li>
      </ol>
      <ol
        type={"1"}
        id="27ea162d-0296-8078-b887-d671146383b3"
        className="list-decimal list-outside ml-6"
        start={9}
      >
        <li>
          Biofilms: The Hypertextbook.
          <a
            target="_blank"
            href="https://www.hypertextbookshop.com/biofilmbook/v005/r001/Contents/02_Lab_Exercises/01_Construction_Projects/02_Student_Version/04_Drip_Flow_Reactor.html"
          >
            https://www.hypertextbookshop.com/biofilmbook/v005/r001/Contents/02_Lab_Exercises/01_Construction_Projects/02_Student_Version/04_Drip_Flow_Reactor.html
          </a>
          (accessed 2025-09-30).
        </li>
      </ol>
      <ol
        type={"1"}
        id="276a162d-0296-802d-bf96-cf75db271329"
        className="list-decimal list-outside ml-6"
        start={10}
      >
        <li>
          Nakayama, J., Cao, Y., Horii, T., Sakuda, S., Akkermans, D.L., De Vos,
          W. D., Nagasawa, H. (2001). Gelatinase biosynthesis-activating
          pheromone: a peptide lactone that mediates a quorum sensing in
          Enterococcus faecalis. Mol Microbio, <em>41</em>(1), 145-154.
          https://doi: 10.1046/j.1365-2958.2001.02486.x.
        </li>
      </ol>
      <ol
        type={"1"}
        id="215a162d-0296-8008-a96d-f7b37eb06891"
        className="list-decimal list-outside ml-6"
        start={11}
      >
        <li>
          Xavier, M. A. S., Kipnis, A., Torres, F. A. G., Astofi-Filho, S.
          (2009). New vectors derives from pUC 18 for clonig and thermal-induced
          expression in&nbsp;
          <em>Escherichia coli. Brazilian Journal of Microbiology, 40</em>(4),
          778-781. https://doi: 10.1590/S1517-83822009000400007
        </li>
      </ol>
      <ol
        type={"1"}
        id="215a162d-0296-8068-9889-e017d1dc8d4b"
        className="list-decimal list-outside ml-6"
        start={12}
      >
        <li>
          Sun, M., Sun, X., Wang, Z., Guo, S., Yu, G., &amp; Yang, H. (2018).
          Synthesis and Properties of Gelatin Methacryloyl (GelMA) Hydrogels and
          Their Recent Applications in Load-Bearing Tissue. <em>Polymers</em>,
          <em>10</em>(11), 1290. https://doi.org/10.3390/polym10111290
        </li>
      </ol>
      <ol
        type={"1"}
        id="216a162d-0296-8082-bc38-ed23e1da74c0"
        className="list-decimal list-outside ml-6"
        start={13}
      >
        <li>
          <em>UniProt</em>. (n.d.). UniProt. Retrieved June 18, 2025, from
          <a
            target="_blank"
            href="https://www.uniprot.org/uniprotkb/Q833V7/entry"
          >
            https://www.uniprot.org/uniprotkb/Q833V7/entry
          </a>
        </li>
      </ol>
      <ol
        type={"1"}
        id="216a162d-0296-8064-bb41-d03664abae7a"
        className="list-decimal list-outside ml-6"
        start={14}
      >
        <li>
          Dai, S., Gao, Y., Duan, L. (2023). Recent advances in hydrogel
          coatings for urinary catheters.
          <em>Journal of Applied Polymer Science, 140</em>(14).
          <a target="_blank" href="https://doi.org/10.1002/app.53701">
            https://doi.org/10.1002/app.53701
          </a>
        </li>
      </ol>
      <ol
        type={"1"}
        id="216a162d-0296-804c-a8eb-c61b2a411e23"
        className="list-decimal list-outside ml-6"
        start={15}
      >
        <li>
          Mary, A.S., Mani, A., Ghosh, S., Rajaram, K.(2024). Phage embedded
          gelatin, alginate and gelatin/alginate-starch based hydrogels for
          topical bactericidal applications against multi-drug resistant
          Pseudomonas aeruginosa. Journal of the
          <em>Indian Chemical Society, 101</em>(10).
          <a target="_blank" href="https://doi.org/10.1016/j.jics.2024.101272">
            https://doi.org/10.1016/j.jics.2024.101272
          </a>
        </li>
      </ol>
      <ol
        type={"1"}
        id="216a162d-0296-80ef-bf53-e0e56443415f"
        className="list-decimal list-outside ml-6"
        start={16}
      >
        <li>
          Goder Orbach, D., Sharabani-Yosef, O., Hadad, O., &amp; Zilberman, M.
          (2024). Gelatin-based polymers can be processed to highly resilient
          biocompatible porous hydrogel scaffolds for soft tissue regeneration
          applications. <em>Gels</em>, <em>10</em>(11), 678.
          https://doi.org/10.3390/gels10110678
        </li>
      </ol>
      <ol
        type={"1"}
        id="216a162d-0296-8092-8c46-d92f70de9bb0"
        className="list-decimal list-outside ml-6"
        start={17}
      >
        <li>
          Ghosh, R. N., Thomas, J., B. R., V., N. G., D., Janardanan, A.,
          Namboothiri, P. K., &amp; Peter, M. (2023). An insight into synthesis,
          properties and applications of gelatin methacryloyl hydrogel for 3D
          bioprinting. <em>Materials Advances</em>, <em>4</em>(22), 5496–5529.
          https://doi.org/10.1039/d3ma00715d
        </li>
      </ol>
      <ol
        type={"1"}
        id="279a162d-0296-8092-b0bf-ed7a6607b3e2"
        className="list-decimal list-outside ml-6"
        start={18}
      >
        <li>
          Aljabali, A.A.A., Aljbaly, M.B.M., Obeid, M.A., Shahcheraghi, S.H.,
          Tambuwala, M.M. (2024). The Next Generation of Drug Delivery:
          Harnessing the Power of Bacteriophages. In: Tumban, E. (eds)
          Bacteriophages. Methods in Molecular Biology, vol 2738. Humana, New
          York, NY.
          <a
            target="_blank"
            href="https://doi.org/10.1007/978-1-0716-3549-0_18"
          >
            https://doi.org/10.1007/978-1-0716-3549-0_18
          </a>
        </li>
      </ol>
      <ol
        type={"1"}
        id="279a162d-0296-805b-86c4-ffa8aa85eaeb"
        className="list-decimal list-outside ml-6"
        start={19}
      >
        <li>
          Ballen, V., Cepas, V., Ratia, C., Gabasa, Y., Soto, S. M. (2022).
          Clinical <em>Escherichia coli</em>: From Biofilm Formation to New
          Antibiofilm Strategies. (2022). Microorganisms, 10(6), 1103.
          <a
            target="_blank"
            href="https://doi.org/10.3390/microorganisms10061103"
          >
            https://doi.org/10.3390/microorganisms10061103
          </a>
          <strong> </strong>
        </li>
      </ol>
      <ol
        type={"1"}
        id="266a162d-0296-806b-809c-d28aaed145cc"
        className="list-decimal list-outside ml-6"
        start={20}
      >
        <li>
          Tinoco, J. M., Buttaro, B., Zhang, H., Liss, N., Sassone, L., &amp;
          Stevens, R. (2016). Effect of a genetically engineered bacteriophage
          on Enterococcus faecalis biofilms. <em>Archives of Oral Biology</em>,
          <em>71</em>, 80–86.
          <a
            target="_blank"
            href="https://doi.org/10.1016/j.archoralbio.2016.07.001"
          >
            https://doi.org/10.1016/j.archoralbio.2016.07.001
          </a>
        </li>
      </ol>
      <ol
        type={"1"}
        id="27fa162d-0296-80a9-9377-fdd132886558"
        className="list-decimal list-outside ml-6"
        start={21}
      >
        <li>
          Yang, H.-Y., Kim, Y.-W., &amp; Chang, H.-I. (2002). Construction of an
          Integration-Proficient Vector Based on the Site-Specific Recombination
          Mechanism of Enterococcal Temperate Phage φFC1.
          <em>Journal of Bacteriology</em>, <em>184</em>(7), 1859–1864.
          <a
            target="_blank"
            href="https://doi.org/10.1128/jb.184.7.1859-1864.2002"
          >
            https://doi.org/10.1128/jb.184.7.1859-1864.2002
          </a>
        </li>
      </ol>
      <ol
        type={"1"}
        id="27fa162d-0296-803d-af9f-c917fe322795"
        className="list-decimal list-outside ml-6"
        start={22}
      >
        <li>
          Khalifa, L., Brosh, Y., Gelman, D., Coppenhagen-Glazer, S., Beyth, S.,
          Poradosu-Cohen, R., Que, Y.-A., Beyth, N., &amp; Hazan, R. (2015).
          Targeting Enterococcus faecalis Biofilms with Phage Therapy.
          <em>Applied and Environmental Microbiology</em>, <em>81</em>(8),
          2696–2705.
          <a target="_blank" href="https://doi.org/10.1128/aem.00096-15">
            https://doi.org/10.1128/aem.00096-15
          </a>
        </li>
      </ol>
      <ol
        type={"1"}
        id="27fa162d-0296-80d0-8547-d664d2d646db"
        className="list-decimal list-outside ml-6"
        start={23}
      >
        <li>
          Song, F., Sawada, J., John, Xie, H., Wang, X., &amp; Guo, W. (2023).
          Characterization of an Enterococcus faecalis bacteriophage SFQ1 as a
          potential therapeutic agent. <em>Frontiers in Microbiology</em>,
          <em>14</em>.
          <a target="_blank" href="https://doi.org/10.3389/fmicb.2023.1210319">
            https://doi.org/10.3389/fmicb.2023.1210319
          </a>
        </li>
      </ol>
      <ol
        type={"1"}
        id="27fa162d-0296-8062-abaf-e967d5bed963"
        className="list-decimal list-outside ml-6"
        start={24}
      >
        <li>
          Soro, O., Collins Kigen, Nyerere, A., Gachoya, M., Georges, M., Odoyo,
          E., &amp; Musila, L. (2024). Characterization and Anti-Biofilm
          Activity of Lytic Enterococcus Phage vB_Efs8_KEN04 against Clinical
          Isolates of Multidrug-Resistant Enterococcus faecalis in Kenya.
          <em>Viruses</em>, <em>16</em>(8), 1275–1275.
          <a target="_blank" href="https://doi.org/10.3390/v16081275">
            https://doi.org/10.3390/v16081275
          </a>
        </li>
      </ol>
      <ol
        type={"1"}
        id="221a162d-0296-804c-ba52-c52f2bbf09bd"
        className="list-decimal list-outside ml-6"
        start={25}
      >
        <li>
          Sheriff, E. K., Salvato, F., Andersen, S.E., Chatterjee, A.,
          Kleiner,M. (2024). Enterococcal quorum-controlled protease alters
          phage infection.
          <a target="_blank" href="https://doi.org/10.1101/2024.05.10.593607">
            https://doi.org/10.1101/2024.05.10.593607
          </a>
        </li>
      </ol>
      <ol
        type={"1"}
        id="277a162d-0296-8093-8443-ebf45ba598e6"
        className="list-decimal list-outside ml-6"
        start={26}
      >
        <li>
          Kudelski, J., Tokarzewicz, A., Gudowska-Sawczuk, M., Mroczko, B.,
          Chłosta, P., Bruczko-Goralewska, M., Mitura, P., &amp; Młynarczyk, G.
          (2023). The Significance of Matrix Metalloproteinase 9 (MMP-9) and
          Metalloproteinase 2 (MMP-2) in Urinary Bladder Cancer.&nbsp;
          <em>Biomedicines</em>,&nbsp;<em>11</em>(3), 956.
          https://doi.org/10.3390/biomedicines11030956
        </li>
      </ol>
      <ol
        type={"1"}
        id="27ea162d-0296-80e2-9882-d63a47f888d8"
        className="list-decimal list-outside ml-6"
        start={27}
      >
        <li>
          Ross, A. E., Tang, M. Y., &amp; Gemeinhart, R. A. (2012). Effects of
          molecular weight and loading on matrix metalloproteinase-2 mediated
          release from poly(ethylene glycol) diacrylate hydrogels.&nbsp;
          <em>The AAPS journal</em>,&nbsp;<em>14</em>(3), 482–490.
          https://doi.org/10.1208/s12248-012-9356-3
        </li>
      </ol>
      <ol
        type={"1"}
        id="27ea162d-0296-80c2-aecc-cbd4602b770f"
        className="list-decimal list-outside ml-6"
        start={28}
      >
        <li>
          UniProt Consortium. (2025). Matrix metalloproteinase-2 (MMP2_HUMAN)
          [UniProtKB entry P08253]. In UniProt.
          <a target="_blank" href="https://www.uniprot.org/uniprotkb/P08253">
            https://www.uniprot.org/uniprotkb/P08253
          </a>
        </li>
      </ol>
      <ol
        type={"1"}
        id="27ea162d-0296-80ee-9868-f069727c9866"
        className="list-decimal list-outside ml-6"
        start={29}
      >
        <li>
          UniProt Consortium. (2025). Matrix metalloproteinase-9 (MMP9_HUMAN)
          [UniProtKB entry P14780]. In UniProt.
          <a target="_blank" href="https://www.uniprot.org/uniprotkb/P14780">
            https://www.uniprot.org/uniprotkb/P14780
          </a>
        </li>
      </ol>
      <ol
        type={"1"}
        id="27fa162d-0296-80d3-8994-cff9b48d866e"
        className="list-decimal list-outside ml-6"
        start={30}
      >
        <li>
          UniProt Consortium. (2025).
          <em>
            Gelatinase (GelE) [Enterococcus faecalis (strain ATCC 700802 /
            V583)]
          </em>
          . UniProtKB - Q833V7. Retrieved from
          <a target="_blank" href="https://www.uniprot.org/uniprotkb/Q833V7">
            https://www.uniprot.org/uniprotkb/Q833V7
          </a>
        </li>
      </ol>
      <ol
        type={"1"}
        id="27fa162d-0296-80f5-8964-fc05cada4284"
        className="list-decimal list-outside ml-6"
        start={31}
      >
        <li>
          Zhang, Y., &amp; Gemeinhart, R. A. (2012). Improving matrix
          metalloproteinase-2 specific response of a hydrogel system using
          electrophoresis.&nbsp;<em>International journal of pharmaceutics</em>
          ,&nbsp;<em>429</em>(1-2), 31–37.
          <a
            target="_blank"
            href="https://doi.org/10.1016/j.ijpharm.2012.03.012"
          >
            https://doi.org/10.1016/j.ijpharm.2012.03.012
          </a>
        </li>
      </ol>
      <ol
        type={"1"}
        id="27fa162d-0296-8002-bab9-f70095afaac1"
        className="list-decimal list-outside ml-6"
        start={32}
      >
        <li>
          Hansen, M. F., Svenningsen, S. L., Røder, H. L., Middelboe, M., &amp;
          Burmølle, M. (2019). Big impact of the tiny: Bacteriophage–bacteria
          interactions in biofilms. Trends in Microbiology, 27(9), 739–752.
          <a target="_blank" href="https://doi.org/10.1016/j.tim.2019.04.006">
            https://doi.org/10.1016/j.tim.2019.04.006
          </a>
        </li>
      </ol>
      <p id="27ea162d-0296-80bb-8e3b-e5e2002a4b86" className=""></p>
      <p id="27fa162d-0296-802b-b190-fbb89d8aabe6" className=""></p>
    </div>
  </div>
);
