import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageHeader } from '../components/PageHeader';
import { ScrollReveal } from '../components/ScrollReveal';
import { LiquidGlassButton } from '../components/LiquidGlassButton';
import { useLanguage } from '../context/LanguageContext';
import { SOFTWARE_PRODUCTS } from '../data/softwareData';
import { ArrowRight, CheckCircle2, Sparkles, X, ZoomIn } from 'lucide-react';

interface SoftwarePageProps {
  onNavigate: (page: string) => void;
  onOpenConsultation: () => void;
}

export const SoftwarePage: React.FC<SoftwarePageProps> = ({ onNavigate, onOpenConsultation }) => {
  const { isAr, dir } = useLanguage();
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);
  const pick = (v: { ar: string; en: string }) => (isAr ? v.ar : v.en);

  return (
    <div className="relative min-h-screen">
      <PageHeader
        badge={isAr ? 'برامجنا وأنظمتنا' : 'Our Software & Systems'}
        title={isAr ? 'أنظمة برمجية' : 'Software Systems'}
        highlightedTitle={isAr ? 'نبنيها لنمو أعمالك' : 'Built For Your Growth'}
        sectionType="portfolio"
        description={
          isAr
            ? 'ست منظومات جاهزة للتشغيل والتخصيص بهوية شركتك: CRM، المبيعات، الكاشير، الحضور، العيادات، والمنصات التفاعلية.'
            : 'Six ready-to-run systems customised to your brand: CRM, sales, POS, attendance, clinics and interactive platforms.'
        }
        onGoHome={() => onNavigate('home')}
        ctaText={isAr ? 'احجز عرضاً تجريبياً' : 'Book a Live Demo'}
        onCtaClick={onOpenConsultation}
        secondaryCtaText={isAr ? 'معرض الأعمال' : 'View Portfolio'}
        onSecondaryCtaClick={() => onNavigate('portfolio')}
        customStats={[
          { label: isAr ? 'أنظمة' : 'Systems', value: '6' },
          { label: isAr ? 'وحدة وظيفية' : 'Modules', value: '36+' },
          { label: isAr ? 'تشغيل' : 'Delivery', value: isAr ? 'أيام' : 'Days' },
        ]}
      />

      {/* Quick jump chips */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-4 pb-2">
        <div className="flex flex-wrap gap-2 justify-center">
          {SOFTWARE_PRODUCTS.map((p) => (
            <a
              key={p.id}
              href={`#software-${p.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(`software-${p.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-white/90 border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] transition-colors"
              style={{ boxShadow: `inset 0 0 0 1px ${p.accent}33` }}
            >
              {pick(p.badge)}
            </a>
          ))}
        </div>
      </section>

      {/* Product sections */}
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-10 space-y-14">
        {SOFTWARE_PRODUCTS.map((p, idx) => (
          <ScrollReveal key={p.id} variant="fade-up" threshold={0.1}>
            <article
              id={`software-${p.id}`}
              className="relative rounded-[32px] overflow-hidden border border-white/10 bg-[#09080f]/90 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.7)] scroll-mt-28"
              style={{ background: `radial-gradient(ellipse at ${idx % 2 ? '0% 0%' : '100% 0%'}, ${p.accent}22, transparent 55%), #09080f` }}
            >
              <div className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${p.accent}, transparent)` }} />
              <div className="p-6 sm:p-9 lg:p-11">
                <div className={`flex flex-col gap-3 ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>
                  <span
                    className="self-start inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide text-white"
                    style={{ background: `${p.accent}33`, border: `1px solid ${p.accent}66` }}
                  >
                    <Sparkles className="w-3.5 h-3.5" /> {String(idx + 1).padStart(2, '0')} · {pick(p.badge)}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">{pick(p.title)}</h2>
                  <p className="text-sm sm:text-base text-slate-300 max-w-3xl">{pick(p.tagline)}</p>
                </div>

                {/* Screenshots */}
                <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {p.images.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setLightbox({ src, alt: `${pick(p.title)} — ${i + 1}` })}
                      className="group relative rounded-2xl overflow-hidden border border-white/10 bg-black/40 text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                      aria-label={isAr ? 'تكبير لقطة الشاشة' : 'Enlarge screenshot'}
                    >
                      <img
                        src={src}
                        alt={`${pick(p.title)} — ${isAr ? 'لقطة شاشة' : 'screenshot'} ${i + 1}`}
                        loading="lazy"
                        decoding="async"
                        width={1440}
                        height={900}
                        className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-3 end-3 p-2 rounded-full bg-black/60 border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn className="w-4 h-4" />
                      </span>
                    </button>
                  ))}
                </div>

                <div className={`mt-8 grid grid-cols-1 lg:grid-cols-5 gap-8 ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>
                  <div className="lg:col-span-3 space-y-5">
                    <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">{pick(p.overview)}</p>
                    <h3 className="text-base font-bold text-white">{isAr ? 'الإمكانيات والوظائف' : 'Capabilities'}</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {p.capabilities.map((c, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-[13px] text-slate-200 leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: p.accent }} />
                          <span>{pick(c)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="lg:col-span-2 space-y-5">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                      <h3 className="text-base font-bold text-white mb-3">{isAr ? 'الفائدة لعملك' : 'Business Value'}</h3>
                      <ul className="space-y-2">
                        {p.benefits.map((b, i) => (
                          <li key={i} className="text-[13px] text-slate-200 flex gap-2">
                            <span style={{ color: p.accent }}>◆</span>
                            <span>{pick(b)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                      <h3 className="text-sm font-bold text-white mb-1">{isAr ? 'مناسب لـ' : 'Ideal for'}</h3>
                      <p className="text-[13px] text-slate-300">{pick(p.sectors)}</p>
                      <div className="flex flex-wrap gap-2 mt-3" dir="ltr">
                        {p.tech.map((t) => (
                          <span key={t} className="px-2.5 py-1 rounded-md text-[11px] font-semibold text-white/90 bg-white/[0.07] border border-white/10">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <LiquidGlassButton onClick={onOpenConsultation} variant="primary" size="md">
                      <span>{isAr ? 'اطلب عرضاً حياً' : 'Request a Live Demo'}</span>
                      <ArrowRight className={`w-4 h-4 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
                    </LiquidGlassButton>
                  </div>
                </div>
              </div>
            </article>
          </ScrollReveal>
        ))}

        <p className="text-center text-[11px] text-slate-500">
          {isAr
            ? 'لقطات الشاشة عروض توضيحية ببيانات تجريبية؛ يتم تخصيص كل نظام بهوية وبيانات شركتك.'
            : 'Screenshots are demo views with sample data; each system is customised with your brand and data.'}
        </p>
      </div>

      {/* Bottom CTA */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="p-8 rounded-3xl bg-[#09080f] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
          <div className={dir === 'rtl' ? 'text-right' : 'text-left'}>
            <h3 className="text-xl font-bold text-white">
              {isAr ? 'تحتاج نظاماً مخصصاً لنشاطك؟' : 'Need a system tailored to your business?'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {isAr ? 'نبنيه أو نخصص أحد أنظمتنا بهويتك ونشغّله ونُدرّب فريقك.' : 'We build it or customise one of ours with your brand, launch it and train your team.'}
            </p>
          </div>
          <LiquidGlassButton onClick={() => onNavigate('contact')} variant="primary" size="md">
            <span>{isAr ? 'تواصل معنا' : 'Contact Us'}</span>
            <ArrowRight className={`w-4 h-4 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
          </LiquidGlassButton>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              aria-label={isAr ? 'إغلاق' : 'Close'}
              className="absolute top-5 end-5 p-2.5 rounded-full bg-white/10 border border-white/20 text-white"
              onClick={() => setLightbox(null)}
            >
              <X className="w-5 h-5" />
            </button>
            <img src={lightbox.src} alt={lightbox.alt} className="max-h-[90vh] max-w-[95vw] rounded-2xl border border-white/15 shadow-2xl" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
