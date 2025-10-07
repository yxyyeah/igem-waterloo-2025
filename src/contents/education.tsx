import { useEffect } from "react";
import { useBackgroundColor } from "../context/BackgroundColorContext";
import { lenisRef } from "../utils/lenisInstance";
import PageTitle from "../components/PageTitle";
import WaterDrop from "../assets/waterdrop.svg?react";
import { ScrollableSection } from "../components/ScrollableSection";

const sections = [
  {
    id: "assemb",
    title: "GCM Ottawa",
    icon: <WaterDrop className="w-6 h-6" />,
    content: (
      <div>
        <p>
          The GCM (Great Canadian iGEM Meet-Up) 2025 was a conference hosted by
          University of Ottawa's iGEM team. The 2-day conference consisted of
          talks given by Dr. Marissa Lithopoulos, Dr. Jerome Waldispuhl, as well
          as Dr. Braden Tierney on various aspects within synthetic biology and
          the field of science. Important topics were discussed during these
          talks, including science communication and computational biology.
        </p>

        <p>
          The attendees of the conference was a range of different iGEM teams
          from across Canada. Representatives from our team that attended:
        </p>

        <ul className="list-disc pl-6 my-4">
          <li>PI, Dr. Brian Ingalls</li>
          <li>Team Admin, Mahnoor</li>
          <li>Human Practices Team Lead Trisha</li>
          <li>Math & Modelling Team Lead Shilpa</li>
          <li>Lab & Design subteam member Lauren</li>
        </ul>

        <p>
          They presented our project in a pitch competition to a panel of judges
          that gave us incredible feedback on our project. Specifically, the
          judges recommended us to focus more on Human Practices when we pitch
          our project at the Jamboree, to focus more on why we are targeting{" "}
          <em>E. faecalis</em>, and to be more engaging when we present. The
          feedback we received was incredibly important and useful for us to
          improve not only our pitching skills, but also our presentation for
          the Jamboree, and attending the event was an amazing networking
          experience for the team.
        </p>
        <br></br>
        <img
          src="https://static.igem.wiki/teams/5572/public/wikiassets/education/gcm1-jpeg.webp"
          style={{
            width: "60%",
            height: "auto",
            marginLeft: "auto",
            marginRight: "auto",
            display: "block",
            borderRadius: "10px",
          }}
        />
        <br></br>
        <img
          src="https://static.igem.wiki/teams/5572/public/wikiassets/education/gcm2-jpeg.webp"
          style={{
            width: "60%",
            height: "auto",
            marginLeft: "auto",
            marginRight: "auto",
            display: "block",
            borderRadius: "10px",
          }}
        />
        <br></br>
        <img
          src="https://static.igem.wiki/teams/5572/public/wikiassets/education/gcm3-jpeg.webp"
          style={{
            width: "60%",
            height: "auto",
            marginLeft: "auto",
            marginRight: "auto",
            display: "block",
            borderRadius: "10px",
          }}
        />
      </div>
    ),
  },
  {
    id: "youth-tech-labs",
    title: "Youth Tech Labs",
    icon: <WaterDrop className="w-6 h-6" />,
    content: (
      <div>
        <p>
          Youth Tech Labs is a student-led program mainly for highschool
          students, and is an innovation hub for students to that develop
          creative solutions and projects using AI. We had the opportunity to
          attend Demo Day, a conference held by Youth Tech Labs which featured a
          showcase of AI projects developed by high school students part of the
          program.
        </p>
        <p>
          The event highlighted creative applications of AI for social good,
          with interactive demos. Waterloo iGEM was given a personal booth for
          students to come up and ask questions about iGEM, our project, our
          team, and synthetic biology as a whole. The event was incredible as
          the team was able to speak and connect with students across
          Kitchener/Waterloo, spreading knowledge on what iGEM is and our
          mission. We connected with several companies and teams across Waterloo
          including the Kitchener Youth Council and the Lets Talk Multicultural
          Center.
        </p>
        <span>
          <img
            src="https://static.igem.wiki/teams/5572/public/wikiassets/education/youth-1.webp"
            style={{
              width: "60%",
              height: "auto",
              marginLeft: "auto",
              marginRight: "auto",
              display: "block",
              borderRadius: "10px",
            }}
          />
          <br></br>
          <img
            src="https://static.igem.wiki/teams/5572/public/wikiassets/education/youth-2.webp"
            style={{
              width: "60%",
              height: "auto",
              marginLeft: "auto",
              marginRight: "auto",
              display: "block",
              borderRadius: "10px",
            }}
          />
          <br></br>
          <img
            src="https://static.igem.wiki/teams/5572/public/wikiassets/education/youth-3.webp"
            style={{
              width: "60%",
              height: "auto",
              marginLeft: "auto",
              marginRight: "auto",
              display: "block",
              borderRadius: "10px",
            }}
          />
        </span>
      </div>
    ),
  },
  {
    id: "high-school-outreach",
    title: "High School Outreach",
    icon: <WaterDrop className="w-6 h-6" />,
    content: (
      <div>
        <div className="mb-6">
          <h3 className="font-semibold text-lg mb-3">
            Let's Talk Science (Cameron Heights Collegiate Institute)
          </h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Explained how gel electrophoresis is used in many applications
              within the scientific and research community, including forensics,
              diagnosis and molecular research.
            </li>
            <li>
              Gave example of forensic analysis of DNA from crime scenes through
              a DNA matching activity where students had to match DNA from a
              crime scene to several suspects' DNA.
            </li>
            <li>
              Talked about how we implemented electrophoresis with BOVECO last
              year when creating and designing our PeiR plasmid and introducing
              it into <em>C. vulgaris</em> (many students were very curious
              about the implications of that project and the specifics of our
              design process).
            </li>
          </ul>
        </div>

        <div className="mb-6">
          <h3 className="font-semibold text-lg mb-3">
            John Ross High School, Guelph (Grades 10-12 science classes)
          </h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Teamed up with 2016/2017 UWaterloo iGEM alumni (and former policy
              leader), Colin Pierce, to run a workshop on some examples of tests
              we run in our iGEM lab (gel electrophoresis and pipetting
              techniques), and explore their possibilities when going into
              university.
            </li>
            <li>
              Not only answered questions about university life in general and
              what to expect, but also inspired students to join their future
              university's iGEM teams (they asked specifically which
              universities had iGEM teams and what subteams they could join and
              when the applications are open).
            </li>
            <li>
              Explained the different subteams and how there is a place for
              anyone depending on what they are interested in, regardless of
              their program. We emphasized all the possible new experiences and
              skills they could gain from each team.
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>
                  One student going into biochem asked if they could join math
                  and modelling since they wanted to try more coding and
                  analytics, rather than lab work.
                </li>
                <li>
                  Another student going into arts wanted to know if they could
                  be on the lab team for some lab experience (as they liked
                  their science classes in high school and they thought it would
                  be fun and interesting).
                </li>
              </ul>
            </li>
            <li>
              <a
                href="https://www.ugdsb.ca/o/jfrcvi/article/9661"
                className="text-blue-600 underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://www.ugdsb.ca/o/jfrcvi/article/9661
              </a>
            </li>
          </ul>
        </div>
        <br></br>
        <img
          src="https://static.igem.wiki/teams/5572/public/wikiassets/education/high1.webp"
          style={{
            width: "60%",
            height: "auto",
            marginLeft: "auto",
            marginRight: "auto",
            display: "block",
            borderRadius: "10px",
          }}
        />
        <br></br>
        <img
          src="https://static.igem.wiki/teams/5572/public/wikiassets/education/high2.webp"
          style={{
            width: "60%",
            height: "auto",
            marginLeft: "auto",
            marginRight: "auto",
            display: "block",
            borderRadius: "10px",
          }}
        />
        <br></br>
        <img
          src="https://static.igem.wiki/teams/5572/public/wikiassets/education/high3.webp"
          style={{
            width: "60%",
            height: "auto",
            marginLeft: "auto",
            marginRight: "auto",
            display: "block",
            borderRadius: "10px",
          }}
        />
        <br></br>
        <img
          src="https://static.igem.wiki/teams/5572/public/wikiassets/education/high4.webp"
          style={{
            width: "60%",
            height: "auto",
            marginLeft: "auto",
            marginRight: "auto",
            display: "block",
            borderRadius: "10px",
          }}
        />
      </div>
    ),
  },
  {
    id: "engineering-open-house",
    title: "Engineering Open House",
    icon: <WaterDrop className="w-6 h-6" />,
    content: (
      <div>
        <p>
          At the Faculty of Engineering Open House, we introduced our iGEM team
          to engineering students and sparked conversations about synthetic
          biology. To help make the field more tangible, we shared BovEco, our
          project from the previous year, as an example of how synbio can be
          applied to solve real-world challenges. Using this project as a
          starting point, we engaged students from different disciplines in
          discussions, answered their questions, and inspired curiosity about
          how biology and engineering can intersect in innovative ways.
        </p>
        <img
          src="https://static.igem.wiki/teams/5572/public/wikiassets/education/open1.webp"
          style={{
            width: "60%",
            height: "auto",
            marginLeft: "auto",
            marginRight: "auto",
            display: "block",
            borderRadius: "10px",
          }}
        />
        <br></br>
      </div>
    ),
  },
  {
    id: "social-media",
    title: "Social Media",
    icon: <WaterDrop className="w-6 h-6" />,
    content: (
      <div>
        <p className="mb-4">
          As part of our educational outreach, our team launched{" "}
          <strong>Syn-Bio Breakthroughs</strong>, a social media series on our{" "}
          <a
            href="https://www.instagram.com/waterloo.igem"
            className="text-blue-600 underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            @waterloo.igem
          </a>{" "}
          Instagram account aimed at making synthetic biology more accessible
          and engaging. Each post highlights{" "}
          <strong>
            how synthetic biology is applied in real-world contexts
          </strong>
          , from medical therapies like{" "}
          <strong>Casgevy and CRISPR for sickle cell disease</strong> to
          innovations in biotechnology and environmental solutions. By focusing
          on practical applications rather than purely theoretical concepts, we
          aimed to show how synthetic biology can impact people's lives and
          address real-world challenges, helping our audience see the tangible
          benefits of the field.
        </p>

        <p className="mb-4">
          To make the content more digestible, posts were designed with clear
          explanations, visuals, and contextual examples, translating complex
          ideas into approachable stories. This approach not only sparked
          curiosity but also helped viewers connect the science to everyday
          problems and potential solutions.
        </p>

        <p>
          The series successfully reached over <strong>10,000 views</strong>,
          engaging students, science enthusiasts, and the broader public. By
          combining education with accessibility, Syn-Bio Breakthroughs fulfills
          our mission to raise awareness about synthetic biology, inspire
          curiosity, and{" "}
          <strong>encourage informed exploration of the field</strong>,
          demonstrating the power and potential of biotechnology in tangible,
          relatable ways.
        </p>
      </div>
    ),
  },
  {
    id: "blueprints-of-biology",
    title: "Blueprints of Biology",
    icon: <WaterDrop className="w-6 h-6" />,
    content: (
      <div>
        <p className="mb-4">
          Blueprints of Biology was a virtual workshop-style event on July 26th,
          2025, that explored computational pathways in synthetic biology, as a
          collaboration between the University of Waterloo iGEM Team and the
          McMaster University SynBio Team. The purpose of the event was to
          highlight the potential for computational biology in the synthetic
          biology space, and to provide an interactive experience for all levels
          of experience. An overview of computational modelling was followed by
          three discussions around specialized topics, including Artificial
          Intelligence and Machine Learning (AI/ML), Protein Modelling and
          Design, and Bioinformatics.
        </p>

        <div className="mb-4">
          <h4 className="font-semibold mb-2">Organizing Committee:</h4>
          <ul className="list-disc pl-6 space-y-1">
            <li>Event Organizer, M&M Team Lead Shilpa (Waterloo iGEM)</li>
            <li>Event Collaborator, Team Lead Tanvir (McMaster SynBio)</li>
            <li>Event Collaborator, Team Lead Osha (McMaster SynBio)</li>
          </ul>
        </div>

        <div className="mb-4">
          <h4 className="font-semibold mb-2">Featured Student Experts:</h4>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              AI/ML & Bioinformatics, subteam member Efe (McMaster SynBio)
            </li>
            <li>AI/ML, M&M Team Lead Wallace (Waterloo iGEM)</li>
            <li>
              Protein Modelling and Design, M&M subteam member Sydney (Waterloo
              iGEM)
            </li>
            <li>Bioinformatics, Team Admin Mahnoor (Waterloo iGEM)</li>
          </ul>
        </div>

        <p>
          The event saw <strong>64 participants</strong>, and provided a
          platform to develop new skills, engage with peers, and understand the
          importance of computational modelling in synthetic biology. The
          student experts were given the opportunity to share their experiences
          with others, collaborate with students from other universities, and be
          part of a meaningful event in synthetic biology.
        </p>
      </div>
    ),
  },
];

export function Education() {
  const { setColor } = useBackgroundColor();
  useEffect(() => {
    setColor("#f0fdf4");
  }, [setColor]);
  lenisRef.current?.lenis?.scrollTo(0, { immediate: true });

  return (
    <div className="text-gray-800">
      <PageTitle title="Education" />
      <ScrollableSection sections={sections} />
    </div>
  );
}
