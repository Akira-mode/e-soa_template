import React from 'react';
import HeroSection from './components/HeroSection';
import SocialProofSection from './components/SocialProofSection';
import HowItWorksSection from './components/HowItWorksSection';
import BenefitsSection from './components/BenefitsSection';
import FinalCallToAction from './components/FinalCallToAction';
import './styles/fonts.css';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <SocialProofSection />
      <HowItWorksSection />
      <BenefitsSection />
      <FinalCallToAction />
    </div>
  );
}

export default App;