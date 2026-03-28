import React from 'react';
import { projects } from '@/data/mock';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight } from 'lucide-react';

const ProjectsSection = () => {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="projects" className="py-28 lg:py-36 px-6">
      <div
        ref={ref}
        className={`max-w-5xl mx-auto transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        {/* Section label */}
        <div className="flex items-center gap-4 mb-10">
          <span className="text-[#f59e0b] font-body text-xs tracking-[0.2em] uppercase">
            03 — Work
          </span>
          <div className="h-px flex-1 bg-[#1e293b]" />
        </div>

        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#f1f5f9] mb-4">
          Featured Projects
        </h2>
        <p className="font-body text-base text-[#64748b] mb-14 max-w-xl">
          A selection of production-grade AI systems I've designed and shipped.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <div
              key={project.id}
              className={`group relative bg-[#0a1128]/60 border border-[#1e293b] rounded-xl p-7 hover:border-[#f59e0b]/25 transition-all duration-400 hover:shadow-[0_0_40px_rgba(245,158,11,0.06)] ${
                i === 0 ? 'md:col-span-2' : ''
              }`}
            >
              {/* Project number and arrow */}
              <div className="flex items-center justify-between mb-5">
                <span className="font-body text-[11px] tracking-[0.15em] uppercase text-[#475569]">
                  Project {String(i + 1).padStart(2, '0')}
                </span>
                <div className="w-8 h-8 rounded-full border border-[#1e293b] flex items-center justify-center group-hover:border-[#f59e0b]/30 group-hover:bg-[#f59e0b]/5 transition-all duration-300">
                  <ArrowUpRight
                    size={14}
                    className="text-[#475569] group-hover:text-[#f59e0b] transition-colors duration-200"
                  />
                </div>
              </div>

              {/* Title */}
              <h3 className="font-display text-xl font-semibold text-[#f1f5f9] mb-3 group-hover:text-[#f59e0b] transition-colors duration-200">
                {project.title}
              </h3>

              {/* Description */}
              <p className="font-body text-sm text-[#94a3b8] leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, j) => (
                  <Badge
                    key={j}
                    variant="outline"
                    className="border-[#1e293b] text-[#64748b] font-body text-[11px] bg-transparent hover:border-[#f59e0b]/20 hover:text-[#f59e0b]/80 transition-all duration-200"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
