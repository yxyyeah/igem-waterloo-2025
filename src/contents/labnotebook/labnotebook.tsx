import { Routes, Route, Link } from "react-router-dom";
import { Ecoli } from "./ecoli";
import { Reactor } from "./reactor";
import { Hydrogel } from "./hydrogel";

function LabNotebookMain() {
  return (
    <>
      <h1>Lab Notebook</h1>
      <nav>
        <Link to="ecoli">Ecoli</Link> | <Link to="reactor">Reactor</Link> |{" "}
        <Link to="hydrogel">Hydrogel</Link>
      </nav>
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
    </div>
  );
}
