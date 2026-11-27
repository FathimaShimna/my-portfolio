
import { Link } from 'react-router-dom';
import styles from './Projects.module.css';
import projectsData from '../../data/projectsData';

function Projects() {
  return (
    <section className={styles.projects}>
      <p className={styles.label}>MY WORK</p>

      <h1 className={styles.title}>
        Featured <span>Projects</span>
      </h1>

      <p className={styles.description}>
        A collection of projects that showcase my skills
        and development experience.
      </p>

      <div className={styles.projectGrid}>
        {projectsData.map((project) => (
          <Link
            to={`/projects/${project.id}`}
            className={styles.projectCard}
            key={project.id}
          >
            <p className={styles.category}>
              {project.category}
            </p>

            <h2>{project.name}</h2>

            <p className={styles.cardDescription}>
              {project.description}
            </p>

            <p className={styles.tech}>
              {project.tech.join(' · ')}
            </p>

            <span className={styles.viewDetails}>
              View Details →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Projects;
