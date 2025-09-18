
import React from 'react';
import Section from './Section';
import { AWARDS_DATA } from '../constants';
import type { Award } from '../types';

const TrophyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l1.293-1.293a1 1 0 011.414 0l.586.586a1 1 0 001.414 0l.586-.586a1 1 0 011.414 0L15 6v13m-3-13V4m0 2a2 2 0 100 4 2 2 0 000-4z" />
    </svg>
);

const AwardItem: React.FC<{ award: Award; index: number }> = ({ award }) => {
  return (
    <li className="mb-10 ms-8 group">
        <span className="absolute flex items-center justify-center w-6 h-6 bg-[#20C997]/20 dark:bg-slate-900 rounded-full -start-3 ring-8 ring-white dark:ring-slate-900 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#20C997]/50">
            <svg className="w-2.5 h-2.5 text-[#20C997] dark:text-[#20C997]" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                <path d="M20 4a2 2 0 0 0-2-2h-2V1a1 1 0 0 0-2 0v1h-3V1a1 1 0 0 0-2 0v1H6V1a1 1 0 0 0-2 0v1H2a2 2 0 0 0-2 2v2h20V4Z"/>
                <path d="M0 18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8H0v10Zm5-8h10a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2Z"/>
            </svg>
        </span>
        <div className="p-4 bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm transition-all duration-300 group-hover:shadow-xl group-hover:border-[#20C997]/50 group-hover:-translate-y-1">
            <h3 className="text-lg font-playfair font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#0D6EFD] to-[#20C997] bg-[length:200%_auto] animate-gradient-shift">{award.title}</h3>
            <p className="text-base font-normal text-slate-600 dark:text-slate-400 mt-1 text-justify">{award.description}</p>
        </div>
    </li>
  );
};

const Awards: React.FC = () => {
    return (
        <Section id="awards" title="Awards & Achievements" icon={<TrophyIcon />} className="bg-slate-100/30 dark:bg-slate-900/50">
            <div className="max-w-2xl mx-auto">
                <ol className="relative border-s border-slate-300 dark:border-slate-600">
                  {AWARDS_DATA.map((award, index) => (
                    <AwardItem key={index} award={award} index={index} />
                  ))}
                </ol>
            </div>
        </Section>
    );
};

export default Awards;