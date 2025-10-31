import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';
import gsap from 'gsap';

const valueButtons = [
  "Collaborative Approach",
  "Vision & Innovation",
  "Agile Delivery",
  "Transparent Communication",
  "Full-Service Expertise",
  "Long-Term Partnership"
];

export default function Contact() {
  const valueBtnsRef = useRef([]);
  const [highlightIndex, setHighlightIndex] = useState(0);
  const cloudRef1 = useRef(null);
  const cloudRef2 = useRef(null);

  // Animate cloud layers with GSAP
  useEffect(() => {
    if (cloudRef1.current && cloudRef2.current) {
      gsap.to(cloudRef1.current, {
        x: '-10vw',
        duration: 32,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true
      });
      gsap.to(cloudRef2.current, {
        x: '12vw',
        duration: 45,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true
      });
    }
  }, []);

  // Value button highlight loop
  useEffect(() => {
    const interval = setInterval(() => {
      setHighlightIndex(i => (i + 1) % valueButtons.length);
    }, 1300);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    valueBtnsRef.current.forEach((btn, idx) => {
      if (!btn) return;
      gsap.to(btn, {
        background: idx === highlightIndex
          ? 'linear-gradient(90deg,#a78bfa,#ec4899)'
          : 'rgba(255,255,255,0.115)',
        color: idx === highlightIndex ? '#fff' : '#6a32a8',
        scale: idx === highlightIndex ? 1.11 : 1,
        boxShadow: idx === highlightIndex ? '0 2px 28px 0 rgba(140,56,255,0.16)' : 'none',
        duration: 0.45,
        ease: 'power2.out'
      });
    });
  }, [highlightIndex]);

  return (
    <section className="relative min-h-screen py-16 flex items-center bg-gradient-to-br from-white via-pink-50 to-purple-100 overflow-hidden">
      {/* Layered animated clouds - pastel/light theme */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div
          ref={cloudRef1}
          className="absolute top-0 left-0 w-[140vw] h-full"
          style={{
            background: "radial-gradient(ellipse 75% 54% at 32% 38%, #d1beecc8 50%, #d8c1f900 95%)",
            filter: "blur(48px) opacity(0.42)",
          }}
        />
        <div
          ref={cloudRef2}
          className="absolute top-0 left-0 w-[140vw] h-full"
          style={{
            background: "radial-gradient(ellipse 63% 50% at 62% 51%, #ec489967 55%, #c1c8e800 97%),radial-gradient(ellipse 70% 60% at 25% 73%, #cfd4ff55 35%, #fafdff00 91%)",
            filter: "blur(54px) opacity(0.31)"
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse 110% 80% at 60% 110%, #f7eafd44 70%, #fcfaff00 95%)",
            filter: "blur(34px)"
          }}
        />
      </div>
      {/* Main content */}
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-stretch gap-10 max-w-6xl mx-auto">
          {/* Contact Form Card */}
          <div className="flex-1 min-w-[310px] flex items-center justify-center">
            <div
              className="relative bg-white/95 backdrop-blur-2xl rounded-3xl shadow-[0_2px_48px_6px_rgba(140,50,255,0.13),0_8px_40px_rgba(100,100,120,0.05)] border border-white/30 p-8 md:p-14 w-full max-w-xl"
              style={{
                boxShadow: "0 4px 44px 2px #a78bfa40,0 1.5px 0px #fff2 inset",
                borderRadius: "2.2rem",
                border: "1.5px solid rgba(140,60,220,0.10)",
                outline: "0.5px solid #fff6",
                outlineOffset: "6px",
                position: "relative"
              }}
            >
              <div
                className="absolute -inset-1.5 pointer-events-none rounded-[2.25rem]"
                style={{
                  boxShadow: "0 0 40px 10px #c084fc30,0 0 45px 24px #ec489924",
                  border: "2.5px solid rgba(154,139,250,0.09)",
                  backdropFilter: "blur(10px)",
                  zIndex: 1,
                }}
              />
              <form className="relative z-10 flex flex-col gap-6 text-left">
                <label>
                  <span className="text-gray-900 font-semibold opacity-90 mb-1 block">Name</span>
                  <input className="w-full rounded-xl bg-white shadow font-medium p-4 focus:ring-2 focus:ring-purple-300 transition border border-gray-200 outline-none text-gray-900 placeholder-gray-400" placeholder="Enter your name" />
                </label>
                <label>
                  <span className="text-gray-900 font-semibold opacity-90 mb-1 block">Email</span>
                  <input className="w-full rounded-xl bg-white shadow font-medium p-4 focus:ring-2 focus:ring-purple-300 transition border border-gray-200 outline-none text-gray-900 placeholder-gray-400" type="email" placeholder="Enter your email" />
                </label>
                <label>
                  <span className="text-gray-900 font-semibold opacity-90 mb-1 block">Message</span>
                  <textarea className="w-full rounded-xl bg-white shadow font-medium p-4 focus:ring-2 focus:ring-pink-300 transition resize-none border border-gray-200 outline-none text-gray-900 placeholder-gray-400" rows={5} placeholder="Your message" />
                </label>
                <button
                  className="w-full mt-2 px-6 py-4 font-bold bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl shadow-lg hover:shadow-pink-500/40 hover:brightness-110 transition duration-200 outline-none border-none ring-0"
                  type="submit"
                  style={{
                    textShadow: "0 1px 18px #a78bfa, 0 1px 11px #ec4899",
                    boxShadow: "0 0 18px 4px #c084fc44"
                  }}
                >
                  Send Message
                  <ArrowRight className="inline-block ml-2 mb-1 w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
          {/* Work & Values Card (unchanged) */}
          <div className="flex-1 min-w-[310px] flex flex-col justify-between bg-white/10 backdrop-blur-2xl rounded-3xl shadow-[0_2px_48px_6px_rgba(140,50,255,0.09)] border border-white/20 p-8 md:p-14">
            <h3 className="text-3xl font-black mb-6 text-left bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Our Work & Values:
            </h3>
            <div className="flex flex-col gap-4 w-full">
              {valueButtons.map((btn, idx) => (
                <button
                  key={btn}
                  ref={el => (valueBtnsRef.current[idx] = el)}
                  type="button"
                  className="flex-1 rounded-xl px-6 py-4 text-lg font-bold transition duration-300 outline-none border-0 text-left"
                  style={{
                    background: idx === highlightIndex
                      ? 'linear-gradient(90deg,#a78bfa,#ec4899)'
                      : 'rgba(255,255,255,0.13)',
                    color: idx === highlightIndex ? '#fff' : '#6a32a8',
                    boxShadow: idx === highlightIndex ? '0 2px 24px 0 rgba(140,56,255,0.20)' : 'none',
                    transform: idx === highlightIndex ? 'scale(1.11)' : 'scale(1)',
                    zIndex: idx === highlightIndex ? 2 : 1,
                  }}
                  tabIndex={-1}
                >
                  {btn}
                </button>
              ))}
            </div>
            <div className="mt-10 flex flex-row gap-6 items-end">
              <span className="flex items-center gap-3 bg-white/30 rounded-lg px-4 py-2 text-purple-600 font-semibold shadow">
                <Mail className="w-5 h-5" /> hr@appdost.in
              </span>
              <span className="flex items-center gap-3 bg-white/30 rounded-lg px-4 py-2 text-pink-600 font-semibold shadow">
                <Phone className="w-5 h-5" /> +91 XXX XXX XXXX
              </span>
              <span className="flex items-center gap-3 bg-white/30 rounded-lg px-4 py-2 text-blue-600 font-semibold shadow">
                <MapPin className="w-5 h-5" /> India
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
