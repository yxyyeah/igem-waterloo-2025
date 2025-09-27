import React, { useEffect, useRef, useState } from "react";

interface SectionItem {
  id: string; // unique identifier (used for scroll anchors)
  title: string;
  icon: React.ReactNode; // SVG for the sidenav
  content: React.ReactNode; // The section content
}

interface ScrollableSectionProps {
  sections: SectionItem[];
}

export const ScrollableSection: React.FC<ScrollableSectionProps> = ({
  sections,
}) => {
  const refs = useRef<Record<string, HTMLDivElement | null>>({});

  const handleScrollIntoView = (id: string) => {
    refs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative flex">
      {/* Side Navigation */}
      <div
        className="
          fixed top-[25%] left-[10%]
          flex flex-col
          p-3 z-50
          group
        "
      >
        <div className="bg-white/10 rounded-lg p-2 backdrop-brightness-20">
          <div
            className={`absolute left-[7%] md:left-[6%] lg:left-[5.5%] top-0 bottom-0 border-l-2 border-dashed border-gray-400 my-[11%] z-10 ${scrolled && "left-[50%] md:left-[50%] lg:left-[50%] my-[100%] "} group-hover:left-[7%] md:group-hover:left-[6%] lg:group-hover:left-[5.5%] group-hover:my-[11%]`}
          />
          {sections.map((section) => (
            <div className="py-3">
              <button
                key={section.id}
                onClick={() => handleScrollIntoView(section.id)}
                className="
              flex items-center gap-2 
              text-[#DADBC7] hover:text-sky-400 
              transition-all duration-300
            "
              >
                <div className="flex flex-row">
                  <div className="basis-4/9 place-self-center p-1 z-11">
                    {section.icon}
                  </div>
                  <div className="basis-5/9">
                    <div
                      className={`
                    rounded text-sm md:text-lg lg:text-xl
                    px-5 whitespace-nowrap
                    ${!scrolled ? "block" : "hidden group-hover:inline-block"}
                `}
                    >
                      {section.title}
                    </div>
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div
        className={`flex-1 ml-16 p-6 space-y-20`}
        style={{ paddingTop: `${8 * sections.length}%` }}
      >
        {sections.map((section) => (
          <div
            key={section.id}
            ref={(el) => (refs.current[section.id] = el)}
            className="scroll-mt-20"
          >
            {/* Title row */}
            <div className="flex items-center justify-between mb-4">
              {/* Title element (e.g. svg, figure, etc.) */}
              <span className="text-4xl font-bold text-white underline underline-offset-[30%] leading-[130%]">
                {section.title}
              </span>
              <div className="flex-shrink-0">{section.icon}</div>
            </div>

            {/* Content */}
            <div className="text-gray-200">{section.content}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
