import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../data/portfolioData';
import { Github, ExternalLink, Code2 } from 'lucide-react';

const ProjectsSection = () => {
  const [filter, setFilter] = useState('All');
  
  // Extract all unique tags
  const allTags = ['All', ...new Set(projects.flatMap(p => p.tags))];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.tags.includes(filter));

  return (
    <section id="projects" className="py-20 relative bg-circuit">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <div className="w-16 h-16 rounded-full glass flex items-center justify-center text-primary mx-auto mb-4 shadow-lg shadow-primary/20">
            <Code2 size={32} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Featured <span className="text-primary">Projects</span></h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto"></div>
        </motion.div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {allTags.map((tag, index) => (
            <button
              key={index}
              onClick={() => setFilter(tag)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                filter === tag 
                  ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                  : 'glass text-gray-300 hover:bg-white/10'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="glass-card overflow-hidden group border-t-4 border-t-primary flex flex-col"
              >
                <div className="relative h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-dark/40 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 z-20 bg-dark/80 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full font-semibold border border-white/10">
                    {project.date}
                  </div>
                </div>
                
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-gray-400 mb-6 flex-grow leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className="text-sm text-gray-500 uppercase tracking-wider mb-2 font-semibold">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t, idx) => (
                        <span key={idx} className="text-xs bg-white/5 border border-white/10 text-gray-300 px-2 py-1 rounded-md">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4 mt-auto pt-4 border-t border-gray-700/50">
                    <a href={project.githubUrl} className="flex items-center gap-2 text-sm font-medium text-white hover:text-primary transition-colors">
                      <Github size={18} />
                      Code
                    </a>
                    <a href={project.liveUrl} className="flex items-center gap-2 text-sm font-medium text-white hover:text-primary transition-colors">
                      <ExternalLink size={18} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
