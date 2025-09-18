
import React from 'react';
import Section from './Section';
import { EDUCATION_DATA } from '../constants';
import type { EducationItem } from '../types';

const AcademicCapIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path d="M12 14l9-5-9-5-9 5 9 5z" />
        <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-5.998 12.078 12.078 0 01.665-6.479L12 14z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-5.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222 4 2.222V20M1 12v7a2 2 0 002 2h18a2 2 0 002-2v-7" />
    </svg>
);

const EducationCard: React.FC<EducationItem> = ({ degree, institution, duration, details }) => (
    <div className="bg-white dark:bg-slate-800/60 p-6 rounded-xl shadow-md hover:shadow-xl hover:scale-[1.02] hover:-translate-y-2 transform transition-all duration-300 border border-slate-200 dark:border-slate-700/50">
        <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-playfair font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#0D6EFD] to-[#20C997] bg-[length:200%_auto] animate-gradient-shift">{degree}</h3>
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400 pl-4">{duration}</span>
        </div>
        <h4 className="text-md font-semibold text-[#20C997] mb-3">{institution}</h4>
        <p className="text-slate-700 dark:text-slate-300 text-justify">{details}</p>
    </div>
);

const Education: React.FC = () => {
    return (
        <Section id="education" title="Education" icon={<AcademicCapIcon />}>
            <div className="max-w-4xl mx-auto space-y-8">
                {EDUCATION_DATA.map((item, index) => (
                    <EducationCard key={index} {...item} />
                ))}
            </div>
        </Section>
    );
};

export default Education;