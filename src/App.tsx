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
import {CinematicPhoneScenes} from './components/CinematicPhoneScenes';
import {FeatureShowcase} from './components/FeatureShowcase';
import {Workflow} from './components/Workflow';
import {CompatibilityDashboard} from './components/CompatibilityDashboard';
import {DevicePages} from './components/DevicePages';
import {SafetyArchitecture} from './components/SafetyArchitecture';
import {RomEcosystem} from './components/RomEcosystem';
import {Roadmap} from './components/Roadmap';
import {OpenSource} from './components/OpenSource';
import {FAQ} from './components/FAQ';
import {FinalCTA} from './components/FinalCTA';
import {SocialConnect} from './components/SocialConnect';
import {Footer} from './components/Footer';
import {DocumentationModal} from './components/DocumentationModal';

export default function App() {
  const [docsOpen, setDocsOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#08090B] text-[#F4F5F7] flex flex-col">
        <AmbientBackdrop />
        <div className="relative z-10 flex-1 flex flex-col">
          <Navbar onOpenDocs={() => setDocsOpen(true)} />
          <main className="flex-1">
            <Hero />
            <TrustStrip />
            <ProblemSection />
            <CinematicPhoneScenes />
            <FeatureShowcase />
            <Workflow />
            <DevicePages />
            <CompatibilityDashboard />
            <SafetyArchitecture />
            <RomEcosystem />
            <Roadmap />
            <OpenSource />
            <FAQ />
            <FinalCTA />
            <SocialConnect />
          </main>
          <Footer onOpenDocs={() => setDocsOpen(true)} />
        </div>
        <DocumentationModal isOpen={docsOpen} onClose={() => setDocsOpen(false)} />
      </div>
    </MotionConfig>
  );
}
