import { useState } from 'react';
import { Check, MessageCircle } from 'lucide-react';
import {
  CURRICULUM_TRACKS,
  CurriculumTabId,
  LINKS,
} from '../data/content';

export function CurriculumSection() {
  const [activeTab, setActiveTab] = useState<CurriculumTabId>('ai');

  const currentTrack =
    CURRICULUM_TRACKS.find((track) => track.id === activeTab) ?? CURRICULUM_TRACKS[0];

  return (
    <section
      id="curriculum"
      className="py-14 sm:py-20 bg-[#FAF9F6] border-b border-[#E6E2DA]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#D81B60]">
            Curriculum &amp; Skill Pathways
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-[#0B1F4B] sm:text-3xl">
            What Young Learners Build at MTOS
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4B5B7C]">
            Select a learning track below to review the modules, tools, and practical outcomes
            students achieve across our cohorts.
          </p>
        </div>

        {/* Interactive Segmented Tab Bar (Scrollable smoothly on narrow mobile screens) */}
        <div
          role="tablist"
          aria-label="MTOS Curriculum Tracks"
          className="mt-8 flex items-center gap-1.5 overflow-x-auto rounded-xl border border-[#E6E2DA] bg-[#EFECE4] p-1.5"
        >
          {CURRICULUM_TRACKS.map((track) => {
            const isActive = track.id === activeTab;
            return (
              <button
                key={track.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(track.id)}
                className={`flex-1 min-w-fit rounded-lg px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 min-h-[44px] ${
                  isActive
                    ? 'bg-white text-[#0B1F4B] shadow-sm'
                    : 'text-[#4B5B7C] hover:text-[#0B1F4B]'
                }`}
              >
                {track.label}
              </button>
            );
          })}
        </div>

        {/* Active Curriculum Panel */}
        <div
          role="tabpanel"
          className="mt-6 rounded-2xl border border-[#E6E2DA] bg-white p-5 sm:p-8"
        >
          <div className="flex flex-col gap-4 border-b border-[#EEEAE1] pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium text-[#D81B60]">
                {currentTrack.ageRange}
              </p>
              <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-semibold text-[#0B1F4B]">
                {currentTrack.headline}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#4B5B7C]">
                {currentTrack.summary}
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={LINKS.whatsappEnroll}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B1F4B] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#132E6B] transition-colors whitespace-nowrap min-h-[44px]"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                <span>Ask About This Track</span>
              </a>
            </div>
          </div>

          {/* 4 Modules Grid */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {currentTrack.modules.map((mod) => (
              <div
                key={mod.title}
                className="rounded-xl border border-[#EEEAE1] bg-[#FAF9F6] p-4 sm:p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D81B60]/10 text-[#D81B60]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-[#0B1F4B]">
                      {mod.title}
                    </h4>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#4B5B7C]">
                      {mod.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Unboxed Tools Metadata Line */}
          <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-[#EEEAE1] pt-4 text-xs sm:text-sm text-[#5A6A8A]">
            <span className="font-semibold text-[#0B1F4B]">Platforms &amp; Focus:</span>
            {currentTrack.tools.map((tool, index) => (
              <span key={tool} className="inline-flex items-center gap-2">
                {index > 0 && <span aria-hidden="true">·</span>}
                <span>{tool}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
