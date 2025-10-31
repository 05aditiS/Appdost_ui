import React, { useEffect, useRef } from 'react';
import { Smartphone, Globe, Palette, Database, Cloud, Code } from 'lucide-react';
import gsap from 'gsap';

const services = [
  {
    icon: Smartphone,
    title: 'Android App Development',
    description: 'Custom Android applications built with the latest technologies to bring your ideas to life.',
    features: ['Native & Hybrid Apps', 'Play Store Deployment', 'Maintenance & Support'],
  },
  {
    icon: Globe,
    title: 'Web Development',
    description: 'Responsive and scalable web applications tailored to your business needs.',
    features: ['Responsive Design', 'E-commerce Solutions', 'Progressive Web Apps'],
  },
  {
    icon: Palette,
    title: 'UI/UX Development',
    description: 'Beautiful, intuitive user interfaces that enhance user experience and engagement.',
    features: ['User Research', 'Wireframing', 'Brand Identity'],
  },
  {
    icon: Database,
    title: 'CRM Software',
    description: 'Comprehensive CRM solutions to manage customer relationships and boost productivity.',
    features: ['Custom Development', 'Integration Services', 'Training & Support'],
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure and migration services for modern businesses.',
    features: ['AWS, Azure, GCP', 'Migration Services', 'DevOps Integration'],
  },
  {
    icon: Code,
    title: 'Custom Development',
    description: 'Tailored software solutions built to meet your unique business requirements.',
    features: ['Full-Stack Development', 'API Integration', 'Legacy Modernization'],
  },
];

const Services = () => {
  const trackRef = useRef(null);

  useEffect(() => {
    let marqueeTween;
    const track = trackRef.current;
    if (track) {
      const totalWidth = track.scrollWidth / 2;
      marqueeTween = gsap.to(track, {
        x: `-${totalWidth}`,
        ease: "none",
        repeat: -1,
        duration: 20,
      });

      const handlePause = () => marqueeTween.pause();
      const handleResume = () => marqueeTween.resume();
      track.addEventListener("mouseenter", handlePause);
      track.addEventListener("mouseleave", handleResume);
      return () => {
        marqueeTween && marqueeTween.kill();
        track.removeEventListener("mouseenter", handlePause);
        track.removeEventListener("mouseleave", handleResume);
      };
    }
  }, []);

  return (
    <section id="services" className="py-32 relative overflow-x-hidden bg-white">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-100/10 to-transparent -z-10" />
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <div className="inline-block px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium rounded-full text-sm">
            Our Services
          </div>
          <h2 className="text-5xl md:text-6xl font-bold">
            Comprehensive <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Digital Solutions</span>
          </h2>
          <p className="text-xl text-gray-600">
            From concept to deployment, we provide end-to-end IT services tailored to your needs
          </p>
        </div>
        {/* Marquee/Carousel Row */}
        <div className="relative w-full overflow-x-hidden">
          <div
            ref={trackRef}
            className="flex flex-nowrap gap-8 items-stretch w-max select-none"
            style={{ willChange: "transform" }}
          >
            {[...services, ...services].map((service, index) => {
              // duplicated for smooth marquee looping
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="service-card bg-white/60 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-xl w-80 min-w-[20rem] flex-shrink-0 cursor-pointer hover:scale-[1.04] transition-all duration-300 relative"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 mb-6 flex items-center justify-center transition-transform duration-300">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-800">{service.title}</h3>
                  <p className="text-gray-600 mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

