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
  { name: "Alice", photo: "/photos/alice.jpg" },
  { name: "Alice", photo: "/photos/alice.jpg" },
  { name: "Alice", photo: "/photos/alice.jpg" },
  { name: "Alice", photo: "/photos/alice.jpg" },
  { name: "Alice", photo: "/photos/alice.jpg" },
  { name: "Alice", photo: "/photos/alice.jpg" },
  { name: "Alice", photo: "/photos/alice.jpg" },
  { name: "Alice", photo: "/photos/alice.jpg" },
  { name: "Alice", photo: "/photos/alice.jpg" },
  { name: "Alice", photo: "/photos/alice.jpg" },
  { name: "Alice", photo: "/photos/alice.jpg" },
  { name: "Alice", photo: "/photos/alice.jpg" },
  { name: "Alice", photo: "/photos/alice.jpg" },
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
