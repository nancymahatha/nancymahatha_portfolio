import React, { useEffect, useState } from "react";

interface Dot {
  id: number;
  size: number;
  top: string;
  left: string;
  duration: string;
  delay: string;
  opacity: number;
}

const TinySkyBlueDots: React.FC = () => {
  const [dots, setDots] = useState<Dot[]>([]);

  useEffect(() => {
    const newDots: Dot[] = [];
    const numDots = 120; // many more tiny dots
    for (let i = 0; i < numDots; i++) {
      newDots.push({
        id: i,
        size: Math.random() * 2 + 1, // 1px – 3px
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        duration: `${10 + Math.random() * 10}s`, // 10s – 20s
        delay: `${Math.random() * 10}s`,
        opacity: Math.random() * 0.5 + 0.5, // 0.5 – 1.0
      });
    }
    setDots(newDots);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full z-0 overflow-hidden pointer-events-none">
      <style>
        {`
        @keyframes twinkleFloat {
          0%   { transform: translate(0, 0); opacity: 0.8; }
          25%  { transform: translate(5px, -3px); opacity: 0.5; }
          50%  { transform: translate(-3px, 4px); opacity: 1; }
          75%  { transform: translate(3px, -5px); opacity: 0.6; }
          100% { transform: translate(0, 0); opacity: 0.8; }
        }
      `}
      </style>

      {dots.map((dot) => (
        <div
          key={dot.id}
          className="absolute rounded-full"
          style={{
            top: dot.top,
            left: dot.left,
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            backgroundColor: "#00BFFF", // filled sky blue
            boxShadow: "0 0 4px rgba(0,191,255,0.8)", // glow
            borderRadius: "50%",
            opacity: dot.opacity,
            animation: `twinkleFloat ${dot.duration} ease-in-out ${dot.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
};

export default TinySkyBlueDots;
