import React, { useRef, useEffect } from "react";
import { ArrowRight, Mail, Phone } from "lucide-react";
import gsap from "gsap";

// Reusable Button
const Button = React.forwardRef(
  (
    {
      className = "",
      variant = "gradient",
      size = "lg",
      asChild = false,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? "span" : "button";
    return (
      <Comp
        ref={ref}
        className={`inline-flex items-center justify-center gap-2 font-bold text-lg px-10 py-5 rounded-full 
          transition-all duration-250 shadow-md 
          ${variant === "gradient"
            ? "bg-gradient-to-r from-pink-500 via-purple-600 to-pink-600 text-white drop-shadow-md hover:brightness-120 hover:shadow-[0_0_24px_4px_rgba(227,96,199,.55)]"
            : "bg-white text-purple-600 border border-purple-500 hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-600 hover:text-white"
          }
          ${size === "lg" ? "h-10" : ""} ${className}`}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
Button.displayName = "Button";

// CTA Component
const CTA = () => {
  const blob1 = useRef(null);
  const blob2 = useRef(null);
  const cardRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    if (blob1.current && blob2.current) {
      gsap.to(blob1.current, {
        x: 90,
        y: -32,
        scale: 1.23,
        rotate: 37,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        duration: 5.5,
      });
      gsap.to(blob2.current, {
        x: -80,
        y: 45,
        scale: 1.19,
        rotate: -19,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        duration: 7.1,
      });
    }
  }, []);

  useEffect(() => {
    if (cardRef.current && headingRef.current) {
      gsap
        .timeline()
        .from(cardRef.current, {
          opacity: 0,
          y: 40,
          scale: 0.93,
          duration: 0.7,
          ease: "power4.out",
        })
        .from(
          headingRef.current,
          {
            opacity: 0,
            y: 20,
            scale: 0.96,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.4"
        );
    }
  }, []);

  return (
    <section
      id="contact"
      className="py-6 px-2 relative min-h-screen flex items-center justify-center bg-white"
      style={{ position: "relative", zIndex: 1000 }}
    >
      <div className="container mx-auto px-6" style={{ position: "relative", zIndex: 1001 }}>
        {/* Isolated CTA Card */}
        <div
          ref={cardRef}
          className="cta-card relative rounded-[2rem] shadow-2xl border border-white/20 max-w-3xl mx-auto overflow-hidden px-5 py-8 md:px-10 md:py-10 flex flex-col items-center"
          style={{
            isolation: "isolate", // Keeps all external effects out
            position: "relative",
            zIndex: 10,
            borderRadius: "2rem",
            border: "1.5px solid rgba(185,40,220,0.09)",
            boxShadow: "0 2px 28px 6px #a78bfa45, 0 3px 26px #ec48994e",
            background: "rgba(35, 20, 53, 0.93)" // fallback
          }}
        >
          {/* Pseudo-element for local card blur (use in global CSS) */}
          <style>
            {`
            .cta-card::before {
              content: "";
              position: absolute;
              z-index: 0;
              inset: 0;
              border-radius: 2rem;
              background: linear-gradient(124deg, #231435eb 80%, #680a9f55 100%);
              backdrop-filter: blur(11px);
              opacity: 0.95;
              pointer-events: none;
            }
            .cta-card * {
              position: relative;
              z-index: 1;
            }
            `}
          </style>

          {/* Animated blurred blobs INSIDE card only */}
          <div
            ref={blob1}
            className="absolute top-8 left-4 w-40 h-40 rounded-full pointer-events-none blur-2xl opacity-60"
            style={{
              background:
                "radial-gradient(circle at 30% 70%, #a78bfa 52%, #67159b 90%, transparent 100%)",
              zIndex: 0,
            }}
          />
          <div
            ref={blob2}
            className="absolute bottom-4 right-6 w-36 h-36 rounded-full pointer-events-none blur-2xl opacity-40"
            style={{
              background:
                "radial-gradient(ellipse at 70% 30%, #ec4899 60%, #fff0 100%)",
              zIndex: 0,
            }}
          />
          {/* Inner glow edge */}
          <div
            className="absolute top-0 left-0 w-full h-7 pointer-events-none"
            style={{
              background:
                "linear-gradient(90deg,rgba(255,255,255,0.19) 0,rgba(255,255,255,0) 100%)",
              zIndex: 2,
            }}
          />

          {/* Badge */}
          <div className="inline-block px-4 py-2 bg-[#2e1840e5] text-white font-bold rounded-full text-sm mb-5 shadow-md tracking-wide">
            Get In Touch
          </div>

          <h2
            ref={headingRef}
            className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight text-white drop-shadow-[0_1px_10px_rgba(175,110,255,.37)]"
          >
            Ready to Transform <br />
            <span className="bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(230,80,220,.23)]">
              Your Digital Vision?
            </span>
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-7 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-[0_1px_8px_rgba(180,60,180,0.18)]">
            Let's discuss how we can bring your ideas to life with cutting-edge technology and expert craftsmanship.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
            <Button
              size="lg"
              variant="gradient"
              className="group shadow-lg"
            >
              Schedule Consultation
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="gradient"
              className="group shadow-lg"
              style={{ filter: "brightness(1.08) grayscale(0.1)" }}
            >
              View Portfolio
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center pt-8 border-t border-white/20">
            <a
              href="mailto:hr@appdost.in"
              className="flex items-center gap-3 text-white/90 hover:text-pink-400 font-bold transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <span className="font-medium">hr@appdost.in</span>
            </a>
            <a
              href="tel:+1234567890"
              className="flex items-center gap-3 text-white/90 hover:text-pink-400 font-bold transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-600 to-purple-600 flex items-center justify-center shadow-lg">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <span className="font-medium">+91 (123) 456-7890</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;

