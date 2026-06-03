import { Skill, Project, Experience } from "./types";

export const skillsData: Skill[] = [
  // AI Yaratuvchi
  {
    name: "Prompt Muhandisligi & LLMlar",
    category: "ai",
    level: 95,
    description: "Gemini, Claude, GPT va Llama modellarini optimallashtirish, kognitiv va agentik tizimlar loyihalash."
  },
  {
    name: "AI Avtomatizatsiya & Chatbotlar",
    category: "ai",
    level: 90,
    description: "Make, Zapier va N8N orqali biznes jarayonlarini sun'iy intellekt agentlariga bog'lash, qulay chatbotlar."
  },
  {
    name: "RAG & Ma'lumotlar Bazasi Integratsiyasi",
    category: "ai",
    level: 85,
    description: "Shaxsiy va korporativ hujjatlar bazasiga asoslangan aqlli ma'lumotlar qidiruvi (Retrieval-Augmented Generation)."
  },

  // Marketing
  {
    name: "SMM & Target Reklama",
    category: "marketing",
    level: 90,
    description: "Facebook, Instagram va Telegram platformalarida unumli reklama kampaniyalari va auditoriya tahlili."
  },
  {
    name: "SEO & Organik O'sish",
    category: "marketing",
    level: 88,
    description: "Qidiruv tizimlarida veb-saytlar reytingini ko'tarish, texnik, ichki va tashqi SEO optimallashtirish."
  },
  {
    name: "Raqamli Strategiya & Konversiya",
    category: "marketing",
    level: 92,
    description: "Landing page va funnellarni optimallashtirish orqali savdo va foydalanuvchilar jalb qilishni keskin oshirish."
  },

  // Kiberxavfsizlik
  {
    name: "Penetratsion Test & Audit",
    category: "cybersecurity",
    level: 85,
    description: "Veb-ilovalar va tarmoq infratuzilmasidagi zaifliklarni aniqlash va xavfsizlik choralarini baholash."
  },
  {
    name: "Fishing va Ijtimoiy Muhandislik Himoyasi",
    category: "cybersecurity",
    level: 92,
    description: "Kiber-targ'ibot, xodimlarning ogohligini sinash va fishing hujumlarini tezkor bloklash tizimlarini tuzish."
  },
  {
    name: "Xavfsizlik Monitoringi: Real-Time Log tahlil",
    category: "cybersecurity",
    level: 80,
    description: "SIEM tizimlari va xavf xaritalari orqali tarmoqdagi noodatiy faolliklarni real vaqtda kuzatish."
  },

  // Veb dasturlash
  {
    name: "HTML5 / CSS3 / Tailwind CSS",
    category: "web",
    level: 95,
    description: "Zamonaviy, tez va har qanday qurilmaga moslashuvchan (fully responsive) veb-sahifalar dizayni."
  },
  {
    name: "JavaScript / TypeScript",
    category: "web",
    level: 88,
    description: "Mukammal asinxron so'rovlar, reaktiv interaktiv foydalanuvchi interfeyslari (React, Next.js)."
  },
  {
    name: "Full-Stack Integratsiya",
    category: "web",
    level: 82,
    description: "Express, Node.js va uchinchi tomon API'lari bilan xavfsiz va tez ishlaydigan server arxitekturasi."
  }
];

export const projectsData: Project[] = [
  {
    id: "marketing-assistant",
    name: "AI Marketing Assistant",
    description: "Avtomatik tarzda konversion reklama matnlari va ijtimoiy tarmoq postlarini yaratuvchi universal sun'iy intellekt bot.",
    longDescription: "Ushbu loyiha kichik va o'rta bizneslar, SMM mutaxassislari hamda marketologlar uchun yordamchi hisoblanadi. Matnlarning tahlili, hissiy (emotional) ta'siri, konversiya ehtimoli va SEO kalit so'zlarini bir zumda tekshiradi. 1000 dan ortiq foydalanuvchilar tomonidan sinovdan o'tgan.",
    metric: "1000+ Faol Foydalanuvchi",
    icon: "Megaphone",
    tags: ["Gemini API", "Prompt Engineering", "Marketing Automation", "Social Media"]
  },
  {
    id: "phish-detector",
    name: "PhishDetector Pro",
    description: "Shubhali veb-manzillarni (URL) va firibgarlik saytlarini real vaqt davomida aniqlovchi intellektual skaner tizimi.",
    longDescription: "Kiberxavfsizlik va AI kuchi birlashgan holda, noto'g'ri havolalar, subdomen simulyatsiyasi, fishing shubhalari va xavfli TLD zonalarini tekshirib, foydalanuvchilarni firibgarlikdan ogohlantiradi. Ushbu platforma kutilmagan tahdidlarni aniqlashda 98% natijani ko'rsatgan.",
    metric: "98% Aniqlik Darajasi",
    icon: "ShieldAlert",
    tags: ["Cybersecurity", "Zero-trust Model", "AI Link Analysis", "Threat Intel"]
  },
  {
    id: "seo-analyzer",
    name: "SEO Analyzer Pro",
    description: "Veb-saytlarning qidiruv tizimlaridagi holatini (SEO) ko'p jihatdan chuqur tahlil qilib, marketing tavsiyalari beruvchi tizim.",
    longDescription: "Saytning ishlash tezligi, mobil moslashuvchanligi, meta teglar to'liqligi va kiber-xavfsizlik parametrlari bilan birgalikda sun'iy intellekt tavsiyalarini bir joyga jamlovchi audit tizimi. Hozirgacha 500 dan ortiq saytning SEO reytingini yaxshilashda qo'llanilgan.",
    metric: "500+ Sayt Skriningi",
    icon: "SearchCode",
    tags: ["Search API", "SEO Audit Engine", "UX Optimization", "Marketing Lead"]
  }
];

export const experienceData: Experience[] = [
  {
    role: "🔐 AI Xavfsizlik bo'yicha Maslahatchi",
    company: "AI & Cybersecurity Lab",
    period: "2024 - Hozirgacha",
    description: "AI modellarining kiberxavfsizlik tizimlaridagi integratsiyasini boshqarish va xavflarni boshqarish dasturlarini rivojlantirish.",
    achievements: [
      "Sun'iy intellekt yordamida fishing hujumlarini aniqlashning test modellarini ishlab chiqish va monitoring panelini yaratish.",
      "Xavfsizlik auditi davomida ma'lumotlar himoyasini 40% ga optimallashtirish xavfsizlik ssenariylarini shakllantirish.",
      "Kompaniyaning server infratuzilmasidagi zaifliklarni tekshirish uchun penetratsion test tizimini integratsiya qilish."
    ]
  },
  {
    role: "📈 Raqamli marketing bo'yicha yetakchi (Lead)",
    company: "Apex Marketing Group",
    period: "2022 - 2024",
    description: "Raqamli brending, konversion reklamalar va mijozlar oqimini jalb etish bo'yicha umumiy strategiyani boshqarish.",
    achievements: [
      "Veb-saytlarning organik qidiruv tizimidagi organik trafigini va SMM koeffitsientini 250% gacha oshirish muvaffaqiyati.",
      "A/B testlari hamda yangi konversion landing-pagelar yaratish evaziga umumiy sotuv konversiyasini 3 barobarga ko'paytirish.",
      "SEO optimizatsiyasi hamda yuqori samaradorlikka ega bo'lgan raqamli reklama kampaniyalarini boshidan loyihalash."
    ]
  },
  {
    role: "🤖 AI Yaratuvchi va Murabbiy",
    company: "Freelance / Mustaqil ta'lim",
    period: "2021 - 2022",
    description: "Turli biznes va foydalanuvchilar ehtiyojlari uchun sun'iy intellekt yordamchilarini yaratish va amaliy darslar o'tish.",
    achievements: [
      "Telegram va veb ko'rinishidagi o'nlab maxsus GPT chatbotlari, AI kontent generatorlari va avtoposting tizimlarini ishlab chiqish.",
      "Mijozlarning administrativ sarf-xarajatlarini AI avtomatlashtirish yordamida 30% dan ko'proq foizga qisqartirish yutuqlari.",
      "O'rta va kichik biznes vakillariga marketingda AIdan to'g'ri foydalanish (Prompt engineering) haqida amaliy qo'llanmalar tayyorlash."
    ]
  }
];

export const contactData = {
  telegram: "https://t.me/muxammadali_x7",
  telegramUsername: "@muxammadali_x7",
  instagram: "https://instagram.com/themuxammad23",
  instagramUsername: "@themuxammad23",
  phone: "+998 33 293 04 07",
  phoneUri: "tel:+998332930407",
  email: "muxammadali@ai.uz",
  address: "Toshkent, O'zbekiston"
};
