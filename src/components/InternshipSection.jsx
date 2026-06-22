import React from 'react';
import { motion } from 'framer-motion';
import { internships } from '../data/portfolioData';
import { Briefcase, CheckCircle2 } from 'lucide-react';

const InternshipSection = () => {
  return (
    <section id="internship" className="py-20 relative bg-circuit">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <div className="w-16 h-16 rounded-full glass flex items-center justify-center text-secondary mx-auto mb-4 shadow-lg shadow-secondary/20">
            <Briefcase size={32} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Internship <span className="text-secondary">& Experience</span></h2>
          <div className="w-20 h-1 bg-secondary rounded-full mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {internships.map((internship, index) => (
            <motion.div
              key={internship.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glass-card p-8 md:p-10 border-l-4 border-l-secondary"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{internship.role}</h3>
                  <h4 className="text-xl text-secondary">{internship.company}</h4>
                </div>
                <span className="bg-white/10 text-gray-300 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap border border-white/10">
                  {internship.period}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                <div>
                  <h5 className="text-lg font-semibold text-white mb-4 border-b border-gray-700 pb-2">Key Responsibilities</h5>
                  <ul className="space-y-3">
                    {internship.points.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-400">
                        <CheckCircle2 size={18} className="text-secondary shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h5 className="text-lg font-semibold text-white mb-4 border-b border-gray-700 pb-2">Projects Completed</h5>
                  <ul className="space-y-3">
                    {internship.projectsCompleted.map((project, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-400">
                        <div className="w-2 h-2 rounded-full bg-primary shrink-0 mt-2"></div>
                        <span className="leading-relaxed">{project}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InternshipSection;
