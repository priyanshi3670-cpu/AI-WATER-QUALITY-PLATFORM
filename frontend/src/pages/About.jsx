import React from 'react';
import styles from './About.module.css';

import ProjectPhilosophy from '../components/About/ProjectPhilosophy';
import DesignPrinciples from '../components/About/DesignPrinciples';
import DataAiEthics from '../components/About/DataAiEthics';
import SystemReliability from '../components/About/SystemReliability';
import ScalabilityAndIntegration from '../components/About/ScalabilityAndIntegration';
import SocialAndEnvironmentalImpact from '../components/About/SocialAndEnvironmentalImpact';
import ProjectContext from '../components/About/ProjectContext';
import TransparencyNote from '../components/About/TransparencyNote';

const About = () => {
  return (
    <div className={styles.pageContainer}>
      <ProjectPhilosophy />
      <DesignPrinciples />
      <DataAiEthics />
      <SystemReliability />
      <ScalabilityAndIntegration />
      <SocialAndEnvironmentalImpact />
      <ProjectContext />
      <TransparencyNote />
    </div>
  );
};

export default About;