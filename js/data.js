/* ============================================================
   YARA YAHYA — shared data: navigation, services, i18n
   ============================================================ */
window.YY = (function () {
  const BASE = ""; // relative

  const nav = [
    { n: "01", key: "nav.home", en: "Home", ar: "الرئيسية", href: "index.html" },
    { n: "02", key: "nav.about", en: "About", ar: "من نحن", href: "about-us.html" },
    { n: "03", key: "nav.services", en: "Services", ar: "خدماتنا", href: "#", drop: true },
    { n: "04", key: "nav.clients", en: "Clients", ar: "عملاؤنا", href: "clients.html" },
    { n: "05", key: "nav.contact", en: "Contact", ar: "تواصل معنا", href: "contact-us.html" }
  ];

  const services = [
    { n: "01", href: "industrial-contracting.html", motif: "refinery",
      en: "Industrial Contracting", ar: "المقاولات الصناعية",
      desc_en: "Mechanical, civil, HVAC, maintenance and fabrication.",
      desc_ar: "الأعمال الميكانيكية والمدنية والتكييف والصيانة والتصنيع." },
    { n: "02", href: "equipment-rental.html", motif: "crane",
      en: "Equipment Rental", ar: "تأجير المعدات",
      desc_en: "Heavy equipment, transport and fleet solutions.",
      desc_ar: "المعدات الثقيلة والنقل وحلول الأسطول." },
    { n: "03", href: "manpower-supply.html", motif: "workers",
      en: "Manpower Supply", ar: "توريد العمالة",
      desc_en: "Qualified temporary, fixed and permanent workforce.",
      desc_ar: "قوى عاملة مؤهلة مؤقتة ومحددة المدة ودائمة." },
    { n: "04", href: "trading.html", motif: "yard",
      en: "Trading", ar: "التجارة",
      desc_en: "Industrial products and supply solutions.",
      desc_ar: "المنتجات الصناعية وحلول التوريد." }
  ];

  const contact = {
    address: ["Building No. 867", "King Faisal East", "Al Safat District", "PO Box 35514", "Al Jubail, Kingdom of Saudi Arabia"],
    phone: "+966 53 510 9198",
    phoneHref: "tel:+966535109198",
    wa: "https://wa.me/966535109198",
    hours: "Saturday – Thursday",
    reg: "7052172991",
    established: "2025",
    location: "Al Jubail, Saudi Arabia"
  };

  /* ---- i18n dictionary (chrome + key headings) ---- */
  const i18n = {
    ar: {
      "nav.home": "الرئيسية", "nav.about": "من نحن", "nav.services": "خدماتنا",
      "nav.clients": "عملاؤنا", "nav.contact": "تواصل معنا",
      "cta.start": "ابدأ مشروعاً", "cta.startProject": "ابدأ مشروعاً",
      "cta.whatsapp": "واتساب", "cta.viewServices": "استعرض الخدمات",
      "cta.viewEquipment": "استعرض المعدات", "cta.requestQuote": "اطلب عرض سعر",
      "cta.requestManpower": "اطلب عمالة", "cta.viewClients": "استعرض العملاء",
      "cta.about": "عن يارا يحيى", "cta.explore": "استكشف",
      "cta.send": "إرسال الطلب", "common.scroll": "مرّر للأسفل",
      "foot.statement": "حلول موثوقة للأعمال التي تُحرّك الصناعة.",
      "foot.nav": "التنقّل", "foot.services": "الخدمات", "foot.contact": "التواصل",
      "foot.rights": "© 2026 يارا يحيى الريثي. جميع الحقوق محفوظة.",
      "foot.privacy": "الخصوصية", "foot.terms": "الشروط",
      "svc.title": "أربع قدرات. شريك واحد يُعتمد عليه.",
      "svc.eyebrow": "خدماتنا",
      "hero.code": "Y-01", "hero.loc": "الخدمات الصناعية · المملكة العربية السعودية",
      "hero.line1": "بُنينا من أجل العمل", "hero.line2": "الذي يُحرّك الصناعة.",
      "who.eyebrow": "من نحن",
      "who.big": "حلول صناعية مبنية على الموثوقية والكفاءات والأداء.",
      "stats.eyebrow": "لمحة عنّا",
      "cap.eyebrow": "المقاولات الصناعية",
      "process.eyebrow": "منهجيتنا", "process.title": "كيف يسير العمل.",
      "clients.eyebrow": "عملاؤنا", "clients.title": "الشركات التي نعمل معها.",
      "ksa.eyebrow": "المملكة العربية السعودية",
      "cta.eyebrow": "لنبدأ", "cta.big": "لديك مشروع قيد التنفيذ؟",
      "man.title": "الأشخاص المناسبون. جاهزون للعمل.",
      "clientdata": "[ البيانات مطلوبة من العميل ]",
      "drop.01.t": "المقاولات الصناعية", "drop.02.t": "تأجير المعدات",
      "drop.03.t": "توريد العمالة", "drop.04.t": "التجارة",
      "drop.01.d": "الأعمال الميكانيكية والمدنية والتكييف والصيانة والتصنيع.",
      "drop.02.d": "المعدات الثقيلة والنقل وحلول الأسطول.",
      "drop.03.d": "قوى عاملة مؤهلة مؤقتة ومحددة المدة ودائمة.",
      "drop.04.d": "المنتجات الصناعية وحلول التوريد.",
      "equip.title": "معدات تُبقي المشاريع في حركة.",
      "trade.title": "توريد صناعي دون تعقيد لا داعي له.",
      "cap.title": "من البنية التحتية إلى الصيانة، ندعم العمل خلف الصناعة.",
      "ksa.title": "مبنيّون لمرحلة النمو القادمة في المملكة.",
      "cta.sub": "أخبرنا بما تبنيه أو توردّه أو تُوظّف من أجله.",
      "form.name": "الاسم الكامل", "form.company": "الشركة", "form.email": "البريد الإلكتروني",
      "form.phone": "الهاتف", "form.service": "الخدمة", "form.message": "المشروع / المتطلبات",
      "form.ok": "شكراً لك. تم استلام طلبك.",
      "hours.title": "ساعات العمل", "info.title": "معلومات التواصل",
      "contact.eyebrow": "تواصل معنا", "contact.title": "لنبدأ الحديث."
    }
  };

  return { BASE, nav, services, contact, i18n };
})();
