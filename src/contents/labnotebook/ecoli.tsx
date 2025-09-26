import { useNavigate } from "react-router-dom";
import WaterDrop from "../../assets/waterdrop.svg?react";
import EcoliPetriDish from "../../assets/ecoli-petri-dish-whole.svg?react";
import "./ecoli.css";

export function Ecoli() {
  const navigate = useNavigate();
  return (
    <>
      <div className="relative flex flex-col items-center justify-center">
        <button
          onClick={() => navigate("/lab-notebook")}
          className="absolute top-4 left-4 text-xs px-3 py-1 rounded bg-gray-700 text-white hover:bg-gray-600"
          aria-label="Back to Lab Notebook"
        >
          &lt; Back
        </button>

        <div className="flex items-center justify-center text-4xl font-bold gap-4">
          <WaterDrop className="w-15 h-15" />
          <span>E. coli Transformation & Cultivation</span>
        </div>
      </div>
      <div className="flex justify-center p-[10%] pt-[6%] relative">
        <EcoliPetriDish />
        {/* Invisible clickable regions */}
        <div
          className="absolute top-[6.5%] left-[14.5%] w-[20%] h-[15%]  opacity-50 cursor-pointer 
             rounded-lg shadow-[0_0_20px_10px_rgba(59,130,246,0.6)] hover:shadow-[0_0_25px_15px_rgba(59,130,246,0.8)] active:shadow-[0_0_25px_15px_rgba(59,130,246,0.8)] transition-all duration-300"
          onClick={() => console.log("Region 1 clicked")}
        />
        <div
          className="absolute top-[10.5%] left-[66.5%] w-[20%] h-[15%]  opacity-50 cursor-pointer 
             rounded-lg shadow-[0_0_20px_10px_rgba(59,130,246,0.6)] hover:shadow-[0_0_25px_15px_rgba(59,130,246,0.8)] active:shadow-[0_0_25px_15px_rgba(59,130,246,0.8)] transition-all duration-300"
          onClick={() => console.log("Region 2 clicked")}
        />
        <div
          className="absolute top-[61.5%] left-[70.5%] w-[20%] h-[15%]  opacity-50 cursor-pointer 
             rounded-lg shadow-[0_0_20px_10px_rgba(59,130,246,0.6)] hover:shadow-[0_0_25px_15px_rgba(59,130,246,0.8)] active:shadow-[0_0_25px_15px_rgba(59,130,246,0.8)] transition-all duration-300"
          onClick={() => console.log("Region 3 clicked")}
        />
        <div
          className="absolute top-[69%] left-[13.5%] w-[20%] h-[15%]  opacity-50 cursor-pointer 
             rounded-lg shadow-[0_0_20px_10px_rgba(59,130,246,0.6)] hover:shadow-[0_0_25px_15px_rgba(59,130,246,0.8)] active:shadow-[0_0_25px_15px_rgba(59,130,246,0.8)] transition-all duration-300"
          onClick={() => console.log("Region 4 clicked")}
        />
        <div
          className="absolute top-[39.5%] left-[14%] w-[20%] h-[15%]  opacity-50 cursor-pointer 
             rounded-lg shadow-[0_0_20px_10px_rgba(59,130,246,0.6)] hover:shadow-[0_0_25px_15px_rgba(59,130,246,0.8)] active:shadow-[0_0_25px_15px_rgba(59,130,246,0.8)] transition-all duration-300"
          onClick={() => console.log("Region 5 clicked")}
        />
      </div>
    </>
  );
}
