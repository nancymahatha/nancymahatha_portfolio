
import React from 'react';
import Section from './Section';
import { SKILLS_DATA } from '../constants';
import { Skill } from '../types';

const WrenchScrewdriverIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
    </svg>
);


const SkillBar: React.FC<{ skill: Skill; index: number }> = ({ skill, index }) => {
  const [width, setWidth] = React.useState(0);
  const skillBarRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const timer = setTimeout(() => setWidth(skill.level), 100 + index * 100);
          return () => clearTimeout(timer);
        }
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
      }
    );

    if (skillBarRef.current) {
      observer.observe(skillBarRef.current);
    }

    return () => {
      if (skillBarRef.current) {
        observer.unobserve(skillBarRef.current);
      }
    };
  }, [skill.level, index]);

  return (
    <div ref={skillBarRef} className="group transition-transform duration-300 ease-in-out hover:scale-[1.03]">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-3">
          <span className="text-[#20C997]">{skill.icon}</span>
          <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">{skill.name}</h3>
        </div>
        <span className="font-semibold text-slate-600 dark:text-slate-400">{skill.level}%</span>
      </div>
      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-4 overflow-hidden relative">
        <div
          className="bg-gradient-to-r from-[#0D6EFD] to-[#20C997] h-full rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${width}%` }}
        ></div>
        {/* Shimmer effect on hover */}
        <div className="absolute top-0 left-0 h-full w-full rounded-full
                       bg-gradient-to-r from-transparent via-white/30 to-transparent
                       transform -translate-x-full group-hover:translate-x-0
                       transition-transform duration-500 ease-in-out">
        </div>
      </div>
    </div>
  );
};


const Skills: React.FC = () => {
  return (
    <Section id="skills" title="Technical Skills" icon={<WrenchScrewdriverIcon />} className="bg-slate-100/30 dark:bg-slate-900/50">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
        {SKILLS_DATA.map((skill, index) => (
          <SkillBar key={skill.name} skill={skill} index={index} />
        ))}
      </div>
    </Section>
  );
};

export default Skills;
