import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_IMAGE, HERO_METRICS } from '../data/portfolioData';
import { PortfolioImage } from './PortfolioImage';

const MARQUEE_ITEMS = [
  'Karya Terpilih',
  'Sistem Desain',
  'Antarmuka Interaktif',
  'Rekayasa Frontend',
  'Pengalaman Web Cepat',
  'Karya Terpilih',
  'Sistem Desain',
  'Antarmuka Interaktif',
  'Rekayasa Frontend',
  'Pengalaman Web Cepat',
];

export function HeroSection() {
  return (
    <section id="beranda" className="relative overflow-hidden pt-10 pb-6 sm:pt-14 lg:pt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Anchor */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6 lg:py-4"
          >
            <div>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Desainer Produk &amp; Creative Frontend
                <span className="mx-2 text-zinc-400 dark:text-zinc-600" aria-hidden="true">
                  ·
                </span>
                Jakarta, Indonesia
              </p>

              <h1 className="mt-5 font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
                Merancang produk digital yang cepat, jernih, dan berkesan.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
                Saya membantu tim produk dan studio kreatif mengubah ide kompleks menjadi antarmuka web modern—memadukan ketelitian sistem desain dengan animasi yang halus dan terukur.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#karya"
                  className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition-transform duration-150 hover:-translate-y-0.5 hover:bg-zinc-800 active:translate-y-0 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950"
                >
                  <span>Jelajahi Karya Terpilih</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#keahlian"
                  className="inline-flex items-center gap-1.5 rounded-lg px-4 py-3 text-sm font-semibold text-zinc-700 transition-colors duration-150 hover:bg-zinc-200/60 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <span>Lihat Alur Kerja</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-10 border-t border-zinc-200 pt-5 dark:border-zinc-800">
              <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                Terbuka untuk kolaborasi proyek kuartal I–II 2026
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                Fokus pada React, TypeScript, dan Sistem Desain
              </p>
            </div>
          </motion.div>

          {/* Right Media Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="group relative h-full min-h-[320px] sm:min-h-[400px] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
              <PortfolioImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                title="Studio Raka Pratama"
                priority
                className="h-full w-full"
                imgClassName="lg:h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column KPI Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-2 gap-6 border-y border-zinc-200 py-7 dark:border-zinc-800 lg:grid-cols-4 lg:gap-8"
        >
          {HERO_METRICS.map((metric) => (
            <div key={metric.value} className="space-y-1.5">
              <p className="font-mono text-2xl font-medium tracking-tight text-zinc-950 dark:text-zinc-50 tabular-nums sm:text-3xl">
                {metric.value}
              </p>
              <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-sm">
                {metric.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Subtle Animated Marquee Ribbon Divider */}
      <div
        aria-hidden="true"
        className="mt-10 overflow-hidden border-b border-zinc-200/80 py-3.5 dark:border-zinc-800/80"
      >
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap text-xs font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
          {MARQUEE_ITEMS.map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="text-zinc-300 dark:text-zinc-700">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
