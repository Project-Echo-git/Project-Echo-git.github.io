import Link from '@docusaurus/Link';
import React, {type ReactNode} from 'react';
import partners from '../data/partners.json';
import Picture, {pictureRatio} from './Picture';
import styles from './home.module.css';

// Gives every logo about the same surface area, so wide and square logos look equally important.
const logoWidth = (logo: string) => Math.min(216, Math.round(88 * Math.sqrt(pictureRatio(logo))));

export default function Partners(): ReactNode {
  return (
    <section className={styles.partners} id="partners">
      <div className={styles.inner}>
        <h2>The companies behind ECHO</h2>
        <ul>
          {partners.map(({name, url, logo, contribution}) => (
            <li key={name}>
              <Link href={url}>
                <Picture
                  name={`partners/${logo}`}
                  alt={name}
                  sizes="216px"
                  style={{width: logoWidth(`partners/${logo}`)}}
                />
                <span className={styles.contribution}>{contribution}</span>
              </Link>
            </li>
          ))}
          <li className={styles.joinRow}>
            <Link className={styles.yourLogo} to="/#partner-with-us">
              Your logo here
              <span>Become a partner</span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
