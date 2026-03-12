import HeroSection from '@/components/hero_section/HeroSection';
import AIAssistant from '@/components/ai_assistant/AIAssistant';

export default function Home() {
  return (
    <main>
      <section id="home">
        <HeroSection />
      </section>

      <section id="about" className="min-h-screen py-24 px-8 md:px-24 bg-[#1e1f29]">
        <div className="max-w-8xl mx-auto">
          <h2 className="text-4xl font-bold text-[#f8f8f2] mb-16 text-center">About Me</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-10 gap-12 mb-20">
            <div className="lg:col-span-6 space-y-6">
              <h3 className="text-2xl font-semibold mb-4 text-[#bd93f9]">Who I am</h3>
              <p className="text-lg leading-relaxed text-[#f8f8f2] opacity-90">
                I’m a software engineer passionate about building systems that solve real-world problems. I enjoy working across the stack — from crafting intuitive user interfaces to designing the backend and systems that power them. What excites me most about engineering is understanding what lies beneath abstractions and turning complex ideas into reliable, production-ready software.
              </p>
              <div className="mt-8 pt-8 border-t border-[rgba(255,255,255,0.05)]">
                <h4 className="text-xl font-semibold mb-6 text-[#bd93f9]">Engineering Philosophy</h4>
                <ul className="space-y-4">
                  {[
                    'Understand the abstraction before relying on it.',
                    'Write code for humans first, machines second.',
                    'Simple systems are often the most reliable systems.'
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-[#f8f8f2] opacity-80 group">
                      <span className="text-[#50fa7b] mt-1.5 text-xs transition-transform group-hover:scale-125">✦</span>
                      <span className="text-lg leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="lg:col-span-4 space-y-6 bg-[#282a36] p-8 rounded-xl border border-[rgba(189,147,249,0.2)] shadow-xl h-fit">
              <h3 className="text-xl font-semibold mb-8 text-[#bd93f9] border-b border-[rgba(189,147,249,0.1)] pb-2">Technical Skills</h3>
              
              <div className="space-y-8">
                {[
                  { category: 'Languages', skills: ['C++', 'Python', 'TypeScript', 'JavaScript', 'Java'] },
                  { category: 'Frameworks', skills: ['React-Native','React','Next.js','Node.js'] },
                  { category: 'Databases', skills: ['PostgreSQL', 'MongoDB', 'Redis'] },
                  { category: 'Systems & Infra', skills: ['Docker', 'AWS', 'Linux Kernel', 'Distributed Systems'] },
                  { category: 'AI Engineering', skills: ['LLM Integration (AWS Bedrock)', 'RAG',  'Vector Search','Context Engineering',] }
                ].map((bucket) => (
                  <div key={bucket.category}>
                    <h4 className="text-[#8be9fd] text-xs font-mono uppercase tracking-wider mb-3 opacity-80">{bucket.category}</h4>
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
              <h3 className="text-2xl font-semibold text-[#bd93f9] mb-6">Engineering Impact</h3>
              <div className="space-y-4">
                <div className="bg-[#282a36] p-6 rounded-lg border border-[rgba(255,255,255,0.05)] hover:border-[#bd93f9] transition-colors">
                  <h4 className="text-[#8be9fd] font-medium mb-1">Tally Edge</h4>
                  <p className="text-[#f8f8f2] opacity-80 text-sm">Led full-stack development for a product serving millions of users across India.</p>
                </div>
                <div className="bg-[#282a36] p-6 rounded-lg border border-[rgba(255,255,255,0.05)] hover:border-[#bd93f9] transition-colors">
                  <h4 className="text-[#8be9fd] font-medium mb-1">ASU Kernel Autograder</h4>
                  <p className="text-[#f8f8f2] opacity-80 text-sm">Built a customizable system reducing grading effort by multiple days per assignment.</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-[#bd93f9] mb-6">Teaching & Mentoring</h3>
              <div className="space-y-4">
                <div className="bg-[#282a36] p-6 rounded-lg border border-[rgba(255,255,255,0.05)] hover:border-[#bd93f9] transition-colors">
                  <h4 className="text-[#8be9fd] font-medium mb-1">Mentorship</h4>
                  <p className="text-[#f8f8f2] opacity-80 text-sm">Mentored 10+ interns on systems programming, networking, and application development.</p>
                </div>
                <div className="bg-[#282a36] p-6 rounded-lg border border-[rgba(255,255,255,0.05)] hover:border-[#bd93f9] transition-colors">
                  <h4 className="text-[#8be9fd] font-medium mb-1">Engineering Training</h4>
                  <p className="text-[#f8f8f2] opacity-80 text-sm">Trained 60+ engineers through intensive internal programs at Tally.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-20">
            <h3 className="text-2xl font-semibold text-[#bd93f9] mb-8 text-center">Technical Talks</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: 'Unwrapping the Abstractions', location: 'Engineering Colleges, Bangalore', description: 'Deep dive into what lies beneath common software layers.' },
                { title: 'Mastering Production Quality Code', location: 'Engineering Colleges, Bangalore', description: 'Art of writing maintainable and reliable production-ready software.' }
              ].map((talk) => (
                <div key={talk.title} className="p-6 bg-[#282a36] rounded-lg border-l-4 border-[#ff79c6]">
                  <h4 className="text-[#f8f8f2] font-semibold text-lg">{talk.title}</h4>
                  <p className="text-[#bd93f9] text-sm mb-2">{talk.location}</p>
                  <p className="text-[#f8f8f2] opacity-70 text-sm">Delivered to audiences of 100+ students.</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-[#bd93f9] mb-8 text-center">Awards & Recognition</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'Rising Star Award', org: 'Tally', desc: 'Built a gateway system reducing integration timelines by 95%.' },
                { title: 'Star of the Quarter', org: 'Tally', desc: 'Contributed to a high-performance asynchronous C++ layer.' },
                { title: '3rd Place - HackSoda', org: 'Hackathon', desc: 'TnC Digest - Chrome extension for summarizing privacy policies.' }
              ].map((award) => (
                <div key={award.title} className="p-6 bg-[#282a36] rounded-xl border border-[rgba(255,255,255,0.05)] text-center group hover:bg-[#44475a] transition-all">
                  <div className="text-3xl mb-4">🏆</div>
                  <h4 className="text-[#f8f8f2] font-bold mb-1">{award.title}</h4>
                  <p className="text-[#8be9fd] text-xs font-mono mb-3">{award.org}</p>
                  <p className="text-[#f8f8f2] opacity-70 text-sm leading-snug">{award.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      <section id="projects" className="min-h-screen py-24 px-8 md:px-24 bg-[#282a36]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-[#f8f8f2] mb-16 text-center">Featured Projects</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Tally Edge',
                description: 'Full-stack API gateway system used by millions. Focused on high-performance protocol translation and security.',
                image: '/projects/tally-edge.png',
                github: 'https://github.com/ShubhamNigam/tally-edge',
                tags: ['C++', 'Systems', 'Next.js']
              },
              {
                title: 'ASU Kernel Autograder',
                description: 'Automated grading infrastructure for kernel module projects, reducing grading effort by days across semesters.',
                image: '/projects/asu-autograder.png',
                github: 'https://github.com/ShubhamNigam/kernel-autograder',
                tags: ['Python', 'Linux', 'GradeShell']
              },
              {
                title: 'TnC Digest',
                description: 'A Chrome extension that summarizes complex privacy policies and terms of service using NLP.',
                image: '/projects/tnc-digest.png',
                github: 'https://github.com/ShubhamNigam/tnc-digest',
                tags: ['JavaScript', 'NLP', 'Chrome API']
              },{
                title: 'Tally Edge1',
                description: 'Full-stack API gateway system used by millions. Focused on high-performance protocol translation and security.',
                image: '/projects/tally-edge.png',
                github: 'https://github.com/ShubhamNigam/tally-edge',
                tags: ['C++', 'Systems', 'Next.js']
              },
              {
                title: 'ASU Kernel Autograder1',
                description: 'Automated grading infrastructure for kernel module projects, reducing grading effort by days across semesters.',
                image: '/projects/asu-autograder.png',
                github: 'https://github.com/ShubhamNigam/kernel-autograder',
                tags: ['Python', 'Linux', 'GradeShell']
              },
              {
                title: 'TnC Digest1',
                description: 'A Chrome extension that summarizes complex privacy policies and terms of service using NLP.',
                image: '/projects/tnc-digest.png',
                github: 'https://github.com/ShubhamNigam/tnc-digest',
                tags: ['JavaScript', 'NLP', 'Chrome API']
              }
            ].map((project) => (
              <div 
                key={project.title} 
                className="group bg-[#1e1f29] rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.05)] hover:border-[#bd93f9] transition-all hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e1f29] to-transparent opacity-60"></div>
                </div>
                
                <div className="p-6 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] uppercase tracking-widest font-mono text-[#8be9fd] opacity-80">{tag}</span>
                    ))}
                  </div>
                  <h3 className="text-xl font-bold text-[#f8f8f2]">{project.title}</h3>
                  <p className="text-[#6272a4] text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                  
                  <div className="pt-4">
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#282a36] text-[#f8f8f2] rounded-lg text-sm font-medium border border-[rgba(255,255,255,0.1)] hover:bg-[#bd93f9] hover:text-[#282a36] transition-all group/btn"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
                      View Code
                      <span className="transition-transform group-hover/btn:translate-x-1">→</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-12 px-8 md:px-24 bg-[#1e1f29] border-t border-[rgba(255,255,255,0.05)]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-xl font-bold text-[#f8f8f2]">Shubham Nigam<span className="text-[#ff79c6]">.</span></span>
            <p className="text-[#6272a4] text-sm font-mono">Building systems with precision.</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8">
            {['Home', 'About', 'Projects'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="text-[#f8f8f2] opacity-70 hover:opacity-100 hover:text-[#bd93f9] transition-all text-sm font-medium"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex gap-6">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-[#6272a4] hover:text-[#50fa7b] transition-all transform hover:scale-110" aria-label="GitHub">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-[#6272a4] hover:text-[#8be9fd] transition-all transform hover:scale-110" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect width="4" height="12" x="2" y="9"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="mailto:nigamshubham14@gmail.com" className="text-[#6272a4] hover:text-[#ff79c6] transition-all transform hover:scale-110" aria-label="Email">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
            </a>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-[rgba(255,255,255,0.05)] text-center">
          <p className="text-[#6272a4] text-xs">
            © {new Date().getFullYear()} Shubham Nigam. All rights reserved. 
            <span className="mx-2">|</span> 
            Built with React & Next.js
          </p>
        </div>
      </footer>
      <AIAssistant />
    </main>
  );
}
