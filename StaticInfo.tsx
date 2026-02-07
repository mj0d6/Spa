
import React from 'react';
import { 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  Info, 
  Scale, 
  HelpCircle, 
  Zap, 
  Moon, 
  Lock, 
  CheckCircle2, 
  Users, 
  Star,
  Activity,
  Award,
  Search,
  MapPin,
  Clock,
  Settings,
  Heart
} from 'lucide-react';

interface StaticInfoProps {
  page: 'about' | 'privacy' | 'terms' | 'instructions' | 'faqs' | 'how-it-works';
  onBack: () => void;
  onNavigateBooking: () => void;
}

const StaticInfo: React.FC<StaticInfoProps> = ({ page, onBack, onNavigateBooking }) => {
  const renderContent = () => {
    switch (page) {
      case 'how-it-works':
        return (
          <div className="space-y-16">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 gold-gradient rounded-2xl flex items-center justify-center mx-auto shadow-xl shadow-gold/20 rotate-3">
                 <Settings className="text-white w-8 h-8" />
              </div>
              <h1 className="text-3xl md:text-5xl font-black text-[#1f1b18]">كيف نعمل في فلافور سبأ</h1>
              <p className="text-gold font-bold uppercase tracking-widest text-xs">خطوات حجز جناحك الخاص وتجربة الاسترخاء</p>
            </div>

            <div className="relative">
              <div className="hidden md:block absolute right-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/5 via-gold/40 to-gold/5"></div>

              <div className="space-y-12 md:space-y-24 relative">
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="flex-1 md:text-left order-2 md:order-1">
                    <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100 space-y-4 relative group hover:border-gold/30 transition-all">
                      <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-gold/30"></div>
                      <h3 className="text-2xl font-black text-[#1f1b18]">1. الاختيار والتخصيص</h3>
                      <p className="text-gray-500 leading-relaxed font-bold text-sm">
                        تبدأ رحلتك باختيار الخدمة عبر منصتنا. نوفر لك استبياناً ذكياً لتحديد تفضيلات الجلسة لضمان تقديم خدمة تليق بك فور وصولك للمركز.
                      </p>
                    </div>
                  </div>
                  <div className="w-16 h-16 rounded-full gold-gradient text-white flex items-center justify-center font-black text-2xl z-10 shrink-0 shadow-xl shadow-gold/30 order-1 md:order-2">
                    <Search className="w-7 h-7" />
                  </div>
                  <div className="flex-1 hidden md:block order-3"></div>
                </div>

                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="flex-1 hidden md:block"></div>
                  <div className="w-16 h-16 rounded-full bg-[#1f1b18] text-white flex items-center justify-center font-black text-2xl z-10 shrink-0 shadow-xl shadow-black/20">
                    <MapPin className="w-7 h-7" />
                  </div>
                  <div className="flex-1 md:text-right">
                    <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100 space-y-4 relative group hover:border-gold/30 transition-all">
                      <div className="hidden md:block absolute top-1/2 -left-4 w-8 h-px bg-gold/30"></div>
                      <h3 className="text-2xl font-black text-[#1f1b18]">2. موقع المركز</h3>
                      <p className="text-gray-500 leading-relaxed font-bold text-sm">
                        تفضل بزيارتنا في مقرنا الرئيسي. موقعنا يتميز بسهولة الوصول والخصوصية التامة منذ لحظة دخولك.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="flex-1 md:text-left order-2 md:order-1">
                    <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100 space-y-4 relative group hover:border-gold/30 transition-all">
                      <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-gold/30"></div>
                      <h3 className="text-2xl font-black text-[#1f1b18]">3. أجنحة ملكية خاصة</h3>
                      <p className="text-gray-500 leading-relaxed font-bold text-sm">
                        نستقبلك في أجنحة مجهزة بأعلى مستويات الجودة. تشمل مفارش معقمة، زيوت عطرية، وفريق عمل مدرب.
                      </p>
                    </div>
                  </div>
                  <div className="w-16 h-16 rounded-full gold-gradient text-white flex items-center justify-center font-black text-2xl z-10 shrink-0 shadow-xl shadow-gold/30 order-1 md:order-2">
                    <ShieldCheck className="w-7 h-7" />
                  </div>
                  <div className="flex-1 hidden md:block order-3"></div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'about':
        return (
          <div className="space-y-12">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 gold-gradient rounded-full flex items-center justify-center mx-auto shadow-lg shadow-gold/20">
                 <Sparkles className="text-white w-8 h-8" />
              </div>
              <h1 className="text-3xl md:text-5xl font-black text-[#1f1b18]">عن فلافور سبأ</h1>
              <p className="text-gold font-bold uppercase tracking-widest text-xs">مركز فلافور</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div className="space-y-6">
                <h2 className="text-2xl font-black text-[#1f1b18] border-r-4 border-gold pr-4">رؤيتنا</h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  فلافور سبأ هو وجهتك الأولى للرفاهية والاسترخاء. يقدم مركزنا تجربة سبأ استثنائية في أجنحة خاصة صُممت خصيصاً لراحتك.
                </p>
              </div>
            </div>
          </div>
        );
      case 'faqs':
        return (
          <div className="space-y-10">
            <div className="text-center">
               <HelpCircle className="w-12 h-12 text-gold mx-auto mb-4" />
               <h1 className="text-3xl font-black">الأسئلة الشائعة</h1>
            </div>
            <div className="max-w-3xl mx-auto space-y-4">
               {[
                 { q: "أين يقع مركز فلافور سبأ؟", a: "يقع مركزنا في موقع متميز يضمن لك الخصوصية وسهولة الوصول." },
                 { q: "هل أحتاج لإحضار أي شيء معي؟", a: "لا، نحن نوفر كل ما تحتاجه من مناشف وأردية معقمة في جناحك المحجوز." },
                 { q: "هل تتوفر مواقف للسيارات؟", a: "نعم، تتوفر مواقف خاصة لعملاء المركز." }
               ].map((faq, i) => (
                 <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                    <h3 className="text-lg font-black text-gold mb-3 flex items-center gap-3">
                       <Zap className="w-4 h-4" />
                       {faq.q}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed font-bold pr-7">{faq.a}</p>
                 </div>
               ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6">
      <div className="mb-12 flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-500 hover:text-gold transition-colors font-black text-sm group"
        >
          <ArrowRight className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          العودة للرئيسية
        </button>
      </div>
      <div className="animate-[slide-down_0.8s_ease-out]">
        {renderContent()}
      </div>
      <div className="mt-20 pt-10 border-t border-gray-100 flex flex-col items-center gap-6">
         <p className="text-gray-400 font-bold text-center text-sm">جاهز لتجربة الاسترخاء في مركزنا؟</p>
         <button 
          onClick={onNavigateBooking}
          className="gold-gradient px-12 py-4 rounded-[2rem] text-white font-black text-lg shadow-xl shadow-gold/20 hover:scale-105 active:scale-95 transition-all"
         >
           احجز جناحك الآن
         </button>
      </div>
    </div>
  );
};

export default StaticInfo;
