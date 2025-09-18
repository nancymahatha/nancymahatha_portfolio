import React from 'react';

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden transition-colors duration-300
                 bg-[#f0f9ff] dark:bg-slate-900"
    >
      {/* Floating aqua dots */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 35 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-0.5 h-0.5 bg-[#00FFFF]/60 rounded-full animate-float"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 5}s`,
            }}
          ></div>
        ))}
      </div>

      {/* Hero content */}
      <div className="container mx-auto px-6 md:px-10 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 py-24 md:py-0">
        {/* Left side: Text Content */}
        <div className="md:w-1/2 lg:w-3/5 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-medium text-slate-600 dark:text-slate-300 mb-2">
            Hi! I am
          </h2>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold mb-4
                         bg-clip-text text-transparent 
                         bg-gradient-to-r from-[#0D6EFD] via-[#00FFFF] to-[#20C997]
                         bg-[length:200%_auto] animate-gradient-shift">
            NANCY MAHATHA
          </h1>
          <p className="text-lg md:text-xl text-slate-700 dark:text-slate-300 max-w-xl mx-auto md:mx-0 text-justify">
            BSc (Hons) in Computer Science and AI Student | Passionate about leveraging technology for impactful solutions.
          </p>
        </div>

        {/* Right side: Image */}
        <div className="md:w-1/2 lg:w-2/5 flex items-center justify-center">
          <div className="relative w-56 h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 flex items-center justify-center">
            
            {/* Animated Background Frames */}
            <div className="absolute inset-0 animate-spin-slow">
              <div className="w-full h-full rounded-2xl border-2 border-[#20C997]/20 dark:border-[#20C997]/20"></div>
            </div>
            <div className="absolute inset-2 animate-spin-medium">
              <div className="w-full h-full rounded-2xl border border-[#20C997]/20 dark:border-[#20C997]/20"></div>
            </div>
            <div className="absolute inset-4 animate-pulse-soft">
              <div className="w-full h-full rounded-2xl border border-[#0D6EFD]/40 dark:border-[#0D6EFD]/40"></div>
            </div>

            {/* Glassmorphism Container */}
            <div className="relative animate-amazing-float w-full h-full group">
              <div className="relative w-full h-full rounded-2xl bg-white/10 dark:bg-white/5 backdrop-blur-md border border-white/20 shadow-lg p-2">
                
                {/* Iridescent Glow around photo - light theme only */}
                <div className="absolute inset-[-4px] z-0 rounded-2xl 
                                bg-[conic-gradient(from_var(--angle),_#C8A2C8,_#9B59B6,_#20C997)]
                                dark:hidden
                                blur-2xl opacity-50 group-hover:opacity-80 
                                transition-opacity duration-500">
                </div>

                {/* Image */}
                <img
                  src="components\\pp1.jpg"
                  alt="Nancy Mahatha"
                  className="relative z-10 w-full h-full object-cover rounded-xl border-2 border-white/50 dark:border-slate-800/50 shadow-2xl shadow-[#20C997]/20 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
