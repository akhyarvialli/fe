import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CAPABILITIES } from '../data/portfolioData';

export function CapabilitiesSection() {
  const [openIndex, setOpenIndex] = useState<string>('01');

  return (
    <section
      id="keahlian"
      className="border-t border-zinc-200/80 py-16 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                Keahlian &amp; Alur Kerja
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl text-balance">
                Dari pemetaan strategi hingga kode produksi yang rapi.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                Setiap proyek dikerjakan dengan transparansi penuh: dokumentasi komponen yang jelas, target performa yang terukur, dan serah terima yang mulus bagi tim internal Anda.
              </p>

              <div className="mt-8 border-t border-zinc-200 pt-6 dark:border-zinc-800">
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Ketersediaan Kolaborasi
                </p>
                <p className="mt-1.5 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  Menerima proyek konsultasi sistem desain, redesign produk SaaS, dan landing page interaktif.
                </p>
              </div>
            </div>
          </div>

          {/* Right Expandable Numbered Capabilities */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
              {CAPABILITIES.map((item) => {
                const isOpen = openIndex === item.index;
                return (
                  <div key={item.index} className="py-6">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenIndex(isOpen ? '' : item.index)
                      }
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg p-1 -m-1"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span className="font-mono text-sm font-medium text-blue-600 dark:text-blue-400 tabular-nums shrink-0">
                          {item.index}.
                        </span>
                        <div>
                          <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50 sm:text-xl">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                            {item.shortDesc}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-transform duration-200 dark:border-zinc-800 dark:text-zinc-400 ${
                          isOpen ? 'rotate-180 bg-zinc-100 dark:bg-zinc-900' : ''
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          className="mt-5 pl-9 sm:pl-12"
                        >
                          <div className="rounded-xl bg-zinc-100/70 p-5 dark:bg-zinc-900/70">
                            <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                              Hasil Serah Terima
                            </p>
                            <ul className="mt-2.5 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                              {item.deliverables.map((deliv) => (
                                <li key={deliv} className="flex items-start gap-2.5">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500"
                                  />
                                  <span>{deliv}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-zinc-200/80 pt-3.5 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                              <span>
                                Estimasi:{' '}
                                <strong className="font-medium text-zinc-800 dark:text-zinc-200">
                                  {item.duration}
                                </strong>
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono">
                                {item.tools.join(' · ')}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
