import React from "react";
import "./FloatingTrail.css";

interface FloatingTrailProps {
  icon: React.ReactNode;
  count?: number;
  speed?: number;  // duration in seconds for the entire group to scroll fully
  size?: number;   // width/height of each icon
  gap?: number;    // horizontal gap in px between icons
}

export default function FloatingTrail({
  icon,
  count = 10,
  speed = 20,
  size = 40,
  gap = 20,
}: FloatingTrailProps) {
  // Total width = icon width + gap * count, used for animation distance
  const totalWidth = count * (size + gap);

  return (
    <div className="floating-trail-wrapper">
      <div
        className="floating-trail-group"
        style={{
          animationDuration: `${speed}s`,
          width: `${totalWidth}px`,
          gap: `${gap}px`,
        }}
      >
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className="floating-trail-item"
            style={{
              width: size,
              height: size,
            }}
          >
            {icon}
          </div>
        ))}
      </div>
    </div>
  );
}
