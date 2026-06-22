import React from 'react';
import { motion } from 'framer-motion';
import { certifications } from '../data/portfolioData';
import { Award } from 'lucide-react';

const CertificationsSection = () => {
  return (
    <section id="certifications" className="py-20 relative bg-circuit">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <div className="w-16 h-16 rounded-full glass flex items-center justify-center text-primary mx-auto mb-4 shadow-lg shadow-primary/20">
            <Award size={32} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Licenses & <span className="text-primary">Certifications</span></h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass-card p-6 flex items-start gap-4 hover:-translate-y-1 transition-all duration-300 border-l-4 border-l-primary"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 border border-primary/20">
                <Award size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1 leading-snug">{cert.title}</h3>
                <p className="text-gray-400 font-medium">{cert.issuer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
