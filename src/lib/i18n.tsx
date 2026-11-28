import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "ar";

const en = {
  nav: { home: "Home", products: "Products", technology: "Technology", about: "About SDL", contact: "Contact" },
  cta: { explore: "Explore Products", discover: "Discover SDL", contact: "Contact Us", learn: "Learn more", datasheet: "Datasheet coming soon" },
  hero: {
    eyebrow: "Tier-grade Photovoltaic Manufacturer",
    title1: "Powering the world",
    title2: "with the light of the sun",
    sub: "SDL Sundarling designs and manufactures high-efficiency N-type solar modules trusted by utility, commercial and residential projects across the globe.",
  },
  stats: [
    { v: "23.5%", l: "Module efficiency" },
    { v: "30 yrs", l: "Linear power warranty" },
    { v: "10 GW+", l: "Annual capacity" },
    { v: "60+", l: "Countries served" },
  ],
  intro: {
    eyebrow: "Why SDL",
    title: "Engineered to stand with the world's leading solar brands",
    body: "Every SDL module is built on advanced N-type cell technology, automated production and rigorous quality control — delivering the bankable performance that developers, installers and homeowners expect from a top-tier manufacturer.",
  },
  features: [
    { t: "N-Type TOPCon Cells", d: "Higher efficiency, lower degradation and excellent low-light response." },
    { t: "Bifacial Power Gain", d: "Captures reflected light from the rear side for up to 25% extra yield." },
    { t: "Built for Harsh Climates", d: "Tested against heat, sand, salt mist, snow and wind loads." },
    { t: "Strict Quality Control", d: "100% EL inspection and multi-stage testing on every module." },
  ],
  products: {
    eyebrow: "Product Range",
    title: "Solar modules for every project",
    sub: "From utility-scale power plants to elegant rooftops — one standard of excellence.",
    items: [
      { name: "SDL Titan Series", tag: "Utility & Commercial", spec: "N-Type TOPCon · Bifacial · 580–620 W", desc: "Dual-glass bifacial module delivering maximum energy yield for large power plants." },
      { name: "SDL Aurora Series", tag: "Residential", spec: "N-Type · Full Black · 430–450 W", desc: "Sleek all-black design that pairs premium aesthetics with outstanding performance." },
      { name: "SDL Horizon Series", tag: "Next Generation", spec: "N-Type · 210 mm cells · 690–720 W", desc: "Ultra-high power module for lower system cost and higher returns." },
    ],
    note: "Full catalogues, dimensions and datasheets will be published soon.",
  },
  apps: {
    eyebrow: "Applications",
    title: "Clean energy, wherever the sun shines",
    items: [
      { t: "Utility-scale plants", d: "Gigawatt-level solar farms with the lowest cost of energy." },
      { t: "Commercial & industrial", d: "Rooftops and carports that cut operating costs." },
      { t: "Residential homes", d: "Beautiful, reliable power for modern living." },
    ],
  },
  quality: {
    eyebrow: "Quality & Certification",
    title: "Tested beyond the standard",
    body: "SDL modules are designed to meet international certification standards. Test reports and certificates will be available here soon.",
    certs: ["IEC 61215", "IEC 61730", "ISO 9001", "ISO 14001", "UL 61730", "CE"],
  },
  band: { title: "Ready to power your next project with SDL?", sub: "Talk to our team about products, partnerships and distribution." },
  tech: {
    title: "Technology that turns sunlight into value",
    sub: "Inside every SDL module is years of research in cells, materials and manufacturing.",
    blocks: [
      { t: "N-Type TOPCon cell architecture", d: "Tunnel-oxide passivated contacts reduce recombination losses, lifting cell efficiency and keeping first-year degradation minimal." },
      { t: "Half-cut & multi-busbar design", d: "Lower internal resistance and current, less shading loss and better reliability against micro-cracks." },
      { t: "Dual-glass bifacial structure", d: "Glass on both sides protects the cells for decades and harvests light reflected from the ground." },
      { t: "Smart automated production", d: "Robotic lines and full-process traceability keep every module consistent from cell to frame." },
    ],
  },
  about: {
    title: "About SDL Sundarling",
    sub: "A Chinese photovoltaic manufacturer with a global vision.",
    body1: "SDL Sundarling is dedicated to the research, development and manufacturing of high-efficiency solar modules. Our mission is simple: make clean, reliable solar energy accessible to every home, business and community.",
    body2: "With modern factories, an experienced engineering team and a growing international partner network, SDL delivers products that compete with the world's top solar brands in efficiency, durability and value.",
    values: [
      { t: "Innovation", d: "Continuous investment in next-generation cell technology." },
      { t: "Quality", d: "Uncompromising standards at every production stage." },
      { t: "Partnership", d: "Long-term support for distributors and installers worldwide." },
    ],
  },
  contact: {
    title: "Contact SDL",
    sub: "We would love to hear from distributors, developers and partners.",
    email: "Email", phone: "Phone", address: "Headquarters",
    emailV: "info@sdlsolar.com", phoneV: "+86 000 0000 0000", addressV: "China",
  },
  footer: { tag: "High-efficiency solar modules for a brighter future.", rights: "All rights reserved." },
  meta: {
    home: "SDL Sundarling Solar Panels — High-Efficiency N-Type Modules",
  },
};

type Dict = typeof en;

const ar: Dict = {
  nav: { home: "الرئيسية", products: "المنتجات", technology: "التقنية", about: "عن SDL", contact: "تواصل معنا" },
  cta: { explore: "استكشف المنتجات", discover: "اكتشف SDL", contact: "تواصل معنا", learn: "اعرف المزيد", datasheet: "النشرة الفنية قريباً" },
  hero: {
    eyebrow: "مُصنّع ألواح شمسية من الفئة الأولى",
    title1: "نمدّ العالم بالطاقة",
    title2: "من نور الشمس",
    sub: "تصمّم SDL Sundarling وتصنّع ألواحاً شمسية عالية الكفاءة بتقنية N-Type، موثوقة في محطات الطاقة والمشاريع التجارية والمنازل حول العالم.",
  },
  stats: [
    { v: "23.5%", l: "كفاءة اللوح" },
    { v: "30 سنة", l: "ضمان الأداء" },
    { v: "+10 جيجاواط", l: "طاقة إنتاجية سنوية" },
    { v: "+60", l: "دولة" },
  ],
  intro: {
    eyebrow: "لماذا SDL",
    title: "مصمّمة لتقف جنباً إلى جنب مع كبرى علامات الطاقة الشمسية",
    body: "كل لوح من SDL مبني على تقنية خلايا N-Type المتقدمة، وإنتاج آلي، ورقابة جودة صارمة، ليقدّم الأداء الموثوق الذي ينتظره المطوّرون والمركّبون وأصحاب المنازل من مُصنّع عالمي.",
  },
  features: [
    { t: "خلايا N-Type TOPCon", d: "كفاءة أعلى، تدهور أقل، واستجابة ممتازة في الإضاءة المنخفضة." },
    { t: "إنتاج من الوجهين", d: "يلتقط الضوء المنعكس من الخلف لزيادة الإنتاج حتى 25%." },
    { t: "مصمّمة للمناخ القاسي", d: "مختبرة ضد الحرارة والرمال والرطوبة المالحة والثلوج والرياح." },
    { t: "رقابة جودة صارمة", d: "فحص EL بنسبة 100% واختبارات متعددة لكل لوح." },
  ],
  products: {
    eyebrow: "مجموعة المنتجات",
    title: "ألواح شمسية لكل مشروع",
    sub: "من محطات الطاقة الضخمة إلى أسطح المنازل الأنيقة — بمعيار تميّز واحد.",
    items: [
      { name: "سلسلة SDL Titan", tag: "المحطات والمشاريع التجارية", spec: "N-Type TOPCon · ثنائي الوجه · 580–620 واط", desc: "لوح زجاجي مزدوج ثنائي الوجه لأعلى إنتاج طاقة في المحطات الكبيرة." },
      { name: "سلسلة SDL Aurora", tag: "المنازل", spec: "N-Type · أسود بالكامل · 430–450 واط", desc: "تصميم أسود أنيق يجمع الفخامة مع الأداء المتميز." },
      { name: "سلسلة SDL Horizon", tag: "الجيل القادم", spec: "N-Type · خلايا 210 مم · 690–720 واط", desc: "لوح فائق القدرة لتكلفة نظام أقل وعائد أعلى." },
    ],
    note: "سيتم نشر الكتالوجات الكاملة والمقاسات والنشرات الفنية قريباً.",
  },
  apps: {
    eyebrow: "الاستخدامات",
    title: "طاقة نظيفة أينما أشرقت الشمس",
    items: [
      { t: "محطات الطاقة الكبرى", d: "مزارع شمسية بقدرات الجيجاواط وبأقل تكلفة للطاقة." },
      { t: "المشاريع التجارية والصناعية", d: "أسطح ومظلات تخفّض تكاليف التشغيل." },
      { t: "المنازل", d: "طاقة جميلة وموثوقة للحياة العصرية." },
    ],
  },
  quality: {
    eyebrow: "الجودة والشهادات",
    title: "اختبارات تتجاوز المعايير",
    body: "صُمّمت ألواح SDL لتلبية معايير الاعتماد الدولية. ستتوفر تقارير الاختبارات والشهادات هنا قريباً.",
    certs: ["IEC 61215", "IEC 61730", "ISO 9001", "ISO 14001", "UL 61730", "CE"],
  },
  band: { title: "هل أنت مستعد لتشغيل مشروعك القادم بألواح SDL؟", sub: "تحدّث مع فريقنا عن المنتجات والشراكات والتوزيع." },
  tech: {
    title: "تقنية تحوّل ضوء الشمس إلى قيمة",
    sub: "داخل كل لوح من SDL سنوات من البحث في الخلايا والمواد والتصنيع.",
    blocks: [
      { t: "بنية خلايا N-Type TOPCon", d: "طبقة الأكسيد النفقي تقلل فقد الطاقة، فترفع كفاءة الخلية وتحافظ على أدنى تدهور في السنة الأولى." },
      { t: "خلايا نصفية وموصلات متعددة", d: "مقاومة وتيار داخلي أقل، فقد أقل بسبب الظل، وموثوقية أعلى ضد التشققات الدقيقة." },
      { t: "هيكل زجاجي مزدوج ثنائي الوجه", d: "زجاج من الجهتين يحمي الخلايا لعقود ويلتقط الضوء المنعكس من الأرض." },
      { t: "إنتاج آلي ذكي", d: "خطوط روبوتية وتتبّع كامل للعملية يضمنان ثبات الجودة في كل لوح." },
    ],
  },
  about: {
    title: "عن SDL Sundarling",
    sub: "مُصنّع صيني للطاقة الشمسية برؤية عالمية.",
    body1: "تتخصص SDL Sundarling في البحث والتطوير وتصنيع الألواح الشمسية عالية الكفاءة. رسالتنا بسيطة: أن نجعل الطاقة الشمسية النظيفة والموثوقة في متناول كل منزل وشركة ومجتمع.",
    body2: "بمصانع حديثة وفريق هندسي متمرس وشبكة شركاء دولية متنامية، تقدّم SDL منتجات تنافس كبرى علامات الطاقة الشمسية في الكفاءة والمتانة والقيمة.",
    values: [
      { t: "الابتكار", d: "استثمار مستمر في تقنيات الخلايا من الجيل القادم." },
      { t: "الجودة", d: "معايير لا تقبل المساومة في كل مرحلة إنتاج." },
      { t: "الشراكة", d: "دعم طويل الأمد للموزعين والمركّبين حول العالم." },
    ],
  },
  contact: {
    title: "تواصل مع SDL",
    sub: "يسعدنا التواصل مع الموزعين والمطوّرين والشركاء.",
    email: "البريد الإلكتروني", phone: "الهاتف", address: "المقر الرئيسي",
    emailV: "info@sdlsolar.com", phoneV: "+86 000 0000 0000", addressV: "الصين",
  },
  footer: { tag: "ألواح شمسية عالية الكفاءة لمستقبل أكثر إشراقاً.", rights: "جميع الحقوق محفوظة." },
  meta: { home: "ألواح SDL Sundarling الشمسية" },
};

const dicts: Record<Lang, Dict> = { en, ar };

const Ctx = createContext<{ lang: Lang; t: Dict; toggle: () => void }>({ lang: "en", t: en, toggle: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => {
    if (localStorage.getItem("sdl-lang") === "ar") setLang("ar");
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  const toggle = () =>
    setLang((l) => {
      const n = l === "en" ? "ar" : "en";
      localStorage.setItem("sdl-lang", n);
      return n;
    });
  return <Ctx.Provider value={{ lang, t: dicts[lang], toggle }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
