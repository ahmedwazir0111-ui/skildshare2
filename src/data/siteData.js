export const services = [
  { icon: "bi-laptop", title: { en: "Shared Desks", ar: "مكاتب مشتركة" }, desc: { en: "Open workspace with flexible seating arrangements for daily productivity.", ar: "مساحة عمل مفتوحة بمرونة في الجلوس لزيادة الإنتاجية." } },
  { icon: "bi-building", title: { en: "Private Offices", ar: "مكاتب خاصة" }, desc: { en: "Dedicated private spaces for teams and established businesses.", ar: "مساحات خاصة للفرق والشركات." } },
  { icon: "bi-people", title: { en: "Meeting Rooms", ar: "قاعات اجتماعات" }, desc: { en: "Professional meeting spaces equipped with modern presentation tools.", ar: "قاعات مجهزة باحتراف لأفضل الاجتماعات." } },
  { icon: "bi-mortarboard", title: { en: "Training Hall", ar: "قاعة تدريب" }, desc: { en: "Large space for workshops, seminars, and educational events.", ar: "مساحة كبيرة للورش والندوات والفعاليات." } },
  { icon: "bi-camera-video", title: { en: "Photo/Video Studio", ar: "استوديو تصوير" }, desc: { en: "Professional studio space for content creation and media production.", ar: "استوديو احترافي لصناعة المحتوى والإنتاج." } },
  { icon: "bi-cup-hot", title: { en: "Internal Café", ar: "كافيه داخلي" }, desc: { en: "Relaxing café area for breaks, casual meetings, and networking.", ar: "مكان مريح للاستراحة والاجتماعات الخفيفة." } },
];


  
export const packages = [
  // =========================
  // Shared Area (Open Hall)
  // =========================
  {
    category: "shared",
    badge: { en: "", ar: "" },
    title: { en: "Shared - Hourly", ar: "شير اريا - بالساعة" },
    price: "10",
    unit: { en: "EGP/hour", ar: "جنيه/ساعة" },
    perks: {
      en: ["Shared desk in open area", "Free Wi-Fi", "Comfortable seating"],
      ar: ["مكتب في الصالة (شير اريا)", "واي فاي مجاني", "جلسة مريحة"],
    },
    cta: { en: "Choose Shared Hourly", ar: "اختر الشير بالساعة" },
  },
  {
    category: "shared",
    badge: { en: "Best for a day", ar: "مناسب لليوم" },
    title: { en: "Shared - Daily", ar: "شير اريا - يومي" },
    price: "90",
    unit: { en: "EGP/day", ar: "جنيه/يوم" },
    perks: {
      en: ["All hourly benefits", "Longer stay", "Better value"],
      ar: ["كل مزايا الساعة", "مدة أطول", "أوفر"],
    },
    cta: { en: "Choose Shared Daily", ar: "اختر الشير اليومي" },
  },
  {
    category: "shared",
    badge: { en: "", ar: "" },
    title: { en: "Shared - Weekly", ar: "شير اريا - أسبوعي" },
    price: "500",
    unit: { en: "EGP/week", ar: "جنيه/أسبوع" },
    perks: {
      en: ["All daily benefits", "Priority seating (if available)"],
      ar: ["كل مزايا اليومي", "أولوية اختيار مكان (حسب المتاح)"],
    },
    cta: { en: "Choose Shared Weekly", ar: "اختر الشير الأسبوعي" },
  },
  {
    category: "shared",
    badge: { en: "", ar: "" },
    title: { en: "Shared - Monthly", ar: "شير اريا - شهري" },
    price: "2000",
    unit: { en: "EGP/month", ar: "جنيه/شهر" },
    perks: {
      en: ["All weekly benefits", "Best value for frequent visits"],
      ar: ["كل مزايا الأسبوعي", "أفضل قيمة للزيارات الكتير"],
    },
    cta: { en: "Choose Shared Monthly", ar: "اختر الشير الشهري" },
  },

  // =========================
  // Private (Rooms/Offices)
  // =========================
  {
    category: "private",
    badge: { en: "", ar: "برايفت" },
    title: { en: "Private - Hourly", ar: "برايفت - بالساعة" },
    price: "25",
    unit: { en: "EGP/hour", ar: "جنيه/ساعة" },
    perks: {
      en: ["Private space", "More privacy", "Free Wi-Fi"],
      ar: ["مساحة خاصة", "خصوصية أعلى", "واي فاي مجاني"],
    },
    cta: { en: "Choose Private Hourly", ar: "اختر البرايفت بالساعة" },
  },
  {
    category: "private",
    badge: { en: "Most Popular", ar: "الأكثر شيوعًا" },
    title: { en: "Private - Daily", ar: "برايفت - يومي" },
    price: "150",
    unit: { en: "EGP/day", ar: "جنيه/يوم" },
    perks: {
      en: ["All hourly benefits", "Full day privacy", "Better focus"],
      ar: ["كل مزايا الساعة", "خصوصية طول اليوم", "تركيز أعلى"],
    },
    cta: { en: "Choose Private Daily", ar: "اختر البرايفت اليومي" },
    featured: true,
  },
  {
    category: "private",
    badge: { en: "", ar: "" },
    title: { en: "Private - Weekly", ar: "برايفت - أسبوعي" },
    price: "800",
    unit: { en: "EGP/week", ar: "جنيه/أسبوع" },
    perks: {
      en: ["All daily benefits", "Priority booking"],
      ar: ["كل مزايا اليومي", "أولوية في الحجز"],
    },
    cta: { en: "Choose Private Weekly", ar: "اختر البرايفت الأسبوعي" },
  },
  {
    category: "private",
    badge: { en: "", ar: "" },
    title: { en: "Private - Monthly", ar: "برايفت - شهري" },
    price: "3500",
    unit: { en: "EGP/month", ar: "جنيه/شهر" },
    perks: {
      en: ["All weekly benefits", "Best for teams/frequent use"],
      ar: ["كل مزايا الأسبوعي", "أفضل للاستخدام المتكرر/فرق"],
    },
    cta: { en: "Choose Private Monthly", ar: "اختر البرايفت الشهري" },
  },
];

export const offers = [
  {
    tag: { en: "New Member", ar: "عضو جديد" },
    title: { en: "First Visit Free", ar: "أول زيارة مجانًا" },
    off: { en: "100% OFF", ar: "خصم 100%" },
    desc: { en: "Try our workspace for 2 hours completely free on your first visit.", ar: "جرّب المكان ساعتين مجانًا في أول زيارة." },
    btn: { en: "Claim Free Trial", ar: "احصل على التجربة" },
    icon: "bi-gift",
    tone: "primary",
  },
  {
    tag: { en: "Best Value", ar: "أفضل قيمة" },
    title: { en: "Weekly Deal", ar: "عرض الأسبوع" },
    off: { en: "20% OFF", ar: "خصم 20%" },
    desc: { en: "Save 20% when you book a full week in advance.", ar: "خصم 20% عند حجز أسبوع كامل مسبقًا." },
    btn: { en: "Book Weekly", ar: "احجز أسبوعي" },
    icon: "bi-percent",
    tone: "warning",
  },
  {
    tag: { en: "Limited Time", ar: "لفترة محدودة" },
    title: { en: "Monthly Membership", ar: "اشتراك شهري" },
    off: { en: "30% OFF", ar: "خصم 30%" },
    desc: { en: "Get your first month at 30% off plus free meeting room credits.", ar: "أول شهر خصم 30% + رصيد قاعة اجتماعات." },
    btn: { en: "Start Monthly", ar: "ابدأ الشهري" },
    icon: "bi-clock",
    tone: "info",
    foot: { en: "Offer ends in: 7 days", ar: "ينتهي خلال: 7 أيام" },
  },
];

export const posts = [
  {
    cat: { en: "Remote Work", ar: "عمل عن بُعد" },
    title: { en: "The Future of Remote Work: Trends to Watch", ar: "مستقبل العمل عن بُعد: أهم الاتجاهات" },
    date: { en: "Dec 11, 2024", ar: "11 ديسمبر 2024" },
    read: { en: "6 min read", ar: "قراءة 6 دقائق" },
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80",
  },
  {
    cat: { en: "Productivity", ar: "إنتاجية" },
    title: { en: "Productivity Hacks Every Freelancer Should Know", ar: "حيل إنتاجية لازم كل فريلانسر يعرفها" },
    date: { en: "Dec 10, 2024", ar: "10 ديسمبر 2024" },
    read: { en: "7 min read", ar: "قراءة 7 دقائق" },
    img: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1400&q=80",
  },
  {
    cat: { en: "Entrepreneurship", ar: "ريادة أعمال" },
    title: { en: "Building a Startup in Egypt: Opportunities & Challenges", ar: "تأسيس شركة ناشئة في مصر: فرص وتحديات" },
    date: { en: "Dec 09, 2024", ar: "9 ديسمبر 2024" },
    read: { en: "6 min read", ar: "قراءة 6 دقائق" },
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80",
  },
];

export const events = [
  {
    type: { en: "Workshop", ar: "ورشة" },
    title: { en: "Networking Workshop", ar: "ورشة التواصل" },
    date: { en: "December 28, 2025", ar: "28 ديسمبر 2025" },
    time: { en: "6:00 PM - 8:00 PM", ar: "6:00 - 8:00 مساءً" },
    tone: "primary",
    desc: { en: "Connect with fellow professionals and learn effective networking strategies.", ar: "تواصل مع محترفين وتعلم استراتيجيات تواصل فعالة." },
  },
  {
    type: { en: "Competition", ar: "مسابقة" },
    title: { en: "Startup Pitch Competition", ar: "مسابقة عرض المشاريع" },
    date: { en: "January 5, 2026", ar: "5 يناير 2026" },
    time: { en: "2:00 PM - 5:00 PM", ar: "2:00 - 5:00 مساءً" },
    tone: "purple",
    desc: { en: "Present your startup ideas to a panel of investors and industry experts.", ar: "اعرض فكرتك أمام مستثمرين وخبراء." },
  },
  {
    type: { en: "Meetup", ar: "لقاء" },
    title: { en: "Coffee & Code", ar: "قهوة وكود" },
    date: { en: "Every Friday", ar: "كل جمعة" },
    time: { en: "4:00 PM - 6:00 PM", ar: "4:00 - 6:00 مساءً" },
    tone: "warning",
    desc: { en: "Weekly casual meetup for developers to share knowledge and collaborate.", ar: "لقاء أسبوعي للمطورين لمشاركة المعرفة والتعاون." },
  },
  {
    type: { en: "Seminar", ar: "ندوة" },
    title: { en: "Digital Marketing Seminar", ar: "ندوة التسويق الرقمي" },
    date: { en: "January 15, 2026", ar: "15 يناير 2026" },
    time: { en: "10:00 AM - 1:00 PM", ar: "10:00 ص - 1:00 م" },
    tone: "success",
    desc: { en: "Learn the latest digital marketing trends and strategies from industry leaders.", ar: "تعلم أحدث اتجاهات واستراتيجيات التسويق الرقمي." },
  },
];

export const testimonials = [
  { name: { en: "Ahmed Hassan", ar: "أحمد حسن" }, role: { en: "Freelance Developer", ar: "مطور مستقل" }, msg: { en: "Skild Share boosted my productivity. Perfect focused atmosphere.", ar: "المكان زوّد إنتاجيتي جدًا، والجو ممتاز للتركيز." }, stars: 5 },
  { name: { en: "Sara Mohamed", ar: "سارة محمد" }, role: { en: "Marketing Consultant", ar: "استشاري تسويق" }, msg: { en: "Flexible packages and great meeting rooms.", ar: "الباقات مرنة وقاعات الاجتماعات ممتازة." }, stars: 5 },
  { name: { en: "Omar Ali", ar: "عمر علي" }, role: { en: "Startup Founder", ar: "مؤسس شركة ناشئة" }, msg: { en: "Amazing networking opportunities. Found partners here.", ar: "فرص تواصل رائعة، قابلت شركاء محتملين." }, stars: 5 },
  { name: { en: "Nada Ibrahim", ar: "ندى إبراهيم" }, role: { en: "Graphic Designer", ar: "مصممة جرافيك" }, msg: { en: "Modern facilities and creative vibe.", ar: "تجهيزات حديثة وأجواء إبداعية." }, stars: 5 },
  { name: { en: "Karim Farouk", ar: "كريم فاروق" }, role: { en: "Remote Employee", ar: "موظف عن بُعد" }, msg: { en: "Fast internet and comfortable seating.", ar: "إنترنت سريع وكرسي مريح جدًا." }, stars: 5 },
  { name: { en: "Yasmin Tarek", ar: "ياسمين طارق" }, role: { en: "Content Creator", ar: "صانعة محتوى" }, msg: { en: "The studio is fantastic for content creation.", ar: "الاستوديو ممتاز لصناعة المحتوى." }, stars: 5 },
];
