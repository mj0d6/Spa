
export enum ServiceType {
  RELAXING = 'مساج استرخائي',
  SWEDISH = 'مساج سويدي',
  BODY_TO_BODY = 'مساج بدي تو بدي',
  FLAVOR_EXCEPTIONAL = 'فلافور استثنائي'
}

export enum RatingLevel {
  STRONGLY_PREFER = 'أفضل بشدة',
  PREFER = 'أفضل',
  RARELY = 'نادر',
  DISLIKE = 'لا أفضل',
  REFUSE = 'أرفض'
}

export const PREFERENCE_QUESTIONS = [
  { id: 'q1', label: 'الضغط القوي والعميق (Deep Tissue)' },
  { id: 'q2', label: 'اللمسات الناعمة والاسترخائية (Soft Touch)' },
  { id: 'q3', label: 'التركيز على منطقة الظهر والعمود الفقري' },
  { id: 'q4', label: 'التركيز على عضلات الأرجل والفخذين' },
  { id: 'q5', label: 'خدمات التلاصق والاحتكاك الجسدي الكامل' },
  { id: 'q6', label: 'مساج المنطقة المحيطة (حول القضيب)' },
  { id: 'q6_sensitive_areas', label: 'مساج المنطقة الحساسة (أرداف، فخذين داخلي، أ عضو ذكري)' },
  { id: 'q7', label: 'مساج منطقة الورك والمؤخرة بالكامل' },
  { id: 'q8', label: 'التركيز على منطقة الصدر والبطن' },
  { id: 'q9', label: 'فك تشنجات الأكتاف والرقبة' },
  { id: 'q10', label: 'مساج فروة الرأس والوجه (Reflexology)' },
  { id: 'q11', label: 'العناية بكفوف اليدين والقدمين' },
  { id: 'q12', label: 'تمارين التمدد والإطالة الجسدية (Stretching)' }
];

export enum PositionType {
  FACE_DOWN = 'الاستلقاء على البطن',
  FACE_UP = 'الاستلقاء على الظهر'
}

export enum AdditionalService {
  ARGAN_OIL = 'زيت أرغان ملكي',
  MEDITATION_MUSIC = 'موسيقى تأملية',
  LAVENDER_INCENSE = 'بخور لافندر فاخر',
  HOT_TOWELS = 'مناشف ساخنة إضافية'
}

export interface Service {
  type: ServiceType;
  shortDesc: string;
  longDesc: string;
  price: string;
  duration: string;
  benefits: string[];
  image: string;
  iconName: 'Wind' | 'Sparkles' | 'Heart' | 'Star' | 'Zap' | 'Activity' | 'Flame' | 'Target' | 'Footprints' | 'Dumbbell' | 'Flower2' | 'Droplets';
}

export interface Specialist {
  id: string;
  name: string;
  rating: number;
  experience: string;
  avatar: string;
  bio?: string;
  specialties?: ServiceType[];
  completedSessions?: number;
}

export interface BookingDetails {
  nickname: string;
  email: string;
  age: number;
  city: string;
  district: string;
  serviceType: ServiceType;
  preferences: Record<string, RatingLevel>;
  position: PositionType;
  additionalServices: AdditionalService[];
  floor: string;
  apartment: string;
  locationLink: string;
  specialNotes: string;
  specialistCode: string;
}
