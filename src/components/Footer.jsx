import React from 'react';
import { Mail, Phone } from 'lucide-react';

const Footer = () => (
  <footer className="relative bg-white pt-8">
    {/* Blurred gradient cloud at top for premium separation */}
    <div className="absolute -top-10 left-0 w-full h-24 pointer-events-none z-0">
      <div className="w-full h-full"
        style={{
          background: "radial-gradient(ellipse 66% 58% at 48% 0%, #c1affb77 50%, #fae3fa00 100%)",
          filter: "blur(26px)"
        }}
      />
    </div>
    {/* Main footer content */}
    <div className="container mx-auto px-4 relative z-10">
      <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow flex flex-col md:flex-row items-center justify-between py-8 px-5 md:px-16">
        {/* Brand or logo */}
        <div className="mb-4 md:mb-0 flex flex-col items-center md:items-start">
          <span className="text-2xl font-extrabold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent drop-shadow">
            AppDost
          </span>
          <span className="text-sm text-gray-700 opacity-80 font-medium mt-1">Creating Connections, Crafting Experiences</span>
        </div>
        {/* Navigation links */}
        <ul className="flex gap-7 items-center font-semibold text-gray-800 mb-4 md:mb-0">
          <li><a href="#services" className="hover:text-pink-500 transition">Services</a></li>
          <li><a href="#portfolio" className="hover:text-purple-600 transition">Portfolio</a></li>
          <li><a href="#contact" className="hover:text-fuchsia-500 transition">Contact</a></li>
        </ul>
        {/* Social/contact buttons */}
        <div className="flex gap-3">
          <a href="mailto:hr@appdost.in" className="bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-full p-2 shadow transition hover:scale-110">
            <Mail className="w-5 h-5" />
          </a>
          <a href="tel:+91XXXXXXXXXXX" className="bg-gradient-to-br from-pink-600 to-purple-600 text-white rounded-full p-2 shadow transition hover:scale-110">
            <Phone className="w-5 h-5" />
          </a>
        </div>
      </div>
      {/* Copyright row */}
      <div className="flex flex-col md:flex-row items-center justify-between py-4 text-xs text-gray-500 opacity-80 mt-2">
        <span>&copy; {new Date().getFullYear()} AppDost. All rights reserved.</span>
        <span>
          Made with <span className="text-pink-500 font-bold mx-1">♥</span> by AppDost Team
        </span>
      </div>
    </div>
  </footer>
);

export default Footer;
