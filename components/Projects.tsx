
import React, { useState, useMemo } from 'react';
import Section from './Section';
import { PROJECTS_DATA } from '../constants';
import type { Project } from '../types';

const FolderIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
    </svg>
);

const ProjectCard: React.FC<Project> = ({ title, date, description, imageUrl }) => (
    <div className="bg-white dark:bg-slate-800/60 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 transform transition-all duration-300 flex flex-col h-full border border-slate-200 dark:border-slate-700/50 overflow-hidden">
        <img src={imageUrl} alt={title} className="w-full h-48 object-cover"/>
        <div className="p-6 flex flex-col flex-grow">
            <div className="flex-grow">
                <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-playfair font-bold pr-4 bg-clip-text text-transparent bg-gradient-to-r from-[#0D6EFD] to-[#20C997] bg-[length:200%_auto] animate-gradient-shift">
                        {title}
                    </h3>
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-900/50 px-2 py-1 rounded-full whitespace-nowrap">{date}</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm text-justify">
                    {description}
                </p>
            </div>
        </div>
    </div>
);


const Projects: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = useMemo(() => {
        const allCategories = PROJECTS_DATA.map(p => p.category);
        return ['All', ...Array.from(new Set(allCategories))];
    }, []);

    const filteredProjects = useMemo(() => {
        if (selectedCategory === 'All') {
            return PROJECTS_DATA;
        }
        return PROJECTS_DATA.filter(project => project.category === selectedCategory);
    }, [selectedCategory]);

    return (
        <Section id="projects" title="Projects" icon={<FolderIcon />}>
            <div className="flex justify-center flex-wrap gap-4 mb-12">
                {categories.map(category => (
                    <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-4 py-2 rounded-full font-medium text-sm transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#20C997] dark:focus:ring-offset-slate-800 ${
                          selectedCategory === category
                            ? 'bg-gradient-to-r from-[#0D6EFD] to-[#20C997] text-white shadow-md'
                            : 'bg-slate-200/60 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300 hover:bg-[#20C997]/20 dark:hover:bg-[#20C997]/30'
                        }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {filteredProjects.map((project, index) => (
                    <ProjectCard key={index} {...project} />
                ))}
            </div>
        </Section>
    );
};

export default Projects;