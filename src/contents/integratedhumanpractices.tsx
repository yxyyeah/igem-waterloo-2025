import { useEffect } from "react";
import { lenisRef } from "../utils/lenisInstance";
import { useBackgroundColor } from "../context/BackgroundColorContext";
import { ScrollableSection } from "../components/ScrollableSection";
import PageTitle from "../components/PageTitle";
import WaterDrop from "../assets/waterdrop.svg?react";

const bradley = (
  <>
    <div>
      <h2 id="282a162d-0296-8135-ae27-da3d72f55fc7">Who they are</h2>
      <p id="282a162d-0296-8120-83f9-c882539589c3">
        <strong>
          Dr. Bradley Langford, PharmD, Antimicrobial Stewardship Pharmacist
        </strong>
      </p>
      <p id="282a162d-0296-8137-975a-df988aafc46a">
        Dr. Langford is a pharmacist and expert in antimicrobial stewardship
        with a focus on optimizing antibiotic prescribing practices and reducing
        resistance. He has worked extensively with hospitals and public health
        organizations in Ontario to improve antimicrobial use through
        data-driven policy, stewardship initiatives, and clinician education.
        His research and clinical focus include urinary tract infections (UTIs),
        antimicrobial resistance trends, and strategies for knowledge
        translation in healthcare systems.
      </p>
      <hr id="282a162d-0296-819d-af62-e14b66bb5dc5" />
      <h2 id="282a162d-0296-812d-85a0-c3f1cd91d9a4" className="">
        Why we chose them
      </h2>
      <p id="282a162d-0296-81f9-94a1-faf57b2714a7" className="">
        We sought Dr. Langford’s expertise because of his deep knowledge of
        antibiotic stewardship and resistance patterns in Ontario hospitals,
        which are directly relevant to our project on catheter-associated
        urinary tract infections (CAUTIs). His perspective helps contextualize
        how alternative non-antibiotic interventions, like our hydrogel–phage
        system, could fit into the broader stewardship landscape. This was
        particularly important for evaluating the real-world feasibility of our
        design and understanding clinical adoption barriers.
      </p>
      <hr id="282a162d-0296-813c-a39b-c25cc244c734" />
      <h2 id="282a162d-0296-81e0-ba05-d0556692cc63">
        What we learned from them
      </h2>
      <ul id="282a162d-0296-819b-a219-f00f81217a31" className="bulleted-list">
        <li style={{ listStyleType: "disc" }}>
          Prevalence data: Dr. Langford emphasized that <em>E. coli</em> is by
          far the most common UTI pathogen, while <em>Enterococcus faecalis</em>{" "}
          accounts for a smaller percentage of isolates in Ontario hospitals.
        </li>
      </ul>
      <ul id="282a162d-0296-8110-9068-ecac1b9a9b16" className="bulleted-list">
        <li style={{ listStyleType: "disc" }}>
          Antibiotic use: For <em>E. faecalis</em>, ampicillin or amoxicillin
          remain highly effective. Nitrofurantoin is another option, but its
          role in catheterized patients is debated.
        </li>
      </ul>
      <ul id="282a162d-0296-81e5-bd11-db4fe6d6111e" className="bulleted-list">
        <li style={{ listStyleType: "disc" }}>
          Resistance concerns: <em>E. faecalis</em> is not a major resistance
          threat, but its relative <em>E. faecium</em> poses a problem due to
          vancomycin resistance (VRE). He highlighted that resistance concerns
          in Ontario are more focused on <em>E. faecium</em> and Gram-negative
          organisms.
        </li>
      </ul>
      <ul id="282a162d-0296-81c0-b693-e7f01877dacc" className="bulleted-list">
        <li style={{ listStyleType: "disc" }}>
          Prescribing barriers: Clinicians often treat bacteriuria unnecessarily
          because bacteria in urine is common in catheterized patients even
          without infection. He stressed the importance of diagnosing based on
          symptoms, not just lab results.
        </li>
      </ul>
      <ul id="282a162d-0296-81ee-93de-f1a8f6833663" className="bulleted-list">
        <li style={{ listStyleType: "disc" }}>
          Adoption challenges: Cost is a key barrier, new therapies are often
          far more expensive than existing antibiotics. Education alone is
          insufficient; successful adoption requires workflow integration (e.g.,
          embedding practices in electronic order sets) and feedback systems
          (e.g., audit-feedback on prescribing habits).
        </li>
      </ul>
    </div>
  </>
);

const bill = (
  <>
    <div id="282a162d-0296-8062-8210-c53d7bb1e8b3" className="page sans">
      <header>
        <h1 className="page-title">Dr Bill Gibson</h1>
        <p className="page-description"></p>
      </header>
      <div className="page-body">
        <h2 id="282a162d-0296-8154-a6a6-d7ab3b9ed8de" className="">
          Who they are
        </h2>
        <p id="282a162d-0296-8108-8ce3-e6e0e35cf948" className="">
          <strong>
            Dr. Bill (William) Gibson, Associate Professor, Faculty of Medicine
            &amp; Dentistry at the University of Alberta
          </strong>
        </p>
        <p id="282a162d-0296-8112-882b-e7425049a3aa" className="">
          Dr. Gibson is a geriatrician and internationally recognized expert in
          urinary incontinence, frailty, and complex comorbidities in older
          adults. He completed his medical degree at the University of Sheffield
          (UK) in 2001, followed by specialist training in Internal Medicine and
          Geriatrics in South Yorkshire, earning his FRCPL in 2020. He holds a
          PhD in Medicine from the University of Alberta, where he now serves as
          an Associate Professor in the Division of Geriatric Medicine.
        </p>
        <p id="282a162d-0296-8148-b22b-cee3c3334a9b" className="">
          His research explores the links between urinary incontinence, falls,
          cognition, and quality of life in older populations, as well as
          therapeutic strategies for managing incontinence in patients with
          dementia. He has authored numerous publications in leading journals
          and serves on multiple national and international committees,
          including Chair of the International Continence Society Ethics
          Committee and Vice-Chair of the Canadian Geriatrics Society CPD
          Committee.
        </p>
        <hr id="282a162d-0296-81c1-aca8-fb39bf634842" />
        <h2 id="282a162d-0296-81a1-9ba0-dc37e6bed370" className="">
          Why we chose them
        </h2>
        <p id="282a162d-0296-81ed-8660-d331299492eb" className="">
          We chose Dr. Gibson for his expertise in urinary incontinence and
          bladder dysfunction in older adults, a population highly affected by
          catheter associated urinary tract infections (CAUTIs). His knowledge
          helped our team contextualize the clinical significance of
          incontinence and catheter use in geriatric patients, who are often
          frail, cognitively impaired, and at high risk of complications from
          both infection and antibiotic exposure. Dr. Gibson’s perspective was
          invaluable for understanding how a non-antibiotic intervention, such
          as our hydrogel–phage coating system, could address unmet needs in
          this population. He helped us explore how reducing bacterial
          colonization on catheters might improve patient quality of life,
          reduce fall risk linked to urgency and nocturia, and align with
          current geriatric best practices focused on minimizing pharmacologic
          burden and preserving function.
        </p>
        <hr id="282a162d-0296-819f-8933-d800af0aa8b7" />
        <h2 id="282a162d-0296-81bb-af4a-cf8b48db5fb0" className="">
          What we learned from them
        </h2>
        <ul id="282a162d-0296-8137-9a8f-d60e83849394" className="bulleted-list">
          <li style={{ listStyleType: "disc" }}>
            Incontinence as a multifactorial issue: Dr. Gibson emphasized that
            urinary symptoms in older adults often stem from interactions
            between mobility, cognition, and bladder physiology. This means
            interventions should be multidimensional, targeting not just
            infection but also comfort, dignity, and safety.
          </li>
        </ul>
        <ul id="282a162d-0296-8131-b744-fd90934b4ce0" className="bulleted-list">
          <li style={{ listStyleType: "disc" }}>
            Catheterization risks: He highlighted that indwelling catheters,
            while sometimes necessary, significantly increase the risk of
            infection and can worsen outcomes like delirium and functional
            decline. Preventive strategies like biofilm-resistant coatings could
            meaningfully reduce these risks.
          </li>
        </ul>
        <ul id="282a162d-0296-81d8-8907-c672275f8318" className="bulleted-list">
          <li style={{ listStyleType: "disc" }}>
            Integration into care: For successful adoption, he advised that new
            technologies must be clinically practical, easy to implement in
            hospital and long-term care settings, and compatible with existing
            workflows.
          </li>
        </ul>
      </div>
    </div>
  </>
);

const rohit = (
  <>
    <div>
      <h2 id="282a162d-0296-8179-bc69-c6cdf9b8d7f7">Who they are</h2>
      <p id="282a162d-0296-811a-b405-d8d6de16ff88">
        <strong>Dr. Rohit Malyala, MD, Urologist</strong>
      </p>
      <p id="282a162d-0296-81c3-8839-e3630c136349">
        Dr. Malyala is a urologist based in British Columbia, specializing in
        kidney transplant and endourology. He completed his undergraduate
        studies in Health Sciences at McMaster University, where he began
        working with nephrologists on kidney research. He continued his medical
        training at UBC, gaining surgical experience in kidney transplantation
        and other urological procedures. His expertise lies in both clinical and
        research aspects of urology, making him a key advisor for projects
        related to kidney health and surgical innovations.
      </p>

      <hr id="282a162d-0296-8183-b43f-dc10cfe1f9c2" />
      <h2 id="282a162d-0296-8173-a4ce-cd089976c6df">Why we chose them</h2>
      <p id="282a162d-0296-81ed-b1c5-cf254518c695">
        We sought Dr. Malyala’s expertise because of his firsthand experience
        treating patients with CAUTIs and managing catheter care. His insights
        into pathogen prevalence, catheter exchange practices, and the
        limitations of antibiotics help ensure our hydrogel-phage system aligns
        with real clinical needs, particularly regarding catheter function,
        patient safety, and adoption in hospital settings.
      </p>
      <hr id="282a162d-0296-8153-ac4d-c8fab03d83f8" />
      <h2 id="282a162d-0296-8105-998e-d008f94f1922">
        What we learned from them
      </h2>
      <ul id="282a162d-0296-81d1-b806-f01869c2514f" className="bulleted-list">
        <li style={{ listStyleType: "disc" }}>
          CAUTI prevalence: CAUTIs are very common, especially in elderly and
          vulnerable populations. <em>E. faecalis</em> is one of several
          organisms clinicians try to cover empirically, though <em>E. coli</em>{" "}
          remains more common.
        </li>
      </ul>
      <ul id="282a162d-0296-8142-9981-cdabf31e5bc4" className="bulleted-list">
        <li style={{ listStyleType: "disc" }}>
          Treatment practices: Primary strategies for managing CAUTIs include
          catheter removal or exchange and antibiotics. Catheter exchanges
          typically occur every six weeks.
        </li>
      </ul>
      <ul id="282a162d-0296-81e2-9473-ccd980dccd23" className="bulleted-list">
        <li style={{ listStyleType: "disc" }}>
          Limitations of antibiotics: Antibiotics may be ineffective in patients
          with prolonged hospital exposure due to resistant organisms.
          Prevention, through catheter management, is preferred whenever
          possible currently.
        </li>
      </ul>
      <ul id="282a162d-0296-8175-a4bb-e2cfe48f5c0d" className="bulleted-list">
        <li style={{ listStyleType: "disc" }}>
          Adoption considerations for new therapies: Any alternative
          intervention (e.g., hydrogel-phage system) must not interfere with
          catheter function (must slide in/out, not clog). Cost and demonstrated
          benefit over existing catheters are crucial for clinical adoption.
        </li>
      </ul>
    </div>
  </>
);

const greg = (
  <>
    <div className="page-body">
      <h2 id="282a162d-0296-80da-b12d-f7faa6e2db12" className="">
        <strong>Who they are</strong>
      </h2>
      <p id="282a162d-0296-80d8-95ae-f8da178779c5" className="">
        <strong>
          Dr. Greg German, MD, PhD, FRCPC, DTM&amp;H (UK), Associate Professor,
          University of Toronto, Medical Microbiologist at St. Joseph’s
          Hospital, Unity Health Toronto
        </strong>
      </p>
      <p id="282a162d-0296-802c-a6d9-d4e41e2a13e4" className="">
        Dr. German is an Associate Professor in the Department of Laboratory
        Medicine &amp; Pathobiology and a Medical Microbiologist specializing in
        the diagnosis and treatment of infectious diseases. He is
        internationally recognized for his work in chronic urinary tract
        infections and phage therapy, serving as Co-founder of Phage Canada and
        Chair of the Global Clinical Phage Rounds.
      </p>
      <h2 id="282a162d-0296-80ef-ac25-f60f0b1cf1b6" className="">
        <strong>Why we chose them</strong>
      </h2>
      <p id="282a162d-0296-80a0-9bda-e3371265658d" className="">
        <br />
        We spoke with Dr. German because he works directly with patients who
        have urinary catheters, and regularly manages infections caused by
        resistant pathogens such as <em>Enterococcus faecalis</em>. His combined
        expertise in clinical microbiology and phage therapy made him an ideal
        stakeholder to provide insight into both the clinical burden of CAUTIs
        and the potential application of a phage-hydrogel approach.
        <br />
      </p>
      <h2 id="282a162d-0296-8005-bb34-dc4e5e24d7dc" className="">
        <strong>What we learned from them</strong>
      </h2>
      <ul id="282a162d-0296-808d-89b2-ff38b2d0270c" className="bulleted-list">
        <li style={{ listStyleType: "disc" }}>
          While <em>E. coli</em> causes most UTIs, Dr. German emphasized that
          Enterococcus becomes much more prominent in catheter-associated
          infections, accounting for roughly a third of cases.
          <blockquote id="282a162d-0296-8082-8025-ce542b65ac76" className="">
            “E. coli is 80% of all urinary tract infections regardless if it's
            in the community . . . But if you think about truly from a catheter
            standpoint, you're now looking at like one third of it being E.
            coli, one third of it being Enterococcus, one fifth to one sixth
            being Pseudomonas . . . but E. coli and Enterococcus still encompass
            50% or more of urinary tract infections.”
          </blockquote>
          <p id="282a162d-0296-80cc-8d78-ee13dff11411" className="">
            This validated our team’s focus on targeting <em>E. faecalis</em> in
            catheter-associated contexts, where it is a major contributor to
            infection.
          </p>
        </li>
      </ul>
      <ul id="282a162d-0296-8072-a333-dc98e141aa2b" className="bulleted-list">
        <li style={{ listStyleType: "disc" }}>
          Current treatments rely heavily on antibiotics (e.g., Amoxiclav,
          fosfomycin/Macrobid, and IV therapies for resistant{" "}
          <em>Pseudomonas</em> and <em>Enterococcus</em>), but rising
          resistance, including VRE and carbapenemase-producers, which limits
          long-term effectiveness.
        </li>
      </ul>
      <ul id="282a162d-0296-80d1-a33a-edd5111fc0df" className="bulleted-list">
        <li style={{ listStyleType: "disc" }}>
          Phage therapy represents a promising alternative to address
          biofilm-associated catheter infections, offering targeted activity
          where antibiotics struggle.
        </li>
      </ul>
    </div>
  </>
);

const conference = (
  <>
    <div className="page-body">
      <p id="282a162d-0296-8124-8e25-f6cafd86c788" className="">
        SynBio Speaks was a conference hosted by our iGEM Team, targeted at
        university students aiming to spread knowledge on synthetic biology and
        how it is involved in innovations today. The goal of the conference was
        to raise awareness on synthetic biology and show that synthetic biology
        is involved in many world applications.{" "}
      </p>
      <p id="283a162d-0296-8056-8d0d-df7f4414faab" className=""></p>
      <p id="283a162d-0296-8008-ad73-e2c107c46675" className="">
        The event featured expert speakers, interactive activities, and
        networking opportunities to engage students in syn bio. The event
        showcased our project for the year, as well as highlighted out
        multidisciplinary team structure (lab design, math and modelling, and
        human practices).{" "}
      </p>
      <p id="283a162d-0296-80eb-a24a-f8017006dace" className=""></p>
      <p id="283a162d-0296-80a0-b43c-c93a10974676" className="">
        The speakers:
      </p>
      <ul id="283a162d-0296-8099-bfa7-fba3c33ba42f" className="bulleted-list">
        <li style={{ listStyleType: "disc" }}>
          <strong>Dr. Severino Jefferson Ribeiro Da Silva</strong> from the
          University of Toronto discussed the development and use of cell-free
          bioreagents and portable molecular diagnostics to improve access to
          therapeutics globally.{" "}
        </li>
      </ul>
      <ul id="283a162d-0296-8076-9241-c5add242f0d4" className="bulleted-list">
        <li style={{ listStyleType: "disc" }}>
          <strong>Dr. Trevor Charles</strong> from the University of Waterloo
          highlighted research in bacterial genetics, bioplastics, beneficial
          bacteria for agriculture.{" "}
        </li>
      </ul>
      <ul id="283a162d-0296-8025-a89e-fef521a17edf" className="bulleted-list">
        <li style={{ listStyleType: "disc" }}>
          <strong>Dr. Brian Ingalls</strong> from the University of Waterloo
          spoke on the role of mathematical modeling in synthetic and systems
          biology.{" "}
        </li>
      </ul>
      <p id="283a162d-0296-80a1-a518-d938e1877bfe" className=""></p>
      <p id="283a162d-0296-8083-be1c-dc399d9f87be" className="">
        Interactive activities included a fun Kahoot event testing the
        attendees’ knowledge on syn-bio, as well as a final collaborative
        activity that tied together research and solutions. Networking and
        snacks during the mid-event break helped attendees form connections
        among themselves, reinforcing the inclusive and multidisciplinary focus
        of Waterloo iGEM's outreach efforts.{" "}
      </p>
      <p id="283a162d-0296-808b-ac18-e0fd76c145f5" className=""></p>
      <div className="flex flex-row justify-center gap-2">
        <figure
          id="282a162d-0296-8101-88d0-d657c6653fcb"
          className="image max-w-[50%]"
        >
          <img
            src="https://static.igem.wiki/teams/5572/public/wikiassets/integratedhp/conference1.webp"
            className="w-full h-auto"
          />
        </figure>
        <figure
          id="282a162d-0296-81ce-b2fe-de72259e9930"
          className="image max-w-[50%]"
        >
          <img
            src="https://static.igem.wiki/teams/5572/public/wikiassets/integratedhp/conference2.webp"
            className="w-full h-auto"
          />
        </figure>
        <figure
          id="282a162d-0296-81d3-b75a-c2060559bbc6"
          className="image max-w-[50%]"
        >
          <img
            src="https://static.igem.wiki/teams/5572/public/wikiassets/integratedhp/conference3.webp"
            className="w-full h-auto"
          />
        </figure>
      </div>
    </div>
  </>
);

const wcmr = (
  <>
    <div className="page-body">
      <p id="282a162d-0296-80b1-86c1-f703ffe138f6" className="">
        The WCMR (Waterloo Centre For Microbial Research) research symposium was
        an event hosted by professors from various academic backgrounds,
        including our advisors, Dr. Trevor Charles, Dr. Brian Ingalls, Dr.
        Valerie Ward, and Dr. Marc Aucoin.
      </p>
      <p id="283a162d-0296-80db-b583-f5608582c05e" className="">
        Hosted on June 26th, the event brought professors, graduate, and
        undergraduate students together to share their microbial research.
      </p>
      <p id="283a162d-0296-80b8-a0e0-f6fbb3e4839c" className="">
        The first half of the event featured talks from several professors at
        our institution, including Dr. Ingalls and Dr. Charles.
      </p>
      <p id="283a162d-0296-8098-9e78-cb15c1e6936f" className="">
        The second half of the event was a poster symposium, where various
        masters and PHD students presented their current work. Additionally, the
        two undergraduate clubs sponsored by WCMR, WATSAM and Waterloo iGEM,
        showcased posters of their work.
      </p>
      <div className="flex flex-row justify-center gap-4">
        <figure id="282a162d-0296-8088-8bf3-c1966ef92188" className="image">
          <img
            style={{ width: "709.9609375px" }}
            src="https://static.igem.wiki/teams/5572/public/wikiassets/integratedhp/wcmr1.webp"
            alt="WCMR Image 1"
          />
        </figure>
      </div>
      <div className="flex flex-row justify-center gap-4">
        <figure id="283a162d-0296-8039-9a57-c04df2094aa2" className="image">
          <img
            style={{ width: "709.9874877929688px" }}
            src="https://static.igem.wiki/teams/5572/public/wikiassets/integratedhp/wcmr2.webp"
            alt="WCMR Image 2"
          />
        </figure>
      </div>
    </div>
  </>
);

const sections = [
  {
    id: "bradley",
    title: "Dr. Bradley Langford",
    icon: <WaterDrop className="w-6 h-6" />,
    content: bradley,
  },
  {
    id: "bill",
    title: "Dr. Bill Gibson",
    icon: <WaterDrop className="w-6 h-6" />,
    content: bill,
  },
  {
    id: "rohit",
    title: "Dr. Rohit Malyala",
    icon: <WaterDrop className="w-6 h-6" />,
    content: rohit,
  },
  {
    id: "greg",
    title: "Dr. Greg German",
    icon: <WaterDrop className="w-6 h-6" />,
    content: greg,
  },
  {
    id: "conference",
    title: "SynBio Speaks Conference",
    icon: <WaterDrop className="w-6 h-6" />,
    content: conference,
  },
  {
    id: "wcmr",
    title: "WCMR",
    icon: <WaterDrop className="w-6 h-6" />,
    content: wcmr,
  },
];

export function IntegratedHumanPractices() {
  const { setColor } = useBackgroundColor();
  useEffect(() => {
    setColor("#f0fdf4");
  }, [setColor]);
  lenisRef.current?.lenis?.scrollTo(0, { immediate: true });

  return (
    <div className="text-gray-800">
      <PageTitle title="Integrated Human Practices" />
      <ScrollableSection sections={sections} />
    </div>
  );
}
