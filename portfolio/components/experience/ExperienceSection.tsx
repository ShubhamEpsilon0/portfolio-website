'use client';

import React from 'react';
import { experiences } from '@/data/Experiiences';

const ExperienceSection = () => {
  return (
    <section id="experience" className="min-h-screen py-24 px-8 md:px-24 bg-[#282a36]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-[#f8f8f2] mb-16 text-center">Experience</h2>
        
        <div className="relative pl-4 md:pl-0">
          {/* Vertical Line */}
          <div className="absolute left-1 md:left-5.5 h-full w-0.5 bg-gradient-to-b from-[#bd93f9] via-[#ff79c6] to-[#50fa7b] opacity-30"></div>
          
          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <div key={index} className="relative flex flex-col items-start group">
                
                {/* Timeline Dot */}
                <div className="absolute left-[-1.5px] md:left-[14.5px] top-2 transform md:rotate-0 w-4 h-4 rounded-full bg-[#bd93f9] border-4 border-[#282a36] z-10 group-hover:scale-125 transition-transform duration-300 shadow-[0_0_10px_rgba(189,147,249,0.5)]"></div>
                
                {/* Content Area (Direct, No Card) */}
                <div className="w-full pl-10 md:pl-16">
                  <div className="transition-all duration-300 group-hover:translate-x-2">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                      <h3 className="text-2xl font-bold text-[#f8f8f2] leading-tight">
                        {exp.role} <span className="text-[#bd93f9] font-normal text-lg">@ {exp.company}</span>
                      </h3>
                      <span className="text-sm font-mono font-medium text-[#8be9fd] opacity-80">
                        {exp.period}
                      </span>
                    </div>
                    
                    <p className="text-[#f8f8f2] opacity-70 text-base leading-relaxed mb-4 max-w-4xl">
                      {exp.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map(skill => (
                        <span key={skill} className="text-[10px] uppercase tracking-widest font-mono text-[#50fa7b] opacity-60 bg-[#44475a] border border-[rgba(80,250,123,0.1)] px-2 py-0.5 rounded">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
