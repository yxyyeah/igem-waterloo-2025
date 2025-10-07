import { useEffect } from "react";
import { lenisRef } from "../utils/lenisInstance";
import { useBackgroundColor } from "../context/BackgroundColorContext";
import { useState } from "react";
import { Person, PersonCard } from "../components/PersonCard";
import PageTitle from "../components/PageTitle";

type MembersProps = {
  advisors: Person[];
  labDesign: Person[];
  humanPractices: Person[];
  mathModeling: Person[];
  wiki: Person[];
};

const categories = [
  { key: "advisors", label: "Advisor" },
  { key: "labDesign", label: "Lab & Design" },
  { key: "humanPractices", label: "Human Practices" },
  { key: "mathModeling", label: "Math & Modelling" },
  { key: "wiki", label: "Wiki" },
] as const;

function MembersPage({
  advisors,
  labDesign,
  humanPractices,
  mathModeling,
  wiki,
}: MembersProps) {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]["key"]>("advisors");

  const dataMap: Record<typeof activeCategory, Person[]> = {
    advisors,
    labDesign,
    humanPractices,
    mathModeling,
    wiki,
  };

  return (
    <div className="px-6 py-10">
      {/* Category buttons */}
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={`px-5 py-2 rounded font-semibold transition-colors duration-200 ${
              activeCategory === cat.key
                ? "bg-blue-600 text-white"
                : "bg-white/50 text-[#000080] hover:bg-white/70"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Members grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {dataMap[activeCategory].map((person, idx) => (
          <PersonCard key={idx} {...person} />
        ))}
      </div>
    </div>
  );
}

const advisors = [
  {
    name: "Brian Ingalls",
    photo:
      "https://static.igem.wiki/teams/5572/public/photo/brian-ingalls.webp",
  },
  {
    name: "Marc Aucoin",
    photo: "https://static.igem.wiki/teams/5572/public/photo/marc-aucoin.webp",
  },
  {
    name: "Trevor Charles",
    photo:
      "https://static.igem.wiki/teams/5572/public/photo/trevor-charles.webp",
  },
  {
    name: "Valerie Ward",
    photo: "https://static.igem.wiki/teams/5572/public/photo/valerie-ward.webp",
  },
  {
    name: "Madison Thomas",
    photo:
      "https://static.igem.wiki/teams/5572/public/photo/madison-thomas.webp",
  },
];
const labDesign = [
  {
    name: "Aadila Zakir Hussain",
    photo:
      "https://static.igem.wiki/teams/5572/public/photo/aadila-zakir-hussain.webp",
    lead: true,
  },
  {
    name: "Ayana Pak",
    photo: "https://static.igem.wiki/teams/5572/public/photo/ayana-pak.webp",
    lead: true,
  },
  {
    name: "Mahnoor Butt",
    photo: "https://static.igem.wiki/teams/5572/public/photo/mahnoor-butt.webp",
    lead: true,
  },
  {
    name: "Rhyan McLean",
    photo: "https://static.igem.wiki/teams/5572/public/photo/rhyan-mclean.webp",
    lead: true,
  },
  {
    name: "Alexandra D'Souza",
    photo:
      "https://static.igem.wiki/teams/5572/public/photo/alexandra-d-souza.webp",
  },
  {
    name: "Ashley Caron",
    photo: "https://static.igem.wiki/teams/5572/public/photo/ashley-caron.webp",
  },
  {
    name: "Douglas Moulton",
    photo: "https://static.igem.wiki/teams/5572/public/photo/douglas-m.webp",
  },
  {
    name: "Emily Leung",
    photo: "https://static.igem.wiki/teams/5572/public/photo/emily-leung.webp",
  },
  {
    name: "Grace DelMistro",
    photo:
      "https://static.igem.wiki/teams/5572/public/photo/grace-delmistro.webp",
  },
  {
    name: "Hannah Tao",
    photo: "https://static.igem.wiki/teams/5572/public/photo/hannah-tao.webp",
  },
  {
    name: "Jeremy Siu",
    photo: "https://static.igem.wiki/teams/5572/public/photo/jeremy-siu.webp",
  },
  {
    name: "Lauren Bryant",
    photo:
      "https://static.igem.wiki/teams/5572/public/photo/lauren-bryant.webp",
  },
  {
    name: "Lauren Robinson",
    photo:
      "https://static.igem.wiki/teams/5572/public/photo/lauren-robinson.webp",
  },
  {
    name: "Moby Hall",
    photo: "https://static.igem.wiki/teams/5572/public/photo/mhall.webp",
  },
  {
    name: "Noura Abdelrazec",
    photo:
      "https://static.igem.wiki/teams/5572/public/photo/noura-abdelrazec.webp",
  },
  {
    name: "Olivera Gojsevic",
    photo: "https://static.igem.wiki/teams/5572/public/photo/olivera-g.webp",
  },
  {
    name: "Sharujan Satheeswaran",
    photo:
      "https://static.igem.wiki/teams/5572/public/photo/s3sathee-waterloo.webp",
  },
  {
    name: "Thomas Cho",
    photo: "https://static.igem.wiki/teams/5572/public/photo/thomas-cho.webp",
  },
  {
    name: "Timea Siket",
    photo: "https://static.igem.wiki/teams/5572/public/photo/timea-siket.webp",
  },
];
const humanPractices = [
  {
    name: "Isabella D'Costa",
    photo:
      "https://static.igem.wiki/teams/5572/public/photo/isabella-d-costa.webp",
    lead: true,
  },
  {
    name: "Trisha Shankara Subramanian",
    photo: "https://static.igem.wiki/teams/5572/public/photo/trisha-s.webp",
    lead: true,
  },
  {
    name: "Jashan Grewal",
    photo:
      "https://static.igem.wiki/teams/5572/public/photo/jashan-grewal.webp",
  },
  {
    name: "Jayden Samarasekera",
    photo:
      "https://static.igem.wiki/teams/5572/public/photo/jayden-samarasekera.webp",
  },
  {
    name: "Julien Côté",
    photo: "https://static.igem.wiki/teams/5572/public/photo/julien-cote.webp",
  },
  {
    name: "Kaviya Gopalakrishnan",
    photo:
      "https://static.igem.wiki/teams/5572/public/photo/kaviya-gopalakrishnan.webp",
  },
];
const mathModeling = [
  {
    name: "Shilpa Rao",
    photo: "https://static.igem.wiki/teams/5572/public/photo/shilpa-rao.webp",
    lead: true,
  },
  {
    name: "Wallace Lee",
    photo: "https://static.igem.wiki/teams/5572/public/photo/wallace-lee.webp",
    lead: true,
  },
  {
    name: "Ahyan Kabir",
    photo: "https://static.igem.wiki/teams/5572/public/photo/ahyan-kabir.webp",
  },
  {
    name: "Akshay Arora",
    photo: "https://static.igem.wiki/teams/5572/public/photo/akshay-arora.webp",
  },
  {
    name: "Angie Chen",
    photo:
      "https://static.igem.wiki/teams/5572/public/photo/angelina-chen.webp",
  },
  {
    name: "Bhavneet Bola",
    photo:
      "https://static.igem.wiki/teams/5572/public/photo/bhavneet-bola.webp",
  },
  {
    name: "Catherine Jin",
    photo:
      "https://static.igem.wiki/teams/5572/public/photo/catherine-jin.webp",
  },
  {
    name: "Curtis Yeung",
    photo: "https://static.igem.wiki/teams/5572/public/photo/curtis-yeung.webp",
  },
  {
    name: "Elakshi Jain",
    photo: "https://static.igem.wiki/teams/5572/public/photo/elakshi.webp",
  },
  {
    name: "Elysia Wang",
    photo: "https://static.igem.wiki/teams/5572/public/photo/elysia-wang.webp",
  },
  {
    name: "Emily Wang",
    photo: "https://static.igem.wiki/teams/5572/public/photo/emily-wang.webp",
  },
  {
    name: "Iman Umair-Qaiser",
    photo:
      "https://static.igem.wiki/teams/5572/public/photo/iman-umair-qaiser.webp",
  },
  {
    name: "Naomi Eshetu",
    photo: "https://static.igem.wiki/teams/5572/public/photo/naomi-eshetu.webp",
  },
  {
    name: "Samantha Schwartz",
    photo: "https://static.igem.wiki/teams/5572/public/photo/igem-logo.webp",
  },
  {
    name: "Sydney Sherwood",
    photo:
      "https://static.igem.wiki/teams/5572/public/photo/sydney-sherwood.webp",
  },
  {
    name: "Tracy Hua",
    photo: "https://static.igem.wiki/teams/5572/public/photo/igem-logo.webp",
  },
  {
    name: "Yash Soobarah",
    photo:
      "https://static.igem.wiki/teams/5572/public/photo/yash-soobarah.webp",
  },
  {
    name: "Yusra Pervez",
    photo: "https://static.igem.wiki/teams/5572/public/photo/yusra-pervez.webp",
  },
];
const wiki = [
  {
    name: "Aadila Zakir Hussain",
    photo:
      "https://static.igem.wiki/teams/5572/public/photo/aadila-zakir-hussain.webp",
    lead: true,
  },
  {
    name: "Eddy Yang",
    photo: "https://static.igem.wiki/teams/5572/public/photo/eddy-yang.webp",
  },
  {
    name: "Elysia Wang",
    photo: "https://static.igem.wiki/teams/5572/public/photo/elysia-wang.webp",
  },
  {
    name: "Gloria Li",
    photo: "https://static.igem.wiki/teams/5572/public/photo/gloria-li.webp",
  },
];

export function Members() {
  lenisRef.current?.lenis?.scrollTo(0, { immediate: true });
  const { setColor } = useBackgroundColor();
  useEffect(() => {
    setColor("#BFDBFE");
  }, [setColor]);
  return (
    <div className="text-[#000080]">
      <PageTitle title="Members" />
      <div>
        <MembersPage
          advisors={advisors}
          labDesign={labDesign}
          humanPractices={humanPractices}
          mathModeling={mathModeling}
          wiki={wiki}
        />
      </div>
    </div>
  );
}
