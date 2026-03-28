import React from 'react';
import { personalInfo } from '@/data/mock';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Mail, Github, ArrowUpRight } from 'lucide-react';

const ContactSection = () => {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="contact" className="py-28 lg:py-36 px-6 relative">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#080e1c]/50 to-transparent pointer-events-none" />

      <div
        ref={ref}
        className={`max-w-3xl mx-auto text-center relative z-10 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        {/* Section label */}
        <span className="text-[#f59e0b] font-body text-xs tracking-[0.2em] uppercase mb-6 block">
          04 — Contact
        </span>

        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#f1f5f9] mb-5">
          Let's Build Something
        </h2>
        <p className="font-body text-base sm:text-lg text-[#94a3b8] mb-12 max-w-md mx-auto">
          Interested in working together or just want to say hello? Reach out.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`mailto:${personalInfo.email}`}
            className="group flex items-center gap-3 bg-[#0a1128]/60 border border-[#1e293b] rounded-xl px-7 py-4 hover:border-[#f59e0b]/25 transition-all duration-300 w-full sm:w-auto justify-center"
          >
            <Mail size={18} className="text-[#f59e0b]" />
            <span className="font-body text-sm text-[#94a3b8] group-hover:text-[#f1f5f9] transition-colors duration-200">
              {personalInfo.email}
            </span>
            <ArrowUpRight size={14} className="text-[#475569] group-hover:text-[#f59e0b] transition-colors duration-200" />
          </a>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 bg-[#0a1128]/60 border border-[#1e293b] rounded-xl px-7 py-4 hover:border-[#f59e0b]/25 transition-all duration-300 w-full sm:w-auto justify-center"
          >
            <Github size={18} className="text-[#f59e0b]" />
            <span className="font-body text-sm text-[#94a3b8] group-hover:text-[#f1f5f9] transition-colors duration-200">
              GitHub
            </span>
            <ArrowUpRight size={14} className="text-[#475569] group-hover:text-[#f59e0b] transition-colors duration-200" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
