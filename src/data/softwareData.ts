export interface SoftwareProduct {
  id: string;
  accent: string;
  images: string[];
  badge: { ar: string; en: string };
  title: { ar: string; en: string };
  tagline: { ar: string; en: string };
  overview: { ar: string; en: string };
  capabilities: Array<{ ar: string; en: string }>;
  benefits: Array<{ ar: string; en: string }>;
  tech: string[];
  sectors: { ar: string; en: string };
}

export const SOFTWARE_PRODUCTS: SoftwareProduct[] = [
  {
    id: 'crm',
    accent: '#7C3AED',
    images: ['/software/crm-1.png', '/software/crm-2.png'],
    badge: { ar: 'CRM وكتالوج رقمي', en: 'CRM & Digital Catalog' },
    title: { ar: 'منظومة CRM والمبيعات الميدانية والكتالوج الرقمي', en: 'Enterprise CRM, Field Sales & Digital Catalog' },
    tagline: {
      ar: 'من أول تواصل مع العميل حتى التحصيل — عروض أسعار وفواتير وزيارات ميدانية في منصة واحدة.',
      en: 'From first contact to collection — quotations, invoices and field visits in one platform.',
    },
    overview: {
      ar: 'نظام سحابي (PWA) يعمل على الكمبيوتر والموبايل يقضي على الدفاتر الورقية وتشتت البيانات، ويمنح الإدارة رقابة لحظية على المبيعات والتحصيلات وحركة المناديب.',
      en: 'A cloud PWA for desktop and mobile that replaces paper ledgers and scattered data, giving management real-time control over sales, collections and field teams.',
    },
    capabilities: [
      { ar: 'ملف 360° لكل عميل مع سجل زمني ومرفقات وتصدير البيانات', en: '360° customer profile with timeline, attachments and data export' },
      { ar: 'كتالوج منتجات بالصور وتوليد كتالوج PDF للطباعة', en: 'Product catalog with images and printable PDF catalog generation' },
      { ar: 'عروض أسعار رسمية بخصم وضريبة 14% ومشاركة واتساب', en: 'Branded quotations with discounts, 14% VAT and WhatsApp sharing' },
      { ar: 'فواتير ودفعات جزئية وكشف مديونيات دقيق', en: 'Invoices, partial payments and accurate receivables statements' },
      { ar: 'زيارات المناديب بالـ GPS وتذكيرات المتابعة (متأخرة / اليوم / قادمة)', en: 'GPS field visits with overdue / today / upcoming follow-up reminders' },
      { ar: 'إدارة الموردين وشركات الشحن وسجل مراجعة أمني (Audit Log)', en: 'Suppliers and shipping management with a full Audit Log' },
    ],
    benefits: [
      { ar: 'إصدار عرض سعر في 30 ثانية', en: 'Issue a quotation in 30 seconds' },
      { ar: 'رقابة مالية كاملة على التحصيلات', en: 'Full financial control over collections' },
      { ar: 'بيانات العملاء داخل المؤسسة لا في هواتف الأفراد', en: 'Customer data stays in the company, not on personal phones' },
    ],
    tech: ['PHP 8', 'MySQL', 'PWA'],
    sectors: { ar: 'شركات التوريدات والتوزيع والصناعة وفرق المبيعات الميدانية', en: 'Supply, distribution and industrial companies with field sales teams' },
  },
  {
    id: 'sales-os',
    accent: '#2563EB',
    images: ['/software/salesos-1.png', '/software/salesos-2.png'],
    badge: { ar: 'مبيعات بالذكاء الاصطناعي', en: 'AI Sales OS' },
    title: { ar: 'Sales-OS — نظام تشغيل المبيعات الذكي', en: 'Sales-OS — AI-Powered Sales Operating System' },
    tagline: {
      ar: 'حوّل العملاء المحتملين إلى صفقات مغلقة بمسار مرئي ومساعد ذكاء اصطناعي.',
      en: 'Turn leads into closed deals with a visual pipeline and an AI copilot.',
    },
    overview: {
      ar: 'منصة لفرق المبيعات والوكالات تجمع مسار الصفقات وأقسام العمل المتعددة وتحليلات الأداء مع مساعد Gemini لتقييم العملاء وصياغة المتابعات.',
      en: 'A platform for sales teams and agencies combining a deal pipeline, multi-division workspaces and performance analytics with a Gemini copilot for lead scoring and follow-ups.',
    },
    capabilities: [
      { ar: 'مسار صفقات مرئي بقيمة المبيعات المتوقعة لحظياً', en: 'Visual pipeline with live expected revenue' },
      { ar: 'مساحات عمل مستقلة للأقسام والمشاريع', en: 'Independent workspaces for divisions and projects' },
      { ar: 'مساعد ذكاء اصطناعي لتقييم الأولوية وصياغة الردود', en: 'AI copilot for lead scoring and reply drafting' },
      { ar: 'استيراد وتصدير Excel لآلاف العملاء في ثوانٍ', en: 'Excel import/export for thousands of leads in seconds' },
      { ar: 'تنبيهات متابعة وأهداف ومؤشرات أداء لكل مندوب', en: 'Follow-up alerts, quotas and per-rep KPIs' },
      { ar: 'رسوم بيانية لقمع المبيعات ومعدلات التحويل', en: 'Charts for the sales funnel and conversion rates' },
    ],
    benefits: [
      { ar: 'لا فرصة بيع تضيع بسبب تأخر المتابعة', en: 'No deal lost to late follow-up' },
      { ar: 'عائد أعلى من ميزانيات الإعلانات', en: 'Higher return on ad budgets' },
      { ar: 'رؤية فورية لنقاط الاختناق في البيع', en: 'Instant visibility into sales bottlenecks' },
    ],
    tech: ['React 19', 'TypeScript', 'Firebase', 'Gemini AI'],
    sectors: { ar: 'الوكالات والعقارات والأكاديميات وشركات B2B', en: 'Agencies, real estate, academies and B2B companies' },
  },
  {
    id: 'pos',
    accent: '#059669',
    images: ['/software/pos-1.png', '/software/pos-2.png'],
    badge: { ar: 'كاشير ومخزون', en: 'POS & Inventory' },
    title: { ar: 'نظام الكاشير السحابي الذكي وإدارة المخزون والأرباح', en: 'Smart Cloud & Offline POS, Inventory & P&L' },
    tagline: {
      ar: 'بيع سريع ومخزون منضبط وصافي ربح حقيقي — حتى بدون إنترنت.',
      en: 'Fast selling, controlled stock and true net profit — even offline.',
    },
    overview: {
      ar: 'نظام كاشير يعمل أونلاين وأوفلاين على الموبايل والكمبيوتر، بقارئ باركود بالكاميرا وحاسبة أوزان وفواتير واتساب وقائمة دخل آلية.',
      en: 'An online/offline POS for mobile and desktop with camera barcode scanning, weight calculator, WhatsApp invoices and an automatic income statement.',
    },
    capabilities: [
      { ar: 'مسح باركود بكاميرا الموبايل أو قارئ خارجي', en: 'Barcode scanning via phone camera or external reader' },
      { ar: 'بيع بالوزن الدقيق والقطعة والكرتونة', en: 'Selling by exact weight, piece or carton' },
      { ar: 'كاش وفيزا وبيع آجل مع تذكير الديون عبر واتساب', en: 'Cash, card and credit sales with WhatsApp debt reminders' },
      { ar: 'طباعة حرارية وفواتير PDF', en: 'Thermal printing and PDF invoices' },
      { ar: 'تنبيهات الصلاحية والنواقص وحركات المخزون', en: 'Expiry and low-stock alerts with stock movements' },
      { ar: 'موردون وفواتير شراء وقائمة دخل وصافي ربح', en: 'Suppliers, purchase invoices and net-profit income statement' },
    ],
    benefits: [
      { ar: 'توفير تكلفة أجهزة الباركود', en: 'Saves on barcode hardware' },
      { ar: 'تقليل هوالك انتهاء الصلاحية', en: 'Cuts expiry waste' },
      { ar: 'وضوح مالي يومي كامل', en: 'Full daily financial clarity' },
    ],
    tech: ['React PWA', 'Firebase', 'Offline-first'],
    sectors: { ar: 'المتاجر والسوبر ماركت والمطاعم ومنافذ البيع', en: 'Shops, supermarkets, restaurants and retail outlets' },
  },
  {
    id: 'attendance',
    accent: '#D97706',
    images: ['/software/attendance-1.png', '/software/attendance-2.png'],
    badge: { ar: 'حضور ومكافحة تلاعب', en: 'Attendance & Anti-Spoofing' },
    title: { ar: 'نظام الحضور والانصراف الذكي ومكافحة Fake GPS', en: 'Smart Field Attendance & Anti-Spoofing System' },
    tagline: {
      ar: 'حضور موثّق بالكاميرا الحية والموقع — بلا أجهزة بصمة وبلا تلاعب.',
      en: 'Attendance verified by live camera and location — no biometric hardware, no cheating.',
    },
    overview: {
      ar: 'تطبيق للموظفين (PWA وAndroid وiOS) ولوحة للإدارة تكشف المواقع الوهمية وتمنع صور الألبوم وتعمل أوفلاين بتشفير كامل.',
      en: 'An employee app (PWA, Android, iOS) with an admin console that detects fake locations, blocks gallery photos and works offline with encryption.',
    },
    capabilities: [
      { ar: 'كشف Fake GPS وRoot وJailbreak ووضع المطور', en: 'Detects Fake GPS, Root, Jailbreak and developer mode' },
      { ar: 'كاميرا حية فقط وختم مائي بوقت السيرفر والإحداثيات', en: 'Live-camera only with server-time and coordinates watermark' },
      { ar: 'ربط كل موظف بجهازه ومنع الحضور بالنيابة', en: 'Device binding to prevent buddy punching' },
      { ar: 'عمل أوفلاين مشفر ومزامنة تلقائية', en: 'Encrypted offline mode with automatic sync' },
      { ar: 'قائمة تدقيق للتسجيلات المشبوهة بالخريطة والصور', en: 'Audit queue for suspicious entries with map and photos' },
      { ar: 'ورديات وسماحيات وتقارير Excel وPDF للرواتب', en: 'Shifts, grace periods and Excel/PDF payroll reports' },
    ],
    benefits: [
      { ar: 'إنهاء الحضور الوهمي في المواقع', en: 'Ends fake attendance on sites' },
      { ar: 'توفير تكلفة أجهزة البصمة', en: 'Saves biometric device cost' },
      { ar: 'كشوف رواتب جاهزة في ثوانٍ', en: 'Payroll reports ready in seconds' },
    ],
    tech: ['Laravel', 'React', 'Capacitor', 'Native Java plugin'],
    sectors: { ar: 'المقاولات والصيانة والمصانع والأمن', en: 'Contracting, maintenance, factories and security' },
  },
  {
    id: 'clinic-os',
    accent: '#0284C7',
    images: ['/software/clinic-1.png', '/software/clinic-2.png'],
    badge: { ar: 'إدارة العيادات', en: 'Clinic Management' },
    title: { ar: 'Clinic OS — نظام إدارة العيادات والمراكز الطبية', en: 'Clinic OS — Smart Clinic & Patient Experience' },
    tagline: {
      ar: 'مواعيد منظمة وطابور حي وملفات طبية في بيئة هادئة للطبيب.',
      en: 'Organised appointments, a live queue and medical records in a calm doctor-focused UI.',
    },
    overview: {
      ar: 'منظومة تربط الاستقبال بغرفة الطبيب في تدفق واحد: جدولة المواعيد وطابور الانتظار والسجل الطبي الإلكتروني وأتمتة واتساب.',
      en: 'A system linking reception to the doctor in one flow: scheduling, live waiting queue, electronic medical records and WhatsApp automation.',
    },
    capabilities: [
      { ar: 'جدولة مواعيد ذكية بلا تضارب', en: 'Smart conflict-free scheduling' },
      { ar: 'طابور انتظار حي بين الاستقبال والطبيب', en: 'Live queue between reception and doctor' },
      { ar: 'سجل طبي إلكتروني شامل (EMR)', en: 'Complete electronic medical record (EMR)' },
      { ar: 'تأكيد وتذكير آلي للمواعيد عبر واتساب', en: 'Automatic WhatsApp confirmations and reminders' },
      { ar: 'روشتة مطبوعة بهوية العيادة', en: 'Prescriptions printed with clinic branding' },
      { ar: 'تحصيلات يومية وتقارير وصلاحيات منفصلة للخصوصية', en: 'Daily billing, reports and role-based privacy' },
    ],
    benefits: [
      { ar: 'تقليل التغيب عن المواعيد', en: 'Fewer missed appointments' },
      { ar: 'توفير وقت الطبيب', en: 'Saves doctor time' },
      { ar: 'ضبط إيرادات العيادة', en: 'Accurate clinic revenue control' },
    ],
    tech: ['Cloud SaaS', 'WhatsApp automation', 'Dark UI'],
    sectors: { ar: 'العيادات والمراكز الطبية والأسنان والتجميل', en: 'Clinics, medical, dental and aesthetic centers' },
  },
  {
    id: 'web-suite',
    accent: '#9333EA',
    images: ['/software/websuite-1.png', '/software/websuite-2.png'],
    badge: { ar: 'أدوات ومنصات تفاعلية', en: 'Interactive Tools & Platforms' },
    title: { ar: 'منظومة المنصات التفاعلية وحاسبات الـ ROI والكتالوجات', en: 'Interactive Web Ecosystems, ROI Wizards & Catalogs' },
    tagline: {
      ar: 'أدوات تشخيص وكتالوجات وبطاقات وتطبيقات فعاليات تحوّل الزائر إلى عميل.',
      en: 'Assessment tools, catalogs, cards and event apps that turn visitors into clients.',
    },
    overview: {
      ar: 'حلول رقمية تفاعلية تتجاوز المواقع التعريفية: تقييم نضج رقمي وحاسبة نطاق وعائد، وكتالوجات تفاعلية، وبطاقات أعمال، وتطبيقات دعوات وفعاليات PWA.',
      en: 'Interactive digital solutions beyond brochure sites: maturity assessment, scope & ROI estimator, interactive catalogs, digital business cards and event PWAs.',
    },
    capabilities: [
      { ar: 'تقييم النضج الرقمي بدرجة وتوصيات فورية', en: 'Digital maturity assessment with instant score and advice' },
      { ar: 'معالج نطاق المشروع وحاسبة العائد (ROI)', en: 'Project scope wizard and ROI estimator' },
      { ar: 'كتالوجات تفاعلية لعرض المنتجات والمعدات', en: 'Interactive catalogs for products and equipment' },
      { ar: 'بطاقات أعمال رقمية ذكية قابلة للمشاركة', en: 'Shareable smart digital business cards' },
      { ar: 'تطبيقات دعوات وفعاليات PWA بثيم مزدوج', en: 'Event and invitation PWAs with dual themes' },
      { ar: 'توليد Sitemap آلي وبنية SEO متكاملة', en: 'Automatic sitemap generation and full SEO structure' },
    ],
    benefits: [
      { ar: 'مضاعفة تحويل الزوار إلى عملاء مؤهلين', en: 'More visitors become qualified leads' },
      { ar: 'تميّز بصري وتقني عن المنافسين', en: 'Visual and technical edge over competitors' },
      { ar: 'أصل رقمي يعمل على مدار الساعة', en: 'A digital asset working around the clock' },
    ],
    tech: ['React', 'Three.js', 'PWA', 'SEO'],
    sectors: { ar: 'الشركات والوكالات وتنظيم الفعاليات والعلامات التجارية', en: 'Companies, agencies, event organisers and brands' },
  },
];
