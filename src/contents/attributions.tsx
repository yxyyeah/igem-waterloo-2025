import { useEffect, useState } from "react";
import { useBackgroundColor } from "../context/BackgroundColorContext";

export function Attributions() {
  const { setColor } = useBackgroundColor();
  const [loading, setLoading] = useState(true); // state for iframe loading
  const teamID = import.meta.env.VITE_TEAM_ID;

  useEffect(() => {
    setColor("#FFFFFF"); // set to white background
  }, [setColor]);

  useEffect(() => {
    function listenToIframeHeight(e: MessageEvent) {
      if (e.origin === "https://teams.igem.org") {
        const { type, data } = JSON.parse(e.data);
        if (type === "igem-attribution-form") {
          const element = document.getElementById("igem-attribution-form");
          if (element) {
            element.style.height = `${data + 100}px`;
          }
        }
      }
    }
    window.addEventListener("message", listenToIframeHeight);
    return () => {
      window.removeEventListener("message", listenToIframeHeight);
    };
  }, []);

  return (
    <div className="bg-white relative">
      {/* Loader */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white z-10">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <span className="ml-2 text-gray-600">Loading...</span>
        </div>
      )}

      <div className="row mt-4">
        <iframe
          style={{ width: "100%" }}
          id="igem-attribution-form"
          src={`https://teams.igem.org/wiki/${teamID}/attributions`}
          onLoad={() => setLoading(false)} // hide loader when iframe finishes loading
        />
      </div>
    </div>
  );
}
