
import React, { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';

const NavLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a
    href={href}
    className="text-slate-700 dark:text-slate-300 hover:text-[#20C997] dark:hover:text-[#20C997] transition-colors duration-300 font-medium"
  >
    {children}
  </a>
);

const Logo: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform hover:scale-110 transition-transform duration-300">
    <defs>
        <linearGradient id="logoGradient" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#0D6EFD" />
            <stop offset="1" stopColor="#20C997" />
        </linearGradient>
    </defs>
    <path d="M4 28V4L16 20V4L28 28V4" stroke="url(#logoGradient)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);


const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#education', label: 'Education' },
    { href: '#awards', label: 'Awards' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 md:px-10 flex justify-between items-center h-16">
        <a href="#" aria-label="Homepage">
          <Logo />
        </a>
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
          <ThemeToggle />
        </nav>
        <div className="md:hidden flex items-center">
            <ThemeToggle />
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="ml-4 p-2 rounded-md text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700" aria-label="Open menu">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
            </button>
        </div>
      </div>
       {isMenuOpen && (
        <div className="md:hidden bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm">
            <nav className="flex flex-col items-center space-y-4 py-4">
                {navLinks.map(link => (
                    <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-slate-700 dark:text-slate-300 hover:text-[#20C997] dark:hover:text-[#20C997] transition-colors duration-300 font-medium text-lg">
                        {link.label}
                    </a>
                ))}
            </nav>
        </div>
        )}
    </header>
  );
};

export default Header;