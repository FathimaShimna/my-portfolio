
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerBrand}>
          <Link to="/" className={styles.logo}>
            FS<span>.</span>
          </Link>

          <p>
            Building modern digital experiences with creativity
            and clean code.
          </p>
        </div>

        <div className={styles.footerLinks}>
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className={styles.footerSocial}>
          <h3>Connect With Me</h3>

          <a
            href="https://github.com/FathimaShimna"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>

          <a href="mailto:">
            Email Me ↗
          </a>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <p>
          © 2026 <span>Fathima Shimna</span>. All rights reserved.
        </p>

        <p>Designed with passion and built with React.</p>
      </div>
    </footer>
  );
}

export default Footer;
