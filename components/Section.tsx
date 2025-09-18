
import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, title, children, className = '', icon }) => {
  return (
    <section id={id} className={`w-full py-12 md:py-16 ${className}`}>
      <div className="container mx-auto px-6 md:px-10">
        <h2 className="text-3xl md:text-4xl font-bold font-playfair text-center mb-12">
            <div className="flex items-center justify-center gap-4 bg-clip-text text-transparent bg-gradient-to-r from-[#0D6EFD] to-[#20C997] bg-[length:200%_auto] animate-gradient-shift">
                {icon}
                <span>{title}</span>
            </div>
        </h2>
        {children}
      </div>
    </section>
  );
};

export default Section;