import { Routes, Route, useNavigate } from "react-router-dom";
import { Ecoli } from "./ecoli";
import { Reactor } from "./reactor";
import { Hydrogel } from "./hydrogel";
import WaterDrop from "../../assets/waterdrop.svg?react";
import EcoliBig from "../../assets/ecoli-big.svg?react";
import ReactorBig from "../../assets/reactor-big.svg?react";
import HydrogelBig from "../../assets/hydrogel-big.svg?react";
import { NextSteps } from "./nextsteps";

function LabNotebookMain() {
  const navigate = useNavigate();
  return (
    <>
      <div className="flex items-center justify-center text-sm md:text-2xl lg:text-4xl font-bold gap-4 mb-10">
        <WaterDrop className="w-15 h-15" />
        <span>Lab Notebook</span>
      </div>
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
    </>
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
      </Routes>
      <NextSteps />
    </div>
  );
}
