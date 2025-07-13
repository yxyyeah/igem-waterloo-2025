import { useEffect, useState, useRef } from "react";
import "./Typewriter.css";

export interface TypewriterProps {
  text: string;
  speed?: number;
  loop?: boolean;
  cursor?: boolean;
  cursorChar?: string;
  className?: string;
  retype?: boolean; // If true, will retype the text when entering the viewport
}

export default function Typewriter({
  text,
  speed = 100,
  loop = false,
  cursor = true,
  cursorChar = "|",
  className = "",
  retype = false,
}: TypewriterProps) {
  const [displayedText, setDisplayedText] = useState<string>("");
  const [index, setIndex] = useState<number>(0);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else if (!loop && retype) {
          // Optional: reset if not looping and scrolled out of view
          setIsVisible(false);
          setDisplayedText("");
          setIndex(0);
        }
      },
      { threshold: 0.1 },
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, [loop]);

  useEffect(() => {
    if (!isVisible) return;

    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text.charAt(index));
        setIndex((prev) => prev + 1);
      }, speed);
      return () => clearTimeout(timeout);
    } else if (loop) {
      const restartTimeout = setTimeout(() => {
        setDisplayedText("");
        setIndex(0);
      }, 1000);
      return () => clearTimeout(restartTimeout);
    }
  }, [index, text, speed, loop, isVisible]);

  return (
    <span ref={containerRef} className={`typewriter-text ${className}`}>
      {displayedText}
      {cursor && <span className="typewriter-cursor">{cursorChar}</span>}
    </span>
  );
}
