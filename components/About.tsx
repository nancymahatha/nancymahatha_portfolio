
import React from 'react';
import Section from './Section';

const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);

const About: React.FC = () => {
  return (
    <Section id="about" title="About Me" icon={<UserIcon />} className="-mt-16 md:-mt-20 relative z-20">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-center max-w-5xl mx-auto">
        {/* Text Column */}
        <div className="md:col-span-3 text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
            <p className="text-justify">
              As a dedicated AI student and scholarship recipient at Birmingham University, I am deeply skilled in various tech projects and research. I am passionate about the field of Artificial Intelligence and committed to personal growth, always striving to make the most of every opportunity that comes my way.
            </p>
        </div>
        {/* Image Column */}
        <div className="md:col-span-2 flex justify-center">
          <div className="relative w-64 h-64 md:w-72 md:h-72 group animate-float-gentle">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0D6EFD] to-[#20C997] rounded-2xl transform rotate-6 group-hover:rotate-12 transition-transform duration-300"></div>
            <div className="absolute inset-0 bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-2">
                <img 
                    src="components/about me.jpg"
                    alt="stylish photo"
                    className="w-full h-full object-cover rounded-xl"
                />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;