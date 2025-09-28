import React, { useEffect, useRef, useState } from "react";
import WaterDrop from "../assets/waterdrop.svg?react";
import WaterDropGrey from "../assets/waterdrop-grey.svg?react";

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
  const sideNavRef = useRef<HTMLDivElement>(null);
  const [sideNavHeight, setSideNavHeight] = useState(0);

  useEffect(() => {
    if (sideNavRef.current) {
      const updateHeight = () => {
        setSideNavHeight(sideNavRef.current?.offsetHeight || 0);
      };

      updateHeight(); // initial
      window.addEventListener("resize", updateHeight);

      return () => window.removeEventListener("resize", updateHeight);
    }
  }, []);

  const refs = useRef<Record<string, HTMLDivElement | null>>({});

  const handleScrollIntoView = (id: string) => {
    refs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      console.log(sideNavHeight);
      console.log(window.scrollY);
      setScrolled(window.scrollY > sideNavHeight);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sideNavHeight]);

  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const handleScrollY = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScrollY);
    return () => window.removeEventListener("scroll", handleScrollY);
  }, []);
  const isSectionPassed = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return false;
    return scrollY >= el.offsetTop - window.innerHeight * 0.3;
    // 0.3 factor = activate earlier
  };

  return (
    <div className="relative flex">
      {/* Side Navigation */}
      <div
        ref={sideNavRef}
        className={`
          ${scrolled ? "fixed top-[20%]" : "absolute top-0"}
          flex flex-col
          p-3 z-50
          group
          ${!scrolled ? "left-1/2 -translate-x-1/2" : "left-0"}
        `}
      >
        <div
          className={`
          ${scrolled ? "bg-white/10 backdrop-brightness-20" : "bg-white/1 backdrop-brightness-100"}
          rounded-lg p-2
          `}
        >
          <div
            className={`absolute left-[7%] md:left-[6%] lg:left-[5.5%] top-0 bottom-0 border-l-2 border-dashed border-gray-400 my-[11%] z-10 ${scrolled && "left-[50%] md:left-[50%] lg:left-[50%] my-[100%] "} group-hover:left-[7%] md:group-hover:left-[6%] lg:group-hover:left-[5.5%] group-hover:my-[11%]`}
          />
          {sections.map((section) => (
            <div className="py-4">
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
                    {isSectionPassed(section.id) ? (
                      <WaterDrop className="w-6 h-6" />
                    ) : (
                      <WaterDropGrey className="w-6 h-6" />
                    )}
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
        className={`flex-1 ml-[4%] p-6 space-y-20`}
        style={{ paddingTop: `${sideNavHeight * 1.1}px` }}
      >
        {sections.map((section) => (
          <div
            id={section.id}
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
            <div className="text-gray-200" style={{ lineHeight: 2, fontWeight: 500 }}>
              {section.content}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
