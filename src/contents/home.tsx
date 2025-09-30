import { useEffect, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Card from "../components/card";
import CautisText from "../assets/CautisText.svg?react";
import UrinarySystem from "../assets/urinarysystem.svg?react";
import textSvg from "../assets/sampletext.svg?react";
import MagnifyingGlass from "../assets/magnifyingGlass.svg?react";
import CatheterSmall from "../assets/catheterSmall.svg?react";
import CatheterZoom from "../assets/catheterZoom.svg?react";
import Catheter2 from "../assets/Catheter2.svg?react";
import Catheter3 from "../assets/Catheter3.svg?react";
import Catheter4 from "../assets/Catheter4.svg?react";
import Catheter5 from "../assets/Catheter5.svg?react";
import Catheter6 from "../assets/Catheter6.svg?react";
import Catheter7 from "../assets/Catheter7.svg?react";
import { useBackgroundColor } from "../context/BackgroundColorContext";

gsap.registerPlugin(ScrollTrigger);

export function Home() {
  const { setColor } = useBackgroundColor();
  useEffect(() => {
    setColor("#112031");
  }, [setColor]);
  const dev = false;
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

    const cardAnimationST = ScrollTrigger.create({
      animation: tl,
      id: "cards",
      trigger: "#scroll-container",
      start: "top 10%",
      end: "+=200%",
      pin: true,
      scrub: 1,
      markers: dev,
      anticipatePin: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        setShowCard1(progress >= 0.08);
        setShowCard2(progress >= 0.37);
        setShowCard3(progress >= 0.48);
      },
    });

    const tl_mag = gsap.timeline();
    tl_mag

      .fromTo(
        "#catheter2",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.4,
          ease: "power2.inOut",
          force3D: true,
        },
      )
      .to(
        "#catheter",
        {
          opacity: 0,
          duration: 0.4,
          ease: "power2.inOut",
          force3D: true,
        },
        "<0.01",
      )

      .fromTo(
        "#catheter3",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.4,
          ease: "power2.inOut",
          force3D: true,
        },
      )
      .to(
        "#catheter2",
        {
          opacity: 0,
          duration: 0.4,
          ease: "power2.inOut",
          force3D: true,
        },
        "<0.01",
      )

      .fromTo(
        "#catheter4",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.4,
          ease: "power2.inOut",
          force3D: true,
        },
      )
      .to(
        "#catheter3",
        {
          opacity: 0,
          duration: 0.4,
          ease: "power2.inOut",
          force3D: true,
        },
        "<0.01",
      )

      .fromTo(
        "#catheter5",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.4,
          ease: "power2.inOut",
          force3D: true,
        },
      )
      .to(
        "#catheter4",
        {
          opacity: 0,
          duration: 0.4,
          ease: "power2.inOut",
          force3D: true,
        },
        "<0.01",
      )

      .fromTo(
        "#catheter6",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.4,
          ease: "power2.inOut",
          force3D: true,
        },
      )
      .to(
        "#catheter5",
        {
          opacity: 0,
          duration: 0.4,
          ease: "power2.inOut",
          force3D: true,
        },
        "<0.01",
      )

      .fromTo(
        "#catheter7",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.4,
          ease: "power2.inOut",
          force3D: true,
        },
      )
      .to(
        "#catheter6",
        {
          opacity: 0,
          duration: 0.4,
          ease: "power2.inOut",
          force3D: true,
        },
        "<0.01",
      )
      .to("#mag", {
        rotation: 130,
        x: "60%",
        y: "170%",
      })
      .to("#mag", {
        scale: 2,
        duration: 1,
        ease: "power2.inOut",
          force3D: true,
      })
      .to(
        "#catheter7",
        {
          opacity: 1,
          duration: 1,
          scale: 2.65,
          ease: "power2.inOut",
          force3D: true,
          transformOrigin: "-4% 0%",
        },
        "<0.2",
      )
      .fromTo(
        "#catheterZoom",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.5,
          ease: "power1.inOut",
          force3D: true,
        },
        "<0.75",
      )
      .to(
        "#catheter7",
        {
          opacity: 0,
          duration: 0.5,
          ease: "power1.inOut",
          force3D: true,
        },
        "<",
      );
    ScrollTrigger.create({
      id: "mag",
      animation: tl_mag,
      trigger: "#scroll-container",
      start: () => cardAnimationST.end - window.innerHeight * 0.1,
      toggleActions: "play none none reset",
      markers: dev,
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
        <div className="flex flex-row relative pt-[10%] pb-[50%]">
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
        </div>
        <div
          id="mag"
          className="absolute top-[15%] right-[75%] w-[50%] h-auto flex items-center justify-center rotate-[50deg] z-10"
        >
          <MagnifyingGlass />
        </div>
        <div className="relative z-5 -mt-[10%]">
          <div id="catheter" className="absolute inset-0">
            <CatheterSmall className="w-full h-auto rotate-[18deg] scale-155" />
          </div>
          <div id="catheter2" className="absolute inset-0">
            <Catheter2 className="w-full h-auto rotate-[18deg] scale-155" />
          </div>
          <div id="catheter3" className="absolute inset-0">
            <Catheter3 className="w-full h-auto rotate-[18deg] scale-155" />
          </div>
          <div id="catheter4" className="absolute inset-0">
            <Catheter4 className="w-full h-auto rotate-[18deg] scale-155" />
          </div>
          <div id="catheter5" className="absolute inset-0">
            <Catheter5 className="w-full h-auto rotate-[18deg] scale-155" />
          </div>
          <div id="catheter6" className="absolute inset-0">
            <Catheter6 className="w-full h-auto rotate-[18deg] scale-155" />
          </div>
          <div
            id="catheter7"
            className="absolute inset-0 will-change-transform will-change-opacity"
          >
            <Catheter7 className="w-full h-auto rotate-[18deg] scale-155" />
          </div>

          <div id="catheterZoom" className="absolute inset-0">
            <CatheterZoom className="w-full h-auto rotate-[18deg] -translate-y-[10%] scale-140" />
          </div>
        </div>
        <div className="pt-[80%]"></div>
      </div>
    </>
  );
}
