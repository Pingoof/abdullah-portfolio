
const translations = {
  en: {
    navWork: "WORK", navAbout: "ABOUT", navServices: "SERVICES",
    navContact: "CONTACT",
    eyebrow: "INDEPENDENT CREATIVE PORTFOLIO",
    heroTitle: "Designing ideas into identity.",
    heroText: "Graphic Designer specializing in Brand Identity, Social Media, Meta Ads and Offset Printing.",
    heroButton: "EXPLORE MY WORK ↗",
    workEyebrow: "SELECTED PROJECTS",
    workTitle: "Selected Works.",
    workDescription: "A selection of creative concepts and visual explorations.",
    projectOne: "Visual Identity, Packaging & Social Media.",
    projectTwo: "Corporate Identity & Digital Campaign.",
    projectThree: "An editorial print design concept.",
    conceptNote: "Concept projects — created for portfolio presentation.",
    aboutEyebrow: "A LITTLE ABOUT ME",
    aboutTitle: "Creative thinking meets practical experience.",
    aboutText: "I am a graphic designer with experience in visual identity, social media design, advertising and offset printing. I enjoy turning ideas into clear and memorable visuals.",
    servicesEyebrow: "WHAT I DO",
    servicesTitle: "Creative Services.",
    serviceOne: "Brand Identity",
    serviceTwo: "Social Media Design",
    serviceThree: "Advertising Creatives",
    serviceFour: "Print Design",
    contactEyebrow: "HAVE A PROJECT IN MIND?",
    contactTitle: "Let's create<br>something <span>great.</span>",
    backTop: "BACK TO TOP ↑"
  },

  tr: {
    navWork: "İŞLERİM", navAbout: "HAKKIMDA", navServices: "HİZMETLER",
    navContact: "İLETİŞİM",
    eyebrow: "BAĞIMSIZ YARATICI PORTFÖYÜ",
    heroTitle: "Fikirleri kimliğe dönüştürüyorum.",
    heroText: "Marka Kimliği, Sosyal Medya, Meta Reklamları ve Ofset Baskı alanlarında grafik tasarım.",
    heroButton: "ÇALIŞMALARIMI KEŞFET ↗",
    workEyebrow: "SEÇİLMİŞ PROJELER",
    workTitle: "Seçili İşler.",
    workDescription: "Yaratıcı konseptlerden ve görsel çalışmalardan bir seçki.",
    projectOne: "Görsel Kimlik, Ambalaj ve Sosyal Medya.",
    projectTwo: "Kurumsal Kimlik ve Dijital Kampanya.",
    projectThree: "Editoryal baskı tasarım konsepti.",
    conceptNote: "Konsept projeler — portföy sunumu için hazırlanmıştır.",
    aboutEyebrow: "HAKKIMDA",
    aboutTitle: "Yaratıcı düşünce ve pratik deneyim bir arada.",
    aboutText: "Görsel kimlik, sosyal medya tasarımı, reklam ve ofset baskı alanlarında deneyimli bir grafik tasarımcıyım. Fikirleri akılda kalıcı görsellere dönüştürmeyi seviyorum.",
    servicesEyebrow: "NELER YAPIYORUM",
    servicesTitle: "Yaratıcı Hizmetler.",
    serviceOne: "Marka Kimliği",
    serviceTwo: "Sosyal Medya Tasarımı",
    serviceThree: "Reklam Tasarımları",
    serviceFour: "Baskı Tasarımı",
    contactEyebrow: "BİR PROJENİZ Mİ VAR?",
    contactTitle: "Birlikte<br>harika bir şey <span>yaratalım.</span>",
    backTop: "YUKARI DÖN ↑"
  },

  ar: {
    navWork: "أعمالي", navAbout: "من أنا", navServices: "خدماتي",
    navContact: "تواصل معي",
    eyebrow: "معرض أعمال إبداعي",
    heroTitle: "نحوّل الأفكار إلى هوية بصرية.",
    heroText: "مصمم جرافيك متخصص في الهوية البصرية، السوشيال ميديا، إعلانات Meta والطباعة الأوفست.",
    heroButton: "اكتشف أعمالي ↗",
    workEyebrow: "مشاريع مختارة",
    workTitle: "أعمالي المختارة.",
    workDescription: "مجموعة من الأفكار الإبداعية والتجارب البصرية.",
    projectOne: "الهوية البصرية والتغليف وتصاميم السوشيال ميديا.",,
    projectTwo: "الهوية المؤسسية والحملة الرقمية.",
    projectThree: "مشروع تصميم مطبوعات تجريبي.",
    conceptNote: "مشاريع تجريبية — أُنشئت لعرضها ضمن معرض الأعمال.",
    aboutEyebrow: "نبذة عني",
    aboutTitle: "الإبداع يلتقي مع الخبرة العملية.",
    aboutText: "أنا مصمم جرافيك لدي خبرة في تصميم الهوية البصرية والسوشيال ميديا والإعلانات والطباعة الأوفست. أحب تحويل الأفكار إلى تصاميم واضحة وسهلة التذكر.",
    servicesEyebrow: "ماذا أقدم؟",
    servicesTitle: "خدمات إبداعية.",
    serviceOne: "الهوية البصرية",
    serviceTwo: "تصميم السوشيال ميديا",
    serviceThree: "التصاميم الإعلانية",
    serviceFour: "تصميم المطبوعات",
    contactEyebrow: "لديك مشروع؟",
    contactTitle: "خلينا نصنع<br>شيئاً <span>مميزاً.</span>",
    backTop: "العودة للأعلى ↑"
  }
};

const languageSwitcher = document.getElementById("languageSwitcher");

function setLanguage(language) {
  const dictionary = translations[language];

  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;

    if (dictionary[key]) {
      element.innerHTML = dictionary[key];
    }
  });

  localStorage.setItem("portfolioLanguage", language);
}

const savedLanguage = localStorage.getItem("portfolioLanguage") || "en";

languageSwitcher.value = savedLanguage;
setLanguage(savedLanguage);

languageSwitcher.addEventListener("change", event => {
  setLanguage(event.target.value);
});

// Reveal elements on scroll
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});

Object.assign(translations.en, {
  professionalBio: "Graphic designer and offset printing professional with approximately 8 years of combined experience in the printing and graphic design industries. Experienced in visual identity, social media management, advertising and offset printing.",
  yearsExperience: "Years of Experience",
  companiesWorked: "Companies",
  languagesSpoken: "Languages",
  careerTitle: "PROFESSIONAL EXPERIENCE",
  offsetRole: "Assistant Offset Press Operator",
  designerRole: "Graphic Designer",
  yasamDescription: "Logo design, corporate identity, social media management, Meta Ads and advertising design.",
  skillsTitle: "PROFESSIONAL SKILLS",
  intermediate: "Intermediate",
  campaignManagement: "Campaign Management",
  languageTitle: "LANGUAGES",
  arabic: "Arabic",
  turkish: "Turkish",
  english: "English",
  native: "Native",
  advanced: "Advanced",
  veryGood: "Very Good",
  availability: "Open to full-time opportunities in İstanbul and Bursa."
});

Object.assign(translations.tr, {
  professionalBio: "Matbaa ve grafik tasarım sektörlerinde toplam yaklaşık 8 yıllık deneyime sahip grafik tasarımcı ve ofset baskı çalışanıyım. Görsel kimlik, sosyal medya yönetimi, reklam tasarımı ve ofset baskı alanlarında deneyimliyim.",
  yearsExperience: "Yıllık Deneyim",
  companiesWorked: "Firma",
  languagesSpoken: "Dil",
  careerTitle: "İŞ DENEYİMİ",
  offsetRole: "Ofset Baskı Yardımcı Operatörü",
  designerRole: "Grafik Tasarımcı",
  yasamDescription: "Logo tasarımı, kurumsal kimlik, sosyal medya yönetimi, Meta reklamları ve reklam tasarımları.",
  skillsTitle: "MESLEKİ BECERİLER",
  intermediate: "Orta Seviye",
  campaignManagement: "Kampanya Yönetimi",
  languageTitle: "YABANCI DİLLER",
  arabic: "Arapça",
  turkish: "Türkçe",
  english: "İngilizce",
  native: "Ana Dil",
  advanced: "İleri Seviye",
  veryGood: "Çok İyi",
  availability: "İstanbul ve Bursa'da tam zamanlı iş fırsatlarına açığım."
});

Object.assign(translations.ar, {
  professionalBio: "مصمم جرافيك ولدي خبرة مهنية مشتركة تقارب 8 سنوات في مجال الطباعة والتصميم الجرافيكي، تشمل الهوية البصرية وإدارة وسائل التواصل الاجتماعي والإعلانات والطباعة الأوفست.",
  yearsExperience: "سنوات خبرة",
  companiesWorked: "شركات",
  languagesSpoken: "لغات",
  careerTitle: "الخبرات المهنية",
  offsetRole: "مساعد مشغّل طباعة أوفست",
  designerRole: "مصمم جرافيك",
  yasamDescription: "تصميم الشعارات والهوية البصرية وإدارة وسائل التواصل الاجتماعي وإعلانات Meta والتصاميم الإعلانية.",
  skillsTitle: "المهارات المهنية",
  intermediate: "متوسط",
  campaignManagement: "إدارة الحملات الإعلانية",
  languageTitle: "اللغات",
  arabic: "العربية",
  turkish: "التركية",
  english: "الإنجليزية",
  native: "اللغة الأم",
  advanced: "متقدم",
  veryGood: "جيد جداً",
  availability: "متاح للعمل بدوام كامل في إسطنبول وبورصة."
});

setLanguage(
  localStorage.getItem("portfolioLanguage") || "en"
);

// CV DOWNLOAD LANGUAGE

const cvFiles = {
  en: {
    file: "cv/Abdullah_Almzayn_CV_EN.pdf",
    text: "DOWNLOAD CV ↓"
  },

  tr: {
    file: "cv/Abdullah_Almzayn_CV_TR.pdf",
    text: "CV İNDİR ↓"
  },

  ar: {
    file: "cv/Abdullah_Almzayn_CV_AR.pdf",
    text: "تحميل السيرة الذاتية ↓"
  }
};

function updateCV(language) {

  const cvButton = document.getElementById("cvDownload");
  const selectedCV = cvFiles[language] || cvFiles.en;

  cvButton.href = selectedCV.file;
  cvButton.textContent = selectedCV.text;

}

updateCV(
  localStorage.getItem("portfolioLanguage") || "en"
);

document.getElementById("languageSwitcher")
  .addEventListener("change", function () {
    updateCV(this.value);
  });
