import React, { useState, useCallback } from 'react';
import { FloatingTravelElements } from './hero/FloatingTravelElements';
import { HeroTypography } from './hero/HeroTypography';
import { HeroFeatureCards } from './hero/HeroFeatureCards';
import { HeroScrollIndicator } from './hero/HeroScrollIndicator';

export interface LandingHeroProps {
  onNavigate: (path: string) => void;
  onPlanTrip: (params: { destination: string; days: number; travelers: number; style: string }) => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  onNavigate,
  onPlanTrip,
}) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Smooth normalized mouse movement (-1 to 1) for parallax
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height, left, top } = currentTarget.getBoundingClientRect();
    const x = ((clientX - left) / width) * 2 - 1;
    const y = -(((clientY - top) / height) * 2 - 1);
    setMousePos({ x, y });
  }, []);

  // Reset mouse on leave
  const handleMouseLeave = useCallback(() => {
    setMousePos({ x: 0, y: 0 });
  }, []);

  // Smooth scroll to next showcase section
  const handleScrollDown = () => {
    const nextSection = document.getElementById('popular-destinations') || document.querySelector('section:nth-of-type(2)');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior: 'smooth' });
    }
  };

  const handleOpenPlanner = () => {
    onNavigate('/planner');
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen w-full flex flex-col justify-between items-center pt-24 sm:pt-28 pb-6 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#0A0C10] select-none"
    >
      {/* 1. High-Performance Image Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <img
          src="/background.png"
          alt="Hero Background"
          className="w-full h-full object-cover object-center opacity-70"
        />
        {/* Dark Vignette & Edge Blends for Typography Contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0C10]/80 via-transparent to-[#0A0C10]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#0A0C10_85%)]" />
      </div>

      {/* 2. Floating Travel Elements (Hot-Air Balloon on Left & Passenger Airliner on Right) */}
      <FloatingTravelElements mouseX={mousePos.x} mouseY={mousePos.y} />

      {/* 3. Foreground Content Structure */}
      <div className="w-full flex-1 flex flex-col items-center justify-center relative z-20 space-y-6 sm:space-y-8 my-auto">
        {/* Display Typography & Primary Action */}
        <HeroTypography
          onPlanTrip={handleOpenPlanner}
          onExplore={() => onNavigate('/destinations')}
        />

        {/* 4 Floating HUD Feature Glass Cards */}
        <HeroFeatureCards
          onNavigate={onNavigate}
          onOpenPlanner={handleOpenPlanner}
        />
      </div>

      {/* 4. Bottom Scroll Indicator */}
      <HeroScrollIndicator onScrollDown={handleScrollDown} />
    </section>
  );
};
