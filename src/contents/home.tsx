import { useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Card from "../components/card";
import CautisText from "../assets/CautisText.svg?react";
import UrinarySystem from "../assets/urinarysystem.svg?react";
import textSvg from "../assets/sampletext.svg?react";
import MagnifyingGlass from "../assets/magnifyingGlass.svg?react";
import CatheterSmall from "../assets/catheterSmall.svg?react";

gsap.registerPlugin(ScrollTrigger);

export function Home() {
  const [showCard1, setShowCard1] = useState(false);
  const [showCard2, setShowCard2] = useState(false);
  const [showCard3, setShowCard3] = useState(false);

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.to("#card2", {
      rotation: 10,
      x: "60%",
      y: "-10%",
    })
      .to("#card2", {
        rotation: "-=20",
        x: "-=120%",
        y: "+=8%",
      })
      .to(
        {},
        {
          // dummy tween for pause
          duration: 0.5,
        },
      );

    ScrollTrigger.create({
      animation: tl,
      trigger: "#scroll-container",
      start: "top 10%",
      end: "+=4000",
      pin: true,
      scrub: 1,
      markers: true,
      anticipatePin: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        setShowCard1(progress >= 0.05);
        setShowCard2(progress >= 0.37);
        setShowCard3(progress >= 0.48);
      },
    });
  });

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
        <div className="flex flex-row relative pt-30 pb-30">
          <Card
            id="card1"
            className="rotate-[-15deg] translate-x-[25%] scale-120"
            textSvg={textSvg}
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
            textSvg={textSvg}
            showText={showCard3}
          />
          <div className="absolute top-[40%] right-[75%] w-[50%] h-auto flex items-center justify-center rotate-[50deg]">
            <MagnifyingGlass />
          </div>
        </div>
        <div className="pt-[20%]">
          <CatheterSmall className="w-full h-auto rotate-[18deg] scale-155" />
        </div>
      </div>
    </>
  );
}
