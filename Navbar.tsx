
import React, { useState } from 'react';
import { Menu, X, Briefcase, Sparkles } from 'lucide-react';

interface NavbarProps {
  isScrolled: boolean;
  currentView: string;
  onNavigateHome: () => void;
  onNavigateBooking: () => void;
  onNavigateSpecialists: () => void;
  onNavigateAbout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isScrolled, currentView, onNavigateHome, onNavigateBooking, onNavigateSpecialists, onNavigateAbout }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = (action: () => void) => {
    action();
    setIsOpen(false);
  };

  const isHome = currentView === 'home';

  // تحديد نمط الخلفية: ضبابي فوق الفيديو، أبيض عند التمرير
  const navBgClass = isScrolled || !isHome 
    ? 'bg-white/95 backdrop-blur-md py-3 md:py-4 shadow-sm' 
    : 'bg-white/10 backdrop-blur-lg py-4 md:py-6 border-b border-white/10';

  const textColorClass = isScrolled || !isHome ? 'text-[#1f1b18]' : 'text-white';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBgClass}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        <button onClick={onNavigateHome} className="flex items-center gap-2">
          <div className="w-8 h-8 md:w-10 md:h-10 gold-gradient rounded-full flex items-center justify-center shadow-lg">
             <Sparkles className="text-white w-5 h-5 md:w-6 md:h-6" />
          </div>
          <span className={`text-xl md:text-2xl font-black tracking-tighter ${textColorClass}`}>FLAVOR <span className="text-gold">SPA</span></span>
        </button>

        {/* Desktop Links */}
        <div className={`hidden lg:flex items-center gap-8 ${textColorClass}`}>
          <button onClick={onNavigateHome} className={`hover:text-gold transition-colors font-medium ${currentView === 'home' ? 'text-gold' : ''}`}>الرئيسية</button>
          <button onClick={onNavigateAbout} className={`hover:text-gold transition-colors font-medium ${currentView === 'about' ? 'text-gold' : ''}`}>عن المركز</button>
          <button onClick={onNavigateSpecialists} className={`hover:text-gold transition-colors font-medium ${currentView === 'specialists' ? 'text-gold' : ''}`}>أخصائيونا</button>
          {isHome && (
            <>
              <a href="#services" className="hover:text-gold transition-colors font-medium">خدماتنا</a>
              <a href="#how-it-works" className="hover:text-gold transition-colors font-medium">كيف نعمل</a>
            </>
          )}
          <div className="flex items-center gap-4 mr-8">
             <button className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all text-sm ${isScrolled || !isHome ? 'border-gold/30 hover:bg-gold/5' : 'border-white/30 hover:bg-white/10'}`}>
                <Briefcase className="w-4 h-4" />
                انضم كأخصائي
             </button>
             <button 
              onClick={onNavigateBooking}
              className="gold-gradient px-6 py-2 rounded-full text-white font-bold shadow-lg shadow-gold/20 hover:scale-105 active:scale-95 transition-all text-sm"
             >
                احجز الآن
             </button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`lg:hidden p-2 rounded-lg ${textColorClass}`} 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="القائمة"
        >
          {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white absolute top-full left-0 right-0 p-6 border-t border-gray-100 animate-fade-in shadow-2xl overflow-y-auto max-h-[90vh]">
          <div className="flex flex-col gap-5 text-center text-[#1f1b18]">
            <button onClick={() => handleLinkClick(onNavigateHome)} className="text-lg font-bold">الرئيسية</button>
            <button onClick={() => handleLinkClick(onNavigateAbout)} className="text-lg font-bold">عن المركز</button>
            <button onClick={() => handleLinkClick(onNavigateSpecialists)} className="text-lg font-bold">أخصائيونا</button>
            {isHome && (
              <>
                <a href="#services" className="text-lg font-bold" onClick={() => setIsOpen(false)}>خدماتنا</a>
                <a href="#how-it-works" className="text-lg font-bold" onClick={() => setIsOpen(false)}>كيف نعمل</a>
              </>
            )}
            <div className="h-[1px] bg-gray-100 my-1"></div>
            <button className="flex items-center justify-center gap-2 text-gold font-bold py-2">
               <Briefcase className="w-5 h-5" />
               تسجيل الأخصائيين
            </button>
            {/* تم حذف زر "احجز الآن" من هنا بناءً على طلب المستخدم */}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
