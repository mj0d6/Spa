
import React, { useState, useEffect } from 'react';
import { 
  User, 
  MapPin, 
  Star,
  Check,
  Loader2,
  ClipboardList,
  Send,
  ShieldEllipsis,
  ChevronDown,
  CheckSquare,
  Square,
  Sparkles,
  PlusCircle,
  FileText,
  Zap,
  Lock,
  VolumeX,
  Volume2,
  Droplet,
  Music,
  Wind,
  Flame
} from 'lucide-react';
import { ServiceType, Specialist, PositionType, AdditionalService, PREFERENCE_QUESTIONS, RatingLevel } from '../types';
import { SPECIALISTS_LIST, SERVICES } from '../constants';

const SAUDI_GEOGRAPHY: Record<string, string[]> = {
  "جدة": [
    "مركز فلافور الرئيسي (حي التيسير)",
    "حي التيسير",
    "حي الصفا",
    "حي المروة",
    "حي الفيصلية",
    "حي الروضة",
    "حي الخالدية",
    "حي الشاطئ",
    "حي الزهراء",
    "حي النهضة",
    "حي النعيم",
    "حي البساتين",
    "حي المحمدية",
    "حي المرجان",
    "حي أبحر الشمالية",
    "حي أبحر الجنوبية",
    "حي السلامة",
    "حي البوادي",
    "حي الربوة",
    "حي العزيزية",
    "حي مشرفة",
    "حي الرحاب",
    "حي الحمراء",
    "حي الأندلس",
    "حي الرويس",
    "حي البلد",
    "حي البغدادية",
    "حي الكندرة",
    "حي الثغر",
    "حي الفيحاء",
    "حي الجامعة",
    "حي النسيم",
    "حي بني مالك",
    "حي السليمانية",
    "حي الروابي",
    "حي النزهة",
    "حي الحرمين",
    "حي السامر",
    "حي المنار",
    "حي الأجواد",
    "حي الريان",
    "حي الحمدانية",
    "حي الفلاح",
    "حي الرحمانية",
    "حي الأصالة",
    "حي طيبة",
    "حي الياقوت",
    "حي الشراع",
    "حي الزمرد",
    "حي اللؤلؤ",
    "حي الفضيلة",
    "حي الخمرة",
    "حي القرينية",
    "حي المحجر",
    "حي غليل"
  ],
  "الطائف": [
    "حي شهار",
    "حي السداد",
    "حي الحوية",
    "حي الوسام",
    "حي الفيصلية",
    "حي القيم",
    "حي مسرة",
    "حي عودة",
    "حي الوهط",
    "حي الوهيط",
    "حي لية",
    "حي شقرة",
    "حي العقيق",
    "حي الريان",
    "حي جبرة",
    "حي العزيزية",
    "حي السحيلي",
    "حي القمرية",
    "حي شبرا",
    "حي النزهة",
    "حي الردف",
    "حي الجال",
    "حي ام العراد",
    "حي العنود",
    "حي عكاظ"
  ],
  "الرياض": [
    "حي العليا",
    "حي النخيل",
    "حي حطين",
    "حي الياسمين",
    "حي الملقا",
    "حي القيروان",
    "حي الصحافة",
    "حي النرجس",
    "حي الغدير",
    "حي العقيق",
    "حي التعاون",
    "حي المروج",
    "حي السليمانية",
    "حي المعذر",
    "حي السفارات",
    "حي الروضة",
    "حي الريان",
    "حي النسيم",
    "حي الشفا",
    "حي نمار"
  ],
  "مكة المكرمة": [
    "حي العزيزية",
    "حي الشوقية",
    "حي بطحاء قريش",
    "حي العوالي",
    "حي الرصيفة",
    "حي الزاهر",
    "حي النزهة",
    "حي كدي",
    "حي النسيم",
    "حي البحيرات"
  ],
  "المدينة المنورة": [
    "حي العزيزية",
    "حي الفيصلية",
    "حي باقدو",
    "حي الهجرة",
    "حي الرنونا",
    "حي الجرف",
    "حي شذى",
    "حي النصر"
  ],
  "الدمام": [
    "حي الشاطئ",
    "حي الفيصلية",
    "حي الفاخرية",
    "حي المنار",
    "حي الندى",
    "حي طيبة",
    "حي الزهور",
    "حي العنود"
  ],
  "الخبر": [
    "حي العقربية",
    "حي الثقبة",
    "حي الحزام الذهبي",
    "حي الحزام الأخضر",
    "حي الراكة",
    "حي الكورنيش",
    "حي الهدا"
  ],
  "تبوك": [
    "حي المروج",
    "حي الورود",
    "حي العليا",
    "حي السعادة",
    "حي النهضة"
  ],
  "أبها": [
    "حي المنسك",
    "حي الموظفين",
    "حي السامر",
    "حي الربوة",
    "حي العزيزية"
  ],
  "القصيم (بريدة)": [
    "حي الريان",
    "حي النهضة",
    "حي الفايزية",
    "حي الصفراء",
    "حي الإسكان"
  ],
  "حائل": [
    "حي النقرة",
    "حي الجامعيين",
    "حي الوسيطاء",
    "حي الخزامى"
  ],
  "جازان": [
    "حي الشاطئ",
    "حي الروضة",
    "حي المطار",
    "حي السويس"
  ],
  "نجران": [
    "حي الفهد",
    "حي الخالدية",
    "حي العريسة"
  ],
  "الهفوف (الأحساء)": [
    "حي السلمانية",
    "حي المحمدية",
    "حي الروضة"
  ],
  "الجبيل": [
    "حي الفناتير",
    "حي جلمودة",
    "حي المحمدية"
  ]
};

const ADDITIONAL_SERVICE_ICONS: Record<string, React.ReactNode> = {
  [AdditionalService.ARGAN_OIL]: <Droplet className="w-5 h-5" />,
  [AdditionalService.MEDITATION_MUSIC]: <Music className="w-5 h-5" />,
  [AdditionalService.LAVENDER_INCENSE]: <Wind className="w-5 h-5" />,
  [AdditionalService.HOT_TOWELS]: <Flame className="w-5 h-5" />,
};

interface BookingFormProps {
  initialSpecialistCode?: string;
  initialServiceType?: ServiceType;
  onSubmit?: (data: any) => void;
}

const BINARY_QUESTIONS = [
  { id: 'b1', label: 'هل ترغب بقيام الأخصائي بخلع ملابسك بالكامل لبدء الجلسة؟' },
  { id: 'b2', label: 'هل تفضل استخدام كمية وافرة من الزيوت الملكية على كامل الجسد؟' },
  { id: 'b3', label: 'هل ترغب في التركيز المكثف على مناطق الاسترخاء الحسي بعمق؟' },
  { id: 'b4', label: 'هل تفضل أن تكون الجلسة في إضاءة خافتة جداً (شبه منعدمة)؟' },
  { id: 'b5', label: 'هل تؤكد التزامك التام بقواعد الجلسة الصامتة والخصوصية؟' }
];

const BookingForm: React.FC<BookingFormProps> = ({ initialSpecialistCode = '', initialServiceType, onSubmit }) => {
  const [formData, setFormData] = useState({
    nickname: '',
    age: '',
    city: '',
    district: '',
    service: initialServiceType || ServiceType.RELAXING,
    preferences: {} as Record<string, RatingLevel>,
    binaryAnswers: {} as Record<string, boolean>,
    position: PositionType.FACE_DOWN,
    additionalServices: [] as AdditionalService[],
    isSilentSession: false,
    notes: '',
    specialistCode: initialSpecialistCode,
    locationLink: '',
    agreedToTerms: false,
    agreedToPrivacy: false
  });

  const [specialist, setSpecialist] = useState<Specialist | null>(null);
  const [specialistError, setSpecialistError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [activeModal, setActiveModal] = useState<'terms' | 'privacy' | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (formData.specialistCode.length === 6) {
      const found = SPECIALISTS_LIST.find(s => s.id === formData.specialistCode);
      if (found) {
        setSpecialist(found);
        setSpecialistError(null);
      } else {
        setSpecialist(null);
        setSpecialistError("كود غير صحيح.");
      }
    } else {
      setSpecialist(null);
      setSpecialistError(null);
    }
  }, [formData.specialistCode]);

  const handleToggleAdditional = (service: AdditionalService) => {
    setFormData(prev => {
      const exists = prev.additionalServices.includes(service);
      if (exists) {
        return { ...prev, additionalServices: prev.additionalServices.filter(s => s !== service) };
      }
      return { ...prev, additionalServices: [...prev.additionalServices, service] };
    });
  };

  const handleNumericInput = (field: string, value: string, maxLength?: number) => {
    const numericValue = value.replace(/\D/g, '');
    if (maxLength && numericValue.length > maxLength) return;
    setFormData(prev => ({ ...prev, [field]: numericValue }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.agreedToTerms) {
      alert("يجب الموافقة على الشروط للمتابعة.");
      return;
    }

    if (Object.keys(formData.preferences).length < PREFERENCE_QUESTIONS.length) {
      alert("يرجى الإجابة على جميع أسئلة التفضيلات لضمان جودة الجلسة.");
      return;
    }

    setLoading(true);
    const steps = [
      "جاري تشفير تفاصيل الحجز الخاص بك...",
      "تأمين البيانات الشخصية وتحديد الموعد...",
      "تأكيد توافر الجناح الخاص بك...",
      "إصدار الفاتورة المبدئية والتوجه لبوابة الدفع..."
    ];

    let current = 0;
    const interval = setInterval(() => {
      if (current < steps.length) {
        setLoadingStep(steps[current]);
        current++;
      } else {
        clearInterval(interval);
        setLoading(false);
        if (onSubmit) {
          onSubmit({
            ...formData,
            specialistName: specialist?.name || 'اختيار عشوائي'
          });
        }
      }
    }, 600);
  };

  return (
    <div className="max-w-[550px] mx-auto px-4 pb-24 w-full" dir="rtl">
      {loading && (
        <div className="fixed inset-0 z-[150] bg-white/95 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center animate-fade-in">
          <div className="relative mb-8">
            <div className="w-20 h-20 border-[5px] border-gold/10 border-t-gold rounded-full animate-spin"></div>
            <ShieldEllipsis className="absolute inset-0 m-auto w-8 h-8 text-gold" />
          </div>
          <h3 className="text-xl font-black mb-2 text-[#1f1b18]">معالجة آمنة</h3>
          <p className="text-sm text-gold font-bold px-8 leading-relaxed">{loadingStep}</p>
        </div>
      )}

      {activeModal === 'terms' && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setActiveModal(null)}>
           <div className="bg-white rounded-[2rem] w-full max-w-md p-8 shadow-2xl space-y-4" onClick={e => e.stopPropagation()}>
              <h3 className="text-xl font-black text-gold">الشروط والأحكام</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-bold">
                يلتزم العميل بجميع قواعد الخصوصية والجلسة الصامتة داخل المركز. الخدمة تُقدم حصرياً في مركزنا المعتمد.
                يُمنع التحدث أو الإضاءة طوال مدة الجلسة لضمان أقصى درجات الاسترخاء.
              </p>
              <button onClick={() => { setFormData(p => ({...p, agreedToTerms: true})); setActiveModal(null); }} className="w-full gold-gradient py-3 rounded-xl text-white font-black">فهمت وأوافق</button>
           </div>
        </div>
      )}

      <div className="text-center mb-10">
        <h2 className="text-3xl font-black mb-2 text-[#1f1b18]">{formData.service}</h2>
        <p className="text-[10px] text-gold font-black tracking-widest uppercase">مركز فلافور سبأ</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-[2.5rem] border border-gold/10 shadow-2xl shadow-gold/5 space-y-12">
        
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-gold">
            <User className="w-5 h-5" />
            <h3 className="text-sm font-black uppercase">البيانات الشخصية</h3>
          </div>
          <div className="grid grid-cols-1 gap-3">
            <input 
              required 
              type="text" 
              placeholder="يمكنك تسجيل اسم مستعار حفاظاً على الخصوصية" 
              className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-4 text-xs md:text-sm font-bold outline-none focus:border-gold/30 transition-all" 
              value={formData.nickname} 
              onChange={e => setFormData({...formData, nickname: e.target.value})} 
            />
            <input 
              required 
              type="text" 
              inputMode="numeric" 
              pattern="[0-9]*" 
              placeholder="العمر" 
              className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-4 text-sm font-bold outline-none focus:border-gold/30 transition-all" 
              value={formData.age} 
              onChange={e => handleNumericInput('age', e.target.value, 2)} 
            />
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 text-gold">
            <Zap className="w-5 h-5" />
            <h3 className="text-sm font-black uppercase">اختيار الأخصائي (اختياري)</h3>
          </div>
          <div className="relative">
            <input 
              maxLength={6} 
              type="text" 
              inputMode="numeric" 
              pattern="[0-9]*" 
              placeholder="أدخل كود الأخصائي المكون من 6 أرقام" 
              className="w-full bg-[#1f1b18] text-white border-none rounded-2xl px-4 py-4 text-center text-sm font-bold focus:ring-2 ring-gold/50 outline-none transition-all" 
              value={formData.specialistCode} 
              onChange={e => handleNumericInput('specialistCode', e.target.value, 6)} 
            />
          </div>
          {specialist && (
            <div className="bg-gold/5 p-4 rounded-2xl border border-gold/20 flex items-center gap-4 animate-fade-in">
              <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center text-white shrink-0">
                <User className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-black text-[#1f1b18]">{specialist.name}</p>
                <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400">
                  <Star className="w-3 h-3 fill-gold text-gold" /> {specialist.rating} | <span className="text-green-600 font-black">متوفر بالمركز</span>
                </div>
              </div>
            </div>
          )}
          {specialistError && <p className="text-[10px] text-red-500 font-bold text-center">{specialistError}</p>}
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 text-gold">
            <MapPin className="w-5 h-5" />
            <h3 className="text-sm font-black uppercase">الموقع (أين ترغب بالخدمة؟)</h3>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
             <div className="relative">
                <select 
                  required 
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-4 text-xs font-bold appearance-none outline-none cursor-pointer" 
                  value={formData.city} 
                  onChange={e => setFormData({...formData, city: e.target.value, district: ''})}
                >
                  <option value="">اختر المدينة</option>
                  {Object.keys(SAUDI_GEOGRAPHY).map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <ChevronDown className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-gold pointer-events-none" />
             </div>
             <div className="relative">
                <select 
                  required 
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-4 text-xs font-bold appearance-none outline-none cursor-pointer" 
                  value={formData.district} 
                  onChange={e => setFormData({...formData, district: e.target.value})}
                  disabled={!formData.city}
                >
                  <option value="">اختر الحي</option>
                  {formData.city && SAUDI_GEOGRAPHY[formData.city] && SAUDI_GEOGRAPHY[formData.city].map(d => <option key={d} value={d}>{d}</option>)}
                </select>
                <ChevronDown className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-gold pointer-events-none" />
             </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center gap-2 text-gold">
            <ClipboardList className="w-5 h-5" />
            <h3 className="text-sm font-black uppercase">تفضلات جلسة المساج</h3>
          </div>
          
          <div className="space-y-8">
            {PREFERENCE_QUESTIONS.map((q, i) => (
              <div key={q.id} className="space-y-3">
                <h4 className="text-[11px] font-black text-gray-600 leading-relaxed"><span className="text-gold ml-1">#{i+1}</span> {q.label}</h4>
                <div className="grid grid-cols-5 gap-1.5">
                  {Object.values(RatingLevel).map(level => {
                    const active = formData.preferences[q.id] === level;
                    return (
                      <button 
                        key={level} 
                        type="button" 
                        onClick={() => setFormData(p => ({...p, preferences: {...p.preferences, [q.id]: level}}))} 
                        className={`py-2 rounded-xl border text-[7px] font-black transition-all flex flex-col items-center gap-1 cursor-pointer active:scale-95 ${active ? 'gold-gradient text-white border-transparent' : 'bg-gray-50 text-gray-400 border-gray-100 hover:border-gold/30'}`}
                      >
                         {active ? <Check className="w-3 h-3" /> : <div className="w-3 h-3" />}
                         {level}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center gap-2 text-gold">
            <Sparkles className="w-5 h-5" />
            <h3 className="text-sm font-black uppercase">إعدادات الجلسة</h3>
          </div>

          <div className="space-y-4">
             <label className="text-[11px] font-black text-gray-600 block">وضعية الاستلقاء المفضلة:</label>
             <div className="grid grid-cols-2 gap-3">
                {Object.values(PositionType).map(pos => (
                  <button 
                    key={pos} 
                    type="button" 
                    onClick={() => setFormData({...formData, position: pos})} 
                    className={`py-3 rounded-xl border text-[10px] font-black transition-all cursor-pointer active:scale-95 ${formData.position === pos ? 'gold-gradient text-white border-transparent shadow-md' : 'bg-gray-50 text-gray-400 border-gray-100 hover:border-gold/30'}`}
                  >
                    {pos}
                  </button>
                ))}
             </div>
          </div>

          <div className="space-y-4">
             <label className="text-[11px] font-black text-gray-600 block">خدمات إضافية فاخرة:</label>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.values(AdditionalService).map(item => {
                  const active = formData.additionalServices.includes(item);
                  return (
                    <button 
                      key={item} 
                      type="button" 
                      onClick={() => handleToggleAdditional(item)} 
                      className={`group p-4 rounded-2xl border-2 transition-all flex items-center gap-4 cursor-pointer active:scale-95 ${
                        active 
                        ? 'bg-gold/5 border-gold shadow-md' 
                        : 'bg-white border-gray-100 text-gray-400 hover:border-gold/30 hover:bg-gray-50'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        active ? 'bg-gold text-white' : 'bg-gray-100 text-gray-400 group-hover:text-gold'
                      }`}>
                        {ADDITIONAL_SERVICE_ICONS[item] || <PlusCircle className="w-5 h-5" />}
                      </div>
                      <div className="text-right flex-1">
                        <span className={`text-[10px] font-black block leading-tight ${active ? 'text-gold' : 'text-[#1f1b18]'}`}>
                          {item}
                        </span>
                        <span className="text-[8px] font-bold opacity-60">إضافة فاخرة</span>
                      </div>
                      {active ? (
                        <CheckSquare className="w-4 h-4 text-gold" />
                      ) : (
                        <PlusCircle className="w-4 h-4 opacity-30" />
                      )}
                    </button>
                  );
                })}
             </div>
          </div>

          <div className="space-y-4">
             <label className="text-[11px] font-black text-gray-600 block">تفضيلات إضافية:</label>
             <p className="text-[10px] font-black text-red-600 animate-pulse text-center leading-relaxed">
               تنويه : عند اختيار وتفعيل الجلسة الصامته <br />
               سيتم منحك مزايا خاصة اثناء الجلسة
             </p>
             <button 
               type="button" 
               onClick={() => setFormData(p => ({...p, isSilentSession: !p.isSilentSession}))}
               className={`w-full p-5 rounded-2xl border-2 transition-all flex items-center justify-between gap-4 cursor-pointer active:scale-95 ${formData.isSilentSession ? 'bg-[#1f1b18] border-[#1f1b18] text-white shadow-xl shadow-black/20' : 'bg-gray-50 border-gray-100 text-gray-400 hover:border-gold/30'}`}
             >
               <div className="flex items-center gap-3">
                 <div className={`p-2 rounded-lg transition-colors ${formData.isSilentSession ? 'bg-gold text-white' : 'bg-white text-gray-300'}`}>
                    {formData.isSilentSession ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                 </div>
                 <div className="text-right">
                    <span className="text-xs font-black block">الجلسة الصامتة (Silent Session)</span>
                    <span className="text-[9px] font-bold opacity-60 leading-relaxed">بدون مقاطعة أو حديث طوال مدة الخدمة لأقصى درجات الاسترخاء</span>
                 </div>
               </div>
               <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${formData.isSilentSession ? 'border-gold bg-gold text-white' : 'border-gray-200'}`}>
                 {formData.isSilentSession && <Check className="w-4 h-4" />}
               </div>
             </button>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center gap-2 text-gold">
            <Lock className="w-5 h-5" />
            <h3 className="text-sm font-black uppercase">خصوصية الجلسة العميقة</h3>
          </div>
          <div className="space-y-4 bg-gray-50 p-4 rounded-2xl border border-gray-100">
            {BINARY_QUESTIONS.map(q => (
              <div key={q.id} className="flex items-center justify-between gap-4 py-2 border-b border-gray-100 last:border-0">
                <span className="text-[10px] font-bold text-gray-600 flex-1">{q.label}</span>
                <button type="button" onClick={() => setFormData(p => ({...p, binaryAnswers: {...p.binaryAnswers, [q.id]: !p.binaryAnswers[q.id]}}))} className={`w-12 h-6 rounded-full transition-all relative cursor-pointer ${formData.binaryAnswers[q.id] ? 'bg-green-500' : 'bg-gray-300'}`}>
                   <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${formData.binaryAnswers[q.id] ? 'left-1' : 'left-7'}`}></div>
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
           <div className="flex items-center gap-2 text-gold">
             <FileText className="w-5 h-5" />
             <h3 className="text-sm font-black uppercase">ملاحظات للأخصائي</h3>
           </div>
           <textarea placeholder="أي تفاصيل أخرى ترغب في ذكرها لضمان راحتك..." className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-4 py-4 text-xs font-bold outline-none focus:border-gold/30 h-24 resize-none" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})}></textarea>
        </section>

        <section className="space-y-6 pt-6 border-t border-gray-50">
          <div className="flex items-start gap-3">
            <button type="button" onClick={() => setFormData(p => ({...p, agreedToTerms: !p.agreedToTerms}))} className={`shrink-0 mt-0.5 cursor-pointer ${formData.agreedToTerms ? 'text-gold' : 'text-gray-300'}`}>
               {formData.agreedToTerms ? <CheckSquare className="w-6 h-6" /> : <Square className="w-6 h-6" />}
            </button>
            <p className="text-[10px] font-bold text-gray-400 leading-relaxed">أوافق على <button type="button" onClick={() => setActiveModal('terms')} className="text-gold underline font-black cursor-pointer">الشروط والأحكام</button> وقواعد الجلسة الصامتة الصارمة والالتزام التام بخصوصية المركز.</p>
          </div>

          <button type="submit" disabled={loading || !formData.agreedToTerms} className="w-full gold-gradient py-5 rounded-[2rem] text-white font-black text-xl shadow-2xl shadow-gold/20 flex items-center justify-center gap-3 active:scale-95 transition-all disabled:opacity-50 disabled:grayscale cursor-pointer">
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-6 h-6" />}
            تأكيد حجز جناحك الخاص
          </button>
        </section>
      </form>
    </div>
  );
};

export default BookingForm;
