import React from 'react';
import { personalInfo } from '@/data/mock';

const Footer = () => {
  return (
    <footer className="py-8 px-6 border-t border-[#1e293b]/50">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-display text-lg font-bold text-[#f59e0b]">
            {personalInfo.name.charAt(0)}.
          </span>
          <span className="font-body text-xs text-[#475569]">
            © {new Date().getFullYear()} {personalInfo.name}
          </span>
        </div>
        <p className="font-body text-xs text-[#475569]">
          Built with precision.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
