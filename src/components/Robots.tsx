import Link from '@docusaurus/Link';
import React, {type ReactNode} from 'react';
import robots from '../data/robots.json';
import site from '../data/site.json';
import Picture from './Picture';
import styles from './home.module.css';
import useReveal from './useReveal';

type Robot = {
  name: string;
  stage: string;
  current?: boolean;
  image: string;
  alt: string;
  note?: string;
  points: string[];
  goalLabel?: string;
  goal?: string;
};

export default function Robots(): ReactNode {
  return (
    <section className={styles.robots} id="robots">
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h2>From two arms to a full humanoid</h2>
          <p>
            We want to be the first humanoid team with custom hardware to compete in RoboCup Rescue. We get there in three
            steps.
          </p>
        </div>
        <ol className={styles.timeline} {...useReveal<HTMLOListElement>()}>
          {(robots as Robot[]).map((robot) => (
            <li key={robot.name} className={robot.current ? styles.currentRobot : undefined}>
              <p className={styles.stage}>{robot.stage}</p>
              <figure className={styles.frame}>
                <Picture
                  name={`robots/${robot.image}`}
                  alt={robot.alt}
                  sizes="(min-width: 1280px) 440px, (min-width: 997px) 36vw, 90vw"
                />
                {robot.note && <figcaption>{robot.note}</figcaption>}
              </figure>
              <h3>{robot.name}</h3>
              <ul>
                {robot.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {robot.goal && (
                <p className={styles.goal}>
                  <strong>{robot.goalLabel}</strong> {robot.goal}
                </p>
              )}
            </li>
          ))}
        </ol>
        <div className={styles.openSource}>
          <h3>Open source after we compete</h3>
          <p>
            We will release the full design under CERN-OHL-P: CAD, bill of materials and build instructions. The dataset
            and trained models go on Hugging Face under Apache 2.0.
          </p>
          <Link href={site.openSource}>Visit the Echo Wiki</Link>
        </div>
      </div>
    </section>
  );
}
