import Link from '@docusaurus/Link';
import React, {type ReactNode} from 'react';
import photos from '../data/rescuePhotos.json';
import tasks from '../data/rescueTasks.json';
import Picture from './Picture';
import styles from './home.module.css';

export default function RoboCupRescue(): ReactNode {
  return (
    <section className={styles.rescue} id="robocup-rescue">
      <div className={styles.inner}>
        <div className={styles.rescueText}>
          <div>
            <h2>Why we compete in RoboCup Rescue</h2>
            <p>
              A new engineering team needs a purpose that everyone wants to work for. Ours is rescue. It motivated all of
              us and turned a group of engineers into a team. RoboCup Rescue makes that purpose concrete, with clear
              requirements and strong competition to measure ourselves against.
            </p>
            <p>
              The competition tests robots on the tasks emergency responders need in the field. Each trial lasts 20
              minutes, half for mobility and half for dexterity. The operator works from a remote station and sees only
              what the robot’s own sensors show.
            </p>
          </div>
          <div>
            <h3>Manipulation first, then walking</h3>
            <p>
              Building a humanoid that can walk and use its hands is extremely challenging. We make it manageable by
              getting manipulation right before we add the complexity of walking on two legs.
            </p>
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
        <ul className={styles.rescuePhotos}>
          {photos.map(({image, alt, caption, credit, source}) => (
            <li key={image}>
              <figure>
                <Picture
                  name={`rescue/${image}`}
                  alt={alt}
                  sizes="(min-width: 1440px) 440px, (min-width: 700px) 31vw, 100vw"
                />
                <figcaption>
                  <span>{caption}</span>
                  <Link href={source}>Photo: {credit}</Link>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className={styles.rescueNote}>
          Taken at RoboCup 2013 in Eindhoven, with robots of other teams. Used under{' '}
          <Link href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</Link>.
        </p>
      </div>
    </section>
  );
}
