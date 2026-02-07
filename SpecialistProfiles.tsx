
import React from 'react';
import { Star, Award, Clock, ShieldCheck, User, Lock, Sparkles, AlertCircle, CheckCircle2, Zap, Trophy } from 'lucide-react';
import { SPECIALISTS_LIST } from '../constants.tsx';

interface SpecialistProfilesProps {
  onBookNow: (code?: string) => void;
}

const SpecialistProfiles: React.FC<SpecialistProfilesProps> = ({ onBookNow }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <div className="text-center mb-12">
        <span className="text-gold font-bold uppercase tracking-widest text-[10px] md:text-xs mb-2 block">نخبة الخبراء المعتمدين</span>
        <h2 className="text-2xl md:text-4xl font-black mb-3 text-[#1f1b18]">فريق فلافور سبأ</h2>
        <div className="w-16 h-1 bg-gold mx-auto"></div>
        <p className="text-gray-400 mt-4 max-w-xl mx-auto text-xs md:text-sm font-medium leading-relaxed">
          نخبة من أمهر الأخصائيين تم اختيارهم بعناية فائقة لضمان تقديم خدمة تليق بخصوصيتك وراحتك.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {SPECIALISTS_LIST.map((specialist) => (
          <div 
            key={specialist.id} 
            onClick={() => onBookNow(specialist.id)}
            className="group cursor-pointer glass rounded-[2rem] overflow-hidden flex flex-col border border-gold/10 hover:border-gold/30 transition-all duration-500 hover:shadow-xl hover:shadow-gold/5 bg-white hover:-translate-y-1.5"
          >
            {/* Minimalist Gold Header */}
            <div className="h-32 relative overflow-hidden shrink-0 gold-gradient flex flex-col items-center justify-center">
              <div className="bg-white/20 backdrop-blur-lg p-3 rounded-full border border-white/30 shadow-lg group-hover:scale-110 transition-transform duration-500">
                <User className="w-8 h-8 text-white" />
              </div>
              <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-md px-2 py-0.5 rounded-full text-[8px] font-black text-white border border-white/20 flex items-center gap-1 shadow-sm uppercase tracking-tighter">
                <ShieldCheck className="w-2.5 h-2.5" />
                معتمد
              </div>
              <div className="absolute bottom-2 left-3 text-white/60 text-[8px] font-black uppercase">
                ID: {specialist.id}
              </div>
            </div>

            {/* Content Section */}
            <div className="p-5 flex flex-col flex-1">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-base font-black text-[#1f1b18] group-hover:text-gold transition-colors truncate pl-2">
                  {specialist.name}
                </h3>
                <div className="flex items-center gap-1 bg-gold/5 px-1.5 py-0.5 rounded-md">
                  <Star className="w-3 h-3 fill-gold text-gold" />
                  <span className="text-[10px] font-black text-gold">{specialist.rating}</span>
                </div>
              </div>

              {/* Quick Bio */}
              <p className="text-[#4a443f] text-[10px] leading-relaxed mb-4 font-medium line-clamp-2 opacity-80 min-h-[30px]">
                {specialist.bio}
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="bg-gray-50/50 p-2 rounded-xl border border-gray-100 flex items-center gap-2">
                  <Trophy className="w-3 h-3 text-gold shrink-0" />
                  <div>
                    <p className="text-[7px] text-gray-400 font-bold uppercase leading-none mb-0.5">الخبرة</p>
                    <p className="text-[10px] font-black text-[#1f1b18] leading-none">{specialist.experience}</p>
                  </div>
                </div>
                <div className="bg-gray-50/50 p-2 rounded-xl border border-gray-100 flex items-center gap-2">
                  <Zap className="w-3 h-3 text-gold shrink-0" />
                  <div>
                    <p className="text-[7px] text-gray-400 font-bold uppercase leading-none mb-0.5">الجلسات</p>
                    <p className="text-[10px] font-black text-[#1f1b18] leading-none">{specialist.completedSessions}+</p>
                  </div>
                </div>
              </div>

              {/* Status & Specialties */}
              <div className="space-y-3">
                <div className="flex flex-wrap gap-1">
                  {specialist.specialties?.slice(0, 2).map((spec, i) => (
                    <span key={i} className="text-[8px] bg-gold/5 text-gold px-2 py-0.5 rounded-md font-bold whitespace-nowrap">
                      {spec}
                    </span>
                  ))}
                  {(specialist.specialties?.length || 0) > 2 && (
                    <span className="text-[8px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-md font-bold">
                      +{specialist.specialties!.length - 2}
                    </span>
                  )}
                </div>

                <div className="h-[1px] bg-gray-50 w-full"></div>

                <div className="flex items-center justify-between">
                  {specialist.id === "554765" ? (
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-[9px] font-black text-green-600">متصل الآن</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-amber-500" />
                      <span className="text-[9px] font-black text-amber-600">مشغول</span>
                    </div>
                  )}
                  
                  <button className={`px-4 py-1.5 rounded-lg text-[9px] font-black transition-all ${
                    specialist.id === "554765" 
                    ? "gold-gradient text-white shadow-md shadow-gold/20" 
                    : "bg-gray-100 text-gray-400 hover:bg-gold hover:text-white"
                  }`}>
                    {specialist.id === "554765" ? "احجز الآن" : "تفاصيل"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-16 p-6 bg-white border border-dashed border-gold/20 rounded-[2rem] text-center">
         <div className="w-10 h-10 bg-gold/5 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="w-5 h-5 text-gold" />
         </div>
         <h4 className="text-lg font-black mb-2">معايير اختيار الأخصائيين</h4>
         <p className="text-gray-400 max-w-lg mx-auto text-[10px] md:text-xs font-medium leading-relaxed">
           جميع الأخصائيين يخضعون لاختبارات أداء دورية وتقييمات من العملاء لضمان استمرارية الجودة والاحترافية والالتزام التام بخصوصيتك.
         </p>
      </div>
    </div>
  );
};

export default SpecialistProfiles;
