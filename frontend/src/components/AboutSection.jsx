import React from 'react';
import { aboutMe } from '@/data/mock';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const AboutSection = () => {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="about" className="py-28 lg:py-36 px-6">
      <div
        ref={ref}
        className={`max-w-3xl mx-auto transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        {/* Section label */}
        <div className="flex items-center gap-4 mb-10">
          <span className="text-[#f59e0b] font-body text-xs tracking-[0.2em] uppercase">
            01 — About
          </span>
          <div className="h-px flex-1 bg-[#1e293b]" />
        </div>

        {/* Heading */}
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#f1f5f9] mb-10">
          Building at the intersection of
          <span className="text-[#f59e0b]"> AI </span>
          and engineering
        </h2>

        {/* Paragraphs */}
        <div className="space-y-6">
          {aboutMe.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="font-body text-base sm:text-lg text-[#94a3b8] leading-[1.8]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Stats row */}
        <div className="mt-14 grid grid-cols-3 gap-8 pt-10 border-t border-[#1e293b]">
          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#f1f5f9]">5+</p>
            <p className="font-body text-xs sm:text-sm text-[#64748b] mt-1">Years Experience</p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#f1f5f9]">10+</p>
            <p className="font-body text-xs sm:text-sm text-[#64748b] mt-1">AI Systems Shipped</p>
          </div>
          <div>
            <p className="font-display text-2xl sm:text-3xl font-bold text-[#f1f5f9]">350+</p>
            <p className="font-body text-xs sm:text-sm text-[#64748b] mt-1">Test Cases Indexed</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
