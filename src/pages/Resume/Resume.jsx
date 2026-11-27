
import styles from './Resume.module.css';

function Resume() {
  return (
    <section className={styles.resume}>
      <div className={styles.resumeContent}>
        <p className={styles.label}>MY PROFILE</p>

        <h1 className={styles.title}>
          My <span>Resume.</span>
        </h1>

        <h2 className={styles.subtitle}>
          Fathima Shimna — Full Stack Developer
        </h2>

        <p className={styles.description}>
          BCA graduate with knowledge of frontend development,
          React.js, JavaScript and web technologies. Passionate
          about building responsive applications and continuously
          improving my development skills.
        </p>

        <div className={styles.resumeActions}>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className={styles.viewButton}
          >
            View Resume ↗
          </a>

          <a
            href="/resume.pdf"
            download="Fathima-Shimna-Resume.pdf"
            className={styles.downloadButton}
          >
            Download Resume ↓
          </a>
        </div>
      </div>

      <div className={styles.resumePreview}>
        <div className={styles.previewHeader}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div className={styles.previewContent}>
          <div className={styles.previewAvatar}>FS.</div>

          <h2>Fathima Shimna</h2>
          <p>Full Stack Developer</p>

          <div className={styles.previewLine}></div>
          <div className={styles.previewHeading}></div>
          <div className={styles.previewText}></div>
          <div className={styles.previewText}></div>
          <div className={styles.previewTextShort}></div>

          <div className={styles.previewHeading}></div>
          <div className={styles.previewText}></div>
          <div className={styles.previewText}></div>
          <div className={styles.previewTextShort}></div>
        </div>
      </div>
    </section>
  );
}

export default Resume;
