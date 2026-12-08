import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { ScrollReveal, ScrollStagger, staggerItemVariants } from './ScrollReveal';
import { Quote, TrendingUp, ShieldCheck, Clock, Layers } from 'lucide-react';

export const ImpactTestimonialsSection: React.FC = () => {
  const { isAr, dir } = useLanguage();

  const metrics = [
    {
      icon: Layers,
      value: '8 + 6',
      labelAr: 'أذرع تسويقية و6 أنظمة برمجية جاهزة تحت سقف واحد',
      labelEn: '8 Growth Arms & 6 Ready SaaS Systems Under One Roof',
    },
    {
      icon: TrendingUp,
      value: '3.4x',
      labelAr: 'متوسط نمو معدلات التحويل وسرعة إغلاق الصفقات',
      labelEn: 'Average Uplift in Lead Conversion & Closing Velocity',
    },
    {
      icon: Clock,
      value: isAr ? '5 - 14 يوماً' : '5 - 14 Days',
      labelAr: 'لتخصيص وتشغيل الأنظمة البرمجية والهويات المتكاملة',
      labelEn: 'Rapid Turnaround for Brand Systems & Software Rollout',
    },
    {
      icon: ShieldCheck,
      value: '98%+',
      labelAr: 'دقة التتبع السيرفري (CAPI) واستقرار الأنظمة السحابية',
      labelEn: 'Server-Side CAPI Tracking Accuracy & Cloud Uptime',
    },
  ];

  const testimonials = [
    {
      sectorAr: 'قطاع التجارة والتوريدات الصناعية',
      sectorEn: 'Industrial Supply & B2B Trading',
      roleAr: 'مدير المبيعات والتشغيل',
      roleEn: 'Sales & Operations Director',
      quoteAr:
        '«بعد تشغيل نظام الـ CRM والكتالوج الرقمي، عرض السعر الرسمي الذي كان يستغرق ساعات أصبح يخرج للعميل على واتساب بصيغة PDF في أقل من دقيقة، مع رقابة كاملة على الزيارات والتحصيلات.»',
      quoteEn:
        '“Since launching the CRM & digital catalog, official PDF quotations that took hours are now sent via WhatsApp in under a minute, with full visibility over field visits and collections.”',
      resultAr: 'إصدار العروض أسرع بـ 85%',
      resultEn: '85% Faster Quotations',
    },
    {
      sectorAr: 'قطاع التجزئة والمتاجر الإلكترونية',
      sectorEn: 'Retail & E-Commerce Brand',
      roleAr: 'مؤسس العلامة التجارية',
      roleEn: 'Brand Founder',
      quoteAr:
        '«الفارق مع Pulse OCTO إن نفس الفريق بنى الهوية البصرية، وصمم المتجر، وربط الإعلانات ونقطة البيع بدون تشتت بين أكثر من شركة. الأرقام والربحية اليومية أصبحت واضحة أمامنا لحظة بلحظة.»',
      quoteEn:
        '“The difference with Pulse OCTO is having one unified team build our visual identity, storefront, paid campaigns, and POS without agency fragmentation.”',
      resultAr: 'توحيد الهوية والمبيعات 100%',
      resultEn: 'Unified Brand & Commerce',
    },
    {
      sectorAr: 'قطاع المقاولات وإدارة الفرق الميدانية',
      sectorEn: 'Contracting & Field Operations',
      roleAr: 'مدير الموارد البشرية والمواقع',
      roleEn: 'HR & Site Operations Manager',
      quoteAr:
        '«نظام الحضور الذكي أنهى تماماً مشكلة المواقع الوهمية وتكلفة أجهزة البصمة في المشاريع المتنقلة، وحتى في المواقع بدون شبكة يحفظ الحضور بالصورة الحية ويزامن تلقائياً.»',
      quoteEn:
        '“The smart attendance system completely eliminated fake-GPS check-ins and hardware biometric costs across remote project sites, syncing reliably even after offline shifts.”',
      resultAr: 'انضباط ميداني كامل بدون بصمة',
      resultEn: 'Zero Fake-GPS Incidents',
    },
  ];

  return (
    <section
      id="results-proof-section"
      className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <ScrollReveal variant="fade-up" threshold={0.1}>
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-xs font-bold tracking-wider uppercase text-[#d8c4ff] bg-purple-500/15 border border-purple-400/30 px-3.5 py-1 rounded-full mb-3">
            {isAr ? 'أثر حقيقي قابل للقياس' : 'Measurable Business Impact'}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            {isAr
              ? 'أرقام تشغيلية ونتائج ملموسة في أرض الواقع'
              : 'Real Operational Metrics & Client Outcomes'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#cfc8df] leading-relaxed">
            {isAr
              ? 'نصمم كل هوية، حملة إعلانية، أو نظام برمجي لخدمة هدف واحد: رفع الكفاءة ومضاعفة العائد الفعلي.'
              : 'Every brand system, paid campaign, and software platform is engineered to maximize efficiency and real ROI.'}
          </p>
        </div>
      </ScrollReveal>

      {/* 4 Impact Metrics */}
      <ScrollStagger stagger={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <motion.div
              key={idx}
              variants={staggerItemVariants}
              className="rounded-2xl bg-gradient-to-br from-white/[0.07] via-[#160d2c]/60 to-[#090612]/90 border border-white/[0.14] p-5 flex flex-col justify-between shadow-[0_14px_34px_rgba(0,0,0,0.55)]"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl sm:text-3xl font-black text-white tracking-tight" dir="ltr">
                  {m.value}
                </span>
                <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-[#d8c4ff]">
                  <Icon className="w-4.5 h-4.5" />
                </div>
              </div>
              <p className={`text-[13.5px] font-medium text-[#d8d2e8] leading-snug ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>
                {isAr ? m.labelAr : m.labelEn}
              </p>
            </motion.div>
          );
        })}
      </ScrollStagger>

      {/* 3 Verified Sector Outcomes / Testimonials */}
      <ScrollStagger stagger={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((item, idx) => (
          <motion.blockquote
            key={idx}
            variants={staggerItemVariants}
            className={`relative rounded-3xl bg-white/[0.04] border border-white/[0.13] p-6 sm:p-7 flex flex-col justify-between shadow-[0_18px_42px_rgba(0,0,0,0.6)] ${
              dir === 'rtl' ? 'text-right' : 'text-left'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <Quote className="w-6 h-6 text-purple-400/70 shrink-0" />
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
                  {isAr ? item.resultAr : item.resultEn}
                </span>
              </div>
              <p className="text-sm sm:text-[14.5px] text-slate-100 leading-relaxed">
                {isAr ? item.quoteAr : item.quoteEn}
              </p>
            </div>

            <footer className="mt-6 pt-4 border-t border-white/10">
              <div className="text-sm font-bold text-white">
                {isAr ? item.roleAr : item.roleEn}
              </div>
              <div className="text-xs font-medium text-[#c9b3ff] mt-0.5">
                {isAr ? item.sectorAr : item.sectorEn}
              </div>
            </footer>
          </motion.blockquote>
        ))}
      </ScrollStagger>
    </section>
  );
};
