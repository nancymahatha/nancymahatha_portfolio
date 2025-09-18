import React from 'react';
import type { Project, Skill, EducationItem, Award } from './types';

// ICONS
const BrainIcon = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 2 },
    React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547a2 2 0 00-.547 1.806l.477 2.387a6 6 0 00.517 3.86l.158.318a6 6 0 00.517 3.86l2.387.477a2 2 0 001.806-.547a2 2 0 00.547-1.806l-.477-2.387a6 6 0 00-.517-3.86l-.158-.318a6 6 0 00-.517-3.86l-2.387-.477a2 2 0 00-1.806.547M12 6.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5zM12 6.5V3.5" })
);

const CodeIcon = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 2 },
    React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" })
);

const EyeIcon = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 2 },
    React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z" }),
    React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" })
);

const ChipIcon = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 2 },
    React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M12 6.343A5.657 5.657 0 0117.657 12 5.657 5.657 0 0112 17.657 5.657 5.657 0 016.343 12 5.657 5.657 0 0112 6.343z" })
);

const BeakerIcon = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 2 },
    React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547a2 2 0 00-.547 1.806l.477 2.387a6 6 0 00.517 3.86l.158.318a6 6 0 00.517 3.86l2.387.477a2 2 0 001.806-.547a2 2 0 00.547-1.806l-.477-2.387a6 6 0 00-.517-3.86l-.158-.318a6 6 0 00-.517-3.86l-2.387-.477a2 2 0 00-1.806.547M12 6.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5zM12 6.5V3" })
);

// SKILLS
export const SKILLS_DATA: Skill[] = [
  { name: 'Python', icon: React.createElement(CodeIcon, null), level: 95 },
  { name: 'Computer Vision', icon: React.createElement(EyeIcon, null), level: 85 },
  { name: 'IoT and Automation', icon: React.createElement(ChipIcon, null), level: 80 },
  { name: 'Prototyping', icon: React.createElement(BeakerIcon, null), level: 90 },
  { name: 'DSA', icon: React.createElement(BrainIcon, null), level: 90 },
  { name: 'Research', icon: React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", className: "h-6 w-6", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 2 }, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", d: "M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" })), level: 85 },
];

// PROJECTS
export const PROJECTS_DATA: Project[] = [
  {
    title: 'AI-Powered Roman Nepali Complaint Platform',
    date: 'July 2025',
    description: 'Developed a user-friendly web app for submitting complaints in Roman Nepali...',
    category: 'Web Development',
    imageUrl: 'public/images/Standard-Customer-Complaint-Form-in-Doc-1.jpg',
  },
  {
    title: 'AI-Based Nutrition Planner',
    date: 'April 2025',
    description: 'Co-developed a smart diet planner along with a RAG-powered chatbot...',
    category: 'AI',
    imageUrl: 'public/images/OIP (2).webp',
  },
  {
    title: 'AI-Powered Fake News Detection Model',
    date: 'May 2025',
    description: 'Developed a machine learning model to classify real and fake news...',
    category: 'AI',
    imageUrl: 'public/images/download.webp',
  },
  {
    title: 'AI Fireline Generation for Wildfire Prevention',
    date: 'June 2024',
    description: 'Developed a model using AI to generate optimal firelines for containing breakouts...',
    category: 'AI',
    imageUrl: 'public/images/forest-fire-4k-yf.jpg',
  },
  {
    title: 'Smart Weather Station',
    date: 'December 2024',
    description: 'Designed and simulated a smart weather station using Tinkercad...',
    category: 'Simulation',
    imageUrl: 'public/images/OIP.webp',
  },
  {
    title: 'Hospital Management System using OOP & GUI',
    date: 'November 2024',
    description: 'Designed and developed a comprehensive Hospital Management System...',
    category: 'Software Development',
    imageUrl: 'public/images/GettyImages-1419877131.webp',
  },
];

// EDUCATION
export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: 'Bsc. Hons in Computer Science and Artificial Intelligence',
    institution: 'Birmingham University, Sunway College, Kathmandu',
    duration: 'Autumn 2024 - onwards',
    details: 'Currently in 2nd semester, 1st year. Recent Grade: First class.',
  },
  {
    degree: 'High School',
    institution: 'Kathmandu Model College (KMC)',
    duration: 'Year 2023',
    details: 'Completed +2, specializing in Science-Biology.',
  },
];

// AWARDS
export const AWARDS_DATA: Award[] = [
    {
      title: '1st Runner Up in Forewarn Disaster Hackathon Nepal-2024',
      description: 'Project: AI generated firelines for fire breakout in community forest.',
    },
    {
      title: '2nd Runner Up in Sunway Innovation Fest',
      description: 'Project: Personalised nutrition planner.',
    },
    {
      title: 'Scholarship Award',
      description: 'Awarded a scholarship at Sunway College Kathmandu for academic excellence.',
    },
    {
      title: 'Merit-Based Scholarship',
      description: 'Secured 2nd position in the entrance examination for +2 at KMC.',
    },
];
