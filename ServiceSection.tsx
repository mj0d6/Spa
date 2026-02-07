
import React, { useState, useEffect, useRef } from 'react';
import { ServiceType, Service } from '../types.ts';
import { 
  Sparkles, Wind, Heart, Star, ChevronLeft, ChevronRight, Zap, 
  Activity, Flame, Target, Footprints, Dumbbell, Flower2, Droplets,
  CheckCircle2
} from 'lucide-react';
import { SERVICES, REVIEWS } from '../constants.tsx';

interface ServiceSectionProps {
  onBookNow: (type: ServiceType) => void;
  onViewDetails: (service: Service) => void;
}

const IconMap = {
  Wind: <Wind className="w-6 h-6" />,
  Sparkles: <Sparkles className="w-6 h-6" />,
  Heart: <Heart className="w-6 h-6" />,
  Star: <Star className="w-6 h-6" />,
  Zap: <Zap className="w-6 h-6" />,
  Activity: <Activity className="w-6 h-6" />,
  Flame: <Flame className="w-6 h-6" />,
  Target: <Target className="w-6 h-6" />,
  Footprints: <Footprints className="w-6 h-6" />,
  Dumbbell: <Dumbbell className="w-6 h-6" />,
  Flower2: <Flower2 className="w-6 h-6" />,
  Droplets: <Droplets className="w-6 h-6" />
};

const ServiceSection: React.FC<ServiceSectionProps> = ({ onBookNow, onViewDetails }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStart = useRef<number | null>(null);
  const touchEnd = useRef<number | null>(null);

  // We only show 1 item at a time as requested
  const itemsToShow = 1;
  const maxIndex = SERVICES.length - 1;

  const next = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [isPaused, maxIndex]);

  // Swipe handlers
  const onTouchStart = (e: React.TouchEvent) => {
    touchEnd.current = null;
    touchStart.current = e.targetTouches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchEnd.current = e.targetTouches[0].clientX;
  };

  const onTouchEnd = () => {
    if (!touchStart.current || !touchEnd.current) return;
    const distance = touchStart.current - touchEnd.current;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      next();
    } else if (isRightSwipe) {
      prev();
    }
  };

  return (
    <section 
      className="py-16 md:py-24 px-4 md:px-6 bg-[#fcfbf9] overflow-hidden" 
      id="services"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-16 gap-6">
          <div className="text-right flex-1">
            <span className="text-gold font-bold uppercase tracking-widest text-xs md:text-sm mb-3 md:mb-4 block">قائمة الخدمات الفاخرة</span>
            <h2 className="text-2xl md:text-4xl font-bold mb-4 text-[#1f1b18]">اكتشف تجربة فلافور سبأ</h2>
            <div className="w-16 md:w-20 h-1 bg-gold"></div>
          </div>
          
          <div className="flex items-center gap-3 self-end">
             <button 
              onClick={prev} 
              className="p-3 rounded-full border border-gold/20 text-gold hover:bg-gold hover:text-white transition-all shadow-sm"
              aria-label="السابق"
             >
                <ChevronRight className="w-6 h-6" />
             </button>
             <button 
              onClick={next} 
              className="p-3 rounded-full border border-gold/20 text-gold hover:bg-gold hover:text-white transition-all shadow-sm"
              aria-label="التالي"
             >
                <ChevronLeft className="w-6 h-6" />
             </button>
          </div>
        </div>

        {/* Carousel Container - Focused on 1 item */}
        <div 
          className="relative overflow-hidden w-full"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div 
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(${currentIndex * 100}%)` }}
          >
            {SERVICES.map((service, idx) => (
              <div 
                key={idx} 
                className="w-full flex-shrink-0 px-2 md:px-4"
              >
                <div className="max-w-2xl mx-auto group relative overflow-hidden rounded-[2.5rem] bg-white border border-gray-100 hover:border-gold/30 transition-all duration-500 shadow-xl hover:shadow-2xl flex flex-col">
                  <div className="h-56 md:h-80 overflow-hidden relative">
                    <img 
                      src={service.image} 
                      alt={service.type} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-30 transition-opacity"></div>
                    <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm p-3 rounded-2xl shadow-lg text-gold">
                      {IconMap[service.iconName as keyof typeof IconMap] || <Star className="w-6 h-6" />}
                    </div>
                  </div>
                  
                  <div className="p-8 md:p-10 flex flex-col flex-1">
                    <div className="flex justify-between items-start mb-4">
                       <h3 className="text-2xl md:text-3xl font-black text-[#1f1b18] group-hover:text-gold transition-colors leading-tight">
                         {service.type}
                       </h3>
                    </div>
                    
                    <p className="text-[#4a443f] text-sm md:text-lg mb-8 leading-relaxed font-medium">
                      {service.shortDesc}
                    </p>
                    
                    <div className="mt-auto space-y-6">
                      <div className="flex items-center justify-between border-t border-gray-50 pt-6">
                        <div className="flex flex-col">
                          <span className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">السعر يبدأ من</span>
                          <span className="text-gold font-black text-2xl md:text-3xl">{service.price}</span>
                        </div>
                        <div className="bg-gold/5 px-4 py-2 rounded-xl">
                          <Sparkles className="w-6 h-6 text-gold animate-pulse" />
                        </div>
                      </div>
                      
                      <button 
                        onClick={() => onViewDetails(service)}
                        className="w-full py-5 rounded-[2rem] gold-gradient text-white text-lg font-black shadow-xl shadow-gold/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 group/btn"
                      >
                        استعراض التفاصيل
                        <ChevronLeft className="w-5 h-5 group-hover/btn:-translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trusted Ratings Row */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 animate-fade-in bg-white/50 py-6 px-8 rounded-3xl border border-gold/5">
           <div className="flex items-center gap-2">
             <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map(s => (
                  <Star key={s} className="w-4 h-4 fill-gold text-gold" />
                ))}
             </div>
             <span className="text-lg md:text-xl font-black text-[#1f1b18]">4.9/5</span>
           </div>
           <div className="h-4 w-px bg-gray-200 hidden md:block"></div>
           <div className="flex items-center gap-3">
             <div className="flex -space-x-3 rtl:space-x-reverse">
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center overflow-hidden"><img src="https://i.pravatar.cc/100?u=1" alt="u" /></div>
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center overflow-hidden"><img src="https://i.pravatar.cc/100?u=2" alt="u" /></div>
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center overflow-hidden"><img src="https://i.pravatar.cc/100?u=3" alt="u" /></div>
             </div>
             <p className="text-xs md:text-sm font-bold text-gray-500">أكثر من <span className="text-gold font-black">2,500</span> عميل سعيد</p>
           </div>
           <div className="bg-green-50 text-green-700 text-[10px] font-black px-4 py-1.5 rounded-full border border-green-100 flex items-center gap-1.5 shadow-sm">
              <CheckCircle2 className="w-3.5 h-3.5" />
              تقييمات موثقة
           </div>
        </div>

        {/* Progress Indicator Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {SERVICES.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === currentIndex ? 'w-10 bg-gold' : 'w-2 bg-gold/20'}`}
              aria-label={`الذهاب للشريحة ${i + 1}`}
            />
          ))}
        </div>

        {/* Testimonials Marquee */}
        <div className="mt-12 md:mt-20 border-t border-gray-100 pt-12">
           <div className="text-center mb-8">
              <h4 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-2">ماذا يقول عملاؤنا</h4>
           </div>
           <div className="flex overflow-x-auto gap-6 pb-6 scrollbar-hide">
              {REVIEWS.map((review, i) => (
                <div key={i} className="min-w-[280px] md:min-w-[320px] bg-white p-6 rounded-3xl border border-gray-50 shadow-sm hover:shadow-md transition-shadow">
                   <div className="flex gap-1 mb-3">
                      {[1, 2, 3, 4, 5].map(s => (
                        <Star key={s} className={`w-3 h-3 ${s <= review.rating ? 'fill-gold text-gold' : 'text-gray-200'}`} />
                      ))}
                   </div>
                   <p className="text-xs md:text-sm text-[#4a443f] font-bold leading-relaxed mb-4 italic">"{review.comment}"</p>
                   <div className="flex items-center justify-between">
                      <span className="text-[11px] font-black text-[#1f1b18]">{review.name}</span>
                      <span className="text-[10px] text-gray-400 font-medium">{review.date}</span>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
