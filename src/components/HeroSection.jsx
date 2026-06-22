import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { Download, ArrowRight, Mail } from 'lucide-react';

const HeroSection = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);

  const roles = [personalInfo.role, "Embedded Systems Enthusiast", "Hardware Developer"];

  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, typingSpeed);

    return () => clearInterval(ticker);
  }, [text, isDeleting, loopNum]);

  const tick = () => {
    let i = loopNum % roles.length;
    let fullText = roles[i];
    let updatedText = isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (isDeleting) {
      setTypingSpeed(prevSpeed => prevSpeed / 2);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setTypingSpeed(2000); // pause at end
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setTypingSpeed(100);
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 bg-circuit">
      {/* Background blobs for glassmorphism effect */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-[100px] opacity-70 animate-blob"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-secondary/20 rounded-full mix-blend-screen filter blur-[100px] opacity-70 animate-blob animation-delay-2000"></div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col-reverse md:flex-row items-center gap-12">
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass-card p-8 md:p-12 w-full max-w-2xl"
          >
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 text-white">
              Hi, I'm <span className="text-gradient">{personalInfo.name}</span>
            </h1>
            <h2 className="text-xl md:text-2xl font-semibold mb-6 h-16 md:h-10 text-gray-300">
              <span className="wrap">{text}</span>
              <span className="animate-pulse text-primary">|</span>
            </h2>
            <p className="text-base md:text-lg text-gray-400 mb-8 leading-relaxed">
              {personalInfo.tagline}
            </p>
            
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center md:justify-start">
              <a href="#projects" className="px-6 py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-all flex items-center justify-center gap-2 group shadow-lg shadow-primary/25">
                View Projects 
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#" className="px-6 py-3 rounded-xl glass text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                Download Resume
                <Download size={18} />
              </a>
              <a href="#contact" className="px-6 py-3 rounded-xl border border-gray-600 text-gray-300 hover:border-gray-400 hover:text-white transition-all flex items-center justify-center gap-2">
                Contact Me
                <Mail size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 flex justify-center md:justify-end"
        >
          <div className="w-64 h-64 md:w-96 md:h-96 rounded-3xl glass-card p-3 flex items-center justify-center relative shadow-2xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-secondary/30 mix-blend-overlay z-10 group-hover:opacity-0 transition-opacity duration-500"></div>
            <img src="https://kommodo.ai/i/1nJUzuv0nE7itORxa0qd" alt="Profile" className="w-full h-full object-cover rounded-2xl filter grayscale hover:grayscale-0 transition-all duration-500" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
