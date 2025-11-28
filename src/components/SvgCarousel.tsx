import { useState } from "react";
import LeftPrimary from "../assets/engineering/left-primary.svg?react";
import RightPrimary from "../assets/engineering/right-primary.svg?react";
import MiddleText1 from "../assets/middletext1.svg";
import MiddleText2 from "../assets/middletext2.svg";
import MiddleText3 from "../assets/middletext3.svg";

const slides = [
  {
    id: 1,
    content: (
      <img src={MiddleText1} alt="Middle Text 1" className="w-full h-auto" />
    ),
  },
  {
    id: 2,
    content: (
      <img src={MiddleText2} alt="Middle Text 2" className="w-full h-auto" />
    ),
  },
  {
    id: 3,
    content: (
      <img src={MiddleText3} alt="Middle Text 3" className="w-full h-auto" />
    ),
  },
];

export const SvgCarousel = () => {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative flex flex-col items-center justify-between w-full p-6 rounded-xl">
      {/* Slide */}
      <div className="flex items-center justify-center w-5/7 h-[90vh] pt-[20%]">
        {slides[current].content}
      </div>

      {/* Left Arrow */}
      <div
        onClick={prevSlide}
        className="absolute left-4 top-1/2 p-2 rounded-full"
      >
        <LeftPrimary className="w-16 h-auto cursor-pointer text-[#5B859E] hover:scale-110 transition-all duration-200" />
      </div>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 p-2 rounded-full"
      >
        <RightPrimary className="w-16 h-auto cursor-pointer text-[#5B859E] hover:scale-110 transition-all duration-200" />
      </button>

      {/* Dots */}
      <div className="flex space-x-2">
        {slides.map((_, idx) => (
          <div
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-3 h-3 rounded-full transition ${
              current === idx ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
};
