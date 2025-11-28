import CardSvg from "../assets/card.svg";

interface CardProps {
  textSvg?: string;
  showText?: boolean;
  id?: string;
  className?: string;
}

export default function Card({
  textSvg,
  id,
  className,
  showText = true,
}: CardProps) {
  return (
    <div id={id} className={`relative w-full h-auto ${className}`}>
      {/* Card background */}
      <img src={CardSvg} alt="Card Background" className="w-full h-auto" />

      {/* Text overlay (conditionally shown) */}
      <div
        className={`
            absolute inset-0 flex items-center justify-center
            p-[10%]
            transition-opacity duration-1000
            ${showText ? "opacity-100" : "opacity-0"}
        `}
      >
        {textSvg && (
          <img src={textSvg} alt="Card Text" className="w-full h-auto" />
        )}
      </div>
    </div>
  );
}
