
import { Link } from 'react-router-dom';
import styles from './Home.module.css';

function Home() {
  return (
    <section className={styles.home}>
      <div className={styles.homeContent}>
        <div className={styles.availability}>
          <span></span>
          Available for Opportunities
        </div>

        <p className={styles.greeting}>HELLO, I'M</p>

        <h1 className={styles.title}>
          Fathima <span>Shimna.</span>
        </h1>

        <h2 className={styles.subtitle}>
          Full Stack Developer
        </h2>

        <p className={styles.description}>
          I create modern, responsive and user-friendly web
          applications. I enjoy transforming ideas into
          meaningful digital experiences with clean and
          maintainable code.
        </p>

        <div className={styles.buttons}>
          <Link to="/projects" className={styles.primaryButton}>
            Explore My Work →
          </Link>

          <Link to="/contact" className={styles.secondaryButton}>
            Let's Connect
          </Link>
        </div>

        <div className={styles.quickInfo}>
          <div>
            <h3>4+</h3>
            <p>Projects</p>
          </div>

          <div>
            <h3>Web</h3>
            <p>Development</p>
          </div>

          <div>
            <h3>Always</h3>
            <p>Learning</p>
          </div>
        </div>
      </div>

      <div className={styles.homeVisual}>
        <div className={styles.imageGlow}></div>

        <div className={styles.imageFrame}>
          <img
            src="/images/profile.jpeg"
            alt="Fathima Shimna"
            className={styles.profileImage}
          />
        </div>

        <div className={styles.floatingCard}>
          <span>✦</span>

          <div>
            <h3>Creative Developer</h3>
            <p>Building digital experiences</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
