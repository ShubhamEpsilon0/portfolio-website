import React from 'react'
import { projects } from '@/data/Projects'

const ProjectsSection = () => {
  return (
    <section id="projects" className="min-h-screen py-24 px-8 md:px-24 bg-[#1e1f29]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-[#f8f8f2] mb-16 text-center">Featured Projects</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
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
  )
}

export default ProjectsSection