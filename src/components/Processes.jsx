import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: 1,
    title: "Discovery & Planning",
    description:
      "We analyze your ideas, understand business goals, and create a clear project roadmap to set a solid foundation.",
  },
  {
    number: 2,
    title: "Design & Prototype",
    description:
      "Our team brings concepts to life with interactive prototypes and high-fidelity designs tailored for user experience.",
  },
  {
    number: 3,
    title: "Development & Testing",
    description:
      "We code robust solutions and rigorously test every component for quality, security, and performance.",
  },
  {
    number: 4,
    title: "Deployment & Support",
    description:
      "We launch your product and provide ongoing support, ensuring smooth operation and continuous improvement.",
  },
];

const Processes = () => {
  const cardRefs = useRef([]);
  const lineRefs = useRef([]);

  useEffect(() => {
    cardRefs.current.forEach((card, idx) => {
      if (card) {
        gsap.fromTo(
          card,
          { opacity: 0, y: 60, scale: 0.93 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            delay: idx * 0.25,
            ease: "expo.out",
            scrollTrigger: {
              trigger: card,
              start: "top 72%",
            },
          }
        );
      }
    });

    lineRefs.current.forEach((line, idx) => {
      if (line) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 0.7,
            delay: idx * 0.3 + 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: line,
              start: "top 82%",
            },
            transformOrigin: "top",
          }
        );
      }
    });
  }, []);

  // Animated background particles/waves
  // For brevity, just a simple animated SVG is used.
  // Replace with more advanced particles or animated waves as needed.
  return (
    <section
      id="processes"
      className="relative py-20 px-4 overflow-hidden"
      style={{
        background:
          "linear-gradient(110deg, #23153a 15%, #3d2177 69%, #7f2ec8 120%)",
        minHeight: "100vh",
      }}
    >
      {/* Moving particles: you can use canvas, SVG, or a library here */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <svg width="100%" height="100%" className="absolute opacity-60" style={{ filter: "blur(8px)" }}>
          <circle cx="18%" cy="22%" r="34" fill="#b993fa" opacity="0.34">
            <animate attributeName="cy" values="21%;25%;22%" dur="5s" repeatCount="indefinite" />
          </circle>
          <circle cx="80%" cy="70%" r="45" fill="#e765cf" opacity="0.28">
            <animate attributeName="cx" values="79%;83%;80%" dur="7s" repeatCount="indefinite" />
          </circle>
          <circle cx="43%" cy="63%" r="28" fill="#dd67ff" opacity="0.23">
            <animate attributeName="cy" values="63%;69%;62%" dur="4.5s" repeatCount="indefinite" />
          </circle>
        </svg>
        {/* Optional: Add more complex animated SVG blobs/lines or a particle.js integration */}
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-4xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-8 drop-shadow-[0_2px_18px_rgba(120,60,200,.15)] text-center">
          Our Development Process
        </h2>
        <div className="flex flex-col gap-0 w-full items-center">

          {steps.map((step, idx) => (
            <React.Fragment key={step.number}>
              {/* Step Card */}
              <div
                ref={el => cardRefs.current[idx] = el}
                className="relative flex w-full sm:w-4/5 mb-2"
              >
                <div
                  className="flex-shrink-0 mx-auto sm:mx-0"
                  style={{ zIndex: 2 }}
                >
                  {/* Glowing Gradient Badge */}
                  <div
                    className={`w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-br from-pink-500 via-fuchsia-600 to-purple-600 shadow-xl
                      border-[4px] border-white/10 transition-transform transition-shadow
                      animate-pulse
                    `}
                    style={{
                      boxShadow: "0 0 40px 10px #da61ff88, 0 0 11px 3px #9c2fff65",
                      animationDelay: `${0.1 * idx}s`,
                    }}
                  >
                    <span className="text-white text-2xl font-bold">{step.number}</span>
                  </div>
                </div>
                <div
                  className="flex-1 ml-6 bg-gradient-to-tr from-[#342366e0] via-[#4b2672ac] to-[#712688c4] rounded-3xl p-7 shadow-lg
                  transition-transform transition-shadow duration-300 hover:scale-105 hover:shadow-[0_0_0_2px_#e765cf55] hover:border-pink-500
                  border border-white/10"
                  style={{
                    minHeight: 80,
                    transition: "transform 0.24s cubic-bezier(.22,1,.36,1), box-shadow 0.28s",
                  }}
                >
                  <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-base md:text-lg text-gray-300 font-medium">{step.description}</p>
                </div>
              </div>
              {/* Animated line, except after last step */}
              {idx < steps.length - 1 && (
                <div className="w-1 flex flex-col items-center mx-auto mb-2">
                  <div
                    ref={el => lineRefs.current[idx] = el}
                    className="h-16 rounded-full w-1 bg-gradient-to-b from-purple-400 via-pink-400 to-pink-600 opacity-80"
                    style={{
                      transform: "scaleY(0)",
                      transformOrigin: "top",
                      transition: "box-shadow 0.4s",
                      boxShadow: "0 0 18px 0 #c43affa0",
                    }}
                  />
                </div>
              )}
            </React.Fragment>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Processes;
