import { ASSETS, LINKS } from '../data/content';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E6E2DA] bg-white py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Brand Summary */}
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <img
                src={ASSETS.logo}
                alt="MTOS Kids School Logo"
                referrerPolicy="no-referrer"
                className="h-10 w-auto object-contain rounded-md"
              />
              <div>
                <div className="text-base font-bold text-[#0B1F4B]">Mehreen Trainingwali</div>
                <div className="text-xs font-medium text-[#5A6A8A]">
                  Founder &amp; AI Educator · MTOS Kids School
                </div>
              </div>
            </div>
            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#5A6A8A]">
              Helping young learners (ages 8–17) build AI literacy, digital creativity, and lasting
              confidence through live interactive cohorts.
            </p>
          </div>

          {/* Navigation & Verified Channels */}
          <div className="grid grid-cols-2 gap-8 sm:gap-12 text-sm">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B1F4B]">
                Explore
              </h3>
              <ul className="mt-3 space-y-2 text-[#4B5B7C]">
                <li>
                  <a href="#top" className="hover:text-[#0B1F4B] transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#0B1F4B] transition-colors">
                    About &amp; Pillars
                  </a>
                </li>
                <li>
                  <a href="#curriculum" className="hover:text-[#0B1F4B] transition-colors">
                    Curriculum
                  </a>
                </li>
                <li>
                  <a href="#classrooms" className="hover:text-[#0B1F4B] transition-colors">
                    Classrooms
                  </a>
                </li>
                <li>
                  <a href="#connect" className="hover:text-[#0B1F4B] transition-colors">
                    Connect
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B1F4B]">
                Official Links
              </h3>
              <ul className="mt-3 space-y-2 text-[#4B5B7C]">
                <li>
                  <a
                    href={LINKS.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D81B60] transition-colors"
                  >
                    YouTube (@MehreenTrainingWali)
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#0B1F4B] transition-colors"
                  >
                    LinkedIn Profile
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#0B1F4B] transition-colors"
                  >
                    www.mtos.pk
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.whatsappEnroll}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#15803D] transition-colors"
                  >
                    WhatsApp ({LINKS.whatsappNumber})
                  </a>
                </li>
                <li>
                  <a href={LINKS.email} className="hover:text-[#0B1F4B] transition-colors">
                    {LINKS.emailDisplay}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-[#EEEAE1] pt-6 text-xs text-[#5A6A8A] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} Mehreen Trainingwali · MTOS (Mehreen Trainingwali Online School). All
            rights reserved.
          </p>
          <a href="#top" className="font-semibold text-[#0B1F4B] hover:text-[#D81B60]">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
