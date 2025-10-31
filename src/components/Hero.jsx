import React, { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { ArrowRight, Sparkles, Monitor, Smartphone, Zap } from 'lucide-react';

// Simple cn function for class names
function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Button component
const Button = React.forwardRef(({ 
  className, 
  variant = 'default', 
  size = 'default', 
  asChild = false, 
  children,
  ...props 
}, ref) => {
  const Comp = asChild ? 'span' : "button";
  const baseStyles = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0";
  const variants = {
    variant: {
      default: "bg-blue-600 text-white hover:bg-blue-700",
      destructive: "bg-red-600 text-white hover:bg-red-700",
      outline: "border border-gray-300 bg-white hover:bg-gray-50",
      secondary: "bg-gray-600 text-white hover:bg-gray-700",
      ghost: "hover:bg-gray-100",
      link: "text-blue-600 underline-offset-4 hover:underline",
      hero: "bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:shadow-[0_0_30px_rgba(124,58,237,0.6)] transition-all duration-300 rounded-full",
      glass: "bg-white/10 backdrop-blur-md border border-white/20 text-gray-800 hover:bg-white/20 rounded-full",
    },
    size: {
      default: "h-10 px-4 py-2",
      sm: "h-9 rounded-md px-3",
      lg: "h-11 rounded-md px-8",
      icon: "h-10 w-10",
    },
  };

  const variantClass = variants.variant[variant] || variants.variant.default;
  const sizeClass = variants.size[size] || variants.size.default;
  
  return (
    <Comp 
      className={cn(baseStyles, variantClass, sizeClass, className)} 
      ref={ref} 
      {...props} 
    >
      {children}
    </Comp>
  );
});
Button.displayName = "Button";

// Floating Bubbles
function FloatingBubbles() {
  const bubblesRef = useRef(null);
  const bubbleCount = 25;

  useEffect(() => {
    if (!bubblesRef.current) return;
    const colors = ['#a78bfa', '#ec4899', '#60a5fa', '#f472b6', '#8b5cf6', '#06b6d4'];
    const geometry = new THREE.SphereGeometry(1, 32, 32);

    for (let i = 0; i < bubbleCount; i++) {
      const material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(colors[i % colors.length]),
        transparent: true,
        opacity: 0.5,
        metalness: 0.5,
        roughness: 0.3,
      });
      const bubble = new THREE.Mesh(geometry, material);
      const scale = Math.random() * 2 + 0.5;
      bubble.scale.setScalar(scale);
      bubble.position.set(
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 25,
        (Math.random() - 0.5) * 25 - 10
      );
      bubble.velocity = new THREE.Vector3(
        (Math.random() - 0.5) * 0.05,
        (Math.random() - 0.5) * 0.05,
        (Math.random() - 0.5) * 0.03
      );
      bubblesRef.current?.add(bubble);
    }
  }, []);

  useFrame(() => {
    if (!bubblesRef.current) return;
    bubblesRef.current.children.forEach((bubble) => {
      const velocity = bubble.velocity;
      if (velocity) {
        bubble.position.add(velocity);
        if (Math.abs(bubble.position.x) > 20) velocity.x *= -1;
        if (Math.abs(bubble.position.y) > 12) velocity.y *= -1;
        if (bubble.position.z > 2) velocity.z *= -1;
        if (bubble.position.z < -22) velocity.z *= -1;
      }
      bubble.rotation.x += 0.005;
      bubble.rotation.y += 0.007;
    });
  });

  return (
    <group ref={bubblesRef}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} />
      <pointLight position={[-10, -10, -5]} intensity={0.8} color="#ec4899" />
      <pointLight position={[10, -10, 5]} intensity={0.6} color="#60a5fa" />
    </group>
  );
}

// StatCard Component
function StatCard({ icon: Icon, title, stat, delay }) {
  const cardRef = useRef(null);

  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 30, scale: 0.9 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 0.8,
          delay: delay,
          ease: 'power3.out'
        }
      );
    }
  }, [delay]);

  return (
    <div 
      ref={cardRef}
      className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-3 md:p-4 shadow-xl inline-block"
    >
      <div className="flex items-center gap-2 md:gap-3">
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-1.5 md:p-2 rounded-lg">
          <Icon className="w-4 h-4 md:w-5 md:h-5 text-white" />
        </div>
        <div>
          <p className="text-xs md:text-sm text-gray-600 font-medium">{title}</p>
          <p className="text-base md:text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            {stat}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const headingRef = useRef(null);
  const descriptionRef = useRef(null);
  const buttonsRef = useRef(null);
  const badgeRef = useRef(null);
  const featuresRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    if (badgeRef.current) {
      tl.fromTo(
        badgeRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.6 }
      );
    }
    if (headingRef.current) {
      const lines = headingRef.current.children;
      tl.fromTo(
        lines,
        { opacity: 0, y: 40 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8,
          stagger: 0.2
        },
        '-=0.3'
      );
    }
    if (descriptionRef.current) {
      tl.fromTo(
        descriptionRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.4'
      );
    }
    if (buttonsRef.current) {
      tl.fromTo(
        buttonsRef.current.children,
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.6,
          stagger: 0.1
        },
        '-=0.4'
      );
    }
    if (featuresRef.current) {
      tl.fromTo(
        featuresRef.current.children,
        { opacity: 0, scale: 0.8 },
        { 
          opacity: 1, 
          scale: 1, 
          duration: 0.5,
          stagger: 0.1
        },
        '-=0.3'
      );
    }
  }, []);

  return (
    <>
      {/* Fixed fullscreen background */}
      <div className="fixed inset-0 w-full h-full z-0">
        <Canvas camera={{ position: [0, 0, 10], fov: 75 }} style={{ filter: 'blur(2px)' }}>
          <FloatingBubbles />
        </Canvas>
      </div>

      {/* Main hero content, pushed below header */}
      <div className="pt-16 relative z-10 flex h-screen w-screen items-center justify-center">
        <div className="flex items-center justify-center w-full h-full">
          <div className="relative bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[3rem] shadow-2xl max-w-4xl w-full p-8 md:p-12 lg:p-16 flex flex-col justify-center items-center">

            {/* Badge */}
            <div ref={badgeRef} className="flex justify-center mb-8">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-6 py-3">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span className="text-sm md:text-base font-medium text-gray-800">
                  Complete IT Solution Provider Since 2025
                </span>
              </div>
            </div>

            {/* Stat Cards */}
            <div className="absolute -top-3 left-4 md:left-8 hidden md:block">
              <StatCard icon={Monitor} title="Web Development" stat="+10 Projects" delay={1.2} />
            </div>
            <div className="absolute -top-3 right-4 md:right-8 hidden md:block">
              <StatCard icon={Smartphone} title="Mobile Apps" stat="+4 Apps" delay={1.4} />
            </div>
            <div className="absolute -bottom-3 left-4 md:left-12 hidden md:block">
              <StatCard icon={Zap} title="Fast Delivery" stat="On Time" delay={1.6} />
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col justify-center items-center space-y-8 w-full">
              <h1 
                ref={headingRef}
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-center leading-tight"
              >
                <div className="mb-2">Transform Your Ideas</div>
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Into Digital Reality
                </div>
              </h1>

              <p 
                ref={descriptionRef}
                className="text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto text-center leading-relaxed"
              >
                Your trusted partner for comprehensive IT solutions. From mobile apps to enterprise software, 
                we bring innovation and excellence to every project with our expert team of developers.
              </p>

              <div ref={buttonsRef} className="flex flex-wrap justify-center gap-4">
                <Button variant="hero" size="lg" className="group rounded-full text-base md:text-lg px-8 py-3">
                  Explore Our Services
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="glass" size="lg" className="rounded-full text-base md:text-lg px-8 py-3">
                  Get Free Consultation
                </Button>
              </div>

              <div ref={featuresRef} className="flex flex-wrap justify-center items-center gap-3 md:gap-6 text-sm md:text-base lg:text-lg text-gray-600">
                <span>100% Client Satisfaction</span>
                <div className="w-1 h-1 rounded-full bg-gray-400"></div>
                <span>Secure & Scalable</span>
                <div className="w-1 h-1 rounded-full bg-gray-400"></div>
                <span>24/7 Support</span>
              </div>
            </div>

            {/* Mobile Stat Cards */}
            <div className="md:hidden flex flex-wrap justify-center gap-3 mt-8">
              <StatCard icon={Monitor} title="Web Development" stat="+10 Projects" delay={1.2} />
              <StatCard icon={Smartphone} title="Mobile Apps" stat="+4 Apps" delay={1.4} />
              <StatCard icon={Zap} title="Fast Delivery" stat="On Time" delay={1.6} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
