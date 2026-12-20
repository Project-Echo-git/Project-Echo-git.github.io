import React, {type ReactNode} from 'react';
import team from '../data/team.json';
import Picture from './Picture';
import styles from './home.module.css';

export default function Team(): ReactNode {
  return (
    <section className={styles.team} id="team">
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h2>The team</h2>
          <p>Together we work on something bigger than any of us could build alone.</p>
        </div>
        {team.groupPhoto === 'TODO' ? (
          <div className={styles.groupPlaceholder} />
        ) : (
          <Picture
            name={`photos/${team.groupPhoto}`}
            alt="The Project Echo team"
            sizes="(min-width: 1280px) 1200px, 94vw"
            className={styles.groupPhoto}
          />
        )}
        {team.departments.map(({name: department, members}) => (
          <div key={department} className={styles.department}>
            <h3>{department}</h3>
            <ul>
              {members.map(({name, role, photo}) => (
                <li key={name}>
                  {photo === 'TODO' ? (
                    <div className={styles.portraitPlaceholder} />
                  ) : (
                    <Picture name={`team/${photo}`} alt={`Portrait of ${name}`} sizes="200px" />
                  )}
                  <p className={styles.memberName}>{name}</p>
                  <p className={styles.memberRole}>{role}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
