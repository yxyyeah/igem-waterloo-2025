import { useEffect, useState } from "react";
import { useBackgroundColor } from "../context/BackgroundColorContext";
import { lenisRef } from "../utils/lenisInstance";

export function Attributions() {
  lenisRef.current?.lenis?.scrollTo(0, { immediate: true });
  const { setColor } = useBackgroundColor();
  const [loading, setLoading] = useState(true);
  const teamID = import.meta.env.VITE_TEAM_ID;

  useEffect(() => {
    setColor("#BFDBFE"); // background color for wrapper
  }, [setColor]);

  useEffect(() => {
    function listenToIframeHeight(e: MessageEvent) {
      if (e.origin === "https://teams.igem.org") {
        try {
          const { type, data } = JSON.parse(e.data);
          if (type === "igem-attribution-form") {
            const element = document.getElementById("igem-attribution-form");
            if (element) {
              element.style.height = `${data + 100}px`;
            }
          }
        } catch {
          // ignore non-JSON messages
        }
      }
    }
    window.addEventListener("message", listenToIframeHeight);
    return () => {
      window.removeEventListener("message", listenToIframeHeight);
    };
  }, []);

  return (
    <div className="relative bg-lightblue min-h-screen">
      {/* Loader */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-blue-200 z-10">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <span className="ml-2 text-gray-600">Loading...</span>
        </div>
      )}

      <div className="row mt-4 relative">
        {/* Lightblue background behind the iframe */}
        <div className="absolute inset-0 bg-blue-200 pointer-events-none" />

        <iframe
          id="igem-attribution-form"
          className="relative bg-transparent"
          style={{
            width: "100%",
            backgroundColor: "transparent",
            border: "none",
          }}
          src={`https://teams.igem.org/wiki/${teamID}/attributions`}
          onLoad={() => setLoading(false)}
        />
      </div>
    </div>
  );
}
