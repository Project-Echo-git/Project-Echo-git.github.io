import useBrokenLinks from '@docusaurus/useBrokenLinks';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import React, {type ReactNode} from 'react';
import Award from '../components/Award';
import Hero from '../components/Hero';
import Partners from '../components/Partners';
import PartnerWithUs from '../components/PartnerWithUs';
import RoboCupRescue from '../components/RoboCupRescue';
import Robots from '../components/Robots';
import Team from '../components/Team';
import Why from '../components/Why';

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const {collectAnchor} = useBrokenLinks();
  ['robots', 'team', 'partners', 'partner-with-us'].forEach(collectAnchor);

  return (
    <Layout title="Open-source rescue humanoid from Delft" description={siteConfig.tagline}>
      <main>
        <Hero />
        <Partners />
        <Why />
        <RoboCupRescue />
        <Robots />
        <Award />
        <PartnerWithUs />
        <Team />
      </main>
    </Layout>
  );
}
