import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { SOFTWARE_PRODUCTS } from '../data/softwareData';
import { LiquidGlassButton } from './LiquidGlassButton';
import { ScrollReveal, ScrollStagger, staggerItemVariants } from './ScrollReveal';
import { ArrowRight, Cpu, CheckCircle2, Sparkles } from 'lucide-react';

interface HomeSoftwareShowcaseProps {
  onNavigate: (page: string) => void;
  onSelectSystemForDemo?: (systemTitle: string) => void;
}

export const HomeSoftwareShowcase: React.FC<HomeSoftwareShowcaseProps> = ({
  onNavigate,
  onSelectSystemForDemo,
}) => {
  const { isAr, dir } = useLanguage();
  const pick = (v: { ar: string; en: string }) => (isAr ? v.ar : v.en);

  return (
    <section
      id="software-section"
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-24"
    >
      <ScrollReveal variant="fade-up" threshold={0.1}>
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 mb-10 border-b border-white/[0.12] gap-6">
          <div className={dir === 'rtl' ? 'text-right' : 'text-left'}>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-purple-500/15 border border-purple-400/30 text-[#d8c4ff] mb-3">
              <Cpu className="w-3.5 h-3.5" />
              <span>{isAr ? 'منتجات وأنظمة Pulse OCTO البرمجية' : 'Pulse OCTO Software & SaaS Suite'}</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold bg-gradient-to-b from-white via-[#f2effa] to-[#c9b3ff] bg-clip-text text-transparent tracking-tight">
              {isAr
                ? 'أنظمة برمجية جاهزة للتشغيل بهوية شركتك خلال أيام'
                : 'Ready-to-Deploy Enterprise Software Tailored to Your Brand'}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#d0c9e0] max-w-2xl leading-relaxed">
              {isAr
                ? 'لا نكتفي بالتسويق والهوية؛ طورنا 6 منظومات سحابية متكاملة لإدارة المبيعات، الكاشير والمخزون، العيادات، وحضور مواقع المشاريع.'
                : 'Beyond marketing and branding, we engineered 6 cloud systems for CRM, AI sales, retail POS, clinics, and field attendance.'}
            </p>
          </div>

          <LiquidGlassButton
            onClick={() => onNavigate('software')}
            variant="primary"
            size="sm"
            className="self-start md:self-auto shrink-0"
          >
            <span>{isAr ? 'استعرض جميع الأنظمة والشاشات' : 'Explore All 6 Systems'}</span>
            <ArrowRight className={`w-4 h-4 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
          </LiquidGlassButton>
        </div>
      </ScrollReveal>

      <ScrollStagger stagger={0.08} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SOFTWARE_PRODUCTS.map((sys, idx) => (
          <motion.article
            key={sys.id}
            variants={staggerItemVariants}
            className="group relative rounded-3xl bg-gradient-to-br from-white/[0.07] via-[#150c28]/70 to-[#090612]/95 border border-white/[0.14] hover:border-purple-400/50 shadow-[0_18px_45px_rgba(0,0,0,0.65)] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
          >
            <div
              className="h-1 w-full"
              style={{ background: `linear-gradient(90deg, ${sys.accent}, transparent)` }}
            />

            <div>
              {/* Screenshot Thumbnail */}
              <div
                onClick={() => onNavigate('software')}
                className="relative aspect-[16/10] overflow-hidden bg-black/50 border-b border-white/10 cursor-pointer"
              >
                <img
                  src={sys.images[0]}
                  alt={`${pick(sys.title)} — Pulse OCTO`}
                  loading="lazy"
                  decoding="async"
                  width={720}
                  height={450}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  className="absolute top-3 start-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold text-white backdrop-blur-md"
                  style={{ background: `${sys.accent}cc`, border: '1px solid rgba(255,255,255,0.25)' }}
                >
                  <Sparkles className="w-3 h-3" />
                  {String(idx + 1).padStart(2, '0')} · {pick(sys.badge)}
                </span>
              </div>

              {/* Copy & Top 3 Capabilities */}
              <div className={`p-5 sm:p-6 ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>
                <h3
                  onClick={() => onNavigate('software')}
                  className="text-lg font-extrabold text-white group-hover:text-[#e2d4ff] transition-colors leading-snug cursor-pointer"
                >
                  {pick(sys.title)}
                </h3>
                <p className="mt-2 text-[13.5px] text-[#cfc8df] leading-relaxed line-clamp-2">
                  {pick(sys.tagline)}
                </p>

                <ul className="mt-4 space-y-2">
                  {sys.capabilities.slice(0, 3).map((cap, cIdx) => (
                    <li key={cIdx} className="flex items-start gap-2 text-[13px] text-slate-200 leading-snug">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" style={{ color: sys.accent }} />
                      <span>{pick(cap)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="px-5 pb-5 pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => onNavigate('software')}
                className="text-[13px] font-bold text-[#d8c4ff] hover:text-white transition-colors inline-flex items-center gap-1.5 cursor-pointer bg-transparent border-0"
              >
                <span>{isAr ? 'التفاصيل والشاشات' : 'Details & Screens'}</span>
                <ArrowRight className={`w-3.5 h-3.5 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
              </button>

              <button
                type="button"
                onClick={() => {
                  if (onSelectSystemForDemo) {
                    onSelectSystemForDemo(pick(sys.title));
                  } else {
                    onNavigate('contact');
                  }
                }}
                className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-white/[0.08] hover:bg-[#7c3aed] border border-white/15 hover:border-purple-400/50 transition-all cursor-pointer"
              >
                {isAr ? 'اطلب ديمو حي' : 'Book Live Demo'}
              </button>
            </div>
          </motion.article>
        ))}
      </ScrollStagger>
    </section>
  );
};
