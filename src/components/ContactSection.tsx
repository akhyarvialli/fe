import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Send } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface ContactSectionProps {
  prefilledSubject?: string;
}

const SERVICE_OPTIONS = [
  'Landing Page Interaktif',
  'Desain Produk & UI/UX',
  'Sistem Desain',
  'Pengembangan Frontend',
];

const CONTACT_EMAIL = 'halo@rakapratama.id';

export function ContactSection({ prefilledSubject }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      setMessage(
        `Halo Raka, saya tertarik mendiskusikan proyek dengan pendekatan serupa seperti studi kasus "${prefilledSubject}".`
      );
      setSubmitted(false);
    }
  }, [prefilledSubject]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Mohon isi nama lengkap Anda terlebih dahulu.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Mohon masukkan alamat email yang valid.');
      return;
    }

    if (message.trim().length < 10) {
      setError('Mohon ceritakan ringkas kebutuhan proyek Anda (minimal 10 karakter).');
      return;
    }

    setSubmitted(true);
  };

  return (
    <section
      id="kontak"
      className="border-t border-zinc-200/80 py-16 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Mulai Kolaborasi
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl text-balance">
              Punya rencana produk atau pembaruan situs web?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              Ceritakan tujuan, lini masa, atau tantangan antarmuka yang sedang tim Anda hadapi. Saya biasanya membalas dalam 1 hari kerja dengan usulan langkah awal.
            </p>

            <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Email Langsung
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-mono text-sm font-medium text-zinc-950 hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400 transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Salin Email</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
                Berbasis di Jakarta (WIB / UTC+7) · Tersedia untuk klien lokal &amp; remote global
              </p>
            </div>
          </div>

          {/* Right Column Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="py-8 text-center sm:py-12"
                  >
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                      <Check className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                      Pesan Anda siap ditindaklanjuti
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      Terima kasih, <strong className="font-semibold text-zinc-900 dark:text-zinc-100">{name}</strong>. Ringkasan kebutuhan <strong className="font-semibold text-zinc-900 dark:text-zinc-100">{service}</strong> telah tercatat untuk ditinjau bersama kontak <span className="font-mono">{email}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="mt-7 inline-flex items-center justify-center rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800 cursor-pointer"
                    >
                      Kirim Pesan Lain
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-zinc-800 dark:text-zinc-200"
                        >
                          Nama Lengkap
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Contoh: Nadia Kusuma"
                          className="mt-2 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition-colors focus:border-blue-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-blue-500 dark:focus:bg-zinc-900"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-zinc-800 dark:text-zinc-200"
                        >
                          Alamat Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="nama@perusahaan.com"
                          className="mt-2 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition-colors focus:border-blue-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-blue-500 dark:focus:bg-zinc-900"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                        Fokus Layanan
                      </span>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {SERVICE_OPTIONS.map((option) => {
                          const isSelected = service === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setService(option)}
                              className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                isSelected
                                  ? 'border-blue-600 bg-blue-600 text-white dark:border-blue-500 dark:bg-blue-500 dark:text-zinc-950'
                                  : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800'
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-zinc-800 dark:text-zinc-200"
                      >
                        Ringkasan Proyek &amp; Target Waktu
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Ceritakan konteks produk, target peluncuran, atau tautan yang ingin ditinjau..."
                        className="mt-2 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition-colors focus:border-blue-600 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-blue-500 dark:focus:bg-zinc-900"
                      />
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-300"
                      >
                        {error}
                      </p>
                    )}

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        Tanpa komitmen awal · Respon dalam 1×24 jam kerja
                      </p>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:text-zinc-950 dark:hover:bg-blue-400 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-900"
                      >
                        <span>Kirim Ringkasan Proyek</span>
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
