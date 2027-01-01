import { BallsCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies } from "../allText/technologies";
import useIsTouchDevice from "../hooks/useIsTouchDevice";
import { Suspense, useState, useEffect } from "react";

function Tech() {
  const isTouchDevice = useIsTouchDevice();
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      {windowWidth > 650 || isTouchDevice ? (
        <Suspense
          fallback={
            // Empty tiles keep the page height until the balls are loaded
            <div className="flex flex-row flex-wrap justify-center gap-10">
              {technologies.map((technology) => (
                <div key={technology.name} className="w-28 h-28" />
              ))}
            </div>
          }
        >
          <BallsCanvas />
        </Suspense>
      ) : (
        <div className="flex flex-row flex-wrap justify-center gap-10">
          {technologies.map((technology) => (
            <div
              key={technology.name}
              className="w-32 h-32 rounded-full border-2 border-gray-300 p-5"
            >
              <img
                src={technology.icon}
                alt={`Uzelac Light ${technology.name}`}
                title={`Uzelac Light ${technology.name}`}
                className="w-full"
              />
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default SectionWrapper(Tech, "");
