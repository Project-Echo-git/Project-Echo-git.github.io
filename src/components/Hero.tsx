import Link from '@docusaurus/Link';
import React, {type ReactNode} from 'react';
import site from '../data/site.json';
import Picture from './Picture';
import styles from './home.module.css';

export default function Hero(): ReactNode {
  return (
    <header className={styles.hero}>
      <div className={styles.heroMedia}>
        <Picture
          eager
          name="hero/echo-2-wide.jpg"
          phoneName="hero/echo-2-phone.jpg"
          sizes="100vw"
          alt="Render of ECHO II, a humanoid upper body with a yellow-rimmed camera head, orange and white arms and two robotic hands"
        />
      </div>
      <p className={styles.heroCredit}>Designed in Onshape</p>
      <div className={styles.heroText}>
        <Link className={styles.rsaBadge} href={site.rsa}>
          <Picture name="logos/rsa.png" alt="" sizes="44px" />
          <span>
            Official RSA project
            <br />
            TU Delft student team
          </span>
        </Link>
        <h1>
          Project <span>Echo</span>
        </h1>
        <p className={styles.mission}>Building the first rescue humanoid in the Netherlands.</p>
        <div className={styles.actions}>
          <Link className={styles.primary} to="/#partner-with-us">
            Partner with us
          </Link>
          <Link className={styles.secondary} href={site.openSource}>
            Our open-source work
          </Link>
        </div>
      </div>
    </header>
  );
}
