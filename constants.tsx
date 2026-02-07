
import React from 'react';
import { 
  ShieldCheck, 
  MapPin, 
  Moon, 
  UserCheck, 
  Sparkles,
  Wind,
  Heart,
  Star
} from 'lucide-react';
import { ServiceType, Specialist, Service } from './types.ts';

export const HERO_SLIDES = [
  {
    id: 1,
    image: 'https://l.top4top.io/p_3679061al1.jpg',
    title: 'فلافور سبأ: عالم من الاسترخاء',
    desc: 'تجربة سبأ فاخرة وحصرية في مركزنا.'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=2070&auto=format&fit=crop',
    title: 'جودة استثنائية',
    desc: 'نستخدم أجود أنواع الزيوت العطرية لضمان راحة جسدك في بيئة احترافية.'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=2070&auto=format&fit=crop',
    title: 'خصوصية تامة',
    desc: 'نضمن لك السرية التامة والهدوء المطلق في جميع أجنحتنا الخاصة.'
  }
];

export const SERVICES: Service[] = [
  {
    type: ServiceType.RELAXING,
    shortDesc: 'مساج كلاسيكي يركز على تهدئة الأعصاب وإزالة التوتر العضلي البسيط.',
    longDesc: 'يعتبر المساج الاسترخائي الخيار الأمثل لمن يبحث عن الهدوء النفسي والجسدي في مركزنا. نستخدم فيه حركات انسيابية ناعمة مع زيوت عطرية مهدئة تساعد على خفض مستويات التوتر وتحسين جودة النوم.',
    price: '250 ر.س',
    duration: '60 دقيقة',
    iconName: 'Wind',
    benefits: ['تقليل التوتر والقلق', 'تحسين الدورة الدموية اللمفاوية', 'تخفيف الأرق', 'ترطيب البشرة'],
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=1200'
  },
  {
    type: ServiceType.SWEDISH,
    shortDesc: 'مساج سويدي أصيل يستخدم تقنيات الضغط متوسط لتحفيز الدورة الدموية.',
    longDesc: 'المساج السويدي في فلافور سبأ هو الخيار الأساسي للتدليك العلاجي. يعتمد على خمس تقنيات أساسية تشمل التدليك الطولي والفرك والضغط، مما يجعله فعالاً جداً في فك العقد العضلية وزيادة مرونة المفاصل.',
    price: '350 ر.س',
    duration: '90 دقيقة',
    iconName: 'Sparkles',
    benefits: ['فك العقد العضلية', 'زيادة مرونة الجسم', 'تنشيط الدورة الدموية', 'تخفيف آلام الظهر والرقبة'],
    image: 'https://images.unsplash.com/photo-1590439471364-192aa70c0b53?auto=format&fit=crop&q=80&w=1200'
  },
  {
    type: ServiceType.BODY_TO_BODY,
    shortDesc: 'خدمة احترافية فاخرة تعتمد على تناغم حركة الجسد لتحقيق أقصى استرخاء.',
    longDesc: 'مساج "بدي تو بدي" هو تجربة حسية عميقة تُقدم في أجنحة المركز الخاصة. تعتمد على تلامس جسدي كامل وانسيابية عالية في الحركة، مما يزيل الحواجز النفسية ويؤدي لراحة عميقة جداً.',
    price: '500 ر.س',
    duration: '90 دقيقة',
    iconName: 'Heart',
    benefits: ['استرخاء حسي عميق', 'تفريغ الطاقات السلبية', 'تحسين الحالة المزاجية', 'شعور بالتجدد الكلي'],
    image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80&w=1200'
  },
  {
    type: ServiceType.FLAVOR_EXCEPTIONAL,
    shortDesc: 'تجربتنا الخاصة التي تجمع بين كافة التقنيات مع لمسة فلافور السحرية.',
    longDesc: 'فلافور استثنائي هو قمة الرفاهية في مركزنا، تجربة حسية عميقة بتلامس جسدي كامل تعيد ضبط الجسد والعقل. يُنفذ بتقنيات احترافية تشمل الضغط المتدرج والفرك العميق، لتخرج بإحساس واضح بالخفة والصفاء.',
    price: '700 ر.س',
    duration: '120 دقيقة',
    iconName: 'Star',
    benefits: ['دمج أفضل التقنيات العالمية', 'استخدام زيوت ملكية نادرة', 'علاج متكامل للجسد والروح', 'أطول فترة استرخاء'],
    image: 'https://l.top4top.io/p_3679061al1.jpg'
  }
];

export const REVIEWS = [
  { name: 'أبو فهد', rating: 5, comment: 'تجربة فلافور استثنائي كانت فعلاً استثنائية. المركز راقي جداً والخصوصية ممتازة.', date: 'منذ يومين' },
  { name: 'خالد م.', rating: 5, comment: 'أفضل مركز مساج جربته. الالتزام بالوقت والنظافة 10/10.', date: 'منذ أسبوع' },
  { name: 'سلطان العتيبي', rating: 4.8, comment: 'المساج السويدي فك كل تشنجات الظهر عندي. المركز هادئ ومريح جداً.', date: 'منذ 3 أيام' },
  { name: 'فيصل د.', rating: 5, comment: 'الجلسة الصامتة كانت مريحة جداً، شعرت بخفة كبيرة بعد المساج. أنصح بزيارتهم بشدة.', date: 'منذ 5 أيام' }
];

export const HOW_IT_WORKS = [
  {
    title: 'اختيار الخدمة',
    desc: 'اختر نوع المساج المفضل لديك من قائمتنا المتنوعة عبر المنصة.',
    icon: <ShieldCheck className="w-8 h-8" />
  },
  {
    title: 'موقع المركز',
    desc: 'تفضل بزيارتنا في مركز فلافور المجهز بأحدث التقنيات.',
    icon: <MapPin className="w-8 h-8" />
  },
  {
    title: 'اختيار الأخصائي',
    desc: 'اختر أخصائياً متوفراً في المركز أو اطلب أخصائياً محدداً.',
    icon: <UserCheck className="w-8 h-8" />
  },
  {
    title: 'الجلسة الصامتة',
    desc: 'استمتع بالهدوء التام والخصوصية المطلقة في أجنحتنا الخاصة.',
    icon: <Moon className="w-8 h-8" />
  }
];

export const SAFETY_RULES = [
  'التعقيم الكامل لجميع الأجنحة والأدوات قبل وبعد كل جلسة.',
  'الالتزام بارتداء الزي الرسمي الموحد والكمامات للأخصائيين.',
  'توفير خصوصية تامة لكل عميل في جناح مستقل.',
  'الالتزام بشروط "الجلسة الصامتة" لضمان أقصى درجات الاسترخاء.'
];

const names = [
  "John", "David", "Michael", "James", "Robert", "William", "Richard", "Thomas", 
  "Charles", "Christopher", "Daniel", "Matthew", "Anthony", "Mark", "Steven", 
  "Paul", "Andrew", "Joshua", "Kevin", "Brian", "Edward", "Ronald", "Timothy", 
  "Jason", "Jeffrey", "Ryan", "Jacob", "Gary", "Nicholas", "Eric", "Jonathan", 
  "Stephen", "Larry", "Justin", "Scott", "Brandon", "Benjamin", "Samuel", 
  "Gregory", "Alexander", "Frank", "Patrick", "Raymond", "Jack", "Dennis", "Jerry"
];

const bios = [
  "Expert in Swedish and relaxing massage techniques, certified internationally.",
  "Specialist in deep tissue massage and muscle tension relief with high precision.",
  "Flavor Spa Exceptional specialist, blending Eastern and Western massage arts.",
  "Creative in crafting atmospheres of peace and serenity for deep relaxation.",
  "Therapeutic massage specialist with extensive experience in back and joint pain relief."
];

const generateSpecialists = (count: number): Specialist[] => {
  const list: Specialist[] = [];
  
  list.push({
    id: "554765",
    name: "Specialist Joseph (Elite)",
    rating: 5.0,
    experience: "12 years",
    avatar: "https://i.pravatar.cc/300?u=554765",
    bio: "Head Specialist at Flavor Spa Center, expert in advanced relaxation and Swedish massage.",
    specialties: [ServiceType.RELAXING, ServiceType.SWEDISH, ServiceType.FLAVOR_EXCEPTIONAL],
    completedSessions: 3450
  });

  for (let i = 0; i < count; i++) {
    const nameIndex = i % names.length;
    const bioIndex = i % bios.length;
    const id = (100000 + i + 1).toString();
    list.push({
      id,
      name: `Specialist ${names[nameIndex]}`,
      rating: parseFloat((4.5 + Math.random() * 0.5).toFixed(1)),
      experience: `${Math.floor(Math.random() * 10) + 3} years`,
      avatar: `https://i.pravatar.cc/300?u=${id}`,
      bio: bios[bioIndex],
      specialties: [ServiceType.RELAXING, ServiceType.SWEDISH, ServiceType.BODY_TO_BODY].slice(0, Math.floor(Math.random() * 3) + 1),
      completedSessions: Math.floor(Math.random() * 2000) + 100
    });
  }
  return list;
};

export const SPECIALISTS_LIST: Specialist[] = generateSpecialists(53);

export const MOCK_SPECIALIST = SPECIALISTS_LIST[0];
