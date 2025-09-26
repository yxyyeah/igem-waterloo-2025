import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Route, Routes } from "react-router-dom";
import { getPathMapping, stringToSlug } from "../../utils";
import { useEffect, useRef } from "react";
import { Navbar } from "../../components/navbar/Navbar";
import { Header } from "../../components/Header";
import { NotFound } from "../../components/NotFound";
import { Footer } from "../../components/Footer";
import { ReactLenis } from "lenis/react";
import type { LenisRef } from "lenis/react";
import "lenis/dist/lenis.css";
import gsap from "gsap";

const App = () => {
  const pathMapping = getPathMapping();
  const currentPath =
    location.pathname
      .split(`${stringToSlug(import.meta.env.VITE_TEAM_NAME)}`)
      .pop() || "/";

  // Set Page Title
  const title =
    currentPath in pathMapping ? pathMapping[currentPath].title : "Not Found";

  useEffect(() => {
    document.title = `${title || ""} | ${import.meta.env.VITE_TEAM_NAME} - iGEM ${import.meta.env.VITE_TEAM_YEAR}`;
  }, [title]);

  const lenisRef = useRef<LenisRef | null>(null);

  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }

    gsap.ticker.add(update);

    return () => gsap.ticker.remove(update);
  }, []);

  return (
    <>
      <ReactLenis root options={{ autoRaf: false }} ref={lenisRef} />
      <div
        className="px-0 font-display"
        style={{
          minHeight: "100vh",
          paddingTop: "100px",
          borderRadius: "12px 12px 0 0",
          background: "#112031",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      >
        {/* Navigation */}
        <Navbar />

        {/* Header and PageContent */}
        <Routes>
          {Object.entries(pathMapping).map(
            ([path, { component: Component }]) => {
              // if this path is the lab-notebook one, append /*
              const needsNested =
                path === "/waterloo/lab-notebook" ||
                path.endsWith("/lab-notebook");

              return (
                <Route
                  key={path}
                  path={needsNested ? `${path}/*` : path}
                  element={
                    <div className="container">
                      <Component />
                    </div>
                  }
                />
              );
            },
          )}
          <Route
            path="*"
            element={
              <>
                <Header
                  title="Not Found"
                  lead="The requested URL was not found on this server."
                />
                <NotFound />
              </>
            }
          />
        </Routes>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
};

export default App;
