import { useRef, useState } from 'react';
import { ArrowDownRight, ImagePlus, Trash2, Upload, User } from 'lucide-react';
import { BilingualContent } from '../content';

interface HeroSectionProps {
  t: BilingualContent;
  photoDataUrl: string | null;
  onUpdatePhoto: (dataUrl: string | null) => void;
}

const MAX_IMAGE_BYTES = 3 * 1024 * 1024;

export function HeroSection({ t, photoDataUrl, onUpdatePhoto }: HeroSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/') || file.size > MAX_IMAGE_BYTES) {
      setError(t.hero.photoError);
      event.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setError(null);
        onUpdatePhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#07162A] via-[#0E2F66] to-[#1D4ED8] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(56,189,248,0.22),transparent_48%),radial-gradient(circle_at_15%_85%,rgba(245,158,11,0.14),transparent_42%)]"
      />
      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-12 pb-10 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Typographic hierarchy & primary action */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#FCD34D] tracking-wide mb-4">
              {t.hero.kicker}
            </p>

            <h1 className="font-display font-bold tracking-tight text-white text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[1.06]">
              {t.hero.name}
            </h1>
            <p className="mt-2 font-display text-[clamp(1.25rem,2.4vw,1.75rem)] font-semibold text-[#BFDBFE] tracking-tight">
              {t.hero.subtitle}
            </p>

            <p className="mt-6 max-w-[54ch] text-base sm:text-[17px] leading-[1.7] text-white/85">
              {t.hero.tagline}
            </p>

            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-5">
              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center rounded-md bg-[#F59E0B] px-7 text-sm font-bold text-[#07162A] hover:bg-[#FBBF24] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCD34D]"
              >
                {t.hero.ctaPrimary}
              </a>

              <a
                href="#work"
                className="inline-flex h-12 items-center gap-1.5 text-sm font-semibold text-white hover:text-[#FCD34D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>{t.hero.ctaSecondary}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Luminous translucent Photo Frame */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[340px] sm:min-h-[400px] lg:min-h-[440px] overflow-hidden rounded-xl bg-[#07162A]/75 navy-grid-pattern border border-white/25 shadow-2xl flex flex-col items-center justify-center p-6">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
                aria-label={t.hero.uploadPhoto}
              />

              {photoDataUrl ? (
                <>
                  <img
                    src={photoDataUrl}
                    alt={t.hero.photoAlt}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07162A]/90 via-[#07162A]/45 to-transparent p-4 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex h-10 items-center gap-1.5 rounded-md bg-white px-3.5 text-xs font-semibold text-[#0B1F3A] hover:bg-[#EFF6FF] transition-colors cursor-pointer"
                    >
                      <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.hero.changePhoto}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdatePhoto(null)}
                      aria-label={t.hero.removePhoto}
                      className="inline-flex h-10 items-center gap-1.5 rounded-md bg-[#0B1F3A]/85 border border-white/25 px-3 text-xs font-semibold text-white hover:bg-[#0B1F3A] transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.hero.removePhoto}</span>
                    </button>
                  </div>
                </>
              ) : (
                <div className="w-full h-full min-h-[292px] rounded-lg border border-dashed border-[#93C5FD]/50 flex flex-col items-center justify-center text-center px-6 py-10">
                  <div className="h-20 w-20 rounded-full border border-[#93C5FD]/40 bg-[#1D4ED8]/35 flex items-center justify-center text-white mb-5">
                    <User className="h-9 w-9 stroke-[1.5]" aria-hidden="true" />
                  </div>
                  <p className="font-display text-lg font-semibold text-white tracking-wide">
                    {t.hero.photoEmptyTitle}
                  </p>
                  <p className="mt-1.5 text-sm text-[#DBEAFE] max-w-[26ch]">
                    {t.hero.photoEmptyHint}
                  </p>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-6 inline-flex h-11 items-center gap-2 rounded-md bg-white px-5 text-sm font-semibold text-[#0B1F3A] hover:bg-[#EFF6FF] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <ImagePlus className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                    <span>{t.hero.uploadPhoto}</span>
                  </button>
                </div>
              )}
            </div>

            {error && (
              <p role="alert" className="mt-2.5 text-xs font-medium text-[#FDE68A]">
                {error}
              </p>
            )}
          </div>
        </div>

        {/* Full-width quiet unboxed skills index strip below the split */}
        <div className="mt-12 lg:mt-16 pt-6 border-t border-white/20 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-[#DBEAFE]">
          <span>Computer</span>
          <span aria-hidden="true" className="text-[#FCD34D]">·</span>
          <span>Editing</span>
          <span aria-hidden="true" className="text-[#FCD34D]">·</span>
          <span>Website Development</span>
          <span aria-hidden="true" className="text-[#FCD34D]">·</span>
          <span>Business</span>
        </div>
      </div>
    </section>
  );
}
