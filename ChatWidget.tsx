
import React, { useState } from 'react';
import { X, Send, MessageSquareText, Check } from 'lucide-react';

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  // الروابط المعتمدة للأيقونات
  const socialIcons = {
    telegram: "https://a.top4top.io/p_3680nrozb1.jpg",
    snapchat: "https://l.top4top.io/p_3680vxc4z1.jpg",
    instagram: "https://b.top4top.io/p_36808ioea1.jpg"
  };

  const handleSendMessage = () => {
    const baseUrl = "https://t.me/Flavorspa";
    const finalUrl = message.trim() 
      ? `${baseUrl}?text=${encodeURIComponent(message)}` 
      : baseUrl;
    window.open(finalUrl, '_blank');
    setMessage('');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 left-6 z-[200] flex flex-col items-end font-['Cairo']" dir="rtl">
      {/* نافذة التواصل المباشر */}
      {isOpen && (
        <div className="mb-4 w-[340px] max-w-[90vw] bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(184,134,11,0.15)] border border-gold/10 overflow-hidden animate-fade-in origin-bottom-left flex flex-col">
          
          {/* رأس النافذة - هوية المالك */}
          <div className="gold-gradient p-6 text-white relative">
            <button 
              onClick={() => setIsOpen(false)} 
              className="absolute top-4 left-4 w-8 h-8 bg-black/10 hover:bg-black/20 rounded-full flex items-center justify-center transition-all"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white rounded-full p-0.5 shadow-xl">
                <img src={socialIcons.telegram} className="w-full h-full object-cover rounded-full" alt="أخصائي فلافور" />
              </div>
              <div className="text-right">
                <h3 className="text-lg font-black leading-tight">تواصل معي مباشرة</h3>
                <div className="flex items-center gap-1.5 mt-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <p className="text-[10px] font-bold text-white/90">متصل الآن للرد على استفساراتك</p>
                </div>
              </div>
            </div>
          </div>

          {/* محتوى التواصل */}
          <div className="p-6 bg-[#fdfcfb] space-y-6">
            <div className="space-y-2">
              <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest mr-1">دردشة سريعة</label>
              <div className="relative">
                <textarea 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="اكتب استفسارك هنا وسأرد عليك فوراً..."
                  className="w-full bg-white border border-gray-100 rounded-2xl px-4 py-4 text-xs font-bold outline-none focus:border-gold/40 h-24 resize-none shadow-inner transition-all"
                />
                <button 
                  onClick={handleSendMessage}
                  className="absolute bottom-3 left-3 w-10 h-10 gold-gradient text-white rounded-xl flex items-center justify-center shadow-lg active:scale-95 transition-all"
                >
                  <Send className="w-4 h-4 rotate-180" />
                </button>
              </div>
            </div>

            <div className="pt-2 border-t border-gray-100">
               <div className="flex items-center justify-center gap-2 text-gold">
                  <Check className="w-3 h-3" />
                  <span className="text-[9px] font-black opacity-60">سيتم توجيهك للمحادثة المباشرة فوراً</span>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* الزر الرئيسي الثابت */}
      <div className="flex items-center gap-3">
        {/* ملصق ترحيبي يظهر بجانب الزر */}
        {!isOpen && (
          <div className="bg-white px-4 py-2 rounded-2xl shadow-xl border border-gray-100 animate-bounce-slow hidden sm:block">
            <p className="text-[10px] font-black text-[#1f1b18]">تحتاج مساعدة؟ تواصل معي!</p>
          </div>
        )}
        
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className={`relative w-16 h-16 rounded-[2rem] flex items-center justify-center shadow-2xl transition-all duration-500 hover:scale-110 active:scale-95 ${
            isOpen ? 'bg-[#1f1b18] text-white rotate-90' : 'gold-gradient text-white'
          }`}
        >
          {isOpen ? (
            <X className="w-8 h-8" />
          ) : (
            <div className="relative">
              <MessageSquareText className="w-8 h-8" />
              {/* مؤشر نشاط */}
              <span className="absolute -top-1 -right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500 border-2 border-white"></span>
              </span>
            </div>
          )}
        </button>
      </div>
    </div>
  );
};

export default ChatWidget;
