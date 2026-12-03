import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutPillars } from './components/AboutPillars';
import { CurriculumSection } from './components/CurriculumSection';
import { ClassroomsGallery } from './components/ClassroomsGallery';
import { ConnectSection } from './components/ConnectSection';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { CLASSROOM_SESSIONS } from './data/content';

export default function App() {
  const [activeSessionIndex, setActiveSessionIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1F4B]">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <AboutPillars />
        <CurriculumSection />
        <ClassroomsGallery onSelectSession={setActiveSessionIndex} />
        <ConnectSection />
      </main>

      <Footer />

      <LightboxModal
        sessions={CLASSROOM_SESSIONS}
        activeIndex={activeSessionIndex}
        onClose={() => setActiveSessionIndex(null)}
        onChangeIndex={setActiveSessionIndex}
      />
    </div>
  );
}
