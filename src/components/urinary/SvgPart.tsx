import { useState } from "react";
import "./SvgPart.css";

interface SvgPartProps {
  id: string;
  children: React.ReactNode; // the SVG path/group
  onHover?: () => void;
  complexEffect?: boolean;
  replacementContent?: React.ReactNode;
}

export default function SvgPart({
  id,
  children,
  complexEffect = false,
  replacementContent,
}: SvgPartProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <g
      id={id}
      className={`svg-part ${hovered ? "hovered" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {complexEffect && hovered ? (
        replacementContent
      ) : (
        children
      )}
    </g>
  );
}
