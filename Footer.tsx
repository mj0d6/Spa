
import React from 'react';
import { Sparkles, Mail, Send, Ghost } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: any) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  // روابط الأيقونات الدائرية المعتمدة
  const socialIcons = {
    telegram: "https://a.top4top.io/p_3680nrozb1.jpg",
    snapchat: "https://l.top4top.io/p_3680vxc4z1.jpg",
    email: "https://f.top4top.io/p_3690623671.png" // أيقونة إيميل دائرية
  };

  return (
    <footer className="bg-white border-t border-gray-100 pt-16 md:pt-20 pb-8 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-16 md:mb-20 text-center sm:text-right">
          
          {/* العمود الأول: الشعار والوصف */}
          <div className="flex flex-col items-center sm:items-start">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 gold-gradient rounded-full flex items-center justify-center">
                <Sparkles className="text-white w-5 h-5" />
              </div>
              <span className="text-xl md:text-2xl font-black text-[#1f1b18]">FLAVOR <span className="text-gold">SPA</span></span>
            </div>
            <p className="text-sm md:text-base text-gray-500 leading-relaxed mb-6">
              رائدون في تقديم أرقى خدمات المساج المنزلي والسبأ، نجمع بين التقاليد والاحترافية والخصوصية التامة.
            </p>
          </div>

          {/* العمود الثاني: روابط سريعة */}
          <div className="hidden sm:block">
            <h4 className="text-base md:text-lg font-bold mb-5 md:mb-6 text-[#1f1b18]">روابط سريعة</h4>
            <ul className="space-y-3 md:space-y-4 text-sm md:text-base text-gray-500">
              <li><button onClick={() => onNavigate('about')} className="hover:text-gold transition-colors">عن المركز</button></li>
              <li><button onClick={() => onNavigate('how-it-works')} className="hover:text-gold transition-colors">كيف نعمل</button></li>
              <li><button onClick={() => onNavigate('booking')} className="hover:text-gold transition-colors">طلب خدمة</button></li>
              <li><button className="hover:text-gold transition-colors">انضم كأخصائي</button></li>
            </ul>
          </div>

          {/* العمود الثالث: الدعم والخصوصية */}
          <div className="hidden sm:block">
            <h4 className="text-base md:text-lg font-bold mb-5 md:mb-6 text-[#1f1b18]">الدعم والخصوصية</h4>
            <ul className="space-y-3 md:space-y-4 text-sm md:text-base text-gray-500">
              <li><button onClick={() => onNavigate('privacy')} className="hover:text-gold transition-colors">سياسة الخصوصية</button></li>
              <li><button onClick={() => onNavigate('terms')} className="hover:text-gold transition-colors">الشروط والأحكام</button></li>
              <li><button onClick={() => onNavigate('instructions')} className="hover:text-gold transition-colors">تعليمات الجلسات</button></li>
              <li><button onClick={() => onNavigate('faqs')} className="hover:text-gold transition-colors">الأسئلة الشائعة</button></li>
            </ul>
          </div>

          {/* العمود الرابع: تواصل معنا (المعدل حسب الصورة) */}
          <div className="flex flex-col items-center sm:items-start">
            
            {/* صف الأيقونات الدائرية - تم حذف الواتساب نهائياً */}
            <div className="flex gap-4 mb-6 justify-center sm:justify-start">
              <a href="mailto:Flavor.spa@hotmail.com" 
                 className="w-12 h-12 bg-white rounded-full flex items-center justify-center border border-gray-100 shadow-sm hover:shadow-gold/20 hover:border-gold/30 transition-all duration-300 group overflow-hidden">
                <Mail className="w-6 h-6 text-[#1f1b18] group-hover:scale-110 transition-transform" />
              </a>
              <a href="https://t.me/Flavorspa" target="_blank" rel="noopener noreferrer" 
                 className="w-12 h-12 bg-white rounded-full flex items-center justify-center border border-gray-100 shadow-sm hover:shadow-gold/20 hover:border-gold/30 transition-all duration-300 group overflow-hidden">
                <img src={socialIcons.telegram} alt="تليجرام" className="w-10 h-10 object-cover rounded-full group-hover:scale-110 transition-transform" />
              </a>
              <a href="https://www.snapchat.com/add/flavorspa" target="_blank" rel="noopener noreferrer" 
                 className="w-12 h-12 bg-white rounded-full flex items-center justify-center border border-gray-100 shadow-sm hover:shadow-gold/20 hover:border-gold/30 transition-all duration-300 group overflow-hidden">
                <img src={socialIcons.snapchat} alt="سناب شات" className="w-10 h-10 object-cover rounded-full group-hover:scale-110 transition-transform" />
              </a>
            </div>

            <h4 className="text-base md:text-lg font-bold mb-5 text-[#1f1b18]">تواصل معنا</h4>
            
            <ul className="space-y-3 md:space-y-4 text-sm md:text-base text-gray-500">
              <li className="flex items-center gap-3 justify-center sm:justify-start">
                <Mail className="w-5 h-5 text-gold" />
                <a href="mailto:Flavor.spa@hotmail.com" className="hover:text-gold transition-colors">Flavor.spa@hotmail.com</a>
              </li>
              <li className="flex items-center gap-3 justify-center sm:justify-start">
                <Send className="w-5 h-5 text-gold" />
                <a href="https://t.me/Flavorspa" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">تليقرام: Flavorspa</a>
              </li>
              <li className="flex items-center gap-3 justify-center sm:justify-start">
                <Ghost className="w-5 h-5 text-gold" />
                <a href="https://www.snapchat.com/add/flavorspa" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">سناب شات: flavorspa</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-100 pt-8 text-center text-gray-400 text-xs md:text-sm">
          <p>جميع الحقوق محفوظة لمركز فلافور سبأ © {new Date().getFullYear()}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
