import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { PaintBrush, PaintSplatter, SparkleIcon } from './StudioArt';

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState('');

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Tuliskan nama lengkap atau panggilanmu (minimal 2 huruf).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      next.email = 'Masukkan alamat email yang valid.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Tulis pesanmu sedikit lebih lengkap (minimal 10 karakter).';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setStatus('submitting');
    setSubmitError('');

    try {
      // Siap disambungkan ke Formspree: cukup isi PROFILE.formspreeEndpoint di src/data/portfolio.ts.
      // Alternatif EmailJS: panggil emailjs.send(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY) di blok ini.
      if (PROFILE.formspreeEndpoint) {
        const res = await fetch(PROFILE.formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(form),
        });
        if (!res.ok) {
          throw new Error('Pengiriman pesan belum berhasil.');
        }
      } else {
        // Simulasi jeda singkat untuk pratinjau portofolio
        await new Promise((resolve) => setTimeout(resolve, 450));
      }

      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
      setSubmitError(
        'Maaf, pesan belum terkirim saat ini. Silakan coba lagi atau hubungi lewat email.'
      );
    }
  };

  return (
    <section
      id="kontak"
      className="relative overflow-x-clip px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 scroll-mt-20"
    >
      {/* Properti tepi section (3 elemen) */}
      <PaintBrush
        handleColor="#E0218A"
        tipColor="#FFB3D1"
        className="animate-float-slow pointer-events-none absolute right-6 top-12 hidden w-8 lg:block opacity-80"
        style={{ ['--prop-rot' as string]: '20deg' }}
      />
      <PaintSplatter
        color="#BFE3F7"
        className="pointer-events-none absolute -left-8 bottom-10 hidden w-24 md:block opacity-75"
      />

      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <SparkleIcon className="h-5 w-5 shrink-0" color="#E0218A" />
            <h2 className="font-display text-3xl font-bold text-[#4A2040] sm:text-4xl">
              Kontak dan Pesan
            </h2>
          </div>
          <p className="mt-3 text-base font-medium text-[#6E4163]">
            Terbuka untuk kolaborasi desain, liputan foto, proyek makeup, atau
            sekadar menyapa dan bertukar rekomendasi lagu.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-7 lg:grid-cols-12">
          {/* Info email & media sosial */}
          <div className="studio-card-static rounded-[2rem] p-6 sm:p-8 lg:col-span-5">
            <h3 className="font-display text-xl font-bold text-[#4A2040]">
              Mari Terhubung
            </h3>
            <p className="mt-2 text-sm font-medium leading-relaxed text-[#6E4163]">
              Pilih saluran yang paling nyaman untukmu. Semua tautan akan
              terbuka di tab baru.
            </p>

            <div className="mt-6 space-y-3">
              <a
                href={`mailto:${PROFILE.email}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl bg-[#FFE4EF]/75 px-4 py-3.5 text-[#4A2040] transition-colors hover:bg-[#E0218A] hover:text-white"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-[#E0218A] group-hover:text-white" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold opacity-80">Email</p>
                    <p className="truncate text-sm font-bold">{PROFILE.email}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>

              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl bg-[#FFE4EF]/75 px-4 py-3.5 text-[#4A2040] transition-colors hover:bg-[#E0218A] hover:text-white"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-5 w-5 shrink-0 text-[#E0218A] group-hover:text-white"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
                    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                    <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
                  </svg>
                  <div className="min-w-0">
                    <p className="text-xs font-bold opacity-80">Instagram</p>
                    <p className="truncate text-sm font-bold">
                      {PROFILE.instagramHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>

              <a
                href={PROFILE.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl bg-[#FFE4EF]/75 px-4 py-3.5 text-[#4A2040] transition-colors hover:bg-[#E0218A] hover:text-white"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-5 w-5 shrink-0 text-[#E0218A] group-hover:text-white"
                    aria-hidden="true"
                  >
                    <path
                      d="M14 4v11.5a3.5 3.5 0 1 1-2.5-3.35V9.1a6.5 6.5 0 1 0 5.5 6.4V9.7a6.6 6.6 0 0 0 3.5 1V7.7a3.8 3.8 0 0 1-3.5-3.7H14Z"
                      fill="currentColor"
                    />
                  </svg>
                  <div className="min-w-0">
                    <p className="text-xs font-bold opacity-80">TikTok</p>
                    <p className="truncate text-sm font-bold">
                      {PROFILE.tiktokHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Form pesan */}
          <div className="studio-card-static rounded-[2rem] p-6 sm:p-8 lg:col-span-7">
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <CheckCircle2 className="h-14 w-14 text-[#E0218A]" />
                <h3 className="font-display mt-4 text-2xl font-bold text-[#4A2040]">
                  Pesanmu Sudah Diterima!
                </h3>
                <p className="mt-2 max-w-md text-sm font-medium leading-relaxed text-[#6E4163]">
                  Terima kasih sudah mampir dan menulis pesan manis untuk
                  Everlyn. Aku akan membalasnya lewat email secepat mungkin.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#FFE4EF] px-6 py-2.5 text-sm font-bold text-[#4A2040] transition-colors hover:bg-[#E0218A] hover:text-white"
                >
                  Kirim Pesan Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-display text-sm font-semibold text-[#4A2040]"
                  >
                    Nama
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    placeholder="Contoh: Nadia Putri"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                    className="mt-1.5 w-full rounded-2xl border border-[#FFB3D1] bg-[#FFF8FB] px-4 py-3 text-sm font-medium text-[#4A2040] placeholder:text-[#6E4163]/55 transition-colors focus:border-[#E0218A] focus:bg-white focus:outline-none"
                  />
                  {errors.name && (
                    <p
                      id="err-name"
                      role="alert"
                      className="mt-1.5 text-xs font-semibold text-[#C41877]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-display text-sm font-semibold text-[#4A2040]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder="contoh@email.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                    className="mt-1.5 w-full rounded-2xl border border-[#FFB3D1] bg-[#FFF8FB] px-4 py-3 text-sm font-medium text-[#4A2040] placeholder:text-[#6E4163]/55 transition-colors focus:border-[#E0218A] focus:bg-white focus:outline-none"
                  />
                  {errors.email && (
                    <p
                      id="err-email"
                      role="alert"
                      className="mt-1.5 text-xs font-semibold text-[#C41877]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-display text-sm font-semibold text-[#4A2040]"
                  >
                    Pesan
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="Ceritakan ide kolaborasi atau sapa Everlyn di sini..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'err-message' : undefined}
                    className="mt-1.5 w-full resize-none rounded-2xl border border-[#FFB3D1] bg-[#FFF8FB] px-4 py-3 text-sm font-medium text-[#4A2040] placeholder:text-[#6E4163]/55 transition-colors focus:border-[#E0218A] focus:bg-white focus:outline-none"
                  />
                  {errors.message && (
                    <p
                      id="err-message"
                      role="alert"
                      className="mt-1.5 text-xs font-semibold text-[#C41877]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {status === 'error' && submitError && (
                  <p
                    role="alert"
                    className="rounded-2xl bg-[#FFE4EF] px-4 py-3 text-xs font-semibold text-[#C41877]"
                  >
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#E0218A] px-7 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(224,33,138,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C41877] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  {status === 'submitting' ? 'Mengirim...' : 'Kirim Pesan'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
