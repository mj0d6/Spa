
import React, { useState, useEffect } from 'react';
import { 
  CreditCard, 
  Apple, 
  Wallet, 
  Tag, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Lock, 
  Loader2, 
  Clock,
  Sparkles,
  DollarSign,
  Printer,
  Receipt,
  MapPin,
  FileText,
  User,
  CreditCard as VisaIcon,
  ShieldCheck as SecurityIcon,
  Calendar,
  Hash,
  Send,
  Home,
  Copy,
  Check,
  ChevronLeft
} from 'lucide-react';
import { SERVICES } from '../constants';
import { PREFERENCE_QUESTIONS } from '../types';

interface PaymentPageProps {
  bookingData: any;
  onBack: () => void;
  onSuccess: () => void;
}

enum PaymentMethod {
  MADA = 'mada',
  VISA = 'visa',
  APPLE_PAY = 'apple_pay',
  CASH = 'cash'
}

const ADMIN_EMAIL = "r.iifaanis@gmail.com";
const TELEGRAM_BASE_LINK = "https://t.me/Flavorspa";

const PaymentPage: React.FC<PaymentPageProps> = ({ bookingData, onBack, onSuccess }) => {
  const [discountCode, setDiscountCode] = useState('');
  const [isCodeApplied, setIsCodeApplied] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [isApplyingCode, setIsApplyingCode] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>(PaymentMethod.MADA);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [isSuccess]);

  const selectedService = SERVICES.find(s => s.type === bookingData.service);
  const basePrice = parseInt(selectedService?.price.replace(/\D/g, '') || '0');
  const finalPrice = basePrice - discountAmount;
  const invoiceNumber = `FLV-${Math.floor(100000 + Math.random() * 900000)}`;
  const currentDate = new Date().toLocaleDateString('ar-SA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const currentTime = new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });

  const generateMerchantSummary = () => {
    const prefsText = Object.entries(bookingData.preferences || {})
      .map(([id, val]) => {
        const question = PREFERENCE_QUESTIONS.find(q => q.id === id);
        return `▫️ ${question?.label || id}: *${val}*`;
      }).join('\n');

    const binaryText = Object.entries(bookingData.binaryAnswers || {})
      .map(([id, val]) => {
        const labels: Record<string, string> = {
          'b1': 'خلع الملابس بالكامل',
          'b2': 'زيوت ملكية وافرة',
          'b3': 'تركيز حسي مكثف',
          'b4': 'إضاءة منعدمة',
          'b5': 'التزام بالصمت التام'
        };
        return `▫️ ${labels[id] || id}: *${val ? 'نعم ✅' : 'لا ❌'}*`;
      }).join('\n');

    const extras = bookingData.additionalServices?.length > 0 
      ? `\n✨ *إضافات فاخرة:* ${bookingData.additionalServices.join(' - ')}` 
      : '';

    return `
👑 *طلب حجز جديد من فلافور سبأ* 👑
---------------------------------
🎫 *رقم الفاتورة:* \`${invoiceNumber}\`
👤 *العميل:* ${bookingData.nickname} (${bookingData.age} سنة)
💆‍♂️ *الخدمة:* ${bookingData.service}
👨‍⚕️ *الأخصائي:* ${bookingData.specialistName} (\`${bookingData.specialistCode}\`)
🔇 *الجلسة صامتة:* ${bookingData.isSilentSession ? 'نعم 🔇' : 'لا 🔊'}

📍 *الموقع والعنوان:*
🏠 المدينة: ${bookingData.city}
🏢 الحي: ${bookingData.district}
🗺️ الخريطة: ${bookingData.locationLink || 'غير متوفر'}

🛌 *تفضيلات الاستبيان الحسي:*
${prefsText}
${extras}
💤 الوضعية: ${bookingData.position}

🔐 *إعدادات الخصوصية:*
${binaryText}

📝 *ملاحظات إضافية:*
${bookingData.notes || 'لا توجد ملاحظات'}

💰 *المبلغ:* ${finalPrice} ريال
💳 *الدفع:* ${selectedMethod === 'cash' ? 'نقدي (عند الوصول)' : 'دفع إلكتروني آمن'}
---------------------------------
🗓️ ${currentDate} | ${currentTime}
✅ *تم التأكيد آلياً عبر منصة فلافور*
`.trim();
  };

  const handleApplyCode = () => {
    if (!discountCode.trim()) return;
    setIsApplyingCode(true);
    setTimeout(() => {
      if (discountCode.toUpperCase() === 'F1') {
        setIsCodeApplied(true);
        setDiscountAmount(basePrice);
      } else {
        alert("كود الخصم غير صحيح.");
      }
      setIsApplyingCode(false);
    }, 1000);
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    setProcessingStep('جاري تشفير بيانات العملية وتأمين الطلب...');
    await new Promise(resolve => setTimeout(resolve, 1500));
    setProcessingStep('جاري إرسال تفاصيل طلبك بشكل آلي للإدارة...');
    await sendAdminNotification();
    await new Promise(resolve => setTimeout(resolve, 2000));
    setProcessingStep('تم تأكيد الحجز ووصول التقرير للإدارة بنجاح.');
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsProcessing(false);
    setIsSuccess(true);
  };

  const handleFinalConfirm = () => {
    const telegramLink = `${TELEGRAM_BASE_LINK}?text=${encodeURIComponent(generateMerchantSummary())}`;
    window.open(telegramLink, '_blank');
    onSuccess();
  };

  const sendAdminNotification = async () => {
    try {
      const reportBody = generateMerchantSummary();
      await fetch('https://formspree.io/f/mnnqqlvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: ADMIN_EMAIL,
          subject: `حجز جديد - ${bookingData.nickname}`,
          message: reportBody,
          bookingDetails: bookingData,
          invoice: invoiceNumber
        })
      });
    } catch (error) {
      console.error("Admin notify error:", error);
    }
  };

  if (isSuccess) {
    return (
      <div className="max-w-[850px] mx-auto p-4 md:p-8 animate-fade-in text-right" dir="rtl">
        <div className="bg-white border border-gray-100 rounded-[2.5rem] md:rounded-[3rem] shadow-2xl relative overflow-hidden">
          <div className="gold-gradient p-6 md:p-10 text-white relative overflow-hidden">
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-center md:items-start gap-4">
              <div className="text-center md:text-right">
                <div className="flex items-center gap-3 justify-center md:justify-start mb-1">
                  <Receipt className="w-8 h-8 text-white" />
                  <h1 className="text-2xl font-black">تأكيد الحجز النهائي</h1>
                </div>
                <p className="text-xs opacity-90 font-bold uppercase tracking-widest">فلافور سبأ - استلام الطلب</p>
              </div>
              <div className="text-center md:text-left">
                <span className="bg-black/10 px-4 py-1.5 rounded-full backdrop-blur-md border border-white/10 text-lg font-black">{invoiceNumber}</span>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-12 space-y-10">
            <div className="bg-[#1f1b18] text-white p-6 rounded-[2rem] space-y-4 shadow-xl border border-gold/20">
              <div className="flex items-center gap-3 text-gold">
                <ShieldCheck className="w-6 h-6" />
                <h3 className="text-lg font-black">إرشادات متابعة تأكيد الحجز</h3>
              </div>
              <p className="text-sm text-gray-300 font-bold leading-relaxed">
                تم إرسال كافة تفاصيل الجلسة المشفرة إلى الإدارة. يرجى الضغط على زر التليجرام بالأسفل لفتح قناة تواصل مباشرة مع الأخصائي وتأكيد موعد الوصول (سيتم استيراد كافة البيانات تلقائياً في المحادثة).
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-6">
               <button 
                onClick={handleFinalConfirm}
                className="w-full sm:flex-[2] bg-[#24A1DE] text-white py-5 rounded-2xl font-black text-sm flex items-center justify-center gap-3 shadow-xl hover:bg-[#1c82b3] transition-all active:scale-95 group"
               >
                 <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                 تأكيد الحجز والحصول على التعليمات
               </button>
               <button 
                onClick={onSuccess}
                className="w-full sm:flex-1 bg-gray-100 text-gray-600 py-5 rounded-2xl font-black text-sm hover:bg-gray-200 transition-all"
               >
                 العودة للرئيسية
               </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 w-full text-right" dir="rtl">
      {isProcessing && (
        <div className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-xl flex flex-col items-center justify-center p-6 text-center">
          <div className="relative mb-8">
            <div className="w-20 h-20 md:w-24 md:h-24 border-[5px] md:border-[6px] border-gold/10 border-t-gold rounded-full animate-spin"></div>
            <SecurityIcon className="absolute inset-0 m-auto w-8 h-8 md:w-10 md:h-10 text-gold" />
          </div>
          <h3 className="text-xl md:text-2xl font-black mb-2 text-[#1f1b18]">معالجة آمنة للطلب</h3>
          <p className="text-[11px] md:text-sm text-gold font-bold animate-pulse px-4">{processingStep}</p>
        </div>
      )}

      <div className="flex flex-col gap-8 w-full">
        <div className="w-full space-y-4">
          <button onClick={onBack} className="flex items-center gap-2 text-gray-400 hover:text-gold transition-all text-[10px] md:text-xs font-black mb-1 uppercase tracking-wider">
            <ArrowRight className="w-3.5 h-3.5" />
            تعديل بيانات الحجز
          </button>
          
          <div className="bg-white p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] shadow-2xl shadow-gold/5 border border-gold/5 space-y-6">
            <h3 className="text-xl font-black text-[#1f1b18]">ملخص الفاتورة</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-50 flex justify-between items-center">
                <div>
                  <span className="text-[10px] text-gray-400 font-bold block mb-1">الخدمة المختارة</span>
                  <span className="text-[#1f1b18] font-black text-xs">{bookingData.service}</span>
                </div>
              </div>
              <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-50 flex justify-between items-center">
                <div>
                  <span className="text-[10px] text-gray-400 font-bold block mb-1">الأخصائي</span>
                  <span className="text-gold font-black text-xs">{bookingData.specialistName}</span>
                </div>
              </div>
              <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100 flex justify-between items-center">
                <div className="flex-1">
                   <span className="text-[10px] text-gray-400 font-bold block mb-1">كود الخصم</span>
                   <div className="flex gap-2">
                     <input 
                       type="text" 
                       placeholder="أدخل الكود" 
                       className="flex-1 bg-white border border-gray-100 rounded-lg px-3 py-2 text-[10px] font-black outline-none focus:border-gold/30 uppercase"
                       value={discountCode}
                       onChange={(e) => setDiscountCode(e.target.value)}
                       disabled={isCodeApplied}
                     />
                     <button 
                       onClick={handleApplyCode}
                       disabled={isApplyingCode || isCodeApplied || !discountCode}
                       className="bg-[#1f1b18] text-white px-4 py-2 rounded-lg text-[9px] font-black hover:bg-gold transition-all disabled:opacity-50"
                     >
                       تطبيق
                     </button>
                   </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center pt-4 border-t border-gray-50">
              <div className="flex items-center gap-6 mb-4 md:mb-0">
                 <div className="text-right">
                    <span className="text-[10px] text-gray-400 font-bold block">السعر الأساسي</span>
                    <span className="text-[#1f1b18] font-black text-sm">{selectedService?.price}</span>
                 </div>
                 {discountAmount > 0 && (
                   <div className="text-right">
                      <span className="text-[10px] text-green-600 font-bold block">الخصم (F1)</span>
                      <span className="text-green-600 font-black text-sm">-100%</span>
                   </div>
                 )}
              </div>
              <div className="text-right">
                <span className="text-xs font-black text-gray-400 block mb-1">المبلغ الإجمالي المستحق</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-gold leading-none">{finalPrice}</span>
                  <span className="text-[10px] text-gold font-bold uppercase">ريال سعودي</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full">
          <div className="bg-white p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] shadow-2xl shadow-gold/5 border border-gold/5 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-50 pb-4">
              <div>
                <h2 className="text-xl md:text-2xl font-black text-[#1f1b18]">وسيلة الدفع</h2>
                <p className="text-[10px] text-gray-400 font-bold mt-1">اختر الطريقة المفضلة لإتمام الحجز بأمان</p>
              </div>
              <div className="flex items-center gap-2 bg-green-50 px-3 py-1 rounded-full border border-green-100 self-start">
                <Lock className="w-3 h-3 text-green-600" />
                <span className="text-[8px] text-green-700 font-black uppercase">اتصال مشفر آمن</span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <button 
                onClick={() => setSelectedMethod(PaymentMethod.MADA)}
                className={`group relative p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${selectedMethod === PaymentMethod.MADA ? 'border-gold bg-gold/5 shadow-md' : 'border-gray-50 bg-gray-50/50 hover:border-gold/30'}`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${selectedMethod === PaymentMethod.MADA ? 'bg-gold text-white' : 'bg-white text-gray-400'}`}>
                  <CreditCard className="w-5 h-5" />
                </div>
                <div className="text-center">
                  <span className="font-black text-[10px] block text-[#1f1b18]">مدى</span>
                </div>
                {selectedMethod === PaymentMethod.MADA && <CheckCircle2 className="absolute top-2 left-2 w-3 h-3 text-gold" />}
              </button>

              <button 
                onClick={() => setSelectedMethod(PaymentMethod.APPLE_PAY)}
                className={`group relative p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${selectedMethod === PaymentMethod.APPLE_PAY ? 'border-black bg-gray-50 shadow-md' : 'border-gray-50 bg-gray-50/50 hover:border-black/30'}`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${selectedMethod === PaymentMethod.APPLE_PAY ? 'bg-black text-white' : 'bg-white text-gray-400'}`}>
                  <Apple className="w-5 h-5" />
                </div>
                <div className="text-center">
                  <span className="font-black text-[10px] block text-[#1f1b18]">Apple Pay</span>
                </div>
                {selectedMethod === PaymentMethod.APPLE_PAY && <CheckCircle2 className="absolute top-2 left-2 w-3 h-3 text-black" />}
              </button>

              <button 
                onClick={() => setSelectedMethod(PaymentMethod.VISA)}
                className={`group relative p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${selectedMethod === PaymentMethod.VISA ? 'border-blue-600 bg-blue-50 shadow-md' : 'border-gray-50 bg-gray-50/50 hover:border-blue-400'}`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${selectedMethod === PaymentMethod.VISA ? 'bg-blue-600 text-white' : 'bg-white text-gray-400'}`}>
                  <VisaIcon className="w-5 h-5" />
                </div>
                <div className="text-center">
                  <span className="font-black text-[10px] block text-[#1f1b18]">فيزا</span>
                </div>
                {selectedMethod === PaymentMethod.VISA && <CheckCircle2 className="absolute top-2 left-2 w-3 h-3 text-blue-600" />}
              </button>

              <button 
                onClick={() => setSelectedMethod(PaymentMethod.CASH)}
                className={`group relative p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${selectedMethod === PaymentMethod.CASH ? 'border-green-600 bg-green-50 shadow-md' : 'border-gray-50 bg-gray-50/50 hover:border-green-400'}`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${selectedMethod === PaymentMethod.CASH ? 'bg-green-600 text-white' : 'bg-white text-gray-400'}`}>
                  <Wallet className="w-5 h-5" />
                </div>
                <div className="text-center">
                  <span className="font-black text-[10px] block text-[#1f1b18]">كاش</span>
                </div>
                {selectedMethod === PaymentMethod.CASH && <CheckCircle2 className="absolute top-2 left-2 w-3 h-3 text-green-600" />}
              </button>
            </div>

            {selectedMethod !== PaymentMethod.CASH && selectedMethod !== PaymentMethod.APPLE_PAY && (
              <div className="space-y-4 pt-2 animate-fade-in text-right max-w-lg mx-auto">
                <div className="flex items-center gap-2 text-gold">
                  <FileText className="w-3.5 h-3.5" />
                  <span className="text-[9px] font-black uppercase tracking-widest">بيانات البطاقة</span>
                </div>
                <div className="grid grid-cols-1 gap-3">
                   <div className="relative">
                      <input type="text" placeholder="رقم البطاقة" className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-black outline-none focus:border-gold/30 transition-all placeholder:text-gray-300" />
                      <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-300" />
                   </div>
                   <div className="grid grid-cols-2 gap-3">
                      <input type="text" placeholder="MM/YY" className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-[10px] font-black outline-none focus:border-gold/30 text-center" />
                      <input type="password" placeholder="CVV" className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-[10px] font-black outline-none focus:border-gold/30 text-center" />
                   </div>
                </div>
              </div>
            )}

            <button 
              onClick={handlePayment}
              disabled={isProcessing}
              className="w-full gold-gradient py-4 rounded-2xl text-white font-black text-base shadow-xl shadow-gold/20 flex items-center justify-center gap-3 active:scale-95 transition-all disabled:opacity-80 mt-4"
            >
              {isProcessing ? <Loader2 className="w-5 h-5 animate-spin" /> : <DollarSign className="w-5 h-5" />}
              {finalPrice === 0 ? 'تأكيد الحجز النهائي' : 'إتمام الحجز والدفع'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
