
import React, { useState, useEffect, useCallback } from 'react';
import { HERO_SLIDES } from '../constants';
import { ChevronRight, ChevronLeft } from 'lucide-react';

interface HeroSliderProps {
  onBookNow: () => void;
}

const HeroSlider: React.FC<HeroSliderProps> = ({ onBookNow }) => {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
    setProgress(0);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
    setProgress(0);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          nextSlide();
          return 0;
        }
        return prev + 1;
      });
    }, 50); 
    return () => clearInterval(timer);
  }, [nextSlide, current]);

  return (
    <div className="relative w-full bg-[#fdfcfb] py-8 md:py-16 flex justify-center items-center overflow-hidden">
      <div className="relative w-full max-w-[500px] md:max-w-7xl mx-auto aspect-square md:aspect-[3/1] overflow-hidden md:rounded-[3rem] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.3)] bg-black">
        
        <div className="absolute top-4 left-4 right-4 z-40 flex gap-1.5">
          {HERO_SLIDES.map((_, i) => (
            <div key={i} className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden backdrop-blur-md">
              <div 
                className="h-full bg-white transition-all duration-100 ease-linear"
                style={{ 
                  width: i === current ? `${progress}%` : i < current ? '100%' : '0%' 
                }}
              />
            </div>
          ))}
        </div>

        <div className="absolute top-8 left-6 right-6 z-30 flex justify-between items-center text-white drop-shadow-md">
          <div className="flex items-center gap-3">
             <div className="flex flex-col">
                <h4 className="text-sm md:text-base font-black tracking-widest text-gold/90">FLAVOR SPA</h4>
             </div>
          </div>
        </div>

        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === current ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          >
            <img 
              src={slide.image} 
              alt={slide.title} 
              className="w-full h-full object-cover animate-slow-zoom" 
            />
            
            <div className="absolute inset-0 bg-gradient-to-l from-black/90 via-black/40 to-transparent"></div>
            
            <div className="absolute inset-0 px-8 md:px-20 flex flex-col justify-center text-right items-start z-10">
              <div className={`transition-all duration-1000 transform ${index === current ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
                <h1 className="text-3xl md:text-6xl lg:text-7xl font-black mb-3 md:mb-5 text-white leading-[1.1] drop-shadow-[0_4px_15px_rgba(0,0,0,0.6)]">
                  {slide.title}
                </h1>
                <p className="text-sm md:text-xl lg:text-2xl text-white/90 mb-4 md:mb-6 max-w-md md:max-w-2xl drop-shadow-md font-bold leading-relaxed line-clamp-3">
                  {slide.desc}
                </p>
              </div>
            </div>
          </div>
        ))}

        <div className="absolute inset-0 z-20 flex">
           <div className="flex-1 cursor-pointer" onClick={prevSlide}></div>
           <div className="flex-1 cursor-pointer" onClick={nextSlide}></div>
        </div>

        <button 
          onClick={prevSlide}
          className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-gold p-4 rounded-full backdrop-blur-md border border-white/20 transition-all z-40 group"
        >
          <ChevronLeft className="w-6 h-6 text-white group-hover:scale-110" />
        </button>
        <button 
          onClick={nextSlide}
          className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-gold p-4 rounded-full backdrop-blur-md border border-white/20 transition-all z-40 group"
        >
          <ChevronRight className="w-6 h-6 text-white group-hover:scale-110" />
        </button>
      </div>
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gold/5 blur-[120px] rounded-full pointer-events-none"></div>
    </div>
  );
};

export default HeroSlider;
