
import styles from './Skills.module.css';

const skillCategories = [
  {
    title: 'Frontend',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js']
  },
  {
    title: 'UI & Styling',
    skills: ['Bootstrap', 'Tailwind CSS', 'Flexbox', 'CSS Grid']
  },
  {
    title: 'Tools & APIs',
    skills: ['REST APIs', 'Axios', 'Postman', 'Git', 'GitHub', 'Vite']
  },
  {
    title: 'Core Concepts',
    skills: ['React Hooks', 'React Router', 'Context API', 'Responsive Design']
  }
];

function Skills() {
  return (
    <section className={styles.skills}>
      <p className={styles.label}>MY EXPERTISE</p>

      <h1 className={styles.title}>
        My <span>Skills</span>
      </h1>

      <p className={styles.description}>
        Technologies and tools I use to build modern web applications.
      </p>

      <div className={styles.skillGrid}>
        {skillCategories.map((category) => (
          <div className={styles.skillCard} key={category.title}>
            <h2>{category.title}</h2>

            <div className={styles.skillList}>
              {category.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
