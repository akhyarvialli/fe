import { ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-zinc-200 py-10 dark:border-zinc-800">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50">
            Raka Pratama
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            © 2026 Raka Pratama · Seluruh hak cipta dilindungi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <a
            href="#karya"
            className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
          >
            Karya
          </a>
          <a
            href="#keahlian"
            className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
          >
            Keahlian
          </a>
          <a
            href="#testimoni"
            className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
          >
            Testimoni
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900 cursor-pointer"
          >
            <span>Ke Atas</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
