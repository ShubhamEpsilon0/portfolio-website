import React from "react";

import {
  Description,
  EngineeringPhilosophy,
  TechnicalSkills,
  EngineeringAwards,
  EngineeringTalks,
  TeachingAndMentoringExperience,
  EngineeringImpact,
} from "@/data/AboutMe";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="min-h-screen py-24 px-8 md:px-24 bg-[#1e1f29]"
    >
      <div className="max-w-8xl mx-auto">
        <h2 className="text-4xl font-bold text-[#f8f8f2] mb-16 text-center">
          About Me
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-10 gap-12 mb-20">
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-2xl font-semibold mb-4 text-[#bd93f9]">
              Who I am
            </h3>
            <p className="text-lg leading-relaxed text-[#f8f8f2] opacity-90">
              {Description}
            </p>
            <div className="mt-8 pt-8 border-t border-[rgba(255,255,255,0.05)]">
              <h4 className="text-xl font-semibold mb-6 text-[#bd93f9]">
                Engineering Philosophy
              </h4>
              <ul className="space-y-4">
                {EngineeringPhilosophy.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-[#f8f8f2] opacity-80 group"
                  >
                    <span className="text-[#50fa7b] mt-1.5 text-xs transition-transform group-hover:scale-125">
                      ✦
                    </span>
                    <span className="text-lg leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="lg:col-span-4 space-y-6 bg-[#282a36] p-8 rounded-xl border border-[rgba(189,147,249,0.2)] shadow-xl h-fit">
            <h3 className="text-xl font-semibold mb-8 text-[#bd93f9] border-b border-[rgba(189,147,249,0.1)] pb-2">
              Technical Skills
            </h3>

            <div className="space-y-8">
              {TechnicalSkills.map((bucket) => (
                <div key={bucket.category}>
                  <h4 className="text-[#8be9fd] text-xs font-mono uppercase tracking-wider mb-3 opacity-80">
                    {bucket.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {bucket.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-[#44475a] text-[#f8f8f2] rounded-md text-[13px] border border-[rgba(255,255,255,0.05)] hover:border-[#bd93f9] transition-colors cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-[#bd93f9] mb-6">
              Engineering Impact
            </h3>
            <div className="space-y-4">
              {EngineeringImpact.map((experience) => (
                <div
                  key={experience.title}
                  className="bg-[#282a36] p-6 rounded-lg border border-[rgba(255,255,255,0.05)] hover:bg-[#44475a] transition-all"
                >
                  <h4 className="text-[#8be9fd] font-medium mb-1">
                    {experience.title}
                  </h4>
                  <p className="text-[#f8f8f2] opacity-80 text-sm">
                    {experience.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-[#bd93f9] mb-6">
              Teaching & Mentoring
            </h3>
            <div className="space-y-4">
              {TeachingAndMentoringExperience.map((experience) => (
                <div
                  key={experience.title}
                  className="bg-[#282a36] p-6 rounded-lg border border-[rgba(255,255,255,0.05)] hover:bg-[#44475a] transition-all"
                >
                  <h4 className="text-[#8be9fd] font-medium mb-1">
                    {experience.title}
                  </h4>
                  <p className="text-[#f8f8f2] opacity-80 text-sm">
                    {experience.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-20">
          <h3 className="text-2xl font-semibold text-[#bd93f9] mb-8 text-center">
            Technical Talks
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EngineeringTalks.map((talk) => (
              <div
                key={talk.title}
                className="p-6 bg-[#282a36] rounded-lg border-l-4 border-[#ff79c6] hover:bg-[#44475a] transition-all"
              >
                <h4 className="text-[#f8f8f2] font-semibold text-lg">
                  {talk.title}
                </h4>
                <p className="text-[#bd93f9] text-sm mb-2">{talk.location}</p>
                <p className="text-[#f8f8f2] opacity-70 text-sm">
                  {talk.audienceSize}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-[#bd93f9] mb-8 text-center">
            Awards & Recognition
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EngineeringAwards.map((award) => (
              <div
                key={award.title}
                className="p-6 bg-[#282a36] rounded-xl border border-[rgba(255,255,255,0.05)] text-center group hover:bg-[#44475a] transition-all"
              >
                <div className="text-3xl mb-4">🏆</div>
                <h4 className="text-[#f8f8f2] font-bold mb-1">{award.title}</h4>
                <p className="text-[#8be9fd] text-xs font-mono mb-3">
                  {award.org}
                </p>
                <p className="text-[#f8f8f2] opacity-70 text-sm leading-snug">
                  {award.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
