import Link from '@docusaurus/Link';
import React, {type ReactNode} from 'react';
import Picture from '../../components/Picture';
import site from '../../data/site.json';
import styles from './styles.module.css';

export default function Footer(): ReactNode {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.rsa}>
          <Link href={site.rsa} aria-label="RSA website">
            <Picture name="logos/rsa.png" alt="RSA" sizes="72px" />
          </Link>
          <p>
            Project Echo is a student team at <Link href={site.tudelft}>TU Delft</Link> and an official project of{' '}
            <Link href={site.rsa}>Robotics Student Association Delft</Link> (RSA).
          </p>
        </div>
        <nav aria-label="Contact and social media">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <Link href={site.github}>GitHub</Link>
          <Link href={site.linkedin}>LinkedIn</Link>
          <Link href={site.instagram}>Instagram</Link>
        </nav>
      </div>
    </footer>
  );
}
