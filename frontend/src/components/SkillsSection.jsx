import React from 'react';
import { skills } from '@/data/mock';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Badge } from '@/components/ui/badge';
import { Brain, Database, Code2, Settings } from 'lucide-react';

const iconMap = {
  'LLMs & Generative AI': Brain,
  'Vector & Data': Database,
  'AI Applications': Code2,
  'Engineering & DevOps': Settings,
};

const SkillsSection = () => {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="skills" className="py-28 lg:py-36 px-6 relative">
      {/* Subtle background variation */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#080e1c]/50 to-transparent pointer-events-none" />

      <div
        ref={ref}
        className={`max-w-5xl mx-auto relative z-10 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        {/* Section label */}
        <div className="flex items-center gap-4 mb-10">
          <span className="text-[#f59e0b] font-body text-xs tracking-[0.2em] uppercase">
            02 — Expertise
          </span>
          <div className="h-px flex-1 bg-[#1e293b]" />
        </div>

        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#f1f5f9] mb-14">
          Skills & Tools
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((skill, i) => {
            const Icon = iconMap[skill.category] || Brain;
            return (
              <div
                key={i}
                className="group bg-[#0a1128]/60 border border-[#1e293b] rounded-xl p-6 hover:border-[#f59e0b]/20 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2.5 rounded-lg bg-[#f59e0b]/8 border border-[#f59e0b]/10">
                    <Icon size={18} className="text-[#f59e0b]" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#f1f5f9]">
                    {skill.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, j) => (
                    <Badge
                      key={j}
                      variant="secondary"
                      className="bg-[#1e293b]/60 text-[#94a3b8] border border-[#1e293b] font-body text-xs py-1 px-3 hover:bg-[#f59e0b]/10 hover:text-[#f59e0b] hover:border-[#f59e0b]/20 transition-all duration-200 cursor-default"
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
