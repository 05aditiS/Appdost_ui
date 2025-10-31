import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    name: "DeepFake Detection",
    subtitle: "AI/ML Summer Internship Project",
    description:
      "Advanced deep learning model for detecting manipulated media using computer vision and neural networks. Summer internship research project.",
    badges: ["AI/ML", "Jupyter"],
    github: "#",
    color: "from-[#8367c7] via-[#6e72fc] to-[#2b5876]",
    logo: "🤖",
  },
  {
    name: "NooBot",
    subtitle: "Intelligent Python Automation Bot",
    description:
      "Smart automation built with Python for task scheduling, data processing, and workflow automation.",
    badges: ["Python", "Automation"],
    github: "#",
    color: "from-[#2ef2bc] via-[#5edfff] to-[#16bffd]",
    logo: "⚙️",
  },
  {
    name: "EduTools",
    subtitle: "Educational Web Platform",
    description:
      "Collection of tools and utilities for students & teachers. Interactive learning resources.",
    badges: ["HTML/CSS", "Education"],
    github: "#",
    color: "from-[#fc67fa] via-[#f4c4f3] to-[#f7971e]",
    logo: "📚",
  },
  {
    name: "DialogFlow Chatbot",
    subtitle: "AI NLP Assistant",
    description:
      "Google's DialogFlow-powered chatbot for customer support and NLP.",
    badges: ["DialogFlow", "NLP"],
    github: "#",
    color: "from-[#32f5c8] via-[#70e1f5] to-[#ffd6e0]",
    logo: "💬",
  },
];

const CardBackPattern = () => (
  <svg
    viewBox="0 0 160 110"
    fill="none"
    className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
  >
    <rect x="30" y="30" width="100" height="50" rx="25" stroke="#fff" strokeWidth="1.2" />
    <path d="M17 90 Q80 20 143 90" stroke="#b3aaff" strokeWidth="1" fill="none" />
    <path d="M80 100 L80 10" stroke="#cbb7ff" strokeWidth="1" strokeDasharray="5 4" />
  </svg>
);

const Osproject = () => {
  const cardsRef = useRef([]);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight}`, // pin for 1 viewport height only
          pin: true,
          pinSpacing: true,
          scrub: false,
          id: "osproject-flip",
        },
      });

      cardsRef.current.forEach((el, i) => {
        timeline.to(
          el,
          {
            rotateY: 180,
            duration: 1,
            ease: "power3.inOut",
            delay: i * 0.3,
          },
          i * 0.3
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    cardsRef.current.forEach((card) => {
      card?.addEventListener("mouseenter", () => {
        if (card.style.transform && card.style.transform.includes("180deg")) {
          gsap.to(card, {
            scale: 1.04,
            boxShadow: "0 8px 48px 6px #ec78ff99",
            duration: 0.22,
          });
        }
      });
      card?.addEventListener("mouseleave", () => {
        gsap.to(card, {
          scale: 1,
          boxShadow: "0 4px 32px 0 #d4ccb688",
          duration: 0.24,
        });
      });
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="osprojects"
      className="relative bg-white py-12 px-6"
      style={{ scrollMarginTop: "60px", minHeight: "650px" }}
    >
      <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-700 mb-4 text-center">
        Open Source & Innovation Projects
      </h2>
      <p className="mb-10 text-gray-500 text-center max-w-2xl mx-auto text-lg">
        Explore our contributions to AI, automation, and educational technology
      </p>
      <div
        className="flex flex-row gap-8 justify-center items-stretch overflow-x-auto"
        style={{ perspective: "1600px", paddingBottom: "12px" }}
      >
        {projects.map((proj, i) => (
          <div
            key={proj.name}
            ref={(el) => (cardsRef.current[i] = el)}
            className="relative w-[320px] h-[400px]"
            style={{
              transformStyle: "preserve-3d",
              transition: "box-shadow 0.32s, filter 0.3s",
            }}
          >
            {/* Back */}
            <div
              className={`absolute inset-0 rounded-2xl flex flex-col items-center justify-center shadow-xl bg-gradient-to-br ${proj.color} select-none`}
              style={{
                backfaceVisibility: "hidden",
                zIndex: 0,
                border: "2.5px solid #e2d4ff",
              }}
            >
              <CardBackPattern />
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-white bg-opacity-20 mb-3 shadow-lg">
                <span className="text-3xl">{proj.logo}</span>
              </div>
              <span
                className="uppercase tracking-wider text-white text-base font-semibold"
                style={{ textShadow: "0 0 18px #23186c" }}
              >
                AI Project
              </span>
            </div>
            {/* Front */}
            <div
              className="absolute inset-0 rounded-2xl flex flex-col bg-white justify-between items-center"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                zIndex: 1,
                boxShadow: "0 4px 32px 0 #d4ccb688",
                overflow: "hidden",
              }}
            >
              <div className="flex flex-col items-center w-full p-6 pt-8">
                <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center ring-2 ring-blue-100 mb-2">
                  <span className="text-2xl">{proj.logo}</span>
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-bold mb-1 text-gray-900">{proj.name}</h3>
                  <span className="text-sm mb-3 font-semibold text-gray-500 block">{proj.subtitle}</span>
                  <div className="flex flex-wrap gap-2 justify-center mb-4">
                    {proj.badges.map((b) => (
                      <span
                        key={b}
                        className="inline-block px-3 py-1 rounded-full bg-gray-100 text-xs font-bold text-blue-600"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 text-sm">{proj.description}</p>
                  <a
                    className="block w-full py-2 text-center rounded-lg font-bold text-white bg-gradient-to-r from-purple-500 to-pink-400 shadow hover:bg-gradient-to-l transition"
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on GitHub &rarr;
                  </a>
                </div>
              </div>
            </div>
            {/* Glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ borderRadius: "24px", boxShadow: "0 0 36px 8px #ec55ff18", zIndex: -1 }}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Osproject;
