import { Maximize2 } from 'lucide-react';
import { CLASSROOM_SESSIONS, ClassroomSession } from '../data/content';

interface ClassroomsGalleryProps {
  onSelectSession: (index: number) => void;
}

export function ClassroomsGallery({ onSelectSession }: ClassroomsGalleryProps) {
  return (
    <section id="classrooms" className="py-14 sm:py-20 bg-white border-b border-[#E6E2DA]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#D81B60]">
            Live Classroom Snapshots
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-[#0B1F4B] sm:text-3xl">
            Inside Our Online Cohorts
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4B5B7C]">
            Real Zoom sessions led by Mehreen Trainingwali—where students ask questions, present
            creative work, and learn together live. Tap any session to view full screen.
          </p>
        </div>

        {/* Balanced 2x2 Responsive Grid on Tablet & Laptop, Single Stack on Mobile */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
          {CLASSROOM_SESSIONS.map((session, idx) => (
            <div key={session.id} className="flex">
              <SessionCard
                session={session}
                onClick={() => onSelectSession(idx)}
                className="w-full"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface SessionCardProps {
  session: ClassroomSession;
  onClick: () => void;
  className?: string;
}

function SessionCard({ session, onClick, className = '' }: SessionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-[#E6E2DA] bg-[#FAF9F6] text-left transition-colors hover:border-[#0B1F4B]/40 ${className}`}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1F4B]/5">
        <img
          src={session.src}
          alt={session.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <div
          aria-hidden="true"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1F4B]/80 text-white opacity-90 transition-opacity group-hover:opacity-100"
        >
          <Maximize2 className="h-4 w-4" />
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#5A6A8A]">
          <span className="font-semibold text-[#D81B60]">{session.cohortLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{session.dateLabel}</span>
        </div>
        <h3 className="mt-1.5 text-base sm:text-lg font-bold tracking-tight text-[#0B1F4B]">
          {session.title}
        </h3>
        <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#4B5B7C]">
          {session.caption}
        </p>
      </div>
    </button>
  );
}
