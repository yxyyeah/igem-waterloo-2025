import { useEffect, useRef, useState } from "react";
import Typewriter, { TypewriterProps } from "./Typewriter";

export default function TypewriterContainer({
  text,
  speed = 100,
  loop = false,
  cursor = true,
  cursorChar = "|",
  className = "",
  retype = false,
}: TypewriterProps) {
  const ghostRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>(0);

  useEffect(() => {
    if (ghostRef.current) {
      const h = ghostRef.current.offsetHeight;
      setHeight(h);
    }
  }, [text]);

  return (
    <>
      {/* Invisible div to calculate height */}
      <div
        ref={ghostRef}
        style={{
          position: "absolute",
          visibility: "hidden",
          whiteSpace: "pre-wrap",
          fontFamily: "monospace",
          width: "75%",
        }}
        className="p-3"
      >
        {text}
      </div>

      {/* Visible typewriter container */}
      <div style={{ height: height * 1.2 }}>
        <Typewriter
          text={text}
          speed={speed}
          loop={loop}
          cursor={cursor}
          cursorChar={cursorChar}
          className={className}
          retype={retype}
        />
      </div>
    </>
  );
}
