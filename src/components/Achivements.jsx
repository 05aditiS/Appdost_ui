import React, { useEffect, useRef } from 'react';
import { Laptop, Smartphone, Target, Rocket } from 'lucide-react';
import gsap from 'gsap';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const stats = [
  {
    icon: <Laptop className="w-12 h-12" />,
    value: 10,
    suffix: '+',
    label: 'WEB PROJECTS',
    color: 'from-purple-600 to-pink-600',
  },
  {
    icon: <Smartphone className="w-12 h-12" />,
    value: 4,
    suffix: '+',
    label: 'ANDROID APPS',
    color: 'from-pink-600 to-purple-500',
  },
  {
    icon: <Target className="w-12 h-12" />,
    value: 1,
    suffix: '',
    label: 'CRM PROJECT',
    color: 'from-blue-500 to-purple-600',
  },
  {
    icon: <Rocket className="w-12 h-12" />,
    value: 2025,
    suffix: '',
    label: 'FOUNDED YEAR',
    color: 'from-purple-600 to-blue-500',
  },
];

// Optional Three.js Bubbles
function FloatingBubbles() {
  const bubblesRef = useRef();
  const bubbleCount = 12;

  useEffect(() => {
    if (!bubblesRef.current) return;
    const colors = [ '#a78bfa', '#ec4899', '#60a5fa', '#8b5cf6', '#06b6d4' ];
    const geometry = new THREE.SphereGeometry(1, 32, 32 );
    for (let i = 0; i < bubbleCount; i++) {
      const material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(colors[i % colors.length]),
        transparent: true,
        opacity: 0.4,
        metalness: 0.2,
        roughness: 0.5,
      });
      const bubble = new THREE.Mesh(geometry, material);
      const scale = Math.random() * 1 + 0.7;
      bubble.scale.setScalar(scale);
      bubble.position.set(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 15 - 5
      );
      bubble.velocity = new THREE.Vector3(
        (Math.random() - 0.5) * 0.03,
        (Math.random() - 0.5) * 0.03,
        (Math.random() - 0.5) * 0.02
      );
      bubblesRef.current.add(bubble);
    }
  }, []);

  useFrame(() => {
    if (!bubblesRef.current) return;
    bubblesRef.current.children.forEach((bubble) => {
      const velocity = bubble.velocity;
      if (velocity) {
        bubble.position.add(velocity);
        if (Math.abs(bubble.position.x) > 14) velocity.x *= -1;
        if (Math.abs(bubble.position.y) > 7) velocity.y *= -1;
        if (bubble.position.z > 3) velocity.z *= -1;
        if (bubble.position.z < -16) velocity.z *= -1;
      }
      bubble.rotation.x += 0.002;
      bubble.rotation.y += 0.003;
    });
  });
  return (
    <group ref={bubblesRef}>
      <ambientLight intensity={0.6}/>
      <pointLight position={[ 6, 6, 4]} intensity={0.9} color="#ec4899"/>
      <pointLight position={[-6, -6, -5]} intensity={0.6} color="#60a5fa"/>
    </group>
  );
}

// Main component
const Achievements = () => {
  const sectionRef = useRef();
  const statsRef = useRef([]);
  
  useEffect(() => {
    const boxes = statsRef.current;

    // Animated entry, stagger, rolling, fade-in
    gsap.set(boxes, { opacity: 0, y: 50, scale: 0.9, rotation: -6 });
    gsap.to(boxes, {
      opacity: 1,
      y: 0,
      scale: 1,
      rotation: 0,
      duration: 0.6,
      ease: 'power3.out',
      stagger: 0.18,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
      },
    });

    // Number counters
    boxes.forEach((stat, index) => {
      if (!stat) return;
      const numberElement = stat.querySelector('.stat-number');
      const iconElement = stat.querySelector('.stat-icon');
      if (numberElement) {
        const targetValue = stats[index].value;
        const obj = { value: 0 };
        gsap.to(obj, {
          value: targetValue,
          duration: 1.2,
          ease: 'power2.out',
          delay: index * 0.18 + 0.2,
          scrollTrigger: {
            trigger: stat,
            start: "top 90%",
          },
          onUpdate: () => {
            numberElement.textContent = Math.floor(obj.value).toString();
          },
          onComplete: () => {
            if (iconElement) {
              gsap.to(iconElement, {
                scale: 1.18,
                duration: 0.18,
                ease: "back.out(2)",
                yoyo: true,
                repeat: 1
              });
            }
          },
        });
      }
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden bg-white"
    >
      {/* Optional Floating Glass Animated Background */}
      <div className="absolute inset-0 -z-10">
        <Canvas
          camera={{ position: [0, 0, 10], fov: 65 }}
          style={{ filter: 'blur(10px)' }}
        >
          <FloatingBubbles />
        </Canvas>
      </div>

      {/* Stats glass card */}
      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <div className="relative p-8 md:p-12 rounded-3xl overflow-hidden"
          style={{
            background: 'rgba(255,255,255,0.16)',
            boxShadow: '0 8px 64px rgba(124,58,237,0.08), 0 0 48px rgba(236,72,153,0.09)',
            border: '1px solid rgba(255,255,255,0.08)',
            backdropFilter: 'blur(20px)',
          }}
        >
          {/* Stats grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                ref={el => statsRef.current[index] = el}
                className="stat-card relative p-7 rounded-2xl transition-all duration-300 cursor-pointer group"
                style={{
                  background: 'rgba(255,255,255,0.13)',
                  boxShadow: '0 2px 16px rgba(147,197,253,0.15)',
                  border: '1px solid rgba(255,255,255,0.11)',
                  backdropFilter: 'blur(20px)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 0 15px 0 rgba(147,197,253,0.4), 0 1px 16px rgba(124,58,237,0.14)';
                  e.currentTarget.style.backdropFilter = 'blur(30px)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 16px rgba(147,197,253,0.15)';
                  e.currentTarget.style.backdropFilter = 'blur(20px)';
                }}
              >
                {/* Icon with pop */}
                <div className="stat-icon mb-3 flex justify-center">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} opacity-95`}>
                    {stat.icon}
                  </div>
                </div>
                {/* Animated Number */}
                <div className="text-center mb-2">
                  <span
                    className="stat-number text-5xl md:text-6xl font-bold bg-gradient-to-br bg-clip-text text-transparent"
                    style={{
                      backgroundImage: 'linear-gradient(135deg, #a78bfa, #ec4899)',
                    }}
                  >
                    0
                  </span>
                  <span
                    className="text-4xl md:text-5xl font-bold bg-gradient-to-br bg-clip-text text-transparent"
                    style={{
                      backgroundImage: 'linear-gradient(135deg,#a78bfa,#ec4899)',
                    }}
                  >
                    {stat.suffix}
                  </span>
                </div>
                {/* Label */}
                <div className="text-center">
                  <p className="text-sm font-semibold tracking-wider text-gray-500">{stat.label}</p>
                </div>
                {/* Bottom accent gradient */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl"
                  style={{
                    background: 'linear-gradient(90deg,#a78bfa,#ec4899,#60a5fa)',
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
