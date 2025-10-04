import CardSvg from "../assets/card.svg?react";

import React from "react";

interface CardProps {
  textSvg?: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  showText?: boolean;
  id?: string;
  className?: string;
}

export default function Card({
  textSvg: TextSvg,
  id,
  className,
  showText = true,
}: CardProps) {
  return (
    <div id={id} className={`relative w-full h-auto ${className}`}>
      {/* Card background */}
      <CardSvg className="w-full h-auto" />

      {/* Text overlay (conditionally shown) */}
      <div
        className={`
            absolute inset-0 flex items-center justify-center
            p-[10%]
            transition-opacity duration-1000
            ${showText ? "opacity-100" : "opacity-0"}
        `}
      >
        {TextSvg && <TextSvg className="w-full h-auto" />}
      </div>
    </div>
  );
}
