import React from 'react';
import styles from './Home.module.css';

import Hero from '../components/Hero';
import ProblemStatement from '../components/ProblemStatement';
import OurSolution from '../components/OurSolution';
import HowItWorks from '../components/HowItWorks';
import KeyFeatures from '../components/KeyFeatures';
import SampleInsights from '../components/SampleInsights';
import ImpactBenefits from '../components/ImpactBenefits';
import PrototypeDisclaimer from '../components/PrototypeDisclaimer';
import FinalCTA from '../components/FinalCTA';

const Home = () => {
  return (
    <div className={styles.homePage}>
      <Hero />
      <main>
        <ProblemStatement />
        <OurSolution />
        <HowItWorks />
        <KeyFeatures />
        <SampleInsights />
        <ImpactBenefits />
        <PrototypeDisclaimer />
      </main>
      <FinalCTA />
    </div>
  );
};

export default Home;
