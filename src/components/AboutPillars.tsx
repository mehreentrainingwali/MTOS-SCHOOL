import { ArrowUpRight, Linkedin, Youtube } from 'lucide-react';
import { CORE_PILLARS, LINKS } from '../data/content';

export function AboutPillars() {
  return (
    <section id="about" className="py-14 sm:py-20 bg-white border-b border-[#E6E2DA]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Founder & Mission Overview */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#D81B60]">
              About Mehreen Trainingwali
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-[#0B1F4B] sm:text-3xl">
              Inspiring Minds. Building Future-Ready Learners.
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#3D4C6E]">
              As an AI educator, digital creator, and founder of{' '}
              <strong className="font-semibold text-[#0B1F4B]">
                MTOS (Mehreen Trainingwali Online School)
              </strong>
              , my focus is helping children and teenagers move from passive screen scrolling to
              purposeful creation.
            </p>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#3D4C6E]">
              In guided live cohorts, students don’t just memorize software buttons—they learn how
              to think critically, craft original projects, speak confidently on camera, and build
              habits that serve them in school and beyond.
            </p>

            <blockquote className="mt-6 border-t border-b border-[#E6E2DA] py-5">
              <p className="font-serif text-base sm:text-lg italic leading-relaxed text-[#0B1F4B]">
                “Children shouldn’t just use technology. They should learn how to create with it.”
              </p>
              <footer className="mt-2 text-xs sm:text-sm font-medium text-[#5A6A8A]">
                Mehreen Trainingwali · Founder &amp; Lead Educator, MTOS
              </footer>
            </blockquote>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D4CFC4] bg-[#FAF9F6] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0B1F4B] hover:border-[#0B1F4B] transition-colors min-h-[44px]"
              >
                <Linkedin className="h-4 w-4 text-[#0B1F4B]" aria-hidden="true" />
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              </a>

              <a
                href={LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D4CFC4] bg-[#FAF9F6] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0B1F4B] hover:border-[#D81B60] hover:text-[#D81B60] transition-colors min-h-[44px]"
              >
                <Youtube className="h-4 w-4 text-[#D81B60]" aria-hidden="true" />
                <span>Watch on YouTube</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: 4 Core Pillars of MTOS */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              {CORE_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] p-5 sm:p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-sm font-bold text-[#D49B1A] tabular-nums">
                      {pillar.number}
                    </span>
                    <h3 className="mt-2 text-lg font-bold tracking-tight text-[#0B1F4B]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5B7C]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
