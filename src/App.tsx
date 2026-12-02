import { useState } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { OriginSection } from './components/OriginSection';
import { TwoEarthsSection } from './components/TwoEarthsSection';
import { AgentsSection } from './components/AgentsSection';
import { KingdomSection } from './components/KingdomSection';
import { MissionsSection } from './components/MissionsSection';
import { TimelineSection } from './components/TimelineSection';
import { StoryChaptersSection } from './components/StoryChaptersSection';
import { ArchiveSection } from './components/ArchiveSection';
import { FooterSection } from './components/FooterSection';

export function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="min-h-screen bg-[#080a0d] text-[#ece8e1]">
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      <Navbar />
      <main>
        <HeroSection />
        <OriginSection />
        <TwoEarthsSection />
        <AgentsSection />
        <KingdomSection />
        <MissionsSection />
        <TimelineSection />
        <StoryChaptersSection />
        <ArchiveSection />
      </main>
      <FooterSection />
    </div>
  );
}

export default App;
