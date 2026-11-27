
import styles from './Education.module.css';

const educationData = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Don Bosco College, Mampetta',
    year: '2026',
    description:
      'Graduated with a foundation in computer applications, programming and software development.'
  }
];

function Education() {
  return (
    <section className={styles.education}>
      <p className={styles.label}>MY BACKGROUND</p>

      <h1 className={styles.title}>
        My <span>Education</span>
      </h1>

      <p className={styles.description}>
        My academic background and educational journey.
      </p>

      <div className={styles.educationList}>
        {educationData.map((item, index) => (
          <div className={styles.educationCard} key={index}>
            <h2>{item.degree}</h2>
            <h3>{item.institution}</h3>
            <p className={styles.year}>{item.year}</p>
            <p className={styles.cardDescription}>
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;
