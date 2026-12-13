import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/portfolioData';
import { PortfolioImage } from './PortfolioImage';

interface ProjectsSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'Semua',
  'Aplikasi Web',
  'Sistem Desain',
  'E-Commerce',
  'Mobile',
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Semua');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'Semua') {
      return PORTFOLIO_PROJECTS;
    }
    return PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="karya" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Filter Tabs */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Karya Terpilih
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl text-balance">
              Studi kasus dengan dampak produk yang terukur.
            </h2>
          </div>

          {/* Segmented Category Filter */}
          <div
            role="tablist"
            aria-label="Filter kategori proyek"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-100/80 p-1 dark:border-zinc-800 dark:bg-zinc-900/80 self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive
                      ? 'text-zinc-950 dark:text-zinc-50'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeFilterTab"
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 rounded-lg bg-white shadow-sm dark:bg-zinc-800"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isLeadFeatured =
                activeCategory === 'Semua' && index === 0;
              const isWideRow =
                activeCategory === 'Semua' && index === 3;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors duration-200 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700 ${
                    isLeadFeatured
                      ? 'md:col-span-2 lg:col-span-2 lg:row-span-2'
                      : isWideRow
                        ? 'md:col-span-2 lg:col-span-2'
                        : 'col-span-1'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="flex h-full w-full flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600"
                  >
                    <div
                      className={`w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 ${
                        isLeadFeatured
                          ? 'aspect-[16/10] lg:aspect-[16/11]'
                          : isWideRow
                            ? 'aspect-[16/9]'
                            : 'aspect-[4/3]'
                      }`}
                    >
                      <PortfolioImage
                        src={project.image}
                        alt={project.imageAlt}
                        title={project.title}
                        className="h-full w-full"
                        imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        {/* Unboxed Metadata */}
                        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{project.year}</span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{project.client}</span>
                        </div>

                        <div className="mt-2.5 flex items-start justify-between gap-4">
                          <h3
                            className={`font-display font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 ${
                              isLeadFeatured ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
                            }`}
                          >
                            {project.title}
                          </h3>
                          <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600 dark:text-zinc-400 dark:group-hover:text-blue-400">
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </div>

                        <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {project.subtitle}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
                        <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                          {project.metrics[0]?.label}:{' '}
                          <span className="font-mono font-semibold text-blue-600 dark:text-blue-400 tabular-nums">
                            {project.metrics[0]?.value}
                          </span>
                        </span>
                        <span className="text-xs font-medium text-zinc-500 group-hover:text-zinc-950 dark:text-zinc-400 dark:group-hover:text-zinc-100 transition-colors">
                          Baca studi kasus
                        </span>
                      </div>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
