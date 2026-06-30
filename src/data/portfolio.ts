export const profile = {
  name: "Javohir Nursaidov",
  roles: ["QA Tester", "IT Loyiha Menejeri", "Backend Dasturchi"],
  location: "Toshkent, O'zbekiston",
  phone: "+998 90 007 86 11",
  phoneHref: "+998900078611",
  email: "uchihajavohir0@gmail.com",
  github: "https://github.com/akashishunichiro",
  summary:
    "Natijaga yo'naltirilgan IT loyiha menejeri va backend dasturchi bo'lib, hozirda Quality Assurance (QA) Tester roliga o'tmoqdaman. Backend tizimlarni test qilish, xatolarni aniqlash va tizimlarni tekshirish bo'yicha tajribaga egaman. Dasturiy ta'minotning ishonchliligi va samaradorligini ta'minlashga katta e'tibor qarataman. SDLC, Agile metodologiyalari va xatolarni kuzatish tizimlarini chuqur tushunaman.",
}

export const stats = [
  { value: "3+", label: "Yillik tajriba" },
  { value: "4", label: "Kompaniya" },
  { value: "5", label: "Sertifikat" },
  { value: "3", label: "Til" },
]

export const techStack = [
  "Python",
  "Django",
  "Flask",
  "PostgreSQL",
  "SQLite",
  "REST API",
  "Postman",
  "Git & GitHub",
  "Agile / Scrum",
]

export type SkillGroup = {
  icon: "test" | "code" | "users"
  title: string
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    icon: "test",
    title: "Testlash va Sifat Nazorati",
    items: [
      "Funktsional, regressiya va integratsion testlar",
      "Test case va test ssenariylarini ishlab chiqish",
      "Agile (Scrum va Kanban) metodologiyalari",
      "Xatolarni kuzatish va hisobot tayyorlash",
    ],
  },
  {
    icon: "code",
    title: "Texnik Ko'nikmalar",
    items: [
      "Python, Django va Flask'da backend dasturlash",
      "PostgreSQL va SQLite ma'lumotlar bazalari",
      "REST API larni test qilish va debugging",
      "API xavfsizligi va optimallashtirish",
    ],
  },
  {
    icon: "users",
    title: "Hamkorlik va Muloqot",
    items: [
      "Dasturchi, dizayner va jamoa bilan ishlash",
      "QA hisobotlari va sprint rejalashtirish",
      "Agile retrospektivalarda ishtirok",
      "Aniq test hujjatlarini tayyorlash",
    ],
  },
]

export type Job = {
  company: string
  role: string
  period: string
  location: string
  current?: boolean
  points: string[]
}

export const experience: Job[] = [
  {
    company: "TechNova Solutions",
    role: "IT Loyiha Menejeri",
    period: "Mart 2023 – hozirgacha",
    location: "Toshkent",
    current: true,
    points: [
      "Agile jarayonlarni boshqargan",
      "Test bosqichlarini nazorat qilgan",
      "Tizim sifatini yaxshilashga hissa qo'shgan",
    ],
  },
  {
    company: "FinEdge Systems",
    role: "Loyiha Menejeri",
    period: "Dekabr 2023 – Fevral 2025",
    location: "Toshkent",
    points: [
      "Moliyaviy platforma ustida ishlagan",
      "Talablarni aniqlagan va tizimlarni tekshirgan",
      "QA fikrlarini sprintlarga qo'shgan",
    ],
  },
  {
    company: "ShopVerse Technologies",
    role: "Backend Dasturchi",
    period: "Avgust 2023 – Mart 2024",
    location: "Toshkent",
    points: [
      "E-commerce platforma uchun backend ishlab chiqqan",
      "API xavfsizligini ta'minlagan",
      "QA jamoasi bilan birga ishlagan",
    ],
  },
  {
    company: "TechNova Solutions",
    role: "Backend Dasturchi",
    period: "Noyabr 2022 – Fevral 2023",
    location: "Toshkent",
    points: [
      "Django va PostgreSQL asosida API lar yaratgan",
      "Backend tizimlarni optimallashtirgan",
      "QA va frontend jamoalar bilan ishlagan",
    ],
  },
  {
    company: "CodeLab Academy",
    role: "Yordamchi Mentor (Ko'ngilli)",
    period: "Iyun 2022 – May 2023",
    location: "Toshkent",
    points: [
      "Python va QA asoslarini o'rgatgan",
      "Talabalarga debugging va test yozishni o'rgatgan",
    ],
  },
]

export type Edu = {
  school: string
  title: string
  period: string
  details?: string[]
}

export const education: Edu[] = [
  {
    school: "Westminster International University in Tashkent",
    title: "International Foundation Studies sertifikati",
    period: "Sentyabr 2024 – hozirgacha",
    details: ["Developing Professional Identity — 80%", "Visual Programming — 77%"],
  },
  {
    school: "Westminster International University in Tashkent",
    title: "Pre-Foundation sertifikati",
    period: "Sentyabr 2022 – Aprel 2024",
  },
]

export const certifications = [
  { name: "Certified Software Tester (CST)", issuer: "ISTQB", year: "2024" },
  { name: "Python for Data Analysis", issuer: "Qwasar Silicon Valley", year: "2023" },
  { name: "Agile Project Management Fundamentals", issuer: "Coursera", year: "2023" },
  { name: "REST API Testing with Postman", issuer: "Udemy", year: "2023" },
  { name: "Version Control with Git & GitHub", issuer: "Google Career Certificates", year: "2022" },
]

export const languages = [
  { name: "O'zbek", level: "Erkin", value: 100 },
  { name: "Rus", level: "Erkin", value: 100 },
  { name: "Ingliz", level: "O'rta", value: 60 },
]

export const navItems = [
  { id: "home", label: "Bosh sahifa" },
  { id: "about", label: "Men haqimda" },
  { id: "skills", label: "Ko'nikmalar" },
  { id: "experience", label: "Tajriba" },
  { id: "education", label: "Ta'lim" },
  { id: "contact", label: "Aloqa" },
]
