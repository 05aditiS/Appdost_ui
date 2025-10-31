import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

// Custom Button (matches your Hero style)
const Button = React.forwardRef(({ 
  className = "",
  variant = 'hero', 
  size = 'lg', 
  asChild = false, 
  children,
  ...props 
}, ref) => {
  const Comp = asChild ? 'span' : "button";
  const baseStyles = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-base font-semibold ring-offset-background focus-visible:outline-none transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4";
  const variants = {
    variant: {
      hero: "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-[0_0_30px_rgba(124,58,237,0.6)]",
    },
    size: {
      lg: "h-11 px-8",
    },
  };
  const variantClass = variants.variant[variant] || "";
  const sizeClass = variants.size[size] || "";
  
  return (
    <Comp 
      className={[baseStyles, variantClass, sizeClass, className].filter(Boolean).join(' ')} 
      ref={ref} 
      {...props} 
    >
      {children}
    </Comp>
  );
});
Button.displayName = "Button";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-screen transition-all duration-500
        ${isScrolled
          ? 'bg-white shadow-xl border-b border-gray-200'
          : 'bg-white'
        }
      `}
    >
      <nav className="flex items-center justify-between w-full max-w-7xl mx-auto px-6 py-3">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
            <span className="text-white font-serif font-bold text-xl">A</span>
          </div>
          <span className="text-2xl font-serif font-bold tracking-tight text-gray-800">
            AppDost
          </span>
        </div>
        {/* Navigation Links */}
        <ul className="hidden md:flex items-center gap-8 text-base font-medium">
          <li>
            <a href="#services" className="hover:text-pink-600 transition-colors">
              Services
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-pink-600 transition-colors">
              About
            </a>
          </li>
          <li>
            <a href="#portfolio" className="hover:text-pink-600 transition-colors">
              Portfolio
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-pink-600 transition-colors">
              Contact
            </a>
          </li>
        </ul>
        {/* Get Started Button */}
        <Button variant="hero" size="lg">
          Get Started
          <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
        </Button>
      </nav>
    </header>
  );
};

export default Header;

