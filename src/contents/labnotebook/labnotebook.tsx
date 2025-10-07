import { Routes, Route, useNavigate } from "react-router-dom";
import { Ecoli } from "./ecoli";
import { Reactor } from "./reactor";
import { Hydrogel } from "./hydrogel";
import EcoliBig from "../../assets/ecoli-big.svg?react";
import ReactorBig from "../../assets/reactor-big.svg?react";
import HydrogelBig from "../../assets/hydrogel-big.svg?react";
import NextStepsButton from "../../assets/next-steps.svg?react";
import { NextSteps } from "./nextsteps";
import PageTitle from "../../components/PageTitle";
import { lenisRef } from "../../utils/lenisInstance";
import { useBackgroundColor } from "../../context/BackgroundColorContext";
import { useEffect } from "react";

function LabNotebookMain() {
  const { setColor } = useBackgroundColor();
  useEffect(() => {
    setColor("#112031");
  }, [setColor]);
  const navigate = useNavigate();
  lenisRef.current?.lenis?.scrollTo(0, { immediate: true });
  return (
    <div className="text-gray-200">
      <PageTitle title="Lab Notebook" />
      <div
        className="flex flex-col px-[10%] py-[5%] cursor-pointer border-5 rounded-full border-transparent hover:border-blue-400 hover:shadow-[0_0_20px_5px_rgba(59,130,246,0.5)] transition-all"
        onClick={() => navigate("/lab-notebook/ecoli")}
      >
        <EcoliBig />
      </div>
      <div
        className="flex flex-col px-[10%] py-[5%] cursor-pointer border-5 rounded-full border-transparent hover:border-blue-400 hover:shadow-[0_0_20px_5px_rgba(59,130,246,0.5)] transition-all"
        onClick={() => navigate("/lab-notebook/reactor")}
      >
        <ReactorBig />
      </div>
      <div
        className="flex flex-col px-[10%] py-[5%] cursor-pointer border-5 rounded-full border-transparent hover:border-blue-400 hover:shadow-[0_0_20px_5px_rgba(59,130,246,0.5)] transition-all"
        onClick={() => navigate("/lab-notebook/hydrogel")}
      >
        <HydrogelBig />
      </div>
      <div
        className="flex flex-col px-[10%] py-[5%] cursor-pointer border-5 rounded-full border-transparent hover:border-blue-400 hover:shadow-[0_0_20px_5px_rgba(59,130,246,0.5)] transition-all"
        onClick={() => navigate("/lab-notebook/nextsteps")}
      >
        <NextStepsButton className="w-auto h-auto" />
        {/* <NextStepsButton /> */}
      </div>
    </div>
  );
}

export function LabNotebook() {
  return (
    <div className="text-white">
      <Routes>
        {/* default view for /lab-notebook */}
        <Route index element={<LabNotebookMain />} />

        {/* subpages */}
        <Route path="ecoli" element={<Ecoli />} />
        <Route path="reactor" element={<Reactor />} />
        <Route path="hydrogel" element={<Hydrogel />} />
        <Route path="nextsteps" element={<NextSteps />} />
      </Routes>
    </div>
  );
}
