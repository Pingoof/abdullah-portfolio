
const nexoraTranslations = {
  en: {
    back: "← BACK TO WORK",
    category: "02 / CONCEPT BRAND IDENTITY / 2026",
    intro: "A futuristic visual identity for a technology brand focused on innovation, artificial intelligence and digital solutions.",
    conceptTitle: "Designed for the future.",
    conceptText: "NEXORA Technologies is a concept technology brand. Its identity combines geometric forms, bold typography and electric colors to communicate innovation, precision and progress.",
    colorTitle: "Digital energy.",
    corporateTitle: "Professional by design.",
    corporateText: "A consistent corporate identity across business cards, stationery and digital applications.",
    mockupTitle: "Innovation in every detail.",
    socialTitle: "Built for the digital world.",
    socialText: "A series of social media concepts featuring bold visual communication and a consistent technology-focused identity.",
    thanks: "Thank you."
  },

  tr: {
    back: "← ÇALIŞMALARIMA DÖN",
    category: "02 / KONSEPT MARKA KİMLİĞİ / 2026",
    intro: "İnovasyon, yapay zeka ve dijital çözümlere odaklanan bir teknoloji markası için modern görsel kimlik.",
    conceptTitle: "Gelecek için tasarlandı.",
    conceptText: "NEXORA Technologies konsept bir teknoloji markasıdır. Geometrik formlar, güçlü tipografi ve canlı renklerle yenilik, hassasiyet ve ilerlemeyi ifade eder.",
    colorTitle: "Dijital enerji.",
    corporateTitle: "Profesyonel tasarım.",
    corporateText: "Kartvizitler, kurumsal materyaller ve dijital uygulamalarda tutarlı marka kimliği.",
    mockupTitle: "Her detayda inovasyon.",
    socialTitle: "Dijital dünya için.",
    socialText: "Teknoloji odaklı görsel kimliği yansıtan sosyal medya tasarım konseptleri.",
    thanks: "Teşekkürler."
  },

  ar: {
    back: "العودة إلى الأعمال ←",
    category: "02 / هوية بصرية تجريبية / 2026",
    intro: "هوية بصرية مستقبلية لعلامة تقنية تركز على الابتكار والذكاء الاصطناعي والحلول الرقمية.",
    conceptTitle: "تصميم من أجل المستقبل.",
    conceptText: "نيكسورا علامة تقنية تجريبية تجمع هويتها بين الأشكال الهندسية والخطوط الجريئة والألوان الحيوية للتعبير عن الابتكار والدقة والتطور.",
    colorTitle: "طاقة رقمية.",
    corporateTitle: "احترافية في التصميم.",
    corporateText: "هوية مؤسسية متناسقة تشمل بطاقات الأعمال والمطبوعات والتطبيقات الرقمية.",
    mockupTitle: "الابتكار في كل التفاصيل.",
    socialTitle: "صُممت للعالم الرقمي.",
    socialText: "مجموعة تصاميم تجريبية للسوشيال ميديا تعكس الهوية التقنية والتواصل البصري الجريء.",
    thanks: "شكراً لكم."
  }
};

const switcher = document.getElementById("languageSwitcher");

function changeNexoraLanguage(lang) {

  if (!nexoraTranslations[lang]) lang = "en";

  document.documentElement.lang = lang;
  document.documentElement.dir =
    lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-nexora]").forEach(el => {

    const key = el.dataset.nexora;

    if (nexoraTranslations[lang][key]) {
      el.textContent = nexoraTranslations[lang][key];
    }

  });

  localStorage.setItem("portfolioLanguage", lang);
  switcher.value = lang;
}

changeNexoraLanguage(
  localStorage.getItem("portfolioLanguage") || "en"
);

switcher.addEventListener("change", e => {
  changeNexoraLanguage(e.target.value);
});
