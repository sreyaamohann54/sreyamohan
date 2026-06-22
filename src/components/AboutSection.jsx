import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 relative bg-circuit">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">About <span className="text-primary">Me</span></h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-[1.5]"
          >
            <div className="glass-card p-8 md:p-10 h-full">
              <h3 className="text-2xl font-semibold mb-4 text-white">Who am I?</h3>
              <p className="text-gray-300 mb-8 leading-relaxed text-lg">
                {personalInfo.bio}
              </p>
              
              <h3 className="text-2xl font-semibold mb-4 text-white">My Objective</h3>
              <p className="text-gray-300 mb-8 leading-relaxed text-lg">
                {personalInfo.objective}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-medium mb-3 text-primary">Strengths</h4>
                  <ul className="space-y-2">
                    {personalInfo.strengths.map((strength, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-300">
                        <div className="w-2 h-2 bg-secondary rounded-full"></div>
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-medium mb-3 text-primary">Languages</h4>
                  <div className="flex flex-wrap gap-2">
                    {personalInfo.languages.map((lang, idx) => (
                      <span key={idx} className="px-4 py-2 rounded-full border border-gray-600 text-gray-300 text-sm">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex-1 flex flex-col justify-center"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: 'Name', value: personalInfo.name },
                { label: 'Email', value: personalInfo.email },
                { label: 'Location', value: personalInfo.location },
                { label: 'Degree', value: personalInfo.degree }
              ].map((info, idx) => (
                <div key={idx} className="glass-card p-6 border-l-4 border-l-primary hover:translate-x-2 transition-transform">
                  <span className="text-sm text-gray-400 uppercase tracking-wider block mb-2">{info.label}</span>
                  <span className="font-medium text-lg text-white break-words">{info.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
