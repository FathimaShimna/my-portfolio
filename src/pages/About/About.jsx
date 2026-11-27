
import styles from './About.module.css';

function About() {
  return (
    <section className={styles.about}>
      <div className={styles.aboutImage}>
        <div className={styles.imageFrame}>
          <img
            src="/images/profile.jpeg"
            alt="Fathima Shimna"
            className={styles.profileImage}
          />
        </div>

        <div className={styles.imageBadge}>
          <span>✦</span>
          Passionate Developer
        </div>
      </div>

      <div className={styles.aboutContent}>
        <p className={styles.label}>GET TO KNOW ME</p>

        <h1 className={styles.title}>
          About <span>Me.</span>
        </h1>

        <h2 className={styles.subtitle}>
          I'm Fathima Shimna, a Full Stack Developer.
        </h2>

        <p className={styles.description}>
          I am a passionate developer interested in building
          modern, responsive and user-friendly web applications.
          I enjoy transforming ideas into functional digital
          experiences using clean and maintainable code.
        </p>

        <p className={styles.description}>
          I have experience working with React.js, JavaScript,
          HTML and CSS. I also enjoy exploring backend
          development, working with APIs and learning new
          technologies to improve my development skills.
        </p>

        <div className={styles.aboutInfo}>
          <div className={styles.infoCard}>
            <span>01</span>
            <h3>Clean Code</h3>
            <p>Writing organized and maintainable code.</p>
          </div>

          <div className={styles.infoCard}>
            <span>02</span>
            <h3>Responsive Design</h3>
            <p>Creating websites for different devices.</p>
          </div>

          <div className={styles.infoCard}>
            <span>03</span>
            <h3>Continuous Learning</h3>
            <p>Always exploring new tools and technologies.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
