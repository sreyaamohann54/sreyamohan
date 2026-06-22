import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-50 dark:bg-black py-12 border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tighter mb-2">
            {personalInfo.name.split(' ')[0]}<span className="text-primary">.</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
        </div>
        
        <div className="flex gap-4">
          {personalInfo.socials.map((social, index) => {
            const Icon = social.icon;
            return (
              <a 
                key={index} 
                href={social.url} 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center glass-card hover:text-primary transition-colors"
              >
                <Icon size={18} />
              </a>
            );
          })}
        </div>
        
        <button 
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-colors"
        >
          <ArrowUp size={20} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
