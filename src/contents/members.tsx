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
{ name: "Aadila Zakir Hussain", photo: "photo/Aadila_Zakir_Hussain.webp" },
{ name: "Ahyan Kabir", photo: "photo/Ahyan_Kabir.webp" },
{ name: "Alexandra D'Souza", photo: "photo/Alexandra_D_Souza.webp" },
{ name: "Angie Chen", photo: "photo/Angelina_Chen.webp" },
{ name: "Ashley Caron", photo: "photo/Ashley_Caron.webp" },
{ name: "Ayana Pak", photo: "photo/Ayana_Pak.webp" },
{ name: "Bhavneet Bola", photo: "photo/Bhavneet_Bola.webp" },
{ name: "Catherine Jin", photo: "photo/Catherine_Jin.webp" },
{ name: "Douglas Moulton", photo: "photo/Douglas_M.webp" },
{ name: "Eddy Yang", photo: "photo/Eddy_Yang.webp" },
{ name: "Elakshi Jain", photo: "photo/Elakshi.webp" },
{ name: "Elysia Wang", photo: "photo/Elysia_Wang.webp" },
{ name: "Emily Leung", photo: "photo/Emily_Leung.webp" },
{ name: "Emily Wang", photo: "photo/Emily_Wang.webp" },
{ name: "Gloria Li", photo: "photo/Gloria_Li.webp" },
{ name: "Grace DelMistro", photo: "photo/Grace_DelMistro.webp" },
{ name: "Iman Umair-Qaiser", photo: "photo/Iman_Umair_Qaiser.webp" },
{ name: "Isabella D'Costa", photo: "photo/Isabella_D_Costa.webp" },
{ name: "Jashan Grewal", photo: "photo/Jashan_Grewal.webp" },
{ name: "Jayden Samarasekera", photo: "photo/Jayden_Samarasekera.webp" },
{ name: "Jeremy Siu", photo: "photo/Jeremy_Siu.webp" },
{ name: "Julien Côté", photo: "photo/Julien_Cote.webp" },
{ name: "Kaviya Gopalakrishnan", photo: "photo/Kaviya_Gopalakrishnan.webp" },
{ name: "Lauren Bryant", photo: "photo/Lauren_Bryant.webp" },
{ name: "Lauren Robinson", photo: "photo/Lauren_Robinson.webp" },
{ name: "Madison Thomas", photo: "photo/Madison_Thomas.webp" },
{ name: "Mahnoor Butt", photo: "photo/Mahnoor_Butt.webp" },
{ name: "Moby", photo: "photo/MHall.webp" },
{ name: "Naomi Eshetu", photo: "photo/Naomi_Eshetu.webp" },
{ name: "Noura Abdelrazec", photo: "photo/Noura_Abdelrazec.webp" },
{ name: "Olivera Gojsevic", photo: "photo/Olivera_G.webp" },
{ name: "Rhyan McLean", photo: "photo/Rhyan_Mclean.webp" },
{ name: "Sharujan Satheeswaran", photo: "photo/s3sathee_waterloo.webp" },
{ name: "Shilpa Rao", photo: "photo/Shilpa_Rao.webp" },
{ name: "Sydney Sherwood", photo: "photo/Sydney_Sherwood.webp" },
{ name: "Thomas Cho", photo: "photo/Thomas_Cho.webp" },
{ name: "Timea Siket", photo: "photo/Timea_Siket.webp" },
{ name: "Trisha Shankara Subramanian", photo: "photo/Trisha_S.webp" },
{ name: "Wallace Lee", photo: "photo/Wallace_Lee.webp" },
{ name: "Yusra Pervez", photo: "photo/Yusra_Pervez.webp" },
];
const labDesign = [{ name: "Bob", photo: "/photos/bob.jpg" }];
const humanPractices = [{ name: "Carol", photo: "/photos/carol.jpg" }];
const mathModeling = [{ name: "Dave", photo: "/photos/dave.jpg" }];
const wiki = [{ name: "Eve", photo: "/photos/eve.jpg" }];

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
