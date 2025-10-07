import React, { useState } from "react";

type TabData = {
  title: string;
  date: string;
  content: JSX.Element;
};

type MultiTabViewerProps = {
  tabs: TabData[];
};

const hexToRgb = (hex: string): [number, number, number] => {
  const bigint = parseInt(hex.slice(1), 16);
  return [(bigint >> 16) & 255, (bigint >> 8) & 255, bigint & 255];
};

const rgbToHex = (r: number, g: number, b: number): string =>
  "#" +
  [r, g, b]
    .map((x) => {
      const hex = x.toString(16);
      return hex.length === 1 ? "0" + hex : hex;
    })
    .join("");

const interpolateColor = (colors: string[], t: number): string => {
  const segments = colors.length - 1;
  const seg = Math.min(Math.floor(t * segments), segments - 1);
  const localT = (t - seg / segments) * segments;

  const [r1, g1, b1] = hexToRgb(colors[seg]);
  const [r2, g2, b2] = hexToRgb(colors[seg + 1]);

  return rgbToHex(
    Math.round(r1 + (r2 - r1) * localT),
    Math.round(g1 + (g2 - g1) * localT),
    Math.round(b1 + (b2 - b1) * localT),
  );
};

export const MultiTabViewer: React.FC<MultiTabViewerProps> = ({ tabs }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const goLeft = () => {
    setActiveIndex((prev) => (prev - 1 + tabs.length) % tabs.length);
  };

  const goRight = () => {
    setActiveIndex((prev) => (prev + 1) % tabs.length);
  };

  const gradientStops = ["#4B7F8B", "#7EC0CF", "#9CD6EB"];

  return (
    <div className="flex justify-center items-center pt-10">
      <div className="transparent rounded-lg shadow-lg w-full overflow-hidden">
        {/* Tabs */}
        <div className="flex pt-2">
          {tabs.map((_tab, idx) => {
            const color = interpolateColor(
              gradientStops,
              idx / (tabs.length - 1 || 1),
            );
            return (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                style={{
                  backgroundColor: idx === activeIndex ? "#e5e7eb" : color,
                  clipPath: "polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)",
                  zIndex: idx === activeIndex ? 100 : idx + 1,
                  transform: idx === activeIndex ? "scale(1.2)" : "scale(1.1)",
                  paddingTop: `${1 + 2 / tabs.length}%`,
                  paddingBottom: `${1 + 2 / tabs.length}%`,
                }}
                className={`transition-colors w-full text-xs ${
                  idx === activeIndex ? "text-black" : "text-white"
                }`}
              >
                {/* {_tab.title} */}{" "}
                {/* remove/add this line to hide/show the title on tabs */}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="relative bg-gray-100 rounded-b-lg px-6 py-4 min-h-[300px] w-full">
          {/* Arrows */}
          <button
            onClick={goLeft}
            className="absolute right-14 bottom-4 text-sky-300 hover:text-sky-500 text-2xl"
          >
            ◀
          </button>
          <button
            onClick={goRight}
            className="absolute right-6 bottom-4 text-sky-300 hover:text-sky-500 text-2xl"
          >
            ▶
          </button>

          <div className="text-black mb-4">
            <div className="flex justify-between items-center mb-2">
              <div className="font-bold text-lg">{tabs[activeIndex].title}</div>
              <div className="text-base text-gray-600">
                {tabs[activeIndex].date}
              </div>
            </div>
            <div>{tabs[activeIndex].content}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
