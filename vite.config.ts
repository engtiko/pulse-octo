import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, Plugin } from 'vite';

interface StaticRouteSEO {
  slug: string;
  canonicalSlug?: string;
  title: string;
  h1: string;
  description: string;
  ogImagePath: string;
  ogType?: 'website' | 'article';
  includeInSitemap?: boolean;
  changefreq?: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority?: string;
  highlightsTitle?: string;
  highlights?: string[];
  serviceType?: string;
  serviceName?: string;
  articleMeta?: {
    headline: string;
    datePublished: string;
    authorName: string;
    section: string;
    body: string;
  };
}

const STATIC_ROUTES_SEO: StaticRouteSEO[] = [
  {
    slug: 'branding',
    title: '01 الهوية وبناء العلامة التجارية | وكالة Pulse OCTO',
    h1: 'تصميم الهوية البصرية وبناء العلامات التجارية — Pulse OCTO',
    description: 'تصميم الشعارات، الهوية البصرية المتكاملة، أدلة العلامة التجارية (Brand Guidelines)، وتصميم التغليف والمطبوعات التي تمنح علامتك حضوراً قوياً.',
    ogImagePath: '/og/arm-1.jpg',
    priority: '0.95',
    changefreq: 'weekly',
    serviceName: '01 الهوية وبناء العلامة (Branding & Identity)',
    serviceType: 'تصميم الهوية البصرية وبناء العلامات التجارية',
    highlightsTitle: 'مخرجات ذراع الهوية البصرية',
    highlights: [
      'تصميم الشعارات الاحترافية والمنظومة اللونية والخطوط',
      'إعداد دليل الهوية البصرية الكامل (Brand Guidelines)',
      'تصميم العبوات والتغليف والمطبوعات المؤسسية',
    ],
  },
  {
    slug: 'digital-marketing',
    title: '02 التسويق الرقمي والإعلانات الممولة | وكالة Pulse OCTO',
    h1: 'إدارة الحملات الإعلانية الممولة والتسويق الرقمي — Pulse OCTO',
    description: 'إدارة الحملات الإعلانية الممولة على فيسبوك، إنستجرام، جوجل، تيك توك، وسناب شات، وإدارة حسابات التواصل الاجتماعي لمضاعفة المبيعات والعائد ROAS.',
    ogImagePath: '/og/arm-2.jpg',
    priority: '0.95',
    changefreq: 'weekly',
    serviceName: '02 التسويق الرقمي والإعلانات الممولة (Digital Marketing & Paid Media)',
    serviceType: 'إدارة الحملات الإعلانية الممولة والتسويق الرقمي',
    highlightsTitle: 'خدمات الإعلانات والنمو المدفوع',
    highlights: [
      'إدارة حملات Meta Ads وGoogle Ads وTikTok Ads وSnapchat',
      'بناء أقماع التسويق وإعادة الاستهداف لرفع العائد ROAS',
      'إدارة حسابات التواصل الاجتماعي وتحليل الأداء اللحظي',
    ],
  },
  {
    slug: 'web-ecommerce',
    title: '03 برمجة المواقع والمتاجر الإلكترونية | وكالة Pulse OCTO',
    h1: 'تصميم وبرمجة المواقع المخصصة وتطوير المتاجر الإلكترونية',
    description: 'تصميم وبرمجة المواقع المخصصة وتطبيقات الويب والمتاجر الإلكترونية (Shopify، سلة، زد، WooCommerce) بسرعة فائقة وربط بوابات الدفع والشحن لعلامتك التجارية.',
    ogImagePath: '/og/arm-3.jpg',
    priority: '0.95',
    changefreq: 'weekly',
    serviceName: '03 برمجة المواقع والمتاجر الإلكترونية (Custom Web & E-Commerce)',
    serviceType: 'تصميم وبرمجة المواقع المخصصة وتطوير المتاجر الإلكترونية',
    highlightsTitle: 'حلول الويب والتجارة الإلكترونية',
    highlights: [
      'برمجة مواقع مخصصة وتطبيقات ويب سريعة الاستجابة (Custom Web Apps & PWA)',
      'تأسيس وتطوير متاجر Shopify Plus وسلة وزد وWooCommerce',
      'ربط بوابات الدفع الإلكتروني وشركات الشحن وتحسين سرعة التحميل',
    ],
  },
  {
    slug: 'creative-studio',
    title: '04 الاستوديو والإنتاج الإبداعي | وكالة Pulse OCTO',
    h1: 'الاستوديو والإنتاج الإعلاني والموشن جرافيك — Pulse OCTO',
    description: 'الإنتاج الإعلاني والسينمائي، تصوير المنتجات الفوتوغرافي، الموشن جرافيك، صناعة الـ Reels، وتصميمات الـ 3D والـ CGI الاحترافية.',
    ogImagePath: '/og/arm-4.jpg',
    priority: '0.95',
    changefreq: 'weekly',
    serviceName: '04 الاستوديو والإنتاج الإبداعي (Creative Studio & Production)',
    serviceType: 'الإنتاج الإعلاني والسينمائي والموشن جرافيك والـ 3D',
    highlightsTitle: 'خدمات الإنتاج المرئي والإبداعي',
    highlights: [
      'تصوير المنتجات التجاري والإعلانات السينمائية',
      'إنتاج فيديوهات Reels وShorts عالية التحويل',
      'تصميم الموشن جرافيك والمؤثرات ثلاثية الأبعاد 3D & CGI',
    ],
  },
  {
    slug: 'digital-products',
    title: '05 المنتجات والحلول الرقمية والأتمتة | وكالة Pulse OCTO',
    h1: 'تطوير الأنظمة البرمجية وتطبيقات الموبايل والأتمتة — Pulse OCTO',
    description: 'تطوير تطبيقات الموبايل (iOS & Android)، أنظمة الويب المخصصة، لوحات التحكم التفاعلية، وحلول الأتمتة وربط الأنظمة البرمجية API.',
    ogImagePath: '/og/arm-5.jpg',
    priority: '0.95',
    changefreq: 'weekly',
    serviceName: '05 المنتجات والحلول الرقمية (Digital Products & Automation)',
    serviceType: 'تطوير تطبيقات الموبايل والأنظمة الرقمية والأتمتة',
    highlightsTitle: 'المنتجات الرقمية والأتمتة',
    highlights: [
      'بناء منصات SaaS وأنظمة إدارة الأعمال ولوحات التحكم',
      'تطوير تطبيقات الهاتف لنظامي Android وiOS وتطبيقات PWA',
      'أتمتة سير العمل وربط واجهات البرمجة APIs والذكاء الاصطناعي',
    ],
  },
  {
    slug: 'brand-strategy',
    title: '06 الاستراتيجية ودراسة السوق | وكالة Pulse OCTO',
    h1: 'استراتيجية العلامة التجارية ودراسة السوق والمنافسين',
    description: 'دراسات السوق وتحليل المنافسين، تحديد التموضع التسويقي، بناء شرائح العملاء ورحلة المشتري، وخطط الإطلاق والتوسع المدروسة.',
    ogImagePath: '/og/arm-6.jpg',
    priority: '0.95',
    changefreq: 'weekly',
    serviceName: '06 الاستراتيجية ودراسة السوق (Brand Strategy & Market Research)',
    serviceType: 'دراسات السوق واستراتيجيات العلامة التجارية والنمو',
    highlightsTitle: 'مخرجات التخطيط الاستراتيجي',
    highlights: [
      'تحليل السوق والمنافسين واكتشاف الفجوات البيعية',
      'صياغة خريطة التموضع (Brand Positioning) والرسائل التسويقية',
      'بناء خطط الإطلاق والتوسع في مصر والخليج',
    ],
  },
  {
    slug: 'content-creation',
    title: '07 صناعة المحتوى والكتابة الإعلانية | وكالة Pulse OCTO',
    h1: 'صناعة المحتوى الإبداعي والكتابة الإعلانية البيعية (Copywriting)',
    description: 'الكتابة الإعلانية البيعية (Copywriting)، خطط المحتوى الإبداعي، كتابة سيناريوهات الفيديو والإعلانات، والمحتوى المتخصص المتوافق مع محركات البحث.',
    ogImagePath: '/og/arm-7.jpg',
    priority: '0.95',
    changefreq: 'weekly',
    serviceName: '07 صناعة المحتوى والكتابة الإعلانية (Content Creation & Copywriting)',
    serviceType: 'صناعة المحتوى الإبداعي والكتابة الإعلانية البيعية',
    highlightsTitle: 'منظومة المحتوى والـ Copywriting',
    highlights: [
      'كتابة الإعلانات البيعية وصفحات الهبوط عالية الإقناع',
      'إعداد الخطط التحريرية الشهرية لمنصات التواصل الاجتماعي',
      'كتابة سيناريوهات الفيديو والمقالات المتوافقة مع SEO',
    ],
  },
  {
    slug: 'seo-growth',
    title: '08 النمو وتصدر محركات البحث (SEO) | وكالة Pulse OCTO',
    h1: 'تحسين محركات البحث (SEO) ومعدل التحويل (CRO) والتحليلات',
    description: 'تحسين محركات البحث الداخلي والتقني (SEO)، تحسين معدل التحويل (CRO)، وتتبع البيانات والتحليلات المتقدمة (GA4 & Server-Side CAPI).',
    ogImagePath: '/og/arm-8.jpg',
    priority: '0.95',
    changefreq: 'weekly',
    serviceName: '08 النمو وتصدر محركات البحث (SEO & Growth Optimization)',
    serviceType: 'تحسين محركات البحث SEO ومعدل التحويل CRO والتحليلات',
    highlightsTitle: 'حلول تصدر نتائج البحث والنمو',
    highlights: [
      'السيو التقني والداخلي وبناء السلطة الرقمية لتصدر نتائج جوجل',
      'تحسين معدل التحويل (CRO) وتجربة الشراء في المتاجر والمواقع',
      'ربط التتبع السيرفري الدقيق Meta CAPI وGoogle Analytics 4',
    ],
  },
  {
    slug: 'software',
    title: 'برامجنا وأنظمتنا البرمجية (CRM، كاشير، عيادات) | Pulse OCTO',
    h1: 'برامجنا وأنظمتنا البرمجية الجاهزة لإدارة ونمو الأعمال — Pulse OCTO',
    description: 'أنظمة برمجية سحابية جاهزة للتخصيص بهوية شركتك: نظام CRM والكتالوج الرقمي، منظومة المبيعات Sales-OS بالذكاء الاصطناعي، كاشير POS، نظام الحضور GPS، ونظام العيادات Clinic OS.',
    ogImagePath: '/og/arm-5.jpg',
    priority: '0.95',
    changefreq: 'weekly',
    serviceName: 'برامجنا وأنظمتنا البرمجية المتكاملة (Pulse OCTO Software & SaaS Suite)',
    serviceType: 'تطوير وتخصيص الأنظمة البرمجية ومنصات الـ CRM والكاشير وإدارة الأعمال',
    highlightsTitle: 'الأنظمة البرمجية الستة الجاهزة من Pulse OCTO',
    highlights: [
      'منظومة CRM المؤسسية والكتالوج الرقمي وعروض الأسعار ومتابعة المناديب بالـ GPS',
      'منظومة Sales-OS لإدارة مسار الصفقات والمبيعات بالذكاء الاصطناعي واستيراد Excel',
      'نظام الكاشير السحابي الذكي وإدارة المخزون والصلاحيات وقائمة الدخل (Smart POS)',
      'نظام الحضور والانصراف الذكي للمواقع والمشاريع ومكافحة برامج Fake GPS',
      'نظام Clinic OS المتكامل لإدارة العيادات والمراكز الطبية وطابور الانتظار والـ EMR',
      'منظومة المنصات التفاعلية وحاسبات العائد (ROI) والكتالوجات الرقمية وتطبيقات الفعاليات PWA',
    ],
  },
  {
    slug: 'systems',
    canonicalSlug: 'software',
    includeInSitemap: false,
    title: 'برامجنا وأنظمتنا البرمجية (CRM، كاشير، عيادات) | Pulse OCTO',
    h1: 'برامجنا وأنظمتنا البرمجية الجاهزة لإدارة ونمو الأعمال — Pulse OCTO',
    description: 'أنظمة برمجية سحابية جاهزة للتخصيص بهوية شركتك: نظام CRM والكتالوج الرقمي، منظومة المبيعات Sales-OS بالذكاء الاصطناعي، كاشير POS، نظام الحضور GPS، ونظام العيادات Clinic OS.',
    ogImagePath: '/og/arm-5.jpg',
  },
  {
    slug: 'who-we-are',
    title: 'من نحن | وكالة Pulse OCTO للتسويق الرقمي والحلول المتكاملة',
    h1: 'من نحن — قصة ورؤية وكالة Pulse OCTO ومنظومة الأذرع الثمانية',
    description: 'تعرف على قصة ورؤية وكالة Pulse OCTO للتسويق الرقمي والحلول البرمجية في بنها ومصر، وكيف نجمع الاستراتيجية والإبداع والتقنية في منظومة نمو واحدة.',
    ogImagePath: '/og/who-we-are.jpg',
    priority: '0.85',
    changefreq: 'monthly',
  },
  {
    slug: 'the-8-arms',
    title: 'منظومة الأذرع الثمانية | وكالة Pulse OCTO للتسويق والبرمجيات',
    h1: 'منظومة الأذرع الثمانية المتكاملة لنمو العلامات التجارية — Pulse OCTO',
    description: 'منظومة متكاملة تعمل فيها الأذرع الثمانية (الهوية، التسويق، المواقع، الاستوديو، البرمجيات، الاستراتيجية، المحتوى، والـ SEO) في تناغم متصل كالنبض العصبي.',
    ogImagePath: '/og/the-8-arms.jpg',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    slug: 'services',
    title: 'خدماتنا المتكاملة | وكالة Pulse OCTO للتسويق الرقمي والبرمجيات',
    h1: 'خدمات وكالة Pulse OCTO المتكاملة للتسويق الرقمي والبرمجة',
    description: 'اكتشف خدمات وكالة Pulse OCTO: الهوية البصرية، الإعلانات الممولة، برمجة المواقع والمتاجر، الأنظمة البرمجية، الإنتاج الإبداعي، الاستراتيجية، المحتوى، والـ SEO.',
    ogImagePath: '/og/services.jpg',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    slug: 'portfolio',
    title: 'معرض الأعمال وشركاء النجاح | وكالة Pulse OCTO',
    h1: 'معرض أعمال ودراسات حالة وكالة Pulse OCTO',
    description: 'شاهد دراسات الحالة ومشروعات الهويات البصرية والمتاجر الإلكترونية والمنصات الرقمية التي طورتها منظومة الأذرع الثمانية في وكالة Pulse OCTO.',
    ogImagePath: '/og/portfolio.jpg',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    slug: 'blog',
    title: 'المدونة والرؤى الرقمية | وكالة Pulse OCTO للتسويق والنمو',
    h1: 'مدونة Pulse OCTO — رؤى استراتيجية في التسويق الرقمي والتجارة الإلكترونية',
    description: 'دراسات ومقالات تطبيقية في الإعلانات الممولة، التتبع السيرفري CAPI، تحسين معدل التحويل CRO لمتاجر سلة وزد، والذكاء الاصطناعي في التسويق.',
    ogImagePath: '/og/blog.jpg',
    priority: '0.85',
    changefreq: 'daily',
    highlightsTitle: 'أحدث المقالات والدراسات التطبيقية',
    highlights: [
      'هندسة المحتوى الإعلاني بالذكاء الاصطناعي: إنتاج 50 زاوية إعلانية في 48 ساعة',
      'بروتوكول تتبع CAPI السيرفري: كيف تحمي إعلاناتك من تسريب 35% من بيانات الشراء؟',
      'معمارية تحسين معدل التحويل (CRO) لمتاجر سلة وزد',
      'تحولات خوارزميات تيك توك وميتا لعام 2026 واستراتيجيات Broad Targeting',
      'سيكولوجية الهوية البصرية الفاخرة وبناء القيمة السعرية',
      'استراتيجية الـ Retention ومضاعفة القيمة الدائمة للعميل عبر واتساب والإيميل',
    ],
  },
  {
    slug: 'blog/ai-creative-scaling-ugc',
    title: 'هندسة المحتوى الإعلاني بالذكاء الاصطناعي | مدونة Pulse OCTO',
    h1: 'هندسة المحتوى الإعلاني بالذكاء الاصطناعي: إنتاج 50 زاوية إعلانية في 48 ساعة',
    description: 'كيف غيرت أدوات التوليد الصوري والنصي المدعومة بنماذج الذكاء الاصطناعي معادلة الاختبار الإعلاني، لترفع معدلات النقر وتخفض كلفة الاستحواذ بنسبة تتجاوز 40%.',
    ogImagePath: '/og/blog.jpg',
    ogType: 'article',
    priority: '0.8',
    changefreq: 'monthly',
    articleMeta: {
      headline: 'هندسة المحتوى الإعلاني بالذكاء الاصطناعي: إنتاج 50 زاوية إعلانية في 48 ساعة دون استنزاف الميزانية',
      datePublished: '2026-03-15',
      authorName: 'م. أحمد نبيل',
      section: 'الذكاء الاصطناعي والأتمتة',
      body: 'في سوق إعلانات اليوم، لم تعد الاستهدافات الديموغرافية وحدها كافية للتفوق على المنافسين؛ المحتوى الإبداعي هو الاستهداف الجديد. نبني في Pulse OCTO خطوط إنتاج مؤتمتة لاختبار عشرات الخطافات البصرية في أول 3 ثوانٍ قبل ضخ الميزانية الكبرى.',
    },
  },
  {
    slug: 'blog/meta-tiktok-capi-protocol',
    title: 'بروتوكول تتبع CAPI السيرفري لحماية بيانات الشراء | مدونة Pulse OCTO',
    h1: 'بروتوكول تتبع CAPI السيرفري: كيف تحمي إعلاناتك من تسريب 35% من بيانات الشراء؟',
    description: 'مع تشديد قيود المتصفحات وسياسات الخصوصية، يفقد البكسل التقليدي ثلث عمليات الشراء. إليك كيف يعيد الربط السيرفري المباشر دقة خوارزميات الإعلانات.',
    ogImagePath: '/og/blog.jpg',
    ogType: 'article',
    priority: '0.8',
    changefreq: 'monthly',
    articleMeta: {
      headline: 'بروتوكول تتبع CAPI السيرفري: كيف تحمي إعلاناتك من تسريب 35% من بيانات الشراء؟',
      datePublished: '2026-03-12',
      authorName: 'كريم عثمان',
      section: 'التتبع السيرفري CAPI',
      body: 'حواجب الإعلانات وتحديثات الخصوصية تتسبب في إسقاط أحداث الشراء على المتصفح، مما يمنع خوارزمية ميتا وتيك توك من معرفة مشتريك الحقيقيين. الربط السيرفري CAPI يرسل بيانات المعاملات مباشرة بدقة تفوق 98%.',
    },
  },
  {
    slug: 'blog/salla-zid-cro-architecture',
    title: 'تحسين معدل التحويل (CRO) لمتاجر سلة وزد | مدونة Pulse OCTO',
    h1: 'معمارية تحسين معدل التحويل (CRO) لمتاجر سلة وزد ومضاعفة نسبة الشراء',
    description: 'تحليل دقيق لرحلة العميل العربي من الصفحة الرئيسية حتى إتمام الدفع: أين تضيع السلات المتروكة وكيفية تقليل خطوات الشراء لرفع الأرباح الصافية.',
    ogImagePath: '/og/blog.jpg',
    ogType: 'article',
    priority: '0.8',
    changefreq: 'monthly',
    articleMeta: {
      headline: 'معمارية تحسين معدل التحويل (CRO) لمتاجر سلة وزد: كيف ضاعفنا سرعة الدفع ونسبة الشراء؟',
      datePublished: '2026-03-10',
      authorName: 'طارق الدسوقي',
      section: 'التجارة الإلكترونية ومتاجر الويب',
      body: 'كل ثانية تأخير في تحميل صفحة المنتج تكلف المتجر الإلكتروني خسارة من مبيعاته المحتملة. تطوير واجهات خفيفة تدمج الدفع السريع ومحفزات الثقة ووضوح الشحن يرفع معدل التحويل ويقلل السلات المتروكة.',
    },
  },
  {
    slug: 'blog/tiktok-vs-meta-algo-shift',
    title: 'خوارزميات تيك توك وميتا 2026 والـ Broad Targeting | Pulse OCTO',
    h1: 'تحولات خوارزميات تيك توك وميتا لعام 2026: استراتيجيات الـ Broad Targeting',
    description: 'لماذا فشلت الاستهدافات الضيقة التقليدية؟ وكيف تستخدم خوارزميات الـ Advantage+ وSmart Performance لتوسيع نطاق حملاتك الإعلانية بربحية عالية.',
    ogImagePath: '/og/blog.jpg',
    ogType: 'article',
    priority: '0.8',
    changefreq: 'monthly',
    articleMeta: {
      headline: 'تحولات خوارزميات تيك توك وميتا لعام 2026: استراتيجيات الـ Broad Targeting والفوز بالمزايدة',
      datePublished: '2026-03-07',
      authorName: 'م. أحمد نبيل',
      section: 'الإعلانات الممولة وROAS',
      body: 'التحول الجذري في عام 2026 يكمن في منح الذكاء الاصطناعي للمنصات الإعلانية حرية البحث بزوايا إبداعية متنوعة ومؤشرات تتبع CAPI دقيقة تُعلم المنصة بقيمة كل عملية شراء.',
    },
  },
  {
    slug: 'blog/brand-psychology-premium-pricing',
    title: 'سيكولوجية الهوية البصرية الفاخرة والتسعير | مدونة Pulse OCTO',
    h1: 'سيكولوجية الهوية البصرية الفاخرة: لماذا يدفع العميل أضعاف السعر لنفس المنتج؟',
    description: 'كيف تحول علامتك التجارية من سلعة عادية تقارن بالأسعار إلى علامة رائدة ذات قيمة مدركة عالية عبر نظام هوية بصرية مدروس سيكولوجياً.',
    ogImagePath: '/og/blog.jpg',
    ogType: 'article',
    priority: '0.8',
    changefreq: 'monthly',
    articleMeta: {
      headline: 'سيكولوجية الهوية البصرية الفاخرة: لماذا يدفع العميل 3 أضعاف السعر بنفس المنتج؟',
      datePublished: '2026-03-03',
      authorName: 'دينا الشريف',
      section: 'الهوية البصرية وسيكولوجية الشراء',
      body: 'الهوية البصرية المتكاملة من لوحة الألوان ودرجات التباين إلى خطوط الطباعة والتغليف ترسل إشارات ثقة فورية للمشتري تحمي العلامة التجارية من حروب الأسعار.',
    },
  },
  {
    slug: 'blog/omnichannel-retention-retargeting',
    title: 'استراتيجية الـ Retention ومضاعفة قيمة العميل LTV | Pulse OCTO',
    h1: 'استراتيجية الـ Retention التكراري: مضاعفة القيمة الدائمة للعميل عبر واتساب والإيميل',
    description: 'تكلفة الاستحواذ على عميل جديد أعلى بـ 7 أضعاف من إعادة تنشيط عميل سابق. كيف تبني مسارات آلية تعيد المشترين أوتوماتيكياً كل شهر.',
    ogImagePath: '/og/blog.jpg',
    ogType: 'article',
    priority: '0.8',
    changefreq: 'monthly',
    articleMeta: {
      headline: 'استراتيجية الـ Retention التكراري: مضاعفة القيمة الدائمة للعميل (LTV) عبر واتساب والإيميل',
      datePublished: '2026-02-28',
      authorName: 'طارق الدسوقي',
      section: 'التجارة الإلكترونية ومتاجر الويب',
      body: 'تحويل أول طلب شراء إلى سلسلة طلبات مستمرة عبر ربط المتاجر بمسارات واتساب المؤتمتة ورسائل تذكير إعادة الشراء الذكية يحقق عائداً مضاعفاً بدون تكلفة إعلانية إضافية.',
    },
  },
  {
    slug: 'contact',
    title: 'تواصل معنا وابدأ نبض مشروعك | وكالة Pulse OCTO',
    h1: 'تواصل مع وكالة Pulse OCTO واحجز استشارتك أو عرضك التجريبي',
    description: 'تواصل مباشرة مع فريق وكالة Pulse OCTO في بنها ومصر لبدء خطة نمو مخصصة لعلامتك التجارية أو متجرك الإلكتروني أو طلب عرض حي لأنظمتنا البرمجية.',
    ogImagePath: '/og/contact.jpg',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    slug: 'card',
    includeInSitemap: false,
    title: 'م. طارق وجيه | بطاقة الأعمال الرقمية — Pulse OCTO',
    h1: 'م. طارق وجيه — المؤسس والمدير التنفيذي لوكالة Pulse OCTO',
    description: 'بطاقة التواصل الرقمية الرسمية الخاصة بـ م. طارق وجيه — المؤسس والمدير التنفيذي لوكالة Pulse OCTO للتسويق الرقمي والحلول البرمجية المتكاملة.',
    ogImagePath: '/og/who-we-are.jpg',
  },
  {
    slug: 'privacy',
    title: 'سياسة الخصوصية وحماية البيانات | وكالة Pulse OCTO',
    h1: 'سياسة الخصوصية وحماية بيانات العملاء — Pulse OCTO',
    description: 'سياسة الخصوصية وحماية البيانات وملكية الأصول الرقمية واتفاقيات عدم الإفصاح المعتمدة في وكالة Pulse OCTO للتسويق الرقمي والحلول البرمجية.',
    ogImagePath: '/og/home.jpg',
    priority: '0.5',
    changefreq: 'yearly',
  },
  {
    slug: 'terms',
    title: 'الشروط والأحكام ومعايير الخدمة | وكالة Pulse OCTO',
    h1: 'الشروط والأحكام واتفاقية مستوى الخدمة — Pulse OCTO',
    description: 'الشروط والأحكام ومعايير الجودة ومنهجية التعاون الرقمي في وكالة Pulse OCTO للتسويق الرقمي والحلول البرمجية المتكاملة.',
    ogImagePath: '/og/home.jpg',
    priority: '0.5',
    changefreq: 'yearly',
  },
];

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function pulseOctoRouteMetaPlugin(): Plugin {
  return {
    name: 'pulseocto-static-route-meta',
    apply: 'build',
    closeBundle() {
      const rootDir = path.resolve(__dirname);
      const distDir = path.join(rootDir, 'dist');
      const baseIndexHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(baseIndexHtmlPath)) return;

      const baseHtml = fs.readFileSync(baseIndexHtmlPath, 'utf-8');
      const siteUrl = 'https://www.pulseocto.com';
      const todayIso = new Date().toISOString().slice(0, 10);

      for (const route of STATIC_ROUTES_SEO) {
        const canonicalPathSlug = route.canonicalSlug || route.slug;
        const canonicalUrl = `${siteUrl}/${canonicalPathSlug}`;
        const ogImageUrl = `${siteUrl}${route.ogImagePath}`;
        const ogType = route.ogType || 'website';
        const safeTitle = escapeHtml(route.title);
        const safeDesc = escapeHtml(route.description);

        let routeHtml = baseHtml
          .replace(/<title>.*?<\/title>/s, `<title>${safeTitle}</title>`)
          .replace(/<meta name="title" content=".*?"\s*\/>/, `<meta name="title" content="${safeTitle}" />`)
          .replace(/<meta name="description" content=".*?"\s*\/>/, `<meta name="description" content="${safeDesc}" />`)
          .replace(/<meta itemprop="name" content=".*?"\s*\/>/, `<meta itemprop="name" content="${safeTitle}" />`)
          .replace(/<meta itemprop="description" content=".*?"\s*\/>/, `<meta itemprop="description" content="${safeDesc}" />`)
          .replace(/<link rel="canonical" href="https:\/\/www\.pulseocto\.com\/"\s*\/>/, `<link rel="canonical" href="${canonicalUrl}" />`)
          .replace(/<link rel="alternate" hreflang="ar" href="https:\/\/www\.pulseocto\.com\/"\s*\/>/, `<link rel="alternate" hreflang="ar" href="${canonicalUrl}" />`)
          .replace(/<link rel="alternate" hreflang="x-default" href="https:\/\/www\.pulseocto\.com\/"\s*\/>/, `<link rel="alternate" hreflang="x-default" href="${canonicalUrl}" />`)
          .replace(/<meta property="og:type" content=".*?"\s*\/>/, `<meta property="og:type" content="${ogType}" />`)
          .replace(/<meta property="og:url" content="https:\/\/www\.pulseocto\.com\/"\s*\/>/, `<meta property="og:url" content="${canonicalUrl}" />`)
          .replace(/<meta property="og:title" content=".*?"\s*\/>/, `<meta property="og:title" content="${safeTitle}" />`)
          .replace(/<meta property="og:description" content=".*?"\s*\/>/, `<meta property="og:description" content="${safeDesc}" />`)
          .replace(/<meta property="og:image" content=".*?"\s*\/>/, `<meta property="og:image" content="${ogImageUrl}" />`)
          .replace(/<meta property="og:image:secure_url" content=".*?"\s*\/>/, `<meta property="og:image:secure_url" content="${ogImageUrl}" />`)
          .replace(/<meta property="og:image:alt" content=".*?"\s*\/>/, `<meta property="og:image:alt" content="${safeTitle}" />`)
          .replace(/<meta name="twitter:url" content="https:\/\/www\.pulseocto\.com\/"\s*\/>/, `<meta name="twitter:url" content="${canonicalUrl}" />`)
          .replace(/<meta name="twitter:title" content=".*?"\s*\/>/, `<meta name="twitter:title" content="${safeTitle}" />`)
          .replace(/<meta name="twitter:description" content=".*?"\s*\/>/, `<meta name="twitter:description" content="${safeDesc}" />`)
          .replace(/<meta name="twitter:image" content=".*?"\s*\/>/, `<meta name="twitter:image" content="${ogImageUrl}" />`)
          .replace(/<meta name="twitter:image:alt" content=".*?"\s*\/>/, `<meta name="twitter:image:alt" content="${safeTitle}" />`);

        // Remove homepage-only FAQPage schema from subpages to prevent duplicate FAQ rich-result warnings
        routeHtml = routeHtml.replace(
          /\s*<!-- Schema\.org Structured Data \(JSON-LD\) for FAQPage -->\s*<script id="pulseocto-jsonld-faqpage" type="application\/ld\+json">[\s\S]*?<\/script>/,
          ''
        );

        // Replace homepage 9-item BreadcrumbList inside pulseocto-jsonld-website with accurate route breadcrumbs
        const isBlogPost = route.slug.startsWith('blog/');
        const breadcrumbItems = isBlogPost
          ? [
              { '@type': 'ListItem', position: 1, name: 'الرئيسية — Pulse OCTO', item: `${siteUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'المدونة والرؤى الرقمية', item: `${siteUrl}/blog` },
              { '@type': 'ListItem', position: 3, name: route.h1, item: canonicalUrl },
            ]
          : [
              { '@type': 'ListItem', position: 1, name: 'الرئيسية — Pulse OCTO', item: `${siteUrl}/` },
              { '@type': 'ListItem', position: 2, name: route.serviceName || route.h1, item: canonicalUrl },
            ];

        const subpageWebsiteGraph = {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebSite',
              '@id': `${siteUrl}/#website`,
              url: `${siteUrl}/`,
              name: 'Pulse OCTO | وكالة تسويق رقمي وحلول برمجية متكاملة',
              publisher: { '@id': `${siteUrl}/#organization` },
              inLanguage: ['ar-EG', 'en-US'],
            },
            {
              '@type': 'BreadcrumbList',
              '@id': `${canonicalUrl}#breadcrumb`,
              itemListElement: breadcrumbItems,
            },
          ],
        };

        routeHtml = routeHtml.replace(
          /<script id="pulseocto-jsonld-website" type="application\/ld\+json">[\s\S]*?<\/script>/,
          `<script id="pulseocto-jsonld-website" type="application/ld+json">\n${JSON.stringify(subpageWebsiteGraph, null, 2)}\n    </script>`
        );

        // Replace hidden pre-rendered <main>...</main> with unique H1 and route-specific body copy
        const highlightsMarkup =
          route.highlights && route.highlights.length > 0
            ? `\n          <h2>${escapeHtml(route.highlightsTitle || 'أبرز المحاور والمميزات')}</h2>\n          <ul>\n${route.highlights
                .map((h) => `            <li>${escapeHtml(h)}</li>`)
                .join('\n')}\n          </ul>`
            : route.articleMeta
              ? `\n          <article>\n            <p>${escapeHtml(route.articleMeta.body)}</p>\n          </article>`
              : '';

        const uniqueMainHtml = `<main>\n          <h1>${escapeHtml(route.h1)}</h1>\n          <p>${safeDesc}</p>${highlightsMarkup}\n        </main>`;
        routeHtml = routeHtml.replace(/<main>[\s\S]*?<\/main>/, uniqueMainHtml);

        // Inject Service or BlogPosting JSON-LD when applicable
        if (route.articleMeta) {
          const blogSchema = {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            '@id': `${canonicalUrl}#article`,
            mainEntityOfPage: canonicalUrl,
            headline: route.articleMeta.headline,
            description: route.description,
            datePublished: route.articleMeta.datePublished,
            dateModified: todayIso,
            articleSection: route.articleMeta.section,
            inLanguage: 'ar-EG',
            image: ogImageUrl,
            author: {
              '@type': 'Person',
              name: route.articleMeta.authorName,
            },
            publisher: {
              '@id': `${siteUrl}/#organization`,
            },
          };
          routeHtml = routeHtml.replace(
            '  </head>',
            `    <script id="pulseocto-jsonld-blogposting" type="application/ld+json">\n${JSON.stringify(blogSchema, null, 2)}\n    </script>\n  </head>`
          );
        } else if (route.serviceName && route.serviceType) {
          const extraSoftwareGraph =
            route.slug === 'software'
              ? [
                  {
                    '@type': 'ItemList',
                    '@id': `${canonicalUrl}#software-list`,
                    name: 'أنظمة وبرامج Pulse OCTO الجاهزة للأعمال',
                    itemListElement: (route.highlights || []).map((itemName, idx) => ({
                      '@type': 'ListItem',
                      position: idx + 1,
                      item: {
                        '@type': 'SoftwareApplication',
                        name: itemName,
                        applicationCategory: 'BusinessApplication',
                        operatingSystem: 'Web, Android, iOS, Windows',
                        offers: {
                          '@type': 'Offer',
                          availability: 'https://schema.org/InStock',
                          seller: { '@id': `${siteUrl}/#organization` },
                        },
                      },
                    })),
                  },
                ]
              : [];

          const serviceSchema = {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Service',
                '@id': `${canonicalUrl}#service`,
                name: route.serviceName,
                serviceType: route.serviceType,
                description: route.description,
                url: canonicalUrl,
                provider: {
                  '@id': `${siteUrl}/#organization`,
                },
                areaServed: [
                  { '@type': 'Country', name: 'Egypt' },
                  { '@type': 'Country', name: 'Saudi Arabia' },
                  { '@type': 'Country', name: 'United Arab Emirates' },
                  { '@type': 'Country', name: 'Kuwait' },
                  { '@type': 'Country', name: 'Qatar' },
                ],
                availableChannel: {
                  '@type': 'ServiceChannel',
                  serviceUrl: canonicalUrl,
                  servicePhone: '+201112998882',
                  availableLanguage: ['Arabic', 'English'],
                },
              },
              ...extraSoftwareGraph,
            ],
          };

          routeHtml = routeHtml.replace(
            '  </head>',
            `    <script id="pulseocto-jsonld-active-service" type="application/ld+json">\n${JSON.stringify(serviceSchema, null, 2)}\n    </script>\n  </head>`
          );
        }

        const routeOutDir = path.join(distDir, route.slug);
        fs.mkdirSync(routeOutDir, { recursive: true });
        fs.writeFileSync(path.join(routeOutDir, 'index.html'), routeHtml, 'utf-8');
      }

      // Automatically generate fresh sitemap.xml with live build date and all canonical routes
      const sitemapEntries: string[] = [
        `  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${todayIso}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
    <xhtml:link rel="alternate" hreflang="ar" href="${siteUrl}/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}/" />
  </url>`,
      ];

      for (const route of STATIC_ROUTES_SEO) {
        if (route.includeInSitemap === false || route.canonicalSlug) continue;
        const loc = `${siteUrl}/${route.slug}`;
        const freq = route.changefreq || 'weekly';
        const prio = route.priority || '0.85';
        sitemapEntries.push(`  <url>
    <loc>${loc}</loc>
    <lastmod>${todayIso}</lastmod>
    <changefreq>${freq}</changefreq>
    <priority>${prio}</priority>
    <xhtml:link rel="alternate" hreflang="ar" href="${loc}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${loc}" />
  </url>`);
      }

      const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemapEntries.join('\n')}\n</urlset>\n`;
      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
      try {
        fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf-8');
      } catch {
        // Ignore if public/ is read-only in CI environments
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      pulseOctoRouteMetaPlugin(),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr:
        process.env.DISABLE_HMR === 'true'
          ? false
          : {
              clientPort: 443,
            },
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    esbuild: {
      target: 'esnext',
    },
    optimizeDeps: {
      esbuildOptions: {
        target: 'esnext',
      },
    },
    build: {
      target: 'esnext',
      cssCodeSplit: true,
      minify: 'esbuild',
      chunkSizeWarningLimit: 500,
      modulePreload: {
        resolveDependencies: (_filename, deps) => {
          return deps.filter(
            (dep) =>
              !dep.includes('vendor-three') &&
              !dep.includes('vendor-particles') &&
              !dep.includes('vendor-effects')
          );
        },
      },
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              // Keep the optional analytics SDK and its new dependencies out of the initial vendor bundle.
              if (['posthog-js', '@posthog', 'core-js', 'dompurify', 'preact', 'web-vitals-soft-navs'].some(pkg => id.replaceAll(String.fromCharCode(92), '/').includes('/node_modules/' + pkg + '/'))) {
                return 'vendor-posthog';
              }
              if (id.includes('/three/') || id.includes('three')) {
                return 'vendor-three';
              }
              if (id.includes('@tsparticles')) {
                return 'vendor-particles';
              }
              if (id.includes('motion-dom') || id.includes('motion-utils')) {
                return 'vendor-motion-dom';
              }
              if (id.includes('framer-motion') || id.includes('/motion/')) {
                return 'vendor-motion';
              }
              if (id.includes('lucide-react')) {
                return 'vendor-icons';
              }
              if (id.includes('canvas-confetti')) {
                return 'vendor-effects';
              }
              if (id.includes('react-helmet-async')) {
                return 'vendor-seo';
              }
              if (
                id.includes('/node_modules/react/') ||
                id.includes('/node_modules/react-dom/') ||
                id.includes('/node_modules/scheduler/')
              ) {
                return 'vendor-react';
              }
              return 'vendor-commons';
            }
          },
        },
      },
    },
  };
});
