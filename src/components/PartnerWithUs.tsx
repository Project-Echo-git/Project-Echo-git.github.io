import React, {type ReactNode} from 'react';
import {partnerOffer, partnerYear} from '../data/partnerOffer';
import site from '../data/site.json';
import Picture from './Picture';
import styles from './home.module.css';

export default function PartnerWithUs(): ReactNode {
  return (
    <section className={styles.partnerWithUs} id="partner-with-us">
      <div className={styles.inner}>
        <div className={styles.pitch}>
          <div>
            <h2>Put your part in a rescue humanoid</h2>
            <p>
              You can support us with funding, hardware or expertise. Tell us what you want from a partnership, and within
              a week we send you a partnership package that fits.
            </p>
            <div className={styles.actions}>
              <a className={styles.primary} href={`mailto:${site.email}?subject=Partnership%20with%20Project%20Echo`}>
                Email us
              </a>
            </div>
          </div>
          <Picture
            name="robots/echo-2-hand.jpg"
            alt="Render of ECHO II's hand closing: black and orange fingers and a thumb on a grey metal palm"
            sizes="(min-width: 1440px) 760px, (min-width: 997px) 54vw, 94vw"
          />
        </div>

        <h3 className={styles.pitchHeading}>What a partnership gives you</h3>
        <dl className={styles.offer}>
          {partnerOffer.map(({title, text}) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>

        <h3 className={styles.pitchHeading}>Where your brand shows up in 2027</h3>
        <ol className={styles.year}>
          {partnerYear.map(({when, title, text}) => (
            <li key={when}>
              <p className={styles.when}>{when}</p>
              <p className={styles.moment}>{title}</p>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
