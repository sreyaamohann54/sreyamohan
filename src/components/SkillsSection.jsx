import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/portfolioData';
import { Cpu } from 'lucide-react';

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 relative bg-circuit">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <div className="w-16 h-16 rounded-full glass flex items-center justify-center text-primary mx-auto mb-4 shadow-lg shadow-primary/20">
            <Cpu size={32} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Technical <span className="text-primary">Skills</span></h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skillGroup, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 group hover:-translate-y-2 transition-all duration-300 border-t-4 border-t-primary/50 hover:border-t-primary"
            >
              <h3 className="text-xl font-bold mb-6 text-white text-center group-hover:text-primary transition-colors">{skillGroup.category}</h3>
              <div className="flex flex-wrap gap-3 justify-center">
                {skillGroup.items.map((item, idx) => (
                  <span 
                    key={idx} 
                    className="bg-white/5 hover:bg-primary/20 border border-white/10 hover:border-primary/50 text-gray-300 hover:text-white px-4 py-2 rounded-lg text-sm transition-all duration-300 cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
