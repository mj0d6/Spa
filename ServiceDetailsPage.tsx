
import React, { useEffect } from 'react';
import { Clock, Tag, CheckCircle2, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { Service } from '../types.ts';

interface ServiceDetailsPageProps {
  service: Service;
  onBookNow: () => void;
  onBack: () => void;
}

const ServiceDetailsPage: React.FC<ServiceDetailsPageProps> = ({ service, onBookNow, onBack }) => {
  // التأكد من أن الصفحة تظهر من الأعلى تماماً عند الدخول
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [service.type]);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 animate-[slide-down_0.8s_ease-out]">
      <div className="mb-8 flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-500 hover:text-gold transition-colors font-bold group"
        >
          <ArrowRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          العودة للخدمات
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
        {/* Left: Image and Meta */}
        <div className="flex-1 space-y-8">
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl group">
            <img 
              src={service.image} 
              alt={service.type} 
              className="w-full h-[300px] md:h-[500px] object-cover transition-transform duration-1000 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div className="absolute bottom-8 right-8 text-white">
              <div className="flex items-center gap-2 bg-gold px-4 py-1.5 rounded-full text-xs font-bold w-fit mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                خدمة فاخرة
              </div>
              <h1 className="text-3xl md:text-5xl font-black">{service.type}</h1>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="glass p-6 rounded-3xl flex items-center gap-4">
              <div className="w-12 h-12 bg-gold/10 rounded-2xl flex items-center justify-center text-gold">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">المدة الزمنية</p>
                <p className="text-lg font-bold text-[#1f1b18]">{service.duration}</p>
              </div>
            </div>
            <div className="glass p-6 rounded-3xl flex items-center gap-4">
              <div className="w-12 h-12 bg-gold/10 rounded-2xl flex items-center justify-center text-gold">
                <Tag className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">سعر الجلسة</p>
                <p className="text-lg font-bold text-[#1f1b18]">{service.price}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Detailed Content */}
        <div className="flex-1 space-y-10 py-4">
          <section>
            <h2 className="text-2xl font-black text-[#1f1b18] mb-6 flex items-center gap-3">
              <div className="w-1.5 h-8 bg-gold rounded-full"></div>
              عن الخدمة
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              {service.longDesc}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-[#1f1b18] mb-6 flex items-center gap-3">
              <div className="w-1.5 h-8 bg-gold rounded-full"></div>
              فوائد الجلسة
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                  <span className="text-[#4a443f] font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </section>

          <div className="pt-8 border-t border-gray-100">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <button 
                onClick={onBookNow}
                className="w-full sm:flex-1 gold-gradient py-3.5 md:py-4 rounded-2xl md:rounded-[2rem] text-white font-black text-base md:text-lg shadow-lg md:shadow-xl shadow-gold/20 hover:scale-[1.02] active:scale-95 transition-all"
              >
                احجز هذه الخدمة الآن
              </button>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <ShieldCheck className="w-4 h-4 text-gold" />
                <span>دفع آمن وخصوصية تامة</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetailsPage;
