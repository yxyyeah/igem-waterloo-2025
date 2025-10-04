import { useEffect } from "react";
import gsap from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import Card from "../components/card";
import CautisText from "../assets/CautisText.svg?react";
import UrinarySystem from "../assets/urinarysystem.svg?react";
import textSvg from "../assets/sampletext.svg?react";
import leftTextSvg from "../assets/risingtext.svg?react";
import rightTextSvg from "../assets/righttext.svg?react";
import MagnifyingGlass from "../assets/magnifyingGlass.svg?react";
import CatheterSmall from "../assets/catheterSmall.svg?react";
import CatheterZoom from "../assets/catheterZoom.svg?react";
import Catheter2 from "../assets/Catheter2.svg?react";
import Catheter3 from "../assets/Catheter3.svg?react";
import Catheter4 from "../assets/Catheter4.svg?react";
import Catheter5 from "../assets/Catheter5.svg?react";
import Catheter6 from "../assets/Catheter6.svg?react";
import Catheter7 from "../assets/Catheter7.svg?react";
import Plaque from "../assets/plaque.svg?react";
import { SvgCarousel } from "../components/SvgCarousel";
import OurSolution from "../assets/oursolution.svg?react";
import WhiteBg from "../assets/whitebg.svg?react";
import { useBackgroundColor } from "../context/BackgroundColorContext";
import CatheterNew from "../assets/catheternew.svg?react";
import FinalText from "../assets/finaltext.svg?react";
import PlusPlus from "../assets/plusplus.svg?react";
import LongText from "../assets/longtext.svg?react";
import Shield from "../assets/shield.svg?react";
import Phage from "../assets/phage.svg?react";
import FinalWord from "../assets/finalword.svg?react";
import { useNavigate } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

export function Home() {
  const navigate = useNavigate();
  const { setColor } = useBackgroundColor();
  useEffect(() => {
    setColor("#112031");
  }, [setColor]);


  return (
    <>
      <div className="flex flex-row">
        <div className="basis-4/9 place-self-center">
          <CautisText />
        </div>
        <div className="basis-5/9">
          <UrinarySystem />
        </div>
      </div>

      <div id="scroll-container">
        <div className="flex flex-row relative pt-[10%] pb-[50%]">
          <Card
            id="card1"
            className="rotate-[-15deg] translate-x-[25%] scale-120"
            textSvg={leftTextSvg}
            showText={showCard1}
          />
          <Card
            id="card2"
            className="-translate-y-[12%] scale-120"
            textSvg={textSvg}
            showText={showCard2}
          />
          <Card
            id="card3"
            className="rotate-[15deg] -translate-x-[25%] scale-120"
            textSvg={rightTextSvg}
            showText={showCard3}
          />
        </div>
        <div
          id="mag"
          className="absolute top-[15%] right-[75%] w-[50%] h-auto flex items-center justify-center rotate-[50deg] z-10"
        >
          <MagnifyingGlass />
        </div>
        <div className="relative z-5 -mt-[10%]">
          <div
            id="catheter"
            className="absolute inset-0 will-change-transform will-change-opacity"
          >
            <CatheterSmall className="w-full h-auto rotate-[18deg] scale-155" />
          </div>
          <div
            id="catheter2"
            className="absolute inset-0 will-change-transform will-change-opacity"
          >
            <Catheter2 className="w-full h-auto rotate-[18deg] scale-155" />
          </div>
          <div
            id="catheter3"
            className="absolute inset-0 will-change-transform will-change-opacity"
          >
            <Catheter3 className="w-full h-auto rotate-[18deg] scale-155" />
          </div>
          <div
            id="catheter4"
            className="absolute inset-0 will-change-transform will-change-opacity"
          >
            <Catheter4 className="w-full h-auto rotate-[18deg] scale-155" />
          </div>
          <div
            id="catheter5"
            className="absolute inset-0 will-change-transform will-change-opacity"
          >
            <Catheter5 className="w-full h-auto rotate-[18deg] scale-155" />
          </div>
          <div
            id="catheter6"
            className="absolute inset-0 will-change-transform will-change-opacity"
          >
            <Catheter6 className="w-full h-auto rotate-[18deg] scale-155" />
          </div>
          <div
            id="catheter7"
            className="absolute inset-0 will-change-transform will-change-opacity"
          >
            <Catheter7 className="w-full h-auto rotate-[18deg] scale-155" />
          </div>

          <div
            id="catheterZoom"
            className="absolute inset-0 will-change-transform will-change-opacity"
          >
            <CatheterZoom className="w-full h-auto rotate-[18deg] -translate-y-[10%] scale-140" />
          </div>
          <div
            id="plaque"
            className="absolute inset-0 will-change-transform will-change-opacity"
          >
            <Plaque className="w-full h-auto rotate-[25deg] translate-y-[10%]" />
          </div>
        </div>
        <div className="pt-[80%]"></div>
      </div>

      <SvgCarousel />
      <div className="relative" id="longtextscroll">
        <OurSolution className="w-full h-full mt-[20%] p-[10%]" />
        <LongText className="absolute w-full h-full -mt-[40%]" />
        <WhiteBg className="-mx-[27%] w-[140vw] h-full z-0 -mt-[10%]" />
        <Shield
          className="absolute top-[40%] w-full h-auto will-change-transform will-change-opacity"
          id="shield1"
        />
        <Shield className="absolute top-[64%] w-full h-auto" id="shield2" />
        <Phage
          className="absolute top-[63%] w-full h-auto will-change-opacity scale-70"
          id="phage"
        />
      </div>
      <div className="relative mt-[20%] mb-[60%]" id="catheternew">
        <CatheterNew
          className="w-full h-auto scale-190 will-change-transform will-change-opacity"
          id="catheternew1"
        />
        <FinalText
          className="absolute top-[10%] w-full h-auto scale-60 will-change-transform will-change-opacity"
          id="finaltext"
        />
        <PlusPlus
          className="absolute -top-[30%] w-full h-auto will-change-opacity"
          id="plusplus"
        />
      </div>
      <style>
        {`
  @keyframes bounceScale {
    0% { transform: scale(1); }
    20% { transform: scale(1.05); }
    80% { transform: scale(0.95); }
    100% { transform: scale(1); }
  }
  .hover-bounce:hover {
    animation: bounceScale 3s ease-out infinite;
  }
`}
      </style>

      <FinalWord
        className="w-full h-auto mb-[20%] cursor-pointer rounded hover-bounce will-change-transform"
        onClick={() => navigate("/design")}
      />
    </>
  );
}
