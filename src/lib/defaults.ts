export const DEFAULT_SETTINGS: Record<string, string> = {
  profile_name: "عابدين علي",
  profile_name_en: "Abdeen Ali",
  profile_role: "مستشار إعلامي ومسوّق رقمي ومطوّر برمجيات",
  profile_tagline: "واحتك الرقمية المتكاملة",
  profile_locations: "السويس، القاهرة، سوهاج، الإسماعيلية، بورسعيد، مصر",
  profile_quote: "اللهم صلِّ على النبي محمد ﷺ",
  profile_about: "عابدين علي إعلامي، ومسوّق رقمي ومطوّر برمجيات. يعمل كمستشار إعلامي، يدير الحملات الإعلانية الممولة والتسويق الإلكتروني، وينشئ ويدير صفحات التواصل الاجتماعي ومواقع الويب. يقوم ببناء أنظمة الحسابات أون لاين وأوف لاين للمحلات التجارية.",
  profile_avatar: "https://images.pexels.com/photos/30692588/pexels-photo-30692588.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=900",
  profile_hero_bg: "https://images.pexels.com/photos/577195/pexels-photo-577195.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  profile_logo_url: "",
  profile_github: "https://github.com/citimarketn",
  profile_email1: "abdeenali520@gmail.com",
  profile_email2: "city89229@gmail.com",
  profile_phone: "",
  profile_address: "السويس، مصر",
  profile_experience: "5+",
  profile_projects: "120+",
  profile_clients: "85+",
  profile_satisfaction: "98%",
  profile_badge: "متاح للعمل",
  about_title: "نبذة عني",
  about_subtitle: "من أنا",
  skills_title: "المهارات",
  skills_subtitle: "الخبرات",
  services_title: "الخدمات",
  services_subtitle: "ما أقدمه",
  gallery_title: "المعرض",
  gallery_subtitle: "أعمالي",
  partners_title: "شركاؤنا",
  partners_subtitle: "شركاء النجاح",
  contact_title: "تواصل معي",
  contact_subtitle: "تواصل",
  contact_description: "متاح للتعاون في مشاريع التسويق الإلكتروني، إدارة الإعلانات، وتطوير المواقع والتطبيقات.",
  github_title: "شاهد أعمالي على GitHub",
  github_description: "مستودعات ومشاريع برمجية — حدّث الرابط من لوحة التحكم بحسابك الفعلي.",
  footer_text: "© 2026 عابدين علي — جميع الحقوق محفوظة.",
  theme_primary: "#0f2a5c",
  theme_accent: "#d4a017",
  theme_teal: "#0ea5a4",
  theme_dark: "true",
  seo_title: "عابدين علي | Abdeen Ali — مستشار إعلامي ومسوّق رقمي ومطوّر برمجيات",
  seo_description: "بورتفوليو عابدين علي — مستشار إعلامي ومسوّق رقمي ومطوّر برمجيات. تسويق إلكتروني، إدارة إعلانات ممولة، تطوير مواقع وتطبيقات.",
  seo_keywords: "عابدين علي, Abdeen Ali, تسويق إلكتروني, إعلانات ممولة, تطوير مواقع, مستشار إعلامي",
  sections_config: JSON.stringify([
    { id: "about", title: "نبذة عني", visible: true, order: 1 },
    { id: "skills", title: "المهارات", visible: true, order: 2 },
    { id: "services", title: "الخدمات", visible: true, order: 3 },
    { id: "gallery", title: "المعرض", visible: true, order: 4 },
    { id: "partners", title: "شركاؤنا", visible: true, order: 5 },
    { id: "custom", title: "أقسام إضافية", visible: true, order: 6 },
    { id: "contact", title: "تواصل معي", visible: true, order: 7 },
  ]),
};

export const DEFAULT_SKILLS = [
  { name: "إعلامي", level: 95, icon: "megaphone", description: "إدارة المحتوى الإعلامي والعلاقات العامة", sortOrder: 1 },
  { name: "التسويق الإلكتروني", level: 92, icon: "trending", description: "استراتيجيات تسويق رقمي متكاملة", sortOrder: 2 },
  { name: "تطوير وبرمجة المواقع والتطبيقات", level: 90, icon: "code", description: "مواقع ومتاجر وأنظمة حسابات", sortOrder: 3 },
  { name: "إدارة الإعلانات الممولة", level: 94, icon: "target", description: "فيسبوك، إنستجرام، وجوجل", sortOrder: 4 },
  { name: "التجارة الإلكترونية", level: 88, icon: "shopping", description: "بناء متاجر إلكترونية ناجحة", sortOrder: 5 },
];

export const DEFAULT_SERVICES = [
  { title: "التسويق الإلكتروني", description: "استراتيجيات تسويق رقمي متكاملة لزيادة ظهور علامتك التجارية والوصول لجمهورك المستهدف.", imageUrl: "https://images.pexels.com/photos/577195/pexels-photo-577195.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", icon: "trending", sortOrder: 1 },
  { title: "إدارة الإعلانات الممولة", description: "إدارة حملات إعلانية مدفوعة على فيسبوك وإنستجرام وجوجل بأفضل عائد ممكن على الاستثمار.", imageUrl: "https://images.pexels.com/photos/12969403/pexels-photo-12969403.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", icon: "target", sortOrder: 2 },
  { title: "تطوير وبرمجة المواقع والتطبيقات", description: "بناء مواقع ومتاجر إلكترونية وصفحات هبوط وأنظمة حسابات أون لاين وأوف لاين وتطبيقات متكاملة بأحدث التقنيات.", imageUrl: "https://images.pexels.com/photos/34803986/pexels-photo-34803986.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", icon: "code", sortOrder: 3 },
  { title: "إدارة صفحات التواصل الاجتماعي", description: "إنشاء وإدارة صفحات فيسبوك وإنستجرام وتيك توك باحترافية وجدولة محتوى تفاعلي.", imageUrl: "https://images.pexels.com/photos/7693201/pexels-photo-7693201.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", icon: "share", sortOrder: 4 },
  { title: "أنظمة الحسابات للمحلات", description: "أنظمة حسابات أون لاين وأوف لاين للمحلات التجارية لإدارة المبيعات والمخزون والعملاء.", imageUrl: "https://images.pexels.com/photos/14553704/pexels-photo-14553704.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", icon: "calculator", sortOrder: 5 },
];

export const DEFAULT_PARTNERS = [
  { name: "المؤسسة المصرية الوطنية", description: "المؤسسة المصرية الوطنية للتنمية وحقوق الإنسان، ومقرها الرئيسي محافظة السويس، الأربعين شارع الغوري مؤسسة أهلية مشهرة برقم 810 لسنة 2024. تعمل على تعزيز حقوق الإنسان وترسيخ قيم المواطنة، وتمكين الأسر الأولى بالرعاية، وبناء شراكات تنموية مع مؤسسات الدولة والمجتمع المدني.", logoUrl: "", website: "https://national-foundation-dk0.pages.dev/", facebook: "https://www.facebook.com/profile.php?id=100092837144", instagram: "", sortOrder: 1 },
  { name: "مطعم الربيع", description: "مطعم الربيع | عراقة المذاق وأصالة التأسيس (منذ 1985)", logoUrl: "", website: "", facebook: "https://facebook.com/", instagram: "", sortOrder: 2 },
  { name: "أحذية البطل", description: "تشكيلة الكوتشيات (رجالي - حريمي - أطفال) نقدم لكم أحدث الموديلات العصرية بتصميمات مريحة تناسب جميع الأذواق والأعمار، بجودة عالية وأسعار تنافسية للغاية (جملة وقطاعي).", logoUrl: "", website: "", facebook: "https://facebook.com/", instagram: "", sortOrder: 3 },
];

export const DEFAULT_GALLERY = [
  { title: "مشروع متجر إلكتروني", description: "متجر متكامل مع بوابات دفع وإدارة مخزون", url: "https://images.pexels.com/photos/34803986/pexels-photo-34803986.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", type: "image", category: "مواقع", sortOrder: 1 },
  { title: "حملة إعلانية ممولة", description: "حملة فيسبوك وإنستجرام بعائد مرتفع", url: "https://images.pexels.com/photos/577195/pexels-photo-577195.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", type: "image", category: "تسويق", sortOrder: 2 },
  { title: "نظام حسابات للمحلات", description: "نظام أون لاين وأوف لاين لإدارة المبيعات", url: "https://images.pexels.com/photos/12969403/pexels-photo-12969403.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", type: "image", category: "تطبيقات", sortOrder: 3 },
  { title: "صفحة هبوط احترافية", description: "صفحة هبوط عالية التحويل لمنتج تجاري", url: "https://images.pexels.com/photos/7693201/pexels-photo-7693201.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", type: "image", category: "مواقع", sortOrder: 4 },
];

export const DEFAULT_SOCIALS = [
  { platform: "facebook", label: "فيسبوك (شخصي)", url: "https://facebook.com/", sortOrder: 1 },
  { platform: "facebook", label: "فيسبوك (صفحة العمل)", url: "https://facebook.com/", sortOrder: 2 },
  { platform: "instagram", label: "إنستجرام (شخصي)", url: "https://instagram.com/", sortOrder: 3 },
  { platform: "instagram", label: "إنستجرام (صفحة العمل)", url: "https://instagram.com/", sortOrder: 4 },
  { platform: "whatsapp", label: "واتساب (أعمال)", url: "https://wa.me/", sortOrder: 5 },
  { platform: "telegram", label: "تيليجرام", url: "https://t.me/", sortOrder: 6 },
  { platform: "tiktok", label: "تيك توك", url: "https://tiktok.com/", sortOrder: 7 },
  { platform: "x", label: "منصة X", url: "https://x.com/", sortOrder: 8 },
  { platform: "youtube", label: "يوتيوب", url: "https://youtube.com/", sortOrder: 9 },
  { platform: "github", label: "GitHub", url: "https://github.com/citimarketn", sortOrder: 10 },
];

export const DEFAULT_CUSTOM = [
  { title: "لماذا تختارني؟", subtitle: "قيمتي المضافة", content: "أجمع بين الخبرة الإعلامية والمهارة التقنية لأقدّم حلولاً رقمية متكاملة: من الفكرة والتصميم، إلى التسويق والإدارة، وصولاً إلى النمو المستدام لعلامتك التجارية. التزام بالجودة، وشفافية في النتائج، ودعم مستمر بعد التسليم.", imageUrl: "", layout: "text", visible: true, sortOrder: 1 },
];
