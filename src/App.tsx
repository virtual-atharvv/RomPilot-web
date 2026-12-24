/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {MotionConfig} from 'motion/react';
import {AmbientBackdrop} from './components/AmbientBackdrop';
import {Navbar} from './components/Navbar';
import {Hero} from './components/Hero';
import {TrustStrip} from './components/TrustStrip';
import {ProblemSection} from './components/ProblemSection';
import {Workflow} from './components/Workflow';
import {LiveHub} from './components/LiveHub';
import {CompatibilityDashboard} from './components/CompatibilityDashboard';
import {CinematicPhoneScenes} from './components/CinematicPhoneScenes';
import {FeatureShowcase} from './components/FeatureShowcase';
import {SafetyArchitecture} from './components/SafetyArchitecture';
import {RomEcosystem} from './components/RomEcosystem';
import {Roadmap} from './components/Roadmap';
import {OpenSource} from './components/OpenSource';
import {SocialConnect} from './components/SocialConnect';
import {FAQ} from './components/FAQ';
import {FinalCTA} from './components/FinalCTA';
import {Footer} from './components/Footer';
import {DocumentationModal} from './components/DocumentationModal';
import {useGitHubLive} from './hooks/useGitHubLive';

interface AppProps {
  initialPath?: string;
}

export default function App(_props: AppProps) {
  const [docsOpen, setDocsOpen] = useState(false);
  const {data: liveData, refresh: refreshLiveData} = useGitHubLive();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#08090B] text-[#F4F5F7] overflow-x-clip">
        <AmbientBackdrop />
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar onOpenDocs={() => setDocsOpen(true)} />
          <main id="main-content" className="flex-1">
            <Hero />
            <TrustStrip />
            <ProblemSection />
            <Workflow />
            <LiveHub live={liveData} onRefresh={refreshLiveData} />
            <CompatibilityDashboard />
            <CinematicPhoneScenes />
            <FeatureShowcase />
            <SafetyArchitecture />
            <RomEcosystem />
            <Roadmap />
            <OpenSource />
            <SocialConnect />
            <FAQ />
            <FinalCTA />
          </main>
          <Footer onOpenDocs={() => setDocsOpen(true)} />
        </div>
        <DocumentationModal isOpen={docsOpen} onClose={() => setDocsOpen(false)} />
      </div>
    </MotionConfig>
  );
}
