import { useEffect, useState } from "react";
import { lenisRef } from "../utils/lenisInstance";
import { useBackgroundColor } from "../context/BackgroundColorContext";
import PageTitle from "../components/PageTitle";
import medalVideo from "../assets/output_1.mp4";
import medalSilver from "../assets/medal-silver.webp";

export function Awards() {
  const { setColor } = useBackgroundColor();
  const [videoEnded, setVideoEnded] = useState(false);

  useEffect(() => {
    lenisRef.current?.lenis?.scrollTo(0, { immediate: true });
    setColor("#fafafaff");
  }, [setColor]);

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    if (video.duration - video.currentTime <= 0.7 && !videoEnded) {
      setVideoEnded(true);
    }
  };

  return (
    <div className="text-[#000080]">
      <PageTitle title="Awards" />

      <div className="container mx-auto px-4 py-8">
        <div className="relative w-[50%] max-w-3xl mx-auto">
          <video
            className="w-full rounded-lg"
            autoPlay
            muted
            playsInline
            onTimeUpdate={handleTimeUpdate}
          >
            <source src={medalVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <img
            src={medalSilver}
            alt="Silver Medal"
            className={`absolute top-0 left-0 w-full rounded-lg transform origin-center scale-108 transition-all duration-1000 ${videoEnded ? "opacity-100" : "opacity-0"}`}
          />
        </div>

        <div className="text-center mt-20">
          <p className="text-5xl font-black text-[#000080] drop-shadow-2xl animate-pulse tracking-wider">
            🥳We won the Silver Medal🥳
          </p>
          <div className="mt-4 flex justify-center gap-2">
            <span className="text-5xl animate-bounce">🎉</span>
            <span className="text-5xl animate-bounce delay-100">🏆</span>
            <span className="text-5xl animate-bounce delay-200">✨</span>
          </div>
        </div>
      </div>
    </div>
  );
}
