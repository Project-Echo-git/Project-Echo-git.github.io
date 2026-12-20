import React, {type ReactNode} from 'react';
import Picture from './Picture';
import styles from './home.module.css';

export default function Award(): ReactNode {
  return (
    <section className={styles.award}>
      <div className={styles.awardInner}>
        <div>
          <h2>Winner of the Student Award</h2>
          <p>
            Regional Robotics Awards 2026, for Noord‑Holland, Zuid‑Holland and Utrecht. We represented the region at
            FuturePulse 2026.
          </p>
        </div>
        <Picture
          name="photos/award.jpg"
          alt="Two team members celebrate behind ECHO I, one with a raised fist and one holding a bouquet of sunflowers"
          sizes="(min-width: 997px) 420px, 100vw"
        />
      </div>
    </section>
  );
}
