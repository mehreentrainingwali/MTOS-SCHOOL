import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ClassroomSession } from '../data/content';

interface LightboxModalProps {
  sessions: ClassroomSession[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  sessions,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && sessions[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + sessions.length) % sessions.length);
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % sessions.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, sessions.length, onClose, onChangeIndex]);

  if (!isOpen || activeIndex === null) return null;

  const session = sessions[activeIndex];

  const handlePrev = () => {
    onChangeIndex((activeIndex - 1 + sessions.length) % sessions.length);
  };

  const handleNext = () => {
    onChangeIndex((activeIndex + 1) % sessions.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={session.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061029]/85 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0B1F4B] text-white shadow-2xl"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6">
          <div className="text-xs sm:text-sm text-white/80 tabular-nums">
            Session {activeIndex + 1} of {sessions.length} · {session.dateLabel}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close session preview"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Full Image Frame */}
        <div className="relative bg-black flex items-center justify-center max-h-[65vh] overflow-hidden">
          <img
            src={session.src}
            alt={session.title}
            referrerPolicy="no-referrer"
            className="max-h-[65vh] w-full object-contain"
          />

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous classroom session"
            className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B1F4B]/80 text-white hover:bg-[#0B1F4B] transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next classroom session"
            className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B1F4B]/80 text-white hover:bg-[#0B1F4B] transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Caption */}
        <div className="px-4 py-4 sm:px-6 sm:py-5">
          <p className="text-xs font-semibold text-[#F472B6]">{session.cohortLabel}</p>
          <h3 className="mt-1 text-base sm:text-lg font-bold text-white">{session.title}</h3>
          <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-white/80">
            {session.caption}
          </p>
        </div>
      </div>
    </div>
  );
}
