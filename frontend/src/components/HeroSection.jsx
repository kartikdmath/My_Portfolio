import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { personalInfo } from '@/data/mock';

const HeroSection = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 150);
    return () => clearTimeout(timer);
  }, []);

  const handleScroll = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient mesh background */}
      <div className="absolute inset-0 mesh-gradient" />

      {/* Dot grid pattern */}
      <div className="absolute inset-0 dot-grid opacity-40" />

      {/* Decorative geometric elements */}
      <div className="absolute top-1/4 left-[10%] w-64 h-64 border border-[#f59e0b]/5 rounded-full animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-1/3 right-[15%] w-40 h-40 border border-[#3b82f6]/5 rounded-full animate-pulse" style={{ animationDuration: '12s' }} />
      <div className="absolute top-[60%] left-[5%] w-2 h-2 bg-[#f59e0b]/20 rounded-full" />
      <div className="absolute top-[20%] right-[10%] w-1.5 h-1.5 bg-[#94a3b8]/20 rounded-full" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Title label */}
        <div
          className={`transition-all duration-700 delay-100 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="inline-block text-[#f59e0b] font-body text-xs tracking-[0.25em] uppercase mb-6 px-4 py-1.5 border border-[#f59e0b]/20 rounded-full bg-[#f59e0b]/5">
            {personalInfo.title}
          </span>
        </div>

        {/* Name */}
        <h1
          className={`font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-800 text-[#f1f5f9] mb-6 leading-[0.95] tracking-tight transition-all duration-700 delay-200 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {personalInfo.name}
        </h1>

        {/* Tagline */}
        <p
          className={`font-display text-lg sm:text-xl md:text-2xl text-[#94a3b8] mb-3 max-w-2xl mx-auto font-light transition-all duration-700 delay-300 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {personalInfo.tagline}
        </p>

        {/* Sub-tagline */}
        <p
          className={`font-body text-sm sm:text-base text-[#64748b] mb-12 max-w-xl mx-auto transition-all duration-700 delay-[400ms] ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {personalInfo.subTagline}
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-500 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <button
            onClick={() => handleScroll('#projects')}
            className="group flex items-center gap-2.5 bg-[#f59e0b] text-[#050a14] px-7 py-3.5 rounded-lg font-body font-semibold text-sm hover:bg-[#d97706] transition-colors duration-200"
          >
            View My Work
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
          </button>
          <button
            onClick={() => handleScroll('#contact')}
            className="flex items-center gap-2.5 border border-[#1e293b] text-[#94a3b8] px-7 py-3.5 rounded-lg font-body font-semibold text-sm hover:border-[#f59e0b]/40 hover:text-[#f59e0b] transition-all duration-200"
          >
            Get in Touch
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-700 delay-[800ms] ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="font-body text-[10px] tracking-[0.2em] uppercase text-[#64748b]">Scroll</span>
          <ArrowDown size={14} className="text-[#64748b] animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
