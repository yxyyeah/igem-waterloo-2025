// types.ts
export type Person = {
  name: string;
  photo: string; // URL or local path to image
  lead?: boolean; // Optional: indicates if the person is a lead
};

import React, { useRef, useEffect } from "react";

export function PersonCard({ name, photo, lead = false }: Person) {
  const cardRef = useRef<HTMLDivElement>(null); // outer card tilt
  const frameRef = useRef<HTMLDivElement>(null); // inner glowing frame tilt
  const requestRef = useRef<number | null>(null);

  const rotateX = useRef(0);
  const rotateY = useRef(0);

  useEffect(() => {
    const card = cardRef.current;
    const frame = frameRef.current;
    if (!card || !frame) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const midX = rect.width / 2;
      const midY = rect.height / 2;

      // ±10° for card
      rotateY.current = ((x - midX) / midX) * 10;
      rotateX.current = -((y - midY) / midY) * 10;

      if (!requestRef.current) {
        requestRef.current = requestAnimationFrame(updateTransform);
      }
    };

    const handleMouseLeave = () => {
      rotateX.current = 0;
      rotateY.current = 0;
      if (!requestRef.current) {
        requestRef.current = requestAnimationFrame(updateTransform);
      }
    };

    const updateTransform = () => {
      if (card && frame) {
        // outer card: ±10
        card.style.transform = `rotateX(${rotateX.current}deg) rotateY(${rotateY.current}deg)`;

        // inner frame: amplify tilt by 2 (±20)
        frame.style.transform = `rotateX(${rotateX.current * 2}deg) rotateY(${rotateY.current * 2}deg)`;
      }
      requestRef.current = null;
    };

    card.addEventListener("mousemove", handleMouseMove);
    card.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      card.removeEventListener("mousemove", handleMouseMove);
      card.removeEventListener("mouseleave", handleMouseLeave);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  return (
    <div className="group [perspective:1000px] w-full aspect-square">
      {/* Outer wrapper tilts ±10 */}
      <div
        ref={cardRef}
        className="relative flex items-center justify-center w-full h-full 
                   transition-transform duration-150 ease-out"
      >
        {/* Inner content tilts ±20 */}
        <div
          ref={frameRef}
          className="relative flex flex-col items-center bg-white/10 p-4 rounded-xl shadow-lg w-full h-full
                     transition-transform duration-150 ease-out
                     hover:shadow-[0_25px_50px_rgba(255,255,255,0.25),0_15px_35px_rgba(0,0,0,0.7)]"
        >
          {/* Inner glowing frame */}
          <div className="absolute inset-0 rounded-xl border border-white/20 shadow-[inset_0_0_25px_rgba(255,255,255,0.15)] pointer-events-none"></div>

          {/* Photo */}
          <img
            src={photo}
            alt={name}
            className={`relative z-10 w-[80%] aspect-square object-cover rounded-2xl border-4 border-white/30 mb-3 
            shadow-[0_12px_25px_rgba(0,0,0,0.5)]
            transition-transform duration-500 ease-in-out
            group-hover:scale-110
            ${
              name === "Brian Ingalls" ||
              name === "Marc Aucoin" ||
              name === "Trevor Charles" ||
              name === "Valerie Ward"
                ? "object-[50%_20%]"
                : ""
            }`}
          />

          {/* Name */}
          <div className="text-lg font-semibold text-[#000080] text-center drop-shadow-[0_4px_8px_rgba(255,255,255,0.7)]">
            {name}
          </div>

          {/* Tags */}
          {lead && (
            <div className="mt-1 px-2 py-1 text-xs font-bold rounded-full text-[#6495ED] bg-white/5 shadow-inner">
              Lead
            </div>
          )}
          {name === "Madison Thomas" && (
            <div className="mt-1 px-2 py-1 text-xs font-bold rounded-full text-[#6495ED] bg-white/5 shadow-inner">
              Student Advisor
            </div>
          )}
          {name === "Brian Ingalls" && (
            <div className="mt-1 px-2 py-1 text-xs font-bold rounded-full text-[#6495ED] bg-white/5 shadow-inner">
              Applied Mathematics
            </div>
          )}
          {name === "Marc Aucoin" && (
            <div className="mt-1 px-2 py-1 text-xs font-bold rounded-full text-[#6495ED] bg-white/5 shadow-inner">
              Chemical Engineering
            </div>
          )}
          {name === "Trevor Charles" && (
            <div className="mt-1 px-2 py-1 text-xs font-bold rounded-full text-[#6495ED] bg-white/5 shadow-inner">
              Biology
            </div>
          )}
          {name === "Valerie Ward" && (
            <div className="mt-1 px-2 py-1 text-xs font-bold rounded-full text-[#6495ED] bg-white/5 shadow-inner">
              Chemical Engineering
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
