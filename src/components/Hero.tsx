import { ArrowUpRight, MessageCircle, Youtube, Linkedin } from 'lucide-react';
import { ASSETS, KEY_FACTS, LINKS } from '../data/content';

export function Hero() {
  return (
    <section
      id="top"
      className="border-b border-[#E6E2DA] bg-[#FAF9F6] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Split Hero: Editorial Copy (Left) + Official MTOS Logo Crest (Right) */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#D81B60]">
              AI Educator · Digital Creator · Founder of MTOS
            </p>

            <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#0B1F4B] sm:text-4xl lg:text-[3.25rem] lg:leading-[1.12]">
              Turning Screen Time Into{' '}
              <span className="italic text-[#D81B60]">Skill Time</span> for Young Minds.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#3D4C6E] sm:text-lg">
              Welcome to <strong className="font-semibold text-[#0B1F4B]">MTOS Kids School</strong>{' '}
              (Mehreen Trainingwali Online School). Through live interactive cohorts for ages 8–17,
              students learn practical AI literacy, creative media design, website building, and
              confident public speaking.
            </p>

            {/* Primary CTA + Verified Secondary Links */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={LINKS.whatsappEnroll}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D81B60] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#B81450] transition-colors whitespace-nowrap min-h-[44px]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Enroll via WhatsApp · {LINKS.whatsappNumber}</span>
              </a>

              <a
                href="#curriculum"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D4CFC4] bg-white px-5 py-3 text-sm font-semibold text-[#0B1F4B] hover:border-[#0B1F4B] hover:bg-[#F5F2EB] transition-colors whitespace-nowrap min-h-[44px]"
              >
                <span>Explore Curriculum</span>
              </a>
            </div>

            {/* Direct Channel Strip: YouTube, LinkedIn, Official Site */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E6E2DA] pt-5 text-sm text-[#4B5B7C]">
              <a
                href={LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium hover:text-[#D81B60] transition-colors py-1"
              >
                <Youtube className="h-4 w-4 text-[#D81B60]" aria-hidden="true" />
                <span>YouTube ({LINKS.youtubeHandle})</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              </a>

              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium hover:text-[#0B1F4B] transition-colors py-1"
              >
                <Linkedin className="h-4 w-4 text-[#0B1F4B]" aria-hidden="true" />
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              </a>

              <a
                href={LINKS.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium hover:text-[#0B1F4B] transition-colors py-1"
              >
                <span>www.mtos.pk</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Official MTOS Kids School Logo Showcase */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E6E2DA] bg-white p-6 sm:p-8 shadow-sm">
              <div className="overflow-hidden rounded-xl bg-[#FAF9F6] p-4 sm:p-6">
                <img
                  src={ASSETS.logo}
                  alt="MTOS Kids School — Digital Education Official Logo"
                  referrerPolicy="no-referrer"
                  className="mx-auto w-full max-w-[380px] h-auto object-contain"
                />
              </div>
              <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#EEEAE1] pt-4 text-xs sm:text-sm text-[#4B5B7C]">
                <span>Mehreen Trainingwali Online School</span>
                <span className="font-semibold text-[#0B1F4B] tabular-nums whitespace-nowrap">
                  Ages 8–17
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Key Facts Row Below Hero Split */}
        <div className="mt-10 sm:mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {KEY_FACTS.map((fact) => (
            <div
              key={fact.label}
              className="rounded-xl border border-[#E6E2DA] bg-white p-4 sm:p-5"
            >
              <div className="text-lg sm:text-xl font-bold tracking-tight text-[#0B1F4B] tabular-nums">
                {fact.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-[#D81B60]">
                {fact.label}
              </div>
              <div className="mt-0.5 text-xs sm:text-sm text-[#5A6A8A]">
                {fact.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
