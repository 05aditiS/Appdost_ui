import { useEffect, useRef } from 'react';
import { Check, Zap } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: 'User-Centric Design',
    description: 'Intuitive UI/UX that guarantees user satisfaction and engagement',
  },
  {
    title: 'Cutting-Edge Technology',
    description: 'Latest frameworks and tools for scalable, robust solutions',
  },
  {
    title: 'Client-Focused Approach',
    description: 'Your success is our priority, every step of the way',
  },
];

const About = () => {
  const sectionRef = useRef(null);
  const leftColRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pin the left column while right scrolls (only on desktop)
      if (window.innerWidth >= 1024) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          pin: leftColRef.current,
          pinSpacing: false,
        });
      }
      // Animate features on scroll
      gsap.utils.toArray('.feature-card').forEach((card) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 75%',
            end: 'top 50%',
            scrub: 1,
          },
          opacity: 0,
          x: 50,
          ease: 'power2.out',
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-32 min-h-screen bg-white"
    >
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left (sticky on desktop) */}
          <div ref={leftColRef} className="space-y-6">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium rounded-full text-sm mb-4">
              About AppDost
            </div>
            <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Your Trusted Partner for{' '}
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Complete Digital Transformation
              </span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              AppDost is your partner for complete digital transformation. Founded in 2025, we are
              a full-service IT solutions provider specializing in turning innovative ideas into
              powerful, market-ready products.
            </p>

            {/* Stats - all in one row */}
            <div className="flex flex-wrap gap-6 items-center pt-4">
              {/* 100% Client Satisfaction */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                  <Check className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-xl font-bold text-gray-800">100%</div>
                  <div className="text-sm text-gray-600">Client Satisfaction</div>
                </div>
              </div>
              {/* 15+ Projects Delivered */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                  <Check className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-xl font-bold text-gray-800">15+</div>
                  <div className="text-sm text-gray-600">Projects Delivered</div>
                </div>
              </div>
              {/* 24/7 Support */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-xl font-bold text-gray-800">24/7</div>
                  <div className="text-sm text-gray-600">Support Available</div>
                </div>
              </div>
              
            </div>
          </div>

          {/* Right - Scroll-animated features */}
          <div className="space-y-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="feature-card bg-white/40 backdrop-blur-lg shadow-2xl rounded-3xl p-8 transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 mb-6">
                  <span className="text-3xl font-bold text-white">
                    {index + 1}
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
