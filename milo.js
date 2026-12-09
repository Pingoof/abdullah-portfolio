
const miloTranslations = {
  en: {
    back: "← BACK TO WORK",
    category: "01 / CONCEPT BRAND IDENTITY / 2026",
    intro: "A warm visual identity inspired by traditional baking, natural ingredients and everyday moments.",
    conceptTitle: "From warmth to identity.",
    conceptText: "MILO BAKERY is a concept brand inspired by the warmth of traditional bakeries. Its visual identity combines earthy colors, classic typography and bakery-inspired graphic elements.",
    paletteTitle: "Natural. Warm. Timeless.",
    packagingTitle: "Beyond the logo.",
    packagingText: "A consistent visual language across paper bags, pastry boxes, coffee cups and printed materials.",
    storeTitle: "A recognizable presence.",
    socialTitle: "Made for everyday moments.",
    socialText: "A collection of social media concepts designed around fresh products and a consistent brand identity."
  },

  tr: {
    back: "← ÇALIŞMALARIMA DÖN",
    category: "01 / KONSEPT MARKA KİMLİĞİ / 2026",
    intro: "Geleneksel fırıncılık, doğal malzemeler ve günlük anlardan ilham alan sıcak bir görsel kimlik.",
    conceptTitle: "Sıcaklıktan marka kimliğine.",
    conceptText: "MILO BAKERY, geleneksel fırınların sıcaklığından ilham alan bir konsept markadır. Görsel kimliği doğal renkleri, klasik tipografiyi ve fırıncılıktan ilham alan grafik öğeleri bir araya getirir.",
    paletteTitle: "Doğal. Sıcak. Zamansız.",
    packagingTitle: "Logonun ötesinde.",
    packagingText: "Kağıt çantalar, pasta kutuları, kahve bardakları ve basılı materyaller için tutarlı bir görsel dil.",
    storeTitle: "Akılda kalıcı bir marka.",
    socialTitle: "Günlük anlar için.",
    socialText: "Taze ürünler ve tutarlı marka kimliği üzerine tasarlanan sosyal medya konseptleri."
  },

  ar: {
    back: "العودة إلى الأعمال ←",
    category: "01 / هوية بصرية تجريبية / 2026",
    intro: "هوية بصرية دافئة مستوحاة من المخابز التقليدية والمكونات الطبيعية واللحظات اليومية.",
    conceptTitle: "من الدفء إلى الهوية.",
    conceptText: "ميلو بيكري علامة تجارية تجريبية مستوحاة من دفء المخابز التقليدية. تجمع هويتها البصرية بين الألوان الطبيعية والخطوط الكلاسيكية والعناصر المستوحاة من المخبوزات.",
    paletteTitle: "طبيعية. دافئة. خالدة.",
    packagingTitle: "أكثر من مجرد شعار.",
    packagingText: "لغة بصرية متناسقة عبر الأكياس الورقية وعلب المعجنات وأكواب القهوة والمطبوعات.",
    storeTitle: "حضور يسهل تمييزه.",
    socialTitle: "صُممت للحظات اليومية.",
    socialText: "مجموعة تصاميم تجريبية للسوشيال ميديا تركز على المنتجات الطازجة والهوية البصرية المتناسقة."
  }
};

const switcher = document.getElementById("languageSwitcher");

function changeMiloLanguage(lang) {

  if (!miloTranslations[lang]) lang = "en";

  document.documentElement.lang = lang;
  document.documentElement.dir =
    lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-milo]").forEach(el => {
    const key = el.dataset.milo;

    if (miloTranslations[lang][key]) {
      el.textContent = miloTranslations[lang][key];
    }
  });

  localStorage.setItem("portfolioLanguage", lang);
  switcher.value = lang;
}

changeMiloLanguage(
  localStorage.getItem("portfolioLanguage") || "en"
);

switcher.addEventListener("change", e => {
  changeMiloLanguage(e.target.value);
});
