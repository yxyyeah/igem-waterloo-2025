import { useEffect, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Card from "../components/card";
import CautisText from "../assets/CautisText.svg";
import UrinarySystem from "../assets/urinarysystem.svg";
import textSvg from "../assets/sampletext.svg";
import leftTextSvg from "../assets/risingtext.svg";
import rightTextSvg from "../assets/righttext.svg";
import MagnifyingGlass from "../assets/magnifyingGlass.svg";
import CatheterSmall from "../assets/catheterSmall.svg";
import CatheterZoom from "../assets/catheterZoom.svg";
import Catheter2 from "../assets/Catheter2.svg";
import Catheter3 from "../assets/Catheter3.svg";
import Catheter4 from "../assets/Catheter4.svg";
import Catheter5 from "../assets/Catheter5.svg";
import Catheter6 from "../assets/Catheter6.svg";
import Catheter7 from "../assets/Catheter7.svg";
import Plaque from "../assets/plaque.svg";
import { SvgCarousel } from "../components/SvgCarousel";
import OurSolution from "../assets/oursolution.svg";
import WhiteBg from "../assets/whitebg.svg?react";
import Shield from "../assets/shield.svg";

import { useBackgroundColor } from "../context/BackgroundColorContext";
import CatheterNew from "../assets/catheternew.svg";
import FinalText from "../assets/finaltext.svg";
import PlusPlus from "../assets/plusplus.svg";
import Phage from "../assets/phage.svg";
import FinalWord from "../assets/finalword.svg";
import { useNavigate } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

export function Home() {
  const navigate = useNavigate();
  const { setColor } = useBackgroundColor();
  useEffect(() => {
    setColor("#112031");
  }, [setColor]);
  const dev = false;
  const [showCard1, setShowCard1] = useState(false);
  const [showCard2, setShowCard2] = useState(false);
  const [showCard3, setShowCard3] = useState(false);

  useGSAP(() => {
    // Kill all existing ScrollTriggers to prevent conflicts
    ScrollTrigger.getAll().forEach((st) => st.kill());

    // Refresh ScrollTrigger after a brief delay to recalculate positions
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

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
      )
      .fromTo(
        "#plaque",
        { opacity: 0 },
        {
          opacity: 1,
          scale: 0.7,
          duration: 3,
          ease: "power1.inOut",
          force3D: true,
        },
        "<0.25",
      );
    ScrollTrigger.create({
      id: "mag",
      animation: tl_mag,
      trigger: "#scroll-container",
      start: () => cardAnimationST.end - window.innerHeight * 0.1,
      toggleActions: "play none none reset",
      markers: dev,
    });

    const tl_3 = gsap.timeline();
    tl_3
      .to("#catheternew1", {
        opacity: 1,
        duration: 1,
        scale: 3,
        x: "-25%",
        ease: "power2.inOut",
        force3D: true,
      })
      .fromTo(
        "#finaltext",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1,
          ease: "power2.inOut",
          force3D: true,
        },
        "<1",
      )
      .fromTo(
        "#plusplus",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1,
          ease: "power2.inOut",
          force3D: true,
        },
        "<1",
      );
    ScrollTrigger.create({
      id: "catheternew",
      animation: tl_3,
      trigger: "#catheternew",
      start: "top 15%",
      end: "+=200%",
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      toggleActions: "play none none reset",
      markers: dev,
    });

    const tl_4 = gsap.timeline();
    tl_4.fromTo(
      "#shield1",
      { opacity: 1, scale: 1.3 },
      {
        opacity: 0.3,
        duration: 1,
        scale: 0.5,
        ease: "power2.inOut",
        force3D: true,
      },
    );
    ScrollTrigger.create({
      id: "shield1111",
      animation: tl_4,
      trigger: "#shield1",
      start: "top 150%",
      scrub: 1,
      anticipatePin: 1,
      toggleActions: "play none none reset",
      markers: dev,
    });

    const tl_5 = gsap.timeline();
    tl_5.fromTo(
      "#phage",
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1,
        ease: "power2.inOut",
        force3D: true,
      },
    );
    ScrollTrigger.create({
      id: "phage111",
      animation: tl_5,
      trigger: "#phage",
      start: "top 160%",
      scrub: 1,
      anticipatePin: 1,
      toggleActions: "play none none reset",
      markers: dev,
    });

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  });

  return (
    <>
      <div className="flex flex-row">
        <div className="basis-4/9 place-self-center">
          <img src={CautisText} alt="Cautis Text" className="w-full h-auto" />
        </div>
        <div className="basis-5/9">
          <img
            src={UrinarySystem}
            alt="Urinary System"
            className="w-full h-auto"
          />
        </div>
      </div>

      <div id="scroll-container">
        <div className="flex flex-row relative pt-[10%] pb-[50%]">
          <Card
            id="card1"
            className="rotate-[-15deg] translate-x-[25%] scale-120 w-full h-auto"
            textSvg={leftTextSvg}
            showText={showCard1}
          />
          <Card
            id="card2"
            className="-translate-y-[12%] scale-120 w-full h-auto"
            textSvg={textSvg}
            showText={showCard2}
          />
          <Card
            id="card3"
            className="rotate-[15deg] -translate-x-[25%] scale-120 w-full h-auto"
            textSvg={rightTextSvg}
            showText={showCard3}
          />
        </div>
        <div
          id="mag"
          className="absolute top-[15%] right-[75%] w-[50%] h-auto flex items-center justify-center rotate-[50deg] z-10"
        >
          <img
            src={MagnifyingGlass}
            alt="Magnifying Glass"
            className="w-full h-auto"
          />
        </div>
        <div className="relative z-5 -mt-[10%]">
          <div
            id="catheter"
            className="absolute inset-0 will-change-transform will-change-opacity"
          >
            <img
              src={CatheterSmall}
              alt="Catheter Small"
              className="w-full h-auto rotate-[18deg] scale-155"
            />
          </div>
          <div
            id="catheter2"
            className="absolute inset-0 will-change-transform will-change-opacity"
          >
            <img
              src={Catheter2}
              alt="Catheter 2"
              className="w-full h-auto rotate-[18deg] scale-155"
            />
          </div>
          <div
            id="catheter3"
            className="absolute inset-0 will-change-transform will-change-opacity"
          >
            <img
              src={Catheter3}
              alt="Catheter 3"
              className="w-full h-auto rotate-[18deg] scale-155"
            />
          </div>
          <div
            id="catheter4"
            className="absolute inset-0 will-change-transform will-change-opacity"
          >
            <img
              src={Catheter4}
              alt="Catheter 4"
              className="w-full h-auto rotate-[18deg] scale-155"
            />
          </div>
          <div
            id="catheter5"
            className="absolute inset-0 will-change-transform will-change-opacity"
          >
            <img
              src={Catheter5}
              alt="Catheter 5"
              className="w-full h-auto rotate-[18deg] scale-155"
            />
          </div>
          <div
            id="catheter6"
            className="absolute inset-0 will-change-transform will-change-opacity"
          >
            <img
              src={Catheter6}
              alt="Catheter 6"
              className="w-full h-auto rotate-[18deg] scale-155"
            />
          </div>
          <div
            id="catheter7"
            className="absolute inset-0 will-change-transform will-change-opacity"
          >
            <img
              src={Catheter7}
              alt="Catheter 7"
              className="w-full h-auto rotate-[18deg] scale-155"
            />
          </div>

          <div
            id="catheterZoom"
            className="absolute inset-0 will-change-transform will-change-opacity"
          >
            <img
              src={CatheterZoom}
              alt="Catheter Zoom"
              className="w-full h-auto rotate-[18deg] -translate-y-[10%] scale-140"
            />
          </div>
          <div
            id="plaque"
            className="absolute inset-0 will-change-transform will-change-opacity"
          >
            <img
              src={Plaque}
              alt="Plaque"
              className="w-full h-auto rotate-[25deg] translate-y-[10%]"
            />
          </div>
        </div>
        <div className="pt-[80%]"></div>
      </div>

      <SvgCarousel />
      <div className="relative" id="longtextscroll">
        <img
          src={OurSolution}
          alt="Our Solution"
          className="w-full h-full mt-[20%] p-[10%]"
        />
        <img
          src="https://static.igem.wiki/teams/5572/public/image/longtext.svg"
          alt="Long Text"
          className="absolute w-full h-full -mt-[40%]"
        />
        <WhiteBg className="-mx-[27%] w-[140vw] h-full z-0 -mt-[10%]" />
        <img
          src={Shield}
          alt="Shield"
          className="absolute top-[40%] w-full h-auto will-change-transform will-change-opacity"
          id="shield1"
        />
        <img
          src={Shield}
          alt="Shield"
          className="absolute top-[64%] w-full h-auto"
          id="shield2"
        />
        <img
          src={Phage}
          alt="Phage"
          className="absolute top-[63%] w-full h-auto will-change-opacity scale-70"
          id="phage"
        />
      </div>
      <div className="relative mt-[20%] mb-[60%]" id="catheternew">
        <img
          src={CatheterNew}
          alt="Catheter New"
          className="w-full h-auto scale-190 will-change-transform will-change-opacity"
          id="catheternew1"
        />
        <img
          src={FinalText}
          alt="Final Text"
          className="absolute top-[10%] w-full h-auto scale-60 will-change-transform will-change-opacity"
          id="finaltext"
        />
        <img
          src={PlusPlus}
          alt="Plus Plus"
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

      <img
        src={FinalWord}
        alt="Final Word"
        className="w-full h-auto mb-[20%] cursor-pointer rounded hover-bounce will-change-transform"
        onClick={() => navigate("/design")}
      />
    </>
  );
}
