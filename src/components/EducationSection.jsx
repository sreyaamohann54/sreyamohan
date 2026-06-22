import React from 'react';
import { motion } from 'framer-motion';
import { education } from '../data/portfolioData';
import { GraduationCap, Award } from 'lucide-react';

const EducationSection = () => {
  return (
    <section id="education" className="py-20 bg-circuit">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-16 flex flex-col items-center text-center"
          >
            <div className="w-16 h-16 rounded-full glass flex items-center justify-center text-secondary mb-4 shadow-lg shadow-secondary/20">
              <GraduationCap size={32} />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">My <span className="text-secondary">Education</span></h2>
            <div className="w-20 h-1 bg-secondary rounded-full"></div>
          </motion.div>

          <div className="relative border-l-2 border-secondary/30 ml-4 md:ml-6 pl-8 md:pl-12 space-y-12">
            {education.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative"
              >
                <div className="absolute -left-[41px] md:-left-[57px] top-0 w-6 h-6 rounded-full bg-secondary border-4 border-dark shadow-[0_0_15px_rgba(139,92,246,0.5)]"></div>
                
                <div className="glass-card p-6 md:p-8 hover:-translate-y-1 transition-transform duration-300 group border-l-4 border-l-secondary">
                  <span className="inline-block px-4 py-1 rounded-full bg-secondary/20 text-secondary text-sm font-semibold mb-4 border border-secondary/30">
                    {edu.period}
                  </span>
                  <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-secondary transition-colors">{edu.degree}</h3>
                  <h4 className="text-lg text-gray-400 mb-4 font-medium">{edu.institution}</h4>
                  
                  {edu.score && (
                    <div className="flex items-center gap-2 text-gray-300 bg-white/5 inline-flex px-4 py-2 rounded-lg border border-white/10">
                      <Award size={18} className="text-primary" />
                      <span className="font-semibold">{edu.score}</span>
                    </div>
                  )}
                  
                  {edu.description && (
                    <p className="text-gray-400 mt-4 leading-relaxed">{edu.description}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
