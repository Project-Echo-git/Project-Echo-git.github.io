import React, {type ReactNode} from 'react';
import tasks from '../data/rescueTasks.json';
import Picture from './Picture';
import styles from './home.module.css';

export default function Why(): ReactNode {
  return (
    <section className={styles.why} id="why">
      <div className={styles.whyStage}>
        <Picture
          name="robots/echo-2-reach.jpg"
          alt="Render of ECHO II on its stand, reaching out with an open hand"
          sizes="(min-width: 997px) 71vw, 100vw"
        />
        <div className={styles.inner}>
          <div className={styles.whyText}>
            <h2>Delft’s first team building a humanoid from scratch</h2>
            <p>
              Delft had engineers working on robot hands and arms in separate projects. Project Echo brings them together
              to build one complete humanoid.
            </p>
            <p>
              An open-source robot that nobody uses is not really open source. So we compete first, to prove our humanoid
              works and is worth building on.
            </p>
          </div>
        </div>
      </div>
      <div className={styles.inner}>
        <div className={styles.testing}>
          <div>
            <h3>RoboCup Rescue is our testing ground</h3>
            <p>There we measure where the human form helps and where it falls short.</p>
          </div>
          <dl>
            {tasks.map(({title, text}) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
